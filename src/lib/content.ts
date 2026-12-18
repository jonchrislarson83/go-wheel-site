import { getCollection, type CollectionEntry } from 'astro:content';
import { SITE_URL, SITE_NAME, social, absUrl } from '../data/site';
import { categories101 } from '../data/offroad101';
import { categoryLabel, vehicleLabel, contentTypes, typeForFolder, urlFor, staticPaths, categories, vehicleList, type ContentType } from '../data/taxonomy';
import { trails } from '../data/trails';
import { jonsRigs, friendsRigs } from '../data/rigs';
import { calculators } from '../data/calculators';
import { events as legacyEvents } from '../data/events';
import { fromMeta, type Pic } from './photos';

// ---------------------------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------------------------
export type Crumb = { name: string; href?: string };
export type Video = { id: string; title?: string };
export type PostData = {
  title: string; description: string; summary: string; date: Date; updated?: Date; author: string;
  type: ContentType; section: string; draft: boolean; featured: boolean;
  category?: string; subcategory?: string; tags: string[]; vehicles: string[]; difficulty?: string; readingTime: number;
  cover?: any; coverAlt?: string; coverPos?: string; coverCaption?: string;
  gallery: { image: any; alt: string; caption?: string }[]; videos: Video[];
  specs: { label: string; value: string }[]; specsTitle?: string;
  comparison?: { columns: string[]; rows: { label: string; values: string[] }[] };
  products: { name: string; url: string; note?: string; price?: string }[];
  seoTitle?: string; sponsoredBy?: string; productProvided?: boolean; productDiscounted?: boolean; visited?: Date;
  affiliate: boolean; sources: { title: string; url?: string }[];
  calculators: string[]; related: string[]; toc: boolean;
  rig?: string; trail?: string; season?: string; kind?: string;
  eventDate?: Date; eventEnd?: Date; location?: string; eventTime?: string; eventUrl?: string;
};
export type Post = { id: string; slug: string; url: string; body: string; entry: CollectionEntry<'articles'>; data: PostData };

// One entry per section. "ld" is the schema.org type used for the structured data.
export const sectionInfo: Record<string, { label: string; href: string; ld: string }> = {
  technical: { label: 'Technical articles', href: '/technical', ld: 'TechArticle' },
  wrenching: { label: 'Tech articles', href: '/technical', ld: 'TechArticle' },
  'rig-builds': { label: 'Rig builds', href: '/rig-builds', ld: 'Article' },
  'camping-gear': { label: 'Camping gear', href: '/camping-gear', ld: 'Article' },
  comparisons: { label: 'Product comparisons', href: '/comparisons', ld: 'Article' },
  'off-road-101': { label: 'Off-Road 101', href: '/off-road-101', ld: 'Article' },
  'trail-reviews': { label: 'Trail reviews', href: '/trails', ld: 'Article' },
  news: { label: 'Weekly offroad news', href: '/news', ld: 'Article' },
  events: { label: 'California & Nevada Off-Road Events', href: '/events', ld: 'Event' },
};

// ---------------------------------------------------------------------------------------------
// Small helpers
// ---------------------------------------------------------------------------------------------
export const fmtDate = (d: Date) => d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
export const slugify = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const eventSlug = (e: { date: string; title: string }) => `${e.date}-${slugify(e.title)}`.slice(0, 90).replace(/-$/, '');
export const abs = absUrl;   // page addresses get the trailing slash; files and full addresses are left alone
export const tagLabel = (t: string) => t.replace(/-/g, ' ');
const SLUG_OK = /^[a-z0-9]+(-[a-z0-9]+)*$/;

