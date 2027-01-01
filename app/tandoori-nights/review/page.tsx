import type { Metadata } from "next";
import Image from "next/image";
import { Star } from "lucide-react";
import { tandooriConfig as t } from "@/config/tandoori";

/**
 * The landing page for the QR code printed on the table card.
 *
 * Deliberately unlisted: nothing links to it, it is absent from
 * `app/sitemap.ts`, and the metadata below sets noindex. `robots.txt` is left
 * alone on purpose — listing the path there would advertise it.
 *
 * It is a plain server component with no client JavaScript. There is no
 * automatic redirect to Google: somebody who scans the card should see the
 * restaurant first and tap through themselves. Everybody sees the same page —
 * no star picker and no "were you happy?" gate in front of the link.
 */

const REVIEW_URL = "https://g.page/r/CaK04OroVlBiEBM/review";

export const metadata: Metadata = {
  title: "Leave a Review",
  description:
    "Leave a Google review for Tandoori Nights in Buttonwillow, CA.",
  robots: { index: false, follow: false },
  // The subsite layout sets a canonical of /tandoori-nights, which every child
  // inherits unless it overrides. An unlisted page must not point search
  // engines at the homepage, so drop the tag entirely rather than retarget it.
  alternates: { canonical: null },
};

export default function ReviewPage() {
  return (
    // Sized so the whole card is visible the moment the page opens, with no
    // scrolling: the fixed nav takes 4rem on phones and the mobile action bar
    // another 4.5rem, and `svh` rather than `vh` so a mobile browser's
    // retracting address bar cannot push the button below the fold.
    <section className="flex min-h-[calc(100svh-8.5rem)] flex-col items-center justify-center px-6 pt-16 text-center md:min-h-[calc(100svh-5rem)] md:pt-20">
      <Logo />

      <h1 className="mt-8 font-tandoor text-[2.5rem] font-semibold leading-[1.05] tracking-[-0.015em] text-tandoor-ink sm:text-5xl">
        How was your food?
      </h1>

      <p className="mt-4 max-w-sm text-[1.0625rem] leading-relaxed text-tandoor-muted">
        Thanks for eating at {t.name}. We&rsquo;d love to hear about it.
      </p>

      <a
        href={REVIEW_URL}
        className="mt-9 inline-flex w-full max-w-xs items-center justify-center gap-2.5 rounded-full bg-tandoor-accent px-8 py-4 text-[1.0625rem] font-semibold text-white shadow-sm transition hover:bg-tandoor-accentHv active:bg-tandoor-accentHv"
      >
        <Star className="h-5 w-5 shrink-0" aria-hidden="true" />
        Leave a Google review
      </a>

      <p className="mt-4 text-[0.8125rem] text-tandoor-muted">
        Google may ask you to sign in first.
      </p>
    </section>
  );
}

/**
 * The painted logo rather than the nav's typographic wordmark: this page is
 * the other half of a printed card, and the mark on that card is this one.
 *
 * The artwork arrived on an opaque white rectangle. The copy in `public/` has
 * had the margin cropped and the background knocked out by a flood fill from
 * the edges — inward, so the white "Indian Cuisine" lettering survives — and
 * therefore sits directly on the paper colour with no white box around it.
 * Master kept in `brand-assets/logo/`.
 */
function Logo() {
  return (
    <Image
      src="/tandoori-nights/logo.png"
      alt={`${t.name} — Indian Cuisine`}
      width={900}
      height={171}
      priority
      className="h-auto w-full max-w-[19rem] sm:max-w-[24rem]"
    />
  );
}
