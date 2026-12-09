import { SITE_URL, INDEXABLE } from '../data/site';
// While INDEXABLE is false, pages carry a noindex tag and crawlers must be ALLOWED in to read it, so this file does not block anything.
// The sitemap line only appears once the site is launched (INDEXABLE = true).
export async function GET() {
  const body = `User-agent: *\nAllow: /\n` + (INDEXABLE ? `\nSitemap: ${SITE_URL}/sitemap.xml\n` : '');
  return new Response(body, { headers: { 'Content-Type': 'text/plain' } });
}
