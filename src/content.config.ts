import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const hoofdstukken = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/hoofdstukken' }),
  schema: z.object({
    titel: z.string(),
    hoofdstukNummer: z.number(),
    beschrijving: z.string().optional(),
  }),
});

export const collections = { hoofdstukken };