/** Accepts an 11-character YouTube ID or a normal YouTube link. Returns the ID, or null when it is not valid. */
export function parseYouTube(v: string): string | null {
  const s = v.trim();
  if (/^[\w-]{11}$/.test(s)) return s;
  const m = s.match(/^https?:\/\/(?:www\.|m\.)?(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})(?:[?&#/].*)?$/);
  return m ? m[1] : null;
}

/** Drafts are shown only while you work on the site (npm run dev) or on a Cloudflare preview that has PUBLIC_SHOW_DRAFTS=true. */
export const showDrafts: boolean = (() => {
  const env: any = (import.meta as any).env ?? {};
  const proc: any = typeof process !== 'undefined' ? process.env : {};
  return env.DEV === true || env.PUBLIC_SHOW_DRAFTS === 'true' || proc.PUBLIC_SHOW_DRAFTS === 'true';
})();

// Every image file inside src/content, used to check that a picture an article mentions really exists.
const contentImages: Record<string, unknown> = import.meta.glob('/src/content/**/*.{jpg,jpeg,png,webp,svg,JPG,JPEG,PNG,WEBP,SVG}');

// ---------------------------------------------------------------------------------------------
// Loading, normalising and checking every article
// ---------------------------------------------------------------------------------------------
type Issue = { id: string; level: 'error' | 'warn'; msg: string };
const trailSlugs = new Set(trails.map(t => t.slug));
const rigKeys = new Set([...jonsRigs, ...friendsRigs].map(r => r.key).filter(Boolean));
const calcIds = new Set(calculators.map(c => c.id));
const dirOf = (p: string) => p.replace(/\/[^/]*$/, '');
function resolveRel(dir: string, rel: string) {
  const out = dir.replace(/^\/+/, '').split('/');
  for (const part of rel.split('/')) { if (part === '.' || part === '') continue; if (part === '..') out.pop(); else out.push(part); }
  return '/' + out.join('/');
}
const stripQuery = (u: string) => u.split('#')[0].split('?')[0];

function build(entry: CollectionEntry<'articles'>, issues: Issue[]): Post | null {
  const id = entry.id;
  const raw: any = entry.data;
  const err = (msg: string) => issues.push({ id, level: 'error', msg });
  const warn = (msg: string) => issues.push({ id, level: 'warn', msg });
  const draft: boolean = raw.draft ?? true;
  // Quality problems only stop the build once the article is published. In a draft they are warnings.
  const soft = (msg: string) => (draft ? warn(msg + ' (draft: fix before publishing)') : err(msg));

  const segs = id.split('/');
  if (segs.length < 2) { err(`Needs its own folder, such as technical/steering/my-article/index.md (found "${entry.filePath ?? id}")`); return null; }
  const type0 = typeForFolder(segs[0]);
  if (!type0) { err(`The top folder "${segs[0]}" is not a content folder. Use one of: ${Object.values(contentTypes).map(t => t.folder).join(', ')}`); return null; }
  let type: ContentType = type0;
  if (raw.type && raw.type !== type0) err(`front matter says type "${raw.type}" but it sits in the "${segs[0]}" folder, which is for "${type0}". Move the folder or fix the type`);
  const slug = segs[segs.length - 1];
  const mid = segs.slice(1, -1);
  for (const s of segs) if (!SLUG_OK.test(s)) err(`Folder or file name "${s}" must use only lowercase letters, numbers and single hyphens (no spaces, capitals or underscores)`);

  let category: string | undefined = raw.category ?? undefined;
  let o101: string | undefined;
  const catIds = categories.map(c => c.id as string);
  if (type === 'technical-article') {
    if (mid.length !== 1) err(`Technical articles go in technical/<category>/<article-name>/index.md (found ${segs.join('/')})`);
    else if (!catIds.includes(mid[0])) err(`Category folder "${mid[0]}" is not a known category. Known: ${catIds.join(', ')}`);
    else { if (category && category !== mid[0]) err(`category "${category}" does not match its folder "${mid[0]}"`); category = mid[0]; }
  } else if (type === 'installation-guide') {
    if (mid.length > 1) err(`Guides go in guides/<article-name>/ or guides/<category>/<article-name>/ (found ${segs.join('/')})`);
    else if (mid.length === 1) { if (!catIds.includes(mid[0])) err(`Category folder "${mid[0]}" is not a known category. Known: ${catIds.join(', ')}`); else category = mid[0]; }
  } else if (type === 'off-road-101') {
    const ids101 = categories101.map(c => c.id as string);
    if (mid.length !== 1) err(`Off-Road 101 articles go in off-road-101/<category>/<article-name>/index.md (found ${segs.join('/')})`);
    else if (!ids101.includes(mid[0])) err(`Folder "${mid[0]}" is not an Off-Road 101 category. Known: ${ids101.join(', ')}`);
    else o101 = mid[0];
  } else if (mid.length > 0) err(`Put this in ${segs[0]}/<article-name>/index.md (found ${segs.join('/')})`);

  // dates
  const date: Date = raw.date;
  const updated: Date | undefined = raw.updated ?? undefined;
  const yr = date.getUTCFullYear();
  if (yr < 2000 || yr > 2100) err(`date ${date.toISOString().slice(0, 10)} does not look right. Use YYYY-MM-DD`);
  if (updated && +updated < +date) err(`updated (${updated.toISOString().slice(0, 10)}) is earlier than date (${date.toISOString().slice(0, 10)})`);
  if (!draft && +date > Date.now() + 36e5 * 36) warn(`date ${date.toISOString().slice(0, 10)} is in the future. It is published anyway; the site does not schedule posts`);

  // cover and gallery
  if (raw.cover && !raw.coverAlt) soft('cover needs coverAlt (a short description of the picture for screen readers and Google)');
  if (raw.coverAlt && !raw.cover) warn('coverAlt is set but cover is not');
  for (const g of raw.gallery ?? []) if (!g.alt?.trim()) soft('every gallery photo needs alt text');
  if (/!\[\s*\]\(/.test(entry.body ?? "")) warn('a picture in the article text has empty alt text. Write a short description inside the square brackets, ![like this](./photo.webp). Only a purely decorative picture should have none');

  // videos
  const videos: Video[] = [];
  for (const v of raw.videos ?? []) {
    const src = typeof v === 'string' ? v : v.id;
    const yid = parseYouTube(src);
    if (!yid) soft(`videos: "${src}" is not a YouTube ID (11 letters, numbers, - and _) or a youtube.com / youtu.be link`);
    else videos.push({ id: yid, title: typeof v === 'string' ? undefined : v.title ?? undefined });
  }

  // type specific
  if (type === 'trail-review') {
    if (!raw.trail) err('trail-review needs trail: <slug from src/data/trails.ts>');
    else if (!trailSlugs.has(raw.trail)) soft(`trail "${raw.trail}" is not in src/data/trails.ts. Known: ${[...trailSlugs].join(', ')}`);
  }
  if (raw.rig && !rigKeys.has(raw.rig)) soft(`rig "${raw.rig}" is not in src/data/rigs.ts. Known: ${[...rigKeys].join(', ')}`);
  if (type === 'event') {
    if (!raw.eventDate) err('event needs eventDate: YYYY-MM-DD');
    if (raw.eventDate && raw.eventEnd && +raw.eventEnd < +raw.eventDate) err('eventEnd is earlier than eventDate');
  }
  for (const c of raw.calculators ?? []) if (!calcIds.has(c)) soft(`calculator "${c}" does not exist. Known: ${[...calcIds].join(', ')}`);

  // tags
  const tags: string[] = [...new Set<string>((raw.tags ?? []).map((t: string) => slugify(String(t))).filter(Boolean))];
  if (o101) {
    const other = tags.filter(t => categories101.some(c => `101-${c.id}` === t) && t !== `101-${o101}`);
    if (other.length) err(`tag ${other.join(', ')} does not match the folder "${o101}". An Off-Road 101 article belongs to one category`);
    if (!tags.includes(`101-${o101}`)) tags.unshift(`101-${o101}`);
  }
  if ((raw.tags ?? []).length !== tags.length) warn('some tags were empty or repeated and were cleaned up');

  // body checks
  const body: string = entry.body ?? '';
  const words = body.replace(/!\[[^\]]*\]\([^)]*\)/g, ' ').split(/\s+/).filter(Boolean).length;
  if (type !== 'event' && words < 15) soft('the article has almost no text');
  if (/^# [^\n]+/m.test(body.replace(/```[\s\S]*?```/g, ''))) warn('the body has a "# " heading. The title is the H1, so start body headings with "## "');
  const dir = dirOf('/' + (entry.filePath ?? ''));
  for (const m of body.matchAll(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
    if (!m[1].trim()) warn(`image ${m[2]} has no alt text. Write a short description between the [ ]`);
    const u = stripQuery(m[2]);
    if (/^(https?:|data:|\/)/.test(u)) continue;
    const key = resolveRel(dir, u);
    if (!(key in contentImages)) soft(`image "${m[2]}" was not found. Put the file in the same folder and check the spelling and capitals`);
  }
  for (const m of body.matchAll(/^::youtube\[([^\]]*)\]\s*$/gm)) if (!parseYouTube(m[1])) soft(`::youtube[${m[1]}] is not a valid YouTube ID or link`);

  // Leftovers from a template or an AI draft that still need a human
  const leftover = [raw.title, raw.description, body].join('\n').match(/\[(?:CONFIRM|TODO|TBD|FILL|ADD)[^\]\n]*\]|\[(?:Article title|Product name|Rig name|Trail name|Event name|One or two sentences)[^\]\n]*\]/i);
  if (leftover) soft(`still contains placeholder text: ${leftover[0].slice(0, 60)}`);
  // Notes meant for the editor or the AI that must never reach readers
  const notes = [raw.title, raw.description, body].join('\n').match(/\*\*(?:SEO description|Category|Tags|Vehicles|Meta description|Slug|File path|URL):\*\*|^#{1,3}\s*(?:Article \d+ Implementation|Implementation Instructions|Technical References)\b|\bImplementation (?:Instructions|notes)\b|\b(?:ChatGPT|Claude|Anthropic)\b|\b(?:verify|confirm) before (?:publish|publication)\b|\bcandidate (?:technical )?reference/im);
  if (notes) soft(`contains a note that looks meant for the editor, not readers: "${notes[0].slice(0, 60)}". Remove it or move it out of the article`);
  const specsOk = (raw.specs ?? []);
  const cmp = raw.comparison ?? undefined;
  if (cmp) for (const r of cmp.rows) if (r.values.length !== cmp.columns.length) soft(`comparison row "${r.label}" has ${r.values.length} values but there are ${cmp.columns.length} columns`);

  const affiliate = !!(raw.affiliateDisclosure || (raw.products ?? []).length || /\]\([^)]*#aff\)/.test(body));
  const url = urlFor(type, slug, { category: o101 ?? category, trail: raw.trail ?? undefined });
  const data: PostData = {
    title: raw.title, description: raw.description, summary: raw.description, date, updated, author: raw.author ?? 'Jon Larson',
    type, section: contentTypes[type].section, draft, featured: !!raw.featured,
    category, subcategory: raw.subcategory ?? undefined, tags, vehicles: raw.vehicles ?? [], difficulty: raw.difficulty ?? undefined,
    readingTime: raw.readingTime ?? Math.max(1, Math.ceil(words / 220)),
    cover: raw.cover ?? undefined, coverAlt: raw.coverAlt ?? undefined, coverPos: raw.coverPos ?? undefined, coverCaption: raw.coverCaption ?? undefined,
    gallery: (raw.gallery ?? []).map((g: any) => ({ image: g.image, alt: g.alt, caption: g.caption ?? undefined })), videos,
    specs: specsOk, specsTitle: raw.specsTitle ?? undefined, comparison: cmp,
    products: (raw.products ?? []).map((p: any) => ({ name: p.name, url: p.url, note: p.note ?? undefined, price: p.price ?? undefined })),
    seoTitle: raw.seoTitle ?? undefined, sponsoredBy: raw.sponsoredBy ?? undefined, productProvided: !!raw.productProvided, productDiscounted: !!raw.productDiscounted, visited: raw.visited ?? undefined,
    affiliate, sources: (raw.sources ?? []).map((s: any) => ({ title: s.title, url: s.url ?? undefined })),
    calculators: raw.calculators ?? [], related: raw.related ?? [], toc: raw.toc ?? true,
    rig: raw.rig ?? undefined, trail: raw.trail ?? undefined, season: raw.season ?? undefined,
    kind: type === 'gear-review' ? 'review' : undefined,
    eventDate: raw.eventDate ?? undefined, eventEnd: raw.eventEnd ?? undefined, location: raw.location ?? undefined, eventTime: raw.eventTime ?? undefined, eventUrl: raw.eventUrl ?? undefined,
  };
  return { id, slug, url, body, entry, data };
}

/** Finds another article from a "related" entry: full id, plain folder name, or its web address. */
export function findPost(ref: string, all: Post[]): Post | undefined {
  const r = ref.trim().replace(/^\/+|\/+$/g, '');
  return all.find(p => p.id === r || p.url.replace(/^\//, '') === r) ?? (all.filter(p => p.slug === r).length === 1 ? all.find(p => p.slug === r) : undefined);
}

let loaded: Promise<Post[]> | undefined;
/** Every article including drafts, checked. Throws one readable error that lists every problem. */
export function getAllPosts(): Promise<Post[]> {
  loaded ??= (async () => {
    const issues: Issue[] = [];
    // The publishing sample is a how-to for Jon, not site content. It is kept in the repo but never built, even on preview builds that show drafts.
    const entries = (await getCollection('articles')).filter(e => !e.id.includes('sample-how-publishing-works'));
    const posts = entries.map(e => build(e, issues)).filter((p): p is Post => !!p);

    // duplicate web addresses
    const byUrl = new Map<string, Post[]>();
    for (const p of posts) byUrl.set(p.url, [...(byUrl.get(p.url) ?? []), p]);
    for (const [u, ps] of byUrl) if (ps.length > 1) for (const p of ps) issues.push({ id: p.id, level: 'error', msg: `web address ${u} is also used by ${ps.filter(x => x !== p).map(x => x.id).join(', ')}. Rename one of the folders` });
    const legacy = new Set(legacyEvents.map(e => `/events/${eventSlug(e)}`));
    for (const p of posts) if (legacy.has(p.url)) issues.push({ id: p.id, level: 'error', msg: `web address ${p.url} is already used by an event in src/data/events.ts` });

    // related articles and internal links
    const known = new Set<string>([...staticPaths, ...posts.filter(p => !p.data.draft).map(p => p.url), ...trails.map(t => `/trails/${t.slug}`), ...legacy,
      ...categories.map(c => `/technical/${c.id}`), ...vehicleList.map(v => `/vehicles/${v.id}`)]);
    const draftUrls = new Set(posts.filter(p => p.data.draft).map(p => p.url));
    for (const p of posts) {
      const soft = (msg: string) => issues.push({ id: p.id, level: p.data.draft ? 'warn' : 'error', msg });
      for (const r of p.data.related) if (!findPost(r, posts)) soft(`related: "${r}" does not match any article. Use its folder path, such as technical/steering/other-article`);
      else if (findPost(r, posts) === p) soft('related lists the article itself');
      for (const m of p.body.matchAll(/\]\((\/[^)\s]*)\)/g)) {
        let u = stripQuery(m[1]).replace(/\/+$/, '') || '/';
        if (u.startsWith('//') || /\.[a-z0-9]{2,5}$/i.test(u) || u.startsWith('/_astro') || u.startsWith('/images')) continue;
        if (draftUrls.has(u) && !p.data.draft) issues.push({ id: p.id, level: 'warn', msg: `link ${u} points to an article that is still a draft` });
        else if (!known.has(u) && !draftUrls.has(u)) issues.push({ id: p.id, level: 'warn', msg: `link ${u} does not match any page on the site` });
      }
      for (const m of p.body.matchAll(/\]\((\.{0,2}\/?[^)\s:]+\.md)\)/g)) issues.push({ id: p.id, level: 'warn', msg: `link ${m[1]} points at a .md file. Link to the page address instead, such as /technical/steering/other-article` });
    }

    // Advisory search-result checks (warnings only, nothing is blocked)
    const live = posts.filter(p => !p.data.draft);
    for (const p of live) {
      const full = `${p.data.title} | ${SITE_NAME}`;
      if (full.length > 65) issues.push({ id: p.id, level: 'warn', msg: `page title is ${full.length} characters ("${full}"). Search results usually cut titles at about 60` });
      if (p.data.description.length < 70) issues.push({ id: p.id, level: 'warn', msg: `description is only ${p.data.description.length} characters. About 70 to 160 works best in search results` });
      if (p.data.description.length > 160) issues.push({ id: p.id, level: 'warn', msg: `description is ${p.data.description.length} characters. Search results usually cut it at about 160` });
    }
    for (const field of ['title', 'description'] as const) {
      const seen = new Map<string, string>();
      for (const p of live) {
        const k = p.data[field].trim().toLowerCase();
        if (seen.has(k)) issues.push({ id: p.id, level: 'warn', msg: `${field} is the same as ${seen.get(k)}. Each page should have its own ${field}` });
        else seen.set(k, p.id);
      }
    }
    const warns = issues.filter(i => i.level === 'warn'), errs = issues.filter(i => i.level === 'error');
    const fmt = (i: Issue) => `  - ${i.id}: ${i.msg}`;
    if (warns.length) console.warn(`\n[content] ${warns.length} warning(s):\n${warns.map(fmt).join('\n')}\n`);
    if (errs.length) throw new Error(`\n\nCONTENT PROBLEMS (${errs.length}). Fix these files, then commit again:\n${errs.map(fmt).join('\n')}\n`);
    return posts;
  })();
  return loaded;
}

