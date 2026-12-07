<template>
  <view class="wrap">
    <view class="nav-header">
      <view class="nav-title">Collection</view>
      <view class="nav-subtitle">Saved notes &amp; values</view>
    </view>

    <view v-if="!collection.length" class="col-empty">
      <view class="col-empty-glyph">$</view>
      <view class="col-empty-h">No saved notes yet</view>
      <view class="col-empty-p">Saved notes appear here.</view>
      <button class="btn btn-primary" @click="goScan">Identify a Note</button>
    </view>

    <view v-else>
      <view class="col-total">
        <text class="t">{{ collection.length }} {{ collection.length === 1 ? "note" : "notes" }} · {{ collectionTotalMoney }}</text>
        <text class="s">Total, based on midpoints{{ collectionUnconfirmed > 0 ? " · " + collectionUnconfirmed + " unconfirmed" : "" }}</text>
      </view>
      <view class="col-list">
        <view v-for="(x, i) in collection" :key="x.key" class="col-item">
          <image v-if="x.thumb" class="col-img" :src="x.thumb" mode="aspectFill" />
          <view v-else class="col-img col-img-empty"></view>
          <view class="info">
            <view class="col-h">{{ x.name }}</view>
            <view class="meta" v-if="x.serial || x.date">{{ x.serial ? "Serial " + x.serial : "" }}{{ x.serial && x.date ? " · " : "" }}{{ x.date ? "Saved " + fmtDateStr(x.date) : "" }}</view>
            <view class="col-line" v-if="x.unconfirmed"><text class="unconf">Unconfirmed</text> · {{ x.detail }} · No value yet</view>
            <view class="col-line" v-else>{{ x.rangeText ? x.rangeText + " · " + x.gradeLabel : rangeTextStr(x.low, x.high) + " · Mid " + moneyStr(x.mid) + " · " + x.gradeLabel }}</view>
          </view>
          <button class="col-del" @click="removeItem(i)">Remove</button>
        </view>
      </view>
    </view>

    <view class="col-note">Stored only on this device.</view>
  </view>
</template>

<script>
import { loadCol, removeFromCollection, collectionTotals } from "@/utils/collection.js";
import { formatMoney, formatRangeUSD, formatDateSaved } from "@/utils/format.js";
import { tap } from "@/utils/haptics.js";

export default {
  data() {
    return { collection: [] };
  },
  computed: {
    collectionTotalMoney() {
      return formatMoney(collectionTotals(this.collection).total);
    },
    collectionUnconfirmed() {
      return this.collection.length - collectionTotals(this.collection).confirmed;
    },
  },
  onShow() {
    this.collection = loadCol();
  },
  methods: {
    fmtDateStr(iso) {
      return formatDateSaved(iso);
    },
    moneyStr(n) {
      return formatMoney(n);
    },
    rangeTextStr(lo, hi) {
      return formatRangeUSD(lo, hi);
    },
    removeItem(i) {
      this.collection = removeFromCollection(i);
    },
    goScan() {
      tap();
      uni.switchTab({ url: "/pages/index/index" });
    },
  },
};
</script>

