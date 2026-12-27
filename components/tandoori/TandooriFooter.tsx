import Link from "next/link";
import { MapPin, Phone, Clock, ArrowLeft } from "lucide-react";
import { tandooriConfig as t } from "@/config/tandoori";

export function TandooriFooter() {
  return (
    <footer className="border-t border-tandoor-darkLine bg-tandoor-dark">
      <div className="mx-auto max-w-6xl px-5 py-14 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <span className="font-tandoor text-2xl font-semibold text-tandoor-onDark">
              Tandoori<span className="text-tandoor-accentLt">.</span>
            </span>
            <p className="mt-1 text-[0.6rem] font-medium uppercase tracking-[0.3em] text-tandoor-onDarkMut">
              Nights
            </p>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-tandoor-onDarkMut">
              Punjabi cooking served hot inside {t.insideOf}, one minute off
              Interstate&nbsp;5.
            </p>
          </div>

          <FooterCol title="Find us" Icon={MapPin}>
            <a
              href={t.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-tandoor-onDark"
            >
              {t.address.street}
              <br />
              {t.address.city}, {t.address.state} {t.address.zip}
            </a>
          </FooterCol>

          <FooterCol title="Order ahead" Icon={Phone}>
            <a href={t.phoneHref} className="transition hover:text-tandoor-onDark">
              {t.phone}
            </a>
            <p className="mt-2 text-tandoor-onDarkMut">Call ahead for pickup.</p>
          </FooterCol>

          <FooterCol title="Hours" Icon={Clock}>
            {t.hours.label}
            <br />
            {t.hours.display}
          </FooterCol>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-tandoor-darkLine pt-6 text-xs text-tandoor-onDarkMut sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {t.name}. All rights reserved.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 transition hover:text-tandoor-onDark"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            {t.insideOf}
          </Link>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  Icon,
  children,
}: {
  title: string;
  Icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h2 className="flex items-center gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.22em] text-tandoor-accentLt">
        <Icon className="h-3.5 w-3.5" aria-hidden={true} />
        {title}
      </h2>
      <div className="mt-3 text-sm not-italic leading-relaxed text-tandoor-onDarkMut">
        {children}
      </div>
    </div>
  );
}
