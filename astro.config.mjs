import { defineConfig } from 'astro/config';
import remarkCallouts from './scripts/remark-callouts.mjs';
export default defineConfig({
  site: 'https://go-wheel-site.pages.dev',
  markdown: { remarkPlugins: [remarkCallouts] },
});
