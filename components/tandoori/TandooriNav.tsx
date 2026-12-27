"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, Menu as MenuIcon, X, ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import { tandooriConfig } from "@/config/tandoori";

const links = [
  { label: "Menu", href: "/tandoori-nights/menu" },
  { label: "Gallery", href: "/tandoori-nights/gallery" },
  { label: "About", href: "/tandoori-nights/about" },
  { label: "Visit", href: "/tandoori-nights/contact" },
];

export function TandooriNav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // The home hero is full-bleed, so the bar starts transparent there and only
  // gains a background once it would otherwise sit on top of content.
  const overHero = pathname === "/tandoori-nights";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the sheet on route change, Escape, or growing past the breakpoint.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 768 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      document.body.style.overflow = "";
    };
  }, [open]);

  // Solid whenever a transparent bar would be unreadable or in the way:
  // scrolled down, on a page with no hero behind it, or with the sheet open.
  const solid = scrolled || !overHero || open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-500",
        solid
          ? "bg-tandoor-page/95 backdrop-blur-md border-b border-tandoor-line"
          : "bg-gradient-to-b from-black/55 to-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-5 md:h-20 lg:px-8">
        <Link
          href="/tandoori-nights"
          className="group mr-auto flex flex-col leading-none"
          aria-label="Tandoori Nights home"
        >
          <span className={cn("font-tandoor text-[1.35rem] font-semibold tracking-tight md:text-2xl", solid ? "text-tandoor-ink" : "text-white")}>
            Tandoori<span className="text-tandoor-accent">.</span>
          </span>
          <span className={cn("mt-0.5 text-[0.58rem] font-medium uppercase tracking-[0.3em]", solid ? "text-tandoor-muted" : "text-white/70")}>
            Nights
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Restaurant">
          {links.map((l) => {
            const active = pathname === l.href;
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative text-[0.95rem] font-medium tracking-wide transition-colors",
                  solid
                    ? active
                      ? "text-tandoor-ink"
                      : "text-tandoor-muted hover:text-tandoor-ink"
                    : // transparent over the photograph: keep it near-white
                      // and shadowed so it never sinks into a bright patch
                      "text-white/90 hover:text-white [text-shadow:0_1px_4px_rgb(0_0_0/0.7)]",
                )}
              >
                {l.label}
                <span
                  className={cn(
                    "absolute -bottom-1.5 left-0 h-px bg-tandoor-accent transition-all duration-300",
                    active ? "w-full" : "w-0",
                  )}
                />
              </Link>
            );
          })}
        </nav>

        <a
          href={tandooriConfig.phoneHref}
          className="hidden items-center gap-2 rounded-full bg-tandoor-accent px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-tandoor-accentHv md:inline-flex"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          Call to Order
        </a>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="tandoor-mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          className={cn("inline-flex h-10 w-10 items-center justify-center rounded-full transition md:hidden", solid ? "text-tandoor-ink hover:bg-black/5" : "text-white hover:bg-white/10")}
        >
          {open ? <MenuIconSwap open /> : <MenuIconSwap />}
        </button>
      </div>

      {/* Mobile sheet */}
      <div
        id="tandoor-mobile-nav"
        hidden={!open}
        className="border-t border-tandoor-line bg-tandoor-page md:hidden"
      >
        <nav className="flex flex-col px-5 py-3" aria-label="Restaurant">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="border-b border-tandoor-line py-4 text-lg font-medium text-tandoor-ink last:border-0"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/"
            className="mt-3 inline-flex items-center gap-2 py-3 text-sm text-tandoor-muted"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to {tandooriConfig.insideOf}
          </Link>
        </nav>
      </div>
    </header>
  );
}

function MenuIconSwap({ open }: { open?: boolean }) {
  return open ? <X className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />;
}
