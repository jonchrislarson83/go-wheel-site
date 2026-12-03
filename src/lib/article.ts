import { getPhoto, type Pic } from './photos';
import { coverPic, galleryPics, relatedCards, sectionInfo, categoryLabel, vehicleLabel, tagLabel, type Post, type Crumb } from './content';
import { difficultyLabel } from '../data/taxonomy';

type Heading = { depth: number; slug: string; text: string };

/** Everything ContentPage needs for one article, worked out from its front matter. Used by every article page. */
export async function articleProps(post: Post, all: Post[], headings: Heading[], o: { tocTitle?: string; crumbs?: Crumb[] } = {}) {
  const d = post.data;
  const info = sectionInfo[d.section];
  let image: Pic | null = await coverPic(post, 1280);
  // Vehicle builds without their own cover fall back to the rig's photo from src/assets/photos/rigs.
  if (!image && d.rig) { const rp = await getPhoto('rigs', d.rig, 1280); if (rp) image = { ...rp, alt: rp.alt ?? d.title }; }
  const gallery = await galleryPics(post, 1280);
  const h2 = headings.filter(h => h.depth === 2);
  const toc = d.toc && h2.length >= (d.type === 'news-report' ? 2 : 3) ? headings.filter(h => h.depth === 2 || h.depth === 3).map(h => ({ text: h.text, slug: h.slug, depth: h.depth })) : [];
  const crumbs: Crumb[] = o.crumbs ?? [{ name: 'Home', href: '/' }, { name: info.label, href: info.href },
    ...(d.type === 'technical-article' && d.category ? [{ name: categoryLabel(d.category), href: `/technical/${d.category}` }] : [])];
  const chips = [
    ...(d.category ? [{ label: categoryLabel(d.category), href: d.type === 'technical-article' ? `/technical/${d.category}` : undefined }] : []),
    ...d.vehicles.map(v => ({ label: vehicleLabel(v), href: `/vehicles/${v}` })),
    ...d.tags.map(t => ({ label: '#' + tagLabel(t), href: `/tags/${t}` })),
  ];
  return {
    title: d.title, description: d.description, path: post.url, crumbs,
    published: d.date, updated: d.updated, author: d.author, ldType: info.ld,
    image, caption: d.coverCaption, gallery, videos: d.videos,
    specs: d.specs, specsTitle: d.specsTitle ?? (d.type === 'vehicle-build' ? 'Build specs' : 'Specifications'),
    comparison: d.comparison, products: d.products, calculators: d.calculators,
    related: relatedCards(post, all), toc, tocTitle: o.tocTitle ?? 'On this page',
    draft: d.draft, readingTime: ['news-report', 'event'].includes(d.type) ? undefined : d.readingTime,
    difficulty: d.difficulty ? difficultyLabel[d.difficulty] : undefined, chips,
    sources: d.sources, affiliate: d.affiliate, keywords: d.tags.map(tagLabel), section: info.label,
  };
}
