// Phone numbers are copied from each forest's official "offices" page. Set CHECKED to the date you checked them.
export const CHECKED = '2026-12-02';  // date the phone numbers were last checked
export type Office = { name: string; phone: string };
export type Forest = { name: string; url: string; phone?: string; offices?: Office[] };
const f = (name: string, short: string): Forest => ({ name, url: `https://www.fs.usda.gov/${short}`, phone: '' });
export const forests: Forest[] = [
  { ...f('Stanislaus National Forest', 'stanislaus'), offices: [
    { name: 'Forest Headquarters (Sonora)', phone: '(209) 532-3671' },
    { name: 'Calaveras Ranger District (Hathaway Pines)', phone: '(209) 795-1381' },
    { name: 'Groveland Ranger District', phone: '(209) 962-7825' },
    { name: 'Sugar Pine Ranger District (Pinecrest)', phone: '(209) 965-3434' },
  ] },
  { ...f('Tahoe National Forest', 'tahoe'), offices: [
    { name: 'Forest Headquarters (Nevada City)', phone: '(530) 265-4531' },
    { name: 'American River Ranger District (Foresthill)', phone: '(530) 492-5631' },
    { name: 'Sierraville Ranger District', phone: '(530) 994-3401' },
    { name: 'Truckee Ranger District', phone: '(530) 587-3558' },
    { name: 'Yuba River Ranger District (Camptonville)', phone: '(530) 265-4531' },
  ] },
  { ...f('Eldorado National Forest', 'eldorado'), offices: [
    { name: "Supervisor's Office (Placerville)", phone: '(530) 622-5061' },
    { name: 'Amador Ranger District (Pioneer)', phone: '(209) 259-3774' },
    { name: 'Georgetown Ranger District', phone: '(530) 333-4312' },
    { name: 'Pacific Ranger District (Pollock Pines)', phone: '(530) 644-2349' },
    { name: 'Placerville Ranger District (Camino)', phone: '(530) 644-2324' },
  ] },
  { name: 'Plumas National Forest', url: 'https://www.fs.usda.gov/r05/plumas/offices', offices: [
    { name: "Supervisor's Office (Quincy)", phone: '(530) 283-2050' },
    { name: 'Beckwourth Ranger District (Blairsden)', phone: '(530) 836-2575' },
    { name: 'Feather River Ranger District (Oroville)', phone: '(530) 534-6500' },
    { name: 'Mount Hough Ranger District (Quincy)', phone: '(530) 283-0555' },
  ] },
  { name: 'Lassen National Forest', url: 'https://www.fs.usda.gov/r05/lassen/offices', offices: [
    { name: "Supervisor's Office (Susanville)", phone: '(530) 257-2151' },
    { name: 'Almanor Ranger District (Chester)', phone: '(530) 258-2141' },
    { name: 'Eagle Lake Ranger District (Susanville)', phone: '(530) 257-4188' },
    { name: 'Hat Creek Ranger District (Fall River Mills)', phone: '(530) 336-5521' },
  ] },
  { name: 'Lake Tahoe Basin Management Unit', url: 'https://www.fs.usda.gov/r05/laketahoebasin/offices', offices: [
    { name: "Supervisor's Office (South Lake Tahoe)", phone: '(530) 543-2600' },
    { name: 'Taylor Creek Visitor Center', phone: '(530) 543-2674' },
  ] },
  { name: 'Humboldt-Toiyabe National Forest', url: 'https://www.fs.usda.gov/r04/humboldt-toiyabe/offices', offices: [
    { name: "Supervisor's Office (Sparks, NV)", phone: '(775) 331-6444' },
    { name: 'Carson Ranger District (Carson City, NV)', phone: '(775) 882-2766' },
    { name: 'Bridgeport Ranger District (Bridgeport, CA)', phone: '(760) 932-7070' },
    { name: 'Austin-Tonopah Ranger District (Austin, NV)', phone: '(775) 964-2671' },
    { name: 'Austin-Tonopah Ranger District (Tonopah, NV)', phone: '(775) 482-6286' },
    { name: 'Ely Ranger District (Ely, NV)', phone: '(775) 289-3031' },
    { name: 'Mountain City-Ruby Mountains-Jarbidge Ranger District (Elko, NV)', phone: '(775) 738-5171' },
    { name: 'Mountain City-Ruby Mountains-Jarbidge Ranger District (Wells, NV)', phone: '(775) 752-3357' },
    { name: 'Santa Rosa Ranger District (Winnemucca, NV)', phone: '(775) 623-5025 ext. 4' },
    { name: 'Spring Mountains National Recreation Area (Las Vegas, NV)', phone: '(702) 872-5486' },
  ] },
  { name: 'Inyo National Forest', url: 'https://www.fs.usda.gov/r05/inyo/offices', offices: [
    { name: "Supervisor's Office (Bishop)", phone: '(760) 873-2400' },
    { name: 'Mammoth Ranger Station (Mammoth Lakes)', phone: '(760) 924-5500' },
    { name: 'Mono Lake Ranger Station (Lee Vining)', phone: '(760) 647-3044' },
    { name: 'Mt. Whitney Ranger Station (Lone Pine)', phone: '(760) 876-6200' },
    { name: 'White Mountain Ranger Station (Bishop)', phone: '(760) 873-2500' },
  ] },
  { name: 'Sierra National Forest', url: 'https://www.fs.usda.gov/r05/sierra/offices', offices: [
    { name: 'Forest Headquarters (Clovis)', phone: '(559) 297-0706' },
    { name: 'Bass Lake Ranger District (North Fork)', phone: '(559) 877-2218' },
    { name: 'High Sierra Ranger District (Prather)', phone: '(559) 855-5355 ext. 0' },
    { name: 'High Sierra Ranger Station (Lakeshore)', phone: '(559) 841-8323' },
  ] },
  { name: 'Sequoia National Forest', url: 'https://www.fs.usda.gov/r05/sequoia/offices', offices: [
    { name: 'Forest Headquarters (Porterville)', phone: '(559) 784-1500' },
    { name: 'Hume Lake Ranger District (Dunlap)', phone: '(559) 338-2251' },
    { name: 'Kern River Ranger District (Kernville and Lake Isabella)', phone: '(760) 376-3781' },
    { name: 'Western Divide Ranger District (Springville)', phone: '(559) 539-2607' },
  ] },
  { name: 'Mendocino National Forest', url: 'https://www.fs.usda.gov/r05/mendocino/offices', offices: [
    { name: 'Forest Headquarters (Willows)', phone: '(530) 934-3316' },
    { name: 'Covelo Ranger District', phone: '(707) 983-6118' },
    { name: 'Upper Lake Ranger District', phone: '(707) 275-2361' },
    { name: 'Stonyford Work Center (temporarily closed)', phone: '(530) 963-3128' },
  ] },
  { name: 'Shasta-Trinity National Forest', url: 'https://www.fs.usda.gov/r05/shasta-trinity/offices', offices: [
    { name: 'Forest Headquarters (Redding)', phone: '(530) 226-2500' },
    { name: 'Hayfork Ranger Station', phone: '(530) 628-5227' },
    { name: 'McCloud Ranger Station', phone: '(530) 964-2184' },
    { name: 'Mount Shasta Ranger Station', phone: '(530) 926-4511' },
    { name: 'Shasta Lake Ranger Station (Redding)', phone: '(530) 275-1587' },
    { name: 'Weaverville Ranger Station', phone: '(530) 623-2121' },
  ] },
  { name: 'San Bernardino National Forest', url: 'https://www.fs.usda.gov/r05/sanbernardino/offices', offices: [
    { name: 'Forest Headquarters (San Bernardino)', phone: '(909) 382-2600' },
    { name: 'Front Country Ranger District (Lytle Creek)', phone: '(909) 382-2851' },
    { name: 'Mountaintop Ranger District (Fawnskin)', phone: '(909) 382-2790' },
    { name: 'San Jacinto Ranger District (Idyllwild)', phone: '(909) 382-2921' },
  ] },
];
export const fireLinks = [
  { name: 'National forest alerts, closures and fire restrictions (California, all forests)', url: 'https://www.fs.usda.gov/r05/alerts' },
  { name: 'CAL FIRE', url: 'https://www.fire.ca.gov/' },
  { name: 'InciWeb (active incidents)', url: 'https://inciweb.wildfire.gov/' },
];
export const orgs = [
  { name: 'California Off-Road Vehicle Association (CORVA)', url: 'https://corva.org/' },
  { name: 'California Four Wheel Drive Association (Cal4Wheel)', url: 'https://cal4wheel.com/' },
  { name: 'BlueRibbon Coalition', url: 'https://blueribboncoalition.org/' },
  { name: 'Rubicon Trail Foundation', url: 'https://www.rubicontrailfoundation.org/' },
  { name: 'Del Albright', url: 'https://delalbright.com/' },
  { name: 'American Sand Association', url: 'https://americansandassociation.org/' },
  { name: 'Tread Lightly', url: 'https://treadlightly.org/' },
  { name: 'California OHMVR Division', url: 'https://ohv.parks.ca.gov/' },
  { name: 'Bureau of Land Management', url: 'https://www.blm.gov/' },
  { name: 'United States Forest Service', url: 'https://www.fs.usda.gov/' },
];
export const tools = [
  { name: 'Weather: National Weather Service', url: 'https://www.weather.gov/' },
  { name: 'Roads: Caltrans QuickMap', url: 'https://quickmap.dot.ca.gov/' },
  { name: 'Rubicon trail conditions: Rubicon Trail Foundation', url: 'https://www.rubicontrailfoundation.org/' },
];

// Forums for finding people to wheel with (Resources page, "Find Local 4x4 Clubs & Wheeling Communities").
export const communities = [
  { name: 'NAXJA', url: 'https://naxja.org/', note: 'Jeep Cherokee and Comanche community.' },
  { name: 'Pirate4x4', url: 'https://www.pirate4x4.com/', note: 'Fabrication, rock crawling and technical discussions.' },
  { name: 'JeepForum', url: 'https://www.jeepforum.com/', note: 'General Jeep community.' },
  { name: 'JL Wrangler Forums', url: 'https://www.jlwranglerforums.com/', note: 'Jeep Wrangler JL community.' },
  { name: 'IH8MUD', url: 'https://forum.ih8mud.com/', note: 'Toyota Land Cruiser and Toyota 4x4 community.' },
];
