import cached from '../data/videos-cache.json';
import { WRENCH_PLAYLIST_ID } from '../data/site';
export const CHANNEL_URL = 'https://www.youtube.com/@GoWheelWithJon';
// UULF + channel id (minus "UC") is YouTube's built-in "long videos only" list, so Shorts are left out.
const LONG_VIDEOS_FEED = 'https://www.youtube.com/feeds/videos.xml?playlist_id=UULF2f-7Ckh7piiooUUv_SN72Q';
// The long-videos list can lag, so the channel's own feed (newest first, Shorts included) is read too.
const CHANNEL_FEED = 'https://www.youtube.com/feeds/videos.xml?channel_id=UC2f-7Ckh7piiooUUv_SN72Q';
const TIMEOUT_MS = 8000;
export type Video = { id: string; title: string; date: Date };

// Fetch with a time limit. Returns null on any network problem or non-200 answer.
async function get(url: string, opts: RequestInit = {}): Promise<Response | null> {
  const ctl = new AbortController();
  const t = setTimeout(() => ctl.abort(), TIMEOUT_MS);
  try { return await fetch(url, { ...opts, signal: ctl.signal }); }
  catch { return null; }
  finally { clearTimeout(t); }
}
// true = Short, false = normal video, null = could not tell
async function isShort(id: string): Promise<boolean | null> {
  const r = await get(`https://www.youtube.com/shorts/${id}`, { redirect: 'manual' });
  if (!r) return null;
  if (r.status === 200) return true;                 // Shorts load directly
  if (r.status >= 300 && r.status < 400) return false; // normal videos redirect to /watch
  return null;
}
async function readFeed(url: string): Promise<Video[]> {
  const r = await get(url);
  if (!r || !r.ok) return [];
  const xml = await r.text();
  if (!xml.includes('<feed')) return [];
  return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].flatMap(([, e]) => {
    const id = /<yt:videoId>(.*?)<\/yt:videoId>/.exec(e)?.[1];
    const title = /<title>(.*?)<\/title>/.exec(e)?.[1];
    const pub = /<published>(.*?)<\/published>/.exec(e)?.[1];
    if (!id || !title || !pub || isNaN(+new Date(pub))) return [];
    return [{ id, title: title.replace(/&amp;/g, '&').replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"'), date: new Date(pub) }];
  });
}
export const getVideos = async (): Promise<Video[]> => {
  const [longList, channelList] = await Promise.all([readFeed(LONG_VIDEOS_FEED), readFeed(CHANNEL_FEED)]);
  const longIds = new Set(longList.map(v => v.id));
  // Channel videos not already on the long list must be proven not to be Shorts. Unknown means leave it out.
  const extra = channelList.filter(v => !longIds.has(v.id));
  const flags = await Promise.all(extra.map(v => isShort(v.id)));
  const verified = extra.filter((_, i) => flags[i] === false);
  const seen = new Set<string>();
  const live = [...longList, ...verified].filter(v => !seen.has(v.id) && seen.add(v.id)).sort((a, b) => +b.date - +a.date);
  if (live.length > 0) return live;
  // Both feeds failed: use the last good list saved in the repo (refreshed daily).
  return (cached as { id: string; title: string; date: string }[]).map(v => ({ ...v, date: new Date(v.date) }));
};
export const getWrenchVideos = async (): Promise<Video[]> =>
  WRENCH_PLAYLIST_ID ? readFeed(`https://www.youtube.com/feeds/videos.xml?playlist_id=${WRENCH_PLAYLIST_ID}`) : [];
