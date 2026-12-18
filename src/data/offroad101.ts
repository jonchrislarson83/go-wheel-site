// Off-Road 101.
//
// Ten permanent categories. Each one supports any number of articles and gets its own page at /off-road-101/<id>.
// An article joins a category by itself: add the tag "101-<category id>" to its front matter, for example
//   tags: [101-driving-techniques]
// Published articles with that tag show up on the category page, newest first. No code changes needed.
// (The older tags "101-<topic id>" from the planned topic list below still work and land in the matching category.)
export type Category = { id: string; title: string; blurb: string; icon: string; topics: { id: string; title: string; ask: string }[] };

export const categories: Category[] = [
  { id: 'getting-started', title: 'Getting Started', blurb: 'Where to begin, and what off-roading is really about.',
    icon: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
    topics: [{ id: 'getting-started', title: 'How to Get Started Off-Roading', ask: 'Where do I begin?' }] },
  { id: 'know-your-vehicle', title: 'Know Your Vehicle', blurb: 'What your vehicle can do, and how 4WD and lockers work.',
    icon: '<path d="M3 15l1.5-5h15L21 15M3 15v3h3m15-3v3h-3M3 15h18"/><circle cx="7.5" cy="18" r="1.8"/><circle cx="16.5" cy="18" r="1.8"/>',
    topics: [{ id: 'vehicle-capabilities', title: "Understanding Your Vehicle's Capabilities", ask: 'What can my vehicle actually do?' }, { id: '4wd-and-lockers', title: 'Understanding 4WD and Lockers', ask: 'What do 4H, 4L and lockers do, and when do I use them?' }] },
  { id: 'find-your-first-trail', title: 'Find Your First Trail', blurb: 'Choose a trail that matches your vehicle and experience.',
    icon: '<path d="M12 21s-6-5.2-6-10a6 6 0 1 1 12 0c0 4.8-6 10-6 10z"/><circle cx="12" cy="11" r="2"/>',
    topics: [{ id: 'first-trail', title: 'Finding Your First Trail', ask: 'Which trail should I run first?' }, { id: 'trail-difficulty', title: 'Understanding Trail Difficulty', ask: 'What do easy, moderate, hard and extreme mean?' }] },
  { id: 'essential-equipment', title: 'Essential Equipment', blurb: 'What to carry, and what you can leave at home.',
    icon: '<path d="M4 8h16v11H4zM9 8V5h6v3M4 13h16"/>',
    topics: [{ id: 'essential-equipment', title: 'Essential Off-Road Equipment', ask: 'What do I really need to carry?' }] },
  { id: 'driving-techniques', title: 'Driving Techniques', blurb: 'Rocks, ruts, hills, mud, and airing down your tires.',
    icon: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/><path d="M12 3v6.5M4 15.5l6-2M20 15.5l-6-2"/>',
    topics: [{ id: 'driving-techniques', title: 'Off-Road Driving Techniques', ask: 'How do I drive rocks, ruts, hills and mud?' }] },
  { id: 'getting-unstuck', title: 'Getting Unstuck', blurb: 'What to do first, and how to use recovery gear safely.',
    icon: '<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="12" r="2.5"/><path d="M8.5 12h7M13 9.5l2.5 2.5-2.5 2.5"/>',
    topics: [{ id: 'getting-unstuck', title: 'What to Do If You Get Stuck', ask: 'What do I do first?' }, { id: 'recovery-safety', title: 'Recovery Equipment and Safety', ask: 'What recovery gear works, and how do I use it safely?' }] },
  { id: 'trip-planning', title: 'Trip Planning', blurb: 'Plan the route, the gear, the fuel and the backup plan.',
    icon: '<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14"/>',
    topics: [{ id: 'first-trip', title: 'Planning Your First Off-Road Trip', ask: 'How do I plan a trip?' }] },
  { id: 'safety-etiquette', title: 'Safety & Trail Etiquette', blurb: 'Stay safe, and be a good guest on public land.',
    icon: '<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
    topics: [{ id: 'trail-etiquette', title: 'Trail Etiquette and Responsible Recreation', ask: 'How do I be a good guest on public land?' }] },
  { id: 'find-people', title: 'Find People to Wheel With', blurb: 'Clubs, groups and how to find a trail buddy.',
    icon: '<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6M15 14.5c3 0 6 1.7 6 5"/>',
    topics: [{ id: 'finding-people', title: 'Finding People to Go Wheeling With', ask: 'Who can I go with?' }] },
  { id: 'vehicle-modifications', title: 'Vehicle Modifications', blurb: 'What you need, what you can skip, and doing it on a budget.',
    icon: '<path d="M14.5 6.5a4 4 0 0 0-5.2 5.2L3 18l3 3 6.3-6.3a4 4 0 0 0 5.2-5.2l-2.5 2.5-2.3-.7-.7-2.3z"/>',
    topics: [{ id: 'mods-needed', title: "Vehicle Modifications: What You Need and What You Don't", ask: 'What should I buy first, and what can I skip?' }, { id: 'on-a-budget', title: 'Off-Roading on a Budget', ask: 'How do I do this without spending a fortune?' }] },
];

