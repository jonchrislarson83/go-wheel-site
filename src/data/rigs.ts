export type Rig = { name: string; what: string; blurb: string; key?: string; short?: string; photo?: string; pos?: string; href?: string; ext?: { label: string; url: string } };  // href: the rig's own page once it exists, like '/rig-builds/jlur'
export const jonsRigs: Rig[] = [
  { key: 'big-red-xj', name: 'Big red XJ', what: 'Cherokee XJ', blurb: '40s, cage, and a whole lot of trail miles. Full write-up coming.', ext: { label: 'Read the XJ build thread on NAXJA', url: 'https://naxja.org/threads/yet-another-build-thread-for-an-xj-on-40s-and-one-tons-in-norcal.1121498/' }, short: '40-inch tires, cage and dedicated rock crawling.', pos: '50% 30%', photo: '/images/rigs/big-red-xj.webp' },
  { key: 'green-wagoneer', name: 'Green Wagoneer', what: 'Full-size Wagoneer', blurb: 'A Wagoneer restoration. Full write-up coming.', short: '1983 Jeep Wagoneer, AMC 360 and a classic full-size restoration.' },
  { key: 'jlur', name: 'JLUR', what: '2020 Wrangler Rubicon (JL Unlimited)', blurb: 'A modern Rubicon with a retro look. Full write-up coming.', short: '37-inch tires, heavy-duty axle upgrades and technical rock crawling.', pos: '85% 55%', photo: '/images/rigs/jlur.webp' },
  { key: 'raptor', name: 'Raptor', what: '2024 Ranger Raptor', blurb: 'The newest rig in the stable. Full write-up coming.', ext: { label: 'Read the Raptor build thread on Ranger6G', url: 'https://www.ranger6g.com/forum/threads/2024-raptor-build-thread-jeep-dude-buys-a-raptor-these-things-are-rad.19198/' }, short: 'Desert exploration, camping and off-road adventures.' },
];
// Ask each owner before you put names or photos online.
export const friendsRigs: Rig[] = [
  { key: 'bills-rig', name: "Bill's white XJ", what: 'Cherokee XJ', blurb: '' },
  { key: 'dannys-rig', name: "Danny's blue TJ", what: 'Wrangler TJ', blurb: '' },
  { key: 'justins-rig', name: "Justin's blue TJ", what: 'Wrangler TJ', blurb: '' },
  { name: "Justin's JK", what: 'Wrangler JK', blurb: '' },
];
