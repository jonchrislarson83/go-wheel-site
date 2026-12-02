// Phone numbers are intentionally blank. Copy them from each forest's official "Contact us" page,
// then set CHECKED to the date you checked them.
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
  f('Plumas National Forest', 'plumas'),
  f('Lassen National Forest', 'lassen'),
  f('Lake Tahoe Basin Management Unit', 'ltbmu'),
  f('Humboldt-Toiyabe National Forest', 'htnf'),
  f('Inyo National Forest', 'inyo'),
  f('Sierra National Forest', 'sierra'),
  f('Sequoia National Forest', 'sequoia'),
  f('Mendocino National Forest', 'mendocino'),
  f('Shasta-Trinity National Forest', 'stnf'),
  f('San Bernardino National Forest', 'sbnf'),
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
