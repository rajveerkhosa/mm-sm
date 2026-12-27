import Image from "next/image";
import { Reveal } from "./Reveal";
import { dishImage } from "@/lib/tandoori";
import { SectionLabel } from "./SectionLabel";

/**
 * The "why Indian food" band, aimed at two readers at once: somebody who
 * already knows what they want, and somebody who has never ordered it. Claims
 * stay at the level of what the menu actually supports — no invented
 * provenance, no family-recipe story nobody can verify.
 */
const pillars = [
  {
    title: "Straight off the tandoor",
    body:
      "Naan goes onto the wall of a clay oven and comes back blistered in under a minute. Wings and chicken tikka cook the same way — high, dry heat that chars the outside and leaves the inside soft.",
    image: "garlic-naan.jpg",
    alt: "Fresh naan, blistered from the tandoor",
  },
  {
    title: "Gravies built slow",
    body:
      "Onion, tomato, ginger and garlic cooked down until they stop tasting like any one of them. That base is what separates butter chicken from a tomato sauce, and it cannot be rushed.",
    image: "butter-chicken.jpg",
    alt: "Butter chicken in a dark bowl",
  },
  {
    title: "Heat you choose",
    body:
      "Mild by default, because most of the road doesn't want a fight. Say the word and the kitchen takes it up. Korma stays gentle, karahi comes bold, and nothing has to be guessed at.",
    image: "karahi-chicken.jpg",
    alt: "Karahi chicken with peppers and tomato",
  },
];

export function FlavorStory() {
  return (
    <section className="border-y border-tandoor-line bg-tandoor-raised/40">
      <div className="mx-auto max-w-6xl px-5 py-24 lg:px-8 lg:py-32">
        <Reveal className="max-w-2xl">
          <SectionLabel>New to it?</SectionLabel>
          <h2 className="mt-4 font-tandoor text-[2.6rem] font-semibold leading-[1.06] tracking-[-0.015em] text-tandoor-ink sm:text-[3.4rem]">
            Three things worth knowing.
          </h2>
          <p className="mt-5 text-[1.0625rem] leading-relaxed text-tandoor-muted">
            You do not need to know the names to order well. Point at something
            creamy, something charred and something soft to tear, and you will
            have eaten properly.
          </p>
        </Reveal>

        <ul className="mt-16 grid gap-10 md:grid-cols-3 lg:gap-12">
          {pillars.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 90}>
              <div className="relative aspect-[3/2] overflow-hidden rounded-xl">
                <Image
                  src={dishImage(p.image)!}
                  alt={p.alt}
                  fill
                  sizes="(min-width: 768px) 31vw, 100vw"
                  quality={76}
                  className="object-cover"
                />
              </div>
              <h3 className="mt-6 text-xl font-semibold tracking-[-0.01em] text-tandoor-ink">
                {p.title}
              </h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-tandoor-muted">
                {p.body}
              </p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
