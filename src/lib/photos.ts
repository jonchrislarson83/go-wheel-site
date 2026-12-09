import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';
import { photoInfo } from '../data/photo-info';

// Every photo you put in src/assets/photos/<folder>/ is found here automatically,
// then converted to WebP in several sizes at build time (no manual resizing).
const files = import.meta.glob<ImageMetadata>('/src/assets/photos/**/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', { eager: true, import: 'default' });

export type Pic = { src: string; srcset?: string; width?: number; height?: number; alt?: string; pos?: string; name?: string };
const SIZES = [480, 800, 1280, 1920];

async function make(meta: ImageMetadata, key: string, maxW: number, quality = 78): Promise<Pic> {
  const widths = SIZES.filter(w => w <= Math.min(meta.width, maxW));
  if (widths.length === 0) widths.push(Math.min(meta.width, maxW));
  const imgs = await Promise.all(widths.map(w => getImage({ src: meta, width: w, format: 'webp', quality })));
  const last = imgs[imgs.length - 1];
  const info = photoInfo[key] ?? {};
  return {
    src: last.src,
    srcset: imgs.map((im, i) => `${im.src} ${widths[i]}w`).join(', '),
    width: last.attributes.width as number | undefined,
    height: last.attributes.height as number | undefined,
    alt: info.alt, pos: info.pos,
  };
}
function entries(folder: string, prefix = '') {
  return Object.entries(files)
    .map(([path, meta]) => { const m = path.match(/\/photos\/([^/]+)\/(.+)\.[A-Za-z]+$/); return m ? { folder: m[1], name: m[2], meta } : null; })
    .filter((e): e is { folder: string; name: string; meta: ImageMetadata } => !!e && e.folder === folder && (!prefix || e.name.startsWith(prefix)))
    .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
}
/** One photo by folder and file name (no extension), or null if it has not been added yet. */
export async function getPhoto(folder: string, name: string, maxW = 1280, quality = 78): Promise<Pic | null> {
  const e = entries(folder).find(x => x.name.toLowerCase() === name.toLowerCase());
  return e ? make(e.meta, `${folder}/${e.name}`, maxW, quality) : null;
}
/** Every photo in a folder, in file name order. With a prefix such as 'my-post/', only that sub-folder, and name is the file name without the prefix. */
export async function getFolder(folder: string, maxW = 1920, prefix = '', quality = 78): Promise<Pic[]> {
  return Promise.all(entries(folder, prefix).map(async e => ({ ...(await make(e.meta, `${folder}/${e.name}`, maxW, quality)), name: e.name.slice(prefix.length) })));
}

/** A Pic from an image that sits inside an article folder (cover.webp, gallery photos). SVG diagrams are used as they are. */
export async function fromMeta(meta: ImageMetadata, o: { alt?: string; pos?: string; maxW?: number } = {}): Promise<Pic> {
  if (meta.format === 'svg') return { src: meta.src, width: meta.width, height: meta.height, alt: o.alt, pos: o.pos };
  const p = await make(meta, '', o.maxW ?? 1280);
  return { ...p, alt: o.alt, pos: o.pos };
}
