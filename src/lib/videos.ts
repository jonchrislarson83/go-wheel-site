import { WRENCH_PLAYLIST_ID } from '../data/site';
export const CHANNEL_URL = 'https://www.youtube.com/@GoWheelWithJon';
// UULF + channel id (minus "UC") is YouTube's built-in "long videos only" list, so Shorts are left out.
const LONG_VIDEOS_FEED = 'https://www.youtube.com/feeds/videos.xml?playlist_id=UULF2f-7Ckh7piiooUUv_SN72Q';
export type Video = { id: string; title: string; date: Date };

async function isShort(id: string) {
  try {
    const r = await fetch(`https://www.youtube.com/shorts/${id}`, { redirect: 'manual' });
    return r.status === 200; // Shorts load directly; normal videos redirect to /watch
  } catch { return false; }
}
async function readFeed(url: string, hideShorts: boolean): Promise<Video[]> {
  try {
    const xml = await (await fetch(url)).text();
    const all = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([, e]) => ({
      id: /<yt:videoId>(.*?)<\/yt:videoId>/.exec(e)![1],
      title: /<title>(.*?)<\/title>/.exec(e)![1].replace(/&amp;/g,'&').replace(/&#39;|&apos;/g,"'").replace(/&quot;/g,'"'),
      date: new Date(/<published>(.*?)<\/published>/.exec(e)![1]),
    }));
    if (!hideShorts) return all;
    const flags = await Promise.all(all.map(v => isShort(v.id)));
    return all.filter((_, i) => !flags[i]);
  } catch { return []; }
}
export const getVideos = () => readFeed(LONG_VIDEOS_FEED, false);
export const getWrenchVideos = async () =>
  WRENCH_PLAYLIST_ID ? readFeed(`https://www.youtube.com/feeds/videos.xml?playlist_id=${WRENCH_PLAYLIST_ID}`, true) : [];
