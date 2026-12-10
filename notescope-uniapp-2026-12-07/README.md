# NoteScope — uni-app port (Vue 3)

**NoteScope: Banknote Identifier** — App Store subtitle **Snap, Identify & Collect**,
in-app subtitle **Banknote Identifier**. Ported from the v8 web preview
(`notescope-app-v8.html`, 2026-12-02) into a uni-app project so it can be
built into a real iOS app and submitted to the App Store. Redesigned
2026-12-07 in iOS-native style (native tab bar, American English copy,
collection sheet removed from Scan) — see §2.

> Scaffolding + verification only. No iOS binary was built here and nothing
> was submitted. See §6 for what the friend still has to do.

## 1. What is in this project

| File | What it is |
|---|---|
| `manifest.json` | App name NoteScope, appid placeholder `__UNI__XXXXXX`, iOS camera/photo-library permission text, In-App Purchase capability |
| `pages.json` | Launch page `pages/index/index`; native tab bar Scan / Collection / Settings (`pages/index/index`, `pages/collection/collection`, `pages/settings/settings`); `pages/subscribe/subscribe`, `pages/webview/webview` |
| `main.js`, `App.vue` | uni-app Vue 3 entry; system font stack |
| `pages/index/index.vue` | Scan tab: the whole identify flow on one screen (full-screen camera viewfinder, thumb-zone bottom action bar); verdict shown right after the spec note; no collection sheet (saving only shows a "Saved to Collection." toast) |
| `pages/collection/collection.vue` | Collection tab: saved notes list with thumbnails, serial numbers, dates, total reference value |
| `pages/settings/settings.vue` | Settings tab: subscription status, trial terms, Terms of Use / Privacy Policy / Restore Purchases, support |
| `pages/subscribe/subscribe.vue` | Paywall / Plans & Pricing (both tiers, trial terms, ToU + Privacy links, Restore Purchases) |
| `pages/webview/webview.vue` | Opens Terms / Privacy / Support links in-app |
| `utils/catalogue.js` | **155-entry price catalog, extracted verbatim from v8** (US 27, UK 23, Canada 25, Australia 20, NZ 22, Eurozone 38) + matching/pricing helpers |
| `utils/config.js` | `BACKEND_URL` (empty placeholder), IAP product ids, policy URLs (placeholders) |
| `utils/identify.js` | AI flow: POST photo to `BACKEND_URL/identify`, normalize Gemini fields, fall back to manual check; sends the stored Apple receipt for trial/paid plans |
| `utils/iap.js` | Apple IAP channel: `getProvider` → `requestProduct` (the native `requestOrder` that teaches StoreKit the product id) → `requestPayment` → `finishTransaction`, plus restore and receipt storage |
| `utils/plan.js` | Free 3 total / trial 10-per-day / paid unlimited; trial start via Apple IAP; restore |
| `utils/review.js` | Review prompt: once per day max, only after a successful identification; opens the App Store write-review page (needs `APP_STORE_ID` in `config.js`) |
| `utils/collection.js` | On-device collection (uni storage + `uni.saveFile` for photos) |
| `utils/format.js` | Locale-aware price/date formatting (`Intl`) — display only, amounts never change |
| `utils/haptics.js` | Light/medium `uni.vibrateShort` on key taps |
| `static/samples/*.jpg` | The 3 sample bills from v8 (Series 1935 $1 star, 1928 $2 red seal, 1976 $2) |

Behaviour ported faithfully from v8: camera via `uni.chooseImage`
(camera/album) + library upload, photo downscale to 1400px, content
fingerprint (same photo = same result), US feature-check matching
(denomination, seal, series year, star, condition), top-3 candidates when
ambiguous, manual entry fallback, reference range + midpoint + dealer-buy
range (60–75% of midpoint), local collection with total reference value,
scan limits, subscription page, and the AI flow — **prices always come
from the local catalog, never from the model**. When the backend is
unreachable or confidence is low, the manual feature check opens with
already-recognised fields pre-filled.