/** Articles the site shows, newest first. Drafts are left out unless this is a local or preview build (showDrafts). */
export async function getPosts(): Promise<Post[]> {
  return (await getAllPosts()).filter(p => showDrafts || !p.data.draft).sort((a, b) => +b.data.date - +a.data.date);
}
/** Published articles only, always. Used by the sitemap, the search index and the RSS-style lists. */
export async function getPublicPosts(): Promise<Post[]> {
  return (await getAllPosts()).filter(p => !p.data.draft).sort((a, b) => +b.data.date - +a.data.date);
}

export const postUrl = (p: Post) => p.url;
/** Trail reviews are shown inside the trail's own page, events inside the events pages. */
export const hasOwnPage = (p: Post) => p.data.type !== 'trail-review';
export const isListed = (p: Post) => p.data.type !== 'trail-review' && p.data.type !== 'event';

// ---------------------------------------------------------------------------------------------
// Listings
// ---------------------------------------------------------------------------------------------
export const byUpdated = (a: Post, b: Post) => +(b.data.updated ?? b.data.date) - +(a.data.updated ?? a.data.date);
export function countBy(posts: Post[], pick: (p: Post) => string[]) {
  const m = new Map<string, number>();
  for (const p of posts) for (const k of new Set(pick(p))) m.set(k, (m.get(k) ?? 0) + 1);
  return m;
}
export const categoriesWithCounts = (posts: Post[]) => {
  const c = countBy(posts, p => (p.data.category ? [p.data.category] : []));
  return categories.filter(x => c.has(x.id)).map(x => ({ ...x, count: c.get(x.id)! }));
};
export const vehiclesWithCounts = (posts: Post[]) => {
  const c = countBy(posts, p => p.data.vehicles);
  return vehicleList.filter(x => c.has(x.id)).map(x => ({ ...x, count: c.get(x.id)! }));
};
export const tagsWithCounts = (posts: Post[]) => [...countBy(posts, p => p.data.tags.filter(t => !t.startsWith('101-')))].map(([id, count]) => ({ id, label: tagLabel(id), count })).sort((a, b) => b.count - a.count || a.id.localeCompare(b.id));

