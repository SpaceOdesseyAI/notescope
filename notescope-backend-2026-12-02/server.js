/**
 * NoteScope — vision identification backend (v2026-12-02)
 * ======================================================
 * Small, dependency-free Node.js service for the NoteScope iOS app.
 * It takes a banknote photo, asks Gemini to read the visible features,
 * and returns ONLY those features as structured JSON. Prices NEVER come
 * from this server or from the model — the app matches the returned
 * features against its own 155-entry price catalogue (US 27, UK 23,
 * Canada 25, Australia 20, New Zealand 22, Eurozone 38) on-device.
 *
 * Verified 2026-12-02: the working model is gemini-3.5-flash-lite.
 * gemini-2.5-flash returns 404 "no longer available to new users" for
 * new API keys, so do NOT set GEMINI_MODEL to 2.5-flash. The model
 * correctly identified the sample notes (1928 B US $2 red seal,
 * confidence 1.0; 1935 E US $1 Silver Certificate star note, 0.99).
 *
 * Endpoints
 *   GET  /health     -> { ok, service, provider, model, catalogueEntries,
 *                         scansToday }
 *   POST /identify   -> JSON body { image, back?, client_id?, plan? }
 *                       where image/back are data URLs ("data:image/jpeg;
 *                       base64,...") or raw base64. Multipart/form-data
 *                       with front (required) and back (optional) fields
 *                       is also accepted. Returns the vision fields:
 *                       { ok, country, denomination, currency_code,
 *                         series_year, seal_color, star_note, variety,
 *                         confidence, notes, usage }.
 *                       429 when the caller's scan limit is reached,
 *                       503 when GEMINI_API_KEY is not set,
 *                       502 when the Gemini call fails.
 *
 * Scan limits (server-side, keyed by client_id the app sends):
 *   plan=free   -> 6 identifications TOTAL per client id, then 429
 *   plan=trial  -> 10 identifications per day per client id
 *   plan=paid   -> unlimited
 *   plan missing -> treated as free.
 * Limits are enforced per client id and persisted to a JSON usage file
 * (USAGE_FILE; when server.js runs directly it defaults to
 * ./data/usage.json), so counters survive restarts. This is still only a
 * cost guard, not a billing system: the app must ALSO enforce the same
 * limits client-side and gate the paywall. Real abuse protection belongs
 * in the hosting layer / API gateway in front of this service.
 *
 * Repeat-scan consistency: results are cached in memory by SHA-256 of
 * the photo bytes, so the same photo always returns the same JSON
 * (and does not spend another Gemini call).
 *
 * Configuration (environment variables only — never hard-code a key):
 *   GEMINI_API_KEY   Google AI Studio key (required). Set it in the
 *                    hosting dashboard as an env var, never in code.
 *   GEMINI_MODEL     default "gemini-3.5-flash-lite"
 *   PORT             default 3000
 *   MAX_FILE_MB      max photo size, default 8
 *   MAX_CACHE        max cached results, default 1000
 *
 * Privacy: photos are held in memory only for the duration of one
 * request (plus the cached result, keyed by hash, never the photo
 * itself) and are never written to disk, never logged, and never
 * stored. Photos DO leave the user's device: they are sent to Google
 * (Gemini) solely to identify the note. The app's privacy policy
 * must say so before listing.
 */

"use strict";

const http = require("http");
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

function loadDotEnv(envPath) {
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq <= 0) continue;
    const key = trimmed.slice(0, eq).trim();
    let val = trimmed.slice(eq + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (process.env[key] === undefined) {
      process.env[key] = val;
    }
  }
}

loadDotEnv(path.join(__dirname, ".env"));

function readEnvSecret(value) {
  const s = String(value || "").trim();
  if (!s || /^<.*>$/.test(s)) return "";
  return s;
}

const CONFIG = {
  // VISION_PROVIDER = "gemini" (default) or "openai" (also covers OpenAI-
  // compatible relays/aggregators via OPENAI_BASE_URL).
  provider: (process.env.VISION_PROVIDER || "gemini").toLowerCase(),
  geminiKey: readEnvSecret(process.env.GEMINI_API_KEY),
  geminiModel: process.env.GEMINI_MODEL || "gemini-3.5-flash-lite",
  openaiKey: readEnvSecret(process.env.OPENAI_API_KEY),
  openaiModel: process.env.OPENAI_MODEL || "gpt-4o",
  openaiBaseUrl: process.env.OPENAI_BASE_URL || "https://api.openai.com/v1",
  port: Number(process.env.PORT || 3000),
  maxFileBytes: Number(process.env.MAX_FILE_MB || 8) * 1024 * 1024,
  maxCache: Number(process.env.MAX_CACHE || 1000),
  usageFile: (process.env.USAGE_FILE || "").trim(),
  appleSharedSecret: readEnvSecret(process.env.APPLE_SHARED_SECRET),
};

