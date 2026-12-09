/**
 * NoteScope configuration.
 *
 * BACKEND_URL — set this to the deployed vision-backend URL before
 * listing (see notescope-backend-2026-12-02/README.md — Vankit relay
 * test first, overseas hosting as fallback; the colleague's own server
 * cannot reach Google).
 * While empty, the app falls back to the manual feature check, exactly
 * like the v8 web preview. No API key is stored here — the backend
 * holds its own Gemini key as an env var.
 *
 * Store copy (App Store Connect):
 *   App name:        "NoteScope: Banknote Identifier" (30 chars)
 *   Store subtitle:  "Snap, Identify & Collect" (24 chars)
 *   In-app subtitle: "Banknote Identifier"
 */
export const BACKEND_URL = "https://ykp.yuchetech.com/notescope";

// Must stay under the server's nginx proxy_read_timeout (60s), otherwise nginx
// answers 504 first and the extra client patience is wasted.
export const IDENTIFY_TIMEOUT_MS = 100000;
export const IDENTIFY_MIN_CONFIDENCE = 0.75;

/** App Store Connect product ids — create these in App Store Connect first. */
export const IAP_PRODUCT_IDS = {
  weekly: "notescope_weekly_699",
  yearly: "notescope_yearly_3999",
};

/** Hosted policy URLs — the friend must host the v8 privacy policy and
 *  fill in the real URLs before submission (see README, step 4). */
export const POLICY_URLS = {
  privacy: "https://ykp.yuchetech.com/privacy.html",
  terms: "https://ykp.yuchetech.com/terms.html",
  support: "https://ykp.yuchetech.com/support.html",
};

/**
 * App Store id for the review prompt (utils/review.js).
 * TODO (friend): fill in the real numeric App Store id once the app
 * exists in App Store Connect. While empty, tapping "Rate NoteScope"
 * shows a toast instead of opening the store — no broken link is shown.
 */
export const APP_STORE_ID = "";
