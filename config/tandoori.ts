/**
 * Tandoori Nights — restaurant configuration.
 *
 * The plaza's own details live in `config/site.ts`; this file is only the
 * restaurant. Anything a customer could act on (call, drive, show up) is here
 * so it is edited in one place instead of being retyped into every page.
 */
export const tandooriConfig = {
  name: "Tandoori Nights",
  tagline: "Authentic Indian Cuisine",

  // Inside Lerdo Travel Plaza — stated plainly rather than implied, because the
  // location is an advantage for travellers, not something to paper over.
  insideOf: "Lerdo Travel Plaza",

  phone: "(661) 594-8090",
  phoneHref: "tel:+16615948090",
  email: "lerdotc@gmail.com",

  address: {
    street: "24574 West Lerdo Hwy",
    city: "Buttonwillow",
    state: "CA",
    zip: "93206",
    coordinates: { lat: 35.3619, lng: -119.1012 },
  },

  hours: {
    label: "Open Daily",
    display: "11:00 AM – 9:00 PM",
    // schema.org openingHours format
    schema: "Mo-Su 11:00-21:00",
    opens: "11:00",
    closes: "21:00",
  },

  mapsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=24574+W+Lerdo+Hwy%2C+Buttonwillow%2C+CA+93206",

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
