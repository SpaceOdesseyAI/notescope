/**
 * NoteScope price catalogue — 155 entries (US 27, UK 23, Canada 25,
 * Australia 20, New Zealand 22, Eurozone 38).
 *
 * EXTRACTED VERBATIM from notescope-app-v8.html (2026-12-02) — prices were
 * never re-typed or invented. US entries keep v8's original fields
 * (g = {c,l,a} each [low, midpoint, high] in USD). International entries
 * were merged exactly as v8 does: gLocal = {c,l,a} each [low, high] in
 * LOCAL currency (null = not priced in source — never invented), with
 * fx = USD conversion rate. Prices ALWAYS come from this catalogue,
 * never from the AI model.
 *
 * One fix vs v8: a mojibake sequence in the Austria 100 Schilling entry
 * ("(\uFFFD\uFFFD\uFFFD7.27)") was restored to "(€7.27)".
 */
export const COUNTRY_META = {
  "US": {
    "label": "United States",
    "cur": "USD",
    "sym": "$",
    "fx": 1
  },
  "GB": {
    "label": "United Kingdom",
    "cur": "GBP",
    "sym": "£",
    "fx": 1.3016
  },
  "CA": {
    "label": "Canada",
    "cur": "CAD",
    "sym": "CA$",
    "fx": 0.701
  },
  "AU": {
    "label": "Australia",
    "cur": "AUD",
    "sym": "AU$",
    "fx": 0.6633
  },
  "NZ": {
    "label": "New Zealand",
    "cur": "NZD",
    "sym": "NZ$",
    "fx": 0.5433
  },
  "DE": {
    "label": "Germany — Deutsche Mark (Eurozone)",
    "cur": "EUR",
    "sym": "€",
    "fx": 1.086
  },
  "FR": {
    "label": "France — Franc (Eurozone)",
    "cur": "EUR",
    "sym": "€",
    "fx": 1.086
  },
  "IT": {
    "label": "Italy — Lira (Eurozone)",
    "cur": "EUR",
    "sym": "€",
    "fx": 1.086
  },
  "ES": {
    "label": "Spain — Peseta (Eurozone)",
    "cur": "EUR",
    "sym": "€",
    "fx": 1.086
  },
  "NL": {
    "label": "Netherlands — Guilder (Eurozone)",
    "cur": "NLG",
    "sym": "NLG ",
    "fx": 0.4936
  },
  "BE": {
    "label": "Belgium — Franc (Eurozone)",
    "cur": "BEF",
    "sym": "BEF ",
    "fx": 0.02696
  },
  "AT": {
    "label": "Austria — Schilling (Eurozone)",
    "cur": "ATS",
    "sym": "ATS ",
    "fx": 0.07904
  },
  "IE": {
    "label": "Ireland — Punt (Eurozone)",
    "cur": "IEP",
    "sym": "IEP £",
    "fx": 1.3811
  },
  "FI": {
    "label": "Finland — Markka (Eurozone)",
    "cur": "FIM",
    "sym": "FIM ",
    "fx": 0.18295
  },
  "EU": {
    "label": "Eurozone — Euro banknotes",
    "cur": "EUR",
    "sym": "€",
    "fx": 1.086
  }
};

export const NO_PRICE_COUNTRIES = {
  "GR": {
    "label": "Greece — Drachma",
    "note": "Greek drachma"
  },
  "PT": {
    "label": "Portugal — Escudo",
    "note": "Portuguese escudo"
  }
};

export const CATALOG_YEARS = ["1928", "1934", "1935", "1953", "1957", "1963", "1976", "1995", "2003"];

