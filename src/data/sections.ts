import { AMAZON_MENU } from './amazon';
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
];
export const navRow2 = [
  { href: '/news', title: 'Weekly offroad news' },
  { href: '/map', title: 'Trail review map' },
  { href: '/tools', title: 'Calculators' },
  { href: '/trip-planner', title: 'Free Trip Planner (Excel)' },
  { href: '/recommended-shops', title: 'Recommended Shops & Parts' },
  { href: '/resources#forests', title: 'National forests' },
  { href: '/resources', title: 'Resources' },
  { href: '/events', title: 'California & Nevada Off-Road Events' },
  { href: '/about', title: 'About' },
  { href: '/contact', title: 'Contact' },
  { href: '/search', title: 'Search' },
];

// Main header menu (single row on desktop, accordion on mobile). A link with children becomes a dropdown.
export type NavItem = { title: string; href?: string; icon?: 'search'; amazon?: boolean; children?: { title: string; href: string; external?: boolean }[] };
export const navMain: NavItem[] = [
  { title: 'Home', href: '/' },
  { title: 'Trails', children: [{ title: 'Trail Reviews', href: '/trails' }, { title: 'National Forests', href: '/resources#forests' }] },
  { title: 'Trail Map', href: '/map' },
  { title: 'Off-Road 101', href: '/off-road-101' },
  { title: 'Tech & Gear', children: [{ title: 'Technical Articles', href: '/technical' }, { title: 'Camping Gear', href: '/camping-gear' }, { title: 'My Rig Builds', href: '/rig-builds' }, { title: 'Build a Rig', href: '/build-a-rig' }] },
  // Amazon affiliate links (open in a new tab, rel=sponsored). Items with no address yet in src/data/amazon.ts are left out.
  { title: 'Amazon Store', amazon: true, children: AMAZON_MENU.filter(m => m.url).map(m => ({ title: m.title, href: m.url, external: true })) },
  { title: 'Calculators', href: '/tools' },
  { title: 'Videos', href: '/videos' },
  { title: 'Resources', children: [{ title: 'Off-Road 101', href: '/off-road-101' }, { title: 'Planning Your First Off-Road Trip', href: '/off-road-101/trip-planning/planning-your-first-off-road-trip' }, { title: 'Upcoming Events', href: '/events' }, { title: 'Weekly Off-Road News', href: '/news' }, { title: 'Trip Planner (Excel)', href: '/trip-planner' }, { title: 'Free Downloads & Checklists', href: '/free-downloads' }, { title: 'Permits & Regulations', href: '/permits-and-conditions' }, { title: 'Recommended Shops & Parts', href: '/recommended-shops' }, { title: 'Find a Local 4x4 Club', href: '/find-a-club' }, { title: 'All Resources', href: '/resources' }] },
  { title: 'About', children: [{ title: 'About Jon', href: '/about' }, { title: 'Contact', href: '/contact' }] },
  { title: 'Search', href: '/search', icon: 'search' },
];

// Sections that hold Markdown posts (src/content/posts, "section:" in front matter)
export const sections = {
  'rig-builds': { title: 'Rig builds', blurb: 'Build write-ups for the rigs.' },
  'build-a-rig': { title: 'Build a rig', blurb: 'How to build a capable trail rig without wasting money.' },
  wrenching: { title: 'Tech articles', blurb: 'Technical guides, repairs and installations.' },
  'camping-gear': { title: 'Camping gear', blurb: 'Trip gear logs and gear that works.' },
  news: { title: 'Weekly offroad news', blurb: 'A weekly roundup of trail news, public land access and off-road YouTube.' },
  comparisons: { title: 'Product comparisons', blurb: 'Side-by-side comparisons of off-road and camping gear.' },
  blog: { title: 'Blog', blurb: 'Notes from the trail and the garage.' },
} as const;
export type Section = keyof typeof sections;
