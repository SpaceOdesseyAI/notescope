# NoteScope — App Store Metadata (English Version)

Paste-ready store metadata for App Store Connect. All English copy below is final and can be pasted directly. Chinese explanations live in `notescope-app-store-listing-pack-2026-12-02.md`; this file is the English working copy for the friend doing the listing.

> Important: this copy assumes the AI vision backend is deployed and live (`BACKEND_URL` set, real-note test passed). If the backend is not live at submission time, use the fallback description in section 8 instead — do not submit the AI description with a dead backend.

## 1. App name, subtitle, promotional text, keywords

| Field | Paste this | Characters / limit |
|---|---|---|
| App Name | `NoteScope: Banknote Identifier` | 30 / 30 |
| Subtitle | `Snap, Identify & Collect` | 24 / 30 |
| Promotional Text | `Snap a banknote, get its value in seconds — US, UK, Canada, Australia, NZ & Eurozone. Same note, same price, every time. 3 days free, then $6.99/week.` | 150 / 170 |
| Keywords (en-US) | `paper money value,old currency price,star note checker,bill scanner,serial number,coin worth,antique` | 100 / 100 |

Keyword rules Apple enforces (follow them or the words are wasted):
- Keywords are indexed as a bag of words. A word that appears twice is indexed once — never repeat a word across name + subtitle + keyword field.
- Never put a competitor brand in the name, subtitle or keywords (`notesnap`, `coinsnap`, `banksnap`, `notevalue`). Guideline 2.3.7: Apple removes the keyword or rejects the app.
- No space after commas in the keyword field (a space costs a character).
- Name, subtitle and keywords can only be changed with a new app version. Promotional text and description can be changed anytime without a new version.

Why this subtitle: the old subtitle was `Banknote Identifier`, identical to the name, so Apple ignored both words. `Snap, Identify & Collect` adds three new indexable words. The in-app subtitle stays `Banknote Identifier` — do not change the app.

## 2. Regional keyword fields

Fill one keyword field per English locale in App Store Connect. Do not reuse the en-US set everywhere — collectors in each region search different words.

| Locale | Paste this | Characters / limit |
|---|---|---|
| en-GB (UK) | `old pound note value,paper money price,star serial,rare worth,queen elizabeth,british currency,fiver` | 100 / 100 |
| en-CA (Canada) | `old canadian bill,dollar value,paper money price,devils face,star note,rare serial,french,asterisk` | 98 / 100 |
| en-AU (Australia) | `old australian pound,paper money value,polymer star note,price guide,rare serial,shilling,worth,cash` | 100 / 100 |

None of these repeat words already in the name or subtitle (`banknote`, `identifier`, `snap`, `identify`, `collect`).

## 3. Description (paste as-is, ~2,600 characters / 4,000 max)

> Found an old banknote at a flea market or estate sale and wondering if it's worth buying?
>
> Snap a photo with NoteScope and get a clear answer in seconds: what it is, when it was issued, and what it's worth — a reference price range, not a made-up single number.
>
> **Why collectors choose NoteScope:**
>
> • **Same note, same price — every time.** Prices come from our own verified price library, not from the AI guessing a new number on every scan. Scan the same note twice, ten times, you get the same range.
> • **A dealer buy range, not just an average.** We show you what a dealer would actually pay for it (typically 60–75% of the midpoint), so you can decide before you spend. If the asking price is above the dealer range, you'll know.
> • **Clear trial terms, no surprises.** 3 days free, then $6.99/week, or $39.99/year with a 7-day free trial. Cancel anytime in iPhone Settings — at least 24 hours before your trial ends and you won't be charged.
> • **If we're not sure, we don't guess.** Low-confidence results show you the top candidates and let you confirm — instead of confidently naming the wrong variety.
> • **Six regions, one app.** Banknotes from the US, UK, Canada, Australia, New Zealand and the Eurozone — 155 verified entries, each with a real price range.
> • **Star notes and fancy serial numbers flagged**, so you don't miss the rare ones.
> • **Collection tracking:** what you found, its serial number, and your collection's total reference value.
>
> Built for the flea market, the antique fair, and the estate sale — for anyone who has ever held an old bill and asked, "Is this worth anything?"
>
> Prices are reference ranges, not a formal appraisal or authentication. Actual market value depends on condition, rarity, and the buyer. Always confirm with a qualified dealer before buying or selling.
>
> Two plans: $6.99/week with a 3-day free trial, or $39.99/year with a 7-day free trial (Best Value — save 89% vs weekly). Both auto-renewing. Cancel at least 24 hours before your trial ends to avoid being charged. Free users get 3 identifications; trial users get 10 per day; paid subscribers are unlimited. Manage or cancel anytime in iPhone Settings > your name > Subscriptions. Refunds are handled by Apple.

