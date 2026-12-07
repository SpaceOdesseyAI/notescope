# NoteScope 后端：Gemini 换通义千问（Qwen）方案

> 给技术同事的切换说明。只在“后端必须留在国内服务器、连不上 Google”时用。
> 先用 OneKit 中转站做测试（见 `notescope-onekit-test-2026-12-07.md`）；验证不通过、且后端必须留在国内时才用本文件。能部署到海外时优先走 Render / Railway 海外免费层：不用改代码，Gemini 密钥直接能用。
> 本文件只改视觉识别这一处：限流、缓存、`/health`、价格库都不动。

## 结论

- **能用。**通义千问走阿里云百炼（DashScope），国内服务器直连，不用代理。
- **识别能力够，但没 Gemini 强。**金融文档视觉基准 FinDocMRE 上，Qwen3-VL-235B 总分 55.09，Gemini-3.1 Pro 是 60.46，同一档、Gemini 略胜。纸币这种细粒度识别（印章颜色、年份、星号）必须先实测，不能直接默认和 Gemini 一样准。
- **代码改动小。**DashScope 有 OpenAI 兼容接口，只换调用函数、地址、密钥和模型名，提示词和 JSON 解析复用现成的。
- **不要用 qwen-vl-max：2026 年 10 月 10 日已下线，调了会报错。**

## 用哪个模型

| 模型 | 用途 | 价格（人民币 / 百万 Token） |
|---|---|---|
| `qwen3-vl-235b-a22b-instruct` | 首选，先用它验证准确率 | 输入 ¥2.0，输出 ¥8.0 |
| `qwen-vl-plus` | 准确率够用后再降成本 | 输入 ¥0.8，输出 ¥2.0 |

单次识别估算：一张照片约 1,000–1,500 输入 Token + 约 200 输出 Token，旗舰模型约 ¥0.003–0.005/次，和现在 Gemini 约 $0.002/次一个量级。

## 密钥与免费额度（技术同事操作）

1. 注册阿里云账号，完成**实名认证**（不实名拿不到额度）。
2. 开通百炼服务，地域选**华北 2（北京）**——免费额度只在北京地域发放，其他地域直接计费。
3. 在百炼控制台新建 API Key，记为环境变量 `DASHSCOPE_API_KEY`，只放服务器环境变量，别写进代码、别提交仓库。
4. 新用户每个模型通常有约 100 万 Token 免费额度，**有效期 90 天**；在免费额度页面打开**“用尽即停”**开关，额度耗尽直接拦截，不会偷偷扣费。
5. 免费额度用完后按量计费；先用少量真实请求在控制台核对一次消耗再放量。

## 代码改动（server.js，只动识别调用）

把 `callGemini(images)` 换成下面这个 `callQwen(images)`，其余函数（`parseVisionJson`、`VISION_PROMPT`、限流、缓存）原样不动：

```js
const QWEN_URL = "https://dashscope.aliyuncs.com/compatible-mode/v1/chat/completions";
const QWEN_MODEL = process.env.QWEN_MODEL || "qwen3-vl-235b-a22b-instruct";

async function callQwen(images) {
  const key = process.env.DASHSCOPE_API_KEY || "";
  if (!key) throw new Error("DASHSCOPE_API_KEY is not set");
  const content = [{ type: "text", text: VISION_PROMPT }];
  for (const img of images) {
    content.push({
      type: "image_url",
      image_url: { url: "data:" + img.mime + ";base64," + img.base64 },
    });
  }
  const res = await fetch(QWEN_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + key, // sent only to Alibaba, never logged
    },
    body: JSON.stringify({
      model: QWEN_MODEL,
      messages: [{ role: "user", content }],
      temperature: 0,
      response_format: { type: "json_object" },
    }),
  });
  const data = await res.json();
  if (!res.ok) {
    const msg = data && data.error ? data.error.message : "Qwen request failed";
    throw new Error("Qwen error (" + res.status + "): " + msg);
  }
  const text =
    data.choices && data.choices[0] && data.choices[0].message
      ? data.choices[0].message.content || ""
      : "";
  return parseVisionJson(text);
}
```

同时做三处配套改动：

1. `/identify` 里把 `callGemini(parsed.images)` 改成 `callQwen(parsed.images)`。
2. 启动检查和 503 提示里的 `GEMINI_API_KEY` 改成 `DASHSCOPE_API_KEY`；`.env` 里把 `GEMINI_API_KEY=` 换成 `DASHSCOPE_API_KEY=`（仍留空占位，不填真值）。
3. `/health` 返回的 `provider`/`model` 字段改成 `qwen` / 当前模型名，免得监控信息对不上。

## 上线前必须做的验证

1. 用包里三张样张跑通：`red1928.jpg` 应识别为 1928 B 版 $2 红章（对应价格 $95–$175）、`silver1935`、`two1976`，结果要和目录一致；再加一张英国或加拿大纸币样张。
2. 同一张照片扫两次，结果必须完全一致（缓存 + 温度 0）。
3. 断网/无 key 时 `/identify` 应返回 503，不崩溃。
4. 以上都通过，再通知 Xin 做真机测试；通不过就先别切，继续用当前方案（OneKit 测试，或 Render + Gemini）。

## 别忘了改隐私政策

现在隐私政策写的是“照片上传后由 Google Gemini 识别”。换 Qwen 后要改成阿里云百炼（DashScope），否则提交审核时描述与实际不符。生效日期和服务器地址那两处空白仍按原计划在部署后补。
