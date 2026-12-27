import { Phone, Navigation } from "lucide-react";
import { Reveal } from "./Reveal";
import { tandooriConfig as t } from "@/config/tandoori";

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden border-t border-tandoor-line bg-tandoor-raised/50">
      {/* A warm coal glow behind the type, instead of another photograph. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[30rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-tandoor-accent/18 blur-[120px]"
      />
      <div className="relative mx-auto max-w-3xl px-5 py-24 text-center lg:py-32">
        <Reveal>
          <h2 className="font-tandoor text-[2.6rem] font-semibold leading-[1.06] tracking-[-0.015em] text-tandoor-ink sm:text-[3.4rem]">
            Your next good meal is one exit away.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[1.0625rem] leading-relaxed text-tandoor-muted">
            Call ahead and it will be hot and bagged when you pull in. Or just
            walk up to the counter — we are here every day from eleven.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a
              href={t.phoneHref}
              className="inline-flex items-center gap-2 rounded-full bg-tandoor-accent px-8 py-4 text-sm font-semibold text-white transition hover:bg-tandoor-accentHv"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call {t.phone}
            </a>
            <a
              href={t.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-tandoor-line px-8 py-4 text-sm font-semibold text-tandoor-ink transition hover:border-tandoor-line hover:bg-white/5"
            >
              <Navigation className="h-4 w-4" aria-hidden="true" />
              Get directions
            </a>
          </div>

          <p className="mt-8 text-sm text-tandoor-muted">
            {t.address.street}, {t.address.city}, {t.address.state} {t.address.zip}
            {" · "}
            {t.hours.label} {t.hours.display}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
