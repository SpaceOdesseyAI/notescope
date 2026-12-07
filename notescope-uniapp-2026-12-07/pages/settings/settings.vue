<template>
  <view class="wrap">
    <view class="nav-header">
      <view class="nav-title">Settings</view>
      <view class="nav-subtitle">Plan, catalog and support</view>
    </view>

    <view class="group-h">Your plan</view>
    <view class="group">
      <view class="g-row">
        <view class="g-txt"><text class="g-t">Current plan</text><text class="g-s">{{ planNowText }}</text></view>
      </view>
      <view class="g-row g-row-btn" @click="openSubscribe">
        <view class="g-txt"><text class="g-t">Plans &amp; pricing</text><text class="g-s">Weekly $6.99 · Yearly $39.99 · Free trials included</text></view>
        <text class="g-chev">›</text>
      </view>
    </view>

    <view class="group-h">About NoteScope</view>
    <view class="group">
      <view class="g-row">
        <view class="g-txt"><text class="g-t">Catalog</text><text class="g-s">155 varieties · 6 regions. Prices from the catalog, never the AI.</text></view>
      </view>
      <view class="g-row">
        <view class="g-txt"><text class="g-t">Same note, same price</text><text class="g-s">Same photo, same result — every time.</text></view>
      </view>
      <view class="g-row">
        <view class="g-txt"><text class="g-t">Version</text><text class="g-s">NoteScope 1.0 · Banknote Identifier</text></view>
      </view>
    </view>

    <view class="group-h">Support</view>
    <view class="group">
      <view class="g-row g-row-btn" @click="openLink('terms')">
        <view class="g-txt"><text class="g-t">Terms of Use</text></view>
        <text class="g-chev">›</text>
      </view>
      <view class="g-row g-row-btn" @click="openLink('privacy')">
        <view class="g-txt"><text class="g-t">Privacy Policy</text></view>
        <text class="g-chev">›</text>
      </view>
      <view class="g-row g-row-btn" @click="openLink('support')">
        <view class="g-txt"><text class="g-t">Support</text></view>
        <text class="g-chev">›</text>
      </view>
      <view class="g-row g-row-btn" @click="rateApp">
        <view class="g-txt"><text class="g-t">Rate NoteScope</text></view>
        <text class="g-chev">›</text>
      </view>
    </view>

    <view class="footer">Prices are reference ranges, not a formal appraisal or authentication. NoteScope · Banknote Identifier</view>
  </view>
</template>

<script>
import { planNowText } from "@/utils/plan.js";
import { POLICY_URLS } from "@/utils/config.js";
import { openStoreReview } from "@/utils/review.js";
import { tap } from "@/utils/haptics.js";

export default {
  data() {
    return { planNowText: "" };
  },
  onShow() {
    this.planNowText = planNowText();
  },
  methods: {
    openSubscribe() {
      tap();
      uni.navigateTo({ url: "/pages/subscribe/subscribe", animationType: "slide-in-right", animationDuration: 300 });
    },
    rateApp() {
      tap();
      const r = openStoreReview();
      if (!r.store) {
        uni.showToast({ title: "Thanks! You can rate NoteScope on the App Store.", icon: "none", duration: 2500 });
      }
    },
    openLink(kind) {
      tap();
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
:root{
  --bg:#f5f5f7; --surface:#ffffff; --surface-2:#f9f9fb;
  --ink:#1c1c1e; --ink-2:#3c3c43; --muted:#636366; --faint:#8e8e93;
  --line:rgba(60,60,67,.12);
  --primary:#8d4b00; --accent:#f59e0b; --on-accent:#1c1408; --link:#007aff;
  --r-md:14px; --r-lg:16px; --r-xl:22px;
  --shadow:0 2px 10px rgba(28,28,30,.04);
  --font-display:"Mulish",-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,sans-serif;
  --font-body:"Instrument Sans",-apple-system,BlinkMacSystemFont,"SF Pro Text","Helvetica Neue",Arial,sans-serif;
}
@media (prefers-color-scheme: dark){
  :root{
    --bg:#121214; --surface:#1c1c1e; --surface-2:#242426;
    --ink:#f5f5f7; --ink-2:#ebebf5; --muted:#aeaeb2; --faint:#8e8e93;
    --line:rgba(255,255,255,.14);
    --primary:#ffb77d; --accent:#f59e0b; --on-accent:#1c1408; --link:#2997ff;
    --shadow:0 4px 24px rgba(0,0,0,.5);
  }
}
*{box-sizing:border-box;}
page{background:var(--bg);}
.wrap{max-width:430px;margin:0 auto;padding:0 16px calc(110px + env(safe-area-inset-bottom));font-family:var(--font-body);-webkit-font-smoothing:antialiased;color:var(--ink);line-height:1.5;}
.nav-header{padding:calc(12px + env(safe-area-inset-top)) 4px 12px;}
.nav-title{font-family:var(--font-display);font-size:34px;font-weight:700;letter-spacing:-.02em;line-height:1.1;}
.nav-subtitle{margin-top:2px;font-size:15px;color:var(--muted);}
.group-h{font-size:13px;font-weight:600;color:var(--muted);text-transform:uppercase;letter-spacing:.04em;margin:20px 4px 8px;}
.group{background:var(--surface);border:1px solid var(--line);border-radius:16px;overflow:hidden;box-shadow:var(--shadow);}
.g-row{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:13px 16px;border-bottom:1px solid var(--line);min-height:54px;}
.g-row:last-child{border-bottom:0;}
.g-row-btn{cursor:pointer;}
.g-row-btn:active{background:var(--surface-2);}
.g-txt{display:flex;flex-direction:column;gap:1px;flex:1;min-width:0;}
.g-t{font-size:16px;font-weight:500;}
.g-s{font-size:13px;color:var(--muted);line-height:1.45;}
.g-chev{font-size:22px;color:var(--faint);flex:0 0 auto;}
.footer{padding:28px 4px 8px;text-align:left;color:var(--faint);font-size:13px;line-height:1.7;}
</style>
