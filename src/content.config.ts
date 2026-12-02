import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
const posts = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    section: z.enum(['rig-builds','build-a-rig','wrenching','camping-gear','trails','news','blog']),
    summary: z.string(),
    video: z.string().optional(), // YouTube video ID
  }),
});
export const collections = { posts };
