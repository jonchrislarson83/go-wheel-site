// Runs automatically before every build (npm "prebuild"). Downloads the site's fonts (Barlow Condensed and IBM Plex Sans,
// both free under the SIL Open Font License) from Google Fonts and saves them under public/fonts so the site serves them itself.
// The files get a hash in their name, so they can be cached for a year.
// If anything goes wrong (no internet, Google changes its format), this script exits quietly with success and the site falls back
// to loading the fonts from Google, exactly as before. It never fails the build.
import { mkdirSync, writeFileSync, existsSync, rmSync } from 'node:fs';
import { createHash } from 'node:crypto';

const CSS_URL = 'https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700&family=IBM+Plex+Sans:wght@400;500;600&display=swap';
const OUT = new URL('../public/fonts/', import.meta.url);
const JSON_OUT = new URL('../src/data/fonts.generated.json', import.meta.url);
// A current browser name makes Google answer with WOFF2 files, split by alphabet. We keep only the Latin block.
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';

async function main() {
  const css = await (await fetch(CSS_URL, { headers: { 'User-Agent': UA } })).text();
  const blocks = [...css.matchAll(/\/\*\s*([\w-]+)\s*\*\/\s*(@font-face\s*\{[^}]*\})/g)].filter(m => m[1] === 'latin').map(m => m[2]);
  if (blocks.length !== 5) throw new Error(`expected 5 latin font blocks, found ${blocks.length}`);
  mkdirSync(OUT, { recursive: true });
  const faces = [], preload = [];
  for (const b of blocks) {
    const url = b.match(/url\((https:\/\/fonts\.gstatic\.com\/[^)]+\.woff2)\)/)?.[1];
    const family = b.match(/font-family:\s*'([^']+)'/)?.[1];
    const weight = b.match(/font-weight:\s*(\d+)/)?.[1];
    const range = b.match(/unicode-range:\s*([^;]+);/)?.[1];
    if (!url || !family || !weight) throw new Error('unexpected font block');
    const buf = Buffer.from(await (await fetch(url)).arrayBuffer());
    if (buf.length < 4000 || buf.toString('latin1', 0, 4) !== 'wOF2') throw new Error('not a woff2 file: ' + url);
    const hash = createHash('sha1').update(buf).digest('hex').slice(0, 8);
    const name = `${family.toLowerCase().replace(/\s+/g, '-')}-${weight}.${hash}.woff2`;
    writeFileSync(new URL(name, OUT), buf);
    faces.push(`@font-face{font-family:'${family}';font-style:normal;font-weight:${weight};font-display:swap;src:url(/fonts/${name}) format('woff2');${range ? `unicode-range:${range}` : ''}}`);
    if ((family === 'Barlow Condensed' && weight === '700') || (family === 'IBM Plex Sans' && weight === '400')) preload.push(`/fonts/${name}`);
  }
  writeFileSync(JSON_OUT, JSON.stringify({ css: faces.join('\n'), preload }, null, 1));
  console.log(`fetch-fonts: saved ${faces.length} font files to public/fonts`);
}

main().catch(err => {
  console.warn('fetch-fonts: skipped, the site will load fonts from Google instead (' + err.message + ')');
  try { if (existsSync(JSON_OUT)) rmSync(JSON_OUT); } catch {}
});
