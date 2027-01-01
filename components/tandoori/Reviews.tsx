import { Star } from "lucide-react";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";
import { listing, reviews } from "@/lib/tandoori-reviews";

/**
 * What customers actually said, quoted verbatim from the restaurant's Google
 * listing.
 *
 * The headline number is the listing's own average across all
 * {listing.count} reviews — not the average of the six quotes below, which are
 * picked and would flatter. Anyone can check it: the whole band links out.
 *
 * Stars are drawn in the accent red, never brass. Brass means vegetarian on
 * this subsite and nothing else.
 */
export function Reviews() {
  return (
    <section className="border-t border-tandoor-line">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:py-24 lg:px-8 lg:py-32">
        <Reveal className="max-w-2xl">
          <SectionLabel>From the road</SectionLabel>
          <h2 className="mt-4 font-tandoor text-[2.6rem] font-semibold leading-[1.06] tracking-[-0.015em] text-tandoor-ink sm:text-[3.4rem]">
            People keep stopping back.
          </h2>

          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
            <Stars value={5} />
            <p className="text-[1.0625rem] text-tandoor-ink">
              <span className="font-semibold">{listing.rating}</span>{" "}
              <span className="text-tandoor-muted">
                from {listing.count} Google reviews
              </span>
            </p>
          </div>
        </Reveal>

        {/* Phones get a swipeable row, not six stacked cards — stacked, this
            band ran about six screens tall and buried the FAQ under it. The
            card peeking in from the right edge is what says "there are more",
            so the row bleeds past the page gutter rather than ending flush.
            From `sm` up there is room for a real grid and it becomes one.

            tabIndex makes the row scrollable by keyboard, which a scroll
            container owes anyone not using a touchscreen. It costs one extra
            tab stop on desktop, where the grid does not scroll — worth it. */}
        <ul
          tabIndex={0}
          aria-label="Customer reviews"
          className="-mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:mt-14 sm:grid sm:snap-none sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 lg:grid-cols-3 lg:gap-8"
        >
          {reviews.map((r, i) => (
            <Reveal
              as="li"
              key={r.name}
              delay={i * 70}
              className="w-[78vw] shrink-0 snap-start sm:w-auto sm:shrink"
            >
              <figure className="flex h-full flex-col rounded-xl border border-tandoor-line bg-tandoor-raised/60 p-5 sm:p-6">
                <Stars value={r.rating} className="mb-4" />
                {/* Clamped on phones so every card in the row is the same
                    height and none of them is a wall of text; the full quote
                    stays in the markup, and `line-clamp` supplies the ellipsis
                    itself rather than us cutting the string and risking a
                    half-word. Unclamped from `sm` up, where there is room. */}
                <blockquote className="line-clamp-[7] flex-1 text-[0.95rem] leading-relaxed text-tandoor-ink sm:line-clamp-none">
                  &ldquo;{r.text}&rdquo;
                </blockquote>
                <figcaption className="mt-5 border-t border-tandoor-line pt-4 text-sm font-medium text-tandoor-muted">
                  {r.name}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-10 sm:mt-12">
          <a
            href={listing.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[0.95rem] font-semibold text-tandoor-accent transition hover:text-tandoor-accentHv"
          >
            Read all {listing.count} reviews on Google
            <span aria-hidden="true">&rarr;</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}

/**
 * Five glyphs, with the unfilled ones still drawn so the row always reads as
 * "x out of five" rather than as a count. One label for the whole row, and the
 * glyphs hidden from assistive tech, so a screen reader hears the rating once.
 */
function Stars({ value, className }: { value: number; className?: string }) {
  return (
    <span
      className={["inline-flex gap-0.5", className].filter(Boolean).join(" ")}
      role="img"
      aria-label={`${value} out of 5 stars`}
    >
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          className={
            i < Math.round(value)
              ? "h-4 w-4 fill-tandoor-accent text-tandoor-accent"
              : "h-4 w-4 text-tandoor-line"
          }
          aria-hidden="true"
        />
      ))}
    </span>
  );
}
