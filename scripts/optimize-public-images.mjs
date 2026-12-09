// Compresses large pictures in public/ (the only images Astro does NOT optimize on its own).
// Pictures in src/assets/photos and inside article folders are already resized and converted to WebP at build time.
// Run:  node scripts/optimize-public-images.mjs        (reports only)
//       node scripts/optimize-public-images.mjs --write (replaces files, only when the result is at least 10% smaller)
// Uses "sharp", which comes with Astro. Keep your original photos somewhere safe: --write overwrites the file in public/.
import fs from 'node:fs';
import path from 'node:path';
let sharp;
try { sharp = (await import('sharp')).default; } catch { console.log('sharp is not installed here. Run "npm install" first.'); process.exit(0); }
const WRITE = process.argv.includes('--write');
const LIMIT = 250 * 1024, MAXW = 1600;
const files = [];
(function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const f = path.join(d, e.name); e.isDirectory() ? walk(f) : files.push(f); } })('public/images');
for (const f of files) {
  const ext = path.extname(f).toLowerCase();
  if (!['.jpg', '.jpeg', '.png', '.webp'].includes(ext)) continue;
  const before = fs.statSync(f).size;
  if (before < LIMIT) continue;
  let img = sharp(f).rotate().resize({ width: MAXW, withoutEnlargement: true });
  img = ext === '.png' ? img.png({ compressionLevel: 9 }) : ext === '.webp' ? img.webp({ quality: 76 }) : img.jpeg({ quality: 78, progressive: true, mozjpeg: true });
  const buf = await img.toBuffer();
  const ok = buf.length < before * 0.9;
  console.log(`${ok ? (WRITE ? 'smaller ' : 'would be smaller ') : 'keep    '} ${f}: ${(before / 1024) | 0} KB -> ${(buf.length / 1024) | 0} KB`);
  if (ok && WRITE) fs.writeFileSync(f, buf);
}
