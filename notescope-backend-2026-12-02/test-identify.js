/**
 * NoteScope vision backend — tests.
 *
 *   node test-identify.js            offline tests only (no key needed)
 *   node test-identify.js --live     also runs a live end-to-end test
 *                                    (needs GEMINI_API_KEY in the env)
 *
 * Offline tests cover: scan-limit rules, vision-JSON parsing, and the
 * repeat-scan result cache. The live test posts the bundled sample photo
 * (Series 1928 $2 Red Seal) to a real /identify call and expects the
 * model to return country US, denomination 2, red seal, confidence >= 0.5.
 * Prices are never asserted here — the server never returns a price.
 */

"use strict";

const assert = require("assert");
const fs = require("fs");
const path = require("path");
const http = require("http");

const {
  checkLimit,
  countScan,
  limitFor,
  usagePayload,
  parseVisionJson,
  cacheGet,
  cachePut,
  createServer,
  CONFIG,
  FREE_TOTAL_LIMIT,
  TRIAL_DAILY_LIMIT,
} = require("./server.js");

let passed = 0;
function ok(name, fn) {
  fn();
  passed += 1;
  console.log("ok - " + name);
}

// --- scan limits -----------------------------------------------------------
// The free total is an operator-tunable constant (set-free.sh rewrites it),
// so the assertions follow it instead of hard-coding a number.
ok("free plan: FREE_TOTAL_LIMIT total, then blocked", () => {
  const id = "test-free-" + Date.now();
  for (let i = 0; i < FREE_TOTAL_LIMIT; i++) {
    assert.strictEqual(checkLimit(id, "free").allowed, true);
    countScan(id);
  }
  assert.strictEqual(checkLimit(id, "free").allowed, false);
});

ok("usage block carries the server limit so the app needs no release", () => {
  const free = usagePayload("free", limitFor("free"), FREE_TOTAL_LIMIT);
  assert.strictEqual(free.total, FREE_TOTAL_LIMIT);
  assert.strictEqual(free.remaining, 0);
  const mid = usagePayload("free", limitFor("free"), 1);
  assert.strictEqual(mid.remaining, FREE_TOTAL_LIMIT - 1);
  assert.strictEqual(usagePayload("trial", limitFor("trial"), 3).total, TRIAL_DAILY_LIMIT);
  const paid = usagePayload("paid", limitFor("paid"), null);
  assert.strictEqual(paid.total, null);
  assert.strictEqual(paid.remaining, null);
});

ok("trial plan: TRIAL_DAILY_LIMIT per day, then blocked", () => {
  const id = "test-trial-" + Date.now();
  for (let i = 0; i < TRIAL_DAILY_LIMIT; i++) {
    assert.strictEqual(checkLimit(id, "trial").allowed, true);
    countScan(id);
  }
  assert.strictEqual(checkLimit(id, "trial").allowed, false);
});

ok("paid plan: unlimited", () => {
  const id = "test-paid-" + Date.now();
  for (let i = 0; i < 50; i++) {
    assert.strictEqual(checkLimit(id, "paid").allowed, true);
    countScan(id);
  }
});

ok("missing/unknown plan is treated as free", () => {
  const id = "test-unknown-" + Date.now();
  assert.strictEqual(checkLimit(id, undefined).allowed, true);
  for (let i = 0; i < FREE_TOTAL_LIMIT; i++) countScan(id);
  assert.strictEqual(checkLimit(id, undefined).allowed, false);
});

// --- vision JSON parsing ----------------------------------------------------
ok("parseVisionJson keeps the helper fields, drops prices", () => {
  const v = parseVisionJson(
    JSON.stringify({
      country: "US",
      denomination: "2",
      currency_code: "USD",
      series_year: "1928 B",
      seal_color: "red",
      star_note: false,
      variety: "Red Seal",
      confidence: 1.0,
      notes: "I saw a red seal $2 note.",
      price: 999, // must be dropped — the model must never price
    })
  );
  assert.strictEqual(v.country, "US");
  assert.strictEqual(v.denomination, "2");
  assert.strictEqual(v.currency_code, "USD");
  assert.strictEqual(v.seal_color, "red");
  assert.strictEqual(v.star_note, false);
  assert.strictEqual(v.confidence, 1.0);
  assert.strictEqual(v.price, undefined);
});

ok("parseVisionJson rejects non-JSON", () => {
  assert.throws(() => parseVisionJson("not json at all"));
});

// --- result cache -----------------------------------------------------------
ok("cache returns the same result for the same photo hash", () => {
  const hash = "test-hash-" + Date.now();
  assert.strictEqual(cacheGet(hash), null);
  const result = { country: "US", denomination: "2", confidence: 1.0 };
  cachePut(hash, result);
  assert.deepStrictEqual(cacheGet(hash), result);
});

console.log(passed + " offline tests passed.");

// --- live test (only with a key) -------------------------------------------
async function postJson(port, body) {
  const data = JSON.stringify(body);
  return new Promise((resolve, reject) => {
    const req = http.request(
      {
        hostname: "127.0.0.1",
        port,
        path: "/identify",
        method: "POST",
        headers: { "Content-Type": "application/json", "Content-Length": Buffer.byteLength(data) },
      },
      (res) => {
        let chunks = "";
        res.on("data", (c) => (chunks += c));
        res.on("end", () => resolve({ status: res.statusCode, body: JSON.parse(chunks) }));
      }
    );
    req.on("error", reject);
    req.write(data);
    req.end();
  });
}

async function liveTest() {
  if (!CONFIG.geminiKey) {
    console.log("No GEMINI_API_KEY set — skipping live test.");
    return;
  }
  const server = createServer();
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  const port = server.address().port;
  try {
    const sampleCandidates = [
      path.join(
        __dirname,
        "..",
        "notescope-uniapp-2026-12-07",
        "static",
        "samples",
        "red1928.jpg"
      ),
      path.join(
        __dirname,
        "..",
        "..",
        "..",
        "space-versions",
        "zhi-bi-jian-bie-2",
        "v8",
        "tree",
        "assets",
        "note-2-redseal.jpg"
      ),
    ];
    const sample = sampleCandidates.find((p) => fs.existsSync(p));
    if (!sample) {
      console.log("Sample photo not found in package paths — skipping live test.");
      return;
    }
    const b64 = fs.readFileSync(sample).toString("base64");
    const res = await postJson(port, {
      image: "data:image/jpeg;base64," + b64,
      client_id: "live-test",
      plan: "paid",
    });
    console.log("live /identify status:", res.status, JSON.stringify(res.body));
    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.body.ok, true);
    assert.strictEqual(res.body.country, "US");
    assert.strictEqual(res.body.denomination, "2");
    assert.strictEqual(res.body.seal_color, "red");
    assert.ok(res.body.confidence >= 0.5);
    console.log("ok - live identification of the 1928 $2 red seal sample");
  } finally {
    server.close();
  }
}

if (process.argv.includes("--live")) {
  liveTest().catch((e) => {
    console.error("live test failed:", e.message);
    process.exit(1);
  });
}
