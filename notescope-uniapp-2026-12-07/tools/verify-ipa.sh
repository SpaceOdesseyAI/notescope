#!/bin/bash
# Verify a 云打包-produced ipa before uploading it to App Store Connect.
# Every check has an expected value; any mismatch makes the script exit 1.
#
#   ./tools/verify-ipa.sh                 # newest ipa on the Desktop
#   ./tools/verify-ipa.sh /path/to.ipa    # an explicit file
set -u

IPA="${1:-$(ls -t "$HOME"/Desktop/__UNI__71AF24D_*.ipa 2>/dev/null | head -1)}"
if [ ! -f "$IPA" ]; then
  echo "FAIL  找不到 ipa: $IPA"
  exit 1
fi

REPO="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT

if ! ditto -x -k "$IPA" "$WORK"; then
  echo "FAIL  ipa 解压失败（文件可能不完整）"
  exit 1
fi

APP="$WORK/Payload/UNI71AF24D.app"
if [ ! -d "$APP" ]; then
  echo "FAIL  包里没有 Payload/UNI71AF24D.app"
  exit 1
fi

echo "包: $IPA"
echo "大小: $(stat -f%z "$IPA") 字节"
echo

python3 - "$APP" "$REPO/manifest.json" <<'PY'
import json, plistlib, re, subprocess, sys

app, manifest_path = sys.argv[1], sys.argv[2]
results = []

def check(name, expected, actual, ok):
    results.append((name, expected, actual, ok))
    return ok

def sh(args):
    return subprocess.run(args, capture_output=True, text=True).stdout

info = plistlib.load(open(app + "/Info.plist", "rb"))
feature = plistlib.load(open(app + "/PandoraApi.bundle/feature.plist", "rb"))
www = app + "/Pandora/apps/__UNI__71AF24D/www"
service = open(www + "/app-service.js", "rb").read().decode("utf-8", "replace")
binary = open(app + "/UNI71AF24D", "rb").read()
src_manifest = json.load(open(manifest_path))

vc_src = src_manifest.get("versionCode")
vc_ipa = info.get("CFBundleVersion")
check("版本号 = 源码 manifest.versionCode", str(vc_src), str(vc_ipa), str(vc_ipa) == str(vc_src))

check("出口合规 ITSAppUsesNonExemptEncryption", "false",
      str(info.get("ITSAppUsesNonExemptEncryption")),
      info.get("ITSAppUsesNonExemptEncryption") is False)

check("uni统计开关 DCLOUD_UNISTATISTICS", "不存在",
      "存在" if "DCLOUD_UNISTATISTICS" in info else "不存在",
      "DCLOUD_UNISTATISTICS" not in info)

iap = (feature.get("Payment") or {}).get("extend") or {}
check("IAP 通道注册 Payment.extend.appleiap", "PGPlatbyIAP", str(iap.get("appleiap")),
      iap.get("appleiap") == "PGPlatbyIAP")

n_sym = binary.count(b"PGPlatbyIAP")
check("原生 IAP 类符号 PGPlatbyIAP", ">=1", str(n_sym), n_sym >= 1)

n_obj = len(re.findall(r'orderInfo:\{', service))
n_str = len(re.findall(r'orderInfo:"', service))
check("orderInfo 形态 (Object / 字符串)", "Object>=1 且 字符串=0",
      "Object=%d 字符串=%d" % (n_obj, n_str), n_obj >= 1 and n_str == 0)

# DCloud 的内购流程是 getProvider → requestProduct → requestPayment →
# finishTransaction；少任何一步都可能让支付表拉不起来，所以按调用逐个查。
for label, pat in [
    ("getProvider (取通道)", r'getProvider\('),
    ("requestProduct (向苹果取商品)", r'requestProduct\('),
    ("restoreCompletedTransactions (恢复)", r'restoreCompletedTransactions\('),
    ("finishTransaction (关单)", r'finishTransaction\('),
]:
    n = len(re.findall(pat, service))
    check("IAP 流程 · " + label, ">=1", str(n), n >= 1)

yes = len(re.findall(r'manualFinishTransaction:\s*(?:!0|true)', service))
no = len(re.findall(r'manualFinishTransaction:\s*(?:!1|false)', service))
check("手动关单 manualFinishTransaction", "true>=1 且 false=0",
      "true=%d false=%d" % (yes, no), yes >= 1 and no == 0)

n_tongji = service.count("tongji-collector")
check("uni统计代码残留", "0", str(n_tongji), n_tongji == 0)

car = json.loads(sh(["assetutil", "--info", app + "/Assets.car"]))
sizes = set()
for a in car if isinstance(car, list) else car.get("Assets", []):
    if a.get("Name") == "AppIcon":
        p = a.get("PixelWidth")
        if p:
            sizes.add(p)
check("AppIcon 含 120/180 (防 ITMS-90022)", "120 与 180 都在",
      "有 " + "/".join(str(s) for s in sorted(sizes)),
      120 in sizes and 180 in sizes)
check("AppIcon 含 1024 营销图", "1024", "有" if 1024 in sizes else "无", 1024 in sizes)

sign = sh(["codesign", "-dvvv", app + "/UNI71AF24D"]) + subprocess.run(
    ["codesign", "-dvvv", app + "/UNI71AF24D"], capture_output=True, text=True).stderr
check("签名证书", "Apple Distribution",
      "Apple Distribution" if "Apple Distribution" in sign else "不是 Distribution 证书",
      "Apple Distribution" in sign)
check("TeamIdentifier", "9TBWWVQQ3L",
      "9TBWWVQQ3L" if "9TBWWVQQ3L" in sign else "不匹配", "9TBWWVQQ3L" in sign)

prof = plistlib.loads(subprocess.run(
    ["security", "cms", "-D", "-i", app + "/embedded.mobileprovision"],
    capture_output=True).stdout)
ent = prof.get("Entitlements", {})
check("描述文件", "NoteScope_AppStore", str(prof.get("Name")),
      prof.get("Name") == "NoteScope_AppStore")
check("get-task-allow (App Store 包必须 false)", "False", str(ent.get("get-task-allow")),
      ent.get("get-task-allow") is False)
check("beta-reports-active", "True", str(ent.get("beta-reports-active")),
      ent.get("beta-reports-active") is True)
check("ProvisionedDevices (正式包应为空)", "0",
      str(len(prof.get("ProvisionedDevices") or [])),
      not prof.get("ProvisionedDevices"))

build = sh(["otool", "-l", app + "/UNI71AF24D"])
plat = re.search(r"platform\s+(\d+)", build)
check("构建平台 (2 = iOS 设备)", "2", plat.group(1) if plat else "未找到",
      bool(plat) and plat.group(1) == "2")
archs = sh(["lipo", "-archs", app + "/UNI71AF24D"]).strip()
check("架构", "含 arm64", archs, "arm64" in archs)

bad = 0
for name, expected, actual, ok in results:
    print(("  OK   " if ok else "  FAIL ") + name + "  [期望 " + expected + " / 实际 " + actual + "]")
    if not ok:
        bad += 1
print()
if bad:
    print("FAIL  %d/%d 项不符，先别上传。" % (bad, len(results)))
    sys.exit(1)
print("OK    %d/%d 项全部符合，可以跑 altool --validate-app。" % (len(results), len(results)))
PY