export const CATALOG = [
  {
    "id": "sc1-1935",
    "name": "Series 1935 $1 Silver Certificate (No Letter / A / B)",
    "en": "Series 1935 / 1935-A / 1935-B $1 Silver Certificate",
    "yl": "Series 1935 (no letter, A, or B)",
    "yr": 1935,
    "denom": 1,
    "type": "Silver Certificate",
    "seal": "blue",
    "sig": "Julian / Morgenthau",
    "star": false,
    "g": {
      "c": [
        6,
        9,
        14
      ],
      "l": [
        8,
        13,
        20
      ],
      "a": [
        12,
        20,
        32
      ]
    },
    "advT": "nego",
    "advTitle": "Worth negotiating — don’t pay star-note money. ",
    "adv": "Early-letter Series 1935 notes are plentiful, so condition drives the price. Under $10 is a comfortable buy. If a seller prices it like a Series 1935-E or a star note, check the series letter and look for a ★ in the serial number first.",
    "basis": "Reference band: early-letter Series 1935 $1 Silver Certificates, by condition.",
    "country": "US",
    "countryLabel": "United States",
    "denomLabel": "$1",
    "feat": "Julian / Morgenthau",
    "cur": "USD",
    "sym": "$",
    "fx": 1
  },
  {
    "id": "sc1-1935cd",
    "name": "Series 1935 $1 Silver Certificate (C / D)",
    "en": "Series 1935-C / 1935-D $1 Silver Certificate",
    "yl": "Series 1935 (C or D)",
    "yr": 1935,
    "denom": 1,
    "type": "Silver Certificate",
    "seal": "blue",
    "sig": "Julian / Snyder (C) or Clark / Snyder (D)",
    "star": false,
    "g": {
      "c": [
        7,
        10,
        15
      ],
      "l": [
        9,
        14,
        22
      ],
      "a": [
        14,
        22,
        36
      ]
    },
    "advT": "nego",
    "advTitle": "Negotiable — condition is everything. ",
    "adv": "C and D printings were still large, so a single circulated note carries only a modest premium. Uncirculated packs and consecutive serials are where the real premium is. Around $10 for a single circulated example is fair.",
    "basis": "Reference band: Series 1935-C/D $1 Silver Certificates, by condition.",
    "country": "US",
    "countryLabel": "United States",
    "denomLabel": "$1",
    "feat": "Julian / Snyder (C) or Clark / Snyder (D)",
    "cur": "USD",
    "sym": "$",
    "fx": 1
  },
  {
    "id": "sc1-1935e",
    "name": "Series 1935 $1 Silver Certificate (E)",
    "en": "Series 1935-E $1 Silver Certificate",
    "yl": "Series 1935 (E)",
    "yr": 1935,
    "denom": 1,
    "type": "Silver Certificate",
    "seal": "blue",
    "sig": "Priest / Humphrey",
    "star": false,
    "g": {
      "c": [
        8,
        12,
        18
      ],
      "l": [
        11,
        17,
        26
      ],
      "a": [
        16,
        26,
        40
      ]
    },
    "advT": "nego",
    "advTitle": "Worth keeping — just don’t overpay. ",
    "adv": "The E printing is the most common Series 1935 variety, so a regular note isn’t pricey. The valuable version is its star-note replacement — confirm there’s no ★ in the serial, then negotiate at regular-variety pricing.",
    "basis": "Reference band: regular Series 1935-E $1 Silver Certificates, by condition.",
    "country": "US",
    "countryLabel": "United States",
    "denomLabel": "$1",
    "feat": "Priest / Humphrey",
    "cur": "USD",
    "sym": "$",
    "fx": 1
  },
  {
    "id": "sc1-1935e-star",
    "name": "Series 1935 $1 Silver Certificate — Star Note (E)",
    "en": "Series 1935-E $1 Silver Certificate — Star Note",
    "yl": "Series 1935 (E)",
    "yr": 1935,
    "denom": 1,
    "type": "Silver Certificate",
    "seal": "blue",
    "sig": "Priest / Humphrey",
    "star": true,
    "serial": "★08434787E (star replacement)",
    "g": {
      "c": [
        25,
        38,
        55
      ],
      "l": [
        35,
        52,
        78
      ],
      "a": [
        55,
        85,
        130
      ]
    },
    "advT": "good",
    "advTitle": "Worth keeping — and worth negotiating for. ",
    "adv": "A regular Series 1935 $1 in circulated condition is only about $8–$15, but star replacement notes are an order of magnitude scarcer and bring much more. Under $20 at a flea market is a strong buy; $35–$45 is a realistic resale expectation.",
    "basis": "Reference band: star-note examples of this variety in recent sales, adjusted for your selected condition.",
    "country": "US",
    "countryLabel": "United States",
    "denomLabel": "$1",
    "feat": "Priest / Humphrey",
    "cur": "USD",
    "sym": "$",
    "fx": 1
  },
  {
    "id": "sc1-1957",
    "name": "Series 1957 $1 Silver Certificate",
    "en": "Series 1957 $1 Silver Certificate",
    "yl": "Series 1957",
    "yr": 1957,
    "denom": 1,
    "type": "Silver Certificate",
    "seal": "blue",
    "sig": "Priest / Anderson",
    "star": false,
    "g": {
      "c": [
        4,
        6,
        9
      ],
      "l": [
        5,
        8,
        12
      ],
      "a": [
        8,
        12,
        18
      ]
    },
    "advT": "face",
    "advTitle": "Honestly: the premium is small. ",
    "adv": "Series 1957 was the final $1 Silver Certificate series and was printed in huge numbers. A regular circulated note is worth only a few dollars. Fun to keep — just don’t pay a premium for the “last series” story.",
    "basis": "Reference band: long-term market levels for regular Series 1957 $1 Silver Certificates.",
    "country": "US",
    "countryLabel": "United States",
    "denomLabel": "$1",
    "feat": "Priest / Anderson",
    "cur": "USD",
    "sym": "$",
    "fx": 1
  },
  {
    "id": "sc1-1957-star",
    "name": "Series 1957 $1 Silver Certificate — Star Note",
    "en": "Series 1957 $1 Silver Certificate — Star Note",
    "yl": "Series 1957",
    "yr": 1957,
    "denom": 1,
    "type": "Silver Certificate",
    "seal": "blue",
    "sig": "Priest / Anderson",
    "star": true,
    "g": {
      "c": [
        10,
        16,
        25
      ],
      "l": [
        15,
        24,
        38
      ],
      "a": [
        24,
        38,
        60
      ]
    },
    "advT": "nego",
    "advTitle": "The star version is the one to price separately. ",
    "adv": "A regular Series 1957 $1 is worth only a few dollars — the collector premium is in the star replacement. If the ★ is present and the note is clean, around $15 is a fair buy.",
    "basis": "Reference band: Series 1957 $1 star notes, by condition.",
    "country": "US",
    "countryLabel": "United States",
    "denomLabel": "$1",
    "feat": "Priest / Anderson",
    "cur": "USD",
    "sym": "$",
    "fx": 1
  },
  {
    "id": "sc1-1957ab",
    "name": "Series 1957 $1 Silver Certificate (A / B)",
    "en": "Series 1957-A / 1957-B $1 Silver Certificate",
    "yl": "Series 1957 (A or B)",
    "yr": 1957,
    "denom": 1,
    "type": "Silver Certificate",
    "seal": "blue",
    "sig": "Granahan / Dillon (A) or Granahan / Fowler (B)",
    "star": false,
    "g": {
      "c": [
        4,
        6,
        10
      ],
      "l": [
        6,
        9,
        14
      ],
      "a": [
        9,
        14,
        22
      ]
    },
    "advT": "face",
    "advTitle": "Honestly: treat it like the regular issue. ",
    "adv": "Like Series 1957, the A and B printings were large, and prices barely differ by letter. A few dollars for a circulated note is right — don’t pay extra for the letter.",
    "basis": "Reference band: long-term market levels for regular Series 1957-A/B $1 notes.",
    "country": "US",
    "countryLabel": "United States",
    "denomLabel": "$1",
    "feat": "Granahan / Dillon (A) or Granahan / Fowler (B)",
    "cur": "USD",
    "sym": "$",
    "fx": 1
  },
  {
    "id": "usn2-1928",
    "name": "Series 1928 $2 United States Note — Red Seal (No Letter / A)",
    "en": "Series 1928 / 1928-A $2 United States Note — Red Seal",
    "yl": "Series 1928 (no letter or A)",
    "yr": 1928,
    "denom": 2,
    "type": "United States Note",
    "seal": "red",
    "sig": "Woods / Mellon (no letter) or Julian / Mellon (A)",
    "star": false,
    "g": {
      "c": [
        28,
        42,
        60
      ],
      "l": [
        40,
        60,
        88
      ],
      "a": [
        60,
        90,
        135
      ]
    },
    "advT": "good",
    "advTitle": "Worth buying — a popular red seal $2. ",
    "adv": "Small-size Series 1928 red seal $2s are a favorite starter collectible with steady demand even circulated. Clean examples under $40 are a good buy — just don’t pair a faded seal with a premium price.",
    "basis": "Reference band: Series 1928/1928-A $2 red seal notes, by condition.",
    "country": "US",
    "countryLabel": "United States",
    "denomLabel": "$2",
    "feat": "Woods / Mellon (no letter) or Julian / Mellon (A)",
    "cur": "USD",
    "sym": "$",
    "fx": 1
  },
  {
    "id": "usn2-1928b",
    "name": "Series 1928 $2 United States Note — Red Seal (B)",
    "en": "Series 1928-B $2 United States Note — Red Seal",
    "yl": "Series 1928 (B)",
    "yr": 1928,
    "denom": 2,
    "type": "United States Note",
    "seal": "red",
    "sig": "Woods / Mellon",
    "star": false,
    "serial": "B02469197A",
    "g": {
      "c": [
        45,
        68,
        100
      ],
      "l": [
        65,
        98,
        145
      ],
      "a": [
        95,
        130,
        175
      ]
    },
    "advT": "good",
    "advTitle": "The red seal $2 most worth a closer look. ",
    "adv": "Series 1928 red seal $2s are a hot collectible, and the B printing is a smaller run — under $90 in About Uncirculated is a find.",
    "basis": "Reference band: Series 1928-B $2 red seal notes, by condition.",
    "country": "US",
    "countryLabel": "United States",
    "denomLabel": "$2",
    "feat": "Woods / Mellon",
    "cur": "USD",
    "sym": "$",
    "fx": 1
  },
  {
    "id": "usn2-1928cg",
    "name": "Series 1928 $2 United States Note — Red Seal (C–G)",
    "en": "Series 1928-C through 1928-G $2 United States Note — Red Seal",
    "yl": "Series 1928 (C, D, E, F, or G)",
    "yr": 1928,
    "denom": 2,
    "type": "United States Note",
    "seal": "red",
    "sig": "Julian / Morgenthau and others (varies by letter)",
    "star": false,
    "g": {
      "c": [
        22,
        34,
        50
      ],
      "l": [
        32,
        50,
        75
      ],
      "a": [
        48,
        75,
        115
      ]
    },
    "advT": "nego",
    "advTitle": "Negotiable — check the red seal first. ",
    "adv": "C through G printings were larger than the early letters and trade a step lower. Bright red seal color with no folds can reach the top of the range; faded or repaired notes belong below the bottom.",
    "basis": "Reference band: Series 1928-C–G $2 red seal notes, by condition.",
    "country": "US",
    "countryLabel": "United States",
    "denomLabel": "$2",
    "feat": "Julian / Morgenthau and others (varies by letter)",
    "cur": "USD",
    "sym": "$",
    "fx": 1
  },
  {
    "id": "usn2-1953",
    "name": "Series 1953 $2 United States Note — Red Seal (incl. A)",
    "en": "Series 1953 / 1953-A $2 United States Note — Red Seal",
    "yl": "Series 1953 (no letter or A)",
    "yr": 1953,
    "denom": 2,
    "type": "United States Note",
    "seal": "red",
    "sig": "Priest / Humphrey",
    "star": false,
    "g": {
      "c": [
        10,
        16,
        24
      ],
      "l": [
        14,
        22,
        34
      ],
      "a": [
        20,
        32,
        50
      ]
    },
    "advT": "nego",
    "advTitle": "A great starter red seal — just don’t pay Series 1928 money. ",
    "adv": "Series 1953 red seal $2s survive in far greater numbers than Series 1928 and are much more affordable. Around $15 for a clean circulated example is right. If a seller quotes Series 1928 pricing, counter.",
    "basis": "Reference band: Series 1953/1953-A $2 red seal notes, by condition.",
    "country": "US",
    "countryLabel": "United States",
    "denomLabel": "$2",
    "feat": "Priest / Humphrey",
    "cur": "USD",
    "sym": "$",
    "fx": 1
  },
  {
    "id": "usn2-1953bc",
    "name": "Series 1953 $2 United States Note — Red Seal (B / C)",
    "en": "Series 1953-B / 1953-C $2 United States Note — Red Seal",
    "yl": "Series 1953 (B or C)",
    "yr": 1953,
    "denom": 2,
    "type": "United States Note",
    "seal": "red",
    "sig": "Priest / Anderson (B) or Granahan / Dillon (C)",
    "star": false,
    "g": {
      "c": [
        9,
        14,
        22
      ],
      "l": [
        13,
        20,
        32
      ],
      "a": [
        18,
        30,
        48
      ]
    },
    "advT": "nego",
    "advTitle": "Negotiable — priced like Series 1953. ",
    "adv": "B and C trade close to the early Series 1953 printings; the difference is mainly the signature pairing, which signature collectors chase. For a general collection, buy near the low end of the range.",
    "basis": "Reference band: Series 1953-B/C $2 red seal notes, by condition.",
    "country": "US",
    "countryLabel": "United States",
    "denomLabel": "$2",
    "feat": "Priest / Anderson (B) or Granahan / Dillon (C)",
    "cur": "USD",
    "sym": "$",
    "fx": 1
  },
  {
    "id": "usn2-1963",
    "name": "Series 1963 $2 United States Note — Red Seal (incl. A)",
    "en": "Series 1963 / 1963-A $2 United States Note — Red Seal",
    "yl": "Series 1963 (no letter or A)",
    "yr": 1963,
    "denom": 2,
    "type": "United States Note",
    "seal": "red",
    "sig": "Granahan / Dillon (1963) or Granahan / Fowler (1963-A)",
    "star": false,
    "g": {
      "c": [
        8,
        12,
        18
      ],
      "l": [
        11,
        17,
        26
      ],
      "a": [
        16,
        25,
        40
      ]
    },
    "advT": "face",
    "advTitle": "The last red seal $2 — premium is limited. ",
    "adv": "Series 1963 closed out the red seal United States Note era, and printings were sizable. Low-teens dollars for a circulated note is typical. Pay up only for About Uncirculated condition or an interesting serial number.",
    "basis": "Reference band: long-term market levels for regular Series 1963/1963-A $2 notes.",
    "country": "US",
    "countryLabel": "United States",
    "denomLabel": "$2",
    "feat": "Granahan / Dillon (1963) or Granahan / Fowler (1963-A)",
    "cur": "USD",
    "sym": "$",
    "fx": 1
  },
  {
    "id": "frn2-1976",
    "name": "Series 1976 $2 Federal Reserve Note",
    "en": "Series 1976 $2 Federal Reserve Note",
    "yl": "Series 1976",
    "yr": 1976,
    "denom": 2,
    "type": "Federal Reserve Note",
    "seal": "green",
    "sig": "Neff / Simon",
    "star": false,
    "serial": "J23689308A",
    "g": {
      "c": [
        2,
        4,
        8
      ],
      "l": [
        3,
        5,
        9
      ],
      "a": [
        4,
        7,
        12
      ]
    },
    "advT": "face",
    "advTitle": "Honestly: this one is basically face value. ",
    "adv": "The Series 1976 $2 was the Bicentennial issue, printed in enormous numbers, and you can still get them at face value from banks today. Regular circulated notes bring just $3–$8 in the collector market — the exceptions are star notes and fancy serials. We won’t inflate the price to make you happy: if it’s not worth collecting, we’ll say so.",
    "basis": "Reference band: long-term market levels for regular Series 1976 $2 notes. Premiums come mainly from star notes and fancy serials.",
    "country": "US",
    "countryLabel": "United States",
    "denomLabel": "$2",
    "feat": "Neff / Simon",
    "cur": "USD",
    "sym": "$",
    "fx": 1
  },
  {
    "id": "frn2-1976-star",
    "name": "Series 1976 $2 Federal Reserve Note — Star Note",
    "en": "Series 1976 $2 Federal Reserve Note — Star Note",
    "yl": "Series 1976",
    "yr": 1976,
    "denom": 2,
    "type": "Federal Reserve Note",
    "seal": "green",
    "sig": "Neff / Simon",
    "star": true,
    "g": {
      "c": [
        8,
        14,
        22
      ],
      "l": [
        12,
        20,
        32
      ],
      "a": [
        18,
        30,
        48
      ]
    },
    "advT": "nego",
    "advTitle": "The star version is the one with a premium. ",
    "adv": "A regular Series 1976 $2 is essentially face value, but star replacements were printed in far smaller numbers. Check the issuing district, too — star notes from some Federal Reserve districts are scarcer and can reach the top of the range.",
    "basis": "Reference band: Series 1976 $2 star notes, by condition (all districts combined).",
    "country": "US",
    "countryLabel": "United States",
    "denomLabel": "$2",
    "feat": "Neff / Simon",
    "cur": "USD",
    "sym": "$",
    "fx": 1
  },
  {
    "id": "frn2-1995",
    "name": "Series 1995 $2 Federal Reserve Note",
    "en": "Series 1995 $2 Federal Reserve Note",
    "yl": "Series 1995",
    "yr": 1995,
    "denom": 2,
    "type": "Federal Reserve Note",
    "seal": "green",
    "sig": "Withrow / Rubin",
    "star": false,
    "g": {
      "c": [
        3,
        5,
        9
      ],
      "l": [
        4,
        7,
        12
      ],
      "a": [
        6,
        10,
        16
      ]
    },
    "advT": "face",
    "advTitle": "A modern $2 — face value plus a small premium. ",
    "adv": "Series 1995 $2s were issued only through the Atlanta Fed. Uncirculated packs carry a modest premium, but a single circulated note is close to face. Skip any pricey single note.",
    "basis": "Reference band: long-term market levels for regular Series 1995 $2 notes.",
    "country": "US",
    "countryLabel": "United States",
    "denomLabel": "$2",
    "feat": "Withrow / Rubin",
    "cur": "USD",
    "sym": "$",
    "fx": 1
  },
  {
    "id": "frn2-2003",
    "name": "Series 2003 $2 Federal Reserve Note (incl. A)",
    "en": "Series 2003 / 2003-A $2 Federal Reserve Note",
    "yl": "Series 2003 (no letter or A)",
    "yr": 2003,
    "denom": 2,
    "type": "Federal Reserve Note",
    "seal": "green",
    "sig": "Marin / Snow (2003) or Cabral / Paulson (2003-A)",
    "star": false,
    "g": {
      "c": [
        3,
        5,
        8
      ],
      "l": [
        4,
        6,
        10
      ],
      "a": [
        5,
        9,
        15
      ]
    },
    "advT": "face",
    "advTitle": "A modern $2 — essentially face value. ",
    "adv": "Series 2003 $2s are still part of the current issuing system, and regular notes have no collector premium to speak of. Star notes and fancy serials are the exceptions — buy regular serials at face.",
    "basis": "Reference band: long-term market levels for regular Series 2003/2003-A $2 notes.",
    "country": "US",
    "countryLabel": "United States",
    "denomLabel": "$2",
    "feat": "Marin / Snow (2003) or Cabral / Paulson (2003-A)",
    "cur": "USD",
    "sym": "$",
    "fx": 1
  },
  {
    "id": "sc5-1934",
    "name": "Series 1934 $5 Silver Certificate (incl. A)",
    "en": "Series 1934 / 1934-A $5 Silver Certificate",
    "yl": "Series 1934 (no letter or A)",
    "yr": 1934,
    "denom": 5,
    "type": "Silver Certificate",
    "seal": "blue",
    "sig": "Julian / Morgenthau",
    "star": false,
    "g": {
      "c": [
        12,
        18,
        28
      ],
      "l": [
        17,
        26,
        40
      ],
      "a": [
        25,
        40,
        62
      ]
    },
    "advT": "nego",
    "advTitle": "Negotiable — the classic blue seal $5. ",
    "adv": "Series 1934 $5 Silver Certificates are the signature variety of the blue seal series, with steady demand. Under $20 circulated is reasonable. Note the back design is shared with Series 1953 — don’t misread the series line.",
    "basis": "Reference band: Series 1934/1934-A $5 Silver Certificates, by condition.",
    "country": "US",
    "countryLabel": "United States",
    "denomLabel": "$5",
    "feat": "Julian / Morgenthau",
    "cur": "USD",
    "sym": "$",
    "fx": 1
  },
  {
    "id": "sc5-1934bd",
    "name": "Series 1934 $5 Silver Certificate (B–D)",
    "en": "Series 1934-B / 1934-C / 1934-D $5 Silver Certificate",
    "yl": "Series 1934 (B, C, or D)",
    "yr": 1934,
    "denom": 5,
    "type": "Silver Certificate",
    "seal": "blue",
    "sig": "Julian / Vinson (B), Julian / Snyder (C), or Clark / Snyder (D)",
    "star": false,
    "g": {
      "c": [
        11,
        17,
        26
      ],
      "l": [
        16,
        25,
        38
      ],
      "a": [
        24,
        38,
        58
      ]
    },
    "advT": "nego",
    "advTitle": "Negotiable — same tier as Series 1934. ",
    "adv": "B through D trade close to the early printings; the difference is mainly the signature pairing. Buy average circulated notes near the low end, and pay up only toward About Uncirculated.",
    "basis": "Reference band: Series 1934-B–D $5 Silver Certificates, by condition.",
    "country": "US",
    "countryLabel": "United States",
    "denomLabel": "$5",
    "feat": "Julian / Vinson (B), Julian / Snyder (C), or Clark / Snyder (D)",
    "cur": "USD",
    "sym": "$",
    "fx": 1
  },
  {
    "id": "sc5-1953",
    "name": "Series 1953 $5 Silver Certificate (incl. A / B / C)",
    "en": "Series 1953 through 1953-C $5 Silver Certificate",
    "yl": "Series 1953 (no letter, A, B, or C)",
    "yr": 1953,
    "denom": 5,
    "type": "Silver Certificate",
    "seal": "blue",
    "sig": "Priest / Humphrey, Priest / Anderson, or Granahan / Dillon (varies by letter)",
    "star": false,
    "g": {
      "c": [
        8,
        12,
        18
      ],
      "l": [
        11,
        17,
        26
      ],
      "a": [
        16,
        25,
        38
      ]
    },
    "advT": "face",
    "advTitle": "The last $5 Silver Certificates — premium is limited. ",
    "adv": "The Series 1953 printings were large, and regular circulated notes sit in the low teens. Only packs, consecutive serials, or true About Uncirculated notes justify the top of the range.",
    "basis": "Reference band: long-term market levels for regular Series 1953 $5 notes.",
    "country": "US",
    "countryLabel": "United States",
    "denomLabel": "$5",
    "feat": "Priest / Humphrey, Priest / Anderson, or Granahan / Dillon (varies by letter)",
    "cur": "USD",
    "sym": "$",
    "fx": 1
  },
  {
    "id": "usn5-1928",
    "name": "Series 1928 $5 United States Note — Red Seal",
    "en": "Series 1928 $5 United States Note — Red Seal",
    "yl": "Series 1928",
    "yr": 1928,
    "denom": 5,
    "type": "United States Note",
    "seal": "red",
    "sig": "Woods / Mellon",
    "star": false,
    "g": {
      "c": [
        30,
        45,
        68
      ],
      "l": [
        42,
        65,
        98
      ],
      "a": [
        65,
        100,
        150
      ]
    },
    "advT": "good",
    "advTitle": "Worth a close look — the key red seal $5. ",
    "adv": "Series 1928 $5 red seals are among the scarcer small-size red seal notes, with steady demand even in nice circulated grades. Bright seal, no repairs, and under $45 is a confident buy.",
    "basis": "Reference band: Series 1928 $5 red seal notes, by condition.",
    "country": "US",
    "countryLabel": "United States",
    "denomLabel": "$5",
    "feat": "Woods / Mellon",
    "cur": "USD",
    "sym": "$",
    "fx": 1
  },
  {
    "id": "usn5-1963",
    "name": "Series 1963 $5 United States Note — Red Seal",
    "en": "Series 1963 $5 United States Note — Red Seal",
    "yl": "Series 1963",
    "yr": 1963,
    "denom": 5,
    "type": "United States Note",
    "seal": "red",
    "sig": "Granahan / Dillon",
    "star": false,
    "g": {
      "c": [
        10,
        15,
        22
      ],
      "l": [
        14,
        21,
        32
      ],
      "a": [
        20,
        30,
        46
      ]
    },
    "advT": "nego",
    "advTitle": "Negotiable — don’t pay Series 1928 money. ",
    "adv": "Series 1963 $5 red seals were the last of the red seal United States Notes and survive in far greater numbers than Series 1928. Around $15 circulated is right. When a seller leans on “scarce red seal,” check the series year.",
    "basis": "Reference band: Series 1963 $5 red seal notes, by condition.",
    "country": "US",
    "countryLabel": "United States",
    "denomLabel": "$5",
    "feat": "Granahan / Dillon",
    "cur": "USD",
    "sym": "$",
    "fx": 1
  },
  {
    "id": "frn5-1934",
    "name": "Series 1934 $5 Federal Reserve Note",
    "en": "Series 1934 $5 Federal Reserve Note",
    "yl": "Series 1934",
    "yr": 1934,
    "denom": 5,
    "type": "Federal Reserve Note",
    "seal": "green",
    "sig": "Julian / Morgenthau",
    "star": false,
    "g": {
      "c": [
        14,
        22,
        34
      ],
      "l": [
        20,
        32,
        50
      ],
      "a": [
        30,
        48,
        75
      ]
    },
    "advT": "nego",
    "advTitle": "Negotiable — an early green seal $5. ",
    "adv": "Series 1934 $5 Federal Reserve Notes are early small-size issues, and prices vary a bit by district. Under $25 circulated is reasonable; scarcer districts can justify the top of the range.",
    "basis": "Reference band: Series 1934 $5 Federal Reserve Notes, by condition (all districts combined).",
    "country": "US",
    "countryLabel": "United States",
    "denomLabel": "$5",
    "feat": "Julian / Morgenthau",
    "cur": "USD",
    "sym": "$",
    "fx": 1
  },
  {
    "id": "sc10-1934",
    "name": "Series 1934 $10 Silver Certificate",
    "en": "Series 1934 $10 Silver Certificate",
    "yl": "Series 1934",
    "yr": 1934,
    "denom": 10,
    "type": "Silver Certificate",
    "seal": "blue",
    "sig": "Julian / Morgenthau",
    "star": false,
    "g": {
      "c": [
        22,
        34,
        52
      ],
      "l": [
        32,
        50,
        78
      ],
      "a": [
        48,
        75,
        115
      ]
    },
    "advT": "nego",
    "advTitle": "Negotiable — the go-to blue seal $10. ",
    "adv": "Series 1934 $10 Silver Certificates are the entry point for higher-denomination blue seals. Heads up: Series 1934 also had a yellow-seal North Africa emergency issue, which is not in this catalog — if the seal is yellow, don’t transact at this variety’s price.",
    "basis": "Reference band: Series 1934 $10 Silver Certificates (blue seal), by condition.",
    "country": "US",
    "countryLabel": "United States",
    "denomLabel": "$10",
    "feat": "Julian / Morgenthau",
    "cur": "USD",
    "sym": "$",
    "fx": 1
  },
  {
    "id": "frn20-1934",
    "name": "Series 1934 $20 Federal Reserve Note",
    "en": "Series 1934 $20 Federal Reserve Note",
    "yl": "Series 1934",
    "yr": 1934,
    "denom": 20,
    "type": "Federal Reserve Note",
    "seal": "green",
    "sig": "Julian / Morgenthau",
    "star": false,
    "g": {
      "c": [
        26,
        40,
        60
      ],
      "l": [
        38,
        58,
        88
      ],
      "a": [
        55,
        85,
        130
      ]
    },
    "advT": "nego",
    "advTitle": "Negotiable — first check it isn’t the light-green-seal variety. ",
    "adv": "Series 1934 $20s were printed in large numbers, and regular dark-green-seal notes carry a limited premium. The light green seal variety is worth considerably more — if the seal looks pale, get a professional grading opinion before you price it as a regular note.",
    "basis": "Reference band: regular dark-green-seal Series 1934 $20 notes, by condition.",
    "country": "US",
    "countryLabel": "United States",
    "denomLabel": "$20",
    "feat": "Julian / Morgenthau",
    "cur": "USD",
    "sym": "$",
    "fx": 1
  },
  {
    "id": "frn50-1934",
    "name": "Series 1934 $50 Federal Reserve Note",
    "en": "Series 1934 $50 Federal Reserve Note",
    "yl": "Series 1934",
    "yr": 1934,
    "denom": 50,
    "type": "Federal Reserve Note",
    "seal": "green",
    "sig": "Julian / Morgenthau",
    "star": false,
    "g": {
      "c": [
        65,
        95,
        140
      ],
      "l": [
        90,
        135,
        200
      ],
      "a": [
        135,
        200,
        300
      ]
    },
    "advT": "nego",
    "advTitle": "Negotiable — authenticate higher denominations first. ",
    "adv": "Early $50s circulated in small numbers, and prices vary a lot by district. Before you deal, check the watermark, security thread, and paper feel — counterfeits are common in high denominations, so don’t price on variety alone.",
    "basis": "Reference band: Series 1934 $50 Federal Reserve Notes, by condition (all districts combined).",
    "country": "US",
    "countryLabel": "United States",
    "denomLabel": "$50",
    "feat": "Julian / Morgenthau",
    "cur": "USD",
    "sym": "$",
    "fx": 1
  },
  {
    "id": "frn100-1934",
    "name": "Series 1934 $100 Federal Reserve Note",
    "en": "Series 1934 $100 Federal Reserve Note",
    "yl": "Series 1934",
    "yr": 1934,
    "denom": 100,
    "type": "Federal Reserve Note",
    "seal": "green",
    "sig": "Julian / Morgenthau",
    "star": false,
    "g": {
      "c": [
        115,
        165,
        240
      ],
      "l": [
        160,
        235,
        345
      ],
      "a": [
        240,
        350,
        520
      ]
    },
    "advT": "nego",
    "advTitle": "Negotiable — always authenticate before you negotiate. ",
    "adv": "Series 1934 $100s are small-portrait high denominations, and most of the premium over face comes from condition. The stakes are high and fakes are common: hold the note to the light for the watermark and check the paper first, then negotiate within the range by condition.",
    "basis": "Reference band: Series 1934 $100 Federal Reserve Notes, by condition (all districts combined).",
    "country": "US",
    "countryLabel": "United States",
    "denomLabel": "$100",
    "feat": "Julian / Morgenthau",
    "cur": "USD",
    "sym": "$",
    "fx": 1
  },
  {
    "id": "gb-w5",
    "country": "GB",
    "countryLabel": "United Kingdom",
    "name": "White £5 (1918–1956)",
    "en": "White £5 (1918–1956)",
    "yl": "White Notes, 1918–1956",
    "yr": 1918,
    "denom": 5,
    "denomLabel": "£5",
    "type": "United Kingdom",
    "seal": null,
    "sig": "Large white note, black print, crowned Britannia top-left, dated London issue; Chief Cashier signature (Harvey / Catterns / Peppiatt / Beale)",
    "feat": "Large white note, black print, crowned Britannia top-left, dated London issue; Chief Cashier signature (Harvey / Catterns / Peppiatt / Beale)",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        55,
        150
      ],
      "l": null,
      "a": null
    },
    "cur": "GBP",
    "sym": "£",
    "fx": 1.3016,
    "basis": "Sold results: Anderson & Garland, Duggleby, London Coins (accessed 2 Dec 2026).",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "gb-w10",
    "country": "GB",
    "countryLabel": "United Kingdom",
    "name": "White £10 — Peppiatt (1934–44)",
    "en": "White £10 — Peppiatt (1934–44)",
    "yl": "White Notes, 1934–1944",
    "yr": 1934,
    "denom": 10,
    "denomLabel": "£10",
    "type": "United Kingdom",
    "seal": null,
    "sig": "Large white note, black print, Britannia, dated London; Peppiatt signature. Beware Operation Bernhard forgeries — almost all forged white £10s are prefixes BE151/BE152",
    "feat": "Large white note, black print, Britannia, dated London; Peppiatt signature. Beware Operation Bernhard forgeries — almost all forged white £10s are prefixes BE151/BE152",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        80,
        150
      ],
      "l": null,
      "a": null
    },
    "cur": "GBP",
    "sym": "£",
    "fx": 1.3016,
    "basis": "Noonans 14 Mar 2024; Lawrences/Auctionet Nov 2026. Thin sold data — medium-low confidence.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "gb-t1-brad",
    "country": "GB",
    "countryLabel": "United Kingdom",
    "name": "Treasury £1 — 1st issue “Bradbury” (1914)",
    "en": "Treasury £1 — 1st issue “Bradbury” (1914)",
    "yl": "HM Treasury, Bradbury, 1914",
    "yr": 1914,
    "denom": 1,
    "denomLabel": "£1",
    "type": "United Kingdom",
    "seal": null,
    "sig": "Black & white, crowned George V top-left; Bradbury signature; serial T/–, J/–, U/53 etc.; Pick T11.1",
    "feat": "Black & white, crowned George V top-left; Bradbury signature; serial T/–, J/–, U/53 etc.; Pick T11.1",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        80,
        170
      ],
      "l": [
        350,
        620
      ],
      "a": null
    },
    "cur": "GBP",
    "sym": "£",
    "fx": 1.3016,
    "basis": "Spink sold lots (Karouni III; Lots 2325, 676). Accessed 2 Dec 2026.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "gb-t1-stg",
    "country": "GB",
    "countryLabel": "United Kingdom",
    "name": "Treasury £1 — 3rd issue, St George & the Dragon (1917)",
    "en": "Treasury £1 — 3rd issue, St George & the Dragon (1917)",
    "yl": "HM Treasury, Bradbury, 22 Jan 1917",
    "yr": 1917,
    "denom": 1,
    "denomLabel": "£1",
    "type": "United Kingdom",
    "seal": null,
    "sig": "Green/brown/lilac & white, St George & Dragon left, George V in oval right; Pick 351",
    "feat": "Green/brown/lilac & white, St George & Dragon left, George V in oval right; Pick 351",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        80,
        160
      ],
      "l": [
        160,
        160
      ],
      "a": null
    },
    "cur": "GBP",
    "sym": "£",
    "fx": 1.3016,
    "basis": "Spink Lots 2044, 125. A low serial A/1 000005 sold £3,500 — exceptional, not the normal range.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "gb-1a",
    "country": "GB",
    "countryLabel": "United Kingdom",
    "name": "£1 Series A — Britannia, threaded (1948–60)",
    "en": "£1 Series A — Britannia, threaded (1948–60)",
    "yl": "Series A, 1948–1960",
    "yr": 1948,
    "denom": 1,
    "denomLabel": "£1",
    "type": "United Kingdom",
    "seal": null,
    "sig": "Green/blue, Britannia left; threaded; Peppiatt / Beale / O'Brien signatures; P# 369",
    "feat": "Green/blue, Britannia left; threaded; Peppiatt / Beale / O'Brien signatures; P# 369",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        3,
        7
      ],
      "l": [
        9,
        11
      ],
      "a": [
        12,
        13
      ]
    },
    "cur": "GBP",
    "sym": "£",
    "fx": 1.3016,
    "basis": "Numista N#203299, citing Krause Standard Catalog of World Paper Money.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "gb-10s-c",
    "country": "GB",
    "countryLabel": "United Kingdom",
    "name": "10 Shillings Series C — portrait (1961–69)",
    "en": "10 Shillings Series C — portrait (1961–69)",
    "yl": "Series C, 1961–1969",
    "yr": 1961,
    "denom": 10,
    "denomLabel": "10s",
    "type": "United Kingdom",
    "seal": null,
    "sig": "Brown/red-brown, QEII portrait right, seated Britannia reverse; O'Brien / Hollom / Fforde; P# 373",
    "feat": "Brown/red-brown, QEII portrait right, seated Britannia reverse; O'Brien / Hollom / Fforde; P# 373",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        2,
        4
      ],
      "l": [
        4,
        6
      ],
      "a": [
        8,
        10
      ]
    },
    "cur": "GBP",
    "sym": "£",
    "fx": 1.3016,
    "basis": "Numista N#203302 (Krause P# 373).",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "gb-1c",
    "country": "GB",
    "countryLabel": "United Kingdom",
    "name": "£1 Series C — portrait (1960–78)",
    "en": "£1 Series C — portrait (1960–78)",
    "yl": "Series C, 1960–1978",
    "yr": 1960,
    "denom": 1,
    "denomLabel": "£1",
    "type": "United Kingdom",
    "seal": null,
    "sig": "Deep green, QEII portrait right, seated Britannia; O'Brien / Hollom / Fforde / Page; replacement prefix M– / S–M; P# 374",
    "feat": "Deep green, QEII portrait right, seated Britannia; O'Brien / Hollom / Fforde / Page; replacement prefix M– / S–M; P# 374",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        2,
        3
      ],
      "l": [
        3,
        9
      ],
      "a": [
        8,
        9
      ]
    },
    "cur": "GBP",
    "sym": "£",
    "fx": 1.3016,
    "basis": "Numista N#202927 (Krause P# 374a).",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "gb-5c",
    "country": "GB",
    "countryLabel": "United Kingdom",
    "name": "£5 Series C — portrait (1963–71)",
    "en": "£5 Series C — portrait (1963–71)",
    "yl": "Series C, 1963–1971",
    "yr": 1963,
    "denom": 5,
    "denomLabel": "£5",
    "type": "United Kingdom",
    "seal": null,
    "sig": "Blue, QEII portrait right; Hollom / Fforde / Page; P# 375",
    "feat": "Blue, QEII portrait right; Hollom / Fforde / Page; P# 375",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        12,
        16
      ],
      "l": [
        19,
        25
      ],
      "a": [
        36,
        46
      ]
    },
    "cur": "GBP",
    "sym": "£",
    "fx": 1.3016,
    "basis": "Numista N#203304 (Krause P# 375); Katz Auction 214, 28 Aug 2026.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "gb-10c",
    "country": "GB",
    "countryLabel": "United Kingdom",
    "name": "£10 Series C — Hollom (1964–70)",
    "en": "£10 Series C — Hollom (1964–70)",
    "yl": "Series C, 1964–1970",
    "yr": 1964,
    "denom": 10,
    "denomLabel": "£10",
    "type": "United Kingdom",
    "seal": null,
    "sig": "Brown, QEII portrait right; first £10 since WWII; Hollom signature; prefix A##; P# 376a",
    "feat": "Brown, QEII portrait right; first £10 since WWII; Hollom signature; prefix A##; P# 376a",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        23,
        23
      ],
      "l": [
        50,
        50
      ],
      "a": [
        50,
        50
      ]
    },
    "cur": "GBP",
    "sym": "£",
    "fx": 1.3016,
    "basis": "Greysheet / Banknote Book (CPG) retail: VF20 $30 / MS60 $65.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "gb-1d-newton",
    "country": "GB",
    "countryLabel": "United Kingdom",
    "name": "£1 Series D — Isaac Newton (1978–84)",
    "en": "£1 Series D — Isaac Newton (1978–84)",
    "yl": "Series D, 1978–1984",
    "yr": 1978,
    "denom": 1,
    "denomLabel": "£1",
    "type": "United Kingdom",
    "seal": null,
    "sig": "Green, QEII front, Isaac Newton reverse; Page / Somerset signatures; P# 377; withdrawn 11 Mar 1988. Floor is face value £1",
    "feat": "Green, QEII front, Isaac Newton reverse; Page / Somerset signatures; P# 377; withdrawn 11 Mar 1988. Floor is face value £1",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        1,
        2
      ],
      "l": [
        2,
        3
      ],
      "a": [
        5,
        5
      ]
    },
    "cur": "GBP",
    "sym": "£",
    "fx": 1.3016,
    "basis": "Numista N#202356 (Krause P# 377); Katz sales Nov–Dec 2024.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "gb-5d-well",
    "country": "GB",
    "countryLabel": "United Kingdom",
    "name": "£5 Series D — Duke of Wellington (1971–90)",
    "en": "£5 Series D — Duke of Wellington (1971–90)",
    "yl": "Series D, 1971–1990",
    "yr": 1971,
    "denom": 5,
    "denomLabel": "£5",
    "type": "United Kingdom",
    "seal": null,
    "sig": "Blue, QEII front, Wellington + Waterloo reverse; Page / Somerset / Gill; P# 378",
    "feat": "Blue, QEII front, Wellington + Waterloo reverse; Page / Somerset / Gill; P# 378",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        5,
        8
      ],
      "l": [
        6,
        13
      ],
      "a": [
        20,
        21
      ]
    },
    "cur": "GBP",
    "sym": "£",
    "fx": 1.3016,
    "basis": "Numista N#202802 (Krause P# 378).",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "gb-10d-night",
    "country": "GB",
    "countryLabel": "United Kingdom",
    "name": "£10 Series D — Florence Nightingale (1975–92)",
    "en": "£10 Series D — Florence Nightingale (1975–92)",
    "yl": "Series D, 1975–1992",
    "yr": 1975,
    "denom": 10,
    "denomLabel": "£10",
    "type": "United Kingdom",
    "seal": null,
    "sig": "Brown, QEII front, Nightingale + Scutari hospital reverse; Page / Somerset / Gill; P# 379",
    "feat": "Brown, QEII front, Nightingale + Scutari hospital reverse; Page / Somerset / Gill; P# 379",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        6,
        7
      ],
      "l": [
        17,
        18
      ],
      "a": [
        18,
        18
      ]
    },
    "cur": "GBP",
    "sym": "£",
    "fx": 1.3016,
    "basis": "Numista N#203311 (Krause P# 379).",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "gb-20d-shak",
    "country": "GB",
    "countryLabel": "United Kingdom",
    "name": "£20 Series D — William Shakespeare (1970–91)",
    "en": "£20 Series D — William Shakespeare (1970–91)",
    "yl": "Series D, 1970–1991",
    "yr": 1970,
    "denom": 20,
    "denomLabel": "£20",
    "type": "United Kingdom",
    "seal": null,
    "sig": "Purple / purple & green, QEII front, Shakespeare + Romeo & Juliet reverse; Fforde / Page / Somerset / Gill; P# 380",
    "feat": "Purple / purple & green, QEII front, Shakespeare + Romeo & Juliet reverse; Fforde / Page / Somerset / Gill; P# 380",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        21,
        28
      ],
      "l": [
        31,
        45
      ],
      "a": [
        43,
        57
      ]
    },
    "cur": "GBP",
    "sym": "£",
    "fx": 1.3016,
    "basis": "Numista N#203314 (Krause P# 380). Top-graded PMG 66–68 examples are outliers.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "gb-50d-wren",
    "country": "GB",
    "countryLabel": "United Kingdom",
    "name": "£50 Series D — Sir Christopher Wren (1981–94)",
    "en": "£50 Series D — Sir Christopher Wren (1981–94)",
    "yl": "Series D, 1981–1994",
    "yr": 1981,
    "denom": 50,
    "denomLabel": "£50",
    "type": "United Kingdom",
    "seal": null,
    "sig": "Brown, QEII front, Wren + St Paul's Cathedral reverse; Somerset / Gill / Kentfield; P# 381",
    "feat": "Brown, QEII front, Wren + St Paul's Cathedral reverse; Somerset / Gill / Kentfield; P# 381",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        66,
        75
      ],
      "l": [
        66,
        115
      ],
      "a": [
        177,
        177
      ]
    },
    "cur": "GBP",
    "sym": "£",
    "fx": 1.3016,
    "basis": "Numista N#203317 (Krause P# 381); Katz Auction 221, 9 Oct 2026.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "gb-5e-steph",
    "country": "GB",
    "countryLabel": "United Kingdom",
    "name": "£5 Series E — George Stephenson (1990–2002)",
    "en": "£5 Series E — George Stephenson (1990–2002)",
    "yl": "Series E, 1990–2002",
    "yr": 1990,
    "denom": 5,
    "denomLabel": "£5",
    "type": "United Kingdom",
    "seal": null,
    "sig": "Blue, QEII front, Stephenson + Rocket locomotive reverse; Gill / Kentfield / Lowther; P# 382 / 382A",
    "feat": "Blue, QEII front, Stephenson + Rocket locomotive reverse; Gill / Kentfield / Lowther; P# 382 / 382A",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        4,
        7
      ],
      "l": [
        5,
        11
      ],
      "a": [
        14,
        20
      ]
    },
    "cur": "GBP",
    "sym": "£",
    "fx": 1.3016,
    "basis": "Numista N#203696 / N#203699 (Krause P# 382 / 382A).",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "gb-10e-dick",
    "country": "GB",
    "countryLabel": "United Kingdom",
    "name": "£10 Series E (revised) — Charles Dickens (1993–2000)",
    "en": "£10 Series E (revised) — Charles Dickens (1993–2000)",
    "yl": "Series E, 1993–2000",
    "yr": 1993,
    "denom": 10,
    "denomLabel": "£10",
    "type": "United Kingdom",
    "seal": null,
    "sig": "Orange-brown, QEII front, Dickens + cricket match reverse; Kentfield / Lowther; P# 386",
    "feat": "Orange-brown, QEII front, Dickens + cricket match reverse; Kentfield / Lowther; P# 386",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        12,
        12
      ],
      "l": [
        12,
        15
      ],
      "a": [
        18,
        25
      ]
    },
    "cur": "GBP",
    "sym": "£",
    "fx": 1.3016,
    "basis": "Numista N#203725 (Krause P# 386); Katz Auction 187, 21 Mar 2026.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "gb-20e-far",
    "country": "GB",
    "countryLabel": "United Kingdom",
    "name": "£20 Series E (revised) — Michael Faraday (1993–2000)",
    "en": "£20 Series E (revised) — Michael Faraday (1993–2000)",
    "yl": "Series E, 1993–2000",
    "yr": 1993,
    "denom": 20,
    "denomLabel": "£20",
    "type": "United Kingdom",
    "seal": null,
    "sig": "Mauve-purple, QEII front, Faraday lecturing reverse; Kentfield / Lowther; P# 387",
    "feat": "Mauve-purple, QEII front, Faraday lecturing reverse; Kentfield / Lowther; P# 387",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        22,
        22
      ],
      "l": [
        22,
        40
      ],
      "a": [
        40,
        40
      ]
    },
    "cur": "GBP",
    "sym": "£",
    "fx": 1.3016,
    "basis": "Numista N#203774 (Krause P# 387).",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "gb-50e-houb",
    "country": "GB",
    "countryLabel": "United Kingdom",
    "name": "£50 Series E — Sir John Houblon (1994–2011)",
    "en": "£50 Series E — Sir John Houblon (1994–2011)",
    "yl": "Series E, 1994–2011",
    "yr": 1994,
    "denom": 50,
    "denomLabel": "£50",
    "type": "United Kingdom",
    "seal": null,
    "sig": "Red, QEII front, Houblon + Threadneedle St reverse; Kentfield / Lowther / Bailey; P# 388",
    "feat": "Red, QEII front, Houblon + Threadneedle St reverse; Kentfield / Lowther / Bailey; P# 388",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        36,
        46
      ],
      "l": [
        46,
        85
      ],
      "a": [
        64,
        92
      ]
    },
    "cur": "GBP",
    "sym": "£",
    "fx": 1.3016,
    "basis": "Numista N#203826 (Krause P# 388); Katz Oct–Nov 2026.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "gb-5e-fry",
    "country": "GB",
    "countryLabel": "United Kingdom",
    "name": "£5 Series E (variant) — Elizabeth Fry (2002–16)",
    "en": "£5 Series E (variant) — Elizabeth Fry (2002–16)",
    "yl": "Series E variant, 2002–2016",
    "yr": 2002,
    "denom": 5,
    "denomLabel": "£5",
    "type": "United Kingdom",
    "seal": null,
    "sig": "Blue, QEII front, Fry reading to prisoners reverse; Lowther / Bailey / Salmon / Cleland; P# 391. Floor is face value £5",
    "feat": "Blue, QEII front, Fry reading to prisoners reverse; Lowther / Bailey / Salmon / Cleland; P# 391. Floor is face value £5",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        5,
        5
      ],
      "l": [
        5,
        6
      ],
      "a": [
        8,
        12
      ]
    },
    "cur": "GBP",
    "sym": "£",
    "fx": 1.3016,
    "basis": "Numista N#202832 (Krause P# 391).",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "gb-10e-darw",
    "country": "GB",
    "countryLabel": "United Kingdom",
    "name": "£10 Series E (variant) — Charles Darwin (2000–16)",
    "en": "£10 Series E (variant) — Charles Darwin (2000–16)",
    "yl": "Series E variant, 2000–2016",
    "yr": 2000,
    "denom": 10,
    "denomLabel": "£10",
    "type": "United Kingdom",
    "seal": null,
    "sig": "Orange-brown, QEII front, Darwin + hummingbird / HMS Beagle reverse; Lowther / Bailey / Salmon / Cleland; P# 389",
    "feat": "Orange-brown, QEII front, Darwin + hummingbird / HMS Beagle reverse; Lowther / Bailey / Salmon / Cleland; P# 389",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        6,
        10
      ],
      "l": [
        10,
        15
      ],
      "a": [
        14,
        19
      ]
    },
    "cur": "GBP",
    "sym": "£",
    "fx": 1.3016,
    "basis": "Numista N#202179 (Krause P# 389); Katz 28 Aug 2026.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "gb-p5-church",
    "country": "GB",
    "countryLabel": "United Kingdom",
    "name": "Polymer £5 — Churchill, AA01 first run (2016–18)",
    "en": "Polymer £5 — Churchill, AA01 first run (2016–18)",
    "yl": "Series G polymer, 2016–2018",
    "yr": 2016,
    "denom": 5,
    "denomLabel": "£5",
    "type": "United Kingdom",
    "seal": null,
    "sig": "Turquoise polymer, QEII front, Churchill + Big Ben reverse; Cleland; serial AA01 = first print run. Ordinary (non-AA01) UNC is £5–£8. Ultra-low AA01 serials (<001000) reach £80–£250; single notes have sold for £1,000s — do not apply those to ordinary AA01 notes",
    "feat": "Turquoise polymer, QEII front, Churchill + Big Ben reverse; Cleland; serial AA01 = first print run. Ordinary (non-AA01) UNC is £5–£8. Ultra-low AA01 serials (<001000) reach £80–£250; single notes have sold for £1,000s — do not apply those to ordinary AA01 notes",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": null,
      "l": null,
      "a": [
        15,
        50
      ]
    },
    "cur": "GBP",
    "sym": "£",
    "fx": 1.3016,
    "basis": "ChangeChecker (Bank of England charity auction, 3 Oct 2016); Numista N#201624. Priced band is ordinary AA01 UNC.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "gb-p10-austen",
    "country": "GB",
    "countryLabel": "United Kingdom",
    "name": "Polymer £10 — Austen, AA01 first run (2017–20)",
    "en": "Polymer £10 — Austen, AA01 first run (2017–20)",
    "yl": "Series G polymer, 2017–2020",
    "yr": 2017,
    "denom": 10,
    "denomLabel": "£10",
    "type": "United Kingdom",
    "seal": null,
    "sig": "Orange polymer, QEII front, Jane Austen reverse; Cleland / Sarah John; serial AA01 = first print run. Ordinary UNC is £10–£13. AA01 serials <001000 reach £120–£400; single notes have sold for £1,000s",
    "feat": "Orange polymer, QEII front, Jane Austen reverse; Cleland / Sarah John; serial AA01 = first print run. Ordinary UNC is £10–£13. AA01 serials <001000 reach £120–£400; single notes have sold for £1,000s",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": null,
      "l": null,
      "a": [
        20,
        80
      ]
    },
    "cur": "GBP",
    "sym": "£",
    "fx": 1.3016,
    "basis": "ChangeChecker (BoE charity auction); Numista N#202523. Priced band is ordinary AA01 UNC.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "gb-err20",
    "country": "GB",
    "countryLabel": "United Kingdom",
    "name": "Error note — Series D £20 Shakespeare misprint",
    "en": "Error note — Series D £20 Shakespeare misprint",
    "yl": "Series D, 1980s (Somerset)",
    "yr": 1980,
    "denom": 20,
    "denomLabel": "£20",
    "type": "United Kingdom",
    "seal": null,
    "sig": "As the regular Series D £20, but “20 POUNDS” printed at top-left of front; serial 62D",
    "feat": "As the regular Series D £20, but “20 POUNDS” printed at top-left of front; serial 62D",
    "star": false,
    "expert": true,
    "faceValue": false,
    "gLocal": null,
    "cur": "GBP",
    "sym": "£",
    "fx": 1.3016,
    "basis": "Single auction result only (Duggleby Lot 2686: est. £50–£100, sold £50). Genuine errors vary hugely — most minor errors carry little or no premium.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "ca-1-1935",
    "country": "CA",
    "countryLabel": "Canada",
    "name": "$1, 1935 (English)",
    "en": "$1, 1935 (English)",
    "yl": "1935 issue, BC-1",
    "yr": 1935,
    "denom": 1,
    "denomLabel": "$1",
    "type": "Canada",
    "seal": null,
    "sig": "George V portrait; “Ottawa, Issue of 1935”; English text, serial prefix A; Osborne–Towers signatures; agriculture allegory on back",
    "feat": "George V portrait; “Ottawa, Issue of 1935”; English text, serial prefix A; Osborne–Towers signatures; agriculture allegory on back",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        78,
        123
      ],
      "l": [
        376,
        376
      ],
      "a": [
        581,
        1290
      ]
    },
    "cur": "CAD",
    "sym": "CA$",
    "fx": 0.701,
    "basis": "Coins and Canada, 1935 $1 (Charlton-based), updated 30 Sep 2026.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "ca-1-1935fr",
    "country": "CA",
    "countryLabel": "Canada",
    "name": "$1, 1935 (French)",
    "en": "$1, 1935 (French)",
    "yl": "1935 issue, BC-1",
    "yr": 1935,
    "denom": 1,
    "denomLabel": "$1",
    "type": "Canada",
    "seal": null,
    "sig": "As the English 1935 $1 but French text, serial prefix F; Osborne–Towers; scarcer (15.2m printed vs 60.3m English)",
    "feat": "As the English 1935 $1 but French text, serial prefix F; Osborne–Towers; scarcer (15.2m printed vs 60.3m English)",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        150,
        219
      ],
      "l": [
        722,
        722
      ],
      "a": [
        1320,
        2240
      ]
    },
    "cur": "CAD",
    "sym": "CA$",
    "fx": 0.701,
    "basis": "Coins and Canada, 1935 $1, updated 30 Sep 2026.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "ca-2-1935",
    "country": "CA",
    "countryLabel": "Canada",
    "name": "$2, 1935 (English)",
    "en": "$2, 1935 (English)",
    "yl": "1935 issue, BC-3",
    "yr": 1935,
    "denom": 2,
    "denomLabel": "$2",
    "type": "Canada",
    "seal": null,
    "sig": "Queen Mary portrait in evening dress, tiara; transportation allegory on back; English text, prefix A; Osborne–Towers",
    "feat": "Queen Mary portrait in evening dress, tiara; transportation allegory on back; English text, prefix A; Osborne–Towers",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        175,
        316
      ],
      "l": [
        1330,
        1330
      ],
      "a": [
        1830,
        2990
      ]
    },
    "cur": "CAD",
    "sym": "CA$",
    "fx": 0.701,
    "basis": "Coins and Canada, 1935 $2, updated 30 Sep 2026.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "ca-1-1937",
    "country": "CA",
    "countryLabel": "Canada",
    "name": "$1, 1937",
    "en": "$1, 1937",
    "yl": "1937 issue, BC-21",
    "yr": 1937,
    "denom": 1,
    "denomLabel": "$1",
    "type": "Canada",
    "seal": null,
    "sig": "George VI portrait; bilingual; agriculture allegory on back; Coyne–Towers signatures, common prefixes",
    "feat": "George VI portrait; bilingual; agriculture allegory on back; Coyne–Towers signatures, common prefixes",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        15,
        20
      ],
      "l": [
        47,
        47
      ],
      "a": [
        69,
        136
      ]
    },
    "cur": "CAD",
    "sym": "CA$",
    "fx": 0.701,
    "basis": "Coins and Canada, 1937 $1, updated 13 Oct 2026.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "ca-2-1937",
    "country": "CA",
    "countryLabel": "Canada",
    "name": "$2, 1937",
    "en": "$2, 1937",
    "yl": "1937 issue, BC-22",
    "yr": 1937,
    "denom": 2,
    "denomLabel": "$2",
    "type": "Canada",
    "seal": null,
    "sig": "George VI; sanguine / terracotta shade; harvest allegory on back; Coyne–Towers, common prefixes",
    "feat": "George VI; sanguine / terracotta shade; harvest allegory on back; Coyne–Towers, common prefixes",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        29,
        46
      ],
      "l": [
        138,
        138
      ],
      "a": [
        213,
        354
      ]
    },
    "cur": "CAD",
    "sym": "CA$",
    "fx": 0.701,
    "basis": "Coins and Canada, 1937 $2, updated 13 Oct 2026.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "ca-5-1937",
    "country": "CA",
    "countryLabel": "Canada",
    "name": "$5, 1937",
    "en": "$5, 1937",
    "yl": "1937 issue, BC-23",
    "yr": 1937,
    "denom": 5,
    "denomLabel": "$5",
    "type": "Canada",
    "seal": null,
    "sig": "George VI; blue; electric-power scene on back; Coyne–Towers, common prefixes",
    "feat": "George VI; blue; electric-power scene on back; Coyne–Towers, common prefixes",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        31,
        48
      ],
      "l": [
        155,
        155
      ],
      "a": [
        258,
        469
      ]
    },
    "cur": "CAD",
    "sym": "CA$",
    "fx": 0.701,
    "basis": "Coins and Canada, 1937 $5, updated 13 Oct 2026.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "ca-1-1954df",
    "country": "CA",
    "countryLabel": "Canada",
    "name": "$1, 1954 “Devil's Face”",
    "en": "$1, 1954 “Devil's Face”",
    "yl": "1954 issue, BC-29",
    "yr": 1954,
    "denom": 1,
    "denomLabel": "$1",
    "type": "Canada",
    "seal": null,
    "sig": "QEII (Karsh portrait) with the “Devil's Face” hair detail of the early printings; Saskatchewan prairie scene on back; Beattie–Coyne, regular prefixes",
    "feat": "QEII (Karsh portrait) with the “Devil's Face” hair detail of the early printings; Saskatchewan prairie scene on back; Beattie–Coyne, regular prefixes",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        19,
        26
      ],
      "l": [
        64,
        64
      ],
      "a": [
        101,
        185
      ]
    },
    "cur": "CAD",
    "sym": "CA$",
    "fx": 0.701,
    "basis": "Coins and Canada, 1954 Devil's Face $1, updated 18 Oct 2026.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "ca-1-1954df-star",
    "country": "CA",
    "countryLabel": "Canada",
    "name": "$1, 1954 “Devil's Face” — replacement *A/A",
    "en": "$1, 1954 “Devil's Face” — replacement *A/A",
    "yl": "1954 issue, BC-29",
    "yr": 1954,
    "denom": 1,
    "denomLabel": "$1",
    "type": "Canada",
    "seal": null,
    "sig": "As the regular Devil's Face $1, Beattie–Coyne, with asterisk replacement prefix *A/A before the serial",
    "feat": "As the regular Devil's Face $1, Beattie–Coyne, with asterisk replacement prefix *A/A before the serial",
    "star": true,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        784,
        1020
      ],
      "l": [
        2220,
        2220
      ],
      "a": [
        3240,
        4950
      ]
    },
    "cur": "CAD",
    "sym": "CA$",
    "fx": 0.701,
    "basis": "Coins and Canada, 1954 Devil's Face $1, updated 18 Oct 2026. Verified replacement-note price table.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "ca-2-1954df",
    "country": "CA",
    "countryLabel": "Canada",
    "name": "$2, 1954 “Devil's Face”",
    "en": "$2, 1954 “Devil's Face”",
    "yl": "1954 issue, BC-30",
    "yr": 1954,
    "denom": 2,
    "denomLabel": "$2",
    "type": "Canada",
    "seal": null,
    "sig": "QEII “Devil's Face”; St-François River / Richmond, Quebec scene on back; Beattie–Coyne, regular prefixes",
    "feat": "QEII “Devil's Face”; St-François River / Richmond, Quebec scene on back; Beattie–Coyne, regular prefixes",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        33,
        49
      ],
      "l": [
        141,
        141
      ],
      "a": [
        244,
        436
      ]
    },
    "cur": "CAD",
    "sym": "CA$",
    "fx": 0.701,
    "basis": "Coins and Canada, 1954 Devil's Face $2, updated 18 Oct 2026.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "ca-2-1954df-star",
    "country": "CA",
    "countryLabel": "Canada",
    "name": "$2, 1954 “Devil's Face” — replacement *A/B",
    "en": "$2, 1954 “Devil's Face” — replacement *A/B",
    "yl": "1954 issue, BC-30",
    "yr": 1954,
    "denom": 2,
    "denomLabel": "$2",
    "type": "Canada",
    "seal": null,
    "sig": "As the regular Devil's Face $2, Beattie–Coyne, with asterisk replacement prefix *A/B",
    "feat": "As the regular Devil's Face $2, Beattie–Coyne, with asterisk replacement prefix *A/B",
    "star": true,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        1280,
        1800
      ],
      "l": [
        4280,
        4280
      ],
      "a": [
        6700,
        9600
      ]
    },
    "cur": "CAD",
    "sym": "CA$",
    "fx": 0.701,
    "basis": "Coins and Canada, 1954 Devil's Face $2, updated 18 Oct 2026. Verified replacement-note price table.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "ca-5-1954df",
    "country": "CA",
    "countryLabel": "Canada",
    "name": "$5, 1954 “Devil's Face”",
    "en": "$5, 1954 “Devil's Face”",
    "yl": "1954 issue, BC-31",
    "yr": 1954,
    "denom": 5,
    "denomLabel": "$5",
    "type": "Canada",
    "seal": null,
    "sig": "QEII “Devil's Face”; Otter Falls, Aishihik River (Yukon) on back; Beattie–Coyne, regular prefixes",
    "feat": "QEII “Devil's Face”; Otter Falls, Aishihik River (Yukon) on back; Beattie–Coyne, regular prefixes",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        48,
        60
      ],
      "l": [
        171,
        171
      ],
      "a": [
        309,
        503
      ]
    },
    "cur": "CAD",
    "sym": "CA$",
    "fx": 0.701,
    "basis": "Coins and Canada, 1954 Devil's Face $5, updated 18 Oct 2026.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "ca-5-1954df-star",
    "country": "CA",
    "countryLabel": "Canada",
    "name": "$5, 1954 “Devil's Face” — replacement *A/C",
    "en": "$5, 1954 “Devil's Face” — replacement *A/C",
    "yl": "1954 issue, BC-31",
    "yr": 1954,
    "denom": 5,
    "denomLabel": "$5",
    "type": "Canada",
    "seal": null,
    "sig": "As the regular Devil's Face $5, Beattie–Coyne, with asterisk replacement prefix *A/C",
    "feat": "As the regular Devil's Face $5, Beattie–Coyne, with asterisk replacement prefix *A/C",
    "star": true,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        2940,
        4200
      ],
      "l": [
        8600,
        8600
      ],
      "a": [
        13500,
        21200
      ]
    },
    "cur": "CAD",
    "sym": "CA$",
    "fx": 0.701,
    "basis": "Coins and Canada, 1954 Devil's Face $5, updated 18 Oct 2026. Verified replacement-note price table.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "ca-10-1954df",
    "country": "CA",
    "countryLabel": "Canada",
    "name": "$10, 1954 “Devil's Face”",
    "en": "$10, 1954 “Devil's Face”",
    "yl": "1954 issue, BC-32",
    "yr": 1954,
    "denom": 10,
    "denomLabel": "$10",
    "type": "Canada",
    "seal": null,
    "sig": "QEII “Devil's Face”; purple; Emerald Lake / Mount Burgess, Yoho NP on back; Beattie–Coyne, regular prefixes",
    "feat": "QEII “Devil's Face”; purple; Emerald Lake / Mount Burgess, Yoho NP on back; Beattie–Coyne, regular prefixes",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        29,
        45
      ],
      "l": [
        118,
        118
      ],
      "a": [
        250,
        478
      ]
    },
    "cur": "CAD",
    "sym": "CA$",
    "fx": 0.701,
    "basis": "Coins and Canada, 1954 Devil's Face $10, updated 18 Oct 2026.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "ca-20-1954df",
    "country": "CA",
    "countryLabel": "Canada",
    "name": "$20, 1954 “Devil's Face”",
    "en": "$20, 1954 “Devil's Face”",
    "yl": "1954 issue, BC-33",
    "yr": 1954,
    "denom": 20,
    "denomLabel": "$20",
    "type": "Canada",
    "seal": null,
    "sig": "QEII “Devil's Face”; Laurentians in winter scene on back; Beattie–Coyne, regular prefixes",
    "feat": "QEII “Devil's Face”; Laurentians in winter scene on back; Beattie–Coyne, regular prefixes",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        41,
        60
      ],
      "l": [
        157,
        157
      ],
      "a": [
        276,
        476
      ]
    },
    "cur": "CAD",
    "sym": "CA$",
    "fx": 0.701,
    "basis": "Coins and Canada, 1954 Devil's Face $20, updated 18 Oct 2026.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "ca-5-1954mod",
    "country": "CA",
    "countryLabel": "Canada",
    "name": "$5, 1954 Modified Portrait",
    "en": "$5, 1954 Modified Portrait",
    "yl": "1954 issue, BC-39",
    "yr": 1954,
    "denom": 5,
    "denomLabel": "$5",
    "type": "Canada",
    "seal": null,
    "sig": "QEII with the modified (re-engraved) portrait — NO Devil's Face; same Otter Falls back as the Devil's Face $5; Beattie–Rasminsky, regular prefixes. Circulated examples are near face value — the key contrast with Devil's Face",
    "feat": "QEII with the modified (re-engraved) portrait — NO Devil's Face; same Otter Falls back as the Devil's Face $5; Beattie–Rasminsky, regular prefixes. Circulated examples are near face value — the key contrast with Devil's Face",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        7,
        10
      ],
      "l": [
        32,
        32
      ],
      "a": [
        41,
        78
      ]
    },
    "cur": "CAD",
    "sym": "CA$",
    "fx": 0.701,
    "basis": "Coins and Canada, 1954 Modified Portrait $5, updated 21 Oct 2026.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "ca-2-1974",
    "country": "CA",
    "countryLabel": "Canada",
    "name": "$2, 1974 Scenes of Canada",
    "en": "$2, 1974 Scenes of Canada",
    "yl": "Scenes of Canada, BC-47a",
    "yr": 1974,
    "denom": 2,
    "denomLabel": "$2",
    "type": "Canada",
    "seal": null,
    "sig": "QEII; Inuit hunting scene, Pond Inlet (Baffin Island) on back; Lawson–Bouey, regular prefixes. Circulated = face value",
    "feat": "QEII; Inuit hunting scene, Pond Inlet (Baffin Island) on back; Lawson–Bouey, regular prefixes. Circulated = face value",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        2,
        2
      ],
      "l": [
        6,
        6
      ],
      "a": [
        9,
        30
      ]
    },
    "cur": "CAD",
    "sym": "CA$",
    "fx": 0.701,
    "basis": "Coins and Canada, 1969–1975 $2, updated 8 Nov 2026.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "ca-2-1974-star",
    "country": "CA",
    "countryLabel": "Canada",
    "name": "$2, 1974 Scenes of Canada — replacement *BA",
    "en": "$2, 1974 Scenes of Canada — replacement *BA",
    "yl": "Scenes of Canada, BC-47a",
    "yr": 1974,
    "denom": 2,
    "denomLabel": "$2",
    "type": "Canada",
    "seal": null,
    "sig": "As the regular 1974 $2, Lawson–Bouey, with asterisk replacement prefix *BA",
    "feat": "As the regular 1974 $2, Lawson–Bouey, with asterisk replacement prefix *BA",
    "star": true,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        6,
        8
      ],
      "l": [
        20,
        20
      ],
      "a": [
        38,
        65
      ]
    },
    "cur": "CAD",
    "sym": "CA$",
    "fx": 0.701,
    "basis": "Coins and Canada, 1969–1975 $2, updated 8 Nov 2026. Verified replacement-note price table.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "ca-5-1972",
    "country": "CA",
    "countryLabel": "Canada",
    "name": "$5, 1972 Scenes of Canada",
    "en": "$5, 1972 Scenes of Canada",
    "yl": "Scenes of Canada, BC-48",
    "yr": 1972,
    "denom": 5,
    "denomLabel": "$5",
    "type": "Canada",
    "seal": null,
    "sig": "Sir Wilfrid Laurier portrait; salmon seiner, Johnstone Strait on back; Lawson–Bouey, regular prefixes. Circulated at/near face value",
    "feat": "Sir Wilfrid Laurier portrait; salmon seiner, Johnstone Strait on back; Lawson–Bouey, regular prefixes. Circulated at/near face value",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        5,
        8
      ],
      "l": [
        16,
        16
      ],
      "a": [
        28,
        59
      ]
    },
    "cur": "CAD",
    "sym": "CA$",
    "fx": 0.701,
    "basis": "Coins and Canada, 1969–1975 $5, updated 8 Nov 2026.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "ca-10-1971",
    "country": "CA",
    "countryLabel": "Canada",
    "name": "$10, 1971 Scenes of Canada",
    "en": "$10, 1971 Scenes of Canada",
    "yl": "Scenes of Canada, BC-49",
    "yr": 1971,
    "denom": 10,
    "denomLabel": "$10",
    "type": "Canada",
    "seal": null,
    "sig": "Sir John A. Macdonald portrait; Polymer Corporation, Sarnia on back; Crow–Bouey, regular prefixes. Circulated = face value",
    "feat": "Sir John A. Macdonald portrait; Polymer Corporation, Sarnia on back; Crow–Bouey, regular prefixes. Circulated = face value",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        10,
        10
      ],
      "l": [
        15,
        15
      ],
      "a": [
        29,
        64
      ]
    },
    "cur": "CAD",
    "sym": "CA$",
    "fx": 0.701,
    "basis": "Coins and Canada, 1969–1975 $10, updated 8 Nov 2026.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "ca-2-1986",
    "country": "CA",
    "countryLabel": "Canada",
    "name": "$2, 1986 Birds of Canada",
    "en": "$2, 1986 Birds of Canada",
    "yl": "Birds of Canada, BC-55",
    "yr": 1986,
    "denom": 2,
    "denomLabel": "$2",
    "type": "Canada",
    "seal": null,
    "sig": "QEII; terracotta / warm orange-brown; two American robins on back; Thiessen–Crow, regular prefixes. Circulated = face value",
    "feat": "QEII; terracotta / warm orange-brown; two American robins on back; Thiessen–Crow, regular prefixes. Circulated = face value",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        2,
        2
      ],
      "l": [
        2.7,
        2.7
      ],
      "a": [
        8,
        25
      ]
    },
    "cur": "CAD",
    "sym": "CA$",
    "fx": 0.701,
    "basis": "Coins and Canada, 1986–1991 $2, updated 15 Aug 2026.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "ca-2-1986-brx",
    "country": "CA",
    "countryLabel": "Canada",
    "name": "$2, 1986 Birds of Canada — replacement BRX",
    "en": "$2, 1986 Birds of Canada — replacement BRX",
    "yl": "Birds of Canada, BC-55",
    "yr": 1986,
    "denom": 2,
    "denomLabel": "$2",
    "type": "Canada",
    "seal": null,
    "sig": "As the regular 1986 $2, Bonin–Thiessen, replacement prefix BRX 3520000–3579999",
    "feat": "As the regular 1986 $2, Bonin–Thiessen, replacement prefix BRX 3520000–3579999",
    "star": true,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        6,
        9
      ],
      "l": [
        29,
        29
      ],
      "a": [
        59,
        70
      ]
    },
    "cur": "CAD",
    "sym": "CA$",
    "fx": 0.701,
    "basis": "Coins and Canada, 1986–1991 $2, updated 15 Aug 2026. Verified replacement-note price table.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "ca-5-1986",
    "country": "CA",
    "countryLabel": "Canada",
    "name": "$5, 1986 Birds of Canada",
    "en": "$5, 1986 Birds of Canada",
    "yl": "Birds of Canada, BC-56",
    "yr": 1986,
    "denom": 5,
    "denomLabel": "$5",
    "type": "Canada",
    "seal": null,
    "sig": "Sir Wilfrid Laurier; belted kingfisher on back; Thiessen–Crow, regular prefixes. Circulated = face value",
    "feat": "Sir Wilfrid Laurier; belted kingfisher on back; Thiessen–Crow, regular prefixes. Circulated = face value",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        5,
        5
      ],
      "l": [
        7,
        7
      ],
      "a": [
        14,
        30
      ]
    },
    "cur": "CAD",
    "sym": "CA$",
    "fx": 0.701,
    "basis": "Coins and Canada, 1986–1991 $5, updated 15 Aug 2026.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "ca-10-1989",
    "country": "CA",
    "countryLabel": "Canada",
    "name": "$10, 1989 Birds of Canada",
    "en": "$10, 1989 Birds of Canada",
    "yl": "Birds of Canada, BC-57",
    "yr": 1989,
    "denom": 10,
    "denomLabel": "$10",
    "type": "Canada",
    "seal": null,
    "sig": "Sir John A. Macdonald; osprey in flight on back; Bonin–Thiessen, regular prefixes. Circulated = face value",
    "feat": "Sir John A. Macdonald; osprey in flight on back; Bonin–Thiessen, regular prefixes. Circulated = face value",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        10,
        10
      ],
      "l": [
        15,
        15
      ],
      "a": [
        20,
        39
      ]
    },
    "cur": "CAD",
    "sym": "CA$",
    "fx": 0.701,
    "basis": "Coins and Canada, 1986–1991 $10, updated 15 Aug 2026.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "ca-10-frontier-rep",
    "country": "CA",
    "countryLabel": "Canada",
    "name": "$10, 2011–2013 Frontier (polymer) — sheet replacement",
    "en": "$10, 2011–2013 Frontier (polymer) — sheet replacement",
    "yl": "Frontier series, 2011–2013",
    "yr": 2011,
    "denom": 10,
    "denomLabel": "$10",
    "type": "Canada",
    "seal": null,
    "sig": "Polymer, transparent window; Macdonald portrait; Macklem–Carney signatures; sheet replacement notes (ranges incl. FEW/FEY). A regular Frontier $10 circulated is face value — only the replacement carries a premium",
    "feat": "Polymer, transparent window; Macdonald portrait; Macklem–Carney signatures; sheet replacement notes (ranges incl. FEW/FEY). A regular Frontier $10 circulated is face value — only the replacement carries a premium",
    "star": true,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        10,
        10
      ],
      "l": [
        20,
        20
      ],
      "a": [
        59,
        92
      ]
    },
    "cur": "CAD",
    "sym": "CA$",
    "fx": 0.701,
    "basis": "Coins and Canada, 2011–2026 $10, accessed 2 Dec 2026. Verified replacement-note price table.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "ca-1-1937-ladder",
    "country": "CA",
    "countryLabel": "Canada",
    "name": "$1, 1937 — ladder serial number",
    "en": "$1, 1937 — ladder serial number",
    "yl": "1937 issue, BC-21",
    "yr": 1937,
    "denom": 1,
    "denomLabel": "$1",
    "type": "Canada",
    "seal": null,
    "sig": "As the regular 1937 $1 (George VI, Coyne–Towers), but with a ladder serial number (e.g. 1234567 / 7654321). Special-serial premium over the regular note",
    "feat": "As the regular 1937 $1 (George VI, Coyne–Towers), but with a ladder serial number (e.g. 1234567 / 7654321). Special-serial premium over the regular note",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        160,
        250
      ],
      "l": [
        500,
        500
      ],
      "a": [
        630,
        630
      ]
    },
    "cur": "CAD",
    "sym": "CA$",
    "fx": 0.701,
    "basis": "Coins and Canada, Special serial numbers — Ladders, 1937, accessed 2 Dec 2026.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "au-10s-1952",
    "country": "AU",
    "countryLabel": "Australia",
    "name": "10 shillings, 1952, Coombs/Wilson (R15)",
    "en": "10 shillings, 1952, Coombs/Wilson (R15)",
    "yl": "Pre-decimal, 1952",
    "yr": 1952,
    "denom": 10,
    "denomLabel": "10s",
    "type": "Australia",
    "seal": null,
    "sig": "Pre-decimal paper; Matthew Flinders portrait / Parliament House reverse; Coombs/Wilson; mid-range prefixes A/76–B/48",
    "feat": "Pre-decimal paper; Matthew Flinders portrait / Parliament House reverse; Coombs/Wilson; mid-range prefixes A/76–B/48",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        68,
        145
      ],
      "l": [
        410,
        410
      ],
      "a": [
        772,
        772
      ]
    },
    "cur": "AUD",
    "sym": "AU$",
    "fx": 0.6633,
    "basis": "Klazzik, Australian Ten Shillings Banknote Price Guide (R15 table), accessed 2 Dec 2026 via indexed guide tables.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "au-1-1961",
    "country": "AU",
    "countryLabel": "Australia",
    "name": "£1, 1961, Coombs/Wilson, emerald-green back (R34b)",
    "en": "£1, 1961, Coombs/Wilson, emerald-green back (R34b)",
    "yl": "Pre-decimal, 1961",
    "yr": 1961,
    "denom": 1,
    "denomLabel": "£1",
    "type": "Australia",
    "seal": null,
    "sig": "Pre-decimal paper; QEII portrait; emerald-green reverse (vs dark-green R34a); Reserve Bank of Australia title; Coombs/Wilson",
    "feat": "Pre-decimal paper; QEII portrait; emerald-green reverse (vs dark-green R34a); Reserve Bank of Australia title; Coombs/Wilson",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        14,
        29
      ],
      "l": [
        121,
        121
      ],
      "a": [
        169,
        169
      ]
    },
    "cur": "AUD",
    "sym": "AU$",
    "fx": 0.6633,
    "basis": "Klazzik, Australian One Pound Banknote Price Guide (R34b table).",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "au-5-1960",
    "country": "AU",
    "countryLabel": "Australia",
    "name": "£5, 1960, Coombs/Wilson (R50)",
    "en": "£5, 1960, Coombs/Wilson (R50)",
    "yl": "Pre-decimal, 1960",
    "yr": 1960,
    "denom": 5,
    "denomLabel": "£5",
    "type": "Australia",
    "seal": null,
    "sig": "Pre-decimal paper; Sir John Franklin portrait; Reserve Bank of Australia title; Coombs/Wilson; prefixes TB/42–TD/08",
    "feat": "Pre-decimal paper; Sir John Franklin portrait; Reserve Bank of Australia title; Coombs/Wilson; prefixes TB/42–TD/08",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        29,
        63
      ],
      "l": [
        265,
        265
      ],
      "a": [
        483,
        483
      ]
    },
    "cur": "AUD",
    "sym": "AU$",
    "fx": 0.6633,
    "basis": "Klazzik, Australian Five Pounds Banknote Price Guide (R50 table).",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "au-10-1960",
    "country": "AU",
    "countryLabel": "Australia",
    "name": "£10, 1960, Coombs/Wilson, Reserve Bank (R63)",
    "en": "£10, 1960, Coombs/Wilson, Reserve Bank (R63)",
    "yl": "Pre-decimal, 1960",
    "yr": 1960,
    "denom": 10,
    "denomLabel": "£10",
    "type": "Australia",
    "seal": null,
    "sig": "Pre-decimal paper; Governor Arthur Phillip portrait; reverse allegorical figure, industry/science; Coombs/Wilson; Reserve prefixes WA29–WA61",
    "feat": "Pre-decimal paper; Governor Arthur Phillip portrait; reverse allegorical figure, industry/science; Coombs/Wilson; Reserve prefixes WA29–WA61",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        99,
        279
      ],
      "l": [
        718,
        718
      ],
      "a": [
        800,
        800
      ]
    },
    "cur": "AUD",
    "sym": "AU$",
    "fx": 0.6633,
    "basis": "Coins and Australia, Ten pounds 1954–1966 price guide (certified-auction averages).",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "au-1-1966",
    "country": "AU",
    "countryLabel": "Australia",
    "name": "$1, 1966, Coombs/Wilson (R71) — regular",
    "en": "$1, 1966, Coombs/Wilson (R71) — regular",
    "yl": "Decimal, first issue, 1966",
    "yr": 1966,
    "denom": 1,
    "denomLabel": "$1",
    "type": "Australia",
    "seal": null,
    "sig": "Decimal paper, first issue; QEII portrait; brown/orange; Coombs/Wilson; first prefix AAA",
    "feat": "Decimal paper, first issue; QEII portrait; brown/orange; Coombs/Wilson; first prefix AAA",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        12,
        19
      ],
      "l": [
        63,
        63
      ],
      "a": [
        116,
        116
      ]
    },
    "cur": "AUD",
    "sym": "AU$",
    "fx": 0.6633,
    "basis": "Klazzik, Australian One Dollar Banknote Price Guide (R71 table).",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "au-1-1966-star",
    "country": "AU",
    "countryLabel": "Australia",
    "name": "$1, 1966, Coombs/Wilson — star/replacement (R71S)",
    "en": "$1, 1966, Coombs/Wilson — star/replacement (R71S)",
    "yl": "Decimal, first issue, 1966",
    "yr": 1966,
    "denom": 1,
    "denomLabel": "$1",
    "type": "Australia",
    "seal": null,
    "sig": "As the regular 1966 $1, but with a star/asterisk in the serial; mid-range star prefixes ZAB–ZAE (first ZAA, last ZAF)",
    "feat": "As the regular 1966 $1, but with a star/asterisk in the serial; mid-range star prefixes ZAB–ZAE (first ZAA, last ZAF)",
    "star": true,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        555,
        1110
      ],
      "l": [
        3570,
        3570
      ],
      "a": [
        4584,
        4584
      ]
    },
    "cur": "AUD",
    "sym": "AU$",
    "fx": 0.6633,
    "basis": "Klazzik, One Dollar guide (R71S table). Verified star-note price table.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "au-2-1966",
    "country": "AU",
    "countryLabel": "Australia",
    "name": "$2, 1966, Coombs/Wilson (R81) — regular",
    "en": "$2, 1966, Coombs/Wilson (R81) — regular",
    "yl": "Decimal, first issue, 1966",
    "yr": 1966,
    "denom": 2,
    "denomLabel": "$2",
    "type": "Australia",
    "seal": null,
    "sig": "Decimal paper, first issue; John Macarthur / William Farrer; Coombs/Wilson; first prefix FAA",
    "feat": "Decimal paper, first issue; John Macarthur / William Farrer; Coombs/Wilson; first prefix FAA",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        10,
        17
      ],
      "l": [
        53,
        53
      ],
      "a": [
        116,
        116
      ]
    },
    "cur": "AUD",
    "sym": "AU$",
    "fx": 0.6633,
    "basis": "Klazzik, Australian Two Dollar Banknote Price Guide (R81 table).",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "au-2-1966-star",
    "country": "AU",
    "countryLabel": "Australia",
    "name": "$2, 1966, Coombs/Wilson — star/replacement (R81S)",
    "en": "$2, 1966, Coombs/Wilson — star/replacement (R81S)",
    "yl": "Decimal, first issue, 1966",
    "yr": 1966,
    "denom": 2,
    "denomLabel": "$2",
    "type": "Australia",
    "seal": null,
    "sig": "As the regular 1966 $2, but with a star/asterisk in the serial; mid-range star prefixes ZFB–ZFG",
    "feat": "As the regular 1966 $2, but with a star/asterisk in the serial; mid-range star prefixes ZFB–ZFG",
    "star": true,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        603,
        1327
      ],
      "l": [
        4101,
        4101
      ],
      "a": [
        5308,
        5308
      ]
    },
    "cur": "AUD",
    "sym": "AU$",
    "fx": 0.6633,
    "basis": "Klazzik, Two Dollar guide (R81S table). Verified star-note price table.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "au-5-1967",
    "country": "AU",
    "countryLabel": "Australia",
    "name": "$5, 1967, Coombs/Randall (R202) — regular",
    "en": "$5, 1967, Coombs/Randall (R202) — regular",
    "yl": "Decimal, first $5, 1967",
    "yr": 1967,
    "denom": 5,
    "denomLabel": "$5",
    "type": "Australia",
    "seal": null,
    "sig": "Decimal paper, first $5; Sir Joseph Banks / Caroline Chisholm; Coombs/Randall; first prefix NAA",
    "feat": "Decimal paper, first $5; Sir Joseph Banks / Caroline Chisholm; Coombs/Randall; first prefix NAA",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        43,
        82
      ],
      "l": [
        222,
        222
      ],
      "a": [
        362,
        362
      ]
    },
    "cur": "AUD",
    "sym": "AU$",
    "fx": 0.6633,
    "basis": "Klazzik, Australian Five Dollar Banknote Price Guide (R202 table).",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "au-5-1967-star",
    "country": "AU",
    "countryLabel": "Australia",
    "name": "$5, 1967, Coombs/Randall — star/replacement (R202S)",
    "en": "$5, 1967, Coombs/Randall — star/replacement (R202S)",
    "yl": "Decimal, first $5, 1967",
    "yr": 1967,
    "denom": 5,
    "denomLabel": "$5",
    "type": "Australia",
    "seal": null,
    "sig": "As the regular 1967 $5, but with a star/asterisk in the serial; mid-range star prefix ZNB (first ZNA, last ZNC)",
    "feat": "As the regular 1967 $5, but with a star/asterisk in the serial; mid-range star prefix ZNB (first ZNA, last ZNC)",
    "star": true,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        1689,
        3378
      ],
      "l": [
        9891,
        9891
      ],
      "a": [
        12786,
        12786
      ]
    },
    "cur": "AUD",
    "sym": "AU$",
    "fx": 0.6633,
    "basis": "Klazzik, Five Dollar guide (R202S table). Verified star-note price table.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "au-10-1966",
    "country": "AU",
    "countryLabel": "Australia",
    "name": "$10, 1966, Coombs/Wilson (R301) — regular",
    "en": "$10, 1966, Coombs/Wilson (R301) — regular",
    "yl": "Decimal, first issue, 1966",
    "yr": 1966,
    "denom": 10,
    "denomLabel": "$10",
    "type": "Australia",
    "seal": null,
    "sig": "Decimal paper, first issue; Francis Greenway / Henry Lawson; Coombs/Wilson; first prefix SAA. Forged Coombs/Wilson $10s are known — check weatherboard-house lines, top-right reverse",
    "feat": "Decimal paper, first issue; Francis Greenway / Henry Lawson; Coombs/Wilson; first prefix SAA. Forged Coombs/Wilson $10s are known — check weatherboard-house lines, top-right reverse",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        17,
        24
      ],
      "l": [
        72,
        72
      ],
      "a": [
        125,
        125
      ]
    },
    "cur": "AUD",
    "sym": "AU$",
    "fx": 0.6633,
    "basis": "Klazzik, Australian Ten Dollar Banknote Price Guide (R301 table).",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "au-10-1966-star",
    "country": "AU",
    "countryLabel": "Australia",
    "name": "$10, 1966, Coombs/Wilson — star/replacement (R301S)",
    "en": "$10, 1966, Coombs/Wilson — star/replacement (R301S)",
    "yl": "Decimal, first issue, 1966",
    "yr": 1966,
    "denom": 10,
    "denomLabel": "$10",
    "type": "Australia",
    "seal": null,
    "sig": "As the regular 1966 $10, but with a star/asterisk in the serial; mid-range star prefixes ZSB–ZSC (first ZSA, last ZSD)",
    "feat": "As the regular 1966 $10, but with a star/asterisk in the serial; mid-range star prefixes ZSB–ZSC (first ZSA, last ZSD)",
    "star": true,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        555,
        1110
      ],
      "l": [
        4343,
        4343
      ],
      "a": [
        6128,
        6128
      ]
    },
    "cur": "AUD",
    "sym": "AU$",
    "fx": 0.6633,
    "basis": "Klazzik, Ten Dollar guide (R301S table). Verified star-note price table.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "au-20-1966",
    "country": "AU",
    "countryLabel": "Australia",
    "name": "$20, 1966, Coombs/Wilson (R401) — regular",
    "en": "$20, 1966, Coombs/Wilson (R401) — regular",
    "yl": "Decimal, first issue, 1966",
    "yr": 1966,
    "denom": 20,
    "denomLabel": "$20",
    "type": "Australia",
    "seal": null,
    "sig": "Decimal paper, first issue; Kingsford Smith / Hargrave; Coombs/Wilson; first prefix XAA",
    "feat": "Decimal paper, first issue; Kingsford Smith / Hargrave; Coombs/Wilson; first prefix XAA",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        27,
        39
      ],
      "l": [
        82,
        82
      ],
      "a": [
        145,
        145
      ]
    },
    "cur": "AUD",
    "sym": "AU$",
    "fx": 0.6633,
    "basis": "Klazzik, Australian Twenty Dollar Banknote Price Guide (R401 table).",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "au-20-1967",
    "country": "AU",
    "countryLabel": "Australia",
    "name": "$20, 1967, Coombs/Randall (R402) — regular",
    "en": "$20, 1967, Coombs/Randall (R402) — regular",
    "yl": "Decimal, 1967",
    "yr": 1967,
    "denom": 20,
    "denomLabel": "$20",
    "type": "Australia",
    "seal": null,
    "sig": "Decimal paper; same Kingsford Smith/Hargrave design as R401; Coombs/Randall — a short, scarce signature pairing, hence the large premium over R401",
    "feat": "Decimal paper; same Kingsford Smith/Hargrave design as R401; Coombs/Randall — a short, scarce signature pairing, hence the large premium over R401",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        338,
        965
      ],
      "l": [
        3522,
        3522
      ],
      "a": [
        5066,
        5066
      ]
    },
    "cur": "AUD",
    "sym": "AU$",
    "fx": 0.6633,
    "basis": "Klazzik, Twenty Dollar guide (R402 table).",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "au-50-1973",
    "country": "AU",
    "countryLabel": "Australia",
    "name": "$50, 1973, Phillips/Wheeler (R505) — regular",
    "en": "$50, 1973, Phillips/Wheeler (R505) — regular",
    "yl": "Decimal, first $50, 1973",
    "yr": 1973,
    "denom": 50,
    "denomLabel": "$50",
    "type": "Australia",
    "seal": null,
    "sig": "Decimal paper, first $50; Howard Florey / Ian Clunies Ross; Phillips/Wheeler; first prefix YAA, last YAU",
    "feat": "Decimal paper, first $50; Howard Florey / Ian Clunies Ross; Phillips/Wheeler; first prefix YAA, last YAU",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        77,
        121
      ],
      "l": [
        314,
        314
      ],
      "a": [
        410,
        410
      ]
    },
    "cur": "AUD",
    "sym": "AU$",
    "fx": 0.6633,
    "basis": "Klazzik, Australian Fifty Dollar Banknote Price Guide (R505 table).",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "au-100-1984",
    "country": "AU",
    "countryLabel": "Australia",
    "name": "$100, 1984, Johnston/Stone (R608) — regular",
    "en": "$100, 1984, Johnston/Stone (R608) — regular",
    "yl": "Decimal, first $100, 1984",
    "yr": 1984,
    "denom": 100,
    "denomLabel": "$100",
    "type": "Australia",
    "seal": null,
    "sig": "Decimal paper, first $100; Dame Nellie Melba / Sir John Monash; Johnston/Stone; first prefix ZAA, last ZCD",
    "feat": "Decimal paper, first $100; Dame Nellie Melba / Sir John Monash; Johnston/Stone; first prefix ZAA, last ZCD",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        106,
        135
      ],
      "l": [
        232,
        232
      ],
      "a": [
        338,
        338
      ]
    },
    "cur": "AUD",
    "sym": "AU$",
    "fx": 0.6633,
    "basis": "Klazzik, Australian One Hundred Dollar Banknote Price Guide (R608 table).",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "au-10-1988a",
    "country": "AU",
    "countryLabel": "Australia",
    "name": "$10, 1988, Bicentennial polymer — 1st circulating issue (R310a)",
    "en": "$10, 1988, Bicentennial polymer — 1st circulating issue (R310a)",
    "yl": "Bicentennial polymer, 1988",
    "yr": 1988,
    "denom": 10,
    "denomLabel": "$10",
    "type": "Australia",
    "seal": null,
    "sig": "World's first polymer banknote; Captain Cook OVD; Johnston/Fraser; prefixes AB10–AB33, 3rd/4th serial numerals 93, 94 or 96; recalled issue",
    "feat": "World's first polymer banknote; Captain Cook OVD; Johnston/Fraser; prefixes AB10–AB33, 3rd/4th serial numerals 93, 94 or 96; recalled issue",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        14,
        19
      ],
      "l": [
        48,
        48
      ],
      "a": [
        72,
        72
      ]
    },
    "cur": "AUD",
    "sym": "AU$",
    "fx": 0.6633,
    "basis": "Klazzik, Ten Dollar guide (R310a table) + 1988 $10 identification guide.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "au-10-1988b",
    "country": "AU",
    "countryLabel": "Australia",
    "name": "$10, 1988, Bicentennial polymer — 2nd/reissue (R310b)",
    "en": "$10, 1988, Bicentennial polymer — 2nd/reissue (R310b)",
    "yl": "Bicentennial polymer, 1988",
    "yr": 1988,
    "denom": 10,
    "denomLabel": "$10",
    "type": "Australia",
    "seal": null,
    "sig": "As R310a, but reissue: prefixes AB10–AB57, 3rd/4th serial numerals normal/random (not 93/94/96); no date overprint",
    "feat": "As R310a, but reissue: prefixes AB10–AB57, 3rd/4th serial numerals normal/random (not 93/94/96); no date overprint",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        12,
        14
      ],
      "l": [
        39,
        39
      ],
      "a": [
        63,
        63
      ]
    },
    "cur": "AUD",
    "sym": "AU$",
    "fx": 0.6633,
    "basis": "Klazzik, Ten Dollar guide (R310b table).",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "au-5-1992",
    "country": "AU",
    "countryLabel": "Australia",
    "name": "$5, 1992, Fraser/Cole — first polymer $5 (R214)",
    "en": "$5, 1992, Fraser/Cole — first polymer $5 (R214)",
    "yl": "Polymer, 1992",
    "yr": 1992,
    "denom": 5,
    "denomLabel": "$5",
    "type": "Australia",
    "seal": null,
    "sig": "First polymer $5; QEII / Parliament House; Fraser/Cole; first polymer prefix AA00; medium-to-dark green serial (the pale-green serial R214i is a separate, dearer variety)",
    "feat": "First polymer $5; QEII / Parliament House; Fraser/Cole; first polymer prefix AA00; medium-to-dark green serial (the pale-green serial R214i is a separate, dearer variety)",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        8,
        12
      ],
      "l": [
        34,
        34
      ],
      "a": [
        48,
        48
      ]
    },
    "cur": "AUD",
    "sym": "AU$",
    "fx": 0.6633,
    "basis": "Klazzik, Five Dollar guide (R214 table).",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "au-100-1996",
    "country": "AU",
    "countryLabel": "Australia",
    "name": "$100, 1996, Fraser/Evans — first polymer $100, first prefix AA96",
    "en": "$100, 1996, Fraser/Evans — first polymer $100, first prefix AA96",
    "yl": "Polymer, 1996",
    "yr": 1996,
    "denom": 100,
    "denomLabel": "$100",
    "type": "Australia",
    "seal": null,
    "sig": "First polymer $100; Melba / Monash; Fraser/Evans; first prefix AA96 only (regular prefixes AB96–JJ96 are cheaper — essentially face value circulated)",
    "feat": "First polymer $100; Melba / Monash; Fraser/Evans; first prefix AA96 only (regular prefixes AB96–JJ96 are cheaper — essentially face value circulated)",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        100,
        117
      ],
      "l": [
        200,
        200
      ],
      "a": [
        250,
        250
      ]
    },
    "cur": "AUD",
    "sym": "AU$",
    "fx": 0.6633,
    "basis": "Coins and Australia, One hundred dollars 1996–2019 price guide (certified-auction averages, prefix AA96).",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "nz-10s-1934",
    "country": "NZ",
    "countryLabel": "New Zealand",
    "name": "10 shillings, Series 1, 1934 (P-154)",
    "en": "10 shillings, Series 1, 1934 (P-154)",
    "yl": "Series 1, 1 Aug 1934",
    "yr": 1934,
    "denom": 10,
    "denomLabel": "10s",
    "type": "New Zealand",
    "seal": null,
    "sig": "Red; Māori chief at right, kiwi at left; Lefeaux signature; Milford Sound / Mitre Peak reverse",
    "feat": "Red; Māori chief at right, kiwi at left; Lefeaux signature; Milford Sound / Mitre Peak reverse",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        184,
        184
      ],
      "l": null,
      "a": [
        7363,
        7363
      ]
    },
    "cur": "NZD",
    "sym": "NZ$",
    "fx": 0.5433,
    "basis": "PMG World Paper Money Price Guide via Planet Banknote, Sept 2026 (VG US$100, UNC US$4,000).",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "nz-10s-1940",
    "country": "NZ",
    "countryLabel": "New Zealand",
    "name": "10 shillings, Series 2, 1940–1955 (P-158a)",
    "en": "10 shillings, Series 2, 1940–1955 (P-158a)",
    "yl": "Series 2, 1940–1955",
    "yr": 1940,
    "denom": 10,
    "denomLabel": "10s",
    "type": "New Zealand",
    "seal": null,
    "sig": "Brown/red; Captain Cook at lower right, Treaty of Waitangi signing on back; Hanna signature; Māori-chief watermark",
    "feat": "Brown/red; Captain Cook at lower right, Treaty of Waitangi signing on back; Hanna signature; Māori-chief watermark",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        28,
        28
      ],
      "l": null,
      "a": [
        1104,
        1104
      ]
    },
    "cur": "NZD",
    "sym": "NZ$",
    "fx": 0.5433,
    "basis": "PMG via Planet Banknote, Sept 2026 (VG US$15, UNC US$600).",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "nz-10s-1955",
    "country": "NZ",
    "countryLabel": "New Zealand",
    "name": "10 shillings, Series 2, 1955–1956 (P-158b)",
    "en": "10 shillings, Series 2, 1955–1956 (P-158b)",
    "yl": "Series 2, 1955–1956",
    "yr": 1955,
    "denom": 10,
    "denomLabel": "10s",
    "type": "New Zealand",
    "seal": null,
    "sig": "As P-158a, Wilson signature (only ~1 year in office — scarcer)",
    "feat": "As P-158a, Wilson signature (only ~1 year in office — scarcer)",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        55,
        55
      ],
      "l": null,
      "a": [
        1841,
        1841
      ]
    },
    "cur": "NZD",
    "sym": "NZ$",
    "fx": 0.5433,
    "basis": "PMG via Planet Banknote, Sept 2026 (VG US$30, UNC US$1,000).",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "nz-10s-1960",
    "country": "NZ",
    "countryLabel": "New Zealand",
    "name": "10 shillings, Series 2, 1960–1967 (P-158d)",
    "en": "10 shillings, Series 2, 1960–1967 (P-158d)",
    "yl": "Series 2, 1960–1967",
    "yr": 1960,
    "denom": 10,
    "denomLabel": "10s",
    "type": "New Zealand",
    "seal": null,
    "sig": "As P-158a, Fleming signature, with security thread",
    "feat": "As P-158a, Fleming signature, with security thread",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        11,
        11
      ],
      "l": null,
      "a": [
        184,
        184
      ]
    },
    "cur": "NZD",
    "sym": "NZ$",
    "fx": 0.5433,
    "basis": "PMG via Planet Banknote, Sept 2026 (VG US$6, UNC US$100).",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "nz-1-1940",
    "country": "NZ",
    "countryLabel": "New Zealand",
    "name": "£1, Series 2, 1940–1967, Fleming with security thread (P-159d)",
    "en": "£1, Series 2, 1940–1967, Fleming with security thread (P-159d)",
    "yl": "Series 2, 1940–1967",
    "yr": 1940,
    "denom": 1,
    "denomLabel": "£1",
    "type": "New Zealand",
    "seal": null,
    "sig": "Blue/green; Captain Cook at lower right; Fleming signature; security thread from 1960",
    "feat": "Blue/green; Captain Cook at lower right; Fleming signature; security thread from 1960",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        24,
        57
      ],
      "l": [
        57,
        81
      ],
      "a": [
        81,
        81
      ]
    },
    "cur": "NZD",
    "sym": "NZ$",
    "fx": 0.5433,
    "basis": "Numista N#204075, Krause values in USD, accessed 2 Dec 2026.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "nz-5-1960",
    "country": "NZ",
    "countryLabel": "New Zealand",
    "name": "£5, Series 2, 1960–1967, Fleming with security thread (P-160d)",
    "en": "£5, Series 2, 1960–1967, Fleming with security thread (P-160d)",
    "yl": "Series 2, 1960–1967",
    "yr": 1960,
    "denom": 5,
    "denomLabel": "£5",
    "type": "New Zealand",
    "seal": null,
    "sig": "Blue; Captain Cook at right; Lake Pukaki / Mt Cook reverse; Fleming signature; security thread",
    "feat": "Blue; Captain Cook at right; Lake Pukaki / Mt Cook reverse; Fleming signature; security thread",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        202,
        230
      ],
      "l": null,
      "a": [
        359,
        460
      ]
    },
    "cur": "NZD",
    "sym": "NZ$",
    "fx": 0.5433,
    "basis": "RealBanknotes.com dealer listings, accessed 2 Dec 2026 (asking prices, not sold prices).",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "nz-10-1960",
    "country": "NZ",
    "countryLabel": "New Zealand",
    "name": "£10, Series 2, 1960–1967, Fleming with security thread (P-161d)",
    "en": "£10, Series 2, 1960–1967, Fleming with security thread (P-161d)",
    "yl": "Series 2, 1960–1967",
    "yr": 1960,
    "denom": 10,
    "denomLabel": "£10",
    "type": "New Zealand",
    "seal": null,
    "sig": "Brown/orange; Captain Cook at right; Fleming signature; security thread",
    "feat": "Brown/orange; Captain Cook at right; Fleming signature; security thread",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        440,
        440
      ],
      "l": null,
      "a": [
        589,
        670
      ]
    },
    "cur": "NZD",
    "sym": "NZ$",
    "fx": 0.5433,
    "basis": "Numista N#204074 past sales (Katz): XF US$238.85; UNC US$329.85–$363.97, plus buyer's premium.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "nz-d1-1967",
    "country": "NZ",
    "countryLabel": "New Zealand",
    "name": "$1, Series 3 (decimal), 1967–1968, Fleming (P-163a)",
    "en": "$1, Series 3 (decimal), 1967–1968, Fleming (P-163a)",
    "yl": "Series 3, 1967–1968",
    "yr": 1967,
    "denom": 1,
    "denomLabel": "$1",
    "type": "New Zealand",
    "seal": null,
    "sig": "Brown/orange paper; QEII at right, pied fantail on back; Fleming, Chief Cashier; Cook watermark; first prefix 0A",
    "feat": "Brown/orange paper; QEII at right, pied fantail on back; Fleming, Chief Cashier; Cook watermark; first prefix 0A",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        11,
        11
      ],
      "l": null,
      "a": [
        92,
        92
      ]
    },
    "cur": "NZD",
    "sym": "NZ$",
    "fx": 0.5433,
    "basis": "PMG via Planet Banknote, Sept 2026 (VG US$6, UNC US$50).",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "nz-d1-1981",
    "country": "NZ",
    "countryLabel": "New Zealand",
    "name": "$1, Series 3/4, 1981–1985, Hardie (P-169a)",
    "en": "$1, Series 3/4, 1981–1985, Hardie (P-169a)",
    "yl": "Series 3/4, 1981–1985",
    "yr": 1981,
    "denom": 1,
    "denomLabel": "$1",
    "type": "New Zealand",
    "seal": null,
    "sig": "Paper; QEII, fantail; Hardie, Chief Cashier; prefixes AAA–AGU. The replacement (star) variant P-169ar is a separate variety (UNC NZ$15 in source)",
    "feat": "Paper; QEII, fantail; Hardie, Chief Cashier; prefixes AAA–AGU. The replacement (star) variant P-169ar is a separate variety (UNC NZ$15 in source)",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        6,
        9
      ],
      "l": [
        11,
        11
      ],
      "a": [
        20,
        20
      ]
    },
    "cur": "NZD",
    "sym": "NZ$",
    "fx": 0.5433,
    "basis": "Numista N#206303, Krause values in USD, accessed 2 Dec 2026.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "nz-d2-1977",
    "country": "NZ",
    "countryLabel": "New Zealand",
    "name": "$2, Series 3/4, 1977–1981, Hardie (P-164d)",
    "en": "$2, Series 3/4, 1977–1981, Hardie (P-164d)",
    "yl": "Series 3/4, 1977–1981",
    "yr": 1977,
    "denom": 2,
    "denomLabel": "$2",
    "type": "New Zealand",
    "seal": null,
    "sig": "Purple paper; QEII at right, rifleman / mistletoe on back; Hardie; demonetised 11 Feb 1991",
    "feat": "Purple paper; QEII at right, rifleman / mistletoe on back; Hardie; demonetised 11 Feb 1991",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        8,
        8
      ],
      "l": null,
      "a": [
        35,
        35
      ]
    },
    "cur": "NZD",
    "sym": "NZ$",
    "fx": 0.5433,
    "basis": "Numista N#202549, Krause values in USD (VF US$4.30, UNC US$19).",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "nz-d10-1981",
    "country": "NZ",
    "countryLabel": "New Zealand",
    "name": "$10, Series 4, 1981, Hardie (P-172a)",
    "en": "$10, Series 4, 1981, Hardie (P-172a)",
    "yl": "Series 4, 1981",
    "yr": 1981,
    "denom": 10,
    "denomLabel": "$10",
    "type": "New Zealand",
    "seal": null,
    "sig": "Paper; QEII, kea on back; Hardie. (The specimen P-172s is not an issued note — do not use specimen prices)",
    "feat": "Paper; QEII, kea on back; Hardie. (The specimen P-172s is not an issued note — do not use specimen prices)",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        46,
        46
      ],
      "l": null,
      "a": [
        92,
        92
      ]
    },
    "cur": "NZD",
    "sym": "NZ$",
    "fx": 0.5433,
    "basis": "PMG via Planet Banknote, Sept 2026 (VF US$25, UNC US$50).",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "nz-d10-1990",
    "country": "NZ",
    "countryLabel": "New Zealand",
    "name": "$10, Commemorative, 1990 (P-176)",
    "en": "$10, Commemorative, 1990 (P-176)",
    "yl": "Sesquicentennial, 1990",
    "yr": 1990,
    "denom": 10,
    "denomLabel": "$10",
    "type": "New Zealand",
    "seal": null,
    "sig": "Treaty of Waitangi 1840–1990 commemorative; QEII + white heron; Brash; prefixes BBB/CCC/DDD; issued 11 Feb 1991",
    "feat": "Treaty of Waitangi 1840–1990 commemorative; QEII + white heron; Brash; prefixes BBB/CCC/DDD; issued 11 Feb 1991",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        22,
        22
      ],
      "l": [
        22,
        22
      ],
      "a": [
        66,
        66
      ]
    },
    "cur": "NZD",
    "sym": "NZ$",
    "fx": 0.5433,
    "basis": "Numista N#224290, Krause values in USD. PMG is lower (UNC US$25) — sources span NZ$28–66 UNC.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "nz-d10-1992",
    "country": "NZ",
    "countryLabel": "New Zealand",
    "name": "$10, Series 5, 1992–1998, paper, Kate Sheppard (P-178a)",
    "en": "$10, Series 5, 1992–1998, paper, Kate Sheppard (P-178a)",
    "yl": "Series 5, 1992–1998",
    "yr": 1992,
    "denom": 10,
    "denomLabel": "$10",
    "type": "New Zealand",
    "seal": null,
    "sig": "Blue/purple paper; Sheppard + white camellia front; GREEN ducks on back (vs blue ducks on the 1999 polymer); Brash; demonetised",
    "feat": "Blue/purple paper; Sheppard + white camellia front; GREEN ducks on back (vs blue ducks on the 1999 polymer); Brash; demonetised",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        16,
        16
      ],
      "l": null,
      "a": [
        24,
        92
      ]
    },
    "cur": "NZD",
    "sym": "NZ$",
    "fx": 0.5433,
    "basis": "Numista N#210515 and PMG via Planet Banknote, Sept 2026 — sources disagree; the UNC band spans both.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "nz-d20-1992",
    "country": "NZ",
    "countryLabel": "New Zealand",
    "name": "$20, Series 5, 1992, paper, QEII (P-179a)",
    "en": "$20, Series 5, 1992, paper, QEII (P-179a)",
    "yl": "Series 5, 1992",
    "yr": 1992,
    "denom": 20,
    "denomLabel": "$20",
    "type": "New Zealand",
    "seal": null,
    "sig": "Blue paper; QEII front, “blue mountain” reverse; Brash",
    "feat": "Blue paper; QEII front, “blue mountain” reverse; Brash",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": null,
      "l": null,
      "a": [
        66,
        66
      ]
    },
    "cur": "NZD",
    "sym": "NZ$",
    "fx": 0.5433,
    "basis": "Numista N#210527, Krause UNC US$36, accessed 2 Dec 2026. Only the UNC band was priced in source.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "nz-d20-1994",
    "country": "NZ",
    "countryLabel": "New Zealand",
    "name": "$20, Series 5, 1994–1999, paper, QEII (P-179, green mountain)",
    "en": "$20, Series 5, 1994–1999, paper, QEII (P-179, green mountain)",
    "yl": "Series 5, 1994–1999",
    "yr": 1994,
    "denom": 20,
    "denomLabel": "$20",
    "type": "New Zealand",
    "seal": null,
    "sig": "As the 1992 $20 but with the green mountain reverse; Brash; prefixes CY–HK",
    "feat": "As the 1992 $20 but with the green mountain reverse; Brash; prefixes CY–HK",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": null,
      "l": [
        22,
        22
      ],
      "a": [
        39,
        39
      ]
    },
    "cur": "NZD",
    "sym": "NZ$",
    "fx": 0.5433,
    "basis": "Numista N#210529, Krause values in USD (AU US$12, UNC US$21).",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "nz-d20-1999",
    "country": "NZ",
    "countryLabel": "New Zealand",
    "name": "$20, Series 6, 1999 polymer, Brash (P-187a)",
    "en": "$20, Series 6, 1999 polymer, Brash (P-187a)",
    "yl": "Series 6 polymer, 1999",
    "yr": 1999,
    "denom": 20,
    "denomLabel": "$20",
    "type": "New Zealand",
    "seal": null,
    "sig": "Polymer; QEII, blue mountain; Brash; prefixes AA99–GB99; issued 3 May 1999",
    "feat": "Polymer; QEII, blue mountain; Brash; prefixes AA99–GB99; issued 3 May 1999",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        35,
        35
      ],
      "l": null,
      "a": [
        61,
        61
      ]
    },
    "cur": "NZD",
    "sym": "NZ$",
    "fx": 0.5433,
    "basis": "Numista N#205277, Krause values in USD (VF US$19, UNC US$33).",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "nz-d10-1999",
    "country": "NZ",
    "countryLabel": "New Zealand",
    "name": "$10, Series 6, 1999 polymer, Brash (P-186a)",
    "en": "$10, Series 6, 1999 polymer, Brash (P-186a)",
    "yl": "Series 6 polymer, 1999",
    "yr": 1999,
    "denom": 10,
    "denomLabel": "$10",
    "type": "New Zealand",
    "seal": null,
    "sig": "Polymer; Sheppard + camellias front; BLUE ducks on back; Brash; prefixes AA99–DA99; issued 18 Oct 1999",
    "feat": "Polymer; Sheppard + camellias front; BLUE ducks on back; Brash; prefixes AA99–DA99; issued 18 Oct 1999",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        13,
        13
      ],
      "l": [
        18,
        18
      ],
      "a": [
        20,
        28
      ]
    },
    "cur": "NZD",
    "sym": "NZ$",
    "fx": 0.5433,
    "basis": "Numista N#205271 and PMG via Planet Banknote, Sept 2026.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "nz-d100-2016",
    "country": "NZ",
    "countryLabel": "New Zealand",
    "name": "$100, Series 7 “Brighter Money”, 2016 polymer, Wheeler (P-195)",
    "en": "$100, Series 7 “Brighter Money”, 2016 polymer, Wheeler (P-195)",
    "yl": "Series 7, 2016",
    "yr": 2016,
    "denom": 100,
    "denomLabel": "$100",
    "type": "New Zealand",
    "seal": null,
    "sig": "Polymer; Lord Rutherford front, takahe / mohua reverse; Wheeler; prefixes AA/AF–BK, serial starts 16; issued 16 May 2016. Circulated = face value only",
    "feat": "Polymer; Lord Rutherford front, takahe / mohua reverse; Wheeler; prefixes AA/AF–BK, serial starts 16; issued 16 May 2016. Circulated = face value only",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        100,
        100
      ],
      "l": [
        127,
        127
      ],
      "a": [
        142,
        142
      ]
    },
    "cur": "NZD",
    "sym": "NZ$",
    "fx": 0.5433,
    "basis": "Numista N#210559, The Banknote Book values in USD, accessed 2 Dec 2026.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "nz-d5-2015",
    "country": "NZ",
    "countryLabel": "New Zealand",
    "name": "$5, Series 7 “Brighter Money”, 2015 polymer (P-191)",
    "en": "$5, Series 7 “Brighter Money”, 2015 polymer (P-191)",
    "yl": "Series 7, 2015",
    "yr": 2015,
    "denom": 5,
    "denomLabel": "$5",
    "type": "New Zealand",
    "seal": null,
    "sig": "Polymer; Sir Edmund Hillary front; IBNS Banknote of the Year 2015; issued 12 Oct 2015. Circulated = face value only — included so a current note is never over-valued",
    "feat": "Polymer; Sir Edmund Hillary front; IBNS Banknote of the Year 2015; issued 12 Oct 2015. Circulated = face value only — included so a current note is never over-valued",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        5,
        5
      ],
      "l": null,
      "a": [
        17,
        17
      ]
    },
    "cur": "NZD",
    "sym": "NZ$",
    "fx": 0.5433,
    "basis": "PMG via Planet Banknote, Sept 2026 (UNC US$9).",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "nz-d10-2015",
    "country": "NZ",
    "countryLabel": "New Zealand",
    "name": "$10, Series 7 “Brighter Money”, 2015 polymer (P-192)",
    "en": "$10, Series 7 “Brighter Money”, 2015 polymer (P-192)",
    "yl": "Series 7, 2015",
    "yr": 2015,
    "denom": 10,
    "denomLabel": "$10",
    "type": "New Zealand",
    "seal": null,
    "sig": "Polymer; Kate Sheppard + camellias; issued 12 Oct 2015. Circulated = face value only",
    "feat": "Polymer; Kate Sheppard + camellias; issued 12 Oct 2015. Circulated = face value only",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        10,
        10
      ],
      "l": null,
      "a": [
        28,
        28
      ]
    },
    "cur": "NZD",
    "sym": "NZ$",
    "fx": 0.5433,
    "basis": "PMG via Planet Banknote, Sept 2026 (UNC US$15).",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "nz-err5",
    "country": "NZ",
    "countryLabel": "New Zealand",
    "name": "£5 — ERROR, diagonal gutter-fold (P-160)",
    "en": "£5 — ERROR, diagonal gutter-fold (P-160)",
    "yl": "Series 2, 1956–67, Fleming",
    "yr": 1956,
    "denom": 5,
    "denomLabel": "£5",
    "type": "New Zealand",
    "seal": null,
    "sig": "£5, Fleming, s/n 11J 104397, diagonal gutter fold disrupting the print — a single-note error",
    "feat": "£5, Fleming, s/n 11J 104397, diagonal gutter fold disrupting the print — a single-note error",
    "star": false,
    "expert": true,
    "faceValue": false,
    "gLocal": null,
    "cur": "NZD",
    "sym": "NZ$",
    "fx": 0.5433,
    "basis": "Mowbray Collectables Auction 35, Lot 536, 19 Sep 2025: this exact note realized NZ$1,000. Error notes are priced individually — never generalized.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "nz-errd5",
    "country": "NZ",
    "countryLabel": "New Zealand",
    "name": "$5 — ERROR, missing-serial (P-165c)",
    "en": "$5 — ERROR, missing-serial (P-165c)",
    "yl": "Series 4, 1975–77, Knight",
    "yr": 1975,
    "denom": 5,
    "denomLabel": "$5",
    "type": "New Zealand",
    "seal": null,
    "sig": "$5, Knight, s/n 142 032…, half of lower & full upper serial missing, 1.5 mm shift — a single-note error",
    "feat": "$5, Knight, s/n 142 032…, half of lower & full upper serial missing, 1.5 mm shift — a single-note error",
    "star": false,
    "expert": true,
    "faceValue": false,
    "gLocal": null,
    "cur": "NZD",
    "sym": "NZ$",
    "fx": 0.5433,
    "basis": "Mowbray Collectables Auction 35, Lot 538, 19 Sep 2025: this exact note realized NZ$210. Error notes are priced individually — never generalized.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "de-100-1970",
    "country": "DE",
    "countryLabel": "Germany — Deutsche Mark (Eurozone)",
    "name": "100 DM, Sebastian Münster, 1970 issue",
    "en": "100 DM, Sebastian Münster, 1970 issue",
    "yl": "BBk I/Ia, 1970 (P#34a)",
    "yr": 1970,
    "denom": 100,
    "denomLabel": "100 DM",
    "type": "Germany — Deutsche Mark (Eurozone)",
    "seal": null,
    "sig": "Cosmographer Sebastian Münster portrait; eagle reverse; “Freiheitsstrafe” penalty text; Klasen/Emminger signatures. The Bundesbank still exchanges DM at €1 = DM 1.95583 with no time limit — a 100 DM note is always worth at least €51.13",
    "feat": "Cosmographer Sebastian Münster portrait; eagle reverse; “Freiheitsstrafe” penalty text; Klasen/Emminger signatures. The Bundesbank still exchanges DM at €1 = DM 1.95583 with no time limit — a 100 DM note is always worth at least €51.13",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        52,
        52
      ],
      "l": [
        61,
        101
      ],
      "a": [
        129,
        129
      ]
    },
    "cur": "EUR",
    "sym": "€",
    "fx": 1.086,
    "basis": "Numista N#209176, citing Krause SCWPM; Katz Auction 121, 18 Apr 2024 (UNC sold $133.04).",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "de-100-1960",
    "country": "DE",
    "countryLabel": "Germany — Deutsche Mark (Eurozone)",
    "name": "100 DM, Sebastian Münster, 1960 “Zuchthaus” issue",
    "en": "100 DM, Sebastian Münster, 1960 “Zuchthaus” issue",
    "yl": "BBk I/Ia, 1960 (P#22)",
    "yr": 1960,
    "denom": 100,
    "denomLabel": "100 DM",
    "type": "Germany — Deutsche Mark (Eurozone)",
    "seal": null,
    "sig": "Same Münster design as 1970, but the reverse penalty text reads “Zuchthaus” (early issue, scarcer); Blessing/Troeger signatures. Exchange floor €51.13 applies",
    "feat": "Same Münster design as 1970, but the reverse penalty text reads “Zuchthaus” (early issue, scarcer); Blessing/Troeger signatures. Exchange floor €51.13 applies",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        40,
        40
      ],
      "l": [
        72,
        72
      ],
      "a": [
        117,
        179
      ]
    },
    "cur": "EUR",
    "sym": "€",
    "fx": 1.086,
    "basis": "Numista N#209176, citing Krause SCWPM; Katz UNC sales $127–$194 (Aug 2023–Mar 2024).",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "de-50-1970",
    "country": "DE",
    "countryLabel": "Germany — Deutsche Mark (Eurozone)",
    "name": "50 DM, Hans Urmiller / Holsten Gate, 1970 issue",
    "en": "50 DM, Hans Urmiller / Holsten Gate, 1970 issue",
    "yl": "BBk I/Ia, 1970 (P#33a)",
    "yr": 1970,
    "denom": 50,
    "denomLabel": "50 DM",
    "type": "Germany — Deutsche Mark (Eurozone)",
    "seal": null,
    "sig": "Portrait of Hans Urmiller with his son; Holsten Gate, Lübeck, reverse; “Freiheitsstrafe” text; Klasen/Emminger signatures. Exchange floor €25.56 applies",
    "feat": "Portrait of Hans Urmiller with his son; Holsten Gate, Lübeck, reverse; “Freiheitsstrafe” text; Klasen/Emminger signatures. Exchange floor €25.56 applies",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        29,
        32
      ],
      "l": [
        53,
        60
      ],
      "a": [
        59,
        64
      ]
    },
    "cur": "EUR",
    "sym": "€",
    "fx": 1.086,
    "basis": "Numista N#203583, citing Krause SCWPM; Katz Auctions 202 / 189 (2026).",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "de-20-1980",
    "country": "DE",
    "countryLabel": "Germany — Deutsche Mark (Eurozone)",
    "name": "20 DM, Elsbeth Tucher, 1980 issue",
    "en": "20 DM, Elsbeth Tucher, 1980 issue",
    "yl": "BBk I/Ia, 1980 (P#32d)",
    "yr": 1980,
    "denom": 20,
    "denomLabel": "20 DM",
    "type": "Germany — Deutsche Mark (Eurozone)",
    "seal": null,
    "sig": "Elsbeth Tucher portrait (Dürer, 1499); violin, bow and clarinet reverse; Pöhl/Schlesinger signatures; the commonest 20 DM variety. Exchange floor €10.23 applies — a worn note is best valued at exchange value",
    "feat": "Elsbeth Tucher portrait (Dürer, 1499); violin, bow and clarinet reverse; Pöhl/Schlesinger signatures; the commonest 20 DM variety. Exchange floor €10.23 applies — a worn note is best valued at exchange value",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        5,
        13
      ],
      "l": [
        13,
        14
      ],
      "a": [
        24,
        24
      ]
    },
    "cur": "EUR",
    "sym": "€",
    "fx": 1.086,
    "basis": "Numista N#208988, citing Krause SCWPM. German dealer UNC asking prices run higher ($49–$57) — asking prices, not sales.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "fr-500-1985",
    "country": "FR",
    "countryLabel": "France — Franc (Eurozone)",
    "name": "500 F, Blaise Pascal, 1985 issue",
    "en": "500 F, Blaise Pascal, 1985 issue",
    "yl": "Type 1968, 1985 (P#156e)",
    "yr": 1985,
    "denom": 500,
    "denomLabel": "500 F",
    "type": "France — Franc (Eurozone)",
    "seal": null,
    "sig": "Bust of Blaise Pascal; Saint-Jacques tower (Paris) and Notre-Dame-de-Prospérité (Clermont-Ferrand); Pascal death-mask watermark; Tronche/Dentaud/Strohl signatures; alphabet F.227. Francs can no longer be exchanged (ended 17 Feb 2012) — no face-value floor",
    "feat": "Bust of Blaise Pascal; Saint-Jacques tower (Paris) and Notre-Dame-de-Prospérité (Clermont-Ferrand); Pascal death-mask watermark; Tronche/Dentaud/Strohl signatures; alphabet F.227. Francs can no longer be exchanged (ended 17 Feb 2012) — no face-value floor",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        10,
        14
      ],
      "l": null,
      "a": [
        9,
        18
      ]
    },
    "cur": "EUR",
    "sym": "€",
    "fx": 1.086,
    "basis": "Numista N#204969, citing Krause SCWPM; Katz Auctions 149 / 139 (2024–2025).",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "fr-200-1989",
    "country": "FR",
    "countryLabel": "France — Franc (Eurozone)",
    "name": "200 F, Montesquieu, 1989 issue",
    "en": "200 F, Montesquieu, 1989 issue",
    "yl": "Type 1981, 1989 (P#155c)",
    "yr": 1989,
    "denom": 200,
    "denomLabel": "200 F",
    "type": "France — Franc (Eurozone)",
    "seal": null,
    "sig": "Portrait of Montesquieu; allegory of the Law; château de La Brède reverse; Ferman/Dentaud/Charriau signatures; alphabets 63–76. No exchange floor",
    "feat": "Portrait of Montesquieu; allegory of the Law; château de La Brède reverse; Ferman/Dentaud/Charriau signatures; alphabets 63–76. No exchange floor",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        5,
        5
      ],
      "l": [
        6,
        10
      ],
      "a": [
        35,
        35
      ]
    },
    "cur": "EUR",
    "sym": "€",
    "fx": 1.086,
    "basis": "Numista N#203339, citing Krause SCWPM.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "fr-100-1997",
    "country": "FR",
    "countryLabel": "France — Franc (Eurozone)",
    "name": "100 F, Paul Cézanne, 1997–1998",
    "en": "100 F, Paul Cézanne, 1997–1998",
    "yl": "Type 1997 (P#158a)",
    "yr": 1997,
    "denom": 100,
    "denomLabel": "100 F",
    "type": "France — Franc (Eurozone)",
    "seal": null,
    "sig": "Portrait of Paul Cézanne; “La mer à l'Estaque” / “The Card Players” motifs; foil strip + security thread; Bruneel/Bonnardin/Barroux signatures; last 100 F note before the euro. No exchange floor",
    "feat": "Portrait of Paul Cézanne; “La mer à l'Estaque” / “The Card Players” motifs; foil strip + security thread; Bruneel/Bonnardin/Barroux signatures; last 100 F note before the euro. No exchange floor",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        4,
        5
      ],
      "l": [
        6,
        9
      ],
      "a": [
        15,
        16
      ]
    },
    "cur": "EUR",
    "sym": "€",
    "fx": 1.086,
    "basis": "Numista N#204875, citing Krause SCWPM. PMG-graded UNC examples sold higher ($54–$64) — a grading premium, not the raw-note value.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "fr-100-1979",
    "country": "FR",
    "countryLabel": "France — Franc (Eurozone)",
    "name": "100 F, Eugène Delacroix, 1979–1980",
    "en": "100 F, Eugène Delacroix, 1979–1980",
    "yl": "Type 1978 modified (P#154a)",
    "yr": 1979,
    "denom": 100,
    "denomLabel": "100 F",
    "type": "France — Franc (Eurozone)",
    "seal": null,
    "sig": "Delacroix self-portrait with palette; detail of “Liberty Leading the People”; Place Furstenberg reverse; Strohl/Bouchet/Tronche then Strohl/Tronche/Dentaud signatures; alphabets 11–33. No exchange floor",
    "feat": "Delacroix self-portrait with palette; detail of “Liberty Leading the People”; Place Furstenberg reverse; Strohl/Bouchet/Tronche then Strohl/Tronche/Dentaud signatures; alphabets 11–33. No exchange floor",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        3,
        4
      ],
      "l": [
        7,
        7
      ],
      "a": [
        10,
        10
      ]
    },
    "cur": "EUR",
    "sym": "€",
    "fx": 1.086,
    "basis": "Numista N#204419, citing Krause SCWPM and Fayette.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "it-5000",
    "country": "IT",
    "countryLabel": "Italy — Lira (Eurozone)",
    "name": "5,000 Lire — Bellini (1985–2001)",
    "en": "5,000 Lire — Bellini (1985–2001)",
    "yl": "Bellini, P# 111",
    "yr": 1985,
    "denom": 5000,
    "denomLabel": "5,000 L",
    "type": "Italy — Lira (Eurozone)",
    "seal": null,
    "sig": "Green/blue, Vincenzo Bellini at right, Teatro Massimo interior behind; decree 4 Jan 1985; Ciampi/Stevani, Ciampi/Speziali, Fazio/Amici signatures; serial prefixes AA–YA. Replacement notes start with X (e.g. XA) — flag for specialist check, never price as regular. Lire can no longer be exchanged",
    "feat": "Green/blue, Vincenzo Bellini at right, Teatro Massimo interior behind; decree 4 Jan 1985; Ciampi/Stevani, Ciampi/Speziali, Fazio/Amici signatures; serial prefixes AA–YA. Replacement notes start with X (e.g. XA) — flag for specialist check, never price as regular. Lire can no longer be exchanged",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        1.47,
        1.84
      ],
      "l": [
        2.03,
        3.04
      ],
      "a": [
        3.22,
        4.79
      ]
    },
    "cur": "EUR",
    "sym": "€",
    "fx": 1.086,
    "basis": "Numista N#202451, citing Krause SCWPM (P# 111a and Fazio–Amici rows).",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "it-10000",
    "country": "IT",
    "countryLabel": "Italy — Lira (Eurozone)",
    "name": "10,000 Lire — Volta (1984–1998)",
    "en": "10,000 Lire — Volta (1984–1998)",
    "yl": "Volta, P# 112",
    "yr": 1984,
    "denom": 10000,
    "denomLabel": "10,000 L",
    "type": "Italy — Lira (Eurozone)",
    "seal": null,
    "sig": "Alessandro Volta at right, electrophor (voltaic pile) at center, Tempio Voltiano (Como) on reverse; decree 3 Sep 1984; Ciampi/Stevani, Ciampi/Speziali, Fazio/Speziali, Fazio/Amici signatures. X-prefix replacements: specialist check only",
    "feat": "Alessandro Volta at right, electrophor (voltaic pile) at center, Tempio Voltiano (Como) on reverse; decree 3 Sep 1984; Ciampi/Stevani, Ciampi/Speziali, Fazio/Speziali, Fazio/Amici signatures. X-prefix replacements: specialist check only",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        1.57,
        2.3
      ],
      "l": [
        3.04,
        6.35
      ],
      "a": [
        6.81,
        6.81
      ]
    },
    "cur": "EUR",
    "sym": "€",
    "fx": 1.086,
    "basis": "Numista N#202730 (Krause P# 112a–d).",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "it-50000",
    "country": "IT",
    "countryLabel": "Italy — Lira (Eurozone)",
    "name": "50,000 Lire — Bernini, 1st type (1984–1990)",
    "en": "50,000 Lire — Bernini, 1st type (1984–1990)",
    "yl": "Bernini 1st type, P# 113",
    "yr": 1984,
    "denom": 50000,
    "denomLabel": "50,000 L",
    "type": "Italy — Lira (Eurozone)",
    "seal": null,
    "sig": "Red-violet, Gian Lorenzo Bernini at right, equestrian statue + St Peter's interior on reverse; decree 6 Feb 1984; Ciampi/Stevani, Ciampi/Speziali signatures. The 2nd type (1992, P# 116) is a different issue — read the decree date, not just the portrait",
    "feat": "Red-violet, Gian Lorenzo Bernini at right, equestrian statue + St Peter's interior on reverse; decree 6 Feb 1984; Ciampi/Stevani, Ciampi/Speziali signatures. The 2nd type (1992, P# 116) is a different issue — read the decree date, not just the portrait",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        4.97,
        7.37
      ],
      "l": [
        8.66,
        22.1
      ],
      "a": [
        30.39,
        30.39
      ]
    },
    "cur": "EUR",
    "sym": "€",
    "fx": 1.086,
    "basis": "Numista N#208869 (Krause P# 113a); Katz Auction 185, 24 Feb 2026 (UNC sold US$47.15).",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "it-100000",
    "country": "IT",
    "countryLabel": "Italy — Lira (Eurozone)",
    "name": "100,000 Lire — Caravaggio, 2nd type (1994–1998)",
    "en": "100,000 Lire — Caravaggio, 2nd type (1994–1998)",
    "yl": "Caravaggio 2nd type, P# 117",
    "yr": 1994,
    "denom": 100000,
    "denomLabel": "100,000 L",
    "type": "Italy — Lira (Eurozone)",
    "seal": null,
    "sig": "Sepia, Caravaggio at right, “Buona ventura” center, “Canestra di frutta” on reverse; decree 6 May 1994; Fazio/Speziali, Fazio/Amici signatures. Year = 2nd letter of serial: A = 1994, B = 1995, C = 1996, D = 1997, E = 1998. The 1st type (1983) is a different design",
    "feat": "Sepia, Caravaggio at right, “Buona ventura” center, “Canestra di frutta” on reverse; decree 6 May 1994; Fazio/Speziali, Fazio/Amici signatures. Year = 2nd letter of serial: A = 1994, B = 1995, C = 1996, D = 1997, E = 1998. The 1st type (1983) is a different design",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        6.26,
        6.26
      ],
      "l": [
        13.81,
        25.78
      ],
      "a": [
        46.04,
        46.04
      ]
    },
    "cur": "EUR",
    "sym": "€",
    "fx": 1.086,
    "basis": "Numista N#205986 (Krause P# 117a, letter A). Other serial letters price differently in source (e.g. letter C XF/AU/UNC $17).",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "es-500",
    "country": "ES",
    "countryLabel": "Spain — Peseta (Eurozone)",
    "name": "500 Pesetas — Rosalía de Castro (1979)",
    "en": "500 Pesetas — Rosalía de Castro (1979)",
    "yl": "1979–1985 issue, P# 157",
    "yr": 1979,
    "denom": 500,
    "denomLabel": "500 Ptas",
    "type": "Spain — Peseta (Eurozone)",
    "seal": null,
    "sig": "Blue, Rosalía de Castro at right, her house on reverse; “MADRID 23 DE OCTUBRE DE 1979”; Álvarez Rendueles / Palazuelo / Urdiola signatures. Pesetas can no longer be exchanged (window closed 30 Jun 2021) — collector value only. Replacement series 9A/9F: specialist check only",
    "feat": "Blue, Rosalía de Castro at right, her house on reverse; “MADRID 23 DE OCTUBRE DE 1979”; Álvarez Rendueles / Palazuelo / Urdiola signatures. Pesetas can no longer be exchanged (window closed 30 Jun 2021) — collector value only. Replacement series 9A/9F: specialist check only",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        1.84,
        3.04
      ],
      "l": [
        3.13,
        6.26
      ],
      "a": [
        7.64,
        10.13
      ]
    },
    "cur": "EUR",
    "sym": "€",
    "fx": 1.086,
    "basis": "Numista N#205270 (Krause P# 157a.2 / a.3).",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "es-1000-ech",
    "country": "ES",
    "countryLabel": "Spain — Peseta (Eurozone)",
    "name": "1,000 Pesetas — José Echegaray, centennial commemorative (1971)",
    "en": "1,000 Pesetas — José Echegaray, centennial commemorative (1971)",
    "yl": "Centennial of the Bank of Spain, P# 154",
    "yr": 1971,
    "denom": 1000,
    "denomLabel": "1,000 Ptas",
    "type": "Spain — Peseta (Eurozone)",
    "seal": null,
    "sig": "Dark green, José Echegaray at right, Bank of Spain building Madrid + commemorative legend; “MADRID, 17 DE SEPTIEMBRE DE 1971”; Coronel de Palma / Gallego / Artigas signatures. An authorised replica exists (serial 0000000) — never price a replica as genuine",
    "feat": "Dark green, José Echegaray at right, Bank of Spain building Madrid + commemorative legend; “MADRID, 17 DE SEPTIEMBRE DE 1971”; Coronel de Palma / Gallego / Artigas signatures. An authorised replica exists (serial 0000000) — never price a replica as genuine",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        6.08,
        8.38
      ],
      "l": [
        8.38,
        18.42
      ],
      "a": [
        17.49,
        19.34
      ]
    },
    "cur": "EUR",
    "sym": "€",
    "fx": 1.086,
    "basis": "Numista N#205693 (Krause P# 154a.2 / a.3). The scarce 6/7-digit format (154a.1, UNC $76) is not the normal range.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "es-1000-gal",
    "country": "ES",
    "countryLabel": "Spain — Peseta (Eurozone)",
    "name": "1,000 Pesetas — Benito Pérez Galdós (1979)",
    "en": "1,000 Pesetas — Benito Pérez Galdós (1979)",
    "yl": "1979–1985 issue, P# 158",
    "yr": 1979,
    "denom": 1000,
    "denomLabel": "1,000 Ptas",
    "type": "Spain — Peseta (Eurozone)",
    "seal": null,
    "sig": "Green, Benito Pérez Galdós front-facing, dragon tree, Roque Cinchado / Canary Islands on reverse; “MADRID 23 DE OCTUBRE DE 1979”; Álvarez Rendueles / Palazuelo / Urdiola signatures; red serial",
    "feat": "Green, Benito Pérez Galdós front-facing, dragon tree, Roque Cinchado / Canary Islands on reverse; “MADRID 23 DE OCTUBRE DE 1979”; Álvarez Rendueles / Palazuelo / Urdiola signatures; red serial",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        1.38,
        3.41
      ],
      "l": [
        7.46,
        7.46
      ],
      "a": [
        14.73,
        14.73
      ]
    },
    "cur": "EUR",
    "sym": "€",
    "fx": 1.086,
    "basis": "Numista N#205259 (Krause P# 158a).",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "es-2000",
    "country": "ES",
    "countryLabel": "Spain — Peseta (Eurozone)",
    "name": "2,000 Pesetas — Juan Ramón Jiménez (1980)",
    "en": "2,000 Pesetas — Juan Ramón Jiménez (1980)",
    "yl": "1979–1985 issue, P# 159",
    "yr": 1980,
    "denom": 2000,
    "denomLabel": "2,000 Ptas",
    "type": "Spain — Peseta (Eurozone)",
    "seal": null,
    "sig": "Red, Juan Ramón Jiménez at right, roses in background, Ayuntamiento of Moguer on reverse; “MADRID 22 DE JULIO DE 1980”; Álvarez Rendueles / Palazuelo / Urdiola signatures",
    "feat": "Red, Juan Ramón Jiménez at right, roses in background, Ayuntamiento of Moguer on reverse; “MADRID 22 DE JULIO DE 1980”; Álvarez Rendueles / Palazuelo / Urdiola signatures",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        11.05,
        12.89
      ],
      "l": [
        12.89,
        23.94
      ],
      "a": [
        24.86,
        35.91
      ]
    },
    "cur": "EUR",
    "sym": "€",
    "fx": 1.086,
    "basis": "Numista N#205247 (Krause P# 159a.1–a.3).",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "es-5000",
    "country": "ES",
    "countryLabel": "Spain — Peseta (Eurozone)",
    "name": "5,000 Pesetas — Juan Carlos I (1979)",
    "en": "5,000 Pesetas — Juan Carlos I (1979)",
    "yl": "1979–1985 issue, P# 160",
    "yr": 1979,
    "denom": 5000,
    "denomLabel": "5,000 Ptas",
    "type": "Spain — Peseta (Eurozone)",
    "seal": null,
    "sig": "Brown, King Juan Carlos I at right, Royal Palace of Madrid + floor plan on reverse; “MADRID 23 DE OCTUBRE DE 1979”; Álvarez Rendueles / Palazuelo / Urdiola signatures. Authorised replica exists (serial 0000000, “REPRODUCCIÓN AUTORIZADA”) — do not price as genuine. The 1976 Carlos III 5,000 Ptas is a different, older note",
    "feat": "Brown, King Juan Carlos I at right, Royal Palace of Madrid + floor plan on reverse; “MADRID 23 DE OCTUBRE DE 1979”; Álvarez Rendueles / Palazuelo / Urdiola signatures. Authorised replica exists (serial 0000000, “REPRODUCCIÓN AUTORIZADA”) — do not price as genuine. The 1976 Carlos III 5,000 Ptas is a different, older note",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        11.97,
        15.65
      ],
      "l": [
        24.86,
        30.39
      ],
      "a": [
        56.18,
        56.18
      ]
    },
    "cur": "EUR",
    "sym": "€",
    "fx": 1.086,
    "basis": "Numista N#205251 (Edifil 478a, Krause-cited); Katz Auctions 118 / 93 (2023–2024).",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "es-10000",
    "country": "ES",
    "countryLabel": "Spain — Peseta (Eurozone)",
    "name": "10,000 Pesetas — Juan Carlos I / Prince Felipe (1985)",
    "en": "10,000 Pesetas — Juan Carlos I / Prince Felipe (1985)",
    "yl": "1979–1985 issue, P# 161",
    "yr": 1985,
    "denom": 10000,
    "denomLabel": "10,000 Ptas",
    "type": "Spain — Peseta (Eurozone)",
    "seal": null,
    "sig": "Grey, King Juan Carlos I at right + coat of arms, young Prince Felipe + El Escorial Monastery on reverse; “MADRID 24 DE SETIEMBRE DE 1985”; Rubio / Róspide / Urdiola signatures. Special series 9A: specialist check only",
    "feat": "Grey, King Juan Carlos I at right + coat of arms, young Prince Felipe + El Escorial Monastery on reverse; “MADRID 24 DE SETIEMBRE DE 1985”; Rubio / Róspide / Urdiola signatures. Special series 9A: specialist check only",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        30.39,
        30.39
      ],
      "l": [
        43.28,
        49.72
      ],
      "a": [
        65.38,
        65.38
      ]
    },
    "cur": "EUR",
    "sym": "€",
    "fx": 1.086,
    "basis": "Numista N#203273 (Edifil 481a, Krause-cited); Katz Auction 153, 22 Mar 2025 (UNC sold US$70.68).",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "nl-10",
    "country": "NL",
    "countryLabel": "Netherlands — Guilder (Eurozone)",
    "name": "10 Gulden — Frans Hals (1968)",
    "en": "10 Gulden — Frans Hals (1968)",
    "yl": "1966–73 issue, P#91b",
    "yr": 1968,
    "denom": 10,
    "denomLabel": "10 Gld",
    "type": "Netherlands — Guilder (Eurozone)",
    "seal": null,
    "sig": "Dark blue on violet; Frans Hals portrait right; cornucopia watermark; Zijlstra / de Bijll Nachenius signatures; plain “bullseye” upper-left reverse (P#91b). DNB exchanges most guilder notes until 1 Jan 2032 — floor is NLG 10 (€4.54)",
    "feat": "Dark blue on violet; Frans Hals portrait right; cornucopia watermark; Zijlstra / de Bijll Nachenius signatures; plain “bullseye” upper-left reverse (P#91b). DNB exchanges most guilder notes until 1 Jan 2032 — floor is NLG 10 (€4.54)",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        10,
        11
      ],
      "l": [
        14,
        16
      ],
      "a": [
        30,
        30
      ]
    },
    "cur": "NLG",
    "sym": "NLG ",
    "fx": 0.4936,
    "basis": "Numista N#201570, citing Krause P#91b (F $4.80, VF $5.40, XF $6.70, AU $8.10, UNC $15). Local figures converted at €1 = NLG 2.20371.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "nl-250",
    "country": "NL",
    "countryLabel": "Netherlands — Guilder (Eurozone)",
    "name": "250 Gulden — Lighthouse / Vuurtoren (1985)",
    "en": "250 Gulden — Lighthouse / Vuurtoren (1985)",
    "yl": "1985 issue, P#98",
    "yr": 1985,
    "denom": 250,
    "denomLabel": "250 Gld",
    "type": "Netherlands — Guilder (Eurozone)",
    "seal": null,
    "sig": "Violet; lighthouse vertical center (Haamstede lighthouse); dune-rabbit + VHP watermark; Duisenberg / van Hellenberg Hubar signatures; the only 250 Gld note ever issued. Exchange floor NLG 250 (€113.45) until 1 Jan 2032",
    "feat": "Violet; lighthouse vertical center (Haamstede lighthouse); dune-rabbit + VHP watermark; Duisenberg / van Hellenberg Hubar signatures; the only 250 Gld note ever issued. Exchange floor NLG 250 (€113.45) until 1 Jan 2032",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        263,
        263
      ],
      "l": [
        344,
        608
      ],
      "a": [
        790,
        790
      ]
    },
    "cur": "NLG",
    "sym": "NLG ",
    "fx": 0.4936,
    "basis": "Numista N#201549, citing Krause P#98 (VF $130, XF $170, AU $300, UNC $390). Local figures converted at €1 = NLG 2.20371.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "be-500",
    "country": "BE",
    "countryLabel": "Belgium — Franc (Eurozone)",
    "name": "500 Francs — René Magritte (1998)",
    "en": "500 Francs — René Magritte (1998)",
    "yl": "ND (1994–2001) issue, P#149a",
    "yr": 1998,
    "denom": 500,
    "denomLabel": "500 BEF",
    "type": "Belgium — Franc (Eurozone)",
    "seal": null,
    "sig": "Turquoise/violet/green/yellow; Magritte portrait left, birds/tree/keyhole; reverse bowler-hatted figures (“Golconde”), apple, chair; Bertholomé / Verplaetse signatures. Belgium exchanges with no time limit — floor is BEF 500 (€12.39)",
    "feat": "Turquoise/violet/green/yellow; Magritte portrait left, birds/tree/keyhole; reverse bowler-hatted figures (“Golconde”), apple, chair; Bertholomé / Verplaetse signatures. Belgium exchanges with no time limit — floor is BEF 500 (€12.39)",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        630,
        670
      ],
      "l": [
        1000,
        1110
      ],
      "a": [
        1850,
        1850
      ]
    },
    "cur": "BEF",
    "sym": "BEF ",
    "fx": 0.02696,
    "basis": "Numista N#205817, citing Krause P#149a (F $17, VF $18, XF $27, AU $30, UNC $50). Local figures converted at €1 = BEF 40.3399. Auction UNC runs above catalog ($51–$106, 2022–25).",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "be-1000",
    "country": "BE",
    "countryLabel": "Belgium — Franc (Eurozone)",
    "name": "1000 Francs — Constant Permeke (1997)",
    "en": "1000 Francs — Constant Permeke (1997)",
    "yl": "ND (1994–2001) issue, P#150a",
    "yr": 1997,
    "denom": 1000,
    "denomLabel": "1,000 BEF",
    "type": "Belgium — Franc (Eurozone)",
    "seal": null,
    "sig": "Dark brown; Constant Permeke portrait left, boat center; Permeke watermark; Bertholomé / Verplaetse signatures; last 1000F type (the 1980–96 predecessor is André Grétry). Exchange floor is BEF 1,000 (€24.79) — the Fine catalog value sits below it, so €24.79 is the real minimum",
    "feat": "Dark brown; Constant Permeke portrait left, boat center; Permeke watermark; Bertholomé / Verplaetse signatures; last 1000F type (the 1980–96 predecessor is André Grétry). Exchange floor is BEF 1,000 (€24.79) — the Fine catalog value sits below it, so €24.79 is the real minimum",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        820,
        1340
      ],
      "l": [
        1520,
        1520
      ],
      "a": [
        2040,
        2040
      ]
    },
    "cur": "BEF",
    "sym": "BEF ",
    "fx": 0.02696,
    "basis": "Numista N#206000, citing Krause P#150a (F $22, VF $36, XF/AU $41, UNC $55). Local figures converted at €1 = BEF 40.3399.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "at-100",
    "country": "AT",
    "countryLabel": "Austria — Schilling (Eurozone)",
    "name": "100 Schilling — Eugen Böhm-Bawerk (1984)",
    "en": "100 Schilling — Eugen Böhm-Bawerk (1984)",
    "yl": "1984 series, P#150",
    "yr": 1984,
    "denom": 100,
    "denomLabel": "100 ATS",
    "type": "Austria — Schilling (Eurozone)",
    "seal": null,
    "sig": "Economist Eugen Böhm-Bawerk portrait; Academy of Sciences, Vienna reverse; one-letter prefix A–Z. OeNB exchanges schilling notes indefinitely — floor is ATS 100 (€7.27); the circulated catalog values fall below it, so €7.27 is the real minimum for a circulated note",
    "feat": "Economist Eugen Böhm-Bawerk portrait; Academy of Sciences, Vienna reverse; one-letter prefix A–Z. OeNB exchanges schilling notes indefinitely — floor is ATS 100 (€7.27); the circulated catalog values fall below it, so €7.27 is the real minimum for a circulated note",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        28,
        84
      ],
      "l": [
        111,
        177
      ],
      "a": [
        202,
        202
      ]
    },
    "cur": "ATS",
    "sym": "ATS ",
    "fx": 0.07904,
    "basis": "Numista N#203235, citing Krause P#150 / Kodnar & Künstner KK#256.a (F $2.20, VF $6.60, XF $8.80, AU $14, UNC $16). Local figures converted at €1 = ATS 13.7603.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "at-1000",
    "country": "AT",
    "countryLabel": "Austria — Schilling (Eurozone)",
    "name": "1000 Schilling — Bertha von Suttner (1966)",
    "en": "1000 Schilling — Bertha von Suttner (1966)",
    "yl": "1966 series, P#147a",
    "yr": 1966,
    "denom": 1000,
    "denomLabel": "1,000 ATS",
    "type": "Austria — Schilling (Eurozone)",
    "seal": null,
    "sig": "Veiled bust of Bertha von Suttner (1905 Nobel Peace laureate) center-right; Leopoldskron Palace + Hohensalzburg Fortress reverse; blue-violet. Exchange floor is ATS 1,000 (€72.67) — the XF–AU catalog values fall below it, so €72.67 is the real minimum",
    "feat": "Veiled bust of Bertha von Suttner (1905 Nobel Peace laureate) center-right; Leopoldskron Palace + Hohensalzburg Fortress reverse; blue-violet. Exchange floor is ATS 1,000 (€72.67) — the XF–AU catalog values fall below it, so €72.67 is the real minimum",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": null,
      "l": [
        418,
        658
      ],
      "a": [
        1493,
        1493
      ]
    },
    "cur": "ATS",
    "sym": "ATS ",
    "fx": 0.07904,
    "basis": "Numista N#208874, citing Krause (XF $33, AU $52; circulated not priced in source). UNC $118 is a single Nov 2022 Katz sale — indicative only. Local figures converted at €1 = ATS 13.7603.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "ie-5",
    "country": "IE",
    "countryLabel": "Ireland — Punt (Eurozone)",
    "name": "£5 — Johannes Scotus Eriugena, Series B (1976–77)",
    "en": "£5 — Johannes Scotus Eriugena, Series B (1976–77)",
    "yl": "Series B, P#71b",
    "yr": 1976,
    "denom": 5,
    "denomLabel": "£5",
    "type": "Ireland — Punt (Eurozone)",
    "seal": null,
    "sig": "Brown; Eriugena portrait right, letter “A” from Psalm 17 / Book of Durrow; Book of Kells extract reverse; Lady Lavery watermark; Murray / Ó Murchú signatures, 18 May 1976–17 Oct 1977 only. The replacement prefix AAA is a separate, dearer variety — do not apply this row to it. Ireland exchanges with no time limit — floor is £5 (€6.35)",
    "feat": "Brown; Eriugena portrait right, letter “A” from Psalm 17 / Book of Durrow; Book of Kells extract reverse; Lady Lavery watermark; Murray / Ó Murchú signatures, 18 May 1976–17 Oct 1977 only. The replacement prefix AAA is a separate, dearer variety — do not apply this row to it. Ireland exchanges with no time limit — floor is £5 (€6.35)",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        6.5,
        6.5
      ],
      "l": null,
      "a": [
        25.3,
        25.3
      ]
    },
    "cur": "IEP",
    "sym": "IEP £",
    "fx": 1.3811,
    "basis": "Greysheet / Banknote Book (CPG) retail, P#71 Murray/Murchú variety: VF20 $9, MS60 $35. Local figures converted at €1 = IEP 0.787564.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "ie-20",
    "country": "IE",
    "countryLabel": "Ireland — Punt (Eurozone)",
    "name": "£20 — Daniel O'Connell, Series C (1999)",
    "en": "£20 — Daniel O'Connell, Series C (1999)",
    "yl": "Series C, P#77b",
    "yr": 1999,
    "denom": 20,
    "denomLabel": "£20",
    "type": "Ireland — Punt (Eurozone)",
    "seal": null,
    "sig": "Daniel O'Connell portrait, Derrynane Abbey background; Four Courts reverse; Ó Conaill / Mullarkey signatures, 9 Dec 1999 date priced. Replacement prefixes BBB / CCC / FFF / PPP are separate varieties. Exchange floor is £20 (€25.39)",
    "feat": "Daniel O'Connell portrait, Derrynane Abbey background; Four Courts reverse; Ó Conaill / Mullarkey signatures, 9 Dec 1999 date priced. Replacement prefixes BBB / CCC / FFF / PPP are separate varieties. Exchange floor is £20 (€25.39)",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": null,
      "l": [
        17.4,
        29.7
      ],
      "a": [
        57.9,
        57.9
      ]
    },
    "cur": "IEP",
    "sym": "IEP £",
    "fx": 1.3811,
    "basis": "Numista N#204198, citing Krause P#77b (XF $24, AU $41). UNC $80 is a single Feb 2026 Katz sale — indicative only. Local figures converted at €1 = IEP 0.787564.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "fi-100",
    "country": "FI",
    "countryLabel": "Finland — Markka (Eurozone)",
    "name": "100 Markkaa — Jean Sibelius (1986)",
    "en": "100 Markkaa — Jean Sibelius (1986)",
    "yl": "1986 series, P#115 / P#119",
    "yr": 1986,
    "denom": 100,
    "denomLabel": "100 FIM",
    "type": "Finland — Markka (Eurozone)",
    "seal": null,
    "sig": "Green/yellow; Sibelius portrait left, whooper swans reverse; Litt. A at lower left on P#119. NO exchange floor — markka exchange ended 29 Feb 2012, so sub-face catalog values are plausible",
    "feat": "Green/yellow; Sibelius portrait left, whooper swans reverse; Litt. A at lower left on P#119. NO exchange floor — markka exchange ended 29 Feb 2012, so sub-face catalog values are plausible",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        44,
        55
      ],
      "l": null,
      "a": [
        164,
        219
      ]
    },
    "cur": "FIM",
    "sym": "FIM ",
    "fx": 0.18295,
    "basis": "Greysheet / Banknote Book (CPG) retail: P#115 VF20 $8 / MS60 $30; P#119 VF20 $10 / MS60 $40. Local figures converted at €1 = FIM 5.94573.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "fi-500",
    "country": "FI",
    "countryLabel": "Finland — Markka (Eurozone)",
    "name": "500 Markkaa — Urho Kekkonen (1975)",
    "en": "500 Markkaa — Urho Kekkonen (1975)",
    "yl": "1975–80 series, P#110",
    "yr": 1975,
    "denom": 500,
    "denomLabel": "500 FIM",
    "type": "Finland — Markka (Eurozone)",
    "seal": null,
    "sig": "Blue/violet; President Urho Kekkonen portrait left + as watermark, fir trees under snow; voted Finland's most beautiful note. Replacement = star suffix or prefix I — a separate variety. NO exchange floor",
    "feat": "Blue/violet; President Urho Kekkonen portrait left + as watermark, fir trees under snow; voted Finland's most beautiful note. Replacement = star suffix or prefix I — a separate variety. NO exchange floor",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": [
        273,
        273
      ],
      "l": null,
      "a": [
        1093,
        1755
      ]
    },
    "cur": "FIM",
    "sym": "FIM ",
    "fx": 0.18295,
    "basis": "Greysheet / Banknote Book (CPG) retail, P#110: VF20 $50, MS60 $200; Katz UNC sales $309–$321 (2024) set the top of the UNC band. Local figures converted at €1 = FIM 5.94573.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "eu-face",
    "country": "EU",
    "countryLabel": "Eurozone — Euro banknotes",
    "name": "Common current euro — face value",
    "en": "Common current euro — face value",
    "yl": "Europa series (2013–) & common first-series notes",
    "yr": 2002,
    "denom": 5200,
    "denomLabel": "€5–€200",
    "type": "Eurozone — Euro banknotes",
    "seal": null,
    "sig": "Ordinary serial, common prefix (e.g. V, U, X), Draghi / Lagarde (or Trichet) signature, no error, no fancy serial. A Duisenberg signature or a German X-prefix alone does NOT create a premium",
    "feat": "Ordinary serial, common prefix (e.g. V, U, X), Draghi / Lagarde (or Trichet) signature, no error, no fancy serial. A Duisenberg signature or a German X-prefix alone does NOT create a premium",
    "star": false,
    "expert": false,
    "faceValue": true,
    "gLocal": null,
    "cur": "EUR",
    "sym": "€",
    "fx": 1.086,
    "basis": "Numista: 5 Euro Europa Series (N#201658) — Draghi issues $5.50 in all grades; 20 Euro 2002 Series (N#205572) — Duisenberg issues $22 in all grades. Ordinary euro notes are worth face value only.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "eu-5-gr",
    "country": "EU",
    "countryLabel": "Eurozone — Euro banknotes",
    "name": "€5 first series, Greece issue — scarce Y prefix, UNC",
    "en": "€5 first series, Greece issue — scarce Y prefix, UNC",
    "yl": "First series, 2002–2003 (Duisenberg)",
    "yr": 2002,
    "denom": 5,
    "denomLabel": "€5",
    "type": "Eurozone — Euro banknotes",
    "seal": null,
    "sig": "Serial prefix Y (Greece), printer code N (Greece); P#01y. Numista frequency 1.2% — the scarcest €5 Duisenberg prefix with a priced UNC value. Only UNC is priced in source",
    "feat": "Serial prefix Y (Greece), printer code N (Greece); P#01y. Numista frequency 1.2% — the scarcest €5 Duisenberg prefix with a priced UNC value. Only UNC is priced in source",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": null,
      "l": null,
      "a": [
        43,
        43
      ]
    },
    "cur": "EUR",
    "sym": "€",
    "fx": 1.086,
    "basis": "Numista, 5 Euro 2002 Series (N#201655), citing Krause SCWPM.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "eu-100-de",
    "country": "EU",
    "countryLabel": "Eurozone — Euro banknotes",
    "name": "€100 first series, Germany issue, Duisenberg",
    "en": "€100 first series, Germany issue, Duisenberg",
    "yl": "First series, 2002–2003 (Duisenberg)",
    "yr": 2002,
    "denom": 100,
    "denomLabel": "€100",
    "type": "Eurozone — Euro banknotes",
    "seal": null,
    "sig": "Serial prefix X (Germany); P#05x. The premium is tiny — only ~1% over face even in UNC",
    "feat": "Serial prefix X (Germany); P#05x. The premium is tiny — only ~1% over face even in UNC",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": null,
      "l": [
        101,
        101
      ],
      "a": [
        101,
        101
      ]
    },
    "cur": "EUR",
    "sym": "€",
    "fx": 1.086,
    "basis": "Numista, 100 Euro 2002 Series (N#204864), citing Krause SCWPM.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "eu-200-dui",
    "country": "EU",
    "countryLabel": "Eurozone — Euro banknotes",
    "name": "€200 first series, Duisenberg, any prefix",
    "en": "€200 first series, Duisenberg, any prefix",
    "yl": "First series, 2002–2003 (Duisenberg)",
    "yr": 2002,
    "denom": 200,
    "denomLabel": "€200",
    "type": "Eurozone — Euro banknotes",
    "seal": null,
    "sig": "Serial prefix any (U, N, Z, S, L, X, Y, V, P); P#06. PMG guide prices grade 63 (Choice UNC) only; lower grades = face value",
    "feat": "Serial prefix any (U, N, Z, S, L, X, Y, V, P); P#06. PMG guide prices grade 63 (Choice UNC) only; lower grades = face value",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": null,
      "l": null,
      "a": [
        308,
        332
      ]
    },
    "cur": "EUR",
    "sym": "€",
    "fx": 1.086,
    "basis": "PMG Price Guide, 2002 European Union 200 Euro, Duisenberg (NumisMaster), accessed 2 Dec 2026.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "eu-500-dui",
    "country": "EU",
    "countryLabel": "Eurozone — Euro banknotes",
    "name": "€500 first series, Germany issue, Duisenberg",
    "en": "€500 first series, Germany issue, Duisenberg",
    "yl": "First series, 2002–2003 (Duisenberg)",
    "yr": 2002,
    "denom": 500,
    "denomLabel": "€500",
    "type": "Eurozone — Euro banknotes",
    "seal": null,
    "sig": "Serial prefix X (Germany); P#07. Highest-denomination note; production ended 2019, no Europa-series €500 exists. Note: a circulated Ireland T-prefix €500 is NOT worth more than face on rarity alone — only UNC/specimen examples merit this range",
    "feat": "Serial prefix X (Germany); P#07. Highest-denomination note; production ended 2019, no Europa-series €500 exists. Note: a circulated Ireland T-prefix €500 is NOT worth more than face on rarity alone — only UNC/specimen examples merit this range",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": null,
      "l": [
        497,
        497
      ],
      "a": [
        783,
        847
      ]
    },
    "cur": "EUR",
    "sym": "€",
    "fx": 1.086,
    "basis": "Numista, 500 Euro 2002 Series (N#207104), citing Krause SCWPM (AU $540, UNC $920); PMG Price Guide grade 63 $850.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "eu-500-tri",
    "country": "EU",
    "countryLabel": "Eurozone — Euro banknotes",
    "name": "€500 first series, Germany issue, Trichet",
    "en": "€500 first series, Germany issue, Trichet",
    "yl": "First series, 2003–2011 (Trichet)",
    "yr": 2003,
    "denom": 500,
    "denomLabel": "€500",
    "type": "Eurozone — Euro banknotes",
    "seal": null,
    "sig": "Serial prefix X (Germany); P#14. Later signature, smaller premium than Duisenberg",
    "feat": "Serial prefix X (Germany); P#14. Later signature, smaller premium than Duisenberg",
    "star": false,
    "expert": false,
    "faceValue": false,
    "gLocal": {
      "c": null,
      "l": [
        497,
        497
      ],
      "a": [
        552,
        552
      ]
    },
    "cur": "EUR",
    "sym": "€",
    "fx": 1.086,
    "basis": "Numista, 500 Euro 2002 Series (N#207104), citing Krause SCWPM (XF/AU $540, UNC $600).",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "eu-200-spec",
    "country": "EU",
    "countryLabel": "Eurozone — Euro banknotes",
    "name": "€200 first series SPECIMEN",
    "en": "€200 first series SPECIMEN",
    "yl": "First series, 2002 (Duisenberg)",
    "yr": 2002,
    "denom": 200,
    "denomLabel": "€200",
    "type": "Eurozone — Euro banknotes",
    "seal": null,
    "sig": "SPECIMEN overprint, Netherlands issue, serial prefix P, P#6ps, PMG 66–67 EPQ. Specimens were never sold to collectors",
    "feat": "SPECIMEN overprint, Netherlands issue, serial prefix P, P#6ps, PMG 66–67 EPQ. Specimens were never sold to collectors",
    "star": false,
    "expert": true,
    "faceValue": false,
    "gLocal": null,
    "cur": "EUR",
    "sym": "€",
    "fx": 1.086,
    "basis": "Individual auction results only, not a catalog range: Stack's Bowers Lot 31124 (Jan 2026, PMG 66) realized $3,600; Lot 31378 (Apr 2025, PMG 67) realized $7,500.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "eu-lowserial",
    "country": "EU",
    "countryLabel": "Eurozone — Euro banknotes",
    "name": "Low serial numbers 000001–000100, any denomination",
    "en": "Low serial numbers 000001–000100, any denomination",
    "yl": "Either euro series",
    "yr": 2002,
    "denom": 0,
    "denomLabel": "Any",
    "type": "Eurozone — Euro banknotes",
    "seal": null,
    "sig": "10-digit numeric part starting with seven zeros, e.g. X0000000042 (serial nos. 0000000001–0000000100). Premium rises with denomination",
    "feat": "10-digit numeric part starting with seven zeros, e.g. X0000000042 (serial nos. 0000000001–0000000100). Premium rises with denomination",
    "star": false,
    "expert": true,
    "faceValue": false,
    "gLocal": null,
    "cur": "EUR",
    "sym": "€",
    "fx": 1.086,
    "basis": "FancySerial.money indicative guide only (not auction-realized): €5–€10 notes €12–€50; €20–€50 notes €25–€100; €100+ notes €50–€200. Because the value depends on the exact denomination and serial, no single automatic price is shown.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "eu-solid",
    "country": "EU",
    "countryLabel": "Eurozone — Euro banknotes",
    "name": "Solid serial — 10 identical digits, any denomination",
    "en": "Solid serial — 10 identical digits, any denomination",
    "yl": "Either euro series",
    "yr": 2002,
    "denom": 0,
    "denomLabel": "Any",
    "type": "Eurozone — Euro banknotes",
    "seal": null,
    "sig": "Numeric part all one digit, e.g. …7777777777 — the strongest fancy-serial premium on euros",
    "feat": "Numeric part all one digit, e.g. …7777777777 — the strongest fancy-serial premium on euros",
    "star": false,
    "expert": true,
    "faceValue": false,
    "gLocal": null,
    "cur": "EUR",
    "sym": "€",
    "fx": 1.086,
    "basis": "FancySerial.money indicative guide only (not auction-realized): €5–€10 notes €80–€400; €20–€50 notes €200–€800; €100+ notes €400–€2,000+. Because the value depends on the exact denomination and serial, no single automatic price is shown.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  },
  {
    "id": "eu-repeater",
    "country": "EU",
    "countryLabel": "Eurozone — Euro banknotes",
    "name": "€50 Europa — repeater serial “333333”",
    "en": "€50 Europa — repeater serial “333333”",
    "yl": "Europa series, 2017 (Lagarde)",
    "yr": 2017,
    "denom": 50,
    "denomLabel": "€50",
    "type": "Eurozone — Euro banknotes",
    "seal": null,
    "sig": "Serial containing six identical consecutive digits “333333” (series SL, S066) — a single realized sale, not a catalog range",
    "feat": "Serial containing six identical consecutive digits “333333” (series SL, S066) — a single realized sale, not a catalog range",
    "star": false,
    "expert": true,
    "faceValue": false,
    "gLocal": null,
    "cur": "EUR",
    "sym": "€",
    "fx": 1.086,
    "basis": "Catawiki Lot 107053889, sold ~Oct–Nov 2026, final bid €71 (no reserve). Single-note result — do not generalise to other repeater serials.",
    "intl": true,
    "advT": "nego",
    "advTitle": "",
    "adv": ""
  }
];

