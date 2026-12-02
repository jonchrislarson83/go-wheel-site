export const CHANNEL_URL = 'https://www.youtube.com/@GoWheelWithJon';
const FEED = 'https://www.youtube.com/feeds/videos.xml?channel_id=UC2f-7Ckh7piiooUUv_SN72Q';
export type Video = { id: string; title: string; date: Date };
export async function getVideos(): Promise<Video[]> {
  try {
    const xml = await (await fetch(FEED)).text();
    return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([, e]) => ({
      id: /<yt:videoId>(.*?)<\/yt:videoId>/.exec(e)![1],
      title: /<title>(.*?)<\/title>/.exec(e)![1].replace(/&amp;/g,'&').replace(/&#39;|&apos;/g,"'").replace(/&quot;/g,'"'),
      date: new Date(/<published>(.*?)<\/published>/.exec(e)![1]),
    }));
  } catch { return []; }
}
