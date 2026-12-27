"use client";

import Link from "next/link";
import { BookOpen, Phone, Navigation } from "lucide-react";
import { tandooriConfig } from "@/config/tandoori";

/**
 * The three things somebody on the shoulder of I-5 actually wants: what's on
 * it, how to order it, how to get there. Phone-only, and the layout reserves
 * space for it (`pb-[4.5rem] md:pb-0` on the subsite main) so it never covers
 * the end of a page.
 */
export function MobileActionBar() {
  const items = [
    { label: "Menu", href: "/tandoori-nights/menu", Icon: BookOpen, internal: true },
    { label: "Call", href: tandooriConfig.phoneHref, Icon: Phone, primary: true },
    { label: "Directions", href: tandooriConfig.mapsUrl, Icon: Navigation, external: true },
  ];

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-tandoor-line bg-tandoor-page/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)] md:hidden">
      <nav className="grid grid-cols-3" aria-label="Quick actions">
        {items.map(({ label, href, Icon, internal, external, primary }) => {
          const className = [
            "flex flex-col items-center justify-center gap-1 py-2.5 text-[0.7rem] font-semibold tracking-wide transition",
            primary ? "text-tandoor-accent" : "text-tandoor-ink",
          ].join(" ");
          const inner = (
            <>
              <Icon className="h-5 w-5" aria-hidden="true" />
              {label}
            </>
          );
          return internal ? (
            <Link key={label} href={href} className={className}>
              {inner}
            </Link>
          ) : (
            <a
              key={label}
              href={href}
              className={className}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              {inner}
            </a>
          );
        })}
      </nav>
    </div>
  );
}
