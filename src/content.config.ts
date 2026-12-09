import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { categoryIds, vehicleIds, difficulties, contentTypeIds } from './data/taxonomy';

// ALL articles live in src/content/<type folder>/... as Markdown. See CONTENT-PUBLISHING.txt.
// Required: title, description, date. Everything else is optional.
// A new article is a DRAFT until you write "draft: false".
// Unknown field names are rejected on purpose, so a typo such as "tagz:" is caught instead of silently ignored.
const articles = defineCollection({
  loader: glob({
    pattern: ['**/*.md', '!posts/**', '!**/_*'],
    base: './src/content',
    // technical/steering/my-article/index.md  ->  id "technical/steering/my-article"
    generateId: ({ entry }) => entry.replace(/\.md$/, '').replace(/\/index$/, ''),
  }),
  schema: ({ image }) => z.object({
    title: z.string().min(3),
    description: z.string().min(1),                     // one or two sentences. Used on cards, in search and as the SEO description.
    date: z.coerce.date(),                              // published date, YYYY-MM-DD
    type: z.enum(contentTypeIds).nullish(),             // normally worked out from the folder
    author: z.string().nullish(),                       // default Jon Larson
    updated: z.coerce.date().nullish(),                 // shown as "Last updated"
    draft: z.boolean().nullish(),                       // default true. Write false to publish.
    featured: z.boolean().nullish(),

    category: z.enum(categoryIds).nullish(),            // technical articles (and optional on guides)
    subcategory: z.string().nullish(),
    tags: z.array(z.string()).nullish(),
    vehicles: z.array(z.enum(vehicleIds)).nullish(),
    difficulty: z.enum(difficulties).nullish(),
    readingTime: z.number().positive().nullish(),       // minutes. Worked out for you when left out.

    cover: image().nullish(),                           // ./cover.webp  (jpg, png, webp)
    coverAlt: z.string().nullish(),                     // required when cover is set
    coverPos: z.string().nullish(),                     // focal point, e.g. "50% 30%"
    coverCaption: z.string().nullish(),
    gallery: z.array(z.object({ image: image(), alt: z.string(), caption: z.string().nullish() }).strict()).nullish(),
    videos: z.array(z.union([z.string(), z.object({ id: z.string(), title: z.string().nullish() }).strict()])).nullish(),

    specs: z.array(z.object({ label: z.string(), value: z.string() }).strict()).nullish(),
    specsTitle: z.string().nullish(),
    comparison: z.object({ columns: z.array(z.string()), rows: z.array(z.object({ label: z.string(), values: z.array(z.string()) }).strict()) }).strict().nullish(),
    products: z.array(z.object({ name: z.string(), url: z.string().url(), note: z.string().nullish(), price: z.string().nullish() }).strict()).nullish(),
    seoTitle: z.string().nullish(),                     // optional shorter title for Google and social sharing (about 50 to 60 characters). The visible title does not change.
    sponsoredBy: z.string().nullish(),                  // company name: shows 'This article is sponsored by ...' (only set this when it is true)
    productProvided: z.boolean().nullish(),             // true: shows 'The manufacturer provided this product for review.'
    productDiscounted: z.boolean().nullish(),           // true: shows a discounted-product notice
    visited: z.coerce.date().nullish(),                 // trail reviews: the date you actually visited (shown as 'Last visited')
    affiliateDisclosure: z.boolean().nullish(),         // shown automatically when there are products or #aff links
    sources: z.array(z.object({ title: z.string(), url: z.string().url().nullish() }).strict()).nullish(),
    calculators: z.array(z.string()).nullish(),         // ids from src/data/calculators.ts
    related: z.array(z.string()).nullish(),             // other articles: "technical/steering/other-article" or just "other-article"
    toc: z.boolean().nullish(),                         // false hides the table of contents

    rig: z.string().nullish(),                          // vehicle-build: key from src/data/rigs.ts
    trail: z.string().nullish(),                        // trail-review: slug from src/data/trails.ts
    season: z.enum(['winter', 'spring', 'summer', 'fall']).nullish(),

    eventDate: z.coerce.date().nullish(),               // event: first day
    eventEnd: z.coerce.date().nullish(),                // event: last day, for multi-day events
    location: z.string().nullish(),
    eventTime: z.string().nullish(),
    eventUrl: z.string().url().nullish(),
  }).strict(),
});
export const collections = { articles };
