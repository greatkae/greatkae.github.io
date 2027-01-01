import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Every piece of content on the site is a "log entry".
// Files starting with an underscore are ignored (use them as templates).

const writing = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    date: z.coerce.date(),
    substack: z.string().url().optional(), // link to the Substack version, if any
    draft: z.boolean().default(false),
  }),
});

const poems = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/poems' }),
  schema: z.object({
    title: z.string().optional(), // leave out for an untitled poem
    date: z.coerce.date(),
    draft: z.boolean().default(false),
  }),
});

const reviews = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/reviews' }),
  schema: z.object({
    title: z.string(),
    medium: z.enum(['book', 'game', 'movie', 'show', 'album', 'other']),
    creator: z.string().optional(), // author, studio, director...
    year: z.number().optional(),
    rating: z.number().min(0).max(5).optional(), // out of 5, halves allowed
    recommend: z.boolean().optional(), // true = shows up on the Bookshelf; leave it out to show no verdict
    quote: z.string().optional(),   // a short line from the work, shown at the top
    quoteBy: z.string().optional(), // who said it, e.g. "Darrow, Red Rising"
    cover: z.string().optional(),   // image in public/images/reviews/, e.g. "/images/reviews/red-rising.jpg"
    drawing: z.boolean().default(false), // true for line art on black, so it also works in light mode
    color: z.enum(['wine', 'red', 'yellow', 'blue', 'parchment', 'green', 'purple', 'orange', 'teal', 'steel']).optional(), // the page's own color (set in global.css)
    date: z.coerce.date(),
    draft: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    stack: z.array(z.string()).default([]),
    links: z.array(z.object({ label: z.string(), url: z.string().url() })).default([]),
    theme: z.enum(['chess']).optional(), // special look for one page (see components/ChessTheme.astro)
    cta: z.object({ label: z.string(), url: z.string().url() }).optional(), // the floating button on a themed page
    draft: z.boolean().default(false),
  }),
});

export const collections = { writing, poems, reviews, projects };
