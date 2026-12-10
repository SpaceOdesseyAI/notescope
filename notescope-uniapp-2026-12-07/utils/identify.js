/**
 * AI identification flow — ported from the v8 web preview.
 *
 * Photo -> "Identifying your note…" -> POST BACKEND_URL + "/identify" ->
 * catalogue match. Any failure (no backend configured, offline, timeout,
 * low confidence, no catalogue match) falls back to the manual feature
 * check or the top-3 candidate picker — never a dead end.
 *
 * PRICES NEVER COME FROM THE BACKEND OR THE MODEL. The backend returns
 * only vision fields (country, denomination, series year, seal colour,
 * star note, variety, confidence); the app matches them against its own
 * 155-entry catalogue on-device (see utils/catalogue.js).
 *
 * Backend contract (notescope-backend-2026-12-02/server.js, Gemini
 * 3.5 Flash Lite): POST /identify, JSON { image, back?, client_id?, plan?,
 * receipt_data? } where image/back are data URLs or raw base64. Returns
 * { ok, country, denomination, currency_code, series_year, seal_color,
 * star_note, variety, confidence, notes, usage }. 429 when the caller's
 * scan limit is reached, 503 when GEMINI_API_KEY is not set.
 */
import { BACKEND_URL, IDENTIFY_TIMEOUT_MS, IDENTIFY_MIN_CONFIDENCE } from "./config.js";
import { CATALOG_YEARS, COUNTRY_META, NO_PRICE_COUNTRIES } from "./catalogue.js";
import { getReceiptData } from "./iap.js";

const CLIENT_ID_KEY = "notescope-client-id";

export function getClientId() {
  try {
    let id = uni.getStorageSync(CLIENT_ID_KEY);
    if (!id) {
      id = "c-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10);
      uni.setStorageSync(CLIENT_ID_KEY, id);
    }
    return id;
  } catch (e) {
    return "c-anon";
  }
}

const COUNTRY_NAME_MAP = {
  US: "US",
  USA: "US",
  "UNITED STATES": "US",
  "UNITED KINGDOM": "GB",
  UK: "GB",
  "GREAT BRITAIN": "GB",
  ENGLAND: "GB",
  CANADA: "CA",
  AUSTRALIA: "AU",
  "NEW ZEALAND": "NZ",
  GERMANY: "DE",
  "DEUTSCHE MARK": "DE",
  FRANCE: "FR",
  ITALY: "IT",
  SPAIN: "ES",
  NETHERLANDS: "NL",
  BELGIUM: "BE",
  AUSTRIA: "AT",
  IRELAND: "IE",
  FINLAND: "FI",
  EURO: "EU",
  EUROZONE: "EU",
  GREECE: "GR",
  "GREEK DRACHMA": "GR",
  PORTUGAL: "PT",
  "PORTUGUESE ESCUDO": "PT",
};

