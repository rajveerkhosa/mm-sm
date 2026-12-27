"use client";

import { useState } from "react";
import Image from "next/image";
import { Expand } from "lucide-react";
import { Reveal } from "./Reveal";
import { Lightbox, type LightboxShot } from "./Lightbox";

export type GalleryShot = LightboxShot & {
  /** Extra grid spans for the mosaic rhythm. */
  span?: string;
  /** Aspect ratio class used when the tile is not a tall one. */
  ratio?: string;
};

export function GalleryGrid({ shots }: { shots: GalleryShot[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      <ul className="grid auto-rows-auto grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        {shots.map((s, i) => {
          const tall = s.span?.includes("row-span-2");
          return (
            <Reveal
              as="li"
              key={s.src}
              delay={(i % 4) * 60}
              className={`group relative overflow-hidden rounded-xl ${s.span ?? ""}`}
            >
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`Enlarge photograph of ${s.caption}`}
                className={`relative block w-full ${tall ? "h-full min-h-[14rem]" : (s.ratio ?? "aspect-square")}`}
              >
                <Image
                  src={s.src}
                  alt={`${s.caption} at Tandoori Nights`}
                  fill
                  sizes="(min-width: 1024px) 45vw, (min-width: 640px) 48vw, 50vw"
                  quality={78}
                  loading={i < 4 ? "eager" : "lazy"}
                  className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/45 text-white opacity-0 backdrop-blur-sm transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  <Expand className="h-3.5 w-3.5" />
                </span>
                <span className="absolute bottom-0 left-0 right-0 translate-y-2 p-4 text-left text-sm font-semibold tracking-wide text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                  {s.caption}
                </span>
              </button>
            </Reveal>
          );
        })}
      </ul>

      <Lightbox shots={shots} index={open} onClose={() => setOpen(null)} onNavigate={setOpen} />
    </>
  );
}
