"use strict";
// Latency A/B for /identify relay calls. Reads the exact production prompt and
// env from the deployed backend; prints usage so latency is attributable.
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const ROOT = "/www/wwwroot/notescope-backend";
const src = fs.readFileSync(path.join(ROOT, "server.js"), "utf8");

// Pull VISION_PROMPT verbatim from the deployed source.
const m = src.match(/const VISION_PROMPT = \[([\s\S]*?)\]\.join\(" "\);/);
if (!m) throw new Error("VISION_PROMPT not found in server.js");
const VISION_PROMPT = (m[1].match(/"([^"]*)"/g) || []).map((s) => s.slice(1, -1)).join(" ");
if (!VISION_PROMPT.includes("banknote")) throw new Error("VISION_PROMPT parse failed");

function readEnv(file) {
  const out = {};
  for (const line of fs.readFileSync(file, "utf8").split("\n")) {
    const t = line.trim();
    if (!t || t.startsWith("#")) continue;
    const i = t.indexOf("=");
    if (i === -1) continue;
    out[t.slice(0, i).trim()] = t.slice(i + 1).trim();
  }
  return out;
}
const env = readEnv(path.join(ROOT, ".env"));
const KEY = env.OPENAI_API_KEY;
const BASE = (env.OPENAI_BASE_URL || "").replace(/\/+$/, "");
const MODEL = process.env.NS_MODEL || env.OPENAI_MODEL;
if (!KEY || !BASE || !MODEL) throw new Error("missing OPENAI_* in .env");

const imgPath = process.argv[2] || "/root/ns-latency/two1976.jpg";
const b64 = fs.readFileSync(imgPath).toString("base64");
const bytes = fs.statSync(imgPath).size;

const CONFIGS = [
  { name: "baseline", extra: {} },
  { name: "baseline-dup", extra: {} }, // control: same body, later in the sequence
  { name: "reasoning_effort=low", extra: { reasoning_effort: "low" } },
  { name: "reasoning_effort=minimal", extra: { reasoning_effort: "minimal" } },
  { name: "max_completion_tokens=1024", extra: { max_completion_tokens: 1024 } },
];

const ROUNDS = Number(process.argv[3] || 3);
const only = (process.env.NS_CONFIGS || "").split(",").filter(Boolean);
const ACTIVE = only.length ? CONFIGS.filter((c) => only.includes(c.name)) : CONFIGS;

async function once(cfg) {
  const body = {
    model: MODEL,
    messages: [
      {
        role: "user",
        content: [
          { type: "text", text: VISION_PROMPT },
          { type: "image_url", image_url: { url: "data:image/jpeg;base64," + b64 } },
        ],
      },
    ],
    response_format: { type: "json_object" },
  };
  Object.assign(body, cfg.extra);
  const t0 = Date.now();
  try {
    const res = await fetch(BASE + "/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + KEY },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    const ms = Date.now() - t0;
    const u = data.usage || {};
    const rd = (u.completion_tokens_details || {}).reasoning_tokens;
    const text = (data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content) || "";
    let grade = null, year = null, jsonOk = false;
    try {
      const parsed = JSON.parse(text.replace(/^```json\s*/i, "").replace(/```\s*$/, "").trim());
      jsonOk = true;
      grade = parsed.grade;
      year = parsed.series_year;
    } catch (e) {}
    return {
      cfg: cfg.name, ms, http: res.status, jsonOk, grade, year,
      prompt_tokens: u.prompt_tokens, completion_tokens: u.completion_tokens,
      reasoning_tokens: rd == null ? "n/a" : rd,
      err: res.ok ? "" : JSON.stringify(data.error || {}).slice(0, 120),
    };
  } catch (e) {
    return { cfg: cfg.name, ms: Date.now() - t0, http: 0, jsonOk: false, err: String(e.message).slice(0, 120) };
  }
}

(async () => {
  console.log(JSON.stringify({ model: MODEL, image: path.basename(imgPath), bytes, prompt_chars: VISION_PROMPT.length }));
  for (let r = 1; r <= ROUNDS; r++) {
    for (const cfg of ACTIVE) {
      const row = await once(cfg);
      console.log("r" + r + " " + JSON.stringify(row));
    }
  }
})();
