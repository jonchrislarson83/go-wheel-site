// Home page settings. Change things here, not in index.astro.

// Hero photos (add more as you send them). Files live in public/images.
export const heroSlides: { src: string; alt: string }[] = [
  { src: '/images/rigs/jlur.jpg', alt: "Jon's 2020 Jeep Wrangler Unlimited Rubicon on the trail" },
  { src: '/images/rigs/big-red-xj.jpg', alt: "Jon's red Jeep Cherokee XJ on 40-inch tires" },
];

// Trail cards on the home page. Slugs come from trails.ts. Each card uses a thumbnail from that trail's first video.
export const featuredTrails: string[] = ['rubicon-trail', 'slickrock-trail', 'pardoe-trail', 'el-dorado', 'sour-grass', 'knucklebuster'];

// Featured technical articles: list post ids here once real articles exist, like 'death-wobble/my-article'.
// While this list is empty the section stays hidden.
export const featuredArticles: { title: string; summary: string; href: string }[] = [];

export const aboutFacts = [
  { big: '30+', small: 'Years of off-road and camping experience' },
  { big: '14+', small: 'Years of off-road volunteer work' },
  { big: '4', small: 'Rig builds' },
  { big: 'RTF', small: 'Rubicon Trail Foundation board member' },
];

// Small line icons (24x24, stroke only)
export const icons: Record<string, string> = {
  trail: '<path d="M12 21s-6-5.2-6-10a6 6 0 1 1 12 0c0 4.8-6 10-6 10z"/><circle cx="12" cy="11" r="2"/>',
  rig: '<path d="M3 15l1.5-5h15L21 15M3 15v3h3m15-3v3h-3M3 15h18"/><circle cx="7.5" cy="18" r="1.8"/><circle cx="16.5" cy="18" r="1.8"/>',
  wobble: '<path d="M14.5 6.5a4 4 0 0 0-5.2 5.2L3 18l3 3 6.3-6.3a4 4 0 0 0 5.2-5.2l-2.5 2.5-2.3-.7-.7-2.3z"/>',
  camp: '<path d="M2 20L12 4l10 16zM12 4v16M8 20l4-7 4 7"/>',
  uni: '<path d="M2 9l10-5 10 5-10 5zM6 11v5c3 2.5 9 2.5 12 0v-5"/>',
  news: '<path d="M4 5h13v14H5a1 1 0 0 1-1-1zM17 9h3v9a1 1 0 0 1-1 1h-2M7 9h7M7 12h7M7 15h4"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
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
