> **部署目标（2026-12-07 更新）：先用 Vankit 中转站做测试（见 `notescope-vankit-test-2026-12-07.md`）；验证通过就用 Vankit，暂不买海外服务器。验证不通过，再部署到海外服务器——Render 免费层（不用改代码），或租用的海外付费服务器（数十至约 100 元/年）。**
> 技术同事的自有服务器连不上 Google（地区限制），不能直接在上面部署；若后端必须留在国内服务器，改用通义千问，见本目录 `notescope-qwen-swap-2026-12-07.md`（先拿三张样张实测）。
> 部署方法见下面 "Deploy overseas" 一节；实际部署只要满足三点：Node ≥ 18、
> 环境变量 `GEMINI_API_KEY` 填真实密钥（绝不进代码）、`node server.js` 跑起来并对外暴露 HTTPS 地址。
> 部署完成后把该 HTTPS 地址填进 App 的 `BACKEND_URL`。
> 补充：先用 Vankit 中转站做测试，暂不买海外服务器；若 Vankit 验证不通过，再选 Render 免费层还是付费海外服务器，等技术同事回复。

# NoteScope — Vision Identification Backend (2026-12-02)

Small, dependency-free Node.js service that turns a banknote photo into
structured identification fields, the way NoteSnap does.

**Flow:** App sends a photo → this server asks Gemini to read only the
visible features (country, denomination, currency code, series year, seal
color, star note, variety, confidence) → the server returns those fields
→ **the app matches them against its own 155-entry price catalog
on-device** (US 27, UK 23, Canada 25, Australia 20, New Zealand 22,
Eurozone 38) and shows the reference price range + dealer-buy range
(60–75% of the midpoint).

**Prices never come from the model or from this server.** The model is
only ever asked for features, never for a value. That is what keeps the
app's core promise — the same note always returns the same price range.
Repeat scans of the same photo return the identical cached result.

## Verified model — read this first

- Working model: **`gemini-3.5-flash-lite`** (default in `server.js`).
- **Do NOT use `gemini-2.5-flash`**: verified 2026-12-02, it returns
  `404 "no longer available to new users"` for new API keys.
- Verified the same day with the connected Gemini key: the model
  correctly identified the Series 1928 B US $2 red seal (confidence 1.0)
  and the Series 1935 E US $1 Silver Certificate star note (0.99),
  both matching the app catalog.
- Per-scan cost: ~$0.002/scan (Gemini 3.5 Flash Lite, re-checked
  2026-12-03 against the official $0.30/$2.50 per 1M input/output
  tokens pricing — same rates as the earlier estimate, so the
  ~$0.002/scan figure stands).

## Files

| File | What it is |
|---|---|
| `server.js` | The whole service. Zero dependencies, Node ≥ 18. |
| `package.json` | `npm start` / `npm test`. No dependencies to install. |
| `test-identify.js` | Offline tests (scan limits, JSON parsing, result cache) + a live end-to-end test that runs only when a key is set. |
| `.env.example` | Copy to `.env` and fill in your key. |
| `notescope-qwen-swap-2026-12-07.md` | Domestic fallback only: swap Gemini for 通义千问 (Qwen) if the backend must stay in China — untested on banknotes, run the three samples first. |

This replaces the earlier `../vision-backend/` draft, which used the
unavailable `gemini-2.0-flash` default, a US-only 27-entry catalog,
a per-IP daily cap only, and a response shape the app does not use.
Do not deploy that older folder.

## Run locally

```bash
cd notescope-backend-2026-12-02
cp .env.example .env        # then put your key in .env
npm start                   # listens on http://localhost:3000
```

No `npm install` needed — there are no dependencies.

Check it is up:

```bash
curl http://localhost:3000/health
# {"ok":true,"service":"notescope-vision-backend","model":"gemini-3.5-flash-lite","catalogueEntries":155,...}
```

Test an identification (needs a key — see below):

