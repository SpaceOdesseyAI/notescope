<template>
  <view class="wrap sub-wrap">
    <!-- ===== iOS large-title header ===== -->
    <view class="nav-header">
      <view class="nav-title">NoteScope Premium</view>
      <view class="nav-subtitle">Unlimited identifications · Cancel anytime</view>
    </view>

    <view class="paywall-note show" v-if="paywallMsg">{{ paywallMsg }}</view>

    <view class="lede">Two plans, same access. Free: 3 total · Trial: 10/day · Subscribed: unlimited.</view>
    <view class="plan-now">{{ planNowText }}</view>

    <view class="plan-cards">
      <view class="plan-card best">
        <view class="plan-badge">Best Value · Save 89%</view>
        <view class="plan-h">Yearly</view>
        <view class="p-price">$39.99 <text class="p-per">/ year</text></view>
        <view class="p-note">7-day free trial, then $39.99/year. 10/day in trial; unlimited after.</view>
        <view class="p-save">Weekly for a year: $363.48. Yearly: $39.99 — <text class="p-save-b">you save $323.49</text> (under $0.77/week).</view>
        <button class="btn btn-primary" :disabled="busy" @click="onTrial('yearly')">{{ busy ? busyText : "Start 7-Day Free Trial" }}</button>
      </view>
      <view class="plan-card">
        <view class="plan-h">Weekly</view>
        <view class="p-price">$6.99 <text class="p-per">/ week</text></view>
        <view class="p-note">3-day free trial, then $6.99/week. 10/day in trial; unlimited after.</view>
        <button class="btn btn-primary" :disabled="busy" @click="onTrial('weekly')">{{ busy ? busyText : "Start 3-Day Free Trial" }}</button>
      </view>
    </view>

    <!-- Cancel path, one line (review-required facts kept) -->
    <view class="cancel-card">
      <view class="cancel-p">Cancel 24+ hours before your trial ends — Settings › Subscriptions. No charge. Refunds by Apple.</view>
    </view>

    <view class="plan-msg show" v-if="planMsg">{{ planMsg }}</view>

    <view class="rules">
      <view class="rule"><text class="k">Free</text><text class="v">3 total. Re-scans don’t count.</text></view>
      <view class="rule"><text class="k">Free trial</text><text class="v">Weekly 3 days free · Yearly 7 days free · 10/day.</text></view>
      <view class="rule"><text class="k">Subscribed</text><text class="v">Auto-converts to paid when the trial ends. Then unlimited.</text></view>
      <view class="rule"><text class="k">How to cancel</text><text class="v">Settings › Subscriptions › NoteScope › Cancel.</text></view>
      <view class="rule"><text class="k">Refunds</text><text class="v">Refunds by Apple · reportaproblem.apple.com</text></view>
    </view>

    <view class="legal-row">
      <text class="legal-link" @click="openLink('terms')">Terms of Use</text>
      <text class="legal-sep"> · </text>
      <text class="legal-link" @click="openLink('privacy')">Privacy Policy</text>
      <text class="legal-sep"> · </text>
      <text class="legal-link" @click="restore">Restore Purchases</text>
    </view>
    <view class="restore-msg" v-if="restoreMsg">{{ restoreMsg }}</view>
    <view class="fineprint">Prices in USD. Charged to your Apple ID at purchase. Auto-renews unless turned off 24+ hours before the period ends.</view>
  </view>
</template>

<script>
import { PLANS, getPlan, planNowText, paywallMessage, startTrial, restorePurchases } from "@/utils/plan.js";
import { POLICY_URLS } from "@/utils/config.js";
import { tap, confirmTap } from "@/utils/haptics.js";

