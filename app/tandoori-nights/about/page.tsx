import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/tandoori/Reveal";
import { dishImage } from "@/lib/tandoori";
import { tandooriConfig as t } from "@/config/tandoori";
import { SectionLabel } from "@/components/tandoori/SectionLabel";

export const metadata: Metadata = {
  title: "About",
  description:
    "Tandoori Nights cooks Punjabi and North Indian food inside Lerdo Travel Center Sinclair in Buttonwillow, California — one minute off Interstate 5. Open daily 11am–9pm.",
  alternates: { canonical: "/tandoori-nights/about" },
};

export default function AboutPage() {
  return (
    <>
      <header className="pt-28 md:pt-36">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <SectionLabel>About us</SectionLabel>
          <h1 className="mt-4 max-w-3xl font-tandoor text-[3.25rem] font-semibold leading-[1.04] tracking-[-0.015em] text-tandoor-ink sm:text-[4.5rem]">
            A proper Indian kitchen, in an unlikely place.
          </h1>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <div className="space-y-6 text-[1.0625rem] leading-relaxed text-tandoor-muted">
              <p className="font-tandoor text-2xl leading-snug text-tandoor-ink">
                Tandoori Nights is an Indian kitchen inside {t.insideOf}, on West
                Lerdo Highway just off Interstate&nbsp;5 in Buttonwillow.
              </p>
              <p>
                It is a counter, not a dining room — and that is the point. You
                are already stopping. The fuel is here, the parking is here, the
                restrooms are here. What is usually missing at a stop like this
                is food anyone would choose on purpose.
              </p>
              <p>
                So the menu is built the way a neighbourhood Punjabi kitchen
                builds one. Gravies are cooked down slowly rather than mixed to
                order. Bread goes into a real tandoor and comes out blistered.
                Chicken is marinated overnight before it ever sees heat. None of
                that is unusual for Indian food; it is only unusual to find it
                where the trucks park.
              </p>
              <p>
                The result draws a crowd that doesn&apos;t usually share a table:
                drivers who have learned to time their stop around it, families
                from Buttonwillow and Bakersfield, and travellers who came in for
                fuel and left planning to come back.
              </p>
              <p>
                If you have never ordered Indian food before, say so at the
                counter. Mild is the default, nobody will rush you, and the
                cooking is more approachable than the names suggest.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                href="/tandoori-nights/menu"
                className="rounded-full bg-tandoor-accent px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-tandoor-accentHv"
              >
                See the menu
              </Link>
              <Link
                href="/tandoori-nights/contact"
                className="rounded-full border border-tandoor-line px-7 py-3.5 text-sm font-semibold text-tandoor-ink transition hover:border-tandoor-line hover:bg-white/5"
              >
                Find us
              </Link>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
              <Image
                src={dishImage("tandoori-wings.jpg")!}
                alt="Tandoori wings, charred from the clay oven"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                quality={80}
                className="object-cover"
              />
            </div>
            <dl className="mt-8 grid grid-cols-2 gap-6">
              <Fact term="Cuisine">Punjabi &amp; North Indian</Fact>
              <Fact term="Hours">{t.hours.display}, daily</Fact>
              <Fact term="Ordering">Counter &amp; phone ahead</Fact>
              <Fact term="Inside">{t.insideOf}</Fact>
            </dl>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function Fact({ term, children }: { term: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-tandoor-line pt-4">
      <dt className="text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-tandoor-brass">
        {term}
      </dt>
      <dd className="mt-1.5 text-sm text-tandoor-ink">{children}</dd>
    </div>
  );
}