```bash
# JSON body (this is what the v8 app sends):
curl -X POST http://localhost:3000/identify \
  -H "Content-Type: application/json" \
  -d '{"image":"data:image/jpeg;base64,<base64>","client_id":"test-1","plan":"trial"}'

# or multipart (front required, back optional):
curl -X POST http://localhost:3000/identify \
  -F "front=@/path/to/note-photo.jpg" \
  -F "back=@/path/to/back-photo.jpg" \
  -F "client_id=test-1" -F "plan=trial"
```

## API

### `POST /identify`

JSON body `{ image, back?, client_id?, plan? }` (image/back are data
URLs or raw base64), or multipart/form-data with `front` (required),
`back` (optional), `client_id`, `plan`. `client_id` / `plan` may also
arrive as `X-Client-Id` / `X-Plan` headers. Max photo size 8 MB
(`MAX_FILE_MB`).

Success response — the same structured fields as the verified helper:

```json
{
  "ok": true,
  "cached": false,
  "country": "US",
  "denomination": "2",
  "currency_code": "USD",
  "series_year": "1928 B",
  "seal_color": "red",
  "star_note": false,
  "variety": "Red Seal",
  "confidence": 1.0,
  "notes": "I saw a United States Two Dollars Legal Tender Note with a red seal and series of 1928 B.",
  "usage": { "plan": "trial", "remaining": 9 }
}
```

The app matches these fields against its own catalog and falls back
to the manual feature check when the backend is unreachable, the
confidence is low, or no catalog entry matches. Any failure is never
a dead end in the app.

Errors: `400` missing/invalid photo, `413` photo too large, `429` scan
limit reached for this client id + plan, `503` no API key configured,
`502` Gemini call failed.

### `GET /health`

Returns model, catalog size (155, matched in-app), today's scan count,
and the free/trial limits.

## Scan limits (server-side)

| Plan | Limit |
|---|---|
| `free` (also the default when no plan is sent) | 3 identifications **total** per client id |
| `trial` | 10 identifications **per day** per client id |
| `paid` | unlimited |

Limits are enforced per client id and persisted to a JSON file
(`USAGE_FILE`; when `server.js` runs directly it defaults to
`./data/usage.json`), so counters survive restarts. This is still a
cost guard, not a billing system. The app must also enforce the same
limits client-side and show the paywall. Real abuse protection belongs
in the hosting layer / API gateway.

## Environment variables

| Variable | Required | Default | Notes |
|---|---|---|---|
| `GEMINI_API_KEY` | Yes | — | Google AI Studio key (see below). Never hard-code it; never commit `.env`. |
| `GEMINI_MODEL` | No | `gemini-3.5-flash-lite` | Do not set to `gemini-2.5-flash` (404 for new keys). |
| `PORT` | No | `3000` | The host sets this itself (or leave 3000) — see deploy steps. |
| `MAX_FILE_MB` | No | `8` | Max photo size. |
| `MAX_CACHE` | No | `1000` | Max cached identification results. |

## Getting a Gemini API key (already done — read this first)

**Xin gave his own Gemini key to the technical colleague on 2026-12-05.**
Set that key as `GEMINI_API_KEY` in the hosting dashboard / server env
var (env var only — never in code, never in a chat message, never in
the app). If Xin ever rotates the key, update the server env var too.
A test key kept separately for verification calls only cannot be copied
into the app or the backend.

If a replacement key is ever needed, create one free at
https://aistudio.google.com/app/apikey (sign in with a Google account,
click "Create API key"; no credit card is required for the free tier)
and put it in the same env var.

## Deploy: Vankit relay test first, overseas hosting as fallback (2026-12-07 decision)

The colleague's own server **cannot reach Google** (region-restricted),
so do **not** deploy there as-is. First test the Vankit relay (see
`notescope-vankit-test-2026-12-07.md`); if it verifies, use Vankit and
skip buying an overseas server for now. If it does not verify, use one
of the two overseas options below, both need no code changes:

- **Render free tier** — deploy this folder as a Node web service
  (`node server.js`, Node ≥ 18, no dependencies, no database, no bought
  domain). Note the free tier sleeps after inactivity, so the first
  request after a pause is slow (up to ~50 s) and the app's 12-second
  identify timeout would fall back to manual check on a cold start —
  the friend called free hosting unstable for this reason.
