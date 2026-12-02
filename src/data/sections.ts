// Menu. "main" links show on the bar; the rest go under "More".
export const mainNav = [
  { href: '/', title: 'Home' },
  { href: '/videos', title: 'Videos' },
  { href: '/trails', title: 'Trail reviews' },
  { href: '/rig-builds', title: 'Rig builds' },
  { href: '/wrenching', title: 'Wrenching' },
];
export const moreNav = [
  { href: '/build-a-rig', title: 'Build a rig' },
  { href: '/camping-gear', title: 'Camping gear' },
  { href: '/news', title: 'Weekly offroad news' },
  { href: '/death-wobble', title: 'Death wobble' },
  { href: '/blog', title: 'Blog' },
  { href: '/resources', title: 'Resources' },
  { href: '/events', title: 'Events' },
  { href: '/about', title: 'About' },
  { href: '/contact', title: 'Contact' },
];

// Sections that hold Markdown posts (src/content/posts, "section:" in front matter)
export const sections = {
  'rig-builds': { title: 'Rig builds', blurb: 'Build write-ups for the rigs.' },
  'build-a-rig': { title: 'Build a rig', blurb: 'How to build a capable trail rig without wasting money.' },
  wrenching: { title: 'Wrenching', blurb: 'Fixes, repairs and upgrades.' },
  'camping-gear': { title: 'Camping gear', blurb: 'Trip gear logs and gear that works.' },
  'death-wobble': { title: 'Death wobble', blurb: 'Diagnosing and fixing death wobble.' },
  news: { title: 'Weekly offroad news', blurb: 'A weekly roundup of trail news, public land access and off-road YouTube.' },
  blog: { title: 'Blog', blurb: 'Notes from the trail and the garage.' },
} as const;
export type Section = keyof typeof sections;
