// Home page settings. Change things here, not in index.astro.

// Hero photos (add more as you send them). Files live in public/images. pos = focal point, "x% y%".
// First slide is the one people see first. Put the best scenic shot first.
export const heroSlides: { src: string; alt: string; pos?: string }[] = [
  { src: '/images/rigs/jlur.webp', alt: "Jon's 2020 Jeep Wrangler Unlimited Rubicon on the trail", pos: '85% 55%' },
  { src: '/images/rigs/big-red-xj.webp', alt: "Jon's red Jeep Cherokee XJ on a rock obstacle", pos: '50% 30%' },
];

// Facts shown in the About box and hero text
export const YEARS = 30; // years of experience. The hero text and About box both use it

// Hero headline, one string per line
export const HEADLINE = ['Explore More.'];

// Where to start cards. photo = a file in public/images, yt = a YouTube video id to borrow its thumbnail,
// pos = focal point. With neither photo nor yt the card shows its icon.
export const startCards: { key: string; href: string; title: string; desc: string; icon: string; photo?: string; yt?: string; pos?: string }[] = [
  { key: 'offroad-university', href: '/off-road-101', title: 'Off-Road 101', desc: 'Beginner-friendly answers to common off-roading questions.', icon: 'guide' },
  { key: 'trail-reviews', href: '/trails', title: 'Trail reviews', desc: 'Explore trails, terrain and vehicle requirements.', icon: 'trail', yt: '750QmmC_9lg' },
  { key: 'rig-builds', href: '/rig-builds', title: 'Rig builds', desc: 'Real-world builds, upgrades and modifications.', icon: 'rig', photo: '/images/rigs/jlur.webp', pos: '85% 55%' },
  { key: 'camping-gear', href: '/camping-gear', title: 'Camping gear', desc: 'Trail-tested equipment and recommendations.', icon: 'camp' },
  { key: 'death-wobble', href: '/technical/steering/diagnosing-and-eliminating-death-wobble', title: 'Death wobble', desc: 'Diagnose, repair and prevent steering problems.', icon: 'wobble' },
  { key: 'weekly-news', href: '/news', title: 'Weekly offroad news', desc: 'Public land access, trail updates and advocacy.', icon: 'news' },
];

// Photos for the stewardship and About boxes. Leave blank until you have real ones (public/images/...).
export const stewardPhoto = '';
export const aboutPhoto = '';

// Gear tile photos by gear id (file in public/images). Blank means the tile shows its icon, or the gear video thumbnail if the gear has a video.
export const gearPhotos: Record<string, { src: string; pos?: string }> = {};

// Trail cards on the home page. Slugs come from trails.ts. Each card uses a thumbnail from that trail's first video.
export const featuredTrails: string[] = ['rubicon-trail', 'slickrock-trail', 'sour-grass'];

// Featured Tech Articles row on the home page (three cards). To change which articles are featured, edit this list only:
//   id     the article's folder path under src/content, e.g. 'technical/steering/understanding-bump-steer'
//   title  optional card title (leave out to use the article's own title)
//   blurb  optional one or two line description (leave out to use the article's description)
//   image  'cover' = the article's cover picture (default), 'video' = the thumbnail of the article's first YouTube video
//   pos    optional focal point for a cropped cover picture, "x% y%"
// The first three entries are shown. Entries whose article is missing or still a draft are skipped.
export const featuredTechTitle = 'Featured Tech Articles';
export const featuredTech: { id: string; title?: string; blurb?: string; image?: 'cover' | 'video'; pos?: string }[] = [
  { id: 'technical/steering/diagnosing-and-eliminating-death-wobble', title: 'Diagnosing and Eliminating Death Wobble', blurb: 'A step-by-step checklist for tracking down steering wander and death wobble.' },
  { id: 'technical/suspension/front-pinion-angle-caster', title: 'Understanding Caster Angle', blurb: 'How lift height and axle rotation change caster, steering stability and front driveshaft angles.', image: 'video' },
  { id: 'technical/driveshafts/rear-pinion-angle', title: 'Setting Rear Pinion Angle', blurb: 'Measure rear pinion angle and U-joint operating angles to fix driveline vibration after a lift.' },
];

export const aboutFacts = [
  { big: `${YEARS}+`, small: 'Years of off-road and camping experience' },
  { big: '14+', small: 'Years of off-road volunteer involvement' },
  { big: '4', small: 'Featured rig builds' },
  { big: 'RTF', small: 'Rubicon Trail Foundation Director' },
];