const FREE_TOTAL_LIMIT = 5; // free users: 5 identifications total
const TRIAL_DAILY_LIMIT = 10; // trial users: 10 identifications per day
const MODEL_URL_BASE =
  "https://generativelanguage.googleapis.com/v1beta/models/";

// Same prompt as the verified helper (custom.gemini gemini.py).
// The model identifies the note only. It must never invent a price.
const VISION_PROMPT = [
  "You are identifying a paper banknote in this photo for a collector.",
  "Return JSON only, with these fields:",
  "country (ISO code, e.g. US, GB, CA, AU, NZ, DE, FR, IT, ES, NL, BE, AT, IE, FI, GR, PT),",
  "denomination (string, e.g. '2', '5', '10'),",
  "currency_code (e.g. USD, GBP, CAD, AUD, NZD, EUR, DEM, FRF),",
  "series_year (string or null, the series year printed on the note),",
  "seal_color (string or null, e.g. red, blue, green, brown, black),",
  "star_note (boolean, true if a star replaces a serial number digit),",
  "variety (short description of the variety, e.g. 'Silver Certificate', 'Red Seal', 'Federal Reserve Note'),",
  "grade (one of 'circ', 'light', 'au', or null based on visible folds, wear, and crispness),",
  "confidence (number 0 to 1),",
  "notes (one short sentence on what you saw).",
  "If you cannot identify the note, set confidence below 0.5 and explain in notes.",
  "Do not invent a price or a value.",
].join(" ");

// ---------------------------------------------------------------------------
// Scan limits, keyed by client id. Optional JSON file persistence via USAGE_FILE.
// ---------------------------------------------------------------------------
const usage = new Map(); // clientId -> { total, day, dayCount }
let activeUsageFile = CONFIG.usageFile;

function loadUsageStore(filePath) {
  if (!filePath) return;
  activeUsageFile = filePath;
  try {
    if (!fs.existsSync(filePath)) return;
    const raw = JSON.parse(fs.readFileSync(filePath, "utf8"));
    if (!raw || typeof raw !== "object") return;
    for (const [k, v] of Object.entries(raw)) {
      if (v && typeof v.total === "number" && typeof v.day === "string" && typeof v.dayCount === "number") {
        usage.set(k, { total: v.total, day: v.day, dayCount: v.dayCount });
      }
    }
  } catch (e) {
    // Ignore corrupted usage file and start fresh.
  }
}

function saveUsageStore() {
  if (!activeUsageFile) return;
  try {
    fs.mkdirSync(path.dirname(activeUsageFile), { recursive: true });
    const obj = {};
    for (const [k, v] of usage.entries()) obj[k] = v;
    fs.writeFileSync(activeUsageFile, JSON.stringify(obj), "utf8");
  } catch (e) {
    // Best-effort persistence only.
  }
}

loadUsageStore(activeUsageFile);

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}
function usageRecord(clientId) {
  const rec = usage.get(clientId);
  const today = todayStr();
  if (!rec) return { total: 0, day: today, dayCount: 0 };
  if (rec.day !== today) return { total: rec.total, day: today, dayCount: 0 };
  return rec;
}
function limitFor(plan) {
  if (plan === "paid") return { kind: "unlimited" };
  if (plan === "trial") return { kind: "daily", limit: TRIAL_DAILY_LIMIT };
  return { kind: "total", limit: FREE_TOTAL_LIMIT }; // free, and unknown/missing plan
}
function checkLimit(clientId, plan) {
  const rule = limitFor(plan);
  if (rule.kind === "unlimited") return { allowed: true, rule, used: null };
  const rec = usageRecord(clientId);
  if (rule.kind === "total") {
    return { allowed: rec.total < rule.limit, rule, used: rec.total };
  }
  return { allowed: rec.dayCount < rule.limit, rule, used: rec.dayCount };
}
/**
 * Quota figures for the app. `total` is the server's own limit, so the
 * "X of N left" line can follow this number instead of the constant compiled
 * into the app — changing FREE_TOTAL_LIMIT then needs no app release.
 */
