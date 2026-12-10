// The lists that content is checked against. Add a category or vehicle here and every page picks it up.
// Folder names, front matter values and URLs all use the "id".

export const categories = [
  { id: 'steering', label: 'Steering', blurb: 'Steering boxes, linkage, tie rods, drag links and track bars.' },
  { id: 'suspension', label: 'Suspension', blurb: 'Lifts, springs, shocks, control arms and geometry.' },
  { id: 'axles', label: 'Axles', blurb: 'Front and rear axles, shafts, bearings and upgrades.' },
  { id: 'differentials-lockers', label: 'Differentials and lockers', blurb: 'Open, limited-slip and locking differentials.' },
  { id: 'gears', label: 'Gears', blurb: 'Gear ratios, regearing and setup.' },
  { id: 'drivetrain', label: 'Drivetrain', blurb: 'Transmissions and the parts that move power to the wheels.' },
  { id: 'driveshafts', label: 'Driveshafts', blurb: 'Driveshafts, u-joints, CV joints and angles.' },
  { id: 'transfer-cases', label: 'Transfer cases', blurb: 'Transfer cases, low range and swaps.' },
  { id: 'engines', label: 'Engines', blurb: 'Engine repair, upgrades and swaps.' },
  { id: 'cooling', label: 'Cooling', blurb: 'Radiators, fans, hoses and heat management.' },
  { id: 'brakes', label: 'Brakes', blurb: 'Pads, rotors, calipers, lines and upgrades.' },
  { id: 'electrical', label: 'Electrical', blurb: 'Wiring, batteries, charging, lighting and accessories.' },
  { id: 'wheels-tires', label: 'Wheels and tires', blurb: 'Tire sizes, wheels, offset and tire care.' },
  { id: 'recovery-equipment', label: 'Recovery equipment', blurb: 'Winches, straps, shackles and recovery gear.' },
  { id: 'maintenance', label: 'Maintenance', blurb: 'Fluids, inspections and routine service.' },
  { id: 'diagnostics', label: 'Diagnostics', blurb: 'Finding what is wrong, step by step.' },
  { id: 'fabrication', label: 'Fabrication', blurb: 'Welding, bracketry, armor and custom parts.' },
] as const;
export type CategoryId = typeof categories[number]['id'];
export const categoryIds = categories.map(c => c.id) as unknown as [CategoryId, ...CategoryId[]];
export const categoryLabel = (id?: string) => categories.find(c => c.id === id)?.label ?? id ?? '';

// Applicable vehicles. "universal" means it applies to any vehicle.
export const vehicleList = [
  { id: 'xj', label: 'Jeep Cherokee XJ' },
  { id: 'tj', label: 'Jeep Wrangler TJ' },
  { id: 'jk', label: 'Jeep Wrangler JK' },
  { id: 'jlur', label: 'Jeep Wrangler JL/JLU' },
  { id: 'wagoneer', label: 'Jeep Wagoneer' },
  { id: 'raptor', label: 'Ford Ranger Raptor' },
  { id: 'universal', label: 'Universal' },
] as const;
export type VehicleId = typeof vehicleList[number]['id'];
export const vehicleIds = vehicleList.map(v => v.id) as unknown as [VehicleId, ...VehicleId[]];
export const vehicleLabel = (id?: string) => vehicleList.find(v => v.id === id)?.label ?? id ?? '';

export const difficulties = ['beginner', 'intermediate', 'advanced'] as const;
export const difficultyLabel: Record<string, string> = { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' };

// Content types. "folder" is the top folder inside src/content. "section" feeds the older listing pages.
export const contentTypes = {
  'technical-article': { folder: 'technical', section: 'technical', label: 'Technical article', ld: 'TechArticle' },
  'installation-guide': { folder: 'guides', section: 'wrenching', label: 'Installation guide', ld: 'TechArticle' },
  'vehicle-build': { folder: 'rig-builds', section: 'rig-builds', label: 'Rig build', ld: 'Article' },
  'trail-review': { folder: 'trail-reviews', section: 'trail-reviews', label: 'Trail review', ld: 'Article' },
  'gear-review': { folder: 'camping-gear', section: 'camping-gear', label: 'Camping gear review', ld: 'Article' },
  comparison: { folder: 'comparisons', section: 'comparisons', label: 'Product comparison', ld: 'Article' },
  'news-report': { folder: 'news', section: 'news', label: 'Weekly off-road news', ld: 'Article' },
  'off-road-101': { folder: 'off-road-101', section: 'off-road-101', label: 'Off-Road 101 article', ld: 'Article' },
  event: { folder: 'events', section: 'events', label: 'Off-road event', ld: 'Event' },
} as const;
export type ContentType = keyof typeof contentTypes;
export const contentTypeIds = Object.keys(contentTypes) as [ContentType, ...ContentType[]];
export const typeForFolder = (folder: string) => contentTypeIds.find(t => contentTypes[t].folder === folder);

/** Where a piece of content lives on the site. */
export function urlFor(type: ContentType, slug: string, o: { category?: string; trail?: string } = {}): string {
  switch (type) {
    case 'technical-article': return `/technical/${o.category}/${slug}`;
    case 'installation-guide': return `/wrenching/${slug}`;
    case 'vehicle-build': return `/rig-builds/${slug}`;
    case 'trail-review': return `/trails/${o.trail}`;
    case 'gear-review': return `/camping-gear/${slug}`;
    case 'comparison': return `/comparisons/${slug}`;
    case 'news-report': return `/news/${slug}`;
    case 'off-road-101': return `/off-road-101/${o.category}/${slug}`;
    case 'event': return `/events/${slug}`;
  }
}

/** Pages that exist without any article. Used to check internal links in articles. */
export const staticPaths = ['/', '/videos', '/trails', '/off-road-101', '/off-road-101/getting-started', '/off-road-101/know-your-vehicle', '/off-road-101/find-your-first-trail', '/off-road-101/essential-equipment', '/off-road-101/driving-techniques', '/off-road-101/getting-unstuck', '/off-road-101/trip-planning', '/off-road-101/safety-etiquette', '/off-road-101/find-people', '/off-road-101/vehicle-modifications', '/trails/difficulty/easy', '/trails/difficulty/moderate', '/trails/difficulty/hard', '/trails/difficulty/extreme', '/map', '/rig-builds', '/build-a-rig', '/camping-gear', '/recommended-shops', '/trip-planner', '/free-downloads', '/news', '/death-wobble', '/tools', '/tools/axle-gearing', '/tools/highway-rpm', '/tools/tire-conversion', '/tools/speedometer-correction', '/tools/crawl-ratio', '/tools/camping-power', '/resources', '/permits-and-conditions', '/find-a-club', '/events', '/comparisons', '/about', '/contact', '/privacy', '/affiliate-disclosure', '/terms', '/off-road-disclaimer', '/technical', '/tags', '/vehicles'];
