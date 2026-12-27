# Tandoori Nights — brand assets

Full-resolution originals for the Tandoori Nights photography. Download the
whole `photography/` folder and use it anywhere — printed menus, signage,
coupons, delivery-app listings, social posts, flyers.

These are the **masters**. The website does not serve them directly: they are
around 1.3 MB each and far too heavy for a phone on cellular. Running
`npm run build:images` derives the smaller, compressed web copies in
`public/tandoori-nights/images/`. Keep the masters here and let the script make
the web versions — never the other way round.

## What's here

```
photography/
  dishes/   48 square images, 2048×2048 — one per menu item
  hero/     2 images — a wide one for desktop, a tall one for phones
```

## How they were made

Generated with FLUX 1.1 Pro Ultra via fal.ai, to a single fixed art direction
so the whole set reads as one photoshoot: the same dark weathered-steel
tabletop, the same warm window light from camera left, the same matte charcoal
and hammered copper serving ware, the same colour grade.

The recipe lives in the repo, so the set can be extended later without it
drifting out of style:

| File | What it does |
| --- | --- |
| `scripts/art-direction.mjs` | The shared look — camera, light, surface, vessels |
| `scripts/image-manifest.mjs` | One entry per image, describing only the food |
| `scripts/generate-images.mjs` | Calls fal.ai and writes the masters here |
| `scripts/build-images.mjs` | Derives the web copies into `public/` |

### Adding or replacing a photograph

```bash
# 1. add or edit an entry in scripts/image-manifest.mjs
# 2. see the prompt without spending anything
node scripts/generate-images.mjs --dry --only butter-chicken

# 3. generate it (needs a fal.ai key in ~/.fal_key)
node scripts/generate-images.mjs --only butter-chicken --force

# 4. rebuild the web copies
npm run build:images
```

Without `--force`, anything already on disk is skipped — so an interrupted run
picks up where it stopped instead of paying to redo work.

## Honesty

These are illustrative photographs of the dishes on the menu, not photographs
of a specific order. Portion sizes, plating and garnishes will vary from what
actually comes over the counter.

Nothing here depicts the real building, the real kitchen, the staff, or the
dining area — inventing those and passing them off as real photographs would
be misrepresentation. Use genuine photographs for the premises.

## Licensing

Generated through fal.ai under its commercial-use terms. Check the current
terms at <https://fal.ai/terms> before using these in paid advertising.
