import { getCollection, type CollectionEntry } from 'astro:content';
import { SITE_URL, SITE_NAME } from '../data/site';

export type Post = CollectionEntry<'posts'>;
export type Crumb = { name: string; href?: string };

// One entry per section. "ld" is the schema.org type used for the structured data.
export const sectionInfo: Record<string, { label: string; href: string; ld: string }> = {
  'rig-builds': { label: 'Rig builds', href: '/rig-builds', ld: 'Article' },
  'build-a-rig': { label: 'Build a rig', href: '/build-a-rig', ld: 'TechArticle' },
  wrenching: { label: 'Wrenching', href: '/wrenching', ld: 'TechArticle' },
  'death-wobble': { label: 'Death wobble', href: '/death-wobble', ld: 'TechArticle' },
  'camping-gear': { label: 'Camping gear', href: '/camping-gear', ld: 'Article' },
  comparisons: { label: 'Product comparisons', href: '/comparisons', ld: 'Article' },
  'trail-reviews': { label: 'Trail reviews', href: '/trails', ld: 'Article' },
  news: { label: 'Weekly offroad news', href: '/news', ld: 'Article' },
  blog: { label: 'Blog', href: '/blog', ld: 'BlogPosting' },
};

/** All published posts (drafts left out), newest first. */
export async function getPosts(): Promise<Post[]> {
  return (await getCollection('posts')).filter(p => !p.data.draft).sort((a, b) => +b.data.date - +a.data.date);
}
/** Where a post lives on the site. Trail review posts are shown on their trail's page. */
export function postUrl(p: Post): string {
  return p.data.section === 'trail-reviews' && p.data.trail ? `/trails/${p.data.trail}` : `/${p.data.section}/${p.id}`;
}
/** Posts that get their own page (trail reviews are shown inside the trail page instead). */
export const hasOwnPage = (p: Post) => p.data.section !== 'trail-reviews';

export const fmtDate = (d: Date) => d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
export const slugify = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const eventSlug = (e: { date: string; title: string }) => `${e.date}-${slugify(e.title)}`.slice(0, 90).replace(/-$/, '');
export const abs = (p: string) => (p.startsWith('http') ? p : SITE_URL + p);

export function breadcrumbLd(crumbs: Crumb[], currentPath: string) {
  return {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.href ?? currentPath) })),
  };
}

/** Related posts: the ones named in front matter first, then others in the same section that share a tag or vehicle, then the newest in the section. */
export function relatedPosts(post: Post, all: Post[], max = 3): Post[] {
  const out: Post[] = [];
  const add = (p?: Post) => { if (p && p.id !== post.id && hasOwnPage(p) && !out.includes(p) && out.length < max) out.push(p); };
  for (const r of post.data.related) add(all.find(p => `${p.data.section}/${p.id}` === r || p.id === r));
  const others = all.filter(p => p.id !== post.id && p.data.section === post.data.section);
  others.filter(p => p.data.tags.some(t => post.data.tags.includes(t)) || (post.data.vehicle && p.data.vehicle === post.data.vehicle)).forEach(add);
  others.forEach(add);
  return out;
}

export function articleLd(o: { type: string; title: string; description: string; path: string; published?: Date; updated?: Date; author: string; image?: string }) {
  return {
    '@context': 'https://schema.org', '@type': o.type, headline: o.title, description: o.description,
    ...(o.published ? { datePublished: o.published.toISOString() } : {}),
    ...(o.updated || o.published ? { dateModified: (o.updated ?? o.published)!.toISOString() } : {}),
    author: { '@type': 'Person', name: o.author, url: abs('/about') },
    publisher: { '@type': 'Organization', name: SITE_NAME, logo: { '@type': 'ImageObject', url: abs('/images/logo600.png') } },
    mainEntityOfPage: abs(o.path),
    ...(o.image ? { image: [abs(o.image)] } : {}),
  };
}