function usagePayload(plan, rule, usedAfter) {
  if (rule.kind === "unlimited") return { plan, remaining: null, total: null };
  return { plan, remaining: Math.max(0, rule.limit - usedAfter), total: rule.limit };
}
function countScan(clientId) {
  const rec = usageRecord(clientId);
  rec.total += 1;
  rec.dayCount += 1;
  usage.set(clientId, rec);
  saveUsageStore();
  return rec;
}
function totalScansToday() {
  const today = todayStr();
  let n = 0;
  for (const rec of usage.values()) if (rec.day === today) n += rec.dayCount;
  return n;
}

// ---------------------------------------------------------------------------
// Result cache: SHA-256 of the photo bytes -> vision result.
// Same photo = same JSON, no second Gemini call. Only the result is
// cached, never the photo.
// ---------------------------------------------------------------------------
const resultCache = new Map(); // hash -> vision fields object
function cacheGet(hash) {
  return resultCache.get(hash) || null;
}
function cachePut(hash, result) {
  if (resultCache.size >= CONFIG.maxCache) {
    const first = resultCache.keys().next().value;
    resultCache.delete(first);
  }
  resultCache.set(hash, result);
}

// ---------------------------------------------------------------------------
// Gemini call. Returns the parsed vision fields object.
// ---------------------------------------------------------------------------
function parseVisionJson(text) {
  const cleaned = String(text || "").replace(/```json|```/g, "").trim();
  let parsed;
  try {
    parsed = JSON.parse(cleaned);
  } catch (e) {
    throw new Error("Model did not return valid JSON: " + cleaned.slice(0, 200));
  }
  const gradeRaw = typeof parsed.grade === "string" ? parsed.grade.trim().toLowerCase() : "";
  const grade = ["circ", "light", "au"].includes(gradeRaw) ? gradeRaw : null;
  return {
    country: typeof parsed.country === "string" ? parsed.country : null,
    denomination:
      parsed.denomination != null ? String(parsed.denomination) : null,
    currency_code:
      typeof parsed.currency_code === "string" ? parsed.currency_code : null,
    series_year:
      parsed.series_year != null ? String(parsed.series_year) : null,
    seal_color:
      typeof parsed.seal_color === "string" ? parsed.seal_color : null,
    star_note: typeof parsed.star_note === "boolean" ? parsed.star_note : null,
    variety: typeof parsed.variety === "string" ? parsed.variety : null,
    grade,
    confidence:
      typeof parsed.confidence === "number"
        ? Math.max(0, Math.min(1, parsed.confidence))
        : 0,
    notes: typeof parsed.notes === "string" ? parsed.notes : "",
  };
}

async function callGemini(images) {
  if (!CONFIG.geminiKey) throw new Error("GEMINI_API_KEY is not set");
  const parts = [{ text: VISION_PROMPT }];
  for (const img of images) {
    parts.push({ inline_data: { mime_type: img.mime, data: img.base64 } });
  }
  const url =
    MODEL_URL_BASE + encodeURIComponent(CONFIG.geminiModel) + ":generateContent";
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": CONFIG.geminiKey, // sent only to Google, never logged
    },
    body: JSON.stringify({
      contents: [{ parts }],
      generationConfig: { responseMimeType: "application/json", temperature: 0 },
    }),
  });
  const data = await res.json();
  if (!res.ok) {
    const msg = data && data.error ? data.error.message : "Gemini request failed";
    throw new Error("Gemini error (" + res.status + "): " + msg);
  }
  const text =
    data.candidates && data.candidates[0] && data.candidates[0].content &&
    data.candidates[0].content.parts && data.candidates[0].content.parts[0]
      ? data.candidates[0].content.parts[0].text
      : "";
  return parseVisionJson(text);
}

// ---------------------------------------------------------------------------
// OpenAI (GPT) call — same contract as callGemini. Enable with
// VISION_PROVIDER=openai + OPENAI_API_KEY. Works with OpenAI-compatible
// relays/aggregators via OPENAI_BASE_URL.
// ---------------------------------------------------------------------------
async function callOpenAI(images) {
  if (!CONFIG.openaiKey) throw new Error("OPENAI_API_KEY is not set");
  const content = [{ type: "text", text: VISION_PROMPT }];
  for (const img of images) {
    content.push({
      type: "image_url",
      image_url: { url: "data:" + img.mime + ";base64," + img.base64 },
    });
  }
  const url = CONFIG.openaiBaseUrl.replace(/\/+$/, "") + "/chat/completions";
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + CONFIG.openaiKey, // sent only to the API endpoint, never logged
    },
    body: JSON.stringify({
      model: CONFIG.openaiModel,
      messages: [{ role: "user", content }],
      response_format: { type: "json_object" },
    }),
  });
  const data = await res.json();
  if (!res.ok) {
    const msg = data && data.error ? data.error.message : "OpenAI request failed";
    throw new Error("OpenAI error (" + res.status + "): " + msg);
  }
  const text =
    data.choices && data.choices[0] && data.choices[0].message
      ? data.choices[0].message.content
      : "";
  return parseVisionJson(text);
}

