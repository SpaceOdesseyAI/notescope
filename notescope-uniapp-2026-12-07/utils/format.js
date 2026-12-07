/**
 * Locale-aware formatting for the NoteScope uni-app port.
 *
 * Prices are NEVER changed by this module — only how they are displayed.
 * Amounts still come from the on-device catalogue (utils/catalogue.js).
 * Currency is always the NOTE's own currency (USD, GBP, CAD, AUD, NZD,
 * EUR, plus the legacy pre-euro NLG / BEF / ATS / IEP / FIM codes, which
 * Intl still renders). The user's locale (uni.getLocale()) decides the
 * grouping/decimal style. All UI copy stays American English.
 *
 * Behaviour matches the v8 web preview: whole amounts show no decimals,
 * fractional amounts show up to 2 (minimumFractionDigits 0,
 * maximumFractionDigits 2).
 */
import { fmtLocal, fmtUSD, money, rangeText } from "./catalogue.js";

let _locale = null;

export function getUserLocale() {
  if (_locale) return _locale;
  let raw = "en-US";
  try {
    if (typeof uni !== "undefined" && uni.getLocale) {
      raw = uni.getLocale() || "en-US";
    }
  } catch (e) {}
  // uni.getLocale() returns bare languages ("en") or BCP 47 tags.
  if (raw === "en") raw = "en-US";
  else if (raw === "zh-Hans") raw = "zh-CN";
  else if (raw === "zh-Hant") raw = "zh-TW";
  try {
    // Validate — Intl throws on an unknown locale.
    new Intl.NumberFormat(raw);
    _locale = raw;
  } catch (e) {
    _locale = "en-US";
  }
  return _locale;
}

/** Format one amount in the given currency for the user's locale. */
export function formatCurrency(amount, currencyCode) {
  const locale = getUserLocale();
  try {
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency: currencyCode,
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(amount);
  } catch (e) {
    // Unknown currency code — fall back to the symbol form.
    return currencyCode + " " + Number(amount).toLocaleString(locale);
  }
}

/** Local-currency amount for a catalogue entry (entry.cur / entry.sym). */
export function formatLocalPrice(n, entry) {
  try {
    return formatCurrency(n, entry.cur);
  } catch (e) {
    return fmtLocal(n, entry);
  }
}

/** USD amount for the user's locale (same "$1,234" in en-US). */
export function formatUSD(n) {
  try {
    return formatCurrency(n, "USD");
  } catch (e) {
    return fmtUSD(n);
  }
}

/** US-dollar total / midpoint (replaces catalogue money()). */
export function formatMoney(n) {
  return formatUSD(n);
}

/** US-dollar range "low–high" (replaces catalogue rangeText()). */
export function formatRangeUSD(low, high) {
  return formatUSD(low) + "–" + formatUSD(high);
}

/** Dual-currency range: local range, plus USD in parentheses when not USD. */
export function formatDualRange(entry, band) {
  const lo = band[0];
  const hi = band[1];
  const local = formatLocalPrice(lo, entry) + "–" + formatLocalPrice(hi, entry);
  if (entry.cur === "USD") return local;
  return local + " (" + formatUSD(lo * entry.fx) + "–" + formatUSD(hi * entry.fx) + ")";
}

/** Dual-currency single value: local, plus USD in parentheses when not USD. */
export function formatDualValue(entry, n) {
  if (entry.cur === "USD") return formatLocalPrice(n, entry);
  return formatLocalPrice(n, entry) + " (" + formatUSD(n * entry.fx) + ")";
}

/**
 * Saved-date formatting per locale.
 *   US (en-US): MM/DD/YYYY · UK / AU / NZ: DD/MM/YYYY ·
 *   eurozone & others: the locale's own numeric day/month/year order.
 */
export function formatDateSaved(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  if (isNaN(d.getTime())) return "";
  const locale = getUserLocale();
  try {
    if (locale === "en-US") {
      return new Intl.DateTimeFormat("en-US", {
        month: "2-digit",
        day: "2-digit",
        year: "numeric",
      }).format(d);
    }
    if (locale === "en-GB" || locale === "en-AU" || locale === "en-NZ") {
      return new Intl.DateTimeFormat(locale, {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      }).format(d);
    }
    return new Intl.DateTimeFormat(locale, {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    }).format(d);
  } catch (e) {
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  }
}

// Re-exported so pages can keep one import for the legacy helpers.
export { money, rangeText };
