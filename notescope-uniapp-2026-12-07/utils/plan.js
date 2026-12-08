/**
 * Plans, free trials & identification limits — ported verbatim from the
 * v8 web preview (localStorage -> uni storage; same keys, same rules).
 *
 *   Free:  20 identifications in total.
 *   Trial (either plan): up to 10 identifications per day.
 *   Paid:  unlimited.
 *   One identification = one NEW front photo; re-checking the same photo
 *   (same content fingerprint) never counts again.
 *
 * Trial activation: on a real iOS build this goes through Apple IAP
 * (uni.requestPayment, provider "appleiap"). In the H5 preview / when
 * IAP is unavailable, the trial is activated locally and the UI says so.
 * See README step 5 — the IAP products must exist in App Store Connect
 * before this can charge anything.
 */
import { IAP_PRODUCT_IDS } from "./config.js";

export const PLAN_KEY = "notescope-plan-v1";
export const FREE_LIMIT = 20;
export const TRIAL_DAILY_LIMIT = 10;

export const PLANS = {
  weekly: { label: "Weekly", price: "$6.99/week", trialDays: 3, btn: "Start 3-Day Free Trial" },
  yearly: { label: "Yearly", price: "$39.99/year", trialDays: 7, btn: "Start 7-Day Free Trial" },
};

function todayStr() {
  const d = new Date();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return d.getFullYear() + "-" + mm + "-" + dd;
}

export function freshPlan() {
  return {
    status: "free",
    tier: null,
    freeUsed: 0,
    trialStart: "",
    trialDay: "",
    trialUsed: 0,
    counted: [],
  };
}

export function loadPlan() {
  try {
    const raw = uni.getStorageSync(PLAN_KEY);
    const p = raw ? JSON.parse(raw) : null;
    if (p && typeof p === "object" && typeof p.freeUsed === "number") {
      const f = freshPlan();
      for (const k in f) {
        if (p[k] !== undefined) f[k] = p[k];
      }
      if (!Array.isArray(f.counted)) f.counted = [];
      if (p.lastHash && f.counted.indexOf(p.lastHash) < 0) f.counted.push(p.lastHash);
      if (f.status !== "trial" && f.status !== "paid") f.status = "free";
      if (f.tier !== "weekly" && f.tier !== "yearly") f.tier = null;
      return f;
    }
  } catch (e) {}
  return freshPlan();
}

export function savePlan(plan) {
  try {
    uni.setStorageSync(PLAN_KEY, JSON.stringify(plan));
  } catch (e) {}
}

/** Shared mutable plan state — load once per page via getPlan(). */
let _plan = null;
export function getPlan() {
  if (!_plan) _plan = loadPlan();
  return _plan;
}

export function refreshPlan() {
  const plan = getPlan();
  let changed = false;
  if (plan.status === "trial" && plan.tier && PLANS[plan.tier]) {
    const end = new Date(plan.trialStart).getTime() + PLANS[plan.tier].trialDays * 86400000;
    if (!isNaN(end) && Date.now() >= end) {
      plan.status = "paid";
      changed = true;
    } else if (plan.trialDay !== todayStr()) {
      plan.trialDay = todayStr();
      plan.trialUsed = 0;
      changed = true;
    }
  }
  if (changed) savePlan(plan);
  return plan;
}

export function trialDaysLeft() {
  const plan = getPlan();
  const end = new Date(plan.trialStart).getTime() + PLANS[plan.tier].trialDays * 86400000;
  return Math.max(0, Math.ceil((end - Date.now()) / 86400000));
}

export function planNoteText() {
  const plan = refreshPlan();
  if (plan.status === "paid") return "Subscribed \u2014 unlimited identifications.";
  if (plan.status === "trial") {
    return (
      "Free trial: " +
      Math.max(0, TRIAL_DAILY_LIMIT - plan.trialUsed) +
      " of 10 left today. Unlimited once subscribed."
    );
  }
  return (
    "Free plan: " +
    Math.max(0, FREE_LIMIT - plan.freeUsed) +
    " of " + FREE_LIMIT + " left. Start a trial for 10 a day."
  );
}

export function usageLineText() {
  const plan = refreshPlan();
  if (plan.status === "paid" && plan.tier) {
    return "Subscribed (" + PLANS[plan.tier].label + " \u00b7 " + PLANS[plan.tier].price + ") \u00b7 Unlimited";
  }
  if (plan.status === "trial" && plan.tier) {
    const left = Math.max(0, TRIAL_DAILY_LIMIT - plan.trialUsed);
    return "Free trial \u00b7 " + left + " of 10 left today";
  }
  const leftF = Math.max(0, FREE_LIMIT - plan.freeUsed);
  return leftF > 0
    ? "Free plan \u00b7 " + leftF + " of " + FREE_LIMIT + " left"
    : "Free plan \u00b7 " + FREE_LIMIT + " free used";
}