async function identifyWithProvider(images) {
  return CONFIG.provider === "openai"
    ? callOpenAI(images)
    : callGemini(images);
}

// ---------------------------------------------------------------------------
// Minimal multipart/form-data parser (no dependencies).
// ---------------------------------------------------------------------------
function parseMultipart(buffer, boundary) {
  const parts = [];
  const sep = Buffer.from("--" + boundary);
  let start = buffer.indexOf(sep);
  while (start !== -1) {
    const headerEnd = buffer.indexOf("\r\n\r\n", start);
    if (headerEnd === -1) break;
    const header = buffer.slice(start + sep.length, headerEnd).toString("utf8");
    const next = buffer.indexOf(sep, headerEnd + 4);
    if (next === -1) break;
    const body = buffer.slice(headerEnd + 4, next - 2); // strip trailing CRLF
    const nameMatch = header.match(/name="([^"]+)"/);
    const fileMatch = header.match(/filename="([^"]*)"/);
    const typeMatch = header.match(/Content-Type:\s*([^\r\n]+)/i);
    parts.push({
      name: nameMatch ? nameMatch[1] : "",
      filename: fileMatch ? fileMatch[1] : "",
      mime: typeMatch ? typeMatch[1].trim() : "application/octet-stream",
      buffer: body,
    });
    start = next;
    if (buffer.slice(next + sep.length, next + sep.length + 2).toString() === "--") break;
  }
  return parts;
}

// ---------------------------------------------------------------------------
// Request parsing: JSON { image, back?, client_id?, plan? } or multipart.
// Images come back as [{ mime, base64 }]; clientId/plan are plain strings.
// ---------------------------------------------------------------------------
function dataUrlToImage(value) {
  if (typeof value !== "string" || !value) return null;
  const m = value.match(/^data:([^;]+);base64,(.+)$/);
  if (m) return { mime: m[1], base64: m[2] };
  // Raw base64 without a data-URL prefix: assume JPEG.
  if (/^[A-Za-z0-9+/=]+$/.test(value) && value.length > 100) {
    return { mime: "image/jpeg", base64: value };
  }
  return null;
}

