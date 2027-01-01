import { SITE_URL } from "@/config/site";
import { tandooriConfig as t } from "@/config/tandoori";
import { menu, dishImage } from "@/lib/tandoori";

/**
 * JSON-LD for the Tandoori Nights subsite.
 *
 * Built from `data/tandoori-menu.json` and `config/tandoori.ts` rather than
 * hand-written, so the markup physically cannot drift from what the pages
 * render — the single most common way structured data turns into a penalty.
 *
 * What each block is actually worth, labelled honestly:
 *
 *   Restaurant / LocalBusiness — CONFIRMED. Google documents this for the
 *   knowledge panel and local results. This is the block that matters.
 *
 *   Menu / MenuSection / MenuItem — SUPPORTED, not CONFIRMED. Valid
 *   Schema.org, and it gives AI answer engines an unambiguous machine-readable
 *   menu with prices. It does NOT produce a Google rich result: Google sources
 *   menu data from Business Profile and Actions Center feeds, not page markup.
 *   Worth having for retrieval; worth nothing for SERP decoration.
 *
 *   BreadcrumbList — CONFIRMED. Google documents breadcrumb rich results.
 *
 * Deliberately absent: FAQPage (Google ends FAQ rich-result support on
 * 2026-05-07, so it buys nothing), and AggregateRating/Review — inventing
 * either would be fabricating reputation and is a manual-action risk.
 */

export const TANDOORI_URL = `${SITE_URL}/tandoori-nights`;
const RESTAURANT_ID = `${TANDOORI_URL}#restaurant`;

const address = {
  "@type": "PostalAddress",
  streetAddress: t.address.street,
  addressLocality: t.address.city,
  addressRegion: t.address.state,
  postalCode: t.address.zip,
  addressCountry: "US",
} as const;

/** Prices in the JSON are display strings ("$12.99"); Offer wants a number. */
function priceValue(price: string | null): string | null {
  if (!price) return null;
  const n = price.replace(/[^0-9.]/g, "");
  return n === "" ? null : n;
}

function menuSchema() {
  return {
    "@type": "Menu",
    "@id": `${TANDOORI_URL}/menu#menu`,
    name: `${t.name} menu`,
    url: `${TANDOORI_URL}/menu`,
    inLanguage: "en-US",
    hasMenuSection: menu.map((section) => ({
      "@type": "MenuSection",
      name: section.title,
      description: section.subtitle,
      hasMenuItem: section.items.map((item) => {
        const price = priceValue(item.price);
        const img = dishImage(item.image);
        return {
          "@type": "MenuItem",
          name: item.name,
          description: item.description,
          ...(img ? { image: `${SITE_URL}${img}` } : {}),
          // Only assert a dietary restriction we can prove from the data.
          ...(item.vegan
            ? { suitableForDiet: "https://schema.org/VeganDiet" }
            : item.vegetarian
              ? { suitableForDiet: "https://schema.org/VegetarianDiet" }
              : {}),
          ...(price
            ? {
                offers: {
                  "@type": "Offer",
                  price,
                  priceCurrency: "USD",
                  availability: "https://schema.org/InStock",
                },
              }
            : {}),
        };
      }),
    })),
  };
}

/** The Restaurant entity. Emitted once, from the subsite layout. */
export function restaurantSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": RESTAURANT_ID,
    name: t.name,
    description:
      "Indian and Punjabi restaurant inside Lerdo Travel Center Sinclair in Buttonwillow, California, one minute from Interstate 5. Butter chicken, biryani, tandoori dishes and fresh naan, cooked to order.",
    url: TANDOORI_URL,
    telephone: t.phone,
    email: t.email,
    servesCuisine: [...t.cuisine],
    priceRange: t.priceRange,
    currenciesAccepted: "USD",
    // No reservations system exists, and takeout is how the counter works.
    acceptsReservations: false,
    takeaway: true,
    hasMenu: menuSchema(),
    address,
    geo: {
      "@type": "GeoCoordinates",
      latitude: t.address.coordinates.lat,
      longitude: t.address.coordinates.lng,
    },
    hasMap: t.mapsUrl,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday", "Tuesday", "Wednesday", "Thursday",
          "Friday", "Saturday", "Sunday",
        ],
        opens: t.hours.opens,
        closes: t.hours.closes,
      },
    ],
    // The geographic story the business actually has: a highway stop serving
    // travellers plus the surrounding Kern County communities.
    areaServed: [
      { "@type": "City", name: "Buttonwillow" },
      { "@type": "City", name: "Bakersfield" },
      { "@type": "City", name: "Shafter" },
      { "@type": "AdministrativeArea", name: "Kern County" },
    ],
    image: [
      `${SITE_URL}/tandoori-nights/images/hero/hero-desktop-1920w.jpg`,
      `${SITE_URL}/tandoori-nights/images/dishes/butter-chicken.jpg`,
      `${SITE_URL}/tandoori-nights/images/dishes/tandoori-chicken.jpg`,
    ],
    // Models the real arrangement: a restaurant operating inside the travel center.
    containedInPlace: {
      "@type": "LocalBusiness",
      "@id": SITE_URL,
      name: t.insideOf,
      address,
    },
    parentOrganization: { "@id": SITE_URL },
  };
}

/** Breadcrumbs for a subsite page. `trail` excludes the restaurant home. */
export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { name: "Lerdo Travel Center Sinclair", url: SITE_URL },
      { name: "Tandoori Nights", url: TANDOORI_URL },
      ...trail.map((c) => ({ name: c.name, url: `${TANDOORI_URL}${c.path}` })),
    ].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/** Serialises JSON-LD for a <script> tag, escaping the one sequence that matters. */
export function jsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
