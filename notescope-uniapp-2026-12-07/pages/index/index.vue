<template>
  <view class="wrap">
    <!-- ===== iOS large-title header ===== -->
    <view class="nav-header">
      <view class="nav-title">NoteScope</view>
      <view class="nav-subtitle">Banknote Identifier · Snap, Identify &amp; Collect</view>
      <view class="usage-line" v-if="usageText">{{ usageText }}</view>
    </view>

    <view class="section" id="scan">
      <view class="card">
        <!-- ===== Capture zone: dark viewfinder ===== -->
        <view id="captureZone" v-if="!front">
          <view class="viewfinder">
            <view class="vf-top">
              <view class="vf-pill">NoteScope</view>
              <button class="vf-lib" @click="chooseFromLibrary('front')" aria-label="Choose from Library">Library</button>
            </view>
            <view class="vf"><i class="tl"></i><i class="tr"></i><i class="bl"></i><i class="br"></i></view>
            <view class="vf-note">
              <view class="vf-glyph">$</view>
              <view class="vf-title">Snap a banknote to identify it</view>
              <view class="vf-sub">All four corners in frame.</view>
            </view>
            <view class="shutter-row">
              <button class="shutter" @click="takePhoto('front')" aria-label="Take photo"><view class="shutter-inner"></view></button>
            </view>
          </view>
          <view class="hint">Photo sent for identification only.</view>
          <view class="hint">155 varieties · US · UK · Canada · Australia · NZ · Eurozone</view>
        </view>

        <!-- ===== Photos ===== -->
        <view class="photos show" v-if="front">
          <view class="photo-grid">
            <view class="photo-slot">
              <image class="photo-img" :src="front" mode="aspectFill" />
              <view class="cap">{{ frontCap }}</view>
            </view>
            <view class="photo-slot">
              <image v-if="back" class="photo-img" :src="back" mode="aspectFill" />
              <view v-else class="slot-empty">
                <view class="slot-empty-txt">Add a back photo — more reliable</view>
                <view class="row">
                  <button class="btn btn-ghost btn-small" @click="takePhoto('back')">Photograph Back</button>
                  <button class="btn btn-ghost btn-small" @click="chooseFromLibrary('back')">Upload Back</button>
                </view>
              </view>
              <view class="cap">Back · optional</view>
            </view>
          </view>
          <view class="btn-row">
            <button class="btn btn-ghost btn-small" @click="resetAll">Start Over</button>
          </view>
        </view>

        <!-- ===== Identifying (skeleton loading state) ===== -->
        <view class="identifying show" v-if="identifying">
          <view class="id-spin"></view>
          <view class="id-title">Identifying your note…</view>
          <view class="id-sub">Reading your note and looking up its price.</view>
          <view class="skel">
            <view class="skel-img"></view>
            <view class="skel-row" style="width:82%"></view>
            <view class="skel-row" style="width:64%"></view>
            <view class="skel-row" style="width:74%"></view>
            <view class="skel-row" style="width:52%"></view>
          </view>
        </view>

        <!-- ===== Manual feature check ===== -->
        <view class="verify show" id="verify" v-if="showVerify">
          <view class="fallback-note show" v-if="fallbackNote">{{ fallbackNote }}</view>
          <view class="card-h">Check your bill</view>
          <view class="card-sub">Pick the country first — the checklist adapts.</view>

          <view class="field">
            <view class="flabel">Country / region</view>
            <picker mode="selector" :range="countryLabels" :value="countryIndex" @change="onCountryPicker">
              <view class="yearsel picker-display">{{ countryLabels[countryIndex] }}<text class="picker-chev">›</text></view>
            </picker>
          </view>

          <view v-if="isIntlCountry">
            <view class="field">
              <view class="flabel">Variety <text class="flabel-small">Pick the closest match</text></view>
              <picker mode="selector" :range="varietyLabels" :value="varietyIndex" @change="onVarietyPicker" :disabled="isNoPriceCountry">
                <view class="yearsel picker-display">{{ varietyIndex > 0 ? varietyLabels[varietyIndex] : "Select the closest variety" }}<text class="picker-chev">›</text></view>
              </picker>
            </view>
            <view class="hint intl-note">{{ intlNote }}</view>
          </view>

          <view v-if="!isIntlCountry">
            <view class="field">
              <view class="flabel">Denomination <text class="flabel-small">The large number in each corner</text></view>
              <view class="seg" data-group="denom">
                <button v-for="d in denomOptions" :key="d" type="button" class="seg-btn" :class="{ on: features.denom === d }" @click="setSeg('denom', d)">${{ d }}</button>
              </view>
            </view>
            <view class="field">
              <view class="flabel">Seal color <text class="flabel-small">The round seal on the front</text></view>
              <view class="seg" data-group="seal">
                <button type="button" class="seg-btn" :class="{ on: features.seal === 'blue' }" @click="setSeg('seal', 'blue')"><text class="cdot" style="background:#2f6fd0;"></text>Blue</button>
                <button type="button" class="seg-btn" :class="{ on: features.seal === 'red' }" @click="setSeg('seal', 'red')"><text class="cdot" style="background:#c0392b;"></text>Red</button>
                <button type="button" class="seg-btn" :class="{ on: features.seal === 'green' }" @click="setSeg('seal', 'green')"><text class="cdot" style="background:#2e8b57;"></text>Green</button>
              </view>
            </view>
            <view class="field">
              <view class="flabel">Series year <text class="flabel-small">Near the bottom of the bill</text></view>
              <picker mode="selector" :range="yearLabels" :value="yearIndex < 0 ? 0 : yearIndex" @change="onYearPicker">
                <view class="yearsel picker-display">{{ yearDisplay }}<text class="picker-chev">›</text></view>
              </picker>
            </view>
          </view>

          <view class="field">
            <view class="flabel">Star note? <text class="flabel-small">★ next to the serial number</text></view>
            <view class="seg" data-group="star">
              <button type="button" class="seg-btn" :class="{ on: features.star === 'yes' }" @click="setSeg('star', 'yes')">Yes · Has ★</button>
              <button type="button" class="seg-btn" :class="{ on: features.star === 'no' }" @click="setSeg('star', 'no')">No</button>
              <button type="button" class="seg-btn" :class="{ on: features.star === 'unknown' }" @click="setSeg('star', 'unknown')">Can’t tell</button>
            </view>
          </view>
          <view class="field">
            <view class="flabel">Condition <text class="flabel-small">Pick the closest match</text></view>
            <view class="seg" data-group="grade">
              <button type="button" class="seg-btn" :class="{ on: features.grade === 'circ' }" @click="setSeg('grade', 'circ')">Circulated</button>
              <button type="button" class="seg-btn" :class="{ on: features.grade === 'light' }" @click="setSeg('grade', 'light')">About Uncirculated</button>
              <button type="button" class="seg-btn" :class="{ on: features.grade === 'au' }" @click="setSeg('grade', 'au')">Uncirculated</button>
            </view>
          </view>
          <view class="form-err show" v-if="formErr">{{ formErr }}</view>
          <view class="btn-row">
            <button class="btn btn-primary" @click="onMatch">See My Price</button>
          </view>
        </view>

        <!-- ===== Progress ===== -->
        <view class="progress show" v-if="progressVisible">
          <view class="steps">
            <view v-for="(s, i) in progressSteps" :key="i" class="step-li" :class="{ active: progressStep === i, done: progressStep > i }">
              <view class="dot">{{ progressStep > i ? "✓" : "" }}</view>
              <text>{{ s }}</text>
            </view>
          </view>
        </view>

        <!-- ===== Top-3 candidates: we don't guess ===== -->
        <view class="cands show" v-if="candidates.length">
          <view class="cands-h">We don’t guess — pick the closest match</view>
          <view class="lead">More than one variety matches. Check the signatures and series letter, then pick the closest.</view>
          <view v-for="e in candidates" :key="e.id" class="cand">
            <view class="cand-h">{{ e.name }}</view>
            <view class="en">{{ e.en }}</view>
            <view class="diff">
              <view><text class="diff-b">Signatures:</text> {{ e.sig }}</view>
              <view><text class="diff-b">Series:</text> {{ e.yl }}</view>
              <view><text class="diff-b">Star note:</text> {{ e.star ? "Yes · Star replacement note" : "No · Regular serial" }}</view>
            </view>
            <view class="cprice">Reference value in “{{ gradeLabel }}” condition: {{ candPrice(e) }}</view>
            <button class="btn btn-primary btn-small" @click="pickCandidate(e.id)">This Is My Variety</button>
          </view>
        </view>

        <!-- ===== No match + manual entry ===== -->
        <view class="nomatch show" v-if="showNomatch">
          <view class="nomatch-h">Not in the catalog yet</view>
          <view class="nomatch-p">No catalog entry matches these features. Double-check the series letter and seal color, or save the note manually.</view>
          <input class="text-input" v-model="manualYear" placeholder="Year / variety (e.g., Series 1928-D)" />
          <input class="text-input" v-model="manualSig" placeholder="Signatures (e.g., Julian / Morgenthau)" />
          <view class="btn-row">
            <button class="btn btn-primary" @click="manualSave">Save as Unconfirmed</button>
            <button class="btn btn-ghost" @click="backToVerify">Go Back &amp; Edit Features</button>
          </view>
          <view class="manual-saved show" v-if="manualSaved">Saved to Collection as an unconfirmed entry — no value assigned yet.</view>
        </view>

        <!-- ===== Result ===== -->
        <view class="result show" v-if="result">
          <view class="result-head">
            <view :class="result.badgeCls">● {{ result.badgeTxt }}</view>
            <view class="badge badge-same">Rescan same photo · Same result</view>
          </view>
          <view class="result-eyebrow">Banknote Identified</view>
          <view class="result-title">{{ result.title }}</view>
          <view class="en" v-if="result.sub">{{ result.sub }}</view>
          <image v-if="front" class="result-img" :src="front" mode="aspectFill" />
          <!-- Price hero: range, midpoint, dealer buy range -->
          <view class="price-hero" v-if="result.kind === 'us' && result.saveItem && result.saveItem.low != null">
            <view class="ph-label">Reference Price Range</view>
            <view class="ph-range">{{ rangeTextStr(result.saveItem.low, result.saveItem.high) }}</view>
            <view class="ph-sub2">Estimated collector value · {{ gradeLabel }}</view>
            <view class="ph-grid">
              <view class="ph-cell">
                <view class="ph-cell-k">Midpoint</view>
                <view class="ph-cell-v">{{ moneyStr(result.saveItem.mid) }}</view>
              </view>
              <view class="ph-cell">
                <view class="ph-cell-k">Dealer Buy Range</view>
                <view class="ph-cell-v">{{ rangeTextStr(Math.round(result.saveItem.mid * 0.6), Math.round(result.saveItem.mid * 0.75)) }}</view>
              </view>
            </view>
            <view class="ph-sub">60–75% of the midpoint.</view>
          </view>
          <!-- Differentiator 1: same note, same price -->
          <view class="same-banner">
            <view class="same-ico">✓</view>
            <view class="same-txt"><text class="same-b">Same note, same price — every time.</text></view>
          </view>
          <view class="spec">
            <view v-for="(row, i) in visibleSpecRows" :key="i" class="srow" :class="row.cls || ''">
              <view class="srow-dt">{{ row.label }}</view>
              <view class="srow-dd">{{ row.value }}</view>
            </view>
          </view>
          <!-- Trial timing: after the 2nd free identification -> "1 left" notice; on the last free identification -> trial CTA directly under the dealer-buy range (the last row of the spec table above) -->
          <view class="trial-inline" v-if="trialNotice === 'one-left'">
            <text class="trial-inline-txt">1 free identification left</text>
            <button class="btn btn-primary btn-small" @click="openSubscribe('one-left')">Start Free Trial</button>
          </view>
          <view class="trial-inline trial-inline-cta" v-if="trialNotice === 'last-free'">
            <button class="btn btn-primary" @click="openSubscribe('last-free')">Start 3-Day Free Trial</button>
            <view class="trial-inline-sub">10/day in trial · Unlimited when subscribed</view>
          </view>
          <view class="spec-note" v-if="result.note">{{ result.note }}</view>
          <view :class="result.verdictCls" v-if="result.verdictTitle"><text class="verdict-b">{{ result.verdictTitle }}</text>{{ result.verdictText }}</view>
          <!-- Trust chips: the 4 differentiators, kept short -->
          <view class="trust-chips">
            <text class="chip"><text class="ck">✓</text> Catalog price</text>
            <text class="chip"><text class="ck">✓</text> Dealer buy range</text>
            <text class="chip"><text class="ck">✓</text> Clear trial terms</text>
            <text class="chip"><text class="ck">✓</text> We never guess</text>
          </view>
          <view class="save-row" v-if="result.showSave">
            <button class="btn btn-primary" :disabled="saved" @click="saveToCollection">{{ saved ? "Saved to Collection" : "Save to My Collection" }}</button>
          </view>
          <view class="share-row" v-if="result.showSave">
            <button class="btn btn-ghost" @click="shareFind">Share My Find</button>
            <text class="save-note" v-if="shareNote">{{ shareNote }}</text>
          </view>
          <view class="lock-note" v-if="result.planNote">{{ result.planNote }}</view>
          <view class="review-prompt" v-if="showReviewPrompt">
            <view class="review-prompt-txt">Enjoying NoteScope? Rate us.</view>
            <view class="review-prompt-actions">
              <button class="btn btn-primary btn-small" @click="openReview">Rate NoteScope</button>
              <button class="btn btn-ghost btn-small" @click="dismissReviewPrompt">Not Now</button>
            </view>
          </view>
        </view>

        <!-- ===== Samples ===== -->
        <view class="samples">
          <view class="sheet-sum" :class="{ open: showSamples }" @click="showSamples = !showSamples">No photo handy? Try a sample bill<text class="chev">›</text></view>
          <view v-if="showSamples">
            <view class="samples-note">Three real bills — tap one:</view>
            <view class="sample-grid">
              <view v-for="s in sampleList" :key="s.key" class="sample" @click="useSample(s.key)">
                <image class="sample-img" :src="s.img" mode="aspectFill" />
                <text class="sample-label">{{ s.label }}</text>
              </view>
            </view>
          </view>
        </view>
      </view>
    </view>

    <!-- ===== Why the same photo gives the same price ===== -->
    <view class="sheet">
      <view class="sheet-sum" :class="{ open: showWhy }" @click="showWhy = !showWhy">Why the same photo gives the same price<text class="chev">›</text></view>
      <view v-if="showWhy" class="why">
        <view class="why-p"><text class="why-b">Variety first.</text> AI reads your photo; prices come from the 155-variety catalog, never from the AI.</view>
        <view class="why-p"><text class="why-b">Same photo, same result.</text> Each photo gets a fingerprint — the same photo always returns the same price.</view>
        <view class="why-p"><text class="why-b">A range, not false precision.</text> If a variety isn’t in the catalog, we say so — we never invent a result.</view>
      </view>
    </view>

    <!-- ===== Photo tips ===== -->
    <view class="sheet">
      <view class="sheet-sum" :class="{ open: showTips }" @click="showTips = !showTips">How to get a good photo<text class="chev">›</text></view>
      <view v-if="showTips">
        <view class="tips">
          <view class="tip">Full front, all four corners in frame.</view>
          <view class="tip">Even, glare-free light.</view>
          <view class="tip">Add a back photo — it confirms the variety.</view>
        </view>
      </view>
    </view>

    <!-- ===== Plans & pricing teaser ===== -->
    <view class="sheet trial-card">
      <view class="sheet-sum trial-sum" :class="{ open: showPlans }" @click="showPlans = !showPlans">
        <view class="trial-sum-txt">Plans &amp; pricing<text class="wk">Weekly $6.99 · Yearly $39.99 · Free trials included</text></view>
        <text class="chev">›</text>
      </view>
      <view v-if="showPlans">
        <view class="lede">Two plans, same access. Free: 20 total · Trial: 10/day · Subscribed: unlimited.</view>
        <view class="plan-now">{{ planNowText }}</view>
        <view class="trial-cta">
          <button class="btn btn-primary" @click="openSubscribe('plans')">View Plans &amp; Pricing</button>
        </view>
        <view class="fineprint">Auto-renews until canceled. Cancel 24+ hours before your trial ends (Settings › Subscriptions) to avoid being charged. Refunds by Apple.</view>
      </view>
    </view>

    <view class="footer">
      <view class="src">Prices are reference ranges, not a formal appraisal or authentication.</view>
      <view class="src">Catalog sources (2 Dec 2026): US market bands; UK, Canada, Australia, NZ, Eurozone — Numista, Krause, PMG, Charlton, Spink.</view>
      <view class="footer-links">
        <text class="footer-link" @click="openLink('terms')">Terms of Use</text>
        <text class="footer-sep"> · </text>
        <text class="footer-link" @click="openLink('privacy')">Privacy Policy</text>
        <text class="footer-sep"> · </text>
        <text class="footer-link" @click="openLink('support')">Support</text>
      </view>
      <view>NoteScope · Banknote Identifier</view>
    </view>
  </view>

  <!-- ===== First-run onboarding (3 cards + Skip, once) ===== -->
  <view class="onboard" v-if="showOnboarding">
    <view class="onboard-card">
      <view class="onboard-skip" @click="dismissOnboarding">Skip</view>
      <swiper class="onboard-swiper" :current="onboardIndex" @change="onOnboardSwipe" :indicator-dots="false">
        <swiper-item v-for="(c, i) in onboardCards" :key="i">
          <view class="onboard-slide">
            <view class="onboard-ico">{{ c.ico }}</view>
            <view class="onboard-h">{{ c.title }}</view>
            <view class="onboard-p">{{ c.body }}</view>
          </view>
        </swiper-item>
      </swiper>
      <view class="onboard-dots">
        <view v-for="(c, i) in onboardCards" :key="i" class="onboard-dot" :class="{ on: onboardIndex === i }"></view>
      </view>
      <button class="btn btn-primary onboard-cta" @click="onboardNext">{{ onboardIndex === onboardCards.length - 1 ? "Start Identifying" : "Next" }}</button>
    </view>
  </view>

  <!-- ===== Fixed bottom action bar (sits above the native tab bar) ===== -->
  <view class="tabbar">
    <button v-if="tabMode !== 'startover'" class="btn btn-primary tab-main" :disabled="tabMainDisabled" @click="tabMainAction">{{ tabMainText }}</button>
    <button class="btn btn-ghost tab-sub" @click="tabSubAction">{{ tabSubText }}</button>
  </view>

  <canvas canvas-id="procCanvas" :style="canvasStyle" style="position:fixed;left:-9999px;top:0;"></canvas>
