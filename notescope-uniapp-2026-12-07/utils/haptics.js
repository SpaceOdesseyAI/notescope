/**
 * Light haptic feedback on key taps (native feel).
 * uni.vibrateShort is available on App (iOS Taptic Engine) and H5;
 * guarded so a missing API can never break a tap.
 */
export function tap() {
  try {
    if (typeof uni !== "undefined" && uni.vibrateShort) {
      uni.vibrateShort({ type: "light" });
    }
  } catch (e) {}
}

/** Slightly stronger feedback for completed actions (save, trial start). */
export function confirmTap() {
  try {
    if (typeof uni !== "undefined" && uni.vibrateShort) {
      uni.vibrateShort({ type: "medium" });
    }
  } catch (e) {}
}
