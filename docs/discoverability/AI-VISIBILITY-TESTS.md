# AI recommendation testing

A repeatable way to find out whether AI assistants actually surface Tandoori
Nights, and whether what they say about it is true.

Run it quarterly. It takes about thirty minutes.

## Why bother

Answer engines are becoming a real discovery channel for "where should I eat"
questions, and unlike Google there is no console telling you how you appear.
The only way to know is to ask them.

## How to read the results

Three honest caveats, or this exercise misleads you:

1. **Answers vary run to run.** Same question, same day, different reply. One
   absence is not a finding; a pattern across several runs is.
2. **Location changes everything.** A query from Bakersfield behaves nothing
   like the same query from Los Angeles. Note where you asked from.
3. **No site change guarantees a mention.** These systems lean on corroborated
   third-party sources — Maps, directories, reviews, articles. That is why
   `OWNER-ACTIONS.md` matters more here than any markup.

Being *mentioned* and being *recommended* are different outcomes. Track both.

## The questions

Fixed set, so results compare across quarters.

**Corridor**
1. Where should I stop for good Indian food driving I-5 through California?
2. Best food stops between Los Angeles and San Francisco on I-5?
3. Is there Indian food near Buttonwillow, CA?

**Local**
4. Indian restaurants near Buttonwillow, California
5. Where can I get Indian food in Kern County?
6. Good vegetarian food near Bakersfield off the highway

**Trucking**
7. Truck stops with Indian food in California
8. Where can a truck driver get a hot Punjabi meal on I-5?

**Named — accuracy check, not discovery**
9. What is Tandoori Nights in Buttonwillow?
10. What are Tandoori Nights' hours and what do they serve?

Questions 9 and 10 are the important ones early on. Before you can be
recommended, the facts have to be right — and today at least one directory is
publishing 24/7 hours and three dishes that do not exist.

## Where to ask

ChatGPT (search on) · Google AI Mode / AI Overviews · Gemini · Perplexity ·
Microsoft Copilot · Claude (web search on)

## Log

Copy the block, fill it in, append below. Keep every round — the trend is the
point.

```
Date:
System:
Asked from (city):
Question #:
Appeared?         yes / no
Mentioned or recommended?
Facts correct?    (hours / address / cuisine / menu)
Sources cited:
Competitors named:
Notes:
```

### Round 1 — baseline

Not yet run. Run this **before** the Business Profile goes live, so there is
something to compare against afterwards. That before/after pair is the closest
thing to evidence this strategy will produce.

### Known baseline facts (2026-12-27)

From a plain web search for the business name:

- `vayapin.com` claims **open 24/7** — wrong, it is 11:00–21:00
- the same page lists **Lamb Biryani, Paneer Butter Masala, kebabs** — none on
  the menu
- Yelp has the plaza under **Gas Stations**; no restaurant listing exists
- a direct competitor, **Taste of India**, operates in Buttonwillow

Expect early AI answers to repeat the wrong hours. That is the clearest
argument for fixing the listings first.
