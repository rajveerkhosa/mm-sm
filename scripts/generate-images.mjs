/**
 * Generates the Tandoori Nights photography set via fal.ai.
 *
 *   node scripts/generate-images.mjs --dry           # print prompts, call nothing
 *   node scripts/generate-images.mjs                 # generate everything missing
 *   node scripts/generate-images.mjs --only naan     # just files matching "naan"
 *   node scripts/generate-images.mjs --only naan --force   # and overwrite them
 *
 * The key is read from ~/.fal_key (chmod 600) and never printed, logged or
 * committed. Nothing here writes it anywhere.
 *
 * Already-generated files are skipped unless --force, so an interrupted run
 * resumes where it stopped instead of paying to redo work.
 */
import { readFile, writeFile, mkdir, access } from "node:fs/promises";
import { homedir } from "node:os";
import path from "node:path";
import { IMAGES, OUT_DIR } from "./image-manifest.mjs";
import { prompt as buildPrompt } from "./art-direction.mjs";

const MODEL = process.env.FAL_MODEL ?? "fal-ai/flux-pro/v1.1-ultra";
const ENDPOINT = `https://fal.run/${MODEL}`;
const CONCURRENCY = 3;

const args = process.argv.slice(2);
const flag = (n) => args.includes(`--${n}`);
const value = (n) => {
  const i = args.indexOf(`--${n}`);
  return i !== -1 ? args[i + 1] : undefined;
};

const DRY = flag("dry");
const FORCE = flag("force");
const ONLY = value("only");

async function exists(p) {
  try {
    await access(p);
    return true;
  } catch {
    return false;
  }
}

async function loadKey() {
  const keyPath = path.join(homedir(), ".fal_key");
  try {
    const key = (await readFile(keyPath, "utf8")).trim();
    if (!key) throw new Error("empty");
    return key;
  } catch {
    console.error(
      `\nNo fal.ai key found at ~/.fal_key.\n\n` +
        `  1. Create one at https://fal.ai/dashboard/keys\n` +
        `  2. Copy it, then run:  pbpaste > ~/.fal_key && chmod 600 ~/.fal_key\n`,
    );
    process.exit(1);
  }
}

async function generateOne(key, item) {
  const body = {
    prompt: buildPrompt(item.subject, item.framing),
    aspect_ratio: item.aspect,
    num_images: 1,
    output_format: "jpeg",
    // `raw` biases FLUX Ultra away from the over-polished look that reads as
    // AI on sight — the single most important switch for this brief.
    raw: true,
    enable_safety_checker: false,
  };

  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Key ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const detail = await res.text();
    throw new Error(`fal ${res.status}: ${detail.slice(0, 400)}`);
  }

  const json = await res.json();
  const url = json?.images?.[0]?.url;
  if (!url) throw new Error(`no image in response: ${JSON.stringify(json).slice(0, 300)}`);

  const img = await fetch(url);
  if (!img.ok) throw new Error(`download failed: ${img.status}`);
  return Buffer.from(await img.arrayBuffer());
}

async function main() {
  let queue = IMAGES;
  if (ONLY) queue = queue.filter((i) => i.file.includes(ONLY));

  if (queue.length === 0) {
    console.error(`Nothing matches --only "${ONLY}"`);
    process.exit(1);
  }

  // Filter out what already exists before asking for the key, so a dry run or
  // a fully-complete set never needs credentials.
  const pending = [];
  for (const item of queue) {
    const out = path.join(OUT_DIR, `${item.file}.jpg`);
    if (!FORCE && (await exists(out))) continue;
    pending.push({ ...item, out });
  }

  console.log(
    `${queue.length} in scope, ${pending.length} to generate` +
      (FORCE ? " (--force)" : ", rest already on disk"),
  );

  if (DRY) {
    for (const item of pending) {
      console.log(`\n── ${item.file}  [${item.aspect}]\n${buildPrompt(item.subject, item.framing)}`);
    }
    console.log(`\nDry run — nothing generated.`);
    return;
  }
  if (pending.length === 0) return;

  const key = await loadKey();
  let done = 0;
  const failures = [];

  // Small fixed worker pool. fal rate-limits per account and three in flight
  // keeps a 50-image run comfortably inside it.
  async function worker() {
    for (;;) {
      const item = pending.shift();
      if (!item) return;
      const label = item.file.padEnd(32);
      try {
        const buf = await generateOne(key, item);
        await mkdir(path.dirname(item.out), { recursive: true });
        await writeFile(item.out, buf);
        done++;
        console.log(`✓ ${label} ${(buf.length / 1024).toFixed(0)}kb`);
      } catch (e) {
        failures.push({ file: item.file, error: e.message });
        console.log(`✗ ${label} ${e.message}`);
      }
    }
  }

  const total = pending.length;
  await Promise.all(Array.from({ length: CONCURRENCY }, worker));

  console.log(`\n${done}/${total} generated.`);
  if (failures.length) {
    console.log(`\n${failures.length} failed — re-run to retry just these:`);
    for (const f of failures) console.log(`  ${f.file}: ${f.error}`);
    process.exitCode = 1;
  }
}

main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
