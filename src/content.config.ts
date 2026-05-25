import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const work = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/work' }),
  schema: () =>
    z.object({
      title: z.string(),
      client: z.string(),
      industry: z.string(),
      summary: z.string(),
      thumbnail: z.string().optional(),
      videoUrl: z.string().optional(),
      tags: z.array(z.string()).default([]),
      metrics: z
        .array(z.object({ label: z.string(), value: z.string() }))
        .default([]),
      order: z.number().default(0),
      published: z.boolean().default(true),
    }),
});

export const collections = { work };
