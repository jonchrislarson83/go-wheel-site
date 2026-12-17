// Astro integration (v97, SEO Phase 2). After the site is built it adds the trailing slash to every internal page link in the finished HTML,
// so a click goes straight to https://gowheelwithjon.com/trails/pierce-ohv/ instead of through Cloudflare's redirect from /trails/pierce-ohv.
// It covers links written in templates, data files, menus and articles, so new pages and new article links are right automatically.
// Only <a href="/..."> in the page body is touched. Never changed: the home link "/", files (a dot in the last part, like /downloads/x.pdf),
// links that already end in "/", full https:// addresses, mailto:/tel:, and anything inside <script>, <style> or <pre>/<code> blocks.
// ?query and #anchor parts are kept: /resources#forests -> /resources/#forests
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export function slashHref(h) {
  if (!h.startsWith('/') || h.startsWith('//')) return h;
  const m = /^([^?#]*)(.*)$/.exec(h);
  const p = m[1];
  if (p === '/' || p === '' || p.endsWith('/') || (p.split('/').pop() || '').includes('.')) return h;
  return p + '/' + m[2];
}
export function addSlashes(html) {
  // split out the parts we must not touch (script, style, pre, code), process the rest
  return html.split(/(<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>|<pre\b[\s\S]*?<\/pre>|<code\b[\s\S]*?<\/code>)/gi).map((part, i) => {
    if (i % 2 === 1) return part;
    return part.replace(/<a\b[^>]*>/gi, tag => tag.replace(/(\bhref\s*=\s*)("([^"]*)"|'([^']*)')/i, (all, pre, q, dq, sq) => {
      const v = dq ?? sq, out = slashHref(v);
      return out === v ? all : `${pre}${q[0]}${out}${q[0]}`;
    }));
  }).join('');
}
export default function trailingSlashLinks() {
  return {
    name: 'trailing-slash-links',
    hooks: {
      'astro:build:done': ({ dir }) => {
        let files = 0, changed = 0;
        const walk = d => { for (const e of fs.readdirSync(d, { withFileTypes: true })) {
          const f = path.join(d, e.name);
          if (e.isDirectory()) { walk(f); continue; }
          if (!f.endsWith('.html')) continue;
          files++;
          const before = fs.readFileSync(f, 'utf8'), after = addSlashes(before);
          if (after !== before) { fs.writeFileSync(f, after); changed++; }
        } };
        try { walk(fileURLToPath(dir)); console.log(`[trailing-slash-links] checked ${files} pages, added trailing slashes to links in ${changed}`); }
        catch (e) { console.log('[trailing-slash-links] skipped (links are still correct, they just take one redirect):', e.message); }
      },
    },
  };
}
