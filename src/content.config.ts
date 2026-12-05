import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Una galleria per luogo: src/content/gallerie/<slug>/index.yaml + le foto accanto.
const gallerie = defineCollection({
  loader: glob({ pattern: '*/index.yaml', base: './src/content/gallerie', generateId: ({ entry }) => entry.split('/')[0] }),
  schema: ({ image }) =>
    z.object({
      titolo: z.string(),
      ordine: z.number(),
      copertina: image(),
      foto: z.array(z.object({ src: image(), didascalia: z.string().optional() })).min(1),
    }),
});

export const collections = { gallerie };
