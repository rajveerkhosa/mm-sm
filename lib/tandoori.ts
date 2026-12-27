import menuData from "@/data/tandoori-menu.json";

/**
 * Menu types. The JSON in `data/tandoori-menu.json` is the single source of
 * truth for every item, price and description — edit that file, not a page.
 */
export type MenuItem = {
  name: string;
  description: string;
  /** `null` for items with no fixed price (chutneys on request, store drinks). */
  price: string | null;
  /** Filename within /tandoori-nights/images/dishes/, or null if unphotographed. */
  image: string | null;
  vegetarian: boolean;
  vegan: boolean;
};

export type MenuCategory = {
  id: string;
  title: string;
  subtitle: string;
  items: MenuItem[];
};

export const menu: MenuCategory[] = menuData.categories as MenuCategory[];

/** The full styled photograph — what the lightbox opens. */
export function dishImage(file: string | null): string | null {
  return file ? `/tandoori-nights/images/dishes/${file}` : null;
}

/**
 * A centre-cropped zoom on the dish, built by scripts/build-images.mjs.
 *
 * Menu rows render these at 96px, where the full frame's linen and props
 * would reduce the actual food to a smudge. The crop throws the styling away
 * and keeps the plate; the lightbox still opens the full composition.
 */
export function dishThumb(file: string | null): string | null {
  return file ? `/tandoori-nights/images/thumbs/${file}` : null;
}

/** Look an item up by exact name, across every category. */
export function findItem(name: string): MenuItem | undefined {
  for (const c of menu) {
    const hit = c.items.find((i) => i.name === name);
    if (hit) return hit;
  }
  return undefined;
}

/**
 * The dishes the homepage leads with. Chosen for spread across the menu —
 * a creamy curry, something off the tandoor, rice, a vegetarian plate, bread —
 * so the strip reads as a whole meal rather than five versions of one thing.
 * Each name must exist in the menu; `featuredDishes` drops any that don't so a
 * rename in the JSON degrades to a shorter strip instead of a crash.
 */
const FEATURED_NAMES = [
  "Butter Chicken",
  "Tandoori Wings (6 pcs)",
  "Chicken Biryani",
  "Shahi Paneer",
  "Garlic Naan",
  "Samosa (2 pcs)",
] as const;

export type FeaturedDish = MenuItem & { blurb: string };

/** Short, appetite-first lines for the homepage. Longer menu copy stays in the JSON. */
const FEATURED_BLURBS: Record<string, string> = {
  "Butter Chicken":
    "The one almost everybody orders. Slow-simmered tomato and cream, enough butter to round every edge.",
  "Tandoori Wings (6 pcs)":
    "Yogurt-marinated overnight, then straight onto the clay oven wall until the edges blacken.",
  "Chicken Biryani":
    "Basmati layered with spiced chicken and steamed shut, so the aroma lands when the lid comes off.",
  "Shahi Paneer":
    "Soft cheese in a cashew-thickened tomato gravy — rich, mild, and the vegetarian table's favourite.",
  "Garlic Naan":
    "Slapped onto the tandoor wall, pulled blistered, finished with raw garlic and coriander.",
  "Samosa (2 pcs)":
    "Thick, flaky pastry and spiced potato. The thing to eat in the car before you've left the lot.",
};

export function featuredDishes(): FeaturedDish[] {
  return FEATURED_NAMES.map((n) => {
    const item = findItem(n);
    if (!item) return null;
    return { ...item, blurb: FEATURED_BLURBS[n] ?? item.description };
  }).filter((d): d is FeaturedDish => d !== null);
}

/** Every item that has a photo — used by the gallery. */
export function photographedItems(): MenuItem[] {
  return menu.flatMap((c) => c.items).filter((i) => i.image);
}
