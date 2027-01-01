import type { Metadata } from "next";
import { MapPin, Phone, Clock, Mail, Navigation, Truck } from "lucide-react";
import { Reveal } from "@/components/tandoori/Reveal";
import { CommonQuestions } from "@/components/tandoori/CommonQuestions";
import { tandooriConfig as t } from "@/config/tandoori";
import { SectionLabel } from "@/components/tandoori/SectionLabel";

export const metadata: Metadata = {
  title: "Visit",
  description:
    "Tandoori Nights is at 24574 West Lerdo Hwy, Buttonwillow, CA 93206, inside Lerdo Travel Center Sinclair off I-5. Open daily 11am–9pm. Call (661) 594-8090 to order ahead.",
  alternates: { canonical: "/tandoori-nights/contact" },
};

export default function ContactPage() {
  const fullAddress = `${t.address.street}, ${t.address.city}, ${t.address.state} ${t.address.zip}`;

  return (
    <>
      <header className="pt-28 md:pt-36">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <SectionLabel>Visit</SectionLabel>
          <h1 className="mt-4 font-tandoor text-[3.25rem] font-semibold leading-[1.02] tracking-[-0.015em] text-tandoor-ink sm:text-[4.5rem]">
            Come find us.
          </h1>
          <p className="mt-5 max-w-xl text-[1.0625rem] leading-relaxed text-tandoor-muted">
            We are inside {t.insideOf} — the same building as the fuel, the
            store and the parking. Walk in and the counter is right there.
          </p>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <dl className="space-y-8">
              <Item Icon={MapPin} term="Address">
                <a
                  href={t.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-tandoor-accent"
                >
                  {t.address.street}
                  <br />
                  {t.address.city}, {t.address.state} {t.address.zip}
                </a>
                <p className="mt-2 text-sm text-tandoor-muted">
                  Inside {t.insideOf}, just off Interstate&nbsp;5.
                </p>
              </Item>

              <Item Icon={Phone} term="Phone">
                <a href={t.phoneHref} className="transition hover:text-tandoor-accent">
                  {t.phone}
                </a>
                <p className="mt-2 text-sm text-tandoor-muted">
                  Call ahead and we will have it bagged and hot when you arrive.
                  Phone is the only way to order in advance — there is no online
                  ordering.
                </p>
              </Item>

              <Item Icon={Clock} term="Hours">
                {t.hours.label}
                <br />
                {t.hours.display}
              </Item>

              <Item Icon={Mail} term="Email">
                <a
                  href={`mailto:${t.email}`}
                  className="break-all transition hover:text-tandoor-accent"
                >
                  {t.email}
                </a>
                <p className="mt-2 text-sm text-tandoor-muted">
                  For catering questions and anything that is not an order.
                </p>
              </Item>

              <Item Icon={Truck} term="Parking">
                Car and truck parking on site
                <p className="mt-2 text-sm text-tandoor-muted">
                  Room for rigs — the travel center is built for them.
                </p>
              </Item>
            </dl>

            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href={t.phoneHref}
                className="inline-flex items-center gap-2 rounded-full bg-tandoor-accent px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-tandoor-accentHv"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call to order
              </a>
              <a
                href={t.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-tandoor-line px-7 py-3.5 text-sm font-semibold text-tandoor-ink transition hover:border-tandoor-line hover:bg-white/5"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                Directions
              </a>
            </div>
          </Reveal>

          {/* Definite height, for the same reason as the home page's map:
              `h-full` against a `min-h` parent gave Google a canvas smaller
              than the frame and the map drew into one corner of it. */}
          <Reveal delay={120} className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-tandoor-line">
              <iframe
                title={`Map showing ${t.name} at ${fullAddress}`}
                src={t.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block h-[24rem] w-full border-0 grayscale-[0.35] contrast-[1.05] sm:h-[28rem] lg:h-[34rem]"
              />
            </div>
          </Reveal>
        </div>
      </section>

      <CommonQuestions />
    </>
  );
}

function Item({
  Icon,
  term,
  children,
}: {
  Icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  term: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-4 border-t border-tandoor-line pt-6">
      <Icon className="mt-1 h-5 w-5 shrink-0 text-tandoor-accent" aria-hidden={true} />
      <div className="min-w-0">
        <dt className="text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-tandoor-brass">
          {term}
        </dt>
        <dd className="mt-1.5 text-base leading-relaxed text-tandoor-ink">
          {children}
        </dd>
      </div>
    </div>
  );
}
