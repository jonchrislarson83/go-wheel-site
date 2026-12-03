// Runs daily on GitHub (see .github/workflows/daily-update.yml). Reads YouTube's free feeds,
// and saves the newest long videos to src/data/videos-cache.json. If YouTube fails, the old file is kept.
import { readFileSync, writeFileSync } from 'node:fs';
const LONG = 'https://www.youtube.com/feeds/videos.xml?playlist_id=UULF2f-7Ckh7piiooUUv_SN72Q';
const CHAN = 'https://www.youtube.com/feeds/videos.xml?channel_id=UC2f-7Ckh7piiooUUv_SN72Q';
const OUT = new URL('../src/data/videos-cache.json', import.meta.url);
async function get(url, opts = {}) {
  const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 10000);
  try { return await fetch(url, { ...opts, signal: ctl.signal }); } catch { return null; } finally { clearTimeout(t); }
}
async function feed(url) {
  const r = await get(url); if (!r || !r.ok) return [];
  const xml = await r.text(); if (!xml.includes('<feed')) return [];
  return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].flatMap(([, e]) => {
    const id = /<yt:videoId>(.*?)<\/yt:videoId>/.exec(e)?.[1], title = /<title>(.*?)<\/title>/.exec(e)?.[1], pub = /<published>(.*?)<\/published>/.exec(e)?.[1];
    if (!id || !title || !pub || isNaN(new Date(pub))) return [];
    return [{ id, title: title.replace(/&amp;/g, '&').replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"'), date: new Date(pub).toISOString() }];
  });
}
async function isShort(id) {
  const r = await get(`https://www.youtube.com/shorts/${id}`, { redirect: 'manual' });
  if (!r) return null; if (r.status === 200) return true; if (r.status >= 300 && r.status < 400) return false; return null;
}
const [a, b] = await Promise.all([feed(LONG), feed(CHAN)]);
const ids = new Set(a.map(v => v.id)); const extra = b.filter(v => !ids.has(v.id));
const flags = await Promise.all(extra.map(v => isShort(v.id)));
const seen = new Set();
const list = [...a, ...extra.filter((_, i) => flags[i] === false)].filter(v => !seen.has(v.id) && seen.add(v.id)).sort((x, y) => new Date(y.date) - new Date(x.date)).slice(0, 12);
if (list.length === 0) { console.log('YouTube returned nothing. Keeping the old list.'); process.exit(0); }
const old = readFileSync(OUT, 'utf8');
const next = JSON.stringify(list, null, 1) + '\n';
if (old !== next) { writeFileSync(OUT, next); console.log('Saved', list.length, 'videos. Newest:', list[0].title, list[0].date); } else console.log('No change.');