- **A paid overseas server** (tens to ~100 RMB/year) — Xin has agreed
  to rent one if it guarantees stability. Only needed if the Vankit
  test does not verify; final choice (Render free tier vs paid server)
  still awaits the colleague's reply.

Steps (either option):

1. Put this folder on the host. It needs only Node ≥ 18 — no
   dependencies, no database, no bought domain.
2. Set the environment variable `GEMINI_API_KEY` to the key Xin gave
   the technical colleague on 2026-12-05 (env var only — never in
   code, never in a chat message, never in the app). If Xin ever
   rotates that key, update the server env var too.
   Leave `GEMINI_MODEL` unset (the default `gemini-3.5-flash-lite`
   is correct).
3. Run `node server.js` as a long-running process (Render start command
   or systemd / pm2 / `nohup` on a VPS), and expose it over HTTPS
   (Render gives HTTPS; on a VPS use nginx / Caddy reverse proxy).
4. Open `https://<your-server>/health` and check `ok: true` and
   `model: "gemini-3.5-flash-lite"`.
5. Set the app's `BACKEND_URL` to `https://<your-server>` (see the
   v8 app and `notescope-uniapp-2026-12-07/utils/config.js` — the
   constant is empty until the backend is deployed). Do not put the
   key anywhere in the app.

### Domestic fallback — only if the backend must stay in China

Switch the vision call to 通义千问 via Alibaba Bailian (model
`qwen3-vl-235b-a22b-instruct`, ~¥0.003–0.005/scan). It is **untested
on banknotes — run the three sample notes first** (`red1928.jpg`,
`silver1935.jpg`, `two1976.jpg` in
`notescope-uniapp-2026-12-07/static/samples/`). Full swap steps:
`notescope-qwen-swap-2026-12-07.md` in this folder. If Qwen is used,
the privacy policy must say Alibaba Bailian (DashScope) instead of
Google Gemini. OpenRouter and the Vankit relay are ruled out
(unverified on banknotes; Vankit's 'Gemini 4' names look like relay
aliases, not official Google models) — do not use them.

Other hosts that also work unchanged (plain long-running Node
process): Railway (~$5/month usage-based), Fly.io, or any VPS
(`node server.js` behind nginx/Caddy with HTTPS). It does **not** run
as-is on Cloudflare Workers or as a Vercel serverless function without
an adapter.

## Privacy

- Photos are held in memory only for the duration of one request and
  are never written to disk, never logged, and never stored. Only the
  identification *result* is cached, keyed by a SHA-256 hash of the
  photo bytes — the photo itself is never cached.
- Photos **do** leave the user's device: they are sent to Google
  (Gemini) solely to identify the note. The app's privacy policy must
  say so before listing — the 2026-12-02 policy draft has been updated
  for this (photos uploaded to the app's server for identification,
  not stored after identification).
- API keys live only in environment variables. They are sent only to
  Google and are never logged.

## Tests

```bash
node --check server.js
node test-identify.js           # offline tests; live test skipped without a key
node test-identify.js --live    # runs the live test too (needs GEMINI_API_KEY)
```

The live test posts the bundled sample photo
(`note-2-redseal.jpg`, Series 1928 $2 Red Seal) to a real `/identify`
call and expects country US, denomination 2, red seal, confidence ≥ 0.5.

## What is still missing before App Store listing

1. **Deploy this backend** (on an overseas server — see the note at the top of this file) and put the
   Gemini key in as an env var.
2. **Set the app's `BACKEND_URL`** to the deployed URL, then verify a
   real photo identifies end-to-end on a phone.
3. **Privacy policy update** — done in the 2026-12-02 draft (photos now
   leave the device for identification, not stored afterwards).
4. **Native packaging** — Xin's own Apple Developer account (the friend
   helps as App Manager; the invite is still pending) still needs to
   produce the native build, TestFlight, and the subscriptions
   in App Store Connect (weekly $6.99 / 3-day trial, yearly $39.99 /
   7-day trial — see the v7 handover pack).
