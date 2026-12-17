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

// ---- URL consistency (added v96). Pages are served as folders, so the one correct address of a page ends in a slash.
// Everything below must agree on that: canonical, og:url, the sitemap, structured data, redirect targets and robots.txt.
// Problems here are reported as "URL CONSISTENCY" errors and fail "npm run check:links" (strict) but never the normal build.
const urlIssues = [];
const wantUrl = here => SITE_URL + (here === '/' ? '/' : here + '/');
const isFileUrl = u => (u.split('?')[0].split('#')[0].split('/').pop() || '').includes('.');
const slashOk = u => u.endsWith('/') || isFileUrl(u);
const noindexPages = new Set();
let noSlashLinks = 0;
for (const f of htmlFiles) {
  const here = urlOf(f), html = fs.readFileSync(f, 'utf8');
  const head = html.slice(0, html.indexOf('</head>') + 7);
  const noindex = /<meta[^>]+name="robots"[^>]+noindex/i.test(head);
  if (noindex) noindexPages.add(here);
  if (here === '/404' || noindex) continue;
  const canon = attr((/<link[^>]+rel="canonical"[^>]*>/i.exec(head) || [''])[0], 'href');
  const ogu = attr((/<meta[^>]+property="og:url"[^>]*>/i.exec(head) || [''])[0], 'content');
  if (!canon) urlIssues.push(`${here}: no canonical link`);
  else if (canon !== wantUrl(here)) urlIssues.push(`${here}: canonical is ${canon} but the page is served at ${wantUrl(here)}`);
  if (ogu && ogu !== wantUrl(here)) urlIssues.push(`${here}: og:url is ${ogu}, expected ${wantUrl(here)}`);
  for (const m of head.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    let j; try { j = JSON.parse(m[1]); } catch { urlIssues.push(`${here}: structured data is not valid JSON`); continue; }
    (function walk(o, k) {
      if (Array.isArray(o)) return o.forEach(x => walk(x, k));
      if (o && typeof o === 'object') return Object.entries(o).forEach(([kk, v]) => walk(v, kk));
      if (typeof o === 'string' && ['url', 'item', '@id', 'mainEntityOfPage'].includes(k) && o.startsWith(SITE_URL) && !slashOk(o)) urlIssues.push(`${here}: structured data ${k} "${o}" has no trailing slash`);
    })(j);
  }
  if (/https?:\/\/(www\.gowheelwithjon\.com|[a-z0-9-]+\.pages\.dev)/i.test(body_of(html))) urlIssues.push(`${here}: contains a www or pages.dev address. Use ${SITE_URL}`);
  for (const m of body_of(html).matchAll(/<a\b[^>]*\bhref="(\/[^"#?]*)/gi)) if (!slashOk(m[1]) && m[1] !== '/') noSlashLinks++;
}
function body_of(h) { return h.replace(/<script[\s\S]*?<\/script>/gi, '').replace(/<style[\s\S]*?<\/style>/gi, ''); }
if (fileSet.has('/sitemap.xml')) {
  const locs = [...fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
  const seen = new Set();
  for (const l of locs) {
    if (seen.has(l)) urlIssues.push(`sitemap: ${l} is listed twice`); seen.add(l);
    if (!l.startsWith(SITE_URL)) { urlIssues.push(`sitemap: ${l} is not on ${SITE_URL}`); continue; }
    const p = l.slice(SITE_URL.length) || '/';
    if (!slashOk(l)) urlIssues.push(`sitemap: ${l} has no trailing slash (the site would redirect it)`);
    else if (!pageUrls.has(norm(p))) urlIssues.push(`sitemap: ${l} is not a built page`);
    else if (redirects.has(norm(p))) urlIssues.push(`sitemap: ${l} is a redirect in _redirects`);
    else if (noindexPages.has(norm(p))) urlIssues.push(`sitemap: ${l} is a noindex page`);
  }
} else urlIssues.push('sitemap.xml was not built');
for (const [from, to] of redirects) {
  if (!slashOk(to)) urlIssues.push(`_redirects: ${from} -> ${to} has no trailing slash, so visitors would go through a second redirect`);
  else if (!/^https?:/.test(to) && !pageUrls.has(norm(to.split('#')[0]))) urlIssues.push(`_redirects: ${from} -> ${to} does not lead to a built page`);
  if (redirects.has(norm(to))) urlIssues.push(`_redirects: ${from} -> ${to} is itself redirected (chain)`);
}
if (fileSet.has('/robots.txt')) {
  const r = fs.readFileSync(path.join(DIST, 'robots.txt'), 'utf8');
  if (!r.includes(`Sitemap: ${SITE_URL}/sitemap.xml`)) urlIssues.push(`robots.txt: no "Sitemap: ${SITE_URL}/sitemap.xml" line`);
}
if (noSlashLinks) urlIssues.push(`${noSlashLinks} internal page link(s) in the built HTML have no trailing slash (each costs a redirect). The trailing-slash-links step in astro.config.mjs should have fixed them`);
if (fileSet.has('/search-index.json')) { try { const bad = JSON.parse(fs.readFileSync(path.join(DIST, 'search-index.json'), 'utf8')).filter(x => x.u && x.u.startsWith('/') && !slashOk(x.u)).length; if (bad) urlIssues.push(`search-index.json: ${bad} result address(es) have no trailing slash`); } catch { /* ignore */ } }

const uniq = a => [...new Set(a)];
console.log(`\n[check-links] ${info.pages} pages, ${info.links} internal links and files checked`);
if (warns.length) console.log(`\n[check-links] ${uniq(warns).length} warning(s) (advice, nothing is blocked):\n  ` + uniq(warns).join('\n  '));
if (errors.length) console.log(`\n[check-links] ${uniq(errors).length} BROKEN LINK(S):\n  ` + uniq(errors).join('\n  '));
else console.log('\n[check-links] no broken internal links.');
if (urlIssues.length) console.log(`\n[check-links] ${uniq(urlIssues).length} URL CONSISTENCY problem(s):\n  ` + uniq(urlIssues).join('\n  '));
else console.log('[check-links] URL consistency OK: canonicals, sitemap, structured data, redirects and robots.txt all use the trailing-slash form.');
if ((errors.length || urlIssues.length) && STRICT) process.exit(1);
