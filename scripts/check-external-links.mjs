// External link checker for Go Wheel with Jon. Plain Node 18+, no packages.
//
//   node scripts/check-external-links.mjs                 check every external link found in dist/ (or src/ if there is no dist)
//   node scripts/check-external-links.mjs --list          only list the links and the pages they are on (no network)
//   node scripts/check-external-links.mjs dist --strict   exit 1 if any link is CONFIRMED broken (404/410, dead domain)
//   options: --timeout=10000  --concurrency=8  --max-seconds=420  --out=reports
//
// THIS IS NOT PART OF THE BUILD. It is not wired into "npm run build", so a slow or blocking third-party site can never hold up a
// Cloudflare deployment. Run it by hand ("npm run check:external") after a deploy or before a big update.
// It is read-only: it never edits a link, so affiliate tracking IDs (tag=, link.amazon short links) are never touched.
//
// Result classes (only "broken" means the link is really dead):
//   ok          2xx
//   redirect    3xx that ends at a working page (the final address is reported so you can update the link if you want)
//   bot-blocked the site answered 401/403/405/429/999/5xx to an automated check; usually fine for real visitors, check by hand
//   timeout     no answer in time; usually a slow site, retry later
//   error       connection problem (DNS, TLS, reset); retry before treating as broken, a dead domain shows up here too
//   broken      404 or 410 from a normal site, or YouTube says the video is gone/private
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const flag = n => args.some(a => a === `--${n}`);
const opt = (n, d) => { const a = args.find(x => x.startsWith(`--${n}=`)); return a ? a.split('=')[1] : d; };
const target = args.find(a => !a.startsWith('--'));
const TIMEOUT = +opt('timeout', 10000), CONC = +opt('concurrency', 8), MAXSEC = +opt('max-seconds', 420), OUT = opt('out', 'reports');
const STRICT = flag('strict'), LIST = flag('list');

// Never let this script crash a pipeline.
process.on('uncaughtException', e => { console.log('[check-external] the checker hit a problem and stopped:', e.message); process.exit(0); });

const SKIP = /^https?:\/\/(www\.)?(w3\.org|schema\.org|sitemaps\.org|gowheelwithjon\.com|[a-z0-9-]+\.pages\.dev|example\.com|googletagmanager\.com|google-analytics\.com|fonts\.(googleapis|gstatic)\.com|i\.ytimg\.com|img\.youtube\.com)(\/|$|:)/i;
const LOCAL = /^https?:\/\/(localhost|127\.0\.0\.1)([:/]|$)/i; // skipped unless CHECK_ALLOW_LOCAL=1 (used by the test)
const BOT_HOSTS = /(^|\.)(amazon\.com|link\.amazon|amzn\.to|a\.co|linkedin\.com|facebook\.com|instagram\.com|x\.com|twitter\.com)$/i;

