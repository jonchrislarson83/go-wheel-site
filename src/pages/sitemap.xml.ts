import { getPublicPosts, getEventItems, categoriesWithCounts, vehiclesWithCounts, tagsWithCounts } from '../lib/content';
import { trails } from '../data/trails';
import { staticPaths } from '../data/taxonomy';
import { SITE_URL } from '../data/site';
// Drafts never appear here: getPublicPosts() leaves them out in every kind of build.
export async function GET() {
  const posts = (await getPublicPosts()).filter(p => p.data.type !== 'trail-review' && p.data.type !== 'event');
  const tech = posts.filter(p => p.data.type === 'technical-article' || p.data.type === 'installation-guide');
  const all = await getPublicPosts();
  const events = (await getEventItems()).filter(e => !e.post || !e.post.data.draft);
  const extra = [
    ...categoriesWithCounts(tech).map(c => `/technical/${c.id}`),
    ...vehiclesWithCounts(all.filter(p => p.data.type !== 'event')).map(v => `/vehicles/${v.id}`),
    ...tagsWithCounts(all.filter(p => p.data.type !== 'event')).map(t => `/tags/${t.id}`),
  ];
  const lm = (d: Date) => d.toISOString().slice(0, 10);
  const urls = [...new Set([...staticPaths, ...extra, ...trails.map(t => `/trails/${t.slug}`), ...events.map(e => `/events/${e.slug}`)])].map(u => ({ u, m: '' }))
    .concat(posts.map(p => ({ u: p.url, m: lm(p.data.updated ?? p.data.date) })));
  // A published trail review also refreshes its trail page's date.
  for (const p of all.filter(p => p.data.type === 'trail-review')) { const x = urls.find(u => u.u === p.url); if (x) x.m = lm(p.data.updated ?? p.data.date); }
  const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(x => `<url><loc>${SITE_URL}${x.u}</loc>${x.m ? `<lastmod>${x.m}</lastmod>` : ''}</url>`).join('')}</urlset>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
}
