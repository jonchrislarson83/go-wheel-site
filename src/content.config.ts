import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Every post is one Markdown file in src/content/posts. Only title, date, section and summary are required.
// See HOW-TO-ADD-CONTENT.txt for what each field does and the copy-and-paste templates.
const posts = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),                                 // published date
    updated: z.coerce.date().optional(),                   // "last updated" date, shown when set
    section: z.enum(['rig-builds','build-a-rig','wrenching','camping-gear','death-wobble','news','blog','comparisons','trail-reviews']),
    summary: z.string(),                                    // one or two sentences: shown on cards, in search results and as the SEO description
    author: z.string().default('Jon Larson'),
    draft: z.boolean().default(false),                      // true hides the post everywhere
    featured: z.boolean().default(false),                   // true puts it first in the homepage article list
    tags: z.array(z.string()).default([]),

    // Photos: put the files in src/assets/photos/articles/<file name of this post>/ . The first is the featured photo.
    photos: z.array(z.object({ file: z.string(), alt: z.string(), caption: z.string().optional() })).default([]),
    video: z.string().optional(),                           // one YouTube ID (older posts)
    videos: z.array(z.object({ id: z.string(), title: z.string().optional() })).default([]),

    specs: z.array(z.object({ label: z.string(), value: z.string() })).default([]),   // spec table (vehicle builds, gear)
    specsTitle: z.string().optional(),
    comparison: z.object({ columns: z.array(z.string()), rows: z.array(z.object({ label: z.string(), values: z.array(z.string()) })) }).optional(),
    products: z.array(z.object({ name: z.string(), url: z.string(), note: z.string().optional(), price: z.string().optional() })).default([]),
    calculators: z.array(z.string()).default([]),           // ids from src/data/calculators.ts
    related: z.array(z.string()).default([]),               // "section/file-name" of other posts

    season: z.enum(['winter','spring','summer','fall']).optional(), // trip gear logs
    trail: z.string().optional(),                                   // trail slug from trails.ts (trip logs and trail reviews)
    vehicle: z.enum(['XJ','JLUR','Raptor','Wagoneer','Other']).optional(), // wrenching
    rig: z.string().optional(),                                     // key from rigs.ts (rig builds)
    kind: z.enum(['review','trip-log']).optional(),                 // camping-gear posts: review or trip log
    sample: z.boolean().optional(),
  }),
});
export const collections = { posts };
