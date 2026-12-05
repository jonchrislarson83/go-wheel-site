// Post-build checker for the built site (the "dist" folder). No packages needed: plain Node.
// It reads the finished HTML and reports:
//   ERRORS    internal links and image/file links that lead nowhere, and links to #anchors that do not exist
//   WARNINGS  links that go through a redirect, canonical links on the wrong domain, published pages missing from the sitemap,
//             duplicate titles or descriptions, and titles/descriptions that are long or short (advice only)
// Run by "npm run build" (as postbuild) in report mode: it prints the report and never stops the deploy.
// Run "npm run check:links" after a build, or set LINKCHECK_STRICT=1, to exit with an error when there are broken links.
import fs from 'node:fs';
import path from 'node:path';
import { SITE_URL } from '../site.config.mjs';

// A bug in this checker must never stop a deploy. Only --strict / LINKCHECK_STRICT may fail the build, and only for broken links.
process.on('uncaughtException', e => { console.log('[check-links] the checker itself hit a problem and was skipped:', e.message); process.exit(0); });
const DIST = path.resolve(process.argv[2] || 'dist');
const STRICT = process.env.LINKCHECK_STRICT === '1' || process.argv.includes('--strict');
if (!fs.existsSync(DIST)) { console.log(`[check-links] ${DIST} not found. Run the build first.`); process.exit(0); }

// ---- collect files
const files = [];
(function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const f = path.join(d, e.name); e.isDirectory() ? walk(f) : files.push(f); } })(DIST);
const rel = f => '/' + path.relative(DIST, f).split(path.sep).join('/');
const fileSet = new Set(files.map(rel));
const htmlFiles = files.filter(f => f.endsWith('.html'));

// URL path of a built html file: /a/b/index.html -> /a/b ; /x.html -> /x ; /index.html -> /
const urlOf = f => { let r = rel(f).replace(/\/index\.html$/, '').replace(/\.html$/, ''); return r === '' ? '/' : r; };
const pageUrls = new Map(htmlFiles.map(f => [urlOf(f), f]));

// ---- redirects (Cloudflare _redirects: "from to status")
const redirects = new Map();
if (fileSet.has('/_redirects')) for (const line of fs.readFileSync(path.join(DIST, '_redirects'), 'utf8').split('\n')) {
  const t = line.trim(); if (!t || t.startsWith('#')) continue;
  const [from, to] = t.split(/\s+/); if (from && to && !from.includes('*')) redirects.set(norm(from), to);
}
function norm(u) { return u.length > 1 ? u.replace(/\/+$/, '') : u; }

// ---- sitemap
let sitemap = new Set();
if (fileSet.has('/sitemap.xml')) sitemap = new Set([...fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1].replace(SITE_URL, '') || '/').map(norm));

