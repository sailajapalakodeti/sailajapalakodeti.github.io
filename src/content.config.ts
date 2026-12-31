import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// strictObject rejects unknown fields, so a typo such as "drafts: true" fails the build.
const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '*.md' }),
  schema: z.strictObject({
    title: z.string().min(1),
    description: z.string().min(1),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    /** File name (without .md) of a video in src/content/videos */
    relatedVideo: z.string().optional(),
  }),
});

const videos = defineCollection({
  loader: glob({ base: './src/content/videos', pattern: '*.md' }),
  schema: ({ image }) =>
    z.strictObject({
      title: z.string().min(1),
      description: z.string().min(1),
      date: z.coerce.date(),
      youtubeId: z.string().regex(/^[\w-]{11}$/, 'Use the 11-character ID from the YouTube address'),
      draft: z.boolean().default(false),
      thumbnail: image().optional(),
      /** File name (without .md) of a post in src/content/blog */
      relatedPost: z.string().optional(),
    }),
});

export const collections = { blog, videos };
