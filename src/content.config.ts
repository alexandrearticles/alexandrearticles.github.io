import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';
import { LANGS, SEGMENTS, FORMATS } from './i18n/ui';
import { LICENCES } from './lib/licences';

const articles = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/articles' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(1),
      subtitle: z.string().optional(),
      date: z.coerce.date(),
      lang: z.enum(LANGS),
      translationOf: z.string().optional(),
      segment: z.enum(SEGMENTS),
      format: z.enum(FORMATS),
      summary: z.string().min(1),
      cover: z
        .object({
          src: image(),
          alt: z.string().min(1, 'cover.alt is required'),
          caption: z.string().optional(),
          credit: z.string().min(1, 'cover.credit is required'),
          licence: z.enum(LICENCES),
          licenceUrl: z.url().optional(),
          sourceUrl: z.url().optional(),
        })
        .refine((c) => c.licence !== 'Other' || !!c.licenceUrl, {
          message: 'cover.licence "Other" needs cover.licenceUrl',
        })
        .optional(),
      sources: z
        .array(
          z.object({
            title: z.string().min(1),
            url: z.url(),
            type: z.enum(['primary', 'secondary']),
          }),
        )
        .default([]),
      aiUse: z.string().min(1),
      draft: z.boolean().default(false),
    }),
});

// About page text, one Markdown file per language (src/content/pages/about-fr.md, about-en.md).
const pages = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/pages' }),
  schema: z.object({ title: z.string(), lang: z.enum(LANGS), description: z.string() }),
});

export const collections = { articles, pages };