## 2. Polish included in this port (no functionality/price/terms changed)

**2026-12-07 iOS-native redesign (approved by Xin):** native tab bar
(Scan / Collection / Settings, amber accent `#E8A100` from the locked
A-version icon), large titles, card-style result and subscription pages,
full-screen native camera viewfinder with corner brackets, all visible
copy in American English ("catalog", not "catalogue"), the "My
Collection" popup removed from the Scan page (Collection lives only in
its own tab), the verdict moved up directly after the spec note, and a
fixed bottom action bar on the Scan page. Prices, scan limits, trial
terms and the catalog are unchanged.

- **Native feel:** `uni.vibrateShort` (light) on key taps, medium on
  save/trial-start; native `slide-in-right` page transitions; pull-down
  left at the standard behaviour (no custom pull-down); system font stack.
- **One visual scale:** all border radii and small spacings use tokens
  (`--r-sm/md/lg/xl/pill` = 16/24/32/40/1960rpx; `--sp-0..4` =
  8/16/24/32/40rpx). Larger structural spacings are intentionally raw.
- **Locale-aware formatting:** prices use `Intl.NumberFormat` with the
  note's own currency (USD, GBP, CAD, AUD, NZD, EUR, plus legacy
  NLG/BEF/ATS/IEP/FIM) and the user's locale (`uni.getLocale()`); saved
  dates render MM/DD/YYYY (en-US), DD/MM/YYYY (en-GB/AU/NZ), or the
  locale's own numeric order (eurozone). All UI copy stays American English.
- **First-run onboarding:** 3 swipeable cards (Snap a note / Get its value /
  Save to collection) with Skip; shown once (flag in storage).
- **Collection empty state:** "No saved notes yet" + guidance + an
  "Identify a Note" button.
- **Identifying skeleton:** pulsing image + text skeleton rows under the
  spinner instead of bare text.

## 3. Build it (friend)

**Recommended — HBuilderX:**
1. Open this folder in HBuilderX (3.8+). Replace `__UNI__XXXXXX` in
   `manifest.json` with the real uni-app appid (create one at
   dev.dcloud.net.cn if needed).
2. Add the app icon in manifest → App icons: use the finished A-version
   file in this package, `notescope-icon/notescope-icon-a-appstore-1024.png`
   (1024×1024, amber-yellow, giant $ in the lens).
3. Run on a real iPhone (Run → Run to phone). Fix any first-build issues
   (canvas sizing, picker behaviour) on device — the project was verified
   statically here, not compiled in this environment.
4. Cloud-package the iOS app (or local Xcode packaging), upload to
   App Store Connect, TestFlight first.

**CLI alternative:** `npm install`, then `npm run dev:app-ios` /
`npm run build:app-ios` (deps pinned to the verified vue3 tag
`3.0.0-alpha-5030820261124002`).

## 4. Configure before submitting

1. **Deploy the backend** (`notescope-backend-2026-12-02/` — Vankit relay test first, overseas server as fallback, per its README; the colleague's own server
   cannot reach Google) with Xin's Gemini key (given to the colleague on 2026-12-05) as `GEMINI_API_KEY`, then set
   `BACKEND_URL` in `utils/config.js` to the deployed URL. Re-test AI
   identification on a real phone with a real note.
2. **Create the IAP products in App Store Connect:** `NoteScope.week.pro`
   ($6.99/week, 3-day trial) and `NoteScope.year.pro` ($39.99/year,
   7-day trial). Sandbox-test purchase, trial conversion, and Restore.
3. **Host the privacy policy** (v8 draft in the store package) at a public
   URL and replace the `POLICY_URLS` placeholders in `utils/config.js`
   (privacy / terms / support). The policy's developer name (XinTong)
   and contact email are already filled in; only the effective date
   and the server/backend URL are still blank (both need the deployed
   backend).
