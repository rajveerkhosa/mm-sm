# Tandoori Nights & Lerdo Travel Plaza — your to-do list

Everything here needs an account login, a phone, or you standing in the
restaurant. None of it can be done in code.

Written to be self-contained: exact click paths, copy-paste text, and what to
watch out for. Work top to bottom — it is ordered by impact, not effort.

**Total time for items 1–6: about three hours, spread over a week.**

---

## ⚠️ Do this first — two minutes

**Revoke the fal.ai API key.**

The key was pasted as a screenshot into a chat transcript, so treat it as
public. Anyone who has it can bill your account.

1. Go to <https://fal.ai/dashboard/keys>
2. Delete the key beginning `fal_sk_7b004246…`
3. Don't create a replacement unless you're generating more photos. If you do,
   never paste it into a chat — save it to a file instead.

- [ ] Done

---

## 1. Google Business Profile for Tandoori Nights

**Impact: highest of anything on this list. Time: ~45 min. Cost: free.**

### Why

Right now Yelp lists the plaza under *Gas Stations* and there is no restaurant
listing anywhere. Someone opening Google Maps and searching "Indian food near
me" in Buttonwillow **cannot find you**. A Business Profile is how you appear
in Maps, in the local 3-pack, and in most AI assistants' restaurant answers —
they lean on Maps data far more than on your website.

### You are eligible

