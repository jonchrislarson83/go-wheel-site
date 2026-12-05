// Off-Road 101: the topics on /off-road-101.
// A topic turns into a link by itself when a published article carries the tag "101-<topic id>"
// (for example, tags: [101-airing-down]). Until then it shows as plain text. No code changes needed.
export const topics: { id: string; title: string; ask: string }[] = [
  { id: 'getting-started', title: 'How to Get Started Off-Roading', ask: 'Where do I begin?' },
  { id: 'vehicle-capabilities', title: "Understanding Your Vehicle's Capabilities", ask: 'What can my vehicle actually do?' },
  { id: '4wd-and-lockers', title: 'Understanding 4WD and Lockers', ask: 'What do 4H, 4L and lockers do, and when do I use them?' },
  { id: 'first-trail', title: 'Finding Your First Trail', ask: 'Which trail should I run first?' },
  { id: 'trail-difficulty', title: 'Understanding Trail Difficulty', ask: 'What do easy, moderate, hard and extreme mean?' },
  { id: 'essential-equipment', title: 'Essential Off-Road Equipment', ask: 'What do I really need to carry?' },
  { id: 'first-trip', title: 'Planning Your First Off-Road Trip', ask: 'How do I plan a trip?' },
  { id: 'airing-down', title: 'Airing Down Your Tires', ask: 'Why, how much, and how do I air back up?' },
  { id: 'driving-techniques', title: 'Off-Road Driving Techniques', ask: 'How do I drive rocks, ruts, hills and mud?' },
  { id: 'getting-unstuck', title: 'What to Do If You Get Stuck', ask: 'What do I do first?' },
  { id: 'recovery-safety', title: 'Recovery Equipment and Safety', ask: 'What recovery gear works, and how do I use it safely?' },
  { id: 'trail-etiquette', title: 'Trail Etiquette and Responsible Recreation', ask: 'How do I be a good guest on public land?' },
  { id: 'finding-people', title: 'Finding People to Go Wheeling With', ask: 'Who can I go with?' },
  { id: 'on-a-budget', title: 'Off-Roading on a Budget', ask: 'How do I do this without spending a fortune?' },
  { id: 'mods-needed', title: "Vehicle Modifications: What You Need and What You Don't", ask: 'What should I buy first, and what can I skip?' },
];

// Trail difficulty groups. Trails go into a group when their "difficulty" in src/data/trails.ts says so.
export const difficulties: { id: 'easy' | 'moderate' | 'hard' | 'extreme'; label: string; title: string; match: string[] }[] = [
  { id: 'easy', label: 'Easy', title: 'Easy Trails', match: ['Easy', 'Beginner'] },
  { id: 'moderate', label: 'Moderate', title: 'Moderate Trails', match: ['Moderate', 'Intermediate'] },
  { id: 'hard', label: 'Hard', title: 'Hard Trails', match: ['Hard', 'Advanced'] },
  { id: 'extreme', label: 'Extreme', title: 'Extreme Trails', match: ['Extreme'] },
];