4. **Fill App Store Connect metadata** from the listing pack
   (`notescope-app-store-listing-pack-2026-12-02.md`): name, subtitle,
   keywords, description, age rating 4+, support URL, and the same
   Terms of Use / Privacy Policy links.
5. **Retake screenshots on a real device** (1284×2778 and 1242×2208 sets;
   over half must show the real app in use). The 6 design drafts in
   `notescope-screenshots/` show the approved new UI but are renders,
   not real-device captures — use them as the model for retakes only.

## 5. Apple review audit — honest verdict (checked 2026-12-03, re-checked 2026-12-07 after the redesign)

**Complies in this code:**
- Paywall shows full prices for both tiers ($6.99/week with 3-day trial,
  $39.99/year with 7-day trial), auto-renew terms, and cancel at least
  24 hours before the trial ends (`pages/subscribe/subscribe.vue`).
- Tappable Terms of Use and Privacy Policy links on the paywall and in
  the index footer (open in-app webview; URLs are placeholders until §4.3).
- Restore Purchases path on the paywall (`utils/plan.js`
  `restorePurchases()` → `utils/iap.js` `restoreCompletedTransactions`, which
  asks Apple for the account's paid-but-unclosed transactions and never
  re-charges). **Must be sandbox-tested** (see §4.2).
- Both purchase and restore close their orders explicitly
  (`manualFinishTransaction: true` + `finishTransaction`), so an order
  interrupted by a crash or an offline receipt check is still recoverable
  instead of lost.
- No competitor brand names anywhere in the app's store-facing copy.
- Prices are labeled as reference ranges, not a formal appraisal or
  authentication (result copy, footer disclaimer, privacy policy §5).
- Privacy policy v8 covers all six regions and states photos are
  uploaded to the identification server for Gemini identification and
  not stored afterwards; prices come from the catalog, never the model.
- Camera / photo-library usage descriptions are in `manifest.json`.

**Still blocks submission (not a pass):**
1. Backend not deployed and `BACKEND_URL` is empty — AI identification
   cannot run yet; the app falls back to the manual check.
2. Privacy policy is still a draft with blanks (see §4.3) and is not
   hosted at a public URL yet.
3. Screenshots are design renders of the approved new UI, not real-device shots.
4. No native build / TestFlight yet; appid is a placeholder; IAP
   products don't exist in App Store Connect yet. The 1024×1024 app
   icon file is in the package (`notescope-icon/`, A version) but has
   not been placed into the HBuilderX manifest yet.
5. This project was verified statically (syntax, catalog, copy) — it
   has not been compiled in HBuilderX or run on a real iPhone.

**Polish vs compliance:** no conflicts. Haptics and the skeleton are
cosmetic; locale formatting changes only how amounts display (amounts
and the reference-range labelling are unchanged); onboarding is
informational and never asks for payment or hides the paywall.

## 6. What was verified (2026-12-03, scripted; re-verified 2026-12-07 after the redesign)

- All JSON files parse; `node --check` passes on all 9 JS files and all
  5 Vue `<script>` blocks (index, collection, settings, subscribe,
  webview); no DOM/`localStorage` APIs in App code.
- Catalog: exactly 155 entries, all unique ids; per-country counts
  match v8 (US 27, GB 23, CA 25, AU 20, NZ 22, DE 4, FR 4, IT 4, ES 6,
  NL 2, BE 2, AT 2, IE 2, FI 2, EU 10); spot: 1928-B $2 AU
  [95,130,175]; 1935-E $1 star circ [25,38,55]; 1976 $2 circ [2,4,8];
  `findMatches` returns 3 candidates for the 1928 $2 red seal
  (usn2-1928, usn2-1928b, usn2-1928cg); `dealerRange(130) = [78,98]`.
- No Chinese text in any UI/code file; no competitor brand names in
  store-facing copy; visible copy is American English ("catalog").