export default {
  data() {
    return {
      reason: "",
      paywallMsg: "",
      planMsg: "",
      restoreMsg: "",
      planNowText: "",
    };
  },
  computed: {
    busy() {
      const plan = getPlan();
      return plan.status !== "free";
    },
    busyText() {
      const plan = getPlan();
      return plan.status === "trial" ? "Free Trial Running" : "You’re Subscribed";
    },
  },
  onLoad(options) {
    this.reason = (options && options.reason) || "";
    if (this.reason === "paywall") {
      this.paywallMsg = paywallMessage();
    }
    this.refreshTexts();
  },
  onShow() {
    this.refreshTexts();
  },
  methods: {
    refreshTexts() {
      this.planNowText = planNowText();
    },
    onTrial(tier) {
      confirmTap();
      const self = this;
      startTrial(tier).then(function (res) {
        if (!res.ok) {
          self.planMsg = "Couldn’t start the subscription" + (res.error ? " (" + res.error + ")" : "") + ". Try again.";
          return;
        }
        self.planMsg =
          "Your " + PLANS[tier].trialDays + "-day free trial is running — 10 identifications a day until it converts to paid.";
        self.refreshTexts();
        // Return to the scanner so a paywalled identification can resume.
        setTimeout(function () {
          uni.navigateBack({ animationType: "slide-out-right", animationDuration: 300 });
        }, 1200);
      });
    },
    restore() {
      tap();
      const self = this;
      restorePurchases().then(function (res) {
        if (res.ok) {
          self.restoreMsg = "Purchases restored — subscription active again.";
        } else if (res.error) {
          self.restoreMsg = "Restore didn’t complete. Check you’re signed in with the same Apple ID.";
        } else {
          self.restoreMsg = "No previous subscription found.";
        }
        self.refreshTexts();
      });
    },
    openLink(kind) {
      const url = POLICY_URLS[kind];
      if (!url) return;
      // #ifdef H5
      window.open(url, "_blank");
      // #endif
      // #ifndef H5
      uni.navigateTo({
        url:
          "/pages/webview/webview?url=" + encodeURIComponent(url) +
          "&title=" + encodeURIComponent(kind === "privacy" ? "Privacy Policy" : kind === "terms" ? "Terms of Use" : "Support"),
        animationType: "slide-in-right",
        animationDuration: 300,
      });
      // #endif
    },
  },
};
</script>