<style>
:root{
  --bg:#f5f5f7; --surface:#ffffff; --surface-2:#f9f9fb;
  --ink:#1c1c1e; --ink-2:#3c3c43; --muted:#636366; --faint:#8e8e93;
  --line:rgba(60,60,67,.12); --line-strong:rgba(60,60,67,.29);
  --primary:#8d4b00; --accent:#f59e0b; --on-accent:#1c1408; --link:#8d4b00; --green:#006b2c; --green-bg:#e7f5e3;
  --amber:#8d4b00; --amber-bg:#ffede3; --danger:#d70015;
  --r-md:14px; --r-lg:16px; --r-xl:22px; --r-pill:999px;
  --shadow:0 2px 10px rgba(28,28,30,.04);
  --font-display:"Mulish",-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,sans-serif;
  --font-body:"Instrument Sans",-apple-system,BlinkMacSystemFont,"SF Pro Text","Helvetica Neue",Arial,sans-serif;
}
@media (prefers-color-scheme: dark){
  :root{
    --bg:#121214; --surface:#1c1c1e; --surface-2:#242426;
    --ink:#f5f5f7; --ink-2:#ebebf5; --muted:#aeaeb2; --faint:#8e8e93;
    --line:rgba(255,255,255,.14); --line-strong:rgba(255,255,255,.3);
    --primary:#ffb77d; --accent:#f59e0b; --on-accent:#1c1408; --link:#2997ff; --green:#30d158; --green-bg:rgba(48,209,88,.14);
    --amber:#ffb77d; --amber-bg:rgba(255,179,64,.14); --danger:#ff6961;
    --shadow:0 4px 24px rgba(0,0,0,.5);
  }
}
*{box-sizing:border-box;}
page{background:var(--bg);}
.wrap{max-width:430px;margin:0 auto;padding:0 16px calc(110px + env(safe-area-inset-bottom));font-family:var(--font-body);-webkit-font-smoothing:antialiased;color:var(--ink);line-height:1.5;}
.nav-header{padding:calc(12px + env(safe-area-inset-top)) 4px 12px;}
.nav-title{font-family:var(--font-display);font-size:34px;font-weight:700;letter-spacing:-.02em;line-height:1.1;}
.nav-subtitle{margin-top:2px;font-size:15px;color:var(--muted);}
.btn{appearance:none;border:0;border-radius:12px;font-size:17px;font-weight:600;padding:12px 20px;display:flex;align-items:center;justify-content:center;min-height:50px;font-family:inherit;cursor:pointer;}
.btn:active{transform:scale(.98);opacity:.85;}
.btn-primary{background:var(--primary);color:#fff;}
.col-total{display:flex;flex-wrap:wrap;gap:2px 12px;align-items:baseline;justify-content:space-between;background:var(--surface);border:1px solid var(--line);border-radius:16px;box-shadow:var(--shadow);padding:14px 16px;margin-bottom:8px;}
.col-total .t{font-size:22px;font-weight:700;font-variant-numeric:tabular-nums;}
.col-total .s{color:var(--muted);font-size:14px;}
.col-list{display:flex;flex-direction:column;gap:8px;}
.col-item{display:flex;gap:10px;align-items:center;background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:10px;box-shadow:var(--shadow);}
.col-item .col-img{width:96px;height:62px;object-fit:cover;border-radius:8px;flex:0 0 96px;background:var(--surface-2);}
.col-item .info{flex:1;min-width:0;}
.col-item .col-h{margin:0 0 2px;font-size:16px;font-weight:600;line-height:1.35;}
.col-item .meta{font-size:12px;color:var(--faint);}
.col-item .col-line{margin:0;font-size:13px;color:var(--muted);line-height:1.5;}
.col-item .unconf{color:var(--amber);font-weight:600;}
.col-del{appearance:none;border:1px solid var(--line);background:transparent;color:var(--danger);border-radius:999px;padding:6px 12px;font-size:14px;cursor:pointer;font-family:inherit;flex:0 0 auto;min-height:44px;}
.col-empty{text-align:center;color:var(--muted);font-size:15px;line-height:1.7;background:var(--surface);border:1px solid var(--line);border-radius:20px;box-shadow:var(--shadow);padding:36px 20px;}
.col-empty-glyph{width:72px;height:72px;margin:0 auto 14px;border-radius:50%;background:var(--amber-bg);color:var(--amber);font-size:36px;font-weight:700;display:flex;align-items:center;justify-content:center;}
.col-empty-h{font-size:17px;font-weight:700;margin-bottom:4px;color:var(--ink);}
.col-empty-p{font-size:14px;line-height:1.6;margin:0 auto 18px;max-width:280px;}
.col-empty .btn{width:100%;}
.col-note{margin:16px 4px 0;font-size:13px;color:var(--faint);line-height:1.55;}
</style>