</template>

<script>
import {
  COUNTRY_META,
  NO_PRICE_COUNTRIES,
  COUNTRY_ORDER,
  SAMPLES,
  SEAL_LABEL,
  GRADE_LABEL,
  entriesFor,
  entryById,
  findMatches,
  priceOf,
  bandFor,
  dealerRange,
} from "@/utils/catalogue.js";
import {
  formatMoney,
  formatRangeUSD,
  formatDualRange,
  formatDualValue,
} from "@/utils/format.js";
import { tap, confirmTap } from "@/utils/haptics.js";
import {
  getPlan,
  freeRemaining,
  planNoteText,
  usageLineText,
  planNowText,
  tryConsumeIdentification,
  canIdentifyNew,
  recordIdentification,
  applyServerUsage,
  noteServerQuotaBlock,
} from "@/utils/plan.js";
import {
  shouldShowReviewPrompt,
  markReviewPromptShown,
  openStoreReview,
} from "@/utils/review.js";
import { loadCol, addToCollection } from "@/utils/collection.js";
import { identifyPhoto, hashString } from "@/utils/identify.js";
import { POLICY_URLS } from "@/utils/config.js";

const DENOM_OPTIONS = ["1", "2", "5", "10", "20", "50", "100"];
const YEAR_OPTIONS = ["1928", "1934", "1935", "1953", "1957", "1963", "1976", "1995", "2003"];

