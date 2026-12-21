// Generates responsive WebP versions of every photo in public/images and a
// manifest (src/data/images.json) with each image's real width and height.
// Incremental: existing WebP files are kept, so re-running is fast.
import sharp from 'sharp';
import { readdirSync, statSync, existsSync, writeFileSync, readFileSync } from 'node:fs';
import { join, relative, extname } from 'node:path';

const ROOT = 'public';
const DIR = join(ROOT, 'images');
const WIDTHS = [480, 960, 1600];
const MANIFEST = 'src/data/images.json';

const walk = (d) =>
  readdirSync(d).flatMap((f) => {
    const p = join(d, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

const sources = walk(DIR).filter((p) => /\.(jpe?g|png)$/i.test(p));
const old = existsSync(MANIFEST) ? JSON.parse(readFileSync(MANIFEST, 'utf8')) : {};
const manifest = {};
let made = 0;

for (const file of sources) {
  const url = '/' + relative(ROOT, file).replace(/\\/g, '/');
  const { width, height } = await sharp(file).metadata();
  const base = file.slice(0, -extname(file).length);
  const widths = WIDTHS.filter((w) => w < width);
  widths.push(Math.min(width, 1600));
  const unique = [...new Set(widths)].sort((a, b) => a - b);
  for (const w of unique) {
    const out = `${base}-${w}w.webp`;
    if (existsSync(out) && old[url]) continue;
    await sharp(file).resize({ width: w, withoutEnlargement: true }).webp({ quality: 78, effort: 5 }).toFile(out);
    made++;
  }
  manifest[url] = { w: width, h: height, webp: unique };
}

writeFileSync(MANIFEST, JSON.stringify(manifest, null, 1) + '\n');
console.log(`images: ${sources.length} sources, ${made} WebP files written, manifest → ${MANIFEST}`);