<style>
/* ===== NoteScope Premium — iOS-native paywall ===== */
:root{
  --bg:#f2f2f7; --surface:#ffffff; --surface-2:#fbfbfd;
  --ink:#000000; --ink-2:#3c3c43; --muted:#6d6d72; --faint:#8e8e93;
  --line:rgba(60,60,67,.12);
  --accent:#e8a100; --accent-press:#c78d00; --accent-soft:#fff6db;
  --link:#007aff; --green:#248a3d; --green-bg:#e8f6ec;
  --amber:#b25e09; --amber-bg:#fdf3e3;
  --r-md:12px; --r-lg:16px; --r-xl:20px; --r-pill:999px;
  --shadow:0 4px 24px rgba(0,0,0,.06);
}
@media (prefers-color-scheme: dark){
  :root{
    --bg:#000000; --surface:#1c1c1e; --surface-2:#2c2c2e;
    --ink:#ffffff; --ink-2:#ebebf5; --muted:#a1a1a6; --faint:#8e8e93;
    --line:rgba(255,255,255,.14);
    --accent:#ffb340; --accent-press:#e8a100; --accent-soft:rgba(255,179,64,.14);
    --link:#2997ff; --green:#30d158; --green-bg:rgba(48,209,88,.14);
    --amber:#ffb340; --amber-bg:rgba(255,179,64,.14);
    --shadow:0 4px 24px rgba(0,0,0,.5);
  }
}
*{box-sizing:border-box;}
page{background:var(--bg);}
.wrap{max-width:430px;margin:0 auto;padding:0 16px calc(110px + env(safe-area-inset-bottom));font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","SF Pro Display","Helvetica Neue",Arial,sans-serif;-webkit-font-smoothing:antialiased;color:var(--ink);line-height:1.5;}
.nav-header{padding:calc(12px + env(safe-area-inset-top)) 4px 12px;}
.nav-title{font-size:34px;font-weight:700;letter-spacing:-.02em;line-height:1.1;}
.nav-subtitle{margin-top:2px;font-size:15px;color:var(--muted);}
.lede{color:var(--muted);margin:4px 4px 16px;font-size:15px;line-height:1.55;}
.plan-now{margin:0 0 16px;font-size:15px;font-weight:600;color:var(--ink-2);background:var(--surface);border:1px solid var(--line);border-radius:var(--r-md);padding:12px;line-height:1.55;}
.plan-cards{display:flex;flex-direction:column;gap:16px;margin-bottom:16px;}
.plan-card{border:1px solid var(--line);border-radius:var(--r-lg);padding:20px 16px;background:var(--surface);position:relative;box-shadow:var(--shadow);}
.plan-card.best{border:2px solid var(--accent);}
.plan-badge{position:absolute;top:-11px;right:14px;background:var(--accent);color:#fff;font-size:12px;font-weight:700;border-radius:var(--r-pill);padding:4px 10px;}
.plan-h{margin:0;font-size:17px;font-weight:600;color:var(--muted);}
.p-price{margin:4px 0;font-size:34px;font-weight:700;letter-spacing:-.01em;font-variant-numeric:tabular-nums;}
.p-per{font-size:15px;font-weight:500;color:var(--muted);}
.p-note{margin:0 0 14px;color:var(--muted);font-size:15px;line-height:1.55;}
.p-save{margin:0 0 14px;font-size:15px;line-height:1.6;color:var(--ink-2);background:var(--surface-2);border:1px solid var(--line);border-radius:var(--r-md);padding:12px;}
.p-save-b{color:var(--green);font-weight:700;}
.plan-card .btn{width:100%;}
.btn{appearance:none;border:0;border-radius:var(--r-md);font-size:17px;font-weight:600;padding:12px 20px;line-height:1.2;display:flex;align-items:center;justify-content:center;min-height:50px;font-family:inherit;cursor:pointer;}
.btn:active{transform:scale(.98);opacity:.85;}
.btn-primary{background:var(--accent);color:#fff;}
.btn-primary:disabled{background:var(--faint);}
.paywall-note{display:block;margin:0 0 12px;border-radius:var(--r-md);padding:12px;font-size:15px;line-height:1.6;background:var(--amber-bg);color:var(--ink-2);font-weight:500;}
.plan-msg{display:block;margin:0 0 12px;font-size:15px;line-height:1.6;color:var(--green);font-weight:500;}
.cancel-card{margin:0 0 16px;background:var(--surface);border:1px solid var(--line);border-radius:var(--r-lg);padding:16px;box-shadow:var(--shadow);}
.cancel-p{font-size:15px;line-height:1.6;color:var(--ink-2);margin:0;}
.fineprint{margin:0 4px 16px;font-size:13px;color:var(--faint);line-height:1.6;}
.rules{display:flex;flex-direction:column;margin:0 0 20px;background:var(--surface);border:1px solid var(--line);border-radius:var(--r-lg);overflow:hidden;}
.rule{display:flex;gap:12px;padding:12px 16px;border-bottom:1px solid var(--line);font-size:15px;color:var(--ink-2);line-height:1.6;}
.rule:last-child{border-bottom:0;}
.rule .k{flex:0 0 84px;font-weight:600;color:var(--ink);}
.rule .v{flex:1;}
.legal-row{text-align:center;margin:0 0 8px;font-size:15px;}
.legal-link{color:var(--link);font-weight:500;}
.legal-sep{color:var(--faint);}
.restore-msg{text-align:center;font-size:14px;line-height:1.6;color:var(--green);font-weight:500;margin:0 0 12px;}
</style>