const attr = (tag, name) => { const m = new RegExp(`\\b${name}\\s*=\\s*("([^"]*)"|'([^']*)')`, 'i').exec(tag); return m ? (m[2] ?? m[3]) : undefined; };
const decode = s => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const idsCache = new Map();
const idsOf = f => { if (!idsCache.has(f)) { const h = fs.readFileSync(f, 'utf8'); idsCache.set(f, new Set([...h.matchAll(/\b(?:id|name)\s*=\s*"([^"]+)"/g)].map(m => m[1]))); } return idsCache.get(f); };

const errors = [], warns = [];
const info = { pages: htmlFiles.length, links: 0 };
const titles = new Map(), descs = new Map();

for (const f of htmlFiles) {
  const here = urlOf(f), html = fs.readFileSync(f, 'utf8');
  const head = html.slice(0, html.indexOf('</head>') + 7);
  const noindex = /<meta[^>]+name="robots"[^>]+noindex/i.test(head);
  const title = decode((/<title>([\s\S]*?)<\/title>/.exec(head) || [])[1] || '').trim();
  const desc = decode(attr((/<meta[^>]+name="description"[^>]*>/i.exec(head) || [''])[0], 'content') || '').trim();
  const canon = attr((/<link[^>]+rel="canonical"[^>]*>/i.exec(head) || [''])[0], 'href');
  const is404 = here === '/404';

  // canonical must use the one configured domain
  if (canon && !canon.startsWith(SITE_URL)) warns.push(`${here}: canonical link "${canon}" is not on ${SITE_URL}`);
  // sitemap coverage: published, indexable pages should be in the sitemap
  if (!noindex && !is404 && sitemap.size && !sitemap.has(norm(here))) warns.push(`${here}: published page is not in sitemap.xml`);
  // titles and descriptions
  if (!is404) {
    if (title) { (titles.get(title.toLowerCase()) ?? titles.set(title.toLowerCase(), []).get(title.toLowerCase())).push(here); if (title.length > 65) warns.push(`${here}: title is ${title.length} characters (advice: about 60 or fewer)`); }
    if (desc) { (descs.get(desc.toLowerCase()) ?? descs.set(desc.toLowerCase(), []).get(desc.toLowerCase())).push(here); if (desc.length < 70 || desc.length > 160) warns.push(`${here}: description is ${desc.length} characters (advice: about 70 to 160)`); }
    else if (!noindex) warns.push(`${here}: no meta description`);
  }

  // links and files
  const body = html.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, '');
  for (const m of body.matchAll(/<(a|img|source|link|script|iframe)\b[^>]*>/gi)) {
    const tag = m[0], name = m[1].toLowerCase();
    const raw = attr(tag, name === 'a' || name === 'link' ? 'href' : 'src') ?? (name === 'img' || name === 'source' ? attr(tag, 'srcset')?.split(/[\s,]+/)[0] : undefined);
    if (!raw) continue;
    let u = decode(raw.trim());
    if (/^(https?:|\/\/|mailto:|tel:|javascript:|data:|sms:)/i.test(u)) { if (/^https?:/i.test(u) && u.startsWith(SITE_URL)) u = u.slice(SITE_URL.length) || '/'; else continue; }
    if (name === 'link' && !/(stylesheet|icon|canonical|sitemap|preload|manifest)/i.test(attr(tag, 'rel') || '')) continue;
    info.links++;
    const hashI = u.indexOf('#'), hash = hashI >= 0 ? u.slice(hashI + 1) : '';
    let p = (hashI >= 0 ? u.slice(0, hashI) : u).replace(/\?.*$/, '');
    if (p === '') p = here;                       // #anchor only: this page
    else if (!p.startsWith('/')) p = path.posix.normalize(path.posix.join(here === '/' ? '/' : here + '/', p));  // relative link
    const n = norm(p);
    let target;
    if (pageUrls.has(n)) target = pageUrls.get(n);
    else if (fileSet.has(p)) target = path.join(DIST, p);            // image, css, js, pdf
    else if (redirects.has(n)) { warns.push(`${here}: link ${u} goes through a redirect to ${redirects.get(n)}. Link to the final address`); continue; }
    else { errors.push(`${here}: broken link ${u}`); continue; }
    if (hash && target.endsWith('.html') && !/^(top|!)$/.test(hash)) {
      const want = decodeURIComponent(hash);
      if (!idsOf(target).has(want) && !idsOf(target).has(hash)) errors.push(`${here}: link ${u} points to #${hash}, which does not exist on ${n}`);
    }
  }
}
for (const [k, pages] of titles) if (pages.length > 1) warns.push(`duplicate title "${k.slice(0, 70)}" on: ${pages.join(', ')}`);
for (const [k, pages] of descs) if (pages.length > 1) warns.push(`duplicate description "${k.slice(0, 70)}..." on: ${pages.join(', ')}`);

const uniq = a => [...new Set(a)];
console.log(`\n[check-links] ${info.pages} pages, ${info.links} internal links and files checked`);
if (warns.length) console.log(`\n[check-links] ${uniq(warns).length} warning(s) (advice, nothing is blocked):\n  ` + uniq(warns).join('\n  '));
if (errors.length) console.log(`\n[check-links] ${uniq(errors).length} BROKEN LINK(S):\n  ` + uniq(errors).join('\n  '));
else console.log('\n[check-links] no broken internal links.');
if (errors.length && STRICT) process.exit(1);