- Redesign checks (2026-12-07): native tab bar Scan / Collection /
  Settings with amber accent in `pages.json`; no collection sheet on
  the Scan page (saving only shows a toast); verdict rendered directly
  after the spec note; fixed bottom action bar present on Scan.
- `Intl` formatting verified in Node for all 11 catalog currencies
  (incl. legacy NLG/BEF/ATS/IEP/FIM) and for en-US/en-GB/de-DE dates.
- Sample images are valid JPEGs (326 KB / 105 KB / 289 KB).

## 7. Revenue features (added 2026-12-03 — no prices, terms or limits changed)

All three live on the result screen in `pages/index/index.vue`, wired
through a `watch` on `result` so every render path (AI, manual, intl,
face-value, expert, no-price) gets them exactly once per
identification. Candidates, no-match and manual-fallback screens never
set `result`, so they never trigger any of the three. The paywall
still appears only when the free count is exhausted, as before.

1. **Trial timing** (`updateTrialNotice`, `trialNotice`).
   - After the 2nd free identification completes, an inline notice
     "1 free identification left" appears on the result screen with a
     "Start Free Trial" button (opens the subscribe page).
   - On the 3rd (last free) identification's result screen, a
     "Start 3-Day Free Trial" button sits directly beneath the
     dealer-buy range (the last row of the spec table), with the line
     "10 identifications a day during the trial · unlimited once
     subscribed · cancel anytime".
   - The result itself is never blocked or hidden. Re-checking the
     same photo never consumes again, so the notice state simply
     reflects the current free count — no extra identification is
     ever consumed by re-showing a result. Trial/paid users never see either notice.
2. **Review prompt** (`utils/review.js`, `showReviewPrompt`).
   - After a successful identification only, a small dismissible card
     "Enjoying NoteScope? Tap to rate us…" with "Rate NoteScope" /
     "Not Now". Shown at most once per day (last-prompt date in
     storage key `notescope-review-last`); showing or dismissing both
     count as shown for that day. Never shown on a failed
     identification (no result = no prompt).
   - Tapping "Rate NoteScope" opens the App Store write-review page
     via `plus.runtime.openURL("itms-apps://itunes.apple.com/app/id…?action=write-review")`
     on a real iOS build.
   - **TODO (friend):** set `APP_STORE_ID` in `utils/config.js` to
     the real numeric App Store id (available once the app exists in
     App Store Connect). Until then the button shows a toast instead
     of opening the store.
3. **Share My Find** (`shareFind`, `buildShareText`).
   - A "Share My Find" button on the result screen shares the note's
     name, reference price range and dealer-buy range as text (taken
     from the rendered spec rows, so the shared text always matches
     the screen), plus the line "Prices are reference ranges, not a
     formal appraisal." Text only, no image, no competitor brand
     names. Opens the native iOS share sheet (`plus.share.sendWithSystem`
     under APP-PLUS), so the user picks Facebook, Instagram, X, Reddit
     or Discord from the apps installed on their phone — no per-channel
     SDK needed.
     If sharing is unavailable it copies the text to the clipboard and
     shows a toast ("Copied — paste it anywhere to share your find").

**How to test each (on a real iPhone, fresh install):**
- Trial timing: identify 2 different notes — the 2nd result shows
  "1 free identification left"; identify a 3rd different note — the
  result shows "Start 3-Day Free Trial" under the dealer-buy range.
  Re-scan the same photo — no notice re-appears.
- Review prompt: complete any successful identification — the card
  appears once; dismiss it, identify another note the same day — it
  does not re-appear. (Clear app data to reset the once-per-day flag.)
- Share: tap "Share My Find" on a result — the iOS share sheet opens,
  pick Facebook, Instagram, X, Reddit or Discord; if sharing is
  unavailable the text is copied and a toast confirms it; paste it
  anywhere and check the name, reference range and dealer-buy range
  match the screen.
