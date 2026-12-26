// Turns original photos into the optimised WebP pairs the site uses.
//
//   node scripts/photos.mjs manifest.json
//
// The manifest is a JSON list. Each entry:
//   { "name": "talk-room",                  output name: public/images/talk-room-720.webp and -1440.webp
//     "src": "/full/path/to/original.jpg",  the original, anywhere on your computer
//     "aspect": 1.5,                        optional: crop to this width / height
//     "focus": [0.6, 0.4],                  optional: the point (0 to 1 across, 0 to 1 down) the crop keeps in view
//     "trim": [0.1, 0, 0.8, 1],             optional: cut to this box first (left, top, width, height as fractions)
//     "widths": [720, 1440],                optional: output widths, small then large
//     "quality": 80 }                       optional
//
// It prints the ph(...) line to paste into src/data/site.ts. Originals are never changed and never copied into the repo.
import { readFileSync, mkdirSync } from 'node:fs';
import sharp from 'sharp';

const manifestPath = process.argv[2];
if (!manifestPath) {
  console.error('Usage: node scripts/photos.mjs manifest.json');
  process.exit(1);
}
const outDir = new URL('../public/images/', import.meta.url);
mkdirSync(outDir, { recursive: true });

for (const item of JSON.parse(readFileSync(manifestPath, 'utf8'))) {
  const { name, src, aspect, focus = [0.5, 0.5], trim, widths = [720, 1440], quality = 80 } = item;
  // Apply the camera's rotation first, so every later measurement is of the picture as people see it.
  let { data, info } = await sharp(src).rotate().toBuffer({ resolveWithObject: true });
  let box = { left: 0, top: 0, width: info.width, height: info.height };
  if (trim) {
    box = {
      left: Math.round(trim[0] * info.width),
      top: Math.round(trim[1] * info.height),
      width: Math.round(trim[2] * info.width),
      height: Math.round(trim[3] * info.height),
    };
  }
  if (aspect) {
    let w = box.width;
    let h = Math.round(w / aspect);
    if (h > box.height) {
      h = box.height;
      w = Math.round(h * aspect);
    }
    const cx = box.left + focus[0] * box.width;
    const cy = box.top + focus[1] * box.height;
    const left = Math.round(Math.min(Math.max(cx - w / 2, box.left), box.left + box.width - w));
    const top = Math.round(Math.min(Math.max(cy - h / 2, box.top), box.top + box.height - h));
    box = { left, top, width: w, height: h };
  }
  const large = Math.min(widths[widths.length - 1], box.width);
  let outH = 0;
  for (const width of widths) {
    const w = Math.min(width, box.width);
    const out = await sharp(data)
      .extract(box)
      .resize({ width: w })
      .webp({ quality, effort: 6 })
      .toFile(new URL(`${name}-${width}.webp`, outDir).pathname);
    if (width === widths[widths.length - 1]) outH = out.height;
  }
  console.log(`ph('${name}', ${large}, ${outH}, '')  // ${widths.join(' and ')} wide`);
}
