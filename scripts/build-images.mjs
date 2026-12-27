/**
 * Derives the web image set from the masters in brand-assets/photography/.
 *
 *   node scripts/build-images.mjs
 *
 * Two different jobs, because the two kinds of image are served differently:
 *
 *  - Dishes go through next/image, which handles format and width negotiation
 *    at request time. All they need here is to stop being 2048px, 1.3MB
 *    masters — next/image still has to read the source file, so shipping the
 *    master would make every cold request slow for no benefit.
 *
 *  - Heroes bypass next/image because they are art-directed (a separate
 *    vertical composition for mobile), which only <picture> can express. So
 *    their full ladder of widths and formats has to be built ahead of time.
 *
 * Safe to re-run; everything is overwritten from the masters.
 */
import sharp from "sharp";
import { readdir, mkdir, stat } from "node:fs/promises";
import path from "node:path";

const MASTERS = "brand-assets/photography";
const WEB = "public/tandoori-nights/images";

/**
 * Thumbnails are small, but the lightbox opens these near full-screen, so the
 * source has to stay big enough to enlarge cleanly. This only sets the
 * optimizer's input — next/image still serves the grid a much smaller
 * derivative, so a bigger number here costs repo size, not user bandwidth.
 */
const DISH_WIDTH = 1600;
const DISH_QUALITY = 82;

const HERO_WIDTHS = {
  "hero-desktop": [1280, 1920, 2400],
  "hero-mobile": [640, 828, 1170],
};
const HERO_QUALITY = { avif: 46, webp: 70, jpeg: 78 };

const kb = (n) => `${(n / 1024).toFixed(0)}kb`;

/**
 * How much of the master to keep for a thumbnail, as a fraction of its width.
 *
 * The masters are styled scenes — linen, brass, whole spices, negative space.
 * That reads beautifully at full size and turns to mush at 96px, where the
 * actual food ends up a few dozen pixels across. Thumbnails therefore get a
 * centre crop that throws away the styling and keeps the dish.
 *
 * The art direction puts the dish centrally in every frame ("filling two
 * thirds", "centred", "close in"), so a fixed centre crop is reliable here and
 * avoids a saliency pass that could wander.
 */
const THUMB_CROP = 0.66;
const THUMB_SIZE = 600;

async function buildDishes() {
  const dir = path.join(MASTERS, "dishes");
  const out = path.join(WEB, "dishes");
  const thumbs = path.join(WEB, "thumbs");
  await mkdir(out, { recursive: true });
  await mkdir(thumbs, { recursive: true });

  const files = (await readdir(dir)).filter((f) => /\.jpe?g$/i.test(f));
  let before = 0;
  let after = 0;

  for (const f of files) {
    const src = path.join(dir, f);
    before += (await stat(src)).size;

    // Full image — what the lightbox opens.
    const dst = path.join(out, f);
    await sharp(src)
      .resize({ width: DISH_WIDTH, withoutEnlargement: true })
      .jpeg({ quality: DISH_QUALITY, mozjpeg: true })
      .toFile(dst);
    after += (await stat(dst)).size;

    // Zoomed crop — what the menu row shows.
    const { width = 0, height = 0 } = await sharp(src).metadata();
    const side = Math.round(Math.min(width, height) * THUMB_CROP);
    await sharp(src)
      .extract({
        left: Math.round((width - side) / 2),
        top: Math.round((height - side) / 2),
        width: side,
        height: side,
      })
      .resize({ width: THUMB_SIZE, height: THUMB_SIZE, withoutEnlargement: true })
      .jpeg({ quality: DISH_QUALITY, mozjpeg: true })
      .toFile(path.join(thumbs, f));
  }
  console.log(
    `dishes: ${files.length} files  ${kb(before)} → ${kb(after)} ` +
      `(${Math.round((1 - after / before) * 100)}% smaller), plus ${files.length} zoomed thumbs`,
  );
}

async function buildHeroes() {
  const dir = path.join(MASTERS, "hero");
  const out = path.join(WEB, "hero");
  await mkdir(out, { recursive: true });

  const files = (await readdir(dir)).filter((f) => /\.jpe?g$/i.test(f));
  for (const f of files) {
    const base = path.basename(f, path.extname(f));
    const widths = HERO_WIDTHS[base];
    if (!widths) {
      console.warn(`! hero/${f}: no width list for "${base}", skipping`);
      continue;
    }
    const src = path.join(dir, f);
    const meta = await sharp(src).metadata();
    const line = [`hero/${base} (${meta.width}x${meta.height}):`];

    for (const w of widths) {
      if (meta.width < w) continue;
      const resized = sharp(src).resize({ width: w, withoutEnlargement: true });
      for (const [fmt, ext] of [["avif", "avif"], ["webp", "webp"], ["jpeg", "jpg"]]) {
        const dst = path.join(out, `${base}-${w}w.${ext}`);
        await resized.clone()[fmt]({ quality: HERO_QUALITY[fmt] }).toFile(dst);
      }
      const { size } = await stat(path.join(out, `${base}-${w}w.avif`));
      line.push(`${w}w=${kb(size)}`);
    }
    console.log(line.join(" "));
  }
}

await buildDishes();
await buildHeroes();
console.log("Done.");
