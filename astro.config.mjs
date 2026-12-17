import { defineConfig } from 'astro/config';
import remarkCallouts from './scripts/remark-callouts.mjs';
import { SITE_URL } from './site.config.mjs';
import trailingSlashLinks from './scripts/trailing-slash-links.mjs';
export default defineConfig({
  site: SITE_URL,
  // Every page is built as a folder (/trails/x/index.html) and Cloudflare serves folders WITH a trailing slash.
  // 'always' keeps Astro's own URL handling in line with that. Canonicals, the sitemap and structured data use the same form (absUrl in src/data/site.ts).
  trailingSlash: 'always',
  integrations: [trailingSlashLinks()],   // adds the trailing slash to internal links in the built HTML (SEO)
  markdown: { remarkPlugins: [remarkCallouts] },
});
