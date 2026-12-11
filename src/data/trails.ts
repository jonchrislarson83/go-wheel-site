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
  review: string[];      // the short personal review, one string per paragraph. Links: [text](https://example.com) or [text](/trails/other-trail)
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
    videos: [v('ZAO6I8P318U','Sourgrass 4x4 Trail video 1'),v('38f7AcI-uuU','Sourgrass 4x4 Trail video 2')],   // first = primary video and card thumbnail
    difficulty: null, status: 'Check conditions', bestSeason: null, length: null, vehicleFit: null, obstacles: null, camping: null, manager: null, updated: null,
    review: {
      title: 'Sourgrass 4x4 Trail',
      location: 'Near Dorrington, Calaveras County, California \u2014 Stanislaus National Forest, Highway 4',
      details: [
        { label: 'Difficulty', value: '4/10', note: 'Water crossing: 5.5/10' },
        { label: 'Distance', value: 'Approximately 2 miles each way (4 miles round trip)' },
        { label: 'Trip duration', value: '30\u201360 minutes each direction, depending on traffic and driver experience' },
        { label: 'Trail type', value: 'Out-and-back' },
        { label: 'Terrain', value: 'Granite, boulders, forest, creek crossings' },
        { label: 'Best season', value: 'May\u2013November' },
      ],
      setup: [
        { label: 'Minimum tire size', value: '30"' },
        { label: 'Recommended tire size', value: '31"+' },
        { label: 'Lockers', value: 'Not necessary' },
        { label: 'Rock sliders', value: 'Recommended' },
        { label: 'Skid plates', value: 'Recommended' },
        { label: 'Winch', value: 'Recommended' },
      ],
      amenities: [
        { label: 'Camping', value: 'Dispersed camping along the river and nearby campgrounds' },
        { label: 'Restrooms', value: 'Yes, near the trailhead' },
        { label: 'Cell service', value: 'Don\u2019t plan on it \u2014 always bring communications equipment' },
        { label: 'Trailer parking', value: 'Limited' },
        { label: 'Bypasses', value: 'Available for some harder obstacles' },
      ],
      review: [
        'Sourgrass is a short, fun trail that follows the North Fork of the Stanislaus River. It\u2019s a great introduction to rock crawling without committing to a long or particularly difficult trail.',
        'It\u2019s one of my favorite shakedown runs after making updates to my rig. It\u2019s not too hard, but there\u2019s just enough technical wheeling to test out new modifications. It\u2019s also a great trail for newer wheelers to learn and get some seat time.',
        'The water crossing can be challenging, especially when water levels are higher. Always assess the conditions before attempting it.',
        'There are a few decent obstacles to play on, beautiful scenery and some great camping opportunities along the river. Whether you\u2019re testing out your rig, learning to wheel or just looking for a relaxing weekend of camping and wheeling, Sourgrass is a great option.',
      ],
    } },
  { slug: 'pierce-ohv', name: 'Pierce OHV', where: 'West of the Indian Springs / Fordyce trailhead, off I-80, California',
    videos: [v('H7E22YJmPIo','Pierce OHV video')],
    difficulty: null, status: 'Check conditions', bestSeason: null, length: null, vehicleFit: null, obstacles: null, camping: null, manager: null, updated: null },
  { slug: 'eagle-lakes', name: 'Eagle Lakes', where: 'North of the Indian Springs / Fordyce trailhead, off I-80, California',
    videos: [v('kAEWYYzGRAU','Eagle Lakes 4x4 Trail video')],
    difficulty: null, status: 'Check conditions', bestSeason: null, length: null, vehicleFit: null, obstacles: null, camping: null, manager: null, updated: null,
    review: {
      title: 'Eagle Lakes 4x4 Trail',
      location: 'Near Cisco Grove, California \u2014 Tahoe National Forest, Interstate 80',
      details: [
        { label: 'Difficulty', value: '4/10', note: 'Higher depending on water levels' },
        { label: 'Distance', value: 'Approximately 3 miles each way (6 miles round trip)' },
        { label: 'Trip duration', value: 'Half-day' },
        { label: 'Trail type', value: 'Out-and-back' },
        { label: 'Terrain', value: 'Granite slabs, boulders, forest, water crossings' },
        { label: 'Best season', value: 'June\u2013October' },
      ],
      setup: [
        { label: 'Minimum tire size', value: '31"' },
        { label: 'Recommended tire size', value: '33"+' },
        { label: 'Lockers', value: 'Recommended' },
        { label: 'Rock sliders', value: 'Recommended' },
        { label: 'Skid plates', value: 'Recommended' },
        { label: 'Winch', value: 'Recommended' },
      ],
      amenities: [
        { label: 'Camping', value: 'Dispersed camping and nearby campgrounds' },
        { label: 'Restrooms', value: 'At nearby campgrounds' },
        { label: 'Cell service', value: 'Generally good around Fordyce and Pierce, but uncertain at Eagle Lakes. Always bring communications equipment.' },
        { label: 'Trailer parking', value: 'Yes, at the staging area' },
        { label: 'Bypasses', value: 'Available for some obstacles' },
      ],
      review: [
        'Eagle Lakes is a fun day run with a good mix of granite rock crawling, water crossings and beautiful Sierra Nevada scenery. It shares the initial portion of the [Fordyce Jeep Trail](/trails/fordyce) before splitting off toward Eagle Lakes.',
        'It\u2019s close to home for me, making it a great spot for a quick overnight trip. It\u2019s not my favorite camping destination, but it\u2019s good for a quick getaway, some easy wheeling and getting to experience the easier portion of Fordyce without committing to the entire trail.',
        'I returned to Eagle Lakes in 2026 for the first time in three years with Vas, Justin and the crew.',
        'The water can get deep depending on the time of year and snowmelt. Even if you\u2019ve run this trail before, conditions can be considerably different from one trip to the next. Always assess water levels before crossing.',
        'Overall, it\u2019s a great trail for getting some seat time, testing your rig or just getting away for a night of camping and wheeling.',
      ],
    } },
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
