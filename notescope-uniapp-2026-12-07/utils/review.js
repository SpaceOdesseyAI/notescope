/**
 * App Store review prompt — shown at most once per day, only after a
 * successful identification, never on a failed one.
 *
 * How it opens the store (APP-PLUS / iOS):
 *   plus.runtime.openURL("itms-apps://itunes.apple.com/app/id<APP_STORE_ID>?action=write-review")
 * is the standard uni-app way to open the App Store write-review page.
 *
 * TODO (friend, HBuilderX): set APP_STORE_ID in utils/config.js to the
 * real numeric App Store id (available once the app exists in
 * App Store Connect). Until then, tapping "Rate NoteScope" shows a
 * toast instead of opening the store — no broken link is ever shown.
 */
import { APP_STORE_ID } from "./config.js";

export const REVIEW_KEY = "notescope-review-last";

function todayStr() {
  const d = new Date();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return d.getFullYear() + "-" + mm + "-" + dd;
}

/** True if the prompt has not been shown yet today. */
export function shouldShowReviewPrompt() {
  try {
    return uni.getStorageSync(REVIEW_KEY) !== todayStr();
  } catch (e) {
    return true;
  }
}

/** Record that the prompt was shown today (shown or dismissed — either way it counts). */
export function markReviewPromptShown() {
  try {
    uni.setStorageSync(REVIEW_KEY, todayStr());
  } catch (e) {}
}

/**
 * Open the App Store write-review page on a real iOS build.
 * Returns { store: true } when the store was opened, { store: false }
 * when there is no App Store id yet / not an APP-PLUS build — the
 * caller then shows a toast instead.
 */
export function openStoreReview() {
  // #ifdef APP-PLUS
  try {
    if (APP_STORE_ID && typeof plus !== "undefined" && plus.runtime && typeof plus.runtime.openURL === "function") {
      plus.runtime.openURL("itms-apps://itunes.apple.com/app/id" + APP_STORE_ID + "?action=write-review");
      return { store: true };
    }
  } catch (e) {}
  // #endif
  return { store: false };
}
