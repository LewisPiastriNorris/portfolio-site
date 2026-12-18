// This file tells Astro what information every article needs.
// Each article is a Markdown (.md) file in src/content/articles/.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    context: z.string(),
    link: z.url(),
    // Optional: lower numbers appear first. Articles without a number go last.
    order: z.number().optional(),
  }),
});

export const collections = { articles };
