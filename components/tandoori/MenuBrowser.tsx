"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { Leaf, Search, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { dishImage, dishThumb, type MenuCategory } from "@/lib/tandoori";
import { Lightbox, type LightboxShot } from "./Lightbox";

/**
 * The menu, with a sticky category rail that tracks scroll position.
 *
 * The filters are intentionally modest: a text search and a vegetarian toggle,
 * both driven off data already in the JSON. Anything more (spice level, sorting)
 * would be inventing facts the kitchen hasn't given us.
 */
export function MenuBrowser({ categories }: { categories: MenuCategory[] }) {
  const [query, setQuery] = useState("");
  const [vegOnly, setVegOnly] = useState(false);
  const [active, setActive] = useState(categories[0]?.id ?? "");
  const railRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return categories
      .map((c) => ({
        ...c,
        items: c.items.filter((i) => {
          if (vegOnly && !i.vegetarian && !i.vegan) return false;
          if (!q) return true;
          return (
            i.name.toLowerCase().includes(q) ||
            i.description.toLowerCase().includes(q)
          );
        }),
      }))
      .filter((c) => c.items.length > 0);
  }, [categories, query, vegOnly]);

  const filtering = query.trim() !== "" || vegOnly;
  const totalShown = filtered.reduce((n, c) => n + c.items.length, 0);

  // Flat list of the photographed items currently on screen, in display order,
  // so the lightbox's next/previous walks the menu as the reader sees it
  // rather than as the JSON happens to be ordered.
  const shots: LightboxShot[] = useMemo(
    () =>
      filtered
        .flatMap((c) => c.items)
        .filter((i) => i.image)
        .map((i) => ({ src: dishImage(i.image)!, caption: i.name })),
    [filtered],
  );
  const [lightboxAt, setLightboxAt] = useState<number | null>(null);

  // Scrollspy. Disabled while filtering, because sections appear and disappear
  // and the highlighted chip would chase them around.
  useEffect(() => {
    if (filtering) return;
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-menu-section]"),
    );
    if (sections.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      // Band across the upper-middle of the viewport: whichever section owns
      // that band is the one the reader is actually looking at.
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [filtering]);

  // Keep the active chip in view on the horizontal mobile rail.
  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const chip = rail.querySelector<HTMLElement>(`[data-chip="${active}"]`);
    if (!chip) return;
    const left = chip.offsetLeft - rail.clientWidth / 2 + chip.clientWidth / 2;
    rail.scrollTo({ left, behavior: "smooth" });
  }, [active]);

  return (
    <>
      {/* Sticky controls */}
      <div className="sticky top-16 z-30 border-b border-tandoor-line bg-tandoor-page/95 backdrop-blur-md md:top-20">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <div
            ref={railRef}
            className="tandoor-no-scrollbar -mx-1 flex gap-1 overflow-x-auto py-3"
          >
            {categories.map((c) => (
              <a
                key={c.id}
                href={`#${c.id}`}
                data-chip={c.id}
                onClick={() => setActive(c.id)}
                className={cn(
                  "shrink-0 whitespace-nowrap rounded-full px-4 py-2.5 text-[0.9375rem] font-medium transition",
                  active === c.id && !filtering
                    ? "bg-tandoor-accent text-white"
                    : "text-tandoor-muted hover:bg-white/5 hover:text-tandoor-ink",
                )}
              >
                {c.title}
              </a>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 pb-3">
            <div className="relative min-w-0 flex-1 sm:max-w-xs">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-tandoor-muted"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search the menu"
                aria-label="Search the menu"
                className="w-full rounded-full border border-tandoor-line bg-tandoor-raised py-2.5 pl-9 pr-9 text-[0.9375rem] text-tandoor-ink placeholder:text-tandoor-muted focus:border-tandoor-accent focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-tandoor-muted hover:text-tandoor-ink"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setVegOnly((v) => !v)}
              aria-pressed={vegOnly}
              className={cn(
                "inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-[0.9375rem] font-medium transition",
                vegOnly
                  ? "border-tandoor-brass bg-tandoor-brass/10 text-tandoor-brass"
                  : "border-tandoor-line text-tandoor-muted hover:text-tandoor-ink",
              )}
            >
              <Leaf className="h-4 w-4" aria-hidden="true" />
              Vegetarian
            </button>

            {filtering && (
              <p
                className="text-sm text-tandoor-muted"
                role="status"
                aria-live="polite"
              >
                {totalShown} {totalShown === 1 ? "dish" : "dishes"}
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        {filtered.length === 0 && (
          <p className="py-24 text-center text-tandoor-muted">
            Nothing matches that. Try a different word, or{" "}
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setVegOnly(false);
              }}
              className="text-tandoor-accent underline underline-offset-4"
            >
              clear the filters
            </button>
            .
          </p>
        )}

        {filtered.map((c) => (
          <section key={c.id} id={c.id} data-menu-section className="py-14 lg:py-16">
            <header className="border-b border-tandoor-line pb-5">
              <h2 className="font-tandoor text-[2.1rem] font-semibold leading-tight tracking-[-0.015em] text-tandoor-ink sm:text-[2.6rem]">
                {c.title}
              </h2>
              <p className="mt-2 text-[0.9375rem] text-tandoor-muted">{c.subtitle}</p>
            </header>

            <ul className="mt-8 grid gap-x-10 gap-y-8 lg:grid-cols-2">
              {c.items.map((item) => (
                <li key={item.name} className="flex gap-4 sm:gap-5">
                  {item.image ? (
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxAt(
                          shots.findIndex((s) => s.src === dishImage(item.image)),
                        )
                      }
                      aria-label={`Enlarge photograph of ${item.name}`}
                      className="group relative h-20 w-20 shrink-0 overflow-hidden rounded-lg sm:h-24 sm:w-24"
                    >
                      <Image
                        src={dishThumb(item.image)!}
                        alt={`${item.name} at Tandoori Nights`}
                        fill
                        sizes="96px"
                        quality={72}
                        loading="lazy"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 bg-black/35 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                      />
                    </button>
                  ) : (
                    <div
                      className="h-20 w-20 shrink-0 rounded-lg bg-tandoor-raised sm:h-24 sm:w-24"
                      aria-hidden="true"
                    />
                  )}

                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline gap-3">
                      <h3 className="text-[1.125rem] font-semibold leading-snug tracking-[-0.01em] text-tandoor-ink">
                        {item.name}
                      </h3>
                      <span
                        className="h-px flex-1 translate-y-[-0.1em] bg-tandoor-line"
                        aria-hidden="true"
                      />
                      <span className="shrink-0 text-[1.0625rem] font-semibold text-tandoor-accent">
                        {item.price ?? (
                          <span className="text-sm font-normal text-tandoor-muted">
                            Just ask
                          </span>
                        )}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-tandoor-muted">
                      {item.description}
                    </p>
                    {(item.vegetarian || item.vegan) && (
                      <p className="mt-2 flex gap-1.5">
                        {item.vegetarian && <Tag>Veg</Tag>}
                        {item.vegan && <Tag>Vegan</Tag>}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <Lightbox
        shots={shots}
        index={lightboxAt}
        onClose={() => setLightboxAt(null)}
        onNavigate={setLightboxAt}
      />
    </>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-tandoor-brass/50 px-2.5 py-1 text-[0.7rem] font-semibold uppercase tracking-wider text-tandoor-brass">
      <Leaf className="h-2.5 w-2.5" aria-hidden="true" />
      {children}
    </span>
  );
}