function parseIdentifyRequest(req, contentType, body) {
  const out = { images: [], clientId: "anonymous", plan: "free", receiptData: "" };
  if (contentType.includes("application/json")) {
    let json;
    try {
      json = JSON.parse(body.toString("utf8"));
    } catch (e) {
      throw Object.assign(new Error("Request body is not valid JSON."), { status: 400 });
    }
    const front = dataUrlToImage(json.image);
    if (!front) {
      throw Object.assign(
        new Error('Missing or invalid "image" field (data URL or base64 JPEG).'),
        { status: 400 }
      );
    }
    out.images.push(front);
    const back = dataUrlToImage(json.back);
    if (back) out.images.push(back);
    if (typeof json.client_id === "string" && json.client_id) out.clientId = json.client_id;
    if (typeof json.plan === "string" && json.plan) out.plan = json.plan;
    if (typeof json.receipt_data === "string" && json.receipt_data) out.receiptData = json.receipt_data;
    return out;
  }
  if (contentType.includes("multipart/form-data")) {
    const boundary =
      (contentType.match(/boundary=(?:"([^"]+)"|([^;]+))/) || [])[1] ||
      (contentType.match(/boundary=(?:"([^"]+)"|([^;]+))/) || [])[2];
    if (!boundary) {
      throw Object.assign(new Error("Missing multipart boundary."), { status: 400 });
    }
    const parts = parseMultipart(body, boundary);
    for (const p of parts) {
      if (p.name === "client_id" && p.buffer.length > 0) out.clientId = p.buffer.toString("utf8");
      else if (p.name === "plan" && p.buffer.length > 0) out.plan = p.buffer.toString("utf8");
      else if ((p.name === "front" || p.name === "back") && p.buffer.length > 0) {
        if (!p.mime.startsWith("image/")) {
          throw Object.assign(
            new Error('Field "' + p.name + '" must be an image.'),
            { status: 400 }
          );
        }
        if (p.buffer.length > CONFIG.maxFileBytes) {
          throw Object.assign(
            new Error("Photo too large (max " + CONFIG.maxFileBytes / 1024 / 1024 + " MB)."),
            { status: 413 }
          );
        }
        out.images.push({ field: p.name, mime: p.mime, base64: p.buffer.toString("base64") });
      }
    }
    out.images.sort((a, b) => (a.field === "front" ? -1 : 1) - (b.field === "front" ? -1 : 1));
    if (!out.images.some((i) => i.field === "front")) {
      throw Object.assign(new Error('Missing required "front" photo field.'), { status: 400 });
    }
    return out;
  }
  throw Object.assign(
    new Error("Send JSON { image } or multipart/form-data with a front photo (optional back)."),
    { status: 400 }
  );
}

async function verifyAppleReceipt(receiptData) {
  if (!CONFIG.appleSharedSecret) return { verified: true, skipped: true };
  if (!receiptData) return { verified: false };
  const payload = JSON.stringify({
    "receipt-data": receiptData,
    password: CONFIG.appleSharedSecret,
    "exclude-old-transactions": true,
  });
  const callApple = async (endpoint) => {
    const r = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: payload,
    });
    return r.json();
  };
  try {
    let res = await callApple("https://buy.itunes.apple.com/verifyReceipt");
    if (res && res.status === 21007) {
      res = await callApple("https://sandbox.itunes.apple.com/verifyReceipt");
    }
    if (!res || res.status !== 0) return { verified: false };
    const latest = Array.isArray(res.latest_receipt_info) ? res.latest_receipt_info : [];
    const now = Date.now();
    const active = latest.some((item) => Number(item.expires_date_ms || 0) > now);
    return { verified: active || latest.length === 0 };
  } catch (e) {
    return { verified: false };
  }
}

// ---------------------------------------------------------------------------
// HTTP server
// ---------------------------------------------------------------------------
function sendJson(res, status, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(status, {
    "Content-Type": "application/json",
    "Content-Length": Buffer.byteLength(body),
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, X-Client-Id, X-Plan, X-Receipt-Data",
  });
  res.end(body);
}

function readBody(req, limit) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let size = 0;
    req.on("data", (c) => {
      size += c.length;
      if (size > limit) {
        reject(new Error("Request body too large"));
        req.destroy();
        return;
      }
      chunks.push(c);
    });
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}