export function planNowText() {
  const plan = refreshPlan();
  if (plan.status === "paid" && plan.tier) {
    return (
      "Subscribed \u2014 " + PLANS[plan.tier].label + " (" + PLANS[plan.tier].price + "), auto-renewing. Unlimited."
    );
  }
  if (plan.status === "trial" && plan.tier) {
    const left = Math.max(0, TRIAL_DAILY_LIMIT - plan.trialUsed);
    const dl = trialDaysLeft();
    return (
      "Free trial \u2014 " + PLANS[plan.tier].label + ", " + dl + " day" + (dl === 1 ? "" : "s") +
      " left, then " + PLANS[plan.tier].price + ". " + left + " of 10 left today."
    );
  }
  const leftF = Math.max(0, FREE_LIMIT - plan.freeUsed);
  return "Free \u2014 " + leftF + " of " + FREE_LIMIT + " left. Start a trial for 10 a day.";
}

export function canIdentifyNew() {
  const plan = refreshPlan();
  if (plan.status === "paid") return true;
  if (plan.status === "trial") return plan.trialUsed < TRIAL_DAILY_LIMIT;
  return plan.freeUsed < FREE_LIMIT;
}

/** Consume one identification for this photo hash (no-op if already counted). */
export function tryConsumeIdentification(hash) {
  const plan = refreshPlan();
  if (hash && plan.counted.indexOf(hash) >= 0) return true;
  if (!canIdentifyNew()) return false;
  if (plan.status === "trial") plan.trialUsed++;
  else if (plan.status === "free") plan.freeUsed++;
  if (hash) {
    plan.counted.push(hash);
    if (plan.counted.length > 300) plan.counted = plan.counted.slice(-300);
  }
  savePlan(plan);
  return true;
}

export function paywallMessage() {
  const plan = refreshPlan();
  if (plan.status === "trial") {
    return "That\u2019s all 10 for today. The limit resets tomorrow.";
  }
  return "All " + FREE_LIMIT + " free identifications used. Start a trial \u2014 10 a day.";
}

/**
 * Start a free trial.
 * On a real iOS build (APP-PLUS) this opens Apple's subscription
 * confirmation sheet via uni.requestPayment; the trial starts only
 * after the user confirms there. On failure the trial is NOT activated
 * locally. In H5 preview (no IAP) the trial is activated locally and
 * the caller is told so via the result flag.
 *
 * Returns a Promise resolving to { ok, preview }.
 */
export function startTrial(tier) {
  return new Promise(function (resolve) {
    const activateLocally = function (preview) {
      const plan = getPlan();
      const keep = { freeUsed: plan.freeUsed, counted: plan.counted };
      const fresh = freshPlan();
      fresh.status = "trial";
      fresh.tier = tier;
      fresh.freeUsed = keep.freeUsed;
      fresh.counted = keep.counted;
      fresh.trialStart = new Date().toISOString();
      fresh.trialDay = todayStr();
      fresh.trialUsed = 0;
      _plan = fresh;
      savePlan(fresh);
      resolve({ ok: true, preview: !!preview });
    };

    // #ifdef APP-PLUS
    try {
      if (typeof uni.requestPayment === "function") {
        uni.requestPayment({
          provider: "appleiap",
          orderInfo: IAP_PRODUCT_IDS[tier],
          success: function () {
            activateLocally(false);
          },
          fail: function (err) {
            resolve({ ok: false, preview: false, error: err && (err.errMsg || err.message || "Payment failed") });
          },
        });
        return;
      }
    } catch (e) {
      resolve({ ok: false, preview: false, error: String(e && e.message ? e.message : e) });
      return;
    }
    // #endif

    // H5 preview / no IAP available: local activation only.
    activateLocally(true);
  });
}

/**
 * Restore purchases (Apple IAP).
 *
 * uni-app has no separate StoreKit "restore" call: the documented
 * pattern is to re-request the subscription product through the
 * appleiap channel — StoreKit returns the existing purchase for an
 * already-subscribed Apple ID instead of charging again. If the user
 * never subscribed, the normal purchase sheet appears and cancelling
 * it is harmless (resolves as not-restored, no charge).
 *
 * MUST be tested in the Apple sandbox before submission: tap Restore
 * with an existing subscription and confirm it restores without a new
 * charge, and with no prior purchase confirm cancelling the sheet
 * leaves the plan unchanged. See README step 5.
 */
export function restorePurchases() {
  return new Promise(function (resolve) {
    const plan = refreshPlan();
    if (plan.status === "paid" || plan.status === "trial") {
      resolve({ ok: true, status: plan.status, alreadyLocal: true });
      return;
    }
    // #ifdef APP-PLUS
    try {
      if (typeof uni.requestPayment === "function") {
        uni.requestPayment({
          provider: "appleiap",
          orderInfo: IAP_PRODUCT_IDS.yearly,
          success: function () {
            const p = getPlan();
            p.status = "paid";
            if (!p.tier) p.tier = "yearly";
            savePlan(p);
            resolve({ ok: true, status: "paid" });
          },
          fail: function (err) {
            resolve({
              ok: false,
              status: plan.status,
              error: err && (err.errMsg || err.message || "Restore canceled or failed"),
            });
          },
        });
        return;
      }
    } catch (e) {
      // fall through to the not-restored result below
    }
    // #endif
    resolve({ ok: false, status: plan.status });
  });
}
