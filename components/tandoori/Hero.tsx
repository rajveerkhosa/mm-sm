import Link from "next/link";
import { Phone, Navigation, Clock } from "lucide-react";
import { tandooriConfig as t } from "@/config/tandoori";
import { SectionLabel } from "./SectionLabel";

/**
 * Full-bleed opener, and the page's LCP element.
 *
 * Two separately composed frames rather than one crop: the desktop image is a
 * wide table scene, the mobile image is shot vertical so the subject survives a
 * 9:16 viewport. That is art direction, which `next/image` cannot express —
 * two <Image priority> elements would preload *both* files and cost more than
 * they save. A plain <picture> picks exactly one source before the request is
 * made, and the assets are pre-encoded to AVIF/WebP by scripts/optimize-hero.mjs,
 * so nothing is lost by skipping the optimizer here.
 */
const BASE = "/tandoori-nights/images/hero";

// Must match the widths emitted by scripts/optimize-hero.mjs.
const DESKTOP_WIDTHS = [1280, 1920, 2400] as const;
const MOBILE_WIDTHS = [640, 828, 1170] as const;

// Ordered best-first: the browser takes the first type it can decode.
const DESKTOP_FORMATS = [
  { type: "image/avif", ext: "avif" },
  { type: "image/webp", ext: "webp" },
  { type: "image/jpeg", ext: "jpg" },
] as const;
const MOBILE_FORMATS = DESKTOP_FORMATS;

function srcSet(base: string, widths: readonly number[], ext: string) {
  return widths.map((w) => `${BASE}/${base}-${w}w.${ext} ${w}w`).join(", ");
}

export function Hero() {
  return (
    <section className="relative isolate flex min-h-[100svh] items-end overflow-hidden">
      <picture className="absolute inset-0 -z-10">
        {DESKTOP_FORMATS.map(({ type, ext }) => (
          <source
            key={`d-${ext}`}
            media="(min-width: 768px)"
            type={type}
            sizes="100vw"
            srcSet={srcSet("hero-desktop", DESKTOP_WIDTHS, ext)}
          />
        ))}
        {MOBILE_FORMATS.map(({ type, ext }) => (
          <source
            key={`m-${ext}`}
            type={type}
            sizes="100vw"
            srcSet={srcSet("hero-mobile", MOBILE_WIDTHS, ext)}
          />
        ))}
        <img
          src={`${BASE}/hero-mobile-828w.jpg`}
          alt="A spread of Indian dishes — butter chicken, tandoori chicken, basmati rice and fresh naan — on a dark table"
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-center"
        />
      </picture>

      {/* Scrim in three passes. A single flat overlay either greys the food out
          or leaves the type fighting whatever happens to be bright behind it;
          layering lets the photograph keep its contrast in the open right-hand
          area while the text column sits on a genuinely dark field.
            1. bottom-up, heavy   — the type block
            2. left-to-right      — the text column specifically
            3. top bar            — the navigation
          Tuned so body copy clears WCAG AA against the lightest pixel any of
          the hero images actually put under it. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-tandoor-dark via-tandoor-dark/80 via-45% to-tandoor-dark/25"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-tandoor-dark/90 via-tandoor-dark/45 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 -z-10 h-40 bg-gradient-to-b from-tandoor-dark/85 to-transparent"
      />

      {/* Bottom padding has to clear the fixed mobile action bar, which floats
          over this section rather than below it — the hero is 100svh tall, so
          the <main> padding that protects every other page does not help here.
          Extra room on small screens, back to normal once the bar is gone. */}
      <div className="relative mx-auto w-full max-w-6xl px-5 pb-32 pt-32 md:pb-24 lg:px-8 lg:pb-28">
        <SectionLabel onImage>Inside {t.insideOf} · Buttonwillow, CA</SectionLabel>

        <h1 className="mt-5 max-w-3xl font-tandoor text-[3.1rem] font-semibold leading-[1.0] tracking-[-0.02em] text-tandoor-onDark [text-shadow:0_2px_12px_rgb(0_0_0/0.5)] sm:text-6xl lg:text-7xl">
          Bold Indian flavor,
          <br />
          <span className="text-tandoor-accentLtLt">one minute off I-5.</span>
        </h1>

        <p className="mt-6 max-w-xl text-lg leading-relaxed text-tandoor-onDark/90 [text-shadow:0_1px_4px_rgb(0_0_0/0.55)] sm:text-xl">
          Butter chicken, biryani and naan pulled straight from the clay oven —
          cooked fresh, served fast, and worth pulling over for.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <Link
            href="/tandoori-nights/menu"
            className="rounded-full bg-tandoor-accent px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-black/30 transition hover:bg-tandoor-accentLt"
          >
            Explore the menu
          </Link>
          <a
            href={t.phoneHref}
            className="inline-flex items-center gap-2 rounded-full border border-tandoor-onDark/25 px-7 py-3.5 text-sm font-semibold text-tandoor-onDark backdrop-blur-sm transition hover:border-tandoor-onDark/60 hover:bg-white/5"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Order ahead · {t.phone}
          </a>
          <a
            href={t.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full px-5 py-3.5 text-sm font-semibold text-tandoor-onDark/85 transition hover:text-tandoor-onDark"
          >
            <Navigation className="h-4 w-4" aria-hidden="true" />
            Directions
          </a>
        </div>

        <p className="mt-8 inline-flex items-center gap-2 text-base text-tandoor-onDark/85 [text-shadow:0_1px_3px_rgb(0_0_0/0.6)]">
          <Clock className="h-4 w-4 text-tandoor-accentLt" aria-hidden="true" />
          {t.hours.label} · {t.hours.display}
        </p>
      </div>
    </section>
  );
}
