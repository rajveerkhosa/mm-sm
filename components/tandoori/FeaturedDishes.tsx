import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { featuredDishes, dishImage } from "@/lib/tandoori";
import { Reveal } from "./Reveal";
import { cn } from "@/lib/utils";
import { SectionLabel } from "./SectionLabel";

/**
 * The homepage's appetite pitch. Deliberately not six identical cards: the
 * lead dish runs wide with its copy beside it, the rest fall into a quieter
 * grid. The asymmetry is what stops it reading like a template.
 */
export function FeaturedDishes() {
  const dishes = featuredDishes();
  if (dishes.length === 0) return null;

  const [lead, ...rest] = dishes;

  return (
    <section className="mx-auto max-w-6xl px-5 py-24 lg:px-8 lg:py-32">
      <Reveal>
        <SectionLabel>What to order</SectionLabel>
        <h2 className="mt-4 max-w-2xl font-tandoor text-[2.6rem] font-semibold leading-[1.06] tracking-[-0.015em] text-tandoor-ink sm:text-[3.4rem]">
          Start with these.
        </h2>
      </Reveal>

      {/* Lead dish */}
      <Reveal className="mt-14 grid items-center gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-14">
        <div className="relative aspect-[5/4] overflow-hidden rounded-2xl lg:col-span-7">
          <DishImage
            file={lead.image}
            name={lead.name}
            sizes="(min-width: 1024px) 58vw, 100vw"
          />
        </div>
        <div className="lg:col-span-5">
          <h3 className="font-tandoor text-4xl font-semibold leading-[1.05] tracking-[-0.01em] text-tandoor-ink sm:text-5xl">
            {lead.name.replace(/\s*\(.*\)$/, "")}
          </h3>
          {lead.price && (
            <p className="mt-2 text-lg font-medium text-tandoor-accent">{lead.price}</p>
          )}
          <p className="mt-5 text-[1.0625rem] leading-relaxed text-tandoor-muted">
            {lead.blurb}
          </p>
          <Link
            href="/tandoori-nights/menu"
            className="group mt-7 inline-flex items-center gap-2 text-sm font-semibold text-tandoor-ink"
          >
            See the full menu
            <ArrowRight
              className="h-4 w-4 text-tandoor-accent transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </Reveal>

      {/* The rest */}
      <ul className="mt-16 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
        {rest.map((d, i) => (
          <Reveal as="li" key={d.name} delay={i * 70} className="group">
            <Link href="/tandoori-nights/menu" className="block">
              <div className="relative aspect-[4/5] overflow-hidden rounded-xl">
                <DishImage
                  file={d.image}
                  name={d.name}
                  sizes="(min-width: 1024px) 31vw, (min-width: 640px) 46vw, 100vw"
                  className="transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div className="mt-5 flex items-baseline justify-between gap-4">
                <h3 className="text-xl font-semibold tracking-[-0.01em] text-tandoor-ink">
                  {d.name.replace(/\s*\(.*\)$/, "")}
                </h3>
                {d.price && (
                  <span className="shrink-0 text-base font-semibold text-tandoor-accent">
                    {d.price}
                  </span>
                )}
              </div>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-tandoor-muted">
                {d.blurb}
              </p>
            </Link>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

function DishImage({
  file,
  name,
  sizes,
  className,
}: {
  file: string | null;
  name: string;
  sizes: string;
  className?: string;
}) {
  const src = dishImage(file);
  if (!src) {
    return <div className="h-full w-full bg-tandoor-raised" aria-hidden="true" />;
  }
  return (
    <Image
      src={src}
      alt={`${name} as served at Tandoori Nights`}
      fill
      sizes={sizes}
      quality={78}
      className={cn("object-cover", className)}
    />
  );
}