/** Related articles: the ones named in front matter first, then the best matches by category, vehicle and tags, then the newest of the same type. */
export function relatedPosts(post: Post, all: Post[], max = 3): Post[] {
  const out: Post[] = [];
  const add = (p?: Post) => { if (p && p.id !== post.id && hasOwnPage(p) && !out.includes(p) && out.length < max) out.push(p); };
  for (const r of post.data.related) add(findPost(r, all));
  const score = (p: Post) => (p.data.category && p.data.category === post.data.category ? 3 : 0)
    + p.data.vehicles.filter(v => post.data.vehicles.includes(v) && v !== 'universal').length * 2
    + p.data.tags.filter(t => post.data.tags.includes(t)).length + (p.data.type === post.data.type ? 1 : 0);
  all.filter(p => p.id !== post.id && p.data.type !== 'news-report' && p.data.type !== 'event').map(p => ({ p, s: score(p) })).filter(x => x.s > 1)
    .sort((a, b) => b.s - a.s || +b.p.data.date - +a.p.data.date).forEach(x => add(x.p));
  all.filter(p => p.data.type === post.data.type).forEach(add);
  return out;
}
export const relatedCards = (post: Post, all: Post[]) => relatedPosts(post, all).map(p => ({ title: p.data.title, href: p.url, summary: p.data.description }));

