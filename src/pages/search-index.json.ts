import { categories } from '../data/offroad101';
import { getPublicPosts, getEventItems, hasOwnPage, categoryLabel, vehicleLabel, tagLabel } from '../lib/content';
import { shopGroups } from '../data/recommendedShops';
import { trails } from '../data/trails';
import { slashPath } from '../data/site';
// Drafts never appear in search: getPublicPosts() leaves them out in every kind of build.
export async function GET() {
  const posts = (await getPublicPosts()).filter(p => hasOwnPage(p) && p.data.type !== 'event').map(p => ({
    t: p.data.title,
    d: [p.data.description, categoryLabel(p.data.category), ...p.data.vehicles.map(vehicleLabel), ...p.data.tags.map(tagLabel)].filter(Boolean).join(' · '),
    u: p.url }));
  const t = trails.map(x => ({ t: x.name, d: `Trail review. ${x.where}`, u: `/trails/${x.slug}` }));
  const ev = (await getEventItems()).filter(e => e.post && !e.post.data.draft).map(e => ({ t: e.title, d: `Event. ${e.note}`, u: `/events/${e.slug}` }));
  const pages = [['Videos','/videos'],['Trail reviews','/trails'],['Off-Road 101','/off-road-101'],['Rig builds','/rig-builds'],['Tech Articles','/technical'],['Camping gear','/camping-gear'],['Weekly offroad news','/news'],['Offroad calculators','/tools'],['Advanced axle gearing calculator','/tools/axle-gearing'],['Highway RPM calculator','/tools/highway-rpm'],['Tire size conversion calculator','/tools/tire-conversion'],['Speedometer calibration calculator','/tools/speedometer-correction'],['Crawl ratio and doubler calculator','/tools/crawl-ratio'],['Camping power planner','/tools/camping-power'],['Resources','/resources'],['Permits, regulations and trail conditions (campfire permit, fire restrictions, OHV registration, Rubicon)','/permits-and-conditions'],['Find a local 4x4 club (Cal4Wheel club directory)','/find-a-club'],['Recommended shops and parts suppliers','/recommended-shops'],['Free off-road trip planner (Excel download)','/trip-planner'],['Free downloads and checklists','/free-downloads'],['California & Nevada Off-Road Events','/events'],['About','/about'],['Contact','/contact'],['Privacy policy','/privacy'],['Terms of use','/terms'],['Affiliate and sponsorship disclosure','/affiliate-disclosure'],['Off-road and technical disclaimer','/off-road-disclaimer']].map(([t,u]) => ({ t, d: '', u }));
  const o101 = categories.map(c => ({ t: `Off-Road 101: ${c.title}`, d: c.blurb, u: `/off-road-101/${c.id}` }));
  const shops = shopGroups.flatMap(g => g.shops.map(x => ({ t: `${x.name} (recommended shop)`, d: [x.location, x.recommendedFor, g.title].filter(Boolean).join(' · '), u: '/recommended-shops' })));
  // every address in the index ends in a slash, so search results link straight to the final page
  return new Response(JSON.stringify([...pages, ...shops, ...o101, ...t, ...ev, ...posts].map(x => ({ ...x, u: slashPath(x.u) }))), { headers: { 'Content-Type': 'application/json' } });
}
