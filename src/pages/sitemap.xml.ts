import { getPosts, postUrl, eventSlug } from '../lib/content';
import { events } from '../data/events';
import { trails } from '../data/trails';
import { SITE_URL } from '../data/site';
export async function GET() {
  const fixed = ['/','/videos','/trails','/trails/newbie-plan','/map','/rig-builds','/wrenching','/build-a-rig','/camping-gear','/news','/death-wobble','/tools','/resources','/events','/comparisons','/about','/contact','/privacy','/affiliate-disclosure'];
  const posts = (await getPosts()).filter(p => p.data.section !== 'trail-reviews').map(p => ({ u: postUrl(p), m: (p.data.updated ?? p.data.date).toISOString().slice(0, 10) }));
  const urls = [...fixed, ...trails.map(t => `/trails/${t.slug}`), ...events.map(e => `/events/${eventSlug(e)}`)].map(u => ({ u, m: '' })).concat(posts);
  const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(x => `<url><loc>${SITE_URL}${x.u}</loc>${x.m ? `<lastmod>${x.m}</lastmod>` : ''}</url>`).join('')}</urlset>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
}