/** Tags that put an article into a category: the category tag plus any older topic tags. */
export const tagsFor = (c: Category) => [`101-${c.id}`, ...c.topics.map(t => `101-${t.id}`)];

// Trail difficulty groups. Trails go into a group when their "difficulty" in src/data/trails.ts says so.
// photo = a file in src/assets/photos/<folder> (no extension). Swap these any time.
// range = the official 0 to 10 rating range for the group (defined in Understanding Trail Difficulty).
export const difficulties: { id: 'easy' | 'moderate' | 'hard' | 'extreme'; label: string; range: string; title: string; match: string[]; blurb: string; photo: [string, string]; pos: string }[] = [
  { id: 'easy', label: 'Easy', range: '0–2', title: 'Easy Trails', match: ['Easy', 'Beginner'], blurb: 'Good first trails for stock and lightly modified vehicles.', photo: ['hero', 'hero-2'], pos: '30% 55%' },
  { id: 'moderate', label: 'Moderate', range: '3–6', title: 'Moderate Trails', match: ['Moderate', 'Intermediate'], blurb: 'Rocks, ruts and climbs that call for some experience.', photo: ['hero', 'hero-3'], pos: '50% 55%' },
  { id: 'hard', label: 'Hard', range: '7–8', title: 'Hard Trails', match: ['Hard', 'Advanced'], blurb: 'Technical terrain. Skill, lockers and good tires help.', photo: ['home', 'trail-reviews'], pos: '40% 45%' },
  { id: 'extreme', label: 'Extreme', range: '9–10', title: 'Extreme Trails', match: ['Extreme'], blurb: 'Serious obstacles for built rigs and experienced drivers.', photo: ['hero', 'hero-4'], pos: '40% 50%' },
];
export const categories101 = categories;

// Landing page guide (/off-road-101): the handbook sections shown directly on the page. Edit here, not in the page.
//   title       section heading
//   categories  Off-Road 101 category ids (folders under src/content/off-road-101) that belong to this section.
//               Any published article in these categories that is not listed below is added to the end of the section by itself,
//               so a new article shows up on the landing page without touching this file.
//   articles    optional hand-picked order. id = the article folder path, label = optional text for the row (default: the article's own title).
// The page splits the sections into two columns on wide screens (first half left, second half right) and stacks them on phones.
export const guideSections: { title: string; categories: string[]; articles: { id: string; label?: string }[] }[] = [
  { title: 'Getting Started', categories: ['getting-started', 'know-your-vehicle'], articles: [
    { id: 'off-road-101/getting-started/how-to-get-started-off-roading', label: 'How to Get Started Off-Roading' },
    { id: 'off-road-101/know-your-vehicle/understanding-your-vehicles-capabilities', label: "Understanding Your Vehicle's Capabilities" },
    { id: 'off-road-101/know-your-vehicle/understanding-4wd-and-lockers', label: 'Understanding 4WD and Lockers' },
    { id: 'off-road-101/know-your-vehicle/what-are-lockers', label: 'What Are Lockers?' } ] },
  { title: 'Preparing for the Trail', categories: ['find-your-first-trail', 'essential-equipment', 'vehicle-modifications'], articles: [
    { id: 'off-road-101/find-your-first-trail/finding-your-first-trail', label: 'Finding Your First Trail' },
    { id: 'off-road-101/find-your-first-trail/understanding-trail-difficulty', label: 'Understanding Trail Difficulty' },
    { id: 'off-road-101/essential-equipment/off-road-essentials-what-to-bring-wheeling', label: 'Off-Road Essentials: What to Bring Wheeling' },
    { id: 'off-road-101/essential-equipment/essential-off-road-equipment', label: 'Essential Off-Road Equipment' },
    { id: 'off-road-101/vehicle-modifications/vehicle-modifications-what-you-need-and-what-you-dont', label: "What You Need and What You Don't" } ] },
  { title: 'Behind the Wheel', categories: ['driving-techniques', 'getting-unstuck'], articles: [
    { id: 'off-road-101/driving-techniques/off-road-driving-techniques', label: 'Off-Road Driving Techniques & Airing Down' },
    { id: 'off-road-101/getting-unstuck/what-to-do-if-you-get-stuck', label: 'What to Do If You Get Stuck Off-Road' } ] },
  { title: 'Planning & Trail Etiquette', categories: ['trip-planning', 'safety-etiquette', 'find-people'], articles: [
    { id: 'off-road-101/trip-planning/planning-your-first-off-road-trip', label: 'Planning Your First Off-Road Trip' },
    { id: 'off-road-101/safety-etiquette/trail-etiquette-and-responsible-recreation', label: 'Trail Etiquette & Responsible Recreation' },
    { id: 'off-road-101/find-people/finding-people-to-go-wheeling-with', label: 'Finding People to Go Wheeling With' } ] },
];