export const SAMPLES = {
  "silver1935": {
    "entry": "sc1-1935e-star",
    "img": "/static/samples/silver1935.jpg",
    "f": {
      "denom": "1",
      "seal": "blue",
      "yr": "1935",
      "star": "yes",
      "grade": "circ"
    },
    "label": "Series 1935 $1 Silver Certificate · Star Note"
  },
  "red1928": {
    "entry": "usn2-1928b",
    "img": "/static/samples/red1928.jpg",
    "f": {
      "denom": "2",
      "seal": "red",
      "yr": "1928",
      "star": "no",
      "grade": "au"
    },
    "label": "Series 1928 $2 Red Seal"
  },
  "two1976": {
    "entry": "frn2-1976",
    "img": "/static/samples/two1976.jpg",
    "f": {
      "denom": "2",
      "seal": "green",
      "yr": "1976",
      "star": "no",
      "grade": "circ"
    },
    "label": "Series 1976 $2 Federal Reserve Note"
  }
};

export const COUNTRY_ORDER = ["ALL", "US", "GB", "CA", "AU", "NZ", "DE", "FR", "IT", "ES", "NL", "BE", "AT", "IE", "FI", "EU", "GR", "PT"];

export const SEAL_LABEL = { blue: "Blue Treasury seal", red: "Red Treasury seal", green: "Green Treasury seal" };
export const GRADE_LABEL = { circ: "Circulated", light: "About Uncirculated", au: "Uncirculated" };
export const GRADE_KEY = { circ: "c", light: "l", au: "a" };

