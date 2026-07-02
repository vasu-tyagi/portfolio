import { defineCollection, z } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { parse } from 'yaml';

const writing = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    draft: z.boolean().default(false),
    tags: z.array(z.string()).default([]),
  }),
});

const projects = defineCollection({
  loader: file('src/data/projects.yaml', {
    parser: (text) => parse(text),
  }),
  schema: z.object({
    title: z.string(),
    tier: z.enum(['featured', 'team', 'in-progress', 'coursework']),
    order: z.number(),
    // problem/built are optional so an honest "in progress" card can exist
    // without invented detail.
    problem: z.string().optional(),
    built: z.string().optional(),
    stack: z.array(z.string()).default([]),
    outcome: z.string().optional(),
    links: z
      .object({
        repo: z.string().url().optional(),
        writeup: z.string().url().optional(),
      })
      .default({}),
    note: z.string().optional(),
  }),
});

export const collections = { writing, projects };
