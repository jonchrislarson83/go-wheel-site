export const sections = {
  'rig-builds': { title: 'Rig builds', blurb: 'The XJs, the JLUR, the Ranger Raptor and the Wagoneer: what is on them and why.' },
  'build-a-rig': { title: 'Build a rig', blurb: 'Where to start, what to buy first, and what to skip.' },
  'wrenching': { title: 'Wrenching', blurb: 'Diagnosing and fixing the things that break on the trail and in the driveway.' },
  'camping-gear': { title: 'Camping gear', blurb: 'Gear that works without the fancy price tag, logged trip by trip.' },
  'trails': { title: 'Trail guides', blurb: 'Trails with the video, the conditions links, and what to bring.' },
  'news': { title: 'Offroad news', blurb: 'The weekly roundup of what is happening in the offroad world.' },
  'blog': { title: 'Blog', blurb: 'Trip reports and notes from the garage.' },
} as const;
export type Section = keyof typeof sections;
