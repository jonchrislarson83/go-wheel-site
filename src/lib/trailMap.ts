// Single source of truth for the Trail Map page (src/pages/map.astro).
// Everything is derived from data you already maintain, so the map updates itself on the next build:
//   src/data/trails.ts  name, location, difficulty, videos, structured review
//   src/data/pins.ts    coordinates (a trail without a pin is not on the map)
//   trail-review posts  a long-form write-up (type: trail-review, trail: <slug>) counts as a review
//   src/assets/photos/trails/<slug>.jpg  optional trail photo, used only when the trail has no video
// There are no manual status fields. Availability and marker color come from what exists:
//   video + review = green, video only = red, review only = blue, neither = gray (coming soon).
import { trails, type Trail } from '../data/trails';
import { pins } from '../data/pins';
import { getPosts } from './content';
import { getPhoto } from './photos';

export type Availability = 'both' | 'video' | 'review' | 'soon';
export const AVAIL: Record<Availability, { label: string; color: string; glyph: string }> = {
  both:   { label: 'Video + review', color: '#1f8f4e', glyph: 'V+R' },
  video:  { label: 'Video only',     color: '#d6343b', glyph: 'V' },
  review: { label: 'Review only',    color: '#2f6fdb', glyph: 'R' },
  soon:   { label: 'Coming soon',    color: '#6b7280', glyph: '…' },
};
export type MapTrail = {
  id: string; name: string; lat: number; lng: number;
  state: string | null; location: string; difficulty: string | null;
  thumb: string | null; reviewUrl: string | null; videoId: string | null; videoUrl: string | null;
  avail: Availability;
};
const STATES = ['California', 'Nevada', 'Tennessee', 'Oregon', 'Arizona', 'Utah', 'Colorado', 'Washington', 'Idaho', 'Montana', 'Wyoming', 'New Mexico'];

function difficultyOf(t: Trail): string | null {
  if (t.difficulty) return t.difficulty;
  const d = t.review?.details.find(x => x.label.toLowerCase() === 'difficulty')?.value;   // e.g. '6.5/10', as shown on the review
  return d ? d : null;
}

export async function getMapTrails(): Promise<{ mapped: MapTrail[]; unpinned: Trail[] }> {
  const posts = await getPosts();
  const written = new Set(posts.filter(p => p.data.type === 'trail-review' && p.data.trail).map(p => p.data.trail as string));
  const mapped: MapTrail[] = [];
  const seen = new Set<string>();
  for (const t of trails) {
    const ll = pins[t.slug];
    if (!ll || seen.has(t.slug)) continue;
    seen.add(t.slug);
    const hasVideo = t.videos.length > 0;
    const hasReview = !!t.review || written.has(t.slug);
    const avail: Availability = hasVideo && hasReview ? 'both' : hasVideo ? 'video' : hasReview ? 'review' : 'soon';
    const vid = t.videos[0]?.id ?? null;
    let thumb: string | null = vid ? `https://i.ytimg.com/vi/${vid}/mqdefault.jpg` : null;
    if (!thumb) thumb = (await getPhoto('trails', t.slug, 480))?.src ?? null;
    mapped.push({
      id: t.slug, name: t.name, lat: ll[0], lng: ll[1],
      state: STATES.find(s => t.where.includes(s)) ?? null,
      location: t.where, difficulty: difficultyOf(t), thumb,
      // Every trail has a page at /trails/<slug>; "review" is only claimed when a review actually exists.
      reviewUrl: hasReview ? `/trails/${t.slug}/` : null,
      videoId: vid, videoUrl: vid ? `https://www.youtube.com/watch?v=${vid}` : null,
      avail,
    });
  }
  mapped.sort((a, b) => a.name.localeCompare(b.name));
  return { mapped, unpinned: trails.filter(t => !pins[t.slug]) };
}
