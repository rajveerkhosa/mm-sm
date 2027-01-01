/**
 * Tandoori Nights — restaurant configuration.
 *
 * The travel centre's own details live in `config/site.ts`; this file is only the
 * restaurant. Anything a customer could act on (call, drive, show up) is here
 * so it is edited in one place instead of being retyped into every page.
 */
/**
 * The restaurant's own entry in Google Maps.
 *
 * Everything that has to point at the actual building — directions, the
 * embedded map — is derived from this id rather than from a geocoded address
 * string. The travel center forecourt is a big site with more than one
 * business on it, and an address alone lands the pin wherever Google decides
 * the parcel's centre is, which is not the door.
 *
 * It encodes the same place as the listing's `0x80eb077fa2fe1835:0x625056e8eae0b4a2`.
 */
const PLACE_ID = "ChIJNRj-on8H64ARorTg6uhWUGI";

/** Human-readable fallback Maps shows if the id is ever retired. */
const PLACE_LABEL =
  "Tandoori Nights Indian Cuisine, 24574 W Lerdo Hwy, Buttonwillow, CA 93206";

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

  placeId: PLACE_ID,

  /** Turn-by-turn directions, opened by every "Directions" control. */
  mapsUrl:
    "https://www.google.com/maps/dir/?api=1" +
    `&destination=${encodeURIComponent(PLACE_LABEL)}` +
    `&destination_place_id=${PLACE_ID}`,

  /**
   * Source for the embedded maps. Must be rendered inside an iframe.
   *
   * Queried by NAME AND ADDRESS, not by place id and not by bare coordinates.
   * The legacy `output=embed` endpoint silently ignores a `place_id:` query
   * and falls back to a world map, and a lat/lng query drops an unlabelled
   * pin whose nearest caption is the neighbouring business — which reads as
   * if that is where you are going. Name and address resolves to the listing
   * and labels the pin "Tandoori Nights Indian Cuisine".
   */
  mapEmbedUrl: `https://maps.google.com/maps?q=${encodeURIComponent(PLACE_LABEL)}&z=16&output=embed`,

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
