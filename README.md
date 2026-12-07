# NoteScope — Banknote Identifier

One-tap AI vision identification of collectible banknotes, with a reference
price range and a dealer buy range. iOS (uni-app) + a zero-dependency Node.js
backend. Prices come from the app's own 155-entry catalogue, never from the
model.

> **Private repo only.** This code must stay in a private GitHub repo
> (owner + friend only). Never make it public, never put a real API key
> in the code — keys live only in server environment variables.

## Contents

| Path | What it is |
|---|---|
| `notescope-uniapp-2026-12-07/` | The app (uni-app / Vue 3, iOS-native style, US English) |
| `notescope-backend-2026-12-02/` | The vision backend (`server.js`, Node ≥ 18, no dependencies) |
| `notescope-app-v8.html` | Web preview of the app (same design; for backend smoke tests) |
| `notescope-app-store-metadata-EN.md` / `.docx` | Paste-ready App Store metadata (English) |
| `notescope-app-store-listing-pack-2026-12-02.md` | Listing pack with Chinese explanations |
| `notescope-prd-2026-12-05.md` | Product requirements document |
| `notescope-test-cases-2026-12-05.md` | Test cases (~70, backend / AI / app / subscriptions / store) |
| `notescope-launch-task-list-2026-12-05.md` | Sequenced launch task list (who does what) |
| `banknote-app-privacy-policy-2026-12-02.md` | Privacy policy draft (2 blanks left: effective date, server URL) |
| `notescope-screenshots/` | 6 promo screenshot drafts (new iOS style; retake on a real device) |
| `notescope-icon/` | A版 icon, all platform sizes (1024×1024 for the build) |
| `notescope-backend-2026-12-02/notescope-qwen-swap-2026-12-07.md` | Qwen fallback switch guide (only if the backend must stay in China) |
| `notescope-backend-2026-12-02/notescope-onekit-test-2026-12-07.md` | OneKit relay test checklist (testing first; do not buy a server yet) |

## Backend — run it

```bash
cd notescope-backend-2026-12-02
cp .env.example .env        # fill GEMINI_API_KEY in .env (local only)
node server.js              # GET /health should return 200
node test-identify.js       # 7 offline tests, no key needed
```

Deploy: overseas server (Render free tier or a cheap overseas VPS) so it can
reach Google's API. The colleague's domestic server is region-blocked and
cannot reach Gemini. Do NOT deploy the old `vision-backend/` draft.

## App — build it

Open `notescope-uniapp-2026-12-07/` in HBuilderX, fill the manifest appid +
Bundle ID, add the A版 1024 icon, set `utils/config.js` `BACKEND_URL` to the
deployed backend, build the iOS package and upload to TestFlight.

## Current state (2026-12-07, v8)

- Developer account approved (expiry 2027-12-04); Small Business Program
  submitted 2026-12-05, decision pending by email to the 163 mailbox.
- Backend NOT deployed yet; `BACKEND_URL` empty; subscriptions NOT created;
  screenshots are drafts, not real-device captures; privacy policy has
  2 blanks left.
- Working vision model: `gemini-3.5-flash-lite` (verified 2026-12-02 on real
  samples; `gemini-2.5-flash` returns 404 for new keys).