A restaurant inside another business can have its own profile. Google's
guidelines name "a Restaurant/Cafe/Bar inside of a Hotel/Motel" as an allowed
case, and their worked example is Nobu inside the Hard Rock Hotel.
[Guidelines](https://support.google.com/business/answer/3038177?hl=en)

### Steps

1. Search Google Maps for **"Tandoori Nights Buttonwillow"**.
   - If a listing exists → click it → **"Claim this business"**
   - If not → <https://business.google.com> → **Add your business**
2. **Business name — type exactly:**
   ```
   Tandoori Nights
   ```
   ❌ Never "Tandoori Nights (inside Lerdo Travel Plaza)" or "Tandoori Nights
   Indian Restaurant Buttonwillow". Adding location or keywords to the name is
   a named violation and gets listings suspended.
3. **Categories**
   - Primary: `Indian restaurant`
   - Additional: `Punjabi restaurant`, `Takeout restaurant`
4. **Address**
   ```
   24574 W Lerdo Hwy
   Buttonwillow, CA 93206
   ```
   Then **drag the map pin to the restaurant door**, not the fuel island.
   Google will offer to verify — postcard or phone.
5. **Hours — 11:00 AM to 9:00 PM, all seven days.**
   Not 24/7. The plaza is 24/7; the kitchen is not. That exact error is
   already published elsewhere (see item 4) and it is the most damaging
   listing mistake there is — people drive to closed restaurants and leave
   one-star reviews.
6. **Links**
   - Website: `https://lerdotravelcenter.com/tandoori-nights`
   - Menu: `https://lerdotravelcenter.com/tandoori-nights/menu`
   - Order ahead: leave blank (phone only — do not point this at a delivery app)
7. **Phone:** `(661) 594-8090`
8. **Attributes** — tick: Dine-in, Takeout, Vegetarian options, Vegan options,
   Wheelchair-accessible parking *(only if true)*.
   Do **not** tick Delivery.
9. **Description** — paste this (737 chars, inside Google's 750 limit):

   ```
   Tandoori Nights serves Punjabi and North Indian food inside Lerdo Travel
   Plaza in Buttonwillow, about a minute off Interstate 5. Butter chicken,
   chicken and goat biryani, karahi chicken, tandoori wings and chicken tikka
   come off the clay oven, alongside eight vegetarian entrees including chana
   masala, daal makhni, saag and four paneer dishes. Breads are baked to order
   — naan, garlic naan, tandoori roti and stuffed paratha. Order at the
   counter and eat in or take it with you, or call ahead and it will be bagged
   and hot when you arrive. Spice level is adjusted on request. Truck parking,
   fuel, DEF and E85 are on site and the plaza is open 24 hours. Open daily
   11am to 9pm.
   ```

10. **Photos — real ones only.** At least 10 to start: food you actually
    served, the counter, signage, the takeout packaging, the storefront.

    > **Important:** the photography on the website is AI-generated and is
    > licensed for the website. Do **not** upload it to Google, Yelp or Apple.
    > Those platforms require real imagery of the business, and getting caught
    > costs trust you can't buy back. Your phone camera is fine — natural
    > light, no flash, shoot the food as it actually leaves the counter.

### Also fix the plaza profile

Open Lerdo Travel Plaza's own profile and make sure it is still categorised as
a travel centre / gas station and has **not** added "Indian restaurant".
Google is explicit that the parent business should not absorb a department's
category — doing so makes both listings weaker.

- [ ] Restaurant profile created/claimed
- [ ] Verified (postcard or phone)
- [ ] 10+ real photos uploaded
- [ ] Plaza profile category checked

---

## 2. Search Console and analytics

**Impact: high. Time: ~30 min. Cost: free.**

You currently have **no analytics installed at all** — no Search Console, no
GA4, nothing. There is no baseline, so right now nothing on this list can be
measured. Do this before the Business Profile goes live if you can, so you
have a genuine before/after.

### Google Search Console

1. <https://search.google.com/search-console>
2. Add property → **Domain** → `lerdotravelcenter.com`
3. It gives you a TXT record. Add it in your DNS (Vercel dashboard →
   your project → Settings → Domains, or wherever the domain is registered).
4. Once verified: **Sitemaps** → submit
   ```
   https://lerdotravelcenter.com/sitemap.xml
   ```
5. **URL Inspection** → paste `https://lerdotravelcenter.com/tandoori-nights`
   → **Request indexing**. Repeat for the `/menu` page.

> Worth knowing: until today the sitemap pointed at `lerdotravelplaza.com`,
> a domain that does not exist. That's now fixed, but it means Google has
> never successfully read a sitemap for this site. Submitting it is a real
> unlock, not a formality.

### Bing Webmaster Tools

<https://www.bing.com/webmasters> → it can import directly from Search
Console in one click. Worth the two minutes: Bing's index feeds **Microsoft
Copilot and ChatGPT search**.

### Analytics

Pick one:
- **GA4** — <https://analytics.google.com>, free, most detailed, needs a
  cookie consent banner in most readings of CCPA
- **Vercel Analytics** — you're already on Vercel, one toggle, no cookie
  banner needed
- **Plausible** — ~$9/mo, no cookie banner, simplest

**Send me the measurement ID** and I'll wire it in properly with consent
handled. Don't paste it in chat if it's a secret key — GA4 measurement IDs
(`G-XXXXXXX`) are public and safe to share.

- [ ] Search Console verified
- [ ] Sitemap submitted
- [ ] Both pages indexing-requested
- [ ] Bing imported
- [ ] Analytics chosen + ID sent to me

---

## 3. Apple Business Connect

**Impact: medium-high. Time: ~20 min. Cost: free.**

Feeds Apple Maps, Siri and Spotlight. Nobody local bothers with this, which is
exactly why it's worth doing — half the drivers on I-5 are asking Siri.

1. <https://businessconnect.apple.com>
2. Sign in with an Apple ID, add **Tandoori Nights**
3. Same details as item 1: name, address, hours 11am–9pm, phone, website,
   category *Restaurant → Indian*
4. Verify (phone call or document)
5. Add real photos

- [ ] Done

---

## 4. Correct the wrong information already out there

**Impact: high. Time: ~30 min.**

This is what AI assistants are reading about you *today*. Found 2026-12-27.

### vayapin.com — the worst one

<https://vayapin.com/us-tandorinights>

Publishing:
- ❌ "open 24/7" — you're 11am–9pm
- ❌ Lamb Biryani — you serve **goat** biryani
- ❌ Paneer Butter Masala — you have shahi paneer and paneer tikka masala
- ❌ Kebabs — not on your menu

Find their contact/correction link and send:

```
Subject: Correction request — Tandoori Nights, Buttonwillow CA

Hello,

Your listing for Tandoori Nights (24574 W Lerdo Hwy, Buttonwillow, CA 93206)
contains several factual errors. I am the owner.

Incorrect:
- Hours listed as "open 24/7". Correct hours are 11:00 AM to 9:00 PM daily.
- Menu lists Lamb Biryani, Paneer Butter Masala and kebabs. We do not serve
  any of these items.

Correct information:
- Hours: 11:00 AM – 9:00 PM, seven days
- Phone: (661) 594-8090
- Website: https://lerdotravelcenter.com/tandoori-nights
- Menu: https://lerdotravelcenter.com/tandoori-nights/menu

Please correct the listing or remove it. Thank you.

Rajveer Khosa
```

### MapQuest

<https://www.mapquest.com/us/california/tandoori-nights-812602211>
Check hours, phone and website. There's usually a "Claim this business" or
"Suggest an edit" link.

### Yelp

The plaza is listed as **Gas Stations** with 58 photos. Consider adding
Tandoori Nights as its own restaurant listing:
<https://biz.yelp.com>

### Why this matters more than it looks

Google, Apple and the AI assistants all cross-check facts across sources. When
five places agree on your hours, everything trusts all of them. When they
disagree, every one of them gets discounted — and the wrong answer sometimes
wins.

- [ ] vayapin contacted
- [ ] MapQuest checked
- [ ] Yelp decided

---

## 5. Reviews

**Impact: high, but slow. Start now.**

You have no review presence as a restaurant. This is the strongest trust
signal that exists and the one that takes longest to build.

### Get the link

Once the Business Profile is live: open it → **Ask for reviews** → copy the
short link (`g.page/r/…`).

### Put it where customers are

- Print it as a **QR code** (any free generator) and tape it at the counter
- Add it to receipts if your POS allows
- Send it to me and I'll add a tasteful review link to the website

### Ask out loud

The single most effective thing: when someone says the food was good, say
*"would you mind leaving us a Google review?"* That's it. Most people say yes
and never get asked.

### Rules — these matter

✅ Asking every customer
✅ QR codes and signage
✅ Replying to every review, good and bad

❌ Paying for reviews or offering discounts for them — prohibited everywhere,
   and Google removes them
❌ Asking only the happy customers (review gating) — against policy
❌ Writing reviews yourself or asking staff to
❌ Putting fake star ratings on the website — I deliberately left review markup
   off the site for this reason. Once you have real reviews, tell me and I'll
   add them properly with attribution.

### Replying

Positive: short and specific. *"Glad the butter chicken hit the spot — thanks
for stopping in."*

Negative: don't argue. *"Sorry this wasn't right. We'd like to fix it — call
us at (661) 594-8090."* Then actually fix whatever it was.

- [ ] Review link obtained
- [ ] QR code at counter
- [ ] Asking customers

---

## 6. Facts I need from you

I've assumed the first two from the old site and shipped them. If any are
wrong, tell me and I'll correct the site, the schema and these docs.

| Question | What I assumed | Where it appears |
| --- | --- | --- |
| Hours still 11am–9pm daily? | Yes | Every page, structured data, all listings |
| Closed any holidays? | No | Listings need exceptions set |
| **Do you take cards at the counter?** | **Unknown — left out** | Common question; I refused to guess |
| Same legal entity as the plaza? | Unknown | Affects how the Business Profile is set up |
| Facebook / Instagram? | None found | Old site had dead links; I can add real ones to schema |
| **Where do printed QR codes point?** | Unknown | See warning below |
| Truck parking free / time limited? | Not published | Will only publish once confirmed |

### ⚠️ The QR code question

The site redirects `/qrmenu` to the new menu. **But** your older repo
(`rajveerkhosa/tandoori-nights`) still serves a live page at
`rajveerkhosa.github.io/tandoori-nights/qrmenu/` with the **old menu, no
prices, and images hotlinked from another restaurant's website**.

If your printed coupons or table QR codes point *there*, customers are seeing
the old menu. Scan one of your printed codes and tell me what URL comes up —
if it's that one, I'll fix that repo too.

---

## 7. Earning mentions (60–90 days)

This is what actually moves AI recommendations — assistants cite corroborated
third-party sources, not what a business says about itself.

Each needs a real angle:

- **Kern County / Bakersfield food press** — "a proper Indian kitchen at a
  truck stop" is a genuinely good story
- **I-5 road-trip guides** — "where to eat between LA and the Bay Area" is a
  perennial article and you're a legitimate answer
- **Trucking publications and driver forums** — hot Punjabi food with parking
  for rigs is a real service
- **Punjabi community media in the Central Valley**

❌ Don't buy backlinks, commission Reddit threads, or pay for "features". It's
detectable and for a business this local the damage is permanent.

---

## 8. Keeping it current

| When | Do |
| --- | --- |
| Prices or dishes change | Edit `data/tandoori-menu.json` — one file, the whole site follows |
| Hours change | Edit `config/tandoori.ts`, then update Google, Apple, Yelp, MapQuest |
| New real photos | Upload to Google/Apple/Yelp (not the website — that's the generated set) |
| Monthly | Check Search Console for errors; reply to reviews |
| Quarterly | Run `AI-VISIBILITY-TESTS.md`; re-read `STRATEGY.md` §2 |

---

## What's already done in code

So you don't redo it:

- Fixed `robots.txt` and `sitemap.xml` pointing at a **dead domain** —
  site-wide, had been broken the whole time
- Full `Restaurant` + `Menu` structured data, 50 items with prices, generated
  from the menu file so it can't drift
- Plaza and restaurant linked as parent/department for search engines and AI
- `robots.txt` explicitly welcoming Google, Bing, Apple, ChatGPT, Claude and
  Perplexity's **search** crawlers (training crawlers left to your choice)
- Image sitemap with 49 dish photos
- Nine customer questions in plain HTML on the site
- Removed a shower amenity claim that wasn't true
- Redirects from every old `.html` URL and `/qrmenu`

Detail: `STRATEGY.md`. Testing method: `AI-VISIBILITY-TESTS.md`.
