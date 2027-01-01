import type { Metadata } from "next";
import { Phone, Clock } from "lucide-react";
import { MenuBrowser } from "@/components/tandoori/MenuBrowser";
import { menu } from "@/lib/tandoori";
import { tandooriConfig as t } from "@/config/tandoori";
import { SectionLabel } from "@/components/tandoori/SectionLabel";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "The full Tandoori Nights menu — butter chicken, biryani, tandoori wings, paneer, fresh naan and more, with prices. Inside Lerdo Travel Center Sinclair off I-5 in Buttonwillow, CA.",
  alternates: { canonical: "/tandoori-nights/menu" },
};

export default function MenuPage() {
  return (
    <>
      <header className="border-b border-tandoor-line pt-28 md:pt-36">
        <div className="mx-auto max-w-6xl px-5 pb-12 lg:px-8">
          <SectionLabel>Tandoori Nights</SectionLabel>
          <h1 className="mt-4 font-tandoor text-[3.25rem] font-semibold leading-[1.02] tracking-[-0.015em] text-tandoor-ink sm:text-[4.5rem]">
            The menu
          </h1>
          <p className="mt-5 max-w-xl text-[1.0625rem] leading-relaxed text-tandoor-muted">
            Cooked to order. Spice level adjusted on request — just say so when
            you order.
          </p>
          <p className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-tandoor-muted">
            <span className="inline-flex items-center gap-2">
              <Clock className="h-4 w-4 text-tandoor-brass" aria-hidden="true" />
              {t.hours.label} {t.hours.display}
            </span>
            <a
              href={t.phoneHref}
              className="inline-flex items-center gap-2 transition hover:text-tandoor-accent"
            >
              <Phone className="h-4 w-4 text-tandoor-brass" aria-hidden="true" />
              Order ahead · {t.phone}
            </a>
          </p>
        </div>
      </header>

      <MenuBrowser categories={menu} />

      <p className="mx-auto max-w-6xl px-5 pb-20 text-xs leading-relaxed text-tandoor-muted lg:px-8">
        Prices and availability are subject to change and tax is not included.
        Soft drinks, coffee and alcoholic beverages are sold in the{" "}
        {t.insideOf} store; you must be 21 or over with valid ID for alcohol.
      </p>
    </>
  );
}
