/**
 * Tandoori Nights — restaurant configuration.
 *
 * The travel centre's own details live in `config/site.ts`; this file is only the
 * restaurant. Anything a customer could act on (call, drive, show up) is here
 * so it is edited in one place instead of being retyped into every page.
 */
export const tandooriConfig = {
  name: "Tandoori Nights",
  tagline: "Authentic Indian Cuisine",

  // Inside Lerdo Travel Center Sinclair — stated plainly rather than implied,
  // because the location is an advantage for travellers, not something to
  // paper over.
  insideOf: "Lerdo Travel Center Sinclair",

  phone: "(661) 594-8090",
  phoneHref: "tel:+16615948090",
  email: "lerdotc@gmail.com",

  address: {
    street: "24574 West Lerdo Hwy",
    city: "Buttonwillow",
    state: "CA",
    zip: "93206",
    // Read off the restaurant's own Google Maps listing
    // (0x80eb077fa2fe1835:0x625056e8eae0b4a2). These previously pointed at
    // Westside Parkway in Bakersfield, ~43km east of the building, which fed
    // the wrong geo into the Restaurant JSON-LD. Verify against the listing,
    // not against a geocoded address string.
    coordinates: { lat: 35.5003599, lng: -119.5390587 },
  },

  hours: {
    label: "Open Daily",
    display: "11:00 AM – 9:00 PM",
    // schema.org openingHours format
    schema: "Mo-Su 11:00-21:00",
    opens: "11:00",
    closes: "21:00",
  },

  // Directions to the RESTAURANT'S OWN Maps listing, not to a geocoded
  // address string — a travel centre forecourt is a big site and the address
  // alone can drop the pin at the wrong end of it. `destination_place_id` is
  // the stable, documented way to name the exact place; the human-readable
  // `destination` is the fallback Maps shows if the id is ever retired.
  mapsUrl:
    "https://www.google.com/maps/dir/?api=1" +
    "&destination=Tandoori+Nights+Indian+Cuisine%2C+24574+W+Lerdo+Hwy%2C+Buttonwillow%2C+CA+93206" +
    "&destination_place_id=ChIJNRj-on8H64ARorTg6uhWUGI",

  // Phone is the only way to order ahead. There is no online ordering service,
  // so the site must never render a checkout or imply one exists.
  ordering: {
    online: false,
    method: "phone",
  },

  cuisine: ["Indian", "Punjabi"],
  priceRange: "$$",
} as const;

export type TandooriConfig = typeof tandooriConfig;