// ---------------------------------------------------------------------------------------------
// Pictures
// ---------------------------------------------------------------------------------------------
export async function coverPic(p: Post, maxW = 1280): Promise<Pic | null> {
  return p.data.cover ? fromMeta(p.data.cover, { alt: p.data.coverAlt ?? p.data.title, pos: p.data.coverPos, maxW }) : null;
}
export async function galleryPics(p: Post, maxW = 1280): Promise<(Pic & { caption?: string })[]> {
  return Promise.all(p.data.gallery.map(async g => ({ ...(await fromMeta(g.image, { alt: g.alt, maxW })), caption: g.caption })));
}

// ---------------------------------------------------------------------------------------------
// Events: the list in src/data/events.ts plus event articles in src/content/events/
// ---------------------------------------------------------------------------------------------
export type EventItem = { article?: string; date: string; end?: string; title: string; note: string; url: string; where?: string; time?: string; details?: string; status?: 'confirmed' | 'tentative'; state?: 'CA' | 'NV'; regions?: string[]; organizer?: string; category?: string; reg?: string; slug: string; post?: Post };
export async function getEventItems(): Promise<EventItem[]> {
  const iso = (d: Date) => d.toISOString().slice(0, 10);
  const files = (await getPosts()).filter(p => p.data.type === 'event' && p.data.eventDate).map<EventItem>(p => ({
    date: iso(p.data.eventDate!), end: p.data.eventEnd ? iso(p.data.eventEnd) : undefined, title: p.data.title, note: p.data.description,
    url: p.data.eventUrl ?? '', where: p.data.location, time: p.data.eventTime, slug: p.slug, post: p }));
  return [...legacyEvents.map(e => ({ ...e, slug: eventSlug(e) })), ...files];
}

