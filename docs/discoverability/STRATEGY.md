# Discoverability strategy — Lerdo Travel Plaza & Tandoori Nights

Last reviewed: **2026-12-27**. Re-check the research section at least every six
months; the AI-search half of it moves fast enough to go stale inside a year.

Scope is the whole domain, both brands: the plaza at `/` and the restaurant at
`/tandoori-nights`.

---

## 1. Audit — what was actually wrong

| Finding | Severity | Status |
| --- | --- | --- |
| `robots.txt` and `sitemap.xml` both advertised `lerdotravelplaza.com` — a domain that **does not resolve** | Critical | **Fixed.** Both now build from `SITE_URL` in `config/site.ts` |
| No analytics of any kind. No Search Console, no GA4, no baseline | High | Needs Raj — see `OWNER-ACTIONS.md` |
| Restaurant had no `Restaurant` structured data; menu was unreadable to machines | High | **Fixed.** Full `Restaurant` + `Menu` graph generated from `data/tandoori-menu.json` |
| Third-party listings publishing **wrong facts** (details below) | High | Needs Raj |
| Plaza entity and restaurant entity were unconnected — nothing told a machine the plaza contains an Indian restaurant | Medium | **Fixed.** `department` on the plaza node, `containedInPlace` on the restaurant node, joined by `@id` |
| Menu lived in hand-written HTML with no machine-readable prices | Medium | **Fixed.** `data/tandoori-menu.json` is the single source |
| Site claimed showers as an amenity; they are `available: false` ("Coming Soon") in `config/site.ts` | Medium — false claim | **Fixed.** Removed |
| No image sitemap despite the site being photography-led | Medium | **Fixed.** 49 dish images in `sitemap.xml` |

### Wrong information circulating off-site

Found 2026-12-27 by searching the business name. This matters more than any
on-page tuning: AI assistants and search engines corroborate facts across
sources, and right now the web disagrees with itself about this restaurant.

- **vayapin.com** (`/us-tandorinights`) states the restaurant is **open 24/7**.
  It is open 11:00–21:00. It also lists **Lamb Biryani, Paneer Butter Masala
  and kebabs** — none of which are on the menu. (The menu has *goat* biryani,
  *shahi* and *tikka masala* paneer, and no kebabs.)
- **MapQuest** carries a listing whose accuracy has not been verified.
- **Yelp** lists *Lerdo Travel Plaza* under **Gas Stations** with 58 photos.
  There is no separate Tandoori Nights listing, so restaurant searches on Yelp
  cannot find it.

Correcting these is higher-value than almost anything left in the codebase.

---

## 2. Research findings, labelled

Labels: **CONFIRMED** (official documentation) · **SUPPORTED** (credible
evidence, not an officially confirmed ranking factor) · **EXPERIMENTAL** ·
**UNSUPPORTED**.

### A business inside another business can have its own Google listing — **CONFIRMED**

Google's representation guidelines explicitly permit a restaurant operating
inside another business, and give "a Restaurant/Cafe/Bar inside of a
Hotel/Motel" as an eligible example. Independent, public-facing departments
"should have their own Business Profiles", and the parent "shouldn't add"
the department's category to its own profile — Google's own worked example is
Nobu inside the Hard Rock Hotel.

Two rules bind:

1. The name must be the real-world name. **"Tandoori Nights"**, never
   "Tandoori Nights (inside Lerdo Travel Plaza)" — Google names containment
   suffixes as an explicit violation.
2. The plaza profile should stay a travel-centre/gas-station category and
   should *not* add "Indian restaurant".

This is the single highest-impact item in this document and it cannot be done
in code. See `OWNER-ACTIONS.md`.

