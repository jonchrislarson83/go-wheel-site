import { defineConfig } from 'astro/config';
import remarkCallouts from './scripts/remark-callouts.mjs';
import { SITE_URL } from './site.config.mjs';
export default defineConfig({
  site: SITE_URL,
  markdown: { remarkPlugins: [remarkCallouts] },
});