Writing rules (do not break them): the first sentence must be the flea-market scenario; the first three lines must carry the core selling points (photo to price, same note same price, dealer buy range). Never write "covers 30,000+ types / 100+ countries" (we have 155 entries, 6 regions) and never write "AI authentication / appraisal" (we give reference prices, not authentication). Keep the price disclaimer sentence. Never name a competitor in store copy.

## 4. What's New (first release, paste as-is)

> First release: snap a photo to identify collectible banknotes from the US, UK, Canada, Australia, New Zealand and the Eurozone and get a clear reference price range — plus a dealer buy range, so you can decide before you spend. Same note, same price, every time.

## 5. Screenshots — brief for retaking on a real device

Take real screenshots from the app on a real iPhone. Do not submit the design renders in `notescope-screenshots/` — they are AI design drafts in the confirmed Stitch style (iOS-native, large titles, white cards on #F5F5F7, amber accent #F59E0B), not real-device captures. Model the retakes on them: same screens, same headlines, same prices. Required sizes: 6.5" 1284×2778 (mandatory) and 5.5" 1242×2208. Order follows the user's decision flow, one big headline per shot:

1. **Snap it. Know it.** — `AI identifies your note in seconds.` Dark full-screen camera viewfinder (#121214) with amber corner brackets, a 1928 US $2 note in frame, big circular shutter button, hint "Snap a banknote to identify it".
2. **A clear answer, not a guess.** — `Prices from our verified library — never a new guess each time.` Result card for the 1928 $2 red-seal note: reference price $95–$175, midpoint $130, dealer buy range $78–$98, green "Same note, same price" pill.
3. **Know before you buy.** — `See what a dealer would pay — not just an average price.` Price area with the dealer buy range highlighted (example $78–$98).
4. **Same note. Same price.** — `Repeat scans never change the range — prices come from our verified library, not a new guess each time.` Same note scanned twice, identical range shown stacked vertically (SCAN 1 above SCAN 2) for readability at phone width.
5. **Your collection, organized.** — `Serial numbers, dates, total reference value.` Collection list with thumbnails, serial numbers, dates and the total at the top.
6. **Six regions. One app.** — `US, UK, Canada, Australia, NZ & Eurozone — 155 verified entries.` A list of the six regions, each row with its flag and a representative note, amber banner reading "155 verified entries".

Shots 3, 4 and 6 are the "worth the premium" story: they answer the competitor's top complaints (same note, different price; average price only, no dealer range) plus wider coverage. No competitor names in screenshots, no "AI authentication" wording, no fake data that does not match the real UI.

## 6. App icon brief

1024×1024 px, PNG, no rounded corners, no transparency. Locked A version (decided 2026-12-05): amber-yellow background, a magnifier in the center, a giant $ inside the lens — readable at a glance as a "look at money, know its value" tool. No text. Do not copy the competitor's icon composition. Use the finished file in this package: `notescope-icon/notescope-icon-a-appstore-1024.png`.

## 7. Subscriptions — create in App Store Connect (must match the copy exactly)

| Field | Value |
|---|---|
| Subscription group name | `NoteScope Premium` |
| Weekly product display name | `Unlimited Banknote Values — Weekly` (IAP display names are also indexed for search; `banknote` + `values` + `unlimited` are extra searchable words; renaming a display name needs no new version) |
| Weekly price / trial | $6.99/week, 3-day free trial (Introductory Offer → Free Trial → 3 Days) |
| Yearly product display name | `Unlimited Banknote Values — Yearly` |
| Yearly price / trial | $39.99/year (Best Value: $363.48/year if paid weekly, save $323.49, ~89% off), 7-day free trial (Introductory Offer → Free Trial → 7 Days) |
| Auto-renew | Yes. Copy already states "cancel at least 24 hours before your trial ends and you won't be charged; refunds are handled by Apple." |
| Free allowance | 3 identifications total (enforced by the backend), then a subscription is required |
| Trial allowance | 10 identifications per day during trial (enforced by the backend); unlimited once paid |

Prices and trial lengths in review must match the in-app copy and the section 3 description exactly, or Apple will reject the submission.

## 8. Fallback description — only if the AI backend is NOT live at submission

If the vision backend is not deployed when submitting, replace the first two paragraphs of section 3 with this text and keep everything else unchanged. Do not submit the AI description with a dead backend — that is misleading advertising and will be flagged in review and by users.

> Found an old banknote at a flea market or estate sale and wondering if it's worth buying?
>
> Snap a photo with NoteScope, check the visible details — denomination, seal color, series year, and star note — and get a clear reference price range in seconds, not a made-up single number.
>
> Same note, same price. Every time you scan it, you get the same range.

## 9. App Review Notes (paste into App Store Connect)

> NoteScope identifies collectible banknotes from a photo. The user takes a photo (or picks one from the library); our server identifies the note with a vision model (Google Gemini) and matches it against our own 155-entry catalog covering the US, UK, Canada, Australia, New Zealand and the Eurozone, then shows a reference price range and a dealer buy range. Prices are reference ranges only and are labeled as such in the app; the app does not claim to authenticate or appraise banknotes.
>
> No demo account is needed — the app works without sign-in. The first 3 identifications are free; trial users get 10 identifications per day; paid subscribers are unlimited. Two plans: $6.99/week with a 3-day free trial, or $39.99/year with a 7-day free trial. Trial terms are shown in the app before purchase, and cancellation is via iPhone Settings > Subscriptions.
>
> Test tip: use the in-app sample bills to see a full identify → price flow without a physical note.

If the backend is not live, use the manual-fallback review-notes copy in the Chinese listing pack (§11) instead.

## 10. Developer checklist (fill in before submitting)

- [ ] Developer name (Xin's real name, matching the Apple Developer account)
- [ ] Contact email (public support email)
- [ ] Support URL (publicly reachable; a simple support page under the same domain as the privacy policy works)
- [ ] Privacy policy URL (publicly reachable; already updated for photo-upload identification)
- [ ] Bundle ID (generated when the app is created — note it down for Xin)
- [ ] SKU (e.g. `notescope-ios-001`)
- [ ] Banking / tax information filled in (required for subscription revenue to be paid out)
- [ ] Both subscriptions created: weekly $6.99 / 3-day trial; yearly $39.99 / 7-day trial, matching the copy
- [ ] Age rating questionnaire answered (expected 4+)
- [ ] Screenshots uploaded, 6.5" + 5.5" sets (per section 5)
- [ ] Icon 1024×1024 uploaded (per section 6)
- [ ] App name verified as available in App Store Connect (NoteScope; trademark not checked)

## 11. First-14-days ASO plan (after launch)

Lock the rule first: name, subtitle and keywords can only change with a new version, so v1.0 must ship with section 1–2 exactly as written. For the first 14 days, only change promotional text, description and screenshots.

- **Day 0 (launch day, 5 minutes):** fill en-US from section 1; fill en-GB, en-CA and en-AU keyword fields from section 2 on their language pages. Main category Reference, secondary Utilities, age 4+.
- **Days 0–3 (automatic indexing):** the words in the name, subtitle and keyword fields enter the index after review passes. Tier 1 (in the name): `banknote identifier` — hottest, most competitive, aim for a ranking first, not top 3. Tier 2 (keyword field): `paper money value`, `old currency price`, `star note checker`, `money scanner` — medium heat, low competition, the first words that can reach top 10. Tier 3 (long-tail combos): `star note` + `checker`, `fancy serial` — small volume, very precise intent, high conversion.
- **Days 3–10 (push):** push a small, spread-out volume of downloads aimed at the tier-2 words (do not spike in one day). Watch impressions and rankings in App Store Connect (App Analytics). Stabilise 2–3 tier-2 words in the top 10 first, then carry the tier-1 word. Do not push all words at once — a spread budget ranks nothing.
- **Days 10–14 (read the data, adjust):** impressions but no taps → change the first two screenshots. Taps but no downloads → change the first three lines of the description and the promotional text. Rankings that fall fast → ask satisfied users for an in-app 5-star rating (never buy fake reviews). Changing the keyword field needs a new version, so do not change the v1.0 words lightly; win with volume and ratings first.
- **Success bar:** within 14 days, at least 2 tier-2 words in the top 10 and `banknote identifier` ranked. First-month goal: trial conversions bringing the first subscription revenue.

## 12. ASO strength checklist (check before submitting)

- [ ] **Name carries the category's #1 word:** `NoteScope: Banknote Identifier`, 30/30 characters, fully contains `banknote identifier`.
- [ ] **Subtitle has zero repeats:** `Snap, Identify & Collect` (24/30); none of the three words appears in the name.
- [ ] **Keyword fields have zero repeated words:** all four sets (en-US/en-GB/en-CA/en-AU) verified by script — each word appears once across name + subtitle + that set; no space after commas; no competitor brand words.
- [ ] **Keyword fields are full:** en-US 100/100, en-GB 100/100, en-CA 98/100, en-AU 100/100. Empty characters are wasted ranking slots.
- [ ] **Regional keyword fields filled:** four locales, each with local words (UK `fiver`/`queen elizabeth`, Canada `devils face`/`asterisk`, Australia `polymer`/`shilling`), not one set reused everywhere.
- [ ] **Promotional text carries conversion words:** 150/170 characters, regions listed, core promise (Same note, same price), trial (3 days free). Promotional text does not affect ranking; it converts views into downloads.
- [ ] **IAP display names carry searchable words:** `Unlimited Banknote Values — Weekly / Yearly`.
- [ ] **No competitor brand words:** no `notesnap`, `coinsnap`, `banksnap`, `notevalue` in name, subtitle, any keyword field or IAP display name (Guideline 2.3.7).
- [ ] **Description's first three lines sell:** first sentence is the flea-market scenario; the first three lines carry photo-to-price, same note same price, dealer buy range. No "30,000+ types / 100+ countries" (we have 155 entries, 6 regions). No "AI authentication / appraisal".
- [ ] **Differentiators are in the description:** "Why collectors choose NoteScope" lists the four fixes for the competitor's review complaints (consistent results, dealer buy range, clear trial terms, top candidates instead of guessing) plus six-region coverage, each verifiable, with no competitor brand named.
- [ ] **Subscriptions match the copy:** both prices, both trial lengths and the limits (free 3, trial 10/day, paid unlimited) match the in-app copy and the section 3 description exactly.
- [ ] **Screenshots follow the decision flow:** snap → result spec sheet → dealer buy range → same result every time → collection → six-region coverage; one big headline per shot, readable as a thumbnail. Shots 3, 4 and 6 are the "worth the premium" case.

---
Source: competitor and review research 2026-11-27/28, NoteSnap listing and pricing check 2026-12-02, v8 app (NoteScope name, iOS-native tab-bar UI, 155-entry six-region catalog, two subscription tiers + scan limits), `notescope-backend-2026-12-02/` (Gemini 3.5 Flash Lite vision backend, code complete, not yet deployed). Listing account changed 2026-12-03 to Xin's own personal Apple Developer account; the friend helps as a team member. The name still needs one availability check in App Store Connect; no trademark check was done.