function createServer() {
  return http.createServer(async (req, res) => {
    const url = new URL(req.url || "/", "http://localhost");
    if (req.method === "OPTIONS") {
      res.writeHead(204, {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type, X-Client-Id, X-Plan, X-Receipt-Data",
      });
      res.end();
      return;
    }
    if (req.method === "GET" && url.pathname === "/health") {
      sendJson(res, 200, {
        ok: true,
        service: "notescope-vision-backend",
        provider: CONFIG.provider,
        model:
          CONFIG.provider === "openai" ? CONFIG.openaiModel : CONFIG.geminiModel,
        catalogueEntries: 155,
        catalogueNote:
          "Prices are matched in the app from its own 155-entry catalogue (US 27, UK 23, Canada 25, Australia 20, New Zealand 22, Eurozone 38). This server never returns a price.",
        scansToday: totalScansToday(),
        freeTotalLimit: FREE_TOTAL_LIMIT,
        trialDailyLimit: TRIAL_DAILY_LIMIT,
      });
      return;
    }
    if (req.method === "POST" && url.pathname === "/identify") {
      const t0 = Date.now();
      let clientGone = false;
      res.on("close", function () {
        if (!res.writableEnded) clientGone = true;
      });
      try {
        const contentType = req.headers["content-type"] || "";
        const body = await readBody(req, CONFIG.maxFileBytes + 1024 * 1024);
        const parsed = parseIdentifyRequest(req, contentType, body);
        // Client id / plan / receipt may also arrive as headers.
        if (req.headers["x-client-id"]) parsed.clientId = String(req.headers["x-client-id"]);
        if (req.headers["x-plan"]) parsed.plan = String(req.headers["x-plan"]);
        if (req.headers["x-receipt-data"]) parsed.receiptData = String(req.headers["x-receipt-data"]);
        const clientId = parsed.clientId || "anonymous";
        let plan = ["free", "trial", "paid"].includes(parsed.plan) ? parsed.plan : "free";
        if ((plan === "trial" || plan === "paid") && CONFIG.appleSharedSecret) {
          const iapCheck = await verifyAppleReceipt(parsed.receiptData);
          if (!iapCheck.verified) plan = "free";
        }

        const check = checkLimit(clientId, plan);
        if (!check.allowed) {
          const msg =
            check.rule.kind === "total"
              ? "Free identifications used up (" + FREE_TOTAL_LIMIT + " total). Start a trial or subscribe to keep identifying."
              : "Daily trial limit reached (" + TRIAL_DAILY_LIMIT + " per day). Try again tomorrow or subscribe for unlimited identifications.";
          sendJson(res, 429, {
            ok: false,
            error: msg,
            plan,
            used: check.used,
            // Carried on every reply so the app can show the server's limit
            // instead of its own compiled-in constant — changing the number
            // here then needs no app release.
            usage: usagePayload(plan, check.rule, check.used),
          });
          return;
        }

        // Repeat-scan consistency: same photo bytes -> same cached result.
        const photoHash = crypto
          .createHash("sha256")
          .update(Buffer.concat(parsed.images.map((i) => Buffer.from(i.base64, "base64"))))
          .digest("hex");
        const cached = cacheGet(photoHash);
        if (cached) {
          sendJson(res, 200, Object.assign({ ok: true, cached: true }, cached, {
            usage: usagePayload(plan, check.rule, check.used),
          }));
          return;
        }

        const vision = await identifyWithProvider(parsed.images);
        // Provider latency, measured here so it is visible even when the app
        // has already given up (nginx then logs 499 for the same request).
        console.log(
          "identify ok client=" + clientId + " ms=" + (Date.now() - t0) +
            " conf=" + vision.confidence
        );
        cachePut(photoHash, vision);
        // A slow relay can outlive both the app timeout and nginx's
        // proxy_read_timeout; the answer then reaches nobody. Counting it would
        // charge the user for a scan they never saw, so the result is cached and
        // the retry hits the cache for free instead.
        if (clientGone || res.destroyed) {
          console.log(
            "identify discarded client=" + clientId +
              " ms=" + (Date.now() - t0) + " — caller had already left, scan not counted"
          );
          return;
        }
        const counted = countScan(clientId);
        sendJson(res, 200, Object.assign({ ok: true, cached: false }, vision, {
          usage: usagePayload(
            plan,
            check.rule,
            check.rule.kind === "daily" ? counted.dayCount : counted.total
          ),
        }));
      } catch (err) {
        // Never leak the API key or image data in an error response.
        const msg = err && err.message ? err.message : "Identification failed";
        const status = err && err.status ? err.status : /not set/i.test(msg) ? 503 : 502;
        console.log(
          "identify fail ms=" + (Date.now() - t0) + " status=" + status +
            " err=" + msg.slice(0, 140)
        );
        sendJson(res, status, { ok: false, error: msg });
      }
      return;
    }
    sendJson(res, 404, { ok: false, error: "Not found. Use GET /health or POST /identify." });
  });
}

if (require.main === module) {
  if (!activeUsageFile) {
    loadUsageStore(path.join(__dirname, "data", "usage.json"));
  }
  const server = createServer();
  server.listen(CONFIG.port, () => {
    console.log("NoteScope vision backend listening on port " + CONFIG.port);
    console.log(
      "Provider: " + CONFIG.provider + " · Model: " +
        (CONFIG.provider === "openai" ? CONFIG.openaiModel : CONFIG.geminiModel)
    );
    console.log("Catalogue (matched in-app): 155 entries");
    console.log("Scan limits: free " + FREE_TOTAL_LIMIT + " total, trial " +
      TRIAL_DAILY_LIMIT + "/day, paid unlimited");
    if (CONFIG.provider === "openai" && !CONFIG.openaiKey) {
      console.log("WARNING: OPENAI_API_KEY is not set — /identify will return 503 until it is.");
    }
    if (CONFIG.provider !== "openai" && !CONFIG.geminiKey) {
      console.log("WARNING: GEMINI_API_KEY is not set — /identify will return 503 until it is.");
    }
  });
}

module.exports = {
  createServer,
  checkLimit,
  countScan,
  limitFor,
  usagePayload,
  parseVisionJson,
  parseIdentifyRequest,
  cacheGet,
  cachePut,
  CONFIG,
  FREE_TOTAL_LIMIT,
  TRIAL_DAILY_LIMIT,
};
