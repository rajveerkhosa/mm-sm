import type { Metadata } from "next";
import Link from "next/link";
import { SectionLabel } from "@/components/tandoori/SectionLabel";
import { GalleryGrid, type GalleryShot } from "@/components/tandoori/GalleryGrid";
import { dishImage } from "@/lib/tandoori";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Photographs of the food at Tandoori Nights — curries, tandoori dishes, fresh breads and desserts. Inside Lerdo Travel Center Sinclair, Buttonwillow CA.",
  alternates: { canonical: "/tandoori-nights/gallery" },
};

/**
 * A curated set rather than every photograph we own — the menu page already
 * shows all of them. Each entry carries an explicit span so the mosaic has a
 * deliberate rhythm instead of a uniform grid, and a real caption so the alt
 * text is never just a filename.
 */
const shots: GalleryShot[] = (
  [
    ["butter-chicken.jpg", "Butter chicken", "sm:col-span-2 sm:row-span-2", "aspect-square"],
    ["tandoori-wings.jpg", "Tandoori wings", "", "aspect-square"],
    ["garlic-naan.jpg", "Garlic naan", "", "aspect-square"],
    ["chicken-biryani.jpg", "Chicken biryani", "sm:col-span-2", "aspect-[2/1]"],
    ["shahi-paneer.jpg", "Shahi paneer", "", "aspect-square"],
    ["samosa.jpg", "Samosa", "", "aspect-square"],
    ["tandoori-chicken-8.jpg", "Tandoori chicken", "sm:col-span-2 sm:row-span-2", "aspect-square"],
    ["saag-paneer.jpg", "Saag paneer", "", "aspect-square"],
    ["goat-curry.jpg", "Goat curry", "", "aspect-square"],
    ["mango-lassi.jpg", "Mango lassi", "", "aspect-square"],
    ["gulab-jamun.jpg", "Gulab jamun", "", "aspect-square"],
    ["chana-masala.jpg", "Chana masala", "sm:col-span-2", "aspect-[2/1]"],
  ] as const
).map(([file, caption, span, ratio]) => ({
  src: dishImage(file)!,
  caption,
  span,
  ratio,
}));

export default function GalleryPage() {
  return (
    <>
      <header className="pt-28 md:pt-36">
        <div className="mx-auto max-w-6xl px-5 lg:px-8">
          <SectionLabel>Gallery</SectionLabel>
          <h1 className="mt-4 font-tandoor text-[3.25rem] font-semibold leading-[1.02] tracking-[-0.015em] text-tandoor-ink sm:text-[4.5rem]">
            The food.
          </h1>
          <p className="mt-5 max-w-xl text-[1.0625rem] leading-relaxed text-tandoor-muted">
            Tap any photograph to see it full size.{" "}
            <Link
              href="/tandoori-nights/menu"
              className="text-tandoor-accent underline underline-offset-4 hover:text-tandoor-accent"
            >
              Everything is on the menu
            </Link>
            , with prices.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-20">
        <GalleryGrid shots={shots} />
      </div>
    </>
  );
}
