// One entry per trail. Fill in the "null" fields as you write each review.
// difficulty: 'Easy' | 'Moderate' | 'Hard' | 'Extreme' (older 'Beginner' | 'Intermediate' | 'Advanced' still work)   status: 'Open' | 'Seasonal' | 'Check conditions'
// Optional structured review. A trail with this field gets the compact three-column review layout
// (src/components/TrailReview.astro): trail details, vehicle setup and amenities, then the short personal review.
// Leave it out and the trail page keeps its original layout. To add a review, copy the rubicon-trail entry below.
export type TrailFact = { label: string; value: string; note?: string };
export type TrailReview = {
  title?: string;        // page heading when it differs from the trail name (the name still drives URLs, lists and the map)
  location: string;      // for example 'El Dorado County, California'
  scope?: string;        // optional line that separates a section or loop from the whole trail
  details: TrailFact[];  // column 1: Trail details
  setup: TrailFact[];    // column 2: Vehicle setup
  amenities: TrailFact[];// column 3: Amenities
  review: string[];      // the short personal review, one string per paragraph. Links: write [text](https://example.com)
};
export type Trail = {
  slug: string; name: string; where: string;
  videos: { id: string; label: string }[];
  difficulty: 'Easy' | 'Moderate' | 'Hard' | 'Extreme' | 'Beginner' | 'Intermediate' | 'Advanced' | null;
  status: 'Open' | 'Seasonal' | 'Check conditions';
  bestSeason: string | null; length: string | null; vehicleFit: string | null;
  obstacles: string | null; camping: string | null;
  manager: { name: string; url: string } | null;   // land manager if you know it
  updated: string | null;                          // 'YYYY-MM-DD'
  note?: string;
  review?: TrailReview;
  // Optional trail notes (fill in as you go)
  level?: number;        // 0 (easiest) to 10 (hardest)
  unlockXp?: number;
  points?: number;       // seat-time points this trail is worth (for example 0.5, 2, 5, 10)
  seatHours?: number;    // seat hours (time driving) to log before moving on
  wrenchHours?: number;  // wrench hours (time in the garage) to log before moving on
  seatTime?: string;     // what driving it teaches you
  wrenchTime?: string;   // what to expect to fix or prep
  extra?: string;        // anything else: gear to bring, who should go, etc.
};
const v = (id: string, label: string) => ({ id, label });
export const trails: Trail[] = [
  { slug: 'rubicon-trail', name: 'Rubicon Trail', where: 'Northern Sierra, California',
    videos: [v('VahF1XzFw2U','Rubicon video 1'),v('b2l9z8vO3EM','Rubicon video 2'),v('UdDMloxntTw','Rubicon video 3'),v('6JHMns5NJyo','Rubicon video 4'),v('nWjsIa5uKNM','Rubicon video 5'),v('ufnq6wh6VGA','Rubicon video 6')],
    difficulty: null, status: 'Check conditions', bestSeason: null, length: null, vehicleFit: null, obstacles: null, camping: null, manager: null, updated: null,
    note: 'Trail conditions and closures: see the Rubicon Trail Foundation on the Resources page.',
    review: {
      title: 'Rubicon Trail \u2013 Wentworth Springs Loop',
      location: 'El Dorado County, California',
      scope: 'This review covers the Wentworth Springs Loop, which turns off at the Intertie, not the entire Rubicon Trail.',
      details: [
        { label: 'Difficulty', value: '6.5/10', note: 'Full Rubicon Trail: 9/10' },
        { label: 'Distance', value: 'Approximately 6 miles' },
        { label: 'Trip duration', value: 'Half-day to full day' },
        { label: 'Trail type', value: 'Loop' },
        { label: 'Terrain', value: 'Granite, rocks, boulders, forest' },
        { label: 'Best season', value: 'June\u2013October' },
      ],
      setup: [
        { label: 'Minimum tire size', value: '31"' },
        { label: 'Recommended tire size', value: '33\u201335"' },
        { label: 'Lockers', value: 'Recommended' },
        { label: 'Rock sliders', value: 'Strongly recommended' },
        { label: 'Skid plates', value: 'Strongly recommended' },
        { label: 'Winch', value: 'Recommended' },
      ],
      amenities: [
        { label: 'Camping', value: 'Airport Flat, Wentworth Springs and surrounding dispersed camping areas' },
        { label: 'Restrooms', value: 'Yes, at designated locations' },
        { label: 'Cell service', value: 'Limited to none \u2014 always bring communications equipment' },
        { label: 'Trailer parking', value: 'Yes' },
        { label: 'Bypasses', value: 'Limited' },
      ],
      review: [
        'The Wentworth Springs Loop might be one of my favorite trails around. It\u2019s a relatively easy, relaxing day run with beautiful scenery, fun rock crawling and some great optional wheeling, like Lost Sluice. It\u2019s a much lower commitment than running the entire Rubicon Trail and makes for a great shakedown run.',
        'I hadn\u2019t run Wentworth in over 10 years. After suffering a bad head injury and dealing with chronic post-concussion syndrome and 24-hour migraines, I wanted to get my feet wet again after taking some time away from wheeling. A couple of years ago, I decided to give Wentworth another shot, and I\u2019m glad I did.',
        'I love camping at Airport Flat, running the loop during the day, getting back to camp that afternoon and maybe exploring some of the surrounding areas. Wentworth is chill, and I like chill.',
        'A shout-out to the Mad Hatters 4x4 Club, who maintain the section from Wentworth Springs to the Intertie. They\u2019re a great club that helps take care of the trail.',
      ],
    } },
  { slug: 'slickrock-trail', name: 'Slickrock Trail', where: 'Starts at Lake Alpine off Highway 4 and runs to Utica, California',
    videos: [v('750QmmC_9lg','Slickrock Jeep Trail, California 2026'),v('hhvPZH02vlc','Slickrock video 2')],
    difficulty: null, status: 'Check conditions', bestSeason: null, length: null, vehicleFit: null, obstacles: null, camping: null, manager: null, updated: null,
    review: {
      title: 'Slickrock Jeep Trail',
      location: 'Alpine and Calaveras Counties, California \u2014 Stanislaus National Forest, Highway 4',
      details: [
        { label: 'Difficulty', value: '7/10' },
        { label: 'Distance', value: '6.3 miles' },
        { label: 'Trip duration', value: 'Half-day to full day' },
        { label: 'Trail type', value: 'Point-to-point, runnable in either direction' },
        { label: 'Terrain', value: 'Granite slabs, boulders, forest, water crossings' },
        { label: 'Best season', value: 'June\u2013October' },
      ],
      setup: [
        { label: 'Minimum tire size', value: '33"' },
        { label: 'Recommended tire size', value: '35\u201337"' },
        { label: 'Lockers', value: 'Strongly recommended' },
        { label: 'Rock sliders', value: 'Strongly recommended' },
        { label: 'Skid plates', value: 'Strongly recommended' },
        { label: 'Winch', value: 'Recommended' },
      ],
      amenities: [
        { label: 'Camping', value: 'Lake Alpine, Utica Reservoir and surrounding dispersed camping areas' },
        { label: 'Restrooms', value: 'Yes, at designated campgrounds' },
        { label: 'Cell service', value: 'Don\u2019t plan on it \u2014 always bring communications equipment' },
        { label: 'Trailer parking', value: 'Limited' },
        { label: 'Bypasses', value: 'Limited, some optional harder lines' },
      ],
      review: [
        'I\u2019ve been going to Slickrock since I was a kid in the early 1990s, riding in the back of Bill\u2019s Cherokee XJ. Back then, you could run sections of it in a stock XJ. The trail has changed quite a bit over the years, especially with the newer obstacles added during the reroute on the north side.',
        'The Gauntlet is pretty gnarly. The first three obstacles coming in from the north side are much more difficult than the old dirt road in, and there are some off-camber spots where a good spotter can help you avoid body damage. The Stair Steps at the south end are also way more dug out than they were even five years ago.',
        'I used to say this trail was friendly to rigs on 31s with open differentials front and rear, but not anymore. I\u2019d shoot for at least 33s and one locker. It\u2019s not that you can\u2019t do it otherwise, but once you\u2019re out there, you\u2019ll probably wish you had at least that.',
        'Slickrock is a great day run with a mix of technical rock crawling, beautiful scenery, water crossings and great camping. It\u2019s also a great trail to build up your seat time before tackling the full Rubicon.',
        'A shout-out to the [Joaquin Jeepers](https://www.joaquinjeepers.com/), who have adopted Slickrock and help maintain the trail.',
      ],
    } },
  { slug: 'windrock', name: 'Windrock Park', where: 'Oliver Springs, Tennessee',
    videos: [v('ECNfy6MSLmY','Trail 22'),v('Z3tztNDP6IM','Trail 2')],
    difficulty: null, status: 'Check conditions', bestSeason: null, length: null, vehicleFit: null, obstacles: null, camping: null,
    manager: { name: 'Windrock Park (its own website, not a national forest)', url: 'https://www.windrockpark.com/' }, updated: null,
    note: 'Windrock is a private park with its own rules, hours and fees. Check the park website before you go.' },
  { slug: 'sour-grass', name: 'Sour Grass', where: 'Off Boards Crossing Road, at the Stanislaus River, California',
    videos: [v('ZAO6I8P318U','Sour Grass video')],
    difficulty: null, status: 'Check conditions', bestSeason: null, length: null, vehicleFit: null, obstacles: null, camping: null, manager: null, updated: null },
  { slug: 'pierce-ohv', name: 'Pierce OHV', where: 'West of the Indian Springs / Fordyce trailhead, off I-80, California',
    videos: [v('H7E22YJmPIo','Pierce OHV video')],
    difficulty: null, status: 'Check conditions', bestSeason: null, length: null, vehicleFit: null, obstacles: null, camping: null, manager: null, updated: null },
  { slug: 'eagle-lakes', name: 'Eagle Lakes', where: 'North of the Indian Springs / Fordyce trailhead, off I-80, California',
    videos: [v('kAEWYYzGRAU','Eagle Lakes video')],
    difficulty: null, status: 'Check conditions', bestSeason: null, length: null, vehicleFit: null, obstacles: null, camping: null, manager: null, updated: null },
  { slug: 'carson-river-hot-springs', name: 'Carson River Hot Springs', where: 'Carson River area',
    videos: [v('xHjWAr610Bo','Carson River hot springs trip')],
    difficulty: null, status: 'Check conditions', bestSeason: null, length: null, vehicleFit: null, obstacles: null, camping: null, manager: null, updated: null },
  { slug: 'knucklebuster', name: 'Knucklebuster', where: 'Gardnerville, Nevada',
    videos: [v('JcNW48Kroyw','Knucklebuster video')],
    difficulty: null, status: 'Check conditions', bestSeason: null, length: null, vehicleFit: null, obstacles: null, camping: null, manager: null, updated: null,
    note: 'Nevada trails may be BLM or Forest Service land. Confirm before you go.' },
  { slug: 'pardoe-trail', name: 'Pardoe Trail (Hungalelti Ridge)', where: 'Off Highway 88, out of the Bear River Reservoir area, California',
    videos: [v('-REzrrjDFRU','Pardoe Trail video')],
    difficulty: null, status: 'Check conditions', bestSeason: null, length: null, vehicleFit: null, obstacles: null, camping: null, manager: null, updated: null },
  { slug: 'el-dorado', name: 'El Dorado', where: 'Near Dayton, Nevada',
    videos: [v('K2AjPVE_r6s','El Dorado video')],
    difficulty: null, status: 'Check conditions', bestSeason: null, length: null, vehicleFit: null, obstacles: null, camping: null, manager: null, updated: null },
  // Video coming soon
  ...[
    ['fordyce','Fordyce','Indian Springs / Fordyce trailhead, off I-80, near Signal Peak, California'],
    ['deer-valley','Deer Valley','Starts out of Hermit Valley, off Highway 4, California'],
    ['niagara-rim','Niagara Rim','Off Highway 108, near Eagle Meadow, California'],
    ['barrett-lake','Barrett Lake','Off Wrights Lake Road, off Highway 50, near the Rubicon, California'],
  ].map(([slug,name,where]) => ({ slug, name, where, videos: [], difficulty: null, status: 'Check conditions' as const,
    bestSeason: null, length: null, vehicleFit: null, obstacles: null, camping: null, manager: null, updated: null })),
];
