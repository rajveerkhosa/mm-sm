# Things only Raj can do

Code cannot reach any of this — it needs account access, a phone, or being
physically at the restaurant. Ordered by impact. The first two are worth more
than everything in the codebase combined.

Strategy and reasoning: `STRATEGY.md`.

---

## 1. Google Business Profile for Tandoori Nights — highest impact

A restaurant operating inside another business **is eligible** for its own
profile. Google's guidelines name "a Restaurant/Cafe/Bar inside of a
Hotel/Motel" as an allowed case and say independent public-facing departments
should have their own listing. Their worked example is Nobu inside the Hard
Rock Hotel.

Right now Yelp lists the plaza under **Gas Stations** and there is no
restaurant listing anywhere — so a person searching Maps for Indian food near
Buttonwillow cannot find you. This is the gap.

**Do this:**

1. Search Google Maps for "Tandoori Nights Buttonwillow". If a listing exists,
   claim it. If not, create one at <https://business.google.com>.
2. Name it exactly **Tandoori Nights**. Not "Tandoori Nights (inside Lerdo
   Travel Plaza)" — Google names containment suffixes as a violation and it
   can get the listing suspended.
3. Primary category: **Indian restaurant**. Secondary: *Punjabi restaurant*,
   *Takeout restaurant*.
4. Address: 24574 W Lerdo Hwy, Buttonwillow, CA 93206. Drag the **map pin** to
   the restaurant entrance, not the fuel island.
5. Hours: **11:00–21:00, every day.** Not 24/7 — the plaza is 24/7, the
   kitchen is not, and that error is already loose on the web (see §4).
6. Website: `https://lerdotravelcenter.com/tandoori-nights`
   Menu link: `https://lerdotravelcenter.com/tandoori-nights/menu`
7. Phone: (661) 594-8090
8. Attributes: dine-in, takeout, vegetarian options, vegan options. Do **not**
   tick delivery — there isn't any.
9. Photos: **real ones only.** Food you actually served, the counter, signage,
   packaging. The website's generated photography must never go on a Maps
   listing; it breaks platform rules and the trust is not recoverable.

Also: make sure the **plaza** profile stays a travel-centre/gas-station
category and does not add "Indian restaurant" — Google is explicit that the
parent should not absorb the department's category.

---

## 2. Search Console and analytics — do before anything else changes

Without a baseline, nothing below can be judged.

1. **Google Search Console** — <https://search.google.com/search-console>.
   Add `lerdotravelcenter.com` as a Domain property (DNS verification through
   whoever holds the domain). Submit `https://lerdotravelcenter.com/sitemap.xml`.
2. **Bing Webmaster Tools** — <https://www.bing.com/webmasters>. Can import
   straight from Search Console. Worth it: Bing feeds Copilot and ChatGPT.
3. **Analytics** — GA4 at <https://analytics.google.com>, or a lighter
   cookie-free option like Plausible or Vercel Analytics. Send me the
   measurement ID and I will wire it up properly with consent handled.

Current state: **no analytics of any kind is installed.**

---

## 3. Apple Business Connect — free, and nobody does it

Feeds Apple Maps, Siri and Spotlight. iPhone drivers asking Siri for food
nearby are exactly your customer.

<https://businessconnect.apple.com> — claim or create, same details as §1.

---

## 4. Correct the wrong information already published

Found 2026-12-27. These are being read by AI assistants right now.

- **vayapin.com/us-tandorinights** — says **open 24/7** (wrong, 11–9) and
  lists **Lamb Biryani, Paneer Butter Masala and kebabs**, none of which you
  serve. Request a correction or removal.
- **MapQuest** — `mapquest.com/us/california/tandoori-nights-812602211`.
  Check hours, phone and website.
- **Yelp** — the plaza is listed under Gas Stations. Consider adding Tandoori
  Nights as a separate restaurant listing.

Consistency is the point. When Google, Apple and three directories agree on
the same name, address, phone and hours, every system trusts all of them more.
When they disagree, everything is discounted.

---

## 5. Reviews

You have no visible review presence as a restaurant. This is the strongest
trust signal available and the slowest to build, so start now.

- Once the Business Profile exists it gives you a short review link. Put it on
  a **QR code at the counter** and on receipts.
- Ask every happy customer. Asking is allowed; **paying or incentivising is
  not**, and filtering for positive-only is prohibited on every major platform.
- Reply to all of them, good and bad, within a week.
- When there are genuine reviews, tell me — I can display them on the site
  with proper attribution. Until then there is no review markup on the site,
  deliberately: fake ratings are a manual-action risk and I will not add them.

---

## 6. Facts I still need confirmed

Blocking honest copy. I have assumed the first two from the previous live site
and will keep them until told otherwise.

| Question | Assumed | Why it matters |
| --- | --- | --- |
| Hours still 11:00–21:00 daily? | Yes | On every page, in schema, and in each listing |
| Any days closed — holidays? | None | Wrong hours is the most damaging listing error |
| Card accepted at the restaurant counter? | **Unknown — not published** | Common pre-visit question; omitted rather than guessed |
| Is the restaurant the same legal entity as the plaza? | Unknown | Changes how the Business Profile is structured |
| Any social accounts? | None found | The old site had dead `#` links; schema can list real ones |
| Where do printed QR codes point? | Unknown | If they hit the old GitHub Pages repo, that still serves the stale price-less menu |
| Truck parking free / time-limited? | Unverified | Only publish once confirmed |

---

## 7. Earning genuine mentions

Slow, legitimate, and the thing that actually moves AI recommendations —
assistants cite corroborated sources, not self-description.

Worth approaching, with a real angle each:

- **Kern County / Bakersfield food press** — an Indian kitchen at a truck stop
  is a genuinely good story
- **I-5 road-trip guides** — "where to eat between LA and the Bay Area" is a
  perennial article and you are a legitimate answer
- **Trucking publications and driver forums** — hot Punjabi food with parking
  for rigs is a real service to that audience
- **Punjabi community media in the Central Valley**

Do not buy links, commission fake Reddit threads, or pay for coverage. It is
detectable, and for a business this local the reputational downside is real.
