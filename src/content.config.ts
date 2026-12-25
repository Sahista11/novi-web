import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const authors = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/authors' }),
  schema: ({ image }) => z.object({ name: z.string(), photo: image() }),
});

const blog = defineCollection({
  loader: glob({
    pattern: '*.md',
    base: './src/content/blog',
    // The file name is the URL. Old addresses contain underscores and have to stay as they are.
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      author: reference('authors'),
      date: z.coerce.date(),
      featured: z.boolean().default(false),
      image: image(),
      imageAlt: z.string(),
      imageCaption: z.string().optional(),
      /** CSS object-position for cropped previews, e.g. "50% 20%". */
      imagePosition: z.string().optional(),
    }),
});

export const collections = { authors, blog };
