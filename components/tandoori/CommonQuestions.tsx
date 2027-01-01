import Link from "next/link";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";
import { tandooriConfig as t } from "@/config/tandoori";

/**
 * Plain answers to what people actually ask before driving to a place they
 * have not been.
 *
 * Written for humans first, but the shape matters for answer engines too:
 * a real question as a heading with a direct answer in the first sentence is
 * the format ChatGPT, Gemini and Perplexity can lift cleanly. Everything here
 * is rendered as server HTML inside <details>, so the text is in the page for
 * a crawler whether or not anyone expands it.
 *
 * No FAQPage structured data: Google ends FAQ rich-result support on
 * 2026-05-07, so the markup would add weight and return nothing. The content
 * is the part that was ever worth having.
 *
 * Every answer below is checkable against config/tandoori.ts, the menu JSON,
 * or the travel center's verified amenity list. Nothing is inferred. Where a fact is
 * not established — card payment at the counter, for one — there is no
 * question about it rather than a confident guess.
 */
const QUESTIONS: { q: string; a: React.ReactNode }[] = [
  {
    q: "Where exactly is Tandoori Nights?",
    a: (
      <>
        Inside Lerdo Travel Center Sinclair at {t.address.street}, {t.address.city},{" "}
        {t.address.state} {t.address.zip} — about a minute from Interstate 5 on
        West Lerdo Highway. It is the same building as the fuel and the store;
        walk in and the counter is right there. There is no separate entrance to
        look for.
      </>
    ),
  },
  {
    q: "What are the hours?",
    a: (
      <>
        {t.hours.label.toLowerCase()}, {t.hours.display}. The travel center around it is
        open 24 hours, but the kitchen keeps those hours.
      </>
    ),
  },
  {
    q: "Can I order ahead?",
    a: (
      <>
        Yes — call{" "}
        <a href={t.phoneHref} className="text-tandoor-accent underline underline-offset-4">
          {t.phone}
        </a>{" "}
        and it will be bagged and hot when you pull in. Phone is the only way to
        order in advance; there is no online ordering or delivery app.
      </>
    ),
  },
  {
    q: "Is there vegetarian food?",
    a: (
      <>
        A lot of it. Eight vegetarian entrées — chana masala, daal makhni,
        bengan bhartha, saag, and four paneer dishes — plus samosas, pakoras,
        the breads and a vegetarian combo. Several are vegan as cooked. The{" "}
        <Link href="/tandoori-nights/menu" className="text-tandoor-accent underline underline-offset-4">
          menu
        </Link>{" "}
        has a vegetarian filter that marks every one.
      </>
    ),
  },
  {
    q: "I have never eaten Indian food. What should I get?",
    a: (
      <>
        Butter chicken with garlic naan. It is mild, creamy and tomato-based,
        and it is the dish most people order first for good reason. If you would
        rather go vegetarian, shahi paneer is the same idea with cheese instead
        of chicken. Mild is the default — nothing arrives hot unless you ask.
      </>
    ),
  },
  {
    q: "Can I get it spicier?",
    a: <>Yes. Say so when you order and the kitchen will take it up.</>,
  },
  {
    q: "Is there truck parking?",
    a: (
      <>
        Yes. Lerdo Travel Center Sinclair has truck parking on site, along with high-flow
        diesel, DEF at the pump and E85. The travel center is open 24 hours even when
        the kitchen is not.
      </>
    ),
  },
  {
    q: "Is it takeout, or can I eat there?",
    a: (
      <>
        Both. You order at the counter and can take it with you or eat at the
        travel center. Most plates are ready in minutes.
      </>
    ),
  },
  {
    q: "How far off I-5 is it?",
    a: (
      <>
        About a minute. The travel center sits on West Lerdo Highway just east of the
        interstate, so it is a short turn off and back on — worth knowing if you
        are driving between Los Angeles and the Bay Area and would rather not
        lose twenty minutes to a detour.
      </>
    ),
  },
];

export function CommonQuestions() {
  return (
    <section className="border-t border-tandoor-line bg-tandoor-raised/50">
      <div className="mx-auto max-w-3xl px-5 py-20 lg:px-8 lg:py-24">
        <Reveal>
          <SectionLabel>Before you stop</SectionLabel>
          <h2 className="mt-4 font-tandoor text-[2.1rem] font-semibold leading-tight tracking-[-0.015em] text-tandoor-ink sm:text-[2.6rem]">
            Common questions
          </h2>
        </Reveal>

        <dl className="mt-10">
          {QUESTIONS.map(({ q, a }, i) => (
            <Reveal key={q} delay={Math.min(i, 4) * 50}>
              <details className="group border-b border-tandoor-line py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[1.0625rem] font-semibold text-tandoor-ink marker:hidden">
                  <dt>{q}</dt>
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-xl leading-none text-tandoor-accent transition-transform duration-300 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <dd className="mt-3 pr-10 text-[1.0625rem] leading-relaxed text-tandoor-muted">
                  {a}
                </dd>
              </details>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
