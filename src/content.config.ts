import { defineCollection, z } from 'astro:content';

const framework = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string().optional(),
    subtitle: z.string().optional(),
    sectionNumber: z.number().optional(),
    date: z.coerce.date().optional(),
    pubDate: z.coerce.date().optional(),
  }),
});

export const collections = { framework };