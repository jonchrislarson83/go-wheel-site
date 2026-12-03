import { getCollection } from 'astro:content';
import { trails } from '../data/trails';
import { SITE_URL } from '../data/site';
export async function GET() {
  const fixed = ['/','/videos','/trails','/trails/newbie-plan','/map','/rig-builds','/wrenching','/build-a-rig','/camping-gear','/news','/death-wobble','/tools','/resources','/events','/about','/contact','/privacy','/affiliate-disclosure'];
  const posts = (await getCollection('posts')).map(p => `/${p.data.section}/${p.id}`);
  const urls = [...fixed, ...trails.map(t => `/trails/${t.slug}`), ...posts];
  const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(u => `<url><loc>${SITE_URL}${u}</loc></url>`).join('')}</urlset>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
}
