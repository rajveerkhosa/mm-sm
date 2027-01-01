import { MapPin, Clock, Phone, Truck, Fuel, Clock3 } from "lucide-react";
import { Reveal } from "./Reveal";
import { tandooriConfig as t } from "@/config/tandoori";
import { SectionLabel } from "./SectionLabel";

/**
 * Location as the advantage it actually is. Honest about the setting — this is
 * a counter inside a travel center, not a dining room — and leans on the thing
 * that setting genuinely gives a traveller: everything else is already here.
 */
export function LocationBand() {
  // Only amenities marked available in config/site.ts. Showers are listed
  // there as "Coming Soon" (available: false) and must not be claimed here —
  // a driver who detours for a shower that does not exist is a worse outcome
  // than one who never stopped.
  const perks = [
    { Icon: Truck, label: "Truck parking on site" },
    { Icon: Fuel, label: "Diesel, DEF and E85" },
    { Icon: Clock3, label: "Travel center open 24/7" },
  ];

  return (
    <section className="mx-auto max-w-6xl px-5 py-24 lg:px-8 lg:py-32">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <SectionLabel>Finding us</SectionLabel>
          <h2 className="mt-4 font-tandoor text-[2.6rem] font-semibold leading-[1.06] tracking-[-0.015em] text-tandoor-ink sm:text-[3.4rem]">
            One exit. One minute. Hot food.
          </h2>
          <p className="mt-5 text-[1.0625rem] leading-relaxed text-tandoor-muted">
            We cook inside {t.insideOf} on West Lerdo Highway, just off
            Interstate&nbsp;5 at Buttonwillow. Pull in, order at the counter, and
            eat in or take it with you — most plates are ready in minutes, and
            calling ahead makes it faster still.
          </p>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
            {perks.map(({ Icon, label }) => (
              <li key={label} className="inline-flex items-center gap-2 text-sm text-tandoor-muted">
                <Icon className="h-4 w-4 text-tandoor-brass" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>

          <dl className="mt-10 space-y-5">
            <Row Icon={MapPin} term="Address">
              <a
                href={t.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-tandoor-accent"
              >
                {t.address.street}, {t.address.city}, {t.address.state} {t.address.zip}
              </a>
            </Row>
            <Row Icon={Clock} term="Hours">
              {t.hours.label} · {t.hours.display}
            </Row>
            <Row Icon={Phone} term="Order ahead">
              <a href={t.phoneHref} className="transition hover:text-tandoor-accent">
                {t.phone}
              </a>
            </Row>
          </dl>

          <a
            href={t.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-9 inline-flex rounded-full bg-tandoor-accent px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-tandoor-accentHv"
          >
            Get directions
          </a>
        </Reveal>

        {/* The iframe gets a DEFINITE height, not `h-full` inside a
            `min-h` parent. Percentage heights resolve against a definite
            parent height; `min-h` is not one, so the old chain left Google's
            canvas sized to something smaller than the box and the map
            rendered into the top-left corner of an empty rounded rectangle. */}
        <Reveal delay={120}>
          <div className="overflow-hidden rounded-2xl border border-tandoor-line">
            <iframe
              title={`Map showing ${t.name} at ${t.address.street}, ${t.address.city}`}
              src={t.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-[20rem] w-full border-0 grayscale-[0.35] contrast-[1.05] sm:h-[24rem] lg:h-[30rem]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Row({
  Icon,
  term,
  children,
}: {
  Icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  term: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-4">
      <Icon className="mt-0.5 h-5 w-5 shrink-0 text-tandoor-accent" aria-hidden={true} />
      <div>
        <dt className="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-tandoor-muted">
          {term}
        </dt>
        <dd className="mt-1 text-base text-tandoor-ink">{children}</dd>
      </div>
    </div>
  );
}