export default {
  data() {
    return {
      front: "",
      frontDataUrl: "",
      frontCap: "Front",
      back: "",
      backDataUrl: "",
      hash: "",
      sampleEntry: "",
      country: "ALL",
      varietyId: "",
      features: { denom: null, seal: null, yr: null, star: null, grade: "circ" },
      identifying: false,
      showVerify: false,
      fallbackNote: "",
      formErr: "",
      progressVisible: false,
      progressStep: 0,
      progressSteps: [
        "Locking photo fingerprint",
        "Matching the catalog",
        "Building your price range",
      ],
      candidates: [],
      showNomatch: false,
      manualYear: "",
      manualSig: "",
      manualSaved: false,
      result: null,
      saved: false,
      trialNotice: "",
      showReviewPrompt: false,
      shareNote: "",
      showSamples: false,
      showWhy: false,
      showTips: false,
      showPlans: false,
      collection: [],
      usageText: "",
      planNowText: "",
      showOnboarding: false,
      onboardIndex: 0,
      onboardCards: [
        { ico: "◉", title: "Snap a note", body: "Snap a banknote. AI reads the details for you." },
        { ico: "$", title: "Get its value", body: "Reference price range, plus a dealer buy range — before you buy." },
        { ico: "▤", title: "Save to collection", body: "Save finds on your device, with photos and values." },
      ],
      canvasW: 2,
      canvasH: 2,
      denomOptions: DENOM_OPTIONS,
    };
  },
  computed: {
    // Spec rows for the result screen. For US results the "price" row is
    // hidden here because the price hero already shows it; the filter used
    // to live in a v-if on the same element as v-for, which Vue evaluates
    // before the loop variable exists and crashed the result screen.
    visibleSpecRows() {
      if (!this.result) return [];
      const r = this.result;
      if (r.kind === "us" && r.saveItem && r.saveItem.low != null) {
        return r.specRows.filter(function (row) {
          return row.cls !== "price";
        });
      }
      return r.specRows;
    },
    countryLabels() {
      return COUNTRY_ORDER.map(function (code) {
        if (code === "ALL") return "All countries — US feature check";
        if (code === "US") return "United States";
        if (NO_PRICE_COUNTRIES[code]) return NO_PRICE_COUNTRIES[code].label + " — no reference price yet";
        return COUNTRY_META[code].label;
      });
    },
    countryIndex() {
      return COUNTRY_ORDER.indexOf(this.country);
    },
    isIntlCountry() {
      return this.country !== "ALL" && this.country !== "US";
    },
    isNoPriceCountry() {
      return !!NO_PRICE_COUNTRIES[this.country];
    },
    varietyOptions() {
      return this.isIntlCountry && !this.isNoPriceCountry ? entriesFor(this.country) : [];
    },
    varietyLabels() {
      return ["Select the closest variety"].concat(
        this.varietyOptions.map(function (e) {
          return e.denomLabel + " — " + e.name;
        })
      );
    },
    varietyIndex() {
      if (!this.varietyId) return 0;
      const i = this.varietyOptions.findIndex((e) => e.id === this.varietyId);
      return i >= 0 ? i + 1 : 0;
    },
    intlNote() {
      if (this.isNoPriceCountry) {
        const info = NO_PRICE_COUNTRIES[this.country];
        return (
          "Identified, but no verified price data yet — no price is shown or invented."
        );
      }
      if (!this.isIntlCountry) return "";
      const meta = COUNTRY_META[this.country];
      const list = this.varietyOptions;
      return (
        list.length + " varieties · Prices in " + meta.cur +
        " and USD. Star notes are flagged for an expert, not priced from the regular row."
      );
    },
    yearLabels() {
      return YEAR_OPTIONS.map(function (y) {
        return "Series " + y;
      }).concat(["Another year (not in catalog)"]);
    },
    yearIndex() {
      if (!this.features.yr) return -1;
      const i = YEAR_OPTIONS.indexOf(this.features.yr);
      return i >= 0 ? i : YEAR_OPTIONS.length;
    },
    yearDisplay() {
      if (!this.features.yr) return "Select series year";
      if (this.features.yr === "other") return "Another year (not in catalog)";
      return "Series " + this.features.yr;
    },
    gradeLabel() {
      return GRADE_LABEL[this.features.grade];
    },
    sampleList() {
      return Object.keys(SAMPLES).map(function (k) {
        return { key: k, img: SAMPLES[k].img, label: SAMPLES[k].label };
      });
    },
    canvasStyle() {
      return "width:" + this.canvasW + "px;height:" + this.canvasH + "px;";
    },
    tabMode() {
      if (this.identifying) return "identifying";
      if (this.result) return "save";
      if (this.candidates.length || this.showNomatch) return "startover";
      if (this.front) return "price";
      return "photo";
    },
    tabMainText() {
      if (this.tabMode === "identifying") return "Identifying…";
      if (this.tabMode === "save") return this.saved ? "Saved to Collection" : "Save to Collection";
      if (this.tabMode === "price") return "See My Price";
      return "Take Photo";
    },
    tabMainDisabled() {
      return this.tabMode === "identifying" || (this.tabMode === "save" && this.saved);
    },
    tabSubText() {
      if (this.tabMode === "photo") return "Library";
      if (this.tabMode === "price") return "Retake";
      return "Start Over";
    },
  },
  // A result being set = a successful identification (candidates, no-match
  // and manual fallback never set result). Hook the revenue moments here
  // so every render path (AI, manual, intl, face-value, expert, no-price)
  // gets them exactly once per identification.
  watch: {
    result(val) {
      if (!val) return;
      this.updateTrialNotice();
      this.maybeShowReviewPrompt();
    },
  },
  onLoad() {
    this.refreshCollection();
    this.updatePlanTexts();
    try {
      if (uni.getStorageSync("notescope-onboarded") !== "1") {
        this.showOnboarding = true;
      }
    } catch (e) {}
  },
  onShow() {
    this.refreshCollection();
    this.updatePlanTexts();
    // Resume a paywalled identification after the user starts a trial.
    try {
      if (uni.getStorageSync("notescope-pending-identify") && this.front) {
        uni.removeStorageSync("notescope-pending-identify");
        if (canIdentifyNew()) {
          this.updatePlanTexts();
          this.startIdentify();
        }
      }
    } catch (e) {}
  },
  methods: {
    onOnboardSwipe(e) {
      this.onboardIndex = e.detail.current;
    },
    onboardNext() {
      tap();
      if (this.onboardIndex >= this.onboardCards.length - 1) {
        this.dismissOnboarding();
      } else {
        this.onboardIndex++;
      }
    },
    dismissOnboarding() {
      tap();
      this.showOnboarding = false;
      try {
        uni.setStorageSync("notescope-onboarded", "1");
      } catch (e) {}
    },
    updatePlanTexts() {
      this.usageText = usageLineText();
      this.planNowText = planNowText();
    },
    refreshCollection() {
      this.collection = loadCol();
    },
    moneyStr(n) {
      return formatMoney(n);
    },
    rangeTextStr(lo, hi) {
      return formatRangeUSD(lo, hi);
    },
    scrollToId(id) {
      try {
        uni.pageScrollTo({ selector: "#" + id, duration: 300 });
      } catch (e) {}
    },

    setSeg(group, val) {
      this.features[group] = val;
      this.hideOutputs();
    },
    hideOutputs() {
      this.candidates = [];
      this.showNomatch = false;
      this.result = null;
      this.formErr = "";
      this.trialNotice = "";
      this.showReviewPrompt = false;
      this.shareNote = "";
    },

    takePhoto(target) {
      tap();
      this.pickImage(target, "camera");
    },
    chooseFromLibrary(target) {
      tap();
      this.pickImage(target, "album");
    },
    pickImage(target, sourceType) {
      const self = this;
      uni.chooseImage({
        count: 1,
        sizeType: ["compressed"],
        sourceType: [sourceType],
        success(res) {
          const tempPath = res.tempFilePaths[0];
          const label = sourceType === "camera" ? "Camera" : "Library";
          self.processImage(tempPath, 1400).then(function (out) {
            self.setPhoto(target, out.path, out.dataUrl, (target === "front" ? "Front · " : "Back · ") + label);
          });
        },
      });
    },
    // Downscale to maxDim (like v8's canvas step) and return a base64 data URL
    // for fingerprinting + the AI upload. Falls back to the raw temp path.
    processImage(tempPath, maxDim) {
      const self = this;
      return new Promise(function (resolve) {
        uni.getImageInfo({
          src: tempPath,
          success(info) {
            const scale = Math.min(1, maxDim / Math.max(info.width, info.height));
            const w = Math.max(1, Math.round(info.width * scale));
            const h = Math.max(1, Math.round(info.height * scale));
            self.canvasW = w;
            self.canvasH = h;
            self.$nextTick(function () {
              const ctx = uni.createCanvasContext("procCanvas", self);
              ctx.drawImage(tempPath, 0, 0, w, h);
              ctx.draw(false, function () {
                uni.canvasToTempFilePath(
                  { canvasId: "procCanvas", fileType: "jpg", quality: 0.85,
                    success(res) {
                      self
                        .tempFileToDataUrl(res.tempFilePath)
                        .then(function (dataUrl) {
                          if (!dataUrl) console.log("[photo] dataUrl empty for " + res.tempFilePath);
                          resolve(
                            dataUrl
                              ? { path: res.tempFilePath, dataUrl: dataUrl }
                              : { path: tempPath, dataUrl: "" }
                          );
                        });
                    },
                    fail() {
                      console.log("[photo] canvasToTempFilePath failed");
                      resolve({ path: tempPath, dataUrl: "" });
                    },
                  },
                  self
                );
              });
            });
          },
          fail() {
            console.log("[photo] getImageInfo failed for " + tempPath);
            resolve({ path: tempPath, dataUrl: "" });
          },
        });
      });
    },
    // The App-vue runtime has no uni.getFileSystemManager, so the downscaled
    // canvas file is read with plus.io. H5 already returns a data URL.
    tempFileToDataUrl(filePath) {
      return new Promise(function (resolve) {
        if (!filePath) {
          resolve("");
          return;
        }
        if (filePath.indexOf("data:") === 0) {
          resolve(filePath);
          return;
        }
        // #ifdef APP-PLUS
        try {
          plus.io.resolveLocalFileSystemURL(
            filePath,
            function (entry) {
              entry.file(
                function (file) {
                  const reader = new plus.io.FileReader();
                  reader.onloadend = function (ev) {
                    // Force the JPEG prefix: plus can leave the mime empty for
                    // temp files, and the backend rejects a data URL without one.
                    const b64 = String((ev.target && ev.target.result) || "").replace(/^data:[^,]*,/, "");
                    resolve(b64 ? "data:image/jpeg;base64," + b64 : "");
                  };
                  reader.onerror = function () {
                    resolve("");
                  };
                  reader.readAsDataURL(file);
                },
                function () {
                  resolve("");
                }
              );
            },
            function () {
              resolve("");
            }
          );
          return;
        } catch (e) {
          resolve("");
          return;
        }
        // #endif
        resolve("");
      });
    },
    setPhoto(target, path, dataUrl, capText) {
      if (target === "front") {
        this.front = path;
        this.frontDataUrl = dataUrl;
        this.hash = dataUrl ? hashString(dataUrl) : hashString(path);
        this.sampleEntry = "";
        this.frontCap = capText || "Front";
        this.hideOutputs();
        this.saved = false;
        // Only the gate is checked here. The scan is recorded once the
        // backend actually answers, so a relay that stalls past the timeout
        // costs the user nothing.
        if (canIdentifyNew()) {
          this.startIdentify();
        } else {
          this.updatePlanTexts();
          this.showPaywall();
        }
      } else {
        this.back = path;
        this.backDataUrl = dataUrl;
      }
    },

    /* ===== AI identification flow ===== */
    startIdentify() {
      this.showVerify = false;
      this.fallbackNote = "";
      this.hideOutputs();
      if (!this.frontDataUrl && !this.sampleEntry) {
        console.log("[identify] skipped: frontDataUrl empty");
        this.showManualFallback(null);
        return;
      }
      this.identifying = true;
      this.scrollToId("scan");
      const startedAt = Date.now();
      const self = this;
      setTimeout(function () {
        identifyPhoto({
          sampleEntry: self.sampleEntry,
          features: self.features,
          frontDataUrl: self.frontDataUrl,
          backDataUrl: self.backDataUrl,
          planStatus: getPlan().status,
        }).then(function (ai) {
          const wait = Math.max(0, 1400 - (Date.now() - startedAt));
          setTimeout(function () {
            self.identifying = false;
            if (!self.front) return;
            if (ai && ai.quotaExceeded) {
              noteServerQuotaBlock(ai.message, ai.usage);
              self.updatePlanTexts();
              self.showPaywall();
              return;
            }
            if (ai) {
              applyServerUsage(ai.usage);
              recordIdentification(self.hash);
              self.updatePlanTexts();
            }
            if (ai && (ai.confident || ai.confidentIntl)) self.applyAiResult(ai);
            else self.showManualFallback(ai);
          }, wait);
        });
      }, 30);
    },
    prefillFeatures(ai) {
      if (!ai) return;
      if (ai.denom) this.setSeg("denom", ai.denom);
      if (ai.seal) this.setSeg("seal", ai.seal);
      if (ai.yr) this.features.yr = ai.yr;
      else if (ai.yrOther) this.features.yr = "other";
      if (ai.star) this.setSeg("star", ai.star);
      if (ai.grade) this.setSeg("grade", ai.grade);
    },
    applyAiResult(ai) {
      if (ai.country && NO_PRICE_COUNTRIES[ai.country]) {
        this.renderNoPrice(ai.country, "ai");
        return;
      }
      if (ai.country && ai.country !== "US") {
        this.intlAiMatch(ai);
        return;
      }
      this.prefillFeatures(ai);
      const matches = findMatches(this.features);
      if (matches.length === 1) {
        this.renderResult(matches[0], "ai");
      } else if (matches.length > 1) {
        this.renderCandidates(matches.slice(0, 3));
      } else {
        this.renderNotListedResult(ai);
      }
    },
    // The 155-entry catalogue prices classic and rare U.S. issues, so a
    // confidently-read current-series note (e.g. Series 2013 $20) has no row to
    // match. That used to dead-end in "Auto-identification isn't available";
    // show the identification with an explicit no-catalogue-price verdict instead.
    renderNotListedResult(ai) {
      const f = this.features;
      const yr = ai.yr || ai.yrOther || f.yr;
      const denom = f.denom || ai.denom;
      const title = "Series " + yr + " $" + denom + " Federal Reserve Note";
      this.result = {
        kind: "unlisted",
        badgeCls: "badge badge-warn",
        badgeTxt: "Identified by AI · Not in the price catalogue",
        title: title,
        sub: "Identification only — no catalogued price for this series",
        specRows: [
          { label: "Issuer", value: "Federal Reserve" },
          { label: "Denomination", value: "$" + denom },
          { label: "Series", value: "Series " + yr },
          { label: "Seal color", value: SEAL_LABEL[f.seal] || "Treasury seal" },
          {
            label: "Star note",
            value: f.star === "yes" ? "Yes · Star replacement note" : "No",
          },
          { label: "Condition", value: GRADE_LABEL[f.grade] },
          {
            label: "Reference value",
            value: "Face value unless a star or fancy serial",
            cls: "price",
          },
        ],
        note:
          "Prices come from our catalogue of classic and rare U.S. issues. Series " +
          yr +
          " is not listed, so there is no catalogue price for this note.",
        verdictCls: "verdict caution",
        verdictTitle: "Honestly: this is a modern series.",
        verdictText:
          " Circulated current-series notes normally change hands at face value. A star note, a fancy serial or an error can be worth more — the checklist below stays open, and you can save this to your Collection.",
        showSave: true,
        planNote: planNoteText(),
        saveItem: {
          key: (this.hash || "nophoto") + "|unlisted|" + denom + "|" + yr,
          name: title + " (unlisted)",
          low: null,
          mid: null,
          high: null,
          gradeLabel: GRADE_LABEL[f.grade],
          unconfirmed: true,
          detail:
            "Identified · Series " + yr + " · no catalogue price for this series",
          serial: "",
          date: new Date().toISOString(),
        },
      };
      this.saved = false;
      this.showVerify = true;
      this.scrollToId("scan");
    },
    showManualFallback(ai) {
      if (ai) this.prefillFeatures(ai);
      this.fallbackNote =
        ai && ai.reason
          ? ai.reason
          : "Auto-identification isn’t available — check the features instead.";
      this.showVerify = true;
      this.scrollToId("verify");
    },

    onCountryPicker(e) {
      this.country = COUNTRY_ORDER[e.detail.value];
      this.onCountryChange();
    },
    onCountryChange() {
      this.hideOutputs();
      this.varietyId = "";
    },
    onVarietyPicker(e) {
      const idx = e.detail.value;
      this.varietyId = idx === 0 ? "" : this.varietyOptions[idx - 1].id;
      this.hideOutputs();
    },
    onYearPicker(e) {
      const idx = e.detail.value;
      this.features.yr = idx === YEAR_OPTIONS.length ? "other" : YEAR_OPTIONS[idx];
      this.hideOutputs();
    },

    /* ===== See My Price ===== */
    onMatch() {
      tap();
      const ccSel = this.country;
      if (NO_PRICE_COUNTRIES[ccSel]) {
        if (!this.front) {
          this.formErr = "Still needed: a photo. Add one above, then match again.";
          return;
        }
        this.formErr = "";
        if (!tryConsumeIdentification(this.hash)) {
          this.updatePlanTexts();
          this.showPaywall();
          return;
        }
        this.updatePlanTexts();
        this.renderNoPrice(ccSel, "manual");
        return;
      }
      if (ccSel && ccSel !== "US" && ccSel !== "ALL") {
        this.intlMatch();
        return;
      }
      const f = this.features;
      const missing = [];
      if (!this.front) missing.push("a photo");
      if (!f.denom) missing.push("denomination");
      if (!f.seal) missing.push("seal color");
      if (!f.yr) missing.push("series year");
      if (!f.star) missing.push("star note status");
      if (missing.length) {
        this.formErr =
          "Still needed: " + missing.join(", ") + ".";
        return;
      }
      this.formErr = "";
      if (!tryConsumeIdentification(this.hash)) {
        this.updatePlanTexts();
        this.showPaywall();
        return;
      }
      this.updatePlanTexts();
      const self = this;
      this.runProgress(function () {
        const matches = findMatches(self.features);
        if (matches.length === 0) {
          self.showNomatch = true;
          self.manualSaved = false;
          self.scrollToId("scan");
        } else if (matches.length === 1) {
          self.renderResult(matches[0], "locked");
        } else {
          self.renderCandidates(matches.slice(0, 3));
        }
      });
    },
    runProgress(done) {
      this.hideOutputs();
      this.progressVisible = true;
      this.progressStep = 0;
      const self = this;
      let i = 0;
      const next = function () {
        if (i >= 3) {
          self.progressVisible = false;
          done();
          return;
        }
        self.progressStep = i;
        i++;
        setTimeout(next, 550);
      };
      next();
    },

    renderCandidates(list) {
      this.candidates = list;
      this.scrollToId("scan");
    },
    candPrice(e) {
      const pr = priceOf(e, this.features.grade);
      return formatRangeUSD(pr[0], pr[2]);
    },
    pickCandidate(id) {
      tap();
      const entry = entryById(id);
      if (!entry) return;
      this.candidates = [];
      this.renderResult(entry, "confirmed");
    },

    renderResult(entry, mode) {
      const f = this.features;
      const pr = priceOf(entry, f.grade);
      const d = dealerRange(pr[1]);
      const badgeCls = entry.advT === "face" ? "badge badge-warn" : "badge badge-ok";
      const badgeTxt =
        mode === "ai"
          ? "Identified by AI · High confidence"
          : mode === "locked"
            ? "Variety locked · High confidence"
            : "Variety confirmed by you";
      const issuer =
        entry.type === "Federal Reserve Note" ? "Federal Reserve" : "U.S. Department of the Treasury";
      const rows = [
        { label: "Issuer", value: issuer },
        { label: "Denomination", value: "$" + entry.denom },
        { label: "Series", value: entry.yl },
        { label: "Seal color", value: SEAL_LABEL[entry.seal] },
        { label: "Star note", value: entry.star ? "Yes · Star replacement note" : "No" },
        { label: "Condition", value: GRADE_LABEL[f.grade] },
        { label: "Signatures", value: entry.sig },
      ];
      if (entry.serial) rows.push({ label: "Serial number", value: entry.serial });
      if (this.back) rows.push({ label: "Back photo", value: "Added" });
      rows.push({ label: "Reference value", value: formatRangeUSD(pr[0], pr[2]), cls: "price" });
      rows.push({ label: "Midpoint", value: formatMoney(pr[1]), cls: "price" });
      rows.push({ label: "Dealer buy range", value: formatRangeUSD(d[0], d[1]), cls: "price" });
      this.result = {
        kind: "us",
        badgeCls: badgeCls,
        badgeTxt: badgeTxt,
        title: entry.name,
        sub: entry.en,
        specRows: rows,
        note:
          "Midpoint " + formatMoney(pr[1]) + " · Face value $" + entry.denom +
          ". " + entry.basis +
          " Prices are reference ranges, not a formal appraisal or authentication.",
        verdictCls: entry.advT === "face" ? "verdict caution" : "verdict",
        verdictTitle: entry.advTitle,
        verdictText: entry.adv,
        showSave: true,
        planNote: planNoteText(),
        saveItem: {
          key: (this.hash || "nophoto") + "|" + entry.id + "|" + f.grade,
          name: entry.name,
          low: pr[0],
          mid: pr[1],
          high: pr[2],
          gradeLabel: GRADE_LABEL[f.grade],
          unconfirmed: false,
          detail: "",
          serial: entry.serial || "",
          date: new Date().toISOString(),
        },
      };
      this.saved = false;
      this.scrollToId("scan");
    },

    baseSpec(e) {
      const f = this.features;
      return [
        { label: "Country / region", value: e.countryLabel },
        { label: "Denomination", value: e.denomLabel },
        { label: "Series", value: e.yl },
        { label: "Features", value: e.feat },
        {
          label: "Star / replacement",
          value: e.star
            ? "Yes · Replacement note (verified price table)"
            : f.star === "yes"
              ? "You marked ★ — see the note"
              : "No",
        },
        { label: "Condition", value: GRADE_LABEL[f.grade] },
      ];
    },
    renderIntlResult(e, mode) {
      const f = this.features;
      const band = bandFor(e, f.grade);
      const badgeTxt =
        mode === "ai" ? "Identified by AI · Priced from catalog" : "Variety confirmed · Priced from catalog";
      if (!band) {
        this.result = {
          kind: "intl-unpriced",
          badgeCls: "badge badge-ok",
          badgeTxt: badgeTxt,
          title: e.name,
          sub: e.countryLabel + " · " + e.yl,
          specRows: this.baseSpec(e),
          note: e.basis,
          verdictCls: "verdict caution",
          verdictTitle: "This condition wasn’t priced for this variety.",
          verdictText:
            " Only other conditions were priced — we never invent a value. Try another condition, or ask an expert.",
          showSave: true,
          planNote: "",
          saveItem: {
            key: (this.hash || "nophoto") + "|" + e.id + "|" + f.grade + "|nopriced",
            name: e.name + " (" + e.country + ")",
            low: null,
            mid: null,
            high: null,
            gradeLabel: GRADE_LABEL[f.grade],
            unconfirmed: true,
            detail: e.countryLabel + " · " + e.denomLabel + " · " + e.yl + " · Condition not priced in catalog",
            serial: "",
            date: new Date().toISOString(),
          },
        };
        this.saved = false;
        this.scrollToId("scan");
        return;
      }
      const mid = (band[0] + band[1]) / 2;
      const dLo = mid * 0.6;
      const dHi = mid * 0.75;
      const usdMid = mid * e.fx;
      const rows = this.baseSpec(e).concat([
        { label: "Reference value", value: formatDualRange(e, band), cls: "price" },
        { label: "Midpoint", value: formatDualValue(e, mid), cls: "price" },
        { label: "Dealer buy range", value: formatDualRange(e, [dLo, dHi]), cls: "price" },
      ]);
      this.result = {
        kind: "intl",
        badgeCls: "badge badge-ok",
        badgeTxt: badgeTxt,
        title: e.name,
        sub: e.countryLabel + " · " + e.yl,
        specRows: rows,
        note:
          "Midpoint " + formatDualValue(e, mid) +
          ". " + e.basis +
          " Prices are reference ranges from the catalog (2 Dec 2026), not a formal appraisal or authentication, and never come from the AI.",
        verdictCls: "verdict",
        verdictTitle: "Priced from the catalog — not an AI guess.",
        verdictText:
          " This range was looked up in the catalog, so the same photo always returns the same price.",
        showSave: true,
        planNote: planNoteText(),
        saveItem: {
          key: (this.hash || "nophoto") + "|" + e.id + "|" + f.grade,
          name: e.name + " (" + e.country + ")",
          low: Math.round(band[0] * e.fx * 100) / 100,
          mid: Math.round(usdMid * 100) / 100,
          high: Math.round(band[1] * e.fx * 100) / 100,
          rangeText:
            "Reference " + formatDualRange(e, band) + " · Midpoint ≈ " + formatDualValue(e, mid) + " · Dealer " + formatDualRange(e, [dLo, dHi]),
          gradeLabel: GRADE_LABEL[f.grade],
          unconfirmed: false,
          detail: "",
          serial: "",
          date: new Date().toISOString(),
        },
      };
      this.saved = false;
      this.scrollToId("scan");
    },
    renderFaceValue(e) {
      this.result = {
        kind: "face",
        badgeCls: "badge badge-warn",
        badgeTxt: "Face value · No collector premium",
        title: e.name,
        sub: e.countryLabel + " · " + e.yl,
        specRows: this.baseSpec(e).concat([{ label: "Reference value", value: "Face value only", cls: "price" }]),
        note: e.basis,
        verdictCls: "verdict caution",
        verdictTitle: "Honestly: this one is worth face value.",
        verdictText:
          " Ordinary euro notes trade at face value in every grade. Only the scarce varieties in this catalog are worth more.",
        showSave: true,
        planNote: "",
        saveItem: {
          key: (this.hash || "nophoto") + "|" + e.id + "|face",
          name: e.name + " (EU)",
          low: null,
          mid: null,
          high: null,
          gradeLabel: GRADE_LABEL[this.features.grade],
          unconfirmed: true,
          detail: "Euro banknote · Face value only · No collector premium",
          serial: "",
          date: new Date().toISOString(),
        },
      };
      this.saved = false;
      this.scrollToId("scan");
    },
    renderExpertResult(e, reason) {
      this.result = {
        kind: "expert",
        badgeCls: "badge badge-warn",
        badgeTxt: "Needs expert check · No automatic price",
        title: e.name,
        sub: e.countryLabel + " · " + e.yl,
        specRows: this.baseSpec(e),
        note: e.basis + " Have an expert assess it in person before you buy or sell.",
        verdictCls: "verdict caution",
        verdictTitle: "Identified — but not auto-priced.",
        verdictText: " " + reason,
        showSave: true,
        planNote: "",
        saveItem: {
          key: (this.hash || "nophoto") + "|" + e.id + "|expert",
          name: e.name + " (" + e.country + ")",
          low: null,
          mid: null,
          high: null,
          gradeLabel: GRADE_LABEL[this.features.grade],
          unconfirmed: true,
          detail: e.countryLabel + " · " + e.denomLabel + " · " + e.yl + " · Expert check — no automatic price",
          serial: "",
          date: new Date().toISOString(),
        },
      };
      this.saved = false;
      this.scrollToId("scan");
    },
    renderNoPrice(cc, mode) {
      const info = NO_PRICE_COUNTRIES[cc];
      this.result = {
        kind: "noprice",
        badgeCls: "badge badge-warn",
        badgeTxt: mode === "ai" ? "Identified by AI · No reference price yet" : "Identified · No reference price yet",
        title: info.label + " note",
        sub: "Identification only — no catalog price",
        specRows: [],
        note: "",
        verdictCls: "verdict caution",
        verdictTitle: "No reference price yet for " + info.note + " notes.",
        verdictText:
          " No verified price data for this currency — identification only. A specialist dealer can value it.",
        showSave: true,
        planNote: "",
        saveItem: {
          key: (this.hash || "nophoto") + "|noprice|" + cc,
          name: info.label + " note (unpriced)",
          low: null,
          mid: null,
          high: null,
          gradeLabel: GRADE_LABEL[this.features.grade],
          unconfirmed: true,
          detail: info.label + " · Identified · No reference price in catalog yet",
          serial: "",
          date: new Date().toISOString(),
        },
      };
      this.saved = false;
      this.scrollToId("scan");
    },
    routeIntl(e) {
      if (e.expert) {
        this.renderExpertResult(
          e,
          "Error, specimen or fancy-serial notes have no reliable catalog price — only single auction results. We won’t guess."
        );
        return;
      }
      if (this.features.star === "yes" && !e.star) {
        this.renderExpertResult(
          e,
          "You marked this as a star / replacement note, but the matched variety is the regular issue. Replacement notes have no reliable price here — an expert should value it."
        );
        return;
      }
      if (e.faceValue) {
        this.renderFaceValue(e);
        return;
      }
      this.renderIntlResult(e, "manual");
    },
    intlMatch() {
      const f = this.features;
      const missing = [];
      if (!this.front) missing.push("a photo");
      if (!this.varietyId) missing.push("variety");
      if (!f.star) missing.push("star note status");
      if (missing.length) {
        this.formErr =
          "Still needed: " + missing.join(", ") + ".";
        return;
      }
      this.formErr = "";
      if (!tryConsumeIdentification(this.hash)) {
        this.updatePlanTexts();
        this.showPaywall();
        return;
      }
      this.updatePlanTexts();
      const entry = entryById(this.varietyId);
      if (!entry) return;
      const self = this;
      this.runProgress(function () {
        self.routeIntl(entry);
      });
    },
    intlAiMatch(ai) {
      this.country = ai.country;
      this.onCountryChange();
      this.showVerify = true;
      if (ai.grade) this.setSeg("grade", ai.grade);
      if (ai.star) this.setSeg("star", ai.star);
      const denomNum = ai.denom ? parseInt(ai.denom, 10) : null;
      let candsIntl = entriesFor(ai.country).filter(function (e) {
        if (denomNum !== null && e.denom !== denomNum) return false;
        return true;
      });
      if (ai.yr && candsIntl.length > 1) {
        const yrNum = parseInt(ai.yr, 10);
        const byYr = candsIntl.filter(function (e) {
          return e.yr === yrNum;
        });
        if (byYr.length) candsIntl = byYr;
      }
      const priced = candsIntl.filter(function (e) {
        return !e.expert && !e.faceValue;
      });
      if (priced.length === 1) {
        this.varietyId = priced[0].id;
        this.routeIntl(priced[0]);
        return;
      }
      if (candsIntl.length === 1) {
        this.varietyId = candsIntl[0].id;
        this.routeIntl(candsIntl[0]);
        return;
      }
      if (candsIntl.length > 1) this.varietyId = candsIntl[0].id;
      this.showManualFallback({
        reason: candsIntl.length
          ? "More than one variety matches. Pick yours — we won’t guess."
          : "No variety matches that denomination. Pick the closest, or double-check the note.",
      });
    },

    /* ===== Manual entry fallback ===== */
    manualSave() {
      confirmTap();
      const f = this.features;
      const yearText = (this.manualYear || "").trim();
      const sigText = (this.manualSig || "").trim();
      const detail =
        "$" + (f.denom || "?") + " · " + (f.seal ? SEAL_LABEL[f.seal] : "Seal not selected") +
        (yearText ? " · " + yearText : " · Year not entered") +
        (sigText ? " · Signatures: " + sigText : "");
      const item = {
        key: (this.hash || "nophoto") + "|manual|" + yearText + "|" + sigText,
        name: yearText ? yearText + " (manual entry)" : "Unconfirmed entry",
        low: null,
        mid: null,
        high: null,
        gradeLabel: GRADE_LABEL[f.grade],
        unconfirmed: true,
        detail: detail,
        serial: "",
        date: new Date().toISOString(),
      };
      const self = this;
      addToCollection(item, this.front, function () {
        self.manualSaved = true;
        self.refreshCollection();
      });
    },
    backToVerify() {
      this.showNomatch = false;
      this.showVerify = true;
      this.scrollToId("verify");
    },

    /* ===== Samples / reset / collection ===== */
    useSample(key) {
      tap();
      const s = SAMPLES[key];
      if (!s) return;
      this.back = "";
      this.backDataUrl = "";
      this.front = s.img;
      this.frontDataUrl = "";
      this.hash = hashString("sample:" + key);
      this.sampleEntry = s.entry;
      this.frontCap = "Front · Sample: " + s.label;
      this.hideOutputs();
      this.saved = false;
      this.setSeg("denom", s.f.denom);
      this.setSeg("seal", s.f.seal);
      this.setSeg("star", s.f.star);
      this.setSeg("grade", s.f.grade);
      this.features.yr = s.f.yr;
      if (tryConsumeIdentification(this.hash)) {
        this.updatePlanTexts();
        this.startIdentify();
      } else {
        this.updatePlanTexts();
        this.showPaywall();
      }
      this.scrollToId("scan");
    },
    resetAll() {
      tap();
      this.front = "";
      this.frontDataUrl = "";
      this.back = "";
      this.backDataUrl = "";
      this.hash = "";
      this.sampleEntry = "";
      this.features = { denom: null, seal: null, yr: null, star: null, grade: "circ" };
      this.country = "ALL";
      this.varietyId = "";
      this.showVerify = false;
      this.fallbackNote = "";
      this.identifying = false;
      this.manualYear = "";
      this.manualSig = "";
      this.manualSaved = false;
      this.hideOutputs();
      this.scrollToId("scan");
    },
    saveToCollection() {
      if (!this.result || !this.result.saveItem) return;
      confirmTap();
      const self = this;
      addToCollection(this.result.saveItem, this.front, function (ok) {
        uni.showToast({ title: ok ? "Saved to Collection." : "Already in your collection.", icon: "none", duration: 2000 });
        self.saved = true;
        self.refreshCollection();
      });
    },

    /* ===== Revenue: trial timing / review prompt / share ===== */
    // Trial timing is driven by the remaining count at the moment the result
    // renders (an identification is recorded as soon as the backend answers,
    // so the figure already includes this one). Re-checking the same photo
    // never consumes again, so a re-shown result never re-triggers.
    updateTrialNotice() {
      this.trialNotice = "";
      const plan = getPlan();
      if (plan.status !== "free") return;
      const left = freeRemaining();
      if (left === 1) this.trialNotice = "one-left";
      else if (left <= 0) this.trialNotice = "last-free";
    },
    // Review prompt: only after a successful identification (this method
    // is only called from the result watcher), at most once per day.
    maybeShowReviewPrompt() {
      if (!this.result) return;
      if (!shouldShowReviewPrompt()) return;
      markReviewPromptShown();
      this.showReviewPrompt = true;
    },
    dismissReviewPrompt() {
      tap();
      this.showReviewPrompt = false;
    },
    openReview() {
      tap();
      this.showReviewPrompt = false;
      const r = openStoreReview();
      if (!r.store) {
        uni.showToast({ title: "Thanks! You can rate NoteScope on the App Store.", icon: "none", duration: 2500 });
      }
    },
    // Share the find as text: note name + reference range + dealer-buy
    // range (taken from the rendered spec rows, so they always match the
    // screen). No image, no competitor brand names.
    shareFind() {
      if (!this.result) return;
      tap();
      const text = this.buildShareText();
      const self = this;
      // System share sheet (iOS): the user picks Facebook, Instagram,
      // X or Reddit from the apps installed on their phone. No per-channel
      // SDK is needed. Falls back to copying the text.
      // #ifdef APP-PLUS
      try {
        if (typeof plus !== "undefined" && plus.share && plus.share.sendWithSystem) {
          plus.share.sendWithSystem(
            { content: text, title: "NoteScope" },
            function () {
              self.shareNote = "Shared — thanks for spreading the word!";
            },
            function () {
              self.copyShareText(text);
            }
          );
          return;
        }
      } catch (e) {
        // fall through to the clipboard fallback
      }
      // #endif
      this.copyShareText(text);
    },
    copyShareText(text) {
      const self = this;
      try {
        uni.setClipboardData({
          data: text,
          success() {
            uni.showToast({ title: "Copied to clipboard", icon: "none", duration: 2500 });
            self.shareNote = "Copied to clipboard.";
          },
          fail() {
            self.shareNote = "Sharing is not available on this device.";
          },
        });
      } catch (e) {
        this.shareNote = "Sharing is not available on this device.";
      }
    },
    buildShareText() {
      const r = this.result;
      if (!r) return "";
      const rows = r.specRows || [];
      const findVal = function (label) {
        const row = rows.find(function (x) { return x.label === label; });
        return row ? row.value : "";
      };
      const ref = findVal("Reference value");
      const dealer = findVal("Dealer buy range");
      let text = "I just identified a banknote with NoteScope: " + r.title;
      if (r.sub) text += " — " + r.sub;
      if (ref) text += ". Reference value: " + ref;
      if (dealer) text += ". Dealer buy range: " + dealer;
      text += ". Prices are reference ranges, not a formal appraisal.";
      return text;
    },

    /* ===== Paywall / subscribe / links ===== */
    openSubscribe(reason) {
      uni.navigateTo({
        url: "/pages/subscribe/subscribe" + (reason ? "?reason=" + reason : ""),
        animationType: "slide-in-right",
        animationDuration: 300,
      });
    },
    showPaywall() {
      try {
        uni.setStorageSync("notescope-pending-identify", "1");
      } catch (e) {}
      this.openSubscribe("paywall");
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

    /* ===== Bottom action bar ===== */
    tabMainAction() {
      if (this.tabMode === "photo") this.takePhoto("front");
      else if (this.tabMode === "price") this.onMatch();
      else if (this.tabMode === "save") {
        if (!this.saved) this.saveToCollection();
      }
    },
    tabSubAction() {
      if (this.tabMode === "photo") this.chooseFromLibrary("front");
      else if (this.tabMode === "price") this.takePhoto("front");
      else this.resetAll();
    },
  },
};
</script>
<style>
/* ===== NoteScope iOS-native redesign — Stitch design system =====
   Tokens from the confirmed Stitch design (2026-12-07): light grouped
   background #F5F5F7, white cards, primary #8D4B00 (buttons), accent
   #F59E0B (badges, viewfinder brackets, highlights), trust green
   #006B2C / #E7F5E3, camera surface #121214. Fonts: Mulish for
   display/headlines, Instrument Sans for body, Spline Sans Mono for
   prices — with system fallbacks (fonts are not bundled). */
:root{
  --bg:#f5f5f7;
  --surface:#ffffff;
  --surface-2:#f9f9fb;
  --ink:#1c1c1e;
  --ink-2:#3c3c43;
  --muted:#636366;
  --faint:#8e8e93;
  --line:rgba(60,60,67,.12);
  --line-strong:rgba(60,60,67,.29);
  --primary:#8d4b00;
  --primary-press:#6e3a00;
  --accent:#f59e0b;
  --on-accent:#1c1408;
  --accent-soft:#ffede3;
  --link:#8d4b00;
  --green:#006b2c;
  --green-bg:#e7f5e3;
  --green-ink:#003914;
  --amber:#8d4b00;
  --amber-bg:#ffede3;
  --danger:#d70015;
  --chip:#efeff2;
  --r-sm:6px; --r-md:14px; --r-lg:16px; --r-xl:22px; --r-pill:999px;
  --shadow:0 2px 10px rgba(28,28,30,.04);
  --font-display:"Mulish",-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,sans-serif;
  --font-body:"Instrument Sans",-apple-system,BlinkMacSystemFont,"SF Pro Text","Helvetica Neue",Arial,sans-serif;
  --font-mono:"Spline Sans Mono",ui-monospace,SFMono-Regular,Menlo,monospace;
}
@media (prefers-color-scheme: dark){
  :root{
    --bg:#121214;
    --surface:#1c1c1e;
    --surface-2:#242426;
    --ink:#f5f5f7;
    --ink-2:#ebebf5;
    --muted:#aeaeb2;
    --faint:#8e8e93;
    --line:rgba(255,255,255,.14);
    --line-strong:rgba(255,255,255,.3);
    --primary:#ffb77d;
    --primary-press:#f59e0b;
    --accent:#f59e0b;
    --on-accent:#1c1408;
    --accent-soft:rgba(255,179,64,.14);
    --link:#2997ff;
    --green:#30d158;
    --green-bg:rgba(48,209,88,.14);
    --green-ink:#30d158;
    --amber:#ffb77d;
    --amber-bg:rgba(255,179,64,.14);
    --danger:#ff6961;
    --chip:rgba(255,255,255,.12);
    --shadow:0 4px 24px rgba(0,0,0,.5);
  }
}
*{box-sizing:border-box;}
html,body{overflow-x:hidden;}
page{background:var(--bg);}
.wrap{max-width:430px;margin:0 auto;padding:0 16px calc(190px + env(safe-area-inset-bottom));font-family:var(--font-body);-webkit-font-smoothing:antialiased;color:var(--ink);line-height:1.5;}
button{min-height:44px;}
.photo-img,.sample-img,.col-img,.result-img{max-width:100%;display:block;}

/* ===== Large-title header ===== */
.nav-header{padding:calc(12px + env(safe-area-inset-top)) 4px 12px;}
.nav-title{font-family:var(--font-display);font-size:34px;font-weight:700;letter-spacing:-.02em;line-height:1.1;}
.nav-subtitle{margin-top:2px;font-size:15px;color:var(--muted);}
.usage-line{display:inline-block;margin-top:10px;background:var(--chip);color:var(--ink-2);border-radius:var(--r-pill);padding:6px 12px;font-size:13px;font-weight:600;}

/* ===== Sections & cards ===== */
.section{padding:4px 0 0;}
.card{background:var(--surface);border:1px solid var(--line);border-radius:var(--r-xl);box-shadow:var(--shadow);padding:20px 16px 24px;}
.card-h{margin:0 0 4px;font-size:22px;font-weight:700;letter-spacing:-.015em;}
.card-sub{margin:0 0 20px;color:var(--muted);font-size:15px;line-height:1.5;}

/* ===== Buttons ===== */
.btn{appearance:none;border:0;cursor:pointer;border-radius:var(--r-md);font-size:17px;font-weight:600;padding:12px 20px;line-height:1.2;display:flex;align-items:center;justify-content:center;gap:8px;min-height:50px;transition:opacity .15s ease,transform .1s ease;font-family:inherit;}
.btn:active{transform:scale(.98);opacity:.85;}
.btn-primary{background:var(--primary);color:#fff;}
.btn-primary:disabled{background:var(--faint);cursor:default;}
.btn-ghost{background:rgba(120,120,128,.12);color:var(--link);}
.btn-small{min-height:44px;font-size:15px;padding:8px 16px;}
.btn-row{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:20px;}
.btn-row .btn{width:100%;}

/* ===== Dark viewfinder (capture) — Stitch: full-bleed #121214 camera
   surface, amber corner brackets, big circular shutter ===== */
.viewfinder{position:relative;background:#121214;border-radius:var(--r-xl) var(--r-xl) 0 0;margin:-20px -16px 0;padding:20px 20px 24px;text-align:center;overflow:hidden;min-height:420px;display:flex;flex-direction:column;}
.vf-top{position:relative;z-index:3;display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;}
.vf-pill{display:inline-flex;align-items:center;gap:4px;background:#1c1c1e;border:1px solid rgba(255,255,255,.15);color:#fff;border-radius:var(--r-pill);padding:8px 14px;font-size:13px;font-weight:600;}
.vf-lib{appearance:none;border:1px solid rgba(255,255,255,.15);background:#1c1c1e;color:#fff;border-radius:var(--r-pill);padding:8px 14px;font-size:13px;font-weight:600;min-height:36px;cursor:pointer;font-family:inherit;}
.vf{position:absolute;inset:64px 18px 120px;pointer-events:none;z-index:1;}
.vf i{position:absolute;width:28px;height:28px;border:0 solid var(--accent);filter:drop-shadow(0 1px 4px rgba(0,0,0,.6));}
.vf .tl{top:0;left:0;border-top-width:3px;border-left-width:3px;border-top-left-radius:10px;}
.vf .tr{top:0;right:0;border-top-width:3px;border-right-width:3px;border-top-right-radius:10px;}
.vf .bl{bottom:0;left:0;border-bottom-width:3px;border-left-width:3px;border-bottom-left-radius:10px;}
.vf .br{bottom:0;right:0;border-bottom-width:3px;border-right-width:3px;border-bottom-right-radius:10px;}
.vf-note{position:relative;z-index:2;padding:8px 12px 0;margin:auto 0;}
.vf-glyph{width:72px;height:72px;margin:0 auto 12px;border-radius:50%;background:var(--accent);color:var(--on-accent);font-size:38px;font-weight:700;display:flex;align-items:center;justify-content:center;}
.vf-title{color:#fff;font-family:var(--font-display);font-size:22px;font-weight:700;letter-spacing:-.01em;margin-bottom:6px;}
.vf-sub{color:rgba(255,255,255,.72);font-size:15px;line-height:1.5;max-width:280px;margin:0 auto;}
.shutter-row{position:relative;z-index:2;display:flex;justify-content:center;margin:22px 0 0;}
.shutter{width:80px;height:80px;border-radius:50%;border:4px solid var(--accent);background:rgba(18,18,20,.4);cursor:pointer;padding:5px;box-shadow:0 0 0 4px rgba(255,255,255,.25);display:flex;align-items:center;justify-content:center;}
.shutter-inner{width:100%;height:100%;border-radius:50%;background:#fff;}
.shutter:active{transform:scale(.94);}
.viewfinder .hint{margin-top:12px;font-size:13px;color:rgba(255,255,255,.55);line-height:1.5;}
.hint{margin-top:12px;font-size:13px;color:var(--faint);line-height:1.5;text-align:center;}

/* ===== Photos ===== */
.photos{margin-top:16px;}
.photo-grid{display:flex;flex-direction:column;gap:10px;}
.photo-slot .photo-img{border-radius:var(--r-lg);width:100%;height:200px;object-fit:cover;}
.photo-slot .cap{font-size:13px;color:var(--muted);margin:6px 0 0;text-align:left;}
.slot-empty{border:2px dashed var(--line-strong);border-radius:var(--r-lg);min-height:120px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;padding:12px;text-align:center;}
.slot-empty-txt{margin:0;font-size:14px;color:var(--muted);line-height:1.5;}
.slot-empty .row{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;}

/* ===== Identifying ===== */
.identifying{margin-top:20px;text-align:center;padding:8px 0 0;}
.id-spin{width:44px;height:44px;margin:0 auto 12px;border-radius:50%;border:4px solid var(--line);border-top-color:var(--accent);animation:spin .8s linear infinite;}
.identifying .id-title{margin:0 0 4px;font-size:19px;font-weight:600;letter-spacing:-.01em;}
.identifying .id-sub{margin:0 auto;color:var(--muted);font-size:15px;max-width:340px;line-height:1.55;}
@keyframes spin{to{transform:rotate(360deg);}}
.skel{margin-top:16px;}
.skel-img{height:180px;border-radius:var(--r-lg);background:rgba(120,120,128,.18);animation:skel-pulse 1.2s ease-in-out infinite;}
.skel-row{height:14px;border-radius:8px;background:rgba(120,120,128,.18);margin-top:8px;animation:skel-pulse 1.2s ease-in-out infinite;}
@keyframes skel-pulse{0%,100%{opacity:1}50%{opacity:.45}}
@media (prefers-reduced-motion: reduce){.id-spin,.skel-img,.skel-row{animation:none;}}

/* ===== Verify / grouped form ===== */
.verify{margin-top:20px;border-top:1px solid var(--line);padding-top:20px;}
.fallback-note{margin:0 0 16px;border-radius:var(--r-md);padding:12px;font-size:15px;line-height:1.55;background:var(--amber-bg);color:var(--ink-2);}
.field{margin-bottom:20px;}
.flabel{display:block;font-size:15px;font-weight:600;margin-bottom:8px;}
.flabel .flabel-small{display:block;margin-top:2px;color:var(--faint);font-weight:400;font-size:13px;}
.seg{display:flex;flex-wrap:nowrap;gap:2px;background:rgba(120,120,128,.16);border-radius:12px;padding:2px;}
.seg .seg-btn{flex:1 1 0;border:none;background:transparent;color:var(--ink-2);border-radius:10px;min-height:44px;padding:6px 2px;font-size:15px;font-weight:500;line-height:1.2;white-space:normal;font-family:inherit;cursor:pointer;}
.seg .seg-btn.on{background:var(--surface);color:var(--ink);font-weight:600;box-shadow:0 1px 5px rgba(0,0,0,.18);}
.seg[data-group="grade"] .seg-btn{font-size:13px;}
.seg .seg-btn .cdot{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:4px;}
.yearsel,.text-input{width:100%;min-height:50px;padding:12px;border-radius:var(--r-md);border:1px solid var(--line);background:var(--surface-2);color:var(--ink);font-size:16px;font-family:inherit;}
.picker-display{display:flex;align-items:center;justify-content:space-between;}
.picker-chev{font-size:18px;color:var(--faint);margin-left:8px;}
.intl-note{text-align:left;margin:0 0 16px;font-size:14px;color:var(--muted);line-height:1.55;}
.form-err{margin:4px 0 0;font-size:15px;color:var(--danger);}
.text-input{margin-bottom:8px;}

/* ===== Progress ===== */
.progress{margin-top:20px;}
.progress .steps{display:flex;flex-direction:column;gap:2px;}
.progress .step-li{display:flex;align-items:center;gap:10px;padding:8px 0;color:var(--faint);font-size:15px;}
.progress .step-li .dot{width:26px;height:26px;border-radius:50%;flex:0 0 26px;border:2px solid var(--line-strong);display:flex;align-items:center;justify-content:center;font-size:12px;}
.progress .step-li.active{color:var(--ink);}
.progress .step-li.active .dot{border-color:var(--accent);border-top-color:transparent;animation:spin .7s linear infinite;}
.progress .step-li.done{color:var(--ink-2);}
.progress .step-li.done .dot{border-color:var(--green);background:var(--green);color:#fff;animation:none;}

/* ===== Candidates ===== */
.cands{margin-top:20px;}
.cands .cands-h{margin:0 0 4px;font-size:19px;font-weight:700;letter-spacing:-.01em;}
.cands .lead{margin:0 0 12px;color:var(--muted);font-size:15px;line-height:1.6;}
.cand{border:1px solid var(--line);border-radius:var(--r-lg);padding:16px;margin-bottom:8px;background:var(--surface-2);}
.cand .cand-h{margin:0 0 2px;font-size:17px;font-weight:600;}
.cand .en{margin:0;color:var(--faint);font-size:13px;}
.cand .diff{font-size:14px;color:var(--ink-2);margin:8px 0;line-height:1.65;}
.cand .diff-b{color:var(--ink);font-weight:600;}
.cand .cprice{font-size:15px;color:var(--muted);margin:0 0 12px;}

/* ===== No match ===== */
.nomatch{margin-top:20px;}
.nomatch .nomatch-h{margin:0 0 4px;font-size:19px;font-weight:700;}
.nomatch .nomatch-p{margin:0 0 12px;color:var(--muted);font-size:15px;line-height:1.65;}
.manual-saved{margin-top:10px;font-size:15px;color:var(--green);font-weight:500;}

/* ===== Result ===== */
.result{margin-top:20px;}
.result-head{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:space-between;}
.badge{display:inline-flex;align-items:center;gap:4px;border-radius:var(--r-pill);padding:4px 10px;font-size:13px;font-weight:600;}
.badge-ok{background:var(--green-bg);color:var(--green);}
.badge-warn{background:var(--amber-bg);color:var(--amber);}
.badge-same{background:var(--chip);color:var(--link);}
.result-eyebrow{margin:12px 0 2px;font-size:13px;font-weight:600;color:var(--primary);}
.result .result-title{margin:0 0 2px;font-family:var(--font-display);font-size:28px;font-weight:700;letter-spacing:-.01em;line-height:1.25;}
.result .en{color:var(--muted);font-size:15px;margin:0;}
.result-img{width:100%;height:180px;object-fit:cover;border-radius:var(--r-lg);margin-top:12px;}
/* Price hero — Stitch price card: white card, big display range,
   two-column midpoint / dealer buy range, trust pill below */
.price-hero{margin-top:16px;background:var(--surface);border:1px solid var(--line);border-radius:var(--r-lg);padding:18px 16px;box-shadow:var(--shadow);}
.ph-label{font-size:13px;font-weight:600;color:var(--muted);letter-spacing:.02em;}
.ph-range{font-family:var(--font-display);font-size:32px;font-weight:800;letter-spacing:-.02em;line-height:1.15;margin-top:4px;font-variant-numeric:tabular-nums;}
.ph-sub2{margin-top:4px;font-size:15px;color:var(--muted);line-height:1.5;}
.ph-grid{display:grid;grid-template-columns:1fr 1fr;margin-top:16px;padding-top:16px;border-top:1px solid var(--line);}
.ph-cell{padding:0 4px;}
.ph-cell + .ph-cell{border-left:1px solid var(--line);padding-left:16px;}
.ph-cell-k{font-size:13px;font-weight:600;color:var(--muted);}
.ph-cell-v{margin-top:2px;font-family:var(--font-display);font-size:20px;font-weight:700;font-variant-numeric:tabular-nums;}
.ph-sub{margin-top:12px;font-size:13px;color:var(--muted);line-height:1.5;}
/* Same note, same price — Stitch green trust pill */
.same-banner{display:inline-flex;gap:8px;align-items:center;margin-top:12px;background:var(--green-bg);color:var(--green-ink);border-radius:var(--r-pill);padding:8px 14px;}
.same-ico{flex:0 0 20px;width:20px;height:20px;border-radius:50%;background:var(--green);color:#fff;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;}
.same-txt{font-size:13px;line-height:1.4;font-weight:600;color:var(--green-ink);}
.same-b{color:var(--green-ink);font-weight:700;}
/* Spec table — iOS grouped list */
.spec{margin:16px 0 0;padding:0;border:1px solid var(--line);border-radius:var(--r-lg);overflow:hidden;background:var(--surface);}
.spec .srow{display:flex;align-items:baseline;justify-content:space-between;gap:16px;padding:12px 16px;border-bottom:1px solid var(--line);}
.spec .srow:last-child{border-bottom:0;}
.spec .srow-dt{margin:0;font-size:14px;color:var(--muted);flex:0 0 auto;}
.spec .srow-dd{margin:0;font-size:16px;font-weight:500;color:var(--ink);text-align:right;}
.spec .srow.price .srow-dt{color:var(--ink-2);font-weight:600;}
.spec .srow.price .srow-dd{font-size:18px;font-weight:700;font-variant-numeric:tabular-nums;}
.spec-note{margin:10px 0 0;font-size:13px;color:var(--faint);line-height:1.55;}
.verdict{margin-top:12px;border-radius:var(--r-md);padding:14px 16px;font-size:15px;line-height:1.6;background:var(--green-bg);}
.verdict.caution{background:var(--amber-bg);}
.verdict .verdict-b{font-weight:700;}
/* Trust chips — the 4 differentiators, one row of short labels */
.trust-chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px;}
.chip{background:var(--surface);border:1px solid var(--line);border-radius:var(--r-pill);padding:6px 12px;font-size:13px;font-weight:600;color:var(--ink-2);}
.chip .ck{color:var(--green);font-weight:700;margin-right:2px;}
.lock-note{margin-top:12px;border:1px solid var(--line);border-radius:var(--r-md);padding:12px 14px;font-size:14px;color:var(--ink-2);background:var(--surface-2);line-height:1.6;}
.save-row{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:16px;}
.save-row .btn{flex:1;}
.save-note{font-size:14px;color:var(--green);font-weight:500;}
.share-row{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:12px;}
.review-prompt{margin-top:12px;background:var(--surface-2);border:1px solid var(--line);border-radius:var(--r-md);padding:12px 14px;}
.review-prompt-txt{font-size:15px;color:var(--ink-2);line-height:1.55;margin-bottom:10px;}
.review-prompt-actions{display:flex;gap:8px;flex-wrap:wrap;}
.trial-inline{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:16px;background:var(--chip);border-radius:var(--r-md);padding:12px 14px;}
.trial-inline-txt{font-size:15px;font-weight:600;color:var(--ink-2);}
.trial-inline-cta{display:block;text-align:center;background:var(--green-bg);}
.trial-inline-cta .btn{width:100%;}
.trial-inline-sub{margin-top:6px;font-size:13px;color:var(--muted);line-height:1.5;}

/* ===== Samples ===== */
.samples{margin-top:16px;border-top:1px solid var(--line);}
.sheet-sum{appearance:none;width:100%;background:none;border:none;font-family:inherit;color:var(--ink);cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:8px;text-align:left;font-size:17px;font-weight:600;min-height:54px;padding:6px 0;}
.sheet-sum .chev{font-size:22px;font-weight:400;color:var(--faint);transition:transform .2s ease;flex:0 0 auto;line-height:1;}
.sheet-sum.open .chev{transform:rotate(90deg);}
.samples-note{margin:0 0 10px;color:var(--muted);font-size:14px;text-align:left;}
.sample-grid{display:flex;flex-direction:column;gap:8px;}
.sample{display:flex;align-items:center;border:1px solid var(--line);border-radius:var(--r-md);overflow:hidden;background:var(--surface);cursor:pointer;text-align:left;font-family:inherit;color:inherit;padding:0;}
.sample .sample-img{width:110px;height:64px;flex:0 0 110px;object-fit:cover;}
.sample .sample-label{display:block;padding:8px 12px;font-size:14px;color:var(--ink-2);line-height:1.35;}

/* ===== Grouped sheets (why / tips / plans) ===== */
.sheet{background:var(--surface);border:1px solid var(--line);border-radius:var(--r-xl);box-shadow:var(--shadow);margin-top:8px;padding:0 16px;}
.sheet-sub{color:var(--muted);font-size:15px;margin:10px 0 0;line-height:1.55;}
.sheet .tips{margin:10px 0 16px;padding:0;display:flex;flex-direction:column;gap:8px;}
.sheet .tips .tip{background:var(--surface-2);border:1px solid var(--line);border-radius:var(--r-md);padding:10px 12px;font-size:15px;color:var(--ink-2);display:flex;gap:8px;align-items:flex-start;line-height:1.55;}
.sheet .tips .tip::before{content:"✓";color:var(--green);font-weight:700;flex:0 0 auto;}
.why{padding:4px 0 8px;}
.why-p{margin:10px 0;font-size:15px;color:var(--ink-2);line-height:1.6;}
.why-b{color:var(--ink);font-weight:600;}
.trial-card{padding:0 16px;}
.trial-card .lede{margin:10px 0 14px;text-align:left;color:var(--muted);font-size:15px;line-height:1.55;}
.trial-sum .wk{color:var(--muted);font-weight:500;font-size:14px;display:block;margin-top:2px;}
.trial-sum-txt{text-align:left;}
.plan-now{margin:0 0 14px;font-size:15px;font-weight:600;color:var(--ink-2);background:var(--surface-2);border:1px solid var(--line);border-radius:var(--r-md);padding:10px 12px;line-height:1.55;}
.trial-cta{padding-bottom:20px;}
.trial-cta .btn{width:100%;}
.fineprint{margin:0 0 16px;font-size:13px;color:var(--faint);line-height:1.6;}

/* ===== Footer ===== */
.footer{padding:32px 4px 8px;text-align:left;color:var(--faint);font-size:13px;line-height:1.7;}
.footer .src{margin-bottom:8px;}
.footer-links{margin:10px 0;}
.footer-link{color:var(--link);}
.footer-sep{color:var(--faint);}

/* ===== Onboarding ===== */
.onboard{position:fixed;left:0;right:0;top:0;bottom:0;z-index:200;background:rgba(0,0,0,.45);display:flex;align-items:flex-end;justify-content:center;}
.onboard-card{width:100%;max-width:430px;background:var(--surface);border-radius:20px 20px 0 0;padding:16px 16px calc(20px + env(safe-area-inset-bottom));position:relative;}
.onboard-skip{position:absolute;top:16px;right:16px;color:var(--link);font-size:15px;font-weight:600;padding:8px;z-index:2;}
.onboard-swiper{height:280px;margin-top:20px;}
.onboard-slide{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 16px;}
.onboard-ico{width:72px;height:72px;border-radius:50%;background:var(--chip);color:var(--link);font-size:36px;display:flex;align-items:center;justify-content:center;margin-bottom:16px;}
.onboard-h{font-size:22px;font-weight:700;letter-spacing:-.01em;margin-bottom:6px;}
.onboard-p{font-size:15px;color:var(--muted);line-height:1.6;max-width:300px;}
.onboard-dots{display:flex;gap:6px;justify-content:center;margin:10px 0 16px;}
.onboard-dot{width:7px;height:7px;border-radius:50%;background:var(--line-strong);}
.onboard-dot.on{background:var(--accent);}
.onboard-cta{width:100%;}

/* ===== Fixed bottom action bar — sits ABOVE the native tab bar ===== */
.tabbar{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(50px + env(safe-area-inset-bottom));width:min(430px,100%);display:flex;gap:8px;align-items:stretch;padding:8px 16px;background:rgba(249,249,249,.88);-webkit-backdrop-filter:blur(18px);backdrop-filter:blur(18px);border-top:1px solid var(--line);z-index:60;}
.tabbar .tab-main{flex:1 1 auto;}
.tabbar .tab-sub{flex:0 0 auto;}
.tabbar .btn{border-radius:var(--r-md);}
@media (prefers-reduced-motion: reduce){.tabbar{transition:none;}.sheet-sum .chev{transition:none;}.id-spin{animation:none;}}
</style>
