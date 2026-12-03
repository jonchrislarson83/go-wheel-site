import { getPosts, postUrl, hasOwnPage } from '../lib/content';
import { trails } from '../data/trails';
export async function GET() {
  const posts = (await getPosts()).filter(hasOwnPage).map(p => ({ t: p.data.title, d: p.data.summary, u: postUrl(p) }));
  const t = trails.map(x => ({ t: x.name, d: `Trail review. ${x.where}`, u: `/trails/${x.slug}` }));
  const pages = [['Videos','/videos'],['Trail reviews','/trails'],['Rig builds','/rig-builds'],['Wrenching','/wrenching'],['Camping gear','/camping-gear'],['Weekly offroad news','/news'],['Death wobble','/death-wobble'],['Offroad calculators','/tools'],['Resources','/resources'],['California offroad event calendar','/events'],['About','/about'],['Contact','/contact']].map(([t,u]) => ({ t, d: '', u }));
  return new Response(JSON.stringify([...pages, ...t, ...posts]), { headers: { 'Content-Type': 'application/json' } });
}
