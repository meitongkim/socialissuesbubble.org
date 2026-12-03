// Artwork and portraits: drop files into public/art/ and they appear on the site at the next build.
//
// File names: <key>-<shape>.<jpg|jpeg|png|webp>
//   key   = an article id (spirituality), topic-<topic id> (topic-healthcare),
//           portrait-<first name> (portrait-harman), or a page key (review-00, podcast, about…)
//   shape = 16x9 (featured), 4x3 (cards), 3x4 (magazine covers), 1x1 (portraits, podcast), 3x2 (landscape spreads)
// Optional details per image live in public/art/credits.json: { "<key>-<shape>": { alt, credit, finish, palette } }
//   position: CSS object-position for crops on the site, e.g. "78% 35%" (subject on the right)
//   finish: "print"   adds the SIB° paper grain and halftone texture
//           "duotone" maps a photograph onto two SIB° colours (palette, e.g. ["ink", "blue"])
//
// Writes resized WebP files to public/art/_gen/, a 1200×630 link-preview image for each 16:9
// article picture, and the list the site reads (src/content/art-manifest.json).
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SRC = path.join(ROOT, 'public/art');
const OUT = path.join(SRC, '_gen');
const MANIFEST = path.join(ROOT, 'src/content/art-manifest.json');
const COLORS = { blue: '#3155FF', acid: '#DFFF52', lilac: '#C8B8FF', red: '#FF4D42', paper: '#F4F1EA', ink: '#111111' };
const SHAPES = { '16x9': [16, 9, [800, 1600, 2400]], '4x3': [4, 3, [600, 1200, 1600]], '3x4': [3, 4, [600, 1200, 1500]], '1x1': [1, 1, [320, 800, 1600]], '3x2': [3, 2, [800, 1536, 2400]] };

const hex = (c) => { const v = (COLORS[c] || c).replace('#', ''); return [0, 2, 4].map((i) => parseInt(v.slice(i, i + 2), 16)); };
const credits = fs.existsSync(path.join(SRC, 'credits.json')) ? JSON.parse(fs.readFileSync(path.join(SRC, 'credits.json'), 'utf8')) : {};

async function finish(img, opts, w, h) {
  if (opts.finish === 'duotone') {
    const [dark, light] = (opts.palette || ['ink', 'blue']).map(hex);
    const { data, info } = await img.clone().greyscale().normalise().raw().toBuffer({ resolveWithObject: true });
    const out = Buffer.alloc(info.width * info.height * 3);
    for (let i = 0; i < info.width * info.height; i++) {
      const t = data[i * info.channels] / 255;
      for (let c = 0; c < 3; c++) out[i * 3 + c] = Math.round(dark[c] + (light[c] - dark[c]) * t);
    }
    img = sharp(out, { raw: { width: info.width, height: info.height, channels: 3 } });
  }
  if (opts.finish === 'print' || opts.finish === 'duotone') {
    // Paper grain plus a faint halftone dot screen, multiplied over the picture.
    const g = Buffer.alloc(w * h * 3); let s = 7;
    const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const dot = ((x % 6) - 3) ** 2 + ((y % 6) - 3) ** 2 < 2 ? 16 : 0;
      const v = 255 - Math.round(rnd() * 22) - dot;
      g[(y * w + x) * 3] = v; g[(y * w + x) * 3 + 1] = v - 3; g[(y * w + x) * 3 + 2] = v - 8;
    }
    const base = await img.resize(w, h, { fit: 'cover' }).png().toBuffer();
    img = sharp(base).composite([{ input: g, raw: { width: w, height: h, channels: 3 }, blend: 'multiply' }]);
  }
  return img;
}

fs.mkdirSync(OUT, { recursive: true });
const files = fs.existsSync(SRC) ? fs.readdirSync(SRC).filter((f) => /^[a-z0-9-]+-(16x9|4x3|3x4|1x1|3x2)\.(jpe?g|png|webp)$/i.test(f)) : [];
const manifest = {};
for (const f of files.sort()) {
  const m = /^(.+)-(16x9|4x3|3x4|1x1|3x2)\.[a-z]+$/i.exec(f);
  const key = m[1].toLowerCase(), shape = m[2], name = key + '-' + shape;
  const [rw, rh, widths] = SHAPES[shape];
  const opts = credits[name] || credits[key] || {};
  const src = sharp(path.join(SRC, f)).rotate();
  const meta = await src.metadata();
  const entry = { srcSet: [], alt: opts.alt || '', credit: opts.credit || '' };
  if (opts.position) entry.position = opts.position; // where tall or square crops of this image centre, e.g. "78% 35%"
  // Widths to make: the standard ones that fit the original, plus the original's own width if it falls between.
  const fit = widths.filter((w, i) => i === 0 || w <= meta.width * 1.1);
  if (meta.width > fit[fit.length - 1] && fit.length < widths.length) fit.push(meta.width);
  for (const w of fit) {
    const h = Math.round((w * rh) / rw);
    const out = `${name}-${w}.webp`;
    const target = path.join(OUT, out);
    if (!fs.existsSync(target) || fs.statSync(target).mtimeMs < fs.statSync(path.join(SRC, f)).mtimeMs) {
      const img = await finish(src.clone().resize(w, h, { fit: 'cover', position: opts.focus || 'attention' }), opts, w, h);
      await img.webp({ quality: 82 }).toFile(target);
    }
    entry.srcSet.push([`/art/_gen/${out}`, w]);
  }
  if (shape === '16x9') {
    const og = path.join(OUT, `${key}-og.jpg`);
    if (!fs.existsSync(og) || fs.statSync(og).mtimeMs < fs.statSync(path.join(SRC, f)).mtimeMs) {
      const img = await finish(src.clone().resize(1200, 630, { fit: 'cover', position: opts.focus || 'attention' }), opts, 1200, 630);
      await img.jpeg({ quality: 84 }).toFile(og);
    }
    entry.og = `/art/_gen/${key}-og.jpg`;
  }
  (manifest[key] ||= {})[shape] = entry;
}
fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + '\n');
console.log(`art: ${files.length} file(s) → ${Object.keys(manifest).length} item(s)`);
