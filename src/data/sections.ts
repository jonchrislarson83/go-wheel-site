// Menu: two rows, everything visible, no dropdown.
export const navRow1 = [
  { href: '/', title: 'Home' },
  { href: '/videos', title: 'Videos' },
  { href: '/trails', title: 'Trail reviews' },
  { href: '/off-road-101', title: 'Off-Road 101' },
  { href: '/rig-builds', title: 'Rig builds' },
  { href: '/build-a-rig', title: 'Build a rig' },
  { href: '/technical', title: 'Tech articles' },
  { href: '/camping-gear', title: 'Camping gear' },
  { href: '/death-wobble', title: 'Death wobble' },
];
export const navRow2 = [
  { href: '/news', title: 'Weekly offroad news' },
  { href: '/map', title: 'Trail review map' },
  { href: '/tools', title: 'Calculators' },
  { href: '/recommended-shops', title: 'Recommended Shops & Parts' },
  { href: '/resources#forests', title: 'National forests' },
  { href: '/resources', title: 'Resources' },
  { href: '/events', title: 'CA offroad event calendar' },
  { href: '/about', title: 'About' },
  { href: '/contact', title: 'Contact' },
  { href: '/search', title: 'Search' },
];

// Sections that hold Markdown posts (src/content/posts, "section:" in front matter)
export const sections = {
  'rig-builds': { title: 'Rig builds', blurb: 'Build write-ups for the rigs.' },
  'build-a-rig': { title: 'Build a rig', blurb: 'How to build a capable trail rig without wasting money.' },
  wrenching: { title: 'Tech articles', blurb: 'Technical guides, repairs and installations.' },
  'camping-gear': { title: 'Camping gear', blurb: 'Trip gear logs and gear that works.' },
  'death-wobble': { title: 'Death wobble', blurb: 'Diagnosing and fixing death wobble.' },
  news: { title: 'Weekly offroad news', blurb: 'A weekly roundup of trail news, public land access and off-road YouTube.' },
  comparisons: { title: 'Product comparisons', blurb: 'Side-by-side comparisons of off-road and camping gear.' },
  blog: { title: 'Blog', blurb: 'Notes from the trail and the garage.' },
} as const;
export type Section = keyof typeof sections;
