// One entry per trail. Fill in the "null" fields as you write each review.
// difficulty: 'Beginner' | 'Intermediate' | 'Advanced'   status: 'Open' | 'Seasonal' | 'Check conditions'
export type Trail = {
  slug: string; name: string; where: string;
  videos: { id: string; label: string }[];
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced' | null;
  status: 'Open' | 'Seasonal' | 'Check conditions';
  bestSeason: string | null; length: string | null; vehicleFit: string | null;
  obstacles: string | null; camping: string | null;
  manager: { name: string; url: string } | null;   // land manager if you know it
  updated: string | null;                          // 'YYYY-MM-DD'
  note?: string;
  // Offroad University (optional, fill in as you go)
  level?: number;        // 0 (easiest) to 10 (hardest)
  unlockXp?: number;     // XP a driver needs before this class opens (skipping classes is fine if XP is earned elsewhere)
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
    note: 'Trail conditions and closures: see the Rubicon Trail Foundation on the Resources page.' },
  { slug: 'slickrock-trail', name: 'Slickrock Trail', where: 'Starts at Lake Alpine off Highway 4 and runs to Utica, California',
    videos: [v('750QmmC_9lg','Slickrock video 1'),v('hhvPZH02vlc','Slickrock video 2')],
    difficulty: null, status: 'Check conditions', bestSeason: null, length: null, vehicleFit: null, obstacles: null, camping: null, manager: null, updated: null },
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
