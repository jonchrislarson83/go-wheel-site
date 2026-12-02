import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    section: z.enum(['rig-builds','build-a-rig','wrenching','camping-gear','death-wobble','news','blog']),
    summary: z.string(),
    video: z.string().optional(),                                  // YouTube ID
    season: z.enum(['winter','spring','summer','fall']).optional(), // trip gear logs
    trail: z.string().optional(),                                   // trail slug from trails.ts (trip gear logs)
    vehicle: z.enum(['XJ','JLUR','Raptor','Wagoneer','Other']).optional(), // wrenching
    sample: z.boolean().optional(),                                 // hides "sample" posts when false later
  }),
});
export const collections = { posts };