Source: [Guidelines for representing your business on Google](https://support.google.com/business/answer/3038177?hl=en) ·
[Business eligibility and ownership guidelines](https://support.google.com/business/answer/13763036?hl=en)

### FAQ rich results are finished — **CONFIRMED**

Google restricted FAQ rich results to authoritative government and health
sites in August 2023 (SERP presence fell from ~54% to ~17%), and announced
support ends entirely on **2026-05-07**.

Consequence: we wrote the FAQ *content* — it is genuinely useful, and answer
engines lift it — but deliberately shipped **no `FAQPage` markup**. Anyone
proposing FAQ schema "for the stars" is working from stale advice.

Source: [Changes to HowTo and FAQ rich results](https://developers.google.com/search/blog/2023/08/howto-faq-changes) ·
[Google to no longer support FAQ rich results](https://searchengineland.com/google-to-no-longer-support-faq-rich-results-476957)

### `Menu` markup does not produce a Google rich result — **SUPPORTED, not CONFIRMED**

`Menu`/`MenuSection`/`MenuItem` are valid Schema.org but are **not** in
Google's supported-features gallery for ordinary sites. Google sources menu
data for restaurant profiles through Business Profile and Actions Center
feeds, not page markup.

We ship it anyway, for one honest reason: it hands answer engines an
unambiguous machine-readable menu with prices and dietary flags. Expect zero
SERP decoration from it.

Source: [Structured data markup that Google Search supports](https://developers.google.com/search/docs/appearance/structured-data/search-gallery) ·
[Menu Feeds Overview](https://developers.google.com/actions-center/verticals/ordering/redirect/reference/menu-feeds/overview)

### AI crawlers split into search vs training — **CONFIRMED**

The distinction decides what to allow. Search/retrieval crawlers are how a
business gets *cited* in an AI answer; training crawlers only absorb text.

| Agent | Operator | Purpose | Our rule |
| --- | --- | --- | --- |
| `OAI-SearchBot` | OpenAI | ChatGPT search indexing | Allow |
| `ChatGPT-User` | OpenAI | User-initiated fetch | Allow |
| `GPTBot` | OpenAI | Model training | Raj's call (wildcard) |
| `Claude-SearchBot` | Anthropic | Claude search | Allow |
| `Claude-User` | Anthropic | User-initiated fetch | Allow |
| `ClaudeBot` | Anthropic | Model training | Raj's call (wildcard) |
| `PerplexityBot` | Perplexity | Search retrieval | Allow |
| `Applebot` | Apple | Siri / Apple Maps / Spotlight | Allow |

All of the above honour `robots.txt`, with the documented caveat that
user-initiated fetches may not. `app/robots.ts` names every search crawler
explicitly and leaves training crawlers to the wildcard, so opting out of
training later is a one-block edit that cannot accidentally break search.

Source: [OpenAI crawler documentation](https://developers.openai.com/api/docs/bots)

### `llms.txt` — **EXPERIMENTAL, not implemented**

No major search or AI provider has committed to consuming it. Adding it is
cheap but currently buys nothing measurable, and shipping speculative files as
though they were ranking factors is exactly what section 9 of the brief warned
against. Revisit if a major provider documents support.

---

## 3. Geographic opportunity

The honest position: the restaurant is **in Buttonwillow**, Kern County, on
West Lerdo Highway roughly a minute from Interstate 5. It is not in Bakersfield
and must never claim to be.

What is legitimately ours:

- **Buttonwillow** — home town. Low competition, low volume.
- **I-5 corridor** — the real prize. Buttonwillow is a standard fuel-and-food
  stop on the LA ↔ Bay Area run, and "where should I eat on I-5" is a question
  people genuinely ask mid-drive.
- **Kern County / Shafter / Bakersfield** — *served*, not *located in*.
  Expressed as `areaServed` in structured data, which is the correct way to
  claim catchment without claiming an address.
- **Commercial drivers** — verified truck parking, high-flow diesel, DEF and
  E85, plaza open 24/7. A hot Punjabi meal at a truck stop is a genuinely
  differentiated offer for Punjabi-speaking drivers, who are a large share of
  California's trucking workforce.

**Known competitor:** *Taste of India*, Buttonwillow — a direct Indian
competitor in the same town. Worth Raj comparing hours, pricing and review
count. Differentiation should rest on what is true: inside the plaza, parking
for rigs, fast counter service, no detour.

**Unverified and must not be published until checked:** exit numbers, distances
in miles, drive times.

---

## 4. Search intent map

| Intent | Example query | Channel | Page | Action |
| --- | --- | --- | --- | --- |
| Local discovery | "indian food near me" | Maps, Google | Home | Directions |
| Local named | "tandoori nights buttonwillow" | Google | Home | Call |
| Corridor | "where to eat on I-5 between LA and SF" | AI, Google | Home / Visit | Directions |
| Corridor, cuisine | "indian food along I-5" | AI, Google | Home | Directions |
| Trucking | "truck stop with indian food california" | AI, forums | Visit | Directions |
| Dish | "butter chicken near me" | Google, Images | Menu | Call |
| Dietary | "vegetarian indian food near bakersfield" | Google, AI | Menu (veg filter) | Call |
| Logistics | "tandoori nights hours" | Google | Visit | Call |
| Novice | "what should I order at an indian restaurant" | AI | Questions | Menu |

No search volumes or difficulty scores are given here because we have no
keyword tool connected. Inventing them would be worse than omitting them.

---

## 5. What is implemented in code

- Canonical `SITE_URL` constant; `robots.txt`, `sitemap.xml`, `metadataBase`
  and all JSON-LD derive from it
- `robots.txt` naming every documented search and AI-search crawler
- `sitemap.xml` with correct host, all 10 URLs, and 49 dish images
- `Restaurant` JSON-LD with address, geo, hours, `areaServed`, `hasMap`,
  `hasMenu`, images, `containedInPlace`
- Full `Menu` graph — 8 sections, 50 items, prices, dietary flags, images
- Plaza `LocalBusiness` linked to the restaurant via `department` + `@id`
- Per-page titles, descriptions, canonicals, Open Graph with a preview image
- Nine customer questions as server-rendered HTML (no FAQ markup, by design)
- Semantic headings, one `h1` per page, descriptive alt text on every image
- 301s from every legacy `.html` URL and from `/qrmenu`
- AVIF/WebP, responsive `srcset`, lazy loading, `fetchpriority` on the LCP hero
- WCAG 2.2 AA contrast throughout; visible focus rings; reduced-motion honoured
- Tap-to-call, directions and menu in a persistent mobile action bar

## 6. What is deliberately NOT implemented

- `FAQPage` markup — support ends 2026-05-07
- `AggregateRating` / `Review` markup — we have no first-party reviews, and
  fabricating them risks a manual action
- `llms.txt` — no documented consumer
- Multilingual pages — see below
- Any AI chatbot — the goal is external AI systems *finding* the restaurant,
  not a widget on the site

### Multilingual — recommendation: not yet

Punjabi is tempting given the driver base, but a machine-translated site is a
liability and the search volume is unproven. If anything, a **Punjabi menu
card in the restaurant** would serve those customers better than translated
web pages. Revisit once Search Console shows real non-English queries.

---

## 7. Roadmap

### Immediate — done in this redesign
Everything in §5.

### First 30 days — Raj
Ranked by impact. All detailed in `OWNER-ACTIONS.md`.

1. Claim/verify the **Google Business Profile** for Tandoori Nights
2. Submit the sitemap to **Google Search Console** and **Bing Webmaster Tools**
3. Install **GA4** (or a privacy-light alternative) to establish a baseline
4. Correct the **wrong hours and fake dishes** on vayapin and MapQuest
5. Create an **Apple Business Connect** listing — feeds Apple Maps and Siri
6. Put a **review QR code** at the counter

### 60–90 days
7. Real photographs of the counter, signage and packaging for the profiles —
   generated imagery is for the website, never for a Maps listing
8. Earn genuine mentions: Kern County food coverage, I-5 road-trip guides,
   trucking publications, Punjabi community media
9. Review responses, every one, within a week
10. First AI visibility test pass (`AI-VISIBILITY-TESTS.md`)
11. Read Search Console query data and revisit this intent map against reality

### Ongoing
- Menu or price change → edit `data/tandoori-menu.json`, nothing else
- Hours change → `config/tandoori.ts`, then update every external profile
- Re-run AI visibility tests quarterly
- Re-read §2 every six months; the AI half dates fastest

---

## 8. Measurement

Install Search Console before anything else — it is free, it is the only
source of real query data, and without a baseline none of this is assessable.

Worth tracking: impressions and clicks split branded vs non-branded; menu page
views; `tel:` clicks; directions clicks; Business Profile calls, direction
requests and photo views; review count and average; Core Web Vitals; referrals
from AI hosts (`chatgpt.com`, `perplexity.ai`) in GA4 referral data.

One caution: a `tel:` click is not a sale and a directions click is not a
visit. Treat them as interest, not revenue.