// Small line icons (24x24, stroke only)
export const icons: Record<string, string> = {
  trail: '<path d="M12 21s-6-5.2-6-10a6 6 0 1 1 12 0c0 4.8-6 10-6 10z"/><circle cx="12" cy="11" r="2"/>',
  rig: '<path d="M3 15l1.5-5h15L21 15M3 15v3h3m15-3v3h-3M3 15h18"/><circle cx="7.5" cy="18" r="1.8"/><circle cx="16.5" cy="18" r="1.8"/>',
  wobble: '<path d="M14.5 6.5a4 4 0 0 0-5.2 5.2L3 18l3 3 6.3-6.3a4 4 0 0 0 5.2-5.2l-2.5 2.5-2.3-.7-.7-2.3z"/>',
  camp: '<path d="M2 20L12 4l10 16zM12 4v16M8 20l4-7 4 7"/>',
  guide: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
  news: '<path d="M4 5h13v14H5a1 1 0 0 1-1-1zM17 9h3v9a1 1 0 0 1-1 1h-2M7 9h7M7 12h7M7 15h4"/>',
  gear: '<path d="M18.97 9.84 L21.64 10.25 L21.64 13.75 L18.97 14.16 L18.46 15.41 L20.06 17.58 L17.58 20.06 L15.41 18.46 L14.16 18.97 L13.75 21.64 L10.25 21.64 L9.84 18.97 L8.59 18.46 L6.42 20.06 L3.94 17.58 L5.54 15.41 L5.03 14.16 L2.36 13.75 L2.36 10.25 L5.03 9.84 L5.54 8.59 L3.94 6.42 L6.42 3.94 L8.59 5.54 L9.84 5.03 L10.25 2.36 L13.75 2.36 L14.16 5.03 L15.41 5.54 L17.58 3.94 L20.06 6.42 L18.46 8.59Z"/><circle cx="12" cy="12" r="3"/>',
  calc: '<rect x="5" y="3" width="14" height="18" rx="1"/><path d="M8 7h8M8 11h2M12 11h2M16 11h0M8 15h2M12 15h2M8 18h2M12 18h2"/>',
  tire: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 3v5M12 16v5M3 12h5M16 12h5"/>',
  rpm: '<path d="M4 17a8 8 0 1 1 16 0M12 17l4-6"/><circle cx="12" cy="17" r="1"/>',
  offset: '<rect x="8" y="5" width="8" height="14"/><path d="M3 12h5M16 12h5M5 10l-2 2 2 2M19 10l2 2-2 2"/>',
  power: '<path d="M13 2L5 14h6l-1 8 8-12h-6z"/>',
  heat: '<path d="M12 3c3 4-3 5 0 9 1 1.4 3 .8 3 3a3 3 0 0 1-6 0M6 21h12"/>',
  fridge: '<rect x="5" y="3" width="14" height="18" rx="1"/><path d="M5 10h14M8 6v2M8 13v3"/>',
  bag: '<path d="M7 3h10l1 4v14H6V7zM6 7h12M10 11h4"/>',
  chair: '<path d="M7 4l2 9h8M9 13l-2 7M17 13l1 7M5 8h5"/>',
  water: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
  mattress: '<path d="M3 17V8h18v9M3 13h18M3 17v2M21 17v2"/>',
  tent: '<path d="M2 20L12 4l10 16zM12 4v16"/>',
  lung: '<path d="M12 4v8M8 8c-3 1-4 5-4 9 0 2 2 3 4 1l4-4M16 8c3 1 4 5 4 9 0 2-2 3-4 1l-4-4"/>',
};

// Shorter place lines for the home page trail list (full text stays on the trail pages).
export const trailShort: Record<string, string> = {
  'rubicon-trail': 'Northern Sierra, California',
  'slickrock-trail': 'Lake Alpine to Utica, California',
  'pardoe-trail': 'Off Highway 88, Bear River Reservoir area',
  'el-dorado': 'Near Dayton, Nevada',
  'sour-grass': 'Boards Crossing Road, Stanislaus River',
  'knucklebuster': 'Gardnerville, Nevada',
};

// Featured YouTube video on the home page: a trail from trails.ts and which of its videos (0 = first).
// To feature a different video, change the slug or the number.
export const featuredVideo = { trail: 'slickrock-trail', index: 0 };

// Optional: feature a video that is not a trail video (set to null to go back to the trail video above).
// id = YouTube video id, href = page the card says it is about, label = small line under the title.
// fallbackTitle is used only until the channel feed lists the video (the feed title wins when it does).
export const featuredVideoOverride: { id: string; href: string; label: string; fallbackTitle: string } | null = {
  id: 'pa_OfMWPdDY',
  href: '/camping-gear/diesel-heaters/',
  label: 'One year with Hcalory and VEVOR diesel heaters for camping and heating my shop.',
  fallbackTitle: 'Diesel Heater One-Year Review',
};

// Home page hero photo (file name in src/assets/photos/hero, without the extension) and where it stays in view: posY = vertical focus on wide screens, posMobile = focus on phones.
export const heroPhoto = { name: 'hero-3', posY: '52%', posMobile: '57% 50%' };

// Short place names for the home page trail list. Trails not listed here show their full location from trails.ts.
export const trailWhere: Record<string, string> = { 'rubicon-trail': 'Northern Sierra, CA', 'slickrock-trail': 'Lake Alpine to Utica, CA', 'pardoe-trail': 'Hwy 88, Bear River Reservoir, CA', 'sour-grass': 'Boards Crossing Road, Stanislaus River, CA' };

// Display names for the home page trail reviews only (trail pages, lists and the map keep the names in trails.ts).
export const trailTitle: Record<string, string> = { 'rubicon-trail': 'Rubicon Trail \u2013 Wentworth Springs Loop', 'slickrock-trail': 'Slickrock Jeep Trail', 'sour-grass': 'Sourgrass Trail' };
