import data from "@/data/tandoori-reviews.json";

/**
 * Customer reviews, as shown on the Tandoori Nights home page.
 *
 * This is a **hand-curated static snapshot** of the restaurant's public Google
 * listing, not a live feed. The project has no Google Places API key, so there
 * is nothing to poll; `data/tandoori-reviews.json` is the single source of
 * truth and refreshing it is a manual edit.
 *
 * Rules for editing that file:
 *  - Quotes stay **verbatim**. Trimming a tail with an ellipsis is fine;
 *    rewording, fixing grammar or merging two reviews is not. These are real
 *    people's public posts and they are attributed by name.
 *  - `listing.rating` and `listing.count` describe the WHOLE listing, which is
 *    what the page cites. Never compute them from the handful of quotes below —
 *    a curated set skews high by construction and the number would be a lie.
 *  - Re-read `listing.rating`/`count` off the listing whenever quotes change,
 *    and bump `capturedOn` so the snapshot's age is visible in the diff.
 *
 * Deliberately NOT wired into `lib/tandoori-schema.ts`. Google's structured
 * data policy disallows review or aggregateRating markup that a business
 * applies to itself, and third-party ratings re-published as first-party
 * schema are exactly the case it names. Display them; do not mark them up.
 */
export type Review = {
  name: string;
  rating: number;
  text: string;
};

export type Listing = {
  /** Average across every review on the listing, not across the quotes here. */
  rating: number;
  /** Total reviews on the listing. */
  count: number;
  url: string;
  capturedOn: string;
};

export const listing: Listing = data.listing;
export const reviews: Review[] = data.reviews;
