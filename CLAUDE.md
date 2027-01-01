# Lerdo Travel Center Sinclair - Project Memory

## Project Overview
Mobile-first website for Lerdo Travel Center Sinclair, a truck stop in Buttonwillow, CA. Built with Next.js 15, TypeScript, and Tailwind CSS.

## Tech Stack
- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v3.4 (`tailwind.config.ts` + PostCSS — not v4)
- **Icons**: Lucide React
- **Utilities**: clsx, tailwind-merge

## Color Palette (Sinclair Brand)
- **Primary Green**: `#008751` (sinclair-green)
- **Secondary Red**: `#E21F26` (sinclair-red)
- **Background**: `#F8F9FA`
- **Charcoal**: `#2B2B2B`
- **Off White**: `#FAFAFA`

## Project Structure
```
/app                    - Next.js App Router pages
/components/ui          - Reusable UI components (Button, Card, Badge, etc.)
/components/features    - Feature-specific components
/lib                    - Utility functions
/config                 - Site configuration (EDIT HERE for business info)
/public                 - Static assets
```

## Key Files to Edit for Business Information
- **`/config/site.ts`** - All business info (name, address, phone, hours, amenities, FAQs)
- **`/tailwind.config.ts`** - Color palette
- **`/app/layout.tsx`** - Site metadata and SEO

## Pages
1. `/` - Homepage (Hero, Quick Info, Amenities, Parking, Fuel, Store, Gallery, FAQ)
2. `/amenities` - Full amenities list
3. `/contact` - Contact form with API route
4. `/jobs` - Now Hiring page
5. `/tandoori-nights/*` - The restaurant subsite (see below)

## Tandoori Nights subsite

Used to be hand-written Bootstrap 3 + jQuery HTML sitting in
`public/tandoori-nights/`. It is now real App Router routes. The old `.html`
URLs 301 to the new ones in `next.config.ts`, so printed material and inbound
links still resolve — **do not remove those redirects.**

- **Pages**: `app/tandoori-nights/{page,menu,about,gallery,contact}`
- **Components**: `components/tandoori/` (its own nav, footer and mobile bar)
- **Business info**: `config/tandoori.ts` — EDIT HERE, not in a page
- **Menu, prices, descriptions**: `data/tandoori-menu.json` — single source of
  truth, typed and loaded via `lib/tandoori.ts`
- **Look**: neutral paper pages (`#F7F6F3`) with near-black text; the hero and
  footer stay dark so the page opens and closes with some drama. Tokens in
  `tailwind.config.ts` are named by ROLE (`page`, `ink`, `muted`, `accent`,
  `onDark`…), so re-theming is a value change, not a class sweep. Cormorant
  Garamond on large headings only, Inter everywhere functional. Accent red is
  the one action colour; brass is vegetarian tags and nothing else. Every
  colour pair is WCAG AA at body size — check before changing a value.
- The travel center `Navbar` returns `null` under `/tandoori-nights` so the two
  identities don't collide.
- **Phone ordering only.** There is no online ordering service — never render
  a checkout or imply one exists.

### Photography
All generated, to one fixed art direction, so the set reads as a single shoot.

- Masters (2048px, reusable for print/signage/social): `brand-assets/photography/`
  — see its README. Excluded from deploys via `.vercelignore`.
- Web copies: `public/tandoori-nights/images/`, derived by `npm run build:images`.
  **Never hand-edit these** — regenerate them from the masters.
  - `dishes/` full styled frames, opened by the lightbox
  - `thumbs/` centre-cropped zooms for menu rows, where the full frame's
    styling would reduce the food to a smudge at 96px
- After replacing images, clear `.next/cache/images` — filenames don't change,
  so Next keeps serving the old optimised bytes and it looks like nothing happened.
- Recipe: `scripts/art-direction.mjs` (the look) + `scripts/image-manifest.mjs`
  (one entry per image) + `scripts/generate-images.mjs` (fal.ai, key in `~/.fal_key`).
- The heroes deliberately bypass `next/image` and use `<picture>`, because
  desktop and mobile are separately composed images and that is art direction
  `next/image` cannot express.

## Mobile-First Design Principles
- Large, thumb-friendly buttons
- High contrast for readability
- Critical info (phone, directions) above the fold
- Touch-optimized UI elements
- Fast loading times

## SEO Features
- JSON-LD structured data (LocalBusiness schema)
- OpenGraph metadata
- Sitemap.xml and robots.txt
- PWA support (manifest.json, service worker)

## Development Commands
```bash
npm run dev    # Start development server
npm run build  # Build for production
npm start      # Start production server
```

## Dependencies
- next: ^16.1.1
- react: ^19.2.3
- lucide-react: ^0.562.0
- tailwindcss: ^3.4.17
- typescript: ^5.9.3
- sharp: ^0.34.5 (dev — image pipeline only)

### Business identity and location
The business is **Lerdo Travel Center Sinclair** — not "Lerdo Travel Plaza",
which is an old name that was wrong across the whole site until Jan 2027, and
not `lerdotravelplaza.com`, a dead host that still appears in comments as a
record of a past bug. Do not reintroduce either.

Coordinates in `config/site.ts` and `config/tandoori.ts` are read off the
Google Maps listing (`0x80eb077fa2fe1835:0x625056e8eae0b4a2` →
35.5003599, -119.5390587), and feed both JSON-LD blocks. They were ~43km out
until Jan 2027. Verify against the listing, never against a geocoded address.

`tandooriConfig.mapsUrl` uses `destination_place_id` so Directions land on the
restaurant's own listing rather than somewhere on a large forecourt.

`tandooriConfig.mapEmbedUrl` deliberately queries by NAME AND ADDRESS. The
legacy `output=embed` endpoint silently ignores `q=place_id:…` and renders a
world map, and a bare lat/lng drops an unlabelled pin next to a neighbouring
business's caption. Embedded maps also need a DEFINITE height — `h-full`
inside a `min-h` parent leaves Google's canvas sized to a fraction of the
frame, which is what broke both maps until Jan 2027.

## Pages (unlisted)
`/tandoori-nights/review` is the QR-card landing page. It is deliberately
absent from the nav, the footer and `app/sitemap.ts`, and sets noindex. Do not
link to it or add it to `robots.txt`.

## Last Updated
2027-01-01