// ---------- collect links: Map(url -> Set(source page))
const links = new Map();
const add = (u, src) => {
  u = u.replace(/&amp;/g, '&').replace(/[.,;:!?*)\]]+$/, '');
  try { if (!new URL(u).hostname.includes('.') && !LOCAL.test(u)) return; } catch { return; } // ignore fragments such as "https://" built in code
  if (!/^https?:\/\//i.test(u) || SKIP.test(u) || (LOCAL.test(u) && !process.env.CHECK_ALLOW_LOCAL)) return;
  if (!links.has(u)) links.set(u, new Set());
  links.get(u).add(src);
};
const walk = (d, fn) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const f = path.join(d, e.name); if (e.isDirectory()) { if (e.name !== 'node_modules' && e.name !== '.git') walk(f, fn); } else fn(f); } };
const root = path.resolve(target || (fs.existsSync('dist') ? 'dist' : 'src'));
if (!fs.existsSync(root)) { console.log(`[check-external] ${root} not found. Build first or pass a folder.`); process.exit(0); }
const isDist = fs.existsSync(path.join(root, 'index.html'));
walk(root, f => {
  const ext = path.extname(f);
  if (isDist ? ext !== '.html' : !['.md', '.astro', '.ts', '.mjs', '.js'].includes(ext)) return;
  const t = fs.readFileSync(f, 'utf8');
  let page = path.relative(root, f).split(path.sep).join('/');
  if (isDist) page = '/' + page.replace(/index\.html$/, '').replace(/\.html$/, '');
  for (const m of t.matchAll(/https?:\/\/[^\s"'<>`{}|\\^]+/g)) add(m[0], page);
  for (const m of t.matchAll(/::youtube\[([A-Za-z0-9_-]{11})\]/g)) add('https://www.youtube.com/watch?v=' + m[1], page);
});
const urls = [...links.keys()].sort();
console.log(`[check-external] ${urls.length} unique external links found in ${root}`);
if (LIST) { for (const u of urls) console.log(u + '\t' + [...links.get(u)].join(' | ')); process.exit(0); }

// ---------- checking
const ytId = u => { try { const x = new URL(u); if (/(^|\.)youtube\.com$/.test(x.hostname) && x.pathname === '/watch') return x.searchParams.get('v'); if (x.hostname === 'youtu.be') return x.pathname.slice(1); if (/youtube(-nocookie)?\.com$/.test(x.hostname) && x.pathname.startsWith('/embed/')) return x.pathname.split('/')[2]; } catch {} return null; };
const UA = 'Mozilla/5.0 (compatible; GoWheelLinkCheck/1.0; +https://gowheelwithjon.com)';
async function req(u, method) {
  const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), TIMEOUT);
  try { return await fetch(u, { method, redirect: 'manual', signal: ctl.signal, headers: { 'user-agent': UA, accept: 'text/html,*/*' } }); }
  finally { clearTimeout(t); }
}
async function check(u) {
  const host = new URL(u).hostname.replace(/^www\./, '');
  const id = ytId(u);
  try {
    if (id) { // YouTube: ask oEmbed, which answers 404/401 for deleted or private videos
      const r = await req('https://www.youtube.com/oembed?format=json&url=' + encodeURIComponent('https://www.youtube.com/watch?v=' + id), 'GET');
      if (r.status === 200) return { cls: 'ok', status: 200 };
      if (r.status === 404 || r.status === 401 || r.status === 400) return { cls: 'broken', status: r.status, note: 'video unavailable, private or removed' };
      return { cls: 'bot-blocked', status: r.status };
    }
    let cur = u, hops = 0, status = 0;
    while (hops++ < 6) {
      let r = await req(cur, 'HEAD');
      if ([403, 404, 405, 429, 501].includes(r.status)) r = await req(cur, 'GET'); // some sites reject HEAD
      status = r.status;
      if (status >= 300 && status < 400 && r.headers.get('location')) { cur = new URL(r.headers.get('location'), cur).href; continue; }
      break;
    }
    const redirected = cur !== u;
    if (status >= 200 && status < 300) return redirected ? { cls: 'redirect', status, final: cur } : { cls: 'ok', status };
    if (status >= 300 && status < 400) return { cls: 'error', status, note: 'redirect loop or missing Location' };
    if (status === 404 || status === 410) return BOT_HOSTS.test(host) ? { cls: 'bot-blocked', status, note: 'host often answers 404 to automated checks; check by hand' } : { cls: 'broken', status, final: redirected ? cur : undefined };
    return { cls: 'bot-blocked', status, final: redirected ? cur : undefined };
  } catch (e) {
    if (e.name === 'AbortError') return { cls: 'timeout', status: 0 };
    const c = e.cause?.code || e.code || e.message;
    return { cls: 'error', status: 0, note: String(c) };
  }
}
const started = Date.now(), results = [];
let next = 0, stopped = false;
await Promise.all(Array.from({ length: CONC }, async () => {
  while (next < urls.length) {
    if ((Date.now() - started) / 1000 > MAXSEC) { stopped = true; return; }
    const u = urls[next++];
    results.push({ url: u, pages: [...links.get(u)], ...(await check(u)) });
  }
}));
const unchecked = urls.slice(next);
const order = ['broken', 'error', 'timeout', 'bot-blocked', 'redirect', 'ok'];
results.sort((a, b) => order.indexOf(a.cls) - order.indexOf(b.cls) || a.url.localeCompare(b.url));
const count = c => results.filter(r => r.cls === c).length;
console.log(`\n[check-external] checked ${results.length}: ${order.map(c => `${count(c)} ${c}`).join(', ')}${stopped ? `, STOPPED EARLY after ${MAXSEC}s with ${unchecked.length} unchecked` : ''}`);
for (const c of ['broken', 'error', 'timeout']) { const rs = results.filter(r => r.cls === c); if (rs.length) console.log(`\n${c.toUpperCase()} (${rs.length}):\n` + rs.map(r => `  ${r.status || '-'} ${r.url}${r.note ? '  [' + r.note + ']' : ''}\n      on: ${r.pages.slice(0, 4).join(', ')}${r.pages.length > 4 ? ` (+${r.pages.length - 4} more)` : ''}`).join('\n')); }
const rd = results.filter(r => r.cls === 'redirect'); if (rd.length) console.log(`\nREDIRECTS (${rd.length}), the link still works; optionally update it:\n` + rd.map(r => `  ${r.url}\n      -> ${r.final}`).join('\n'));
try {
  fs.mkdirSync(OUT, { recursive: true });
  const stamp = new Date().toISOString().slice(0, 10);
  const esc = s => `"${String(s ?? '').replace(/"/g, '""')}"`;
  fs.writeFileSync(path.join(OUT, `external-links-${stamp}.csv`), 'class,http_status,url,final_url,note,source_pages\n' + results.map(r => [r.cls, r.status, r.url, r.final, r.note, r.pages.join(' | ')].map(esc).join(',')).join('\n') + '\n');
  console.log(`\n[check-external] full report written to ${path.join(OUT, `external-links-${stamp}.csv`)}`);
} catch (e) { console.log('[check-external] could not write the CSV report:', e.message); }
console.log('[check-external] Only "broken" is a confirmed dead link. bot-blocked, timeout and error need a second look before you change anything.');
if (STRICT && count('broken')) process.exit(1);
process.exit(0);
