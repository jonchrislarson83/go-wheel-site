import { SITE_URL, INDEXABLE } from '../data/site';
// This file never blocks anything: crawlers must be able to read each page's own noindex rules (drafts, pages.dev and preview hosts).
// The sitemap line appears when INDEXABLE = true.
export async function GET() {
  const body = `User-agent: *\nAllow: /\n` + (INDEXABLE ? `\nSitemap: ${SITE_URL}/sitemap.xml\n` : '');
  return new Response(body, { headers: { 'Content-Type': 'text/plain' } });
}