export function normalizeAi(data) {
  if (!data || typeof data !== "object") return null;
  const out = {};
  let denom = data.denomination != null ? data.denomination : data.denom;
  if (denom != null) {
    denom = String(denom).replace(/[^0-9]/g, "");
    if (["1", "2", "5", "10", "20", "50", "100"].indexOf(denom) >= 0) out.denom = denom;
  }
  const seal = String(data.seal || data.seal_color || "").toLowerCase();
  if (["blue", "red", "green"].indexOf(seal) >= 0) out.seal = seal;
  const yrRaw = String(
    data.series_year != null ? data.series_year : data.yr != null ? data.yr : data.year || ""
  );
  const yrMatch = yrRaw.match(/(?:19|20)\d{2}/);
  // A year outside CATALOG_YEARS is still a read, not a failure: it only means
  // the catalogue has no priced entry for it (see renderNotListedResult).
  if (yrMatch && CATALOG_YEARS.indexOf(yrMatch[0]) >= 0) out.yr = yrMatch[0];
  else if (yrMatch) out.yrOther = yrMatch[0];
  const star = data.star_note != null ? data.star_note : data.star;
  if (star === true || star === "yes") out.star = "yes";
  else if (star === false || star === "no") out.star = "no";
  const grade = String(data.grade || data.condition || "").toLowerCase();
  if (grade === "au" || grade.indexOf("about") >= 0) out.grade = "au";
  else if (grade.indexOf("light") >= 0) out.grade = "light";
  else if (grade.indexOf("circ") >= 0) out.grade = "circ";
  const conf = typeof data.confidence === "number" ? data.confidence : null;
  const ccRaw = String(data.country || data.country_code || data.countryCode || "").trim();
  const cc =
    COUNTRY_NAME_MAP[ccRaw.toUpperCase()] ||
    (COUNTRY_META[ccRaw.toUpperCase()] || NO_PRICE_COUNTRIES[ccRaw.toUpperCase()]
      ? ccRaw.toUpperCase()
      : null);
  if (cc) out.country = cc;
  if (cc && cc !== "US" && !out.denom) {
    const dl = String(data.denomination_label || data.denom_label || "");
    if (dl) out.denomLabel = dl;
  }
  out.confident = !!(
    out.denom &&
    out.seal &&
    (out.yr || out.yrOther) &&
    conf !== null &&
    conf >= IDENTIFY_MIN_CONFIDENCE
  );
  out.confidentIntl = !!(
    out.country &&
    out.country !== "US" &&
    (out.denom || out.denomLabel) &&
    conf !== null &&
    conf >= IDENTIFY_MIN_CONFIDENCE
  );
  return out;
}

/**
 * Identify one front photo. Resolves to a normalized AI result, or null
 * when identification is unavailable (no backend / offline / timeout /
 * low confidence). `sample` short-circuits for the built-in sample bills.
 */
export function identifyPhoto(opts) {
  return new Promise(function (resolve) {
    if (opts.sampleEntry) {
      const f = opts.features;
      resolve({
        denom: f.denom,
        seal: f.seal,
        yr: f.yr,
        star: f.star,
        grade: f.grade,
        confident: true,
      });
      return;
    }
    if (!BACKEND_URL) {
      resolve(null);
      return;
    }
    const startedAt = Date.now();
    uni.request({
      url: BACKEND_URL.replace(/\/+$/, "") + "/identify",
      method: "POST",
      header: { "Content-Type": "application/json" },
      data: {
        image: opts.frontDataUrl,
        back: opts.backDataUrl || undefined,
        client_id: getClientId(),
        plan: opts.planStatus || "free",
        // Sent in the body, not as X-Receipt-Data: an Apple receipt runs to
        // tens of KB and nginx would reject the request header before it
        // reached the app. Only subscribers carry one.
        receipt_data: opts.planStatus && opts.planStatus !== "free" ? getReceiptData() : "",
      },
      timeout: IDENTIFY_TIMEOUT_MS,
      success: function (res) {
        console.log(
          "[identify] " + res.statusCode + " in " + (Date.now() - startedAt) + "ms · " +
            (res.statusCode === 200
              ? "confidence=" + (res.data && res.data.confidence)
              : JSON.stringify(res.data).slice(0, 200))
        );
        if (res.statusCode === 200 && res.data) {
          const ai = normalizeAi(res.data);
          if (ai) ai.usage = res.data.usage || null;
          resolve(ai);
        } else if (res.statusCode === 429) {
          // Quota, not a bad photo: the caller must show the paywall rather
          // than the manual fallback.
          const u = (res.data && res.data.usage) || {};
          resolve({
            quotaExceeded: true,
            message: (res.data && res.data.error) || "Identification limit reached.",
            usage: { plan: u.plan, remaining: u.remaining, total: u.total },
          });
        } else {
          // 502/503/504 and anything else: no result, and no scan charged.
          resolve(null);
        }
      },
      fail: function (err) {
        console.log(
          "[identify] fail in " + (Date.now() - startedAt) + "ms · " +
            ((err && err.errMsg) || "unknown") + " · imageBytes=" + String(opts.frontDataUrl || "").length
        );
        resolve(null);
      },
    });
  });
}

/** djb2-style content fingerprint — same photo always returns the same result. */
export function hashString(s) {
  let h = 5381;
  const step = Math.max(1, Math.floor(s.length / 2048));
  for (let i = 0; i < s.length; i += step) {
    h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
  }
  return "h" + h.toString(36);
}