// ---------------------------------------------------------------------------------------------
// Structured data
// ---------------------------------------------------------------------------------------------
export function breadcrumbLd(crumbs: Crumb[], currentPath: string) {
  return {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.href ?? currentPath) })),
  };
}
export function articleLd(o: { type: string; title: string; description: string; path: string; published?: Date; updated?: Date; author: string; image?: string; keywords?: string[]; section?: string; citations?: string[] }) {
  return {
    '@context': 'https://schema.org', '@type': o.type, headline: o.title, description: o.description,
    ...(o.published ? { datePublished: o.published.toISOString() } : {}),
    ...(o.updated || o.published ? { dateModified: (o.updated ?? o.published)!.toISOString() } : {}),
    author: { '@type': 'Person', name: o.author, url: abs('/about'), ...(o.author === 'Jon Larson' ? { sameAs: [social.youtube, social.instagram, social.facebook].filter(Boolean) } : {}) },
    publisher: { '@type': 'Organization', name: SITE_NAME, logo: { '@type': 'ImageObject', url: abs('/images/logo600.png') } },
    mainEntityOfPage: abs(o.path),
    ...(o.image ? { image: [abs(o.image)] } : {}),
    ...(o.keywords?.length ? { keywords: o.keywords.join(', ') } : {}),
    ...(o.section ? { articleSection: o.section } : {}),
    ...(o.citations?.length ? { citation: o.citations } : {}),
  };
}
/** VideoObject for a YouTube video whose title and upload date come from YouTube's own feed. Returns null when they are not known: nothing is guessed. */
export function videoLd(v: { id: string; title: string; date: Date } | undefined, pageDescription: string, path: string) {
  if (!v || !v.title || isNaN(+v.date)) return null;
  return {
    '@context': 'https://schema.org', '@type': 'VideoObject', name: v.title, description: pageDescription,
    thumbnailUrl: [`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`], uploadDate: v.date.toISOString(),
    embedUrl: `https://www.youtube.com/embed/${v.id}`, url: abs(path),
  };
}
export { categoryLabel, vehicleLabel };
