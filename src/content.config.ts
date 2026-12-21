import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { TYPE_KEYS, PHASE_KEYS, STATUS_KEYS, OUTCOME_CODES } from './data/site';

/* Each post is a folder in src/content/posts/ with an index.md inside.
   Its images sit in the same folder. The folder name becomes the URL. */
const posts = defineCollection({
  loader: glob({
    pattern: '**/index.md',
    base: './src/content/posts',
    generateId: ({ entry }) => entry.replace(/\/index\.md$/, ''),
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      entry: z.number(),
      date: z.coerce.date(),
      summary: z.string(),
      type: z.enum(TYPE_KEYS),
      phases: z.array(z.enum(PHASE_KEYS)).default([]),
      status: z.enum(STATUS_KEYS).default('done'),
      outcomes: z.array(z.enum(OUTCOME_CODES)).default([]),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      draft: z.boolean().default(false),
    }),
});

const textOrList = z.union([z.string(), z.array(z.string())]).optional();

/* The three sections of the home page: about, ikigai, project. */
const home = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/home' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      eyebrow: z.string().optional(),
      headline: z.string().optional(),
      lead: z.string().optional(),
      photo: image().optional(),
      photoAlt: z.string().optional(),
      facts: z.array(z.object({ label: z.string(), value: z.string() })).optional(),
      // ikigai: each part can be one sentence or a list
      love: textOrList,
      good: textOrList,
      needs: textOrList,
      paid: textOrList,
      passion: textOrList,
      mission: textOrList,
      profession: textOrList,
      vocation: textOrList,
      statement: z.string().optional(),
    }),
});

export const collections = { posts, home };