export function entriesFor(cc) { return CATALOG.filter(function (e) { return e.country === cc; }); }

export function entryById(id) {
  for (var i = 0; i < CATALOG.length; i++) { if (CATALOG[i].id === id) return CATALOG[i]; }
  return null;
}

/** US feature match: denomination + seal + series year + star status. */
export function findMatches(features) {
  return CATALOG.filter(function (e) {
    if (String(e.denom) !== features.denom) return false;
    if (e.seal !== features.seal) return false;
    if (String(e.yr) !== features.yr) return false;
    if (features.star === "yes" && !e.star) return false;
    if (features.star === "no" && e.star) return false;
    return true;
  });
}

/** US price band [low, midpoint, high] for the selected grade. */
export function priceOf(entry, grade) { return entry.g[GRADE_KEY[grade]]; }

/** International price band [low, high] in LOCAL currency for the grade, or null. */
export function bandFor(entry, grade) {
  if (!entry.gLocal) return null;
  return entry.gLocal[GRADE_KEY[grade]] || null;
}

export function money(n) { return "$" + Number(n).toLocaleString("en-US"); }

export function rangeText(low, high) {
  return "$" + Number(low).toLocaleString("en-US") + "\u2013$" + Number(high).toLocaleString("en-US");
}

export function fmtLocal(n, e) {
  var v = Math.round(n * 100) / 100;
  var s = v % 1 !== 0 ? v.toFixed(2) : Math.round(v).toLocaleString("en-US");
  return e.sym + s;
}

export function fmtUSD(n) {
  var v = Math.round(n * 100) / 100;
  return "$" + (v % 1 !== 0 ? v.toFixed(2) : Math.round(v).toLocaleString("en-US"));
}

export function dualRange(e, band) {
  var lo = band[0];
  var hi = band[1];
  var local = fmtLocal(lo, e) + "\u2013" + fmtLocal(hi, e);
  if (e.cur === "USD") return local;
  return local + " (" + fmtUSD(lo * e.fx) + "\u2013" + fmtUSD(hi * e.fx) + ")";
}

export function dualValue(e, n) {
  if (e.cur === "USD") return fmtLocal(n, e);
  return fmtLocal(n, e) + " (" + fmtUSD(n * e.fx) + ")";
}

/** Dealer buy range: 60%–75% of the midpoint. Returns [low, high] rounded. */
export function dealerRange(mid) {
  return [Math.round(mid * 0.6), Math.round(mid * 0.75)];
}
