import { getCollection, type CollectionEntry } from 'astro:content';

// Drafts show while you run the site locally, never on the live site.
const keep = (e: { data: { draft: boolean } }) => import.meta.env.DEV || !e.data.draft;
const newestFirst = (a: { data: { date: Date } }, b: { data: { date: Date } }) => +b.data.date - +a.data.date;

export const getWriting = async () => (await getCollection('writing', keep)).sort(newestFirst);
export const getPoems = async () => (await getCollection('poems', keep)).sort(newestFirst);
export const getReviews = async () => (await getCollection('reviews', keep)).sort(newestFirst);
export const getProjects = async () => (await getCollection('projects', keep)).sort(newestFirst);

export const mediumLabel: Record<CollectionEntry<'reviews'>['data']['medium'], string> = {
  book: 'Book', game: 'Game', movie: 'Film', show: 'Series', album: 'Album', other: 'Other',
};

/** December 13, 2026 */
export const longDate = (d: Date) =>
  d.toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

/** Dec 13, 2026 */
export const shortDate = (d: Date) =>
  d.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

/** Everything, newest first (used by the RSS feed). */
export async function getEverything() {
  const [w, po, r, p] = await Promise.all([getWriting(), getPoems(), getReviews(), getProjects()]);
  return [
    ...w.map((e) => ({ title: e.data.title, date: e.data.date, href: `/writing/${e.id}/`, draft: e.data.draft, kind: 'Essay' })),
    ...po.map((e) => ({ title: poemTitle(e.data), date: e.data.date, href: `/writing/poems/${e.id}/`, draft: e.data.draft, kind: 'Poem' })),
    ...r.map((e) => ({ title: e.data.title, date: e.data.date, href: `/reviews/${e.id}/`, draft: e.data.draft, kind: 'Review' })),
    ...p.map((e) => ({ title: e.data.title, date: e.data.date, href: `/projects/${e.id}/`, draft: e.data.draft, kind: 'Project' })),
  ].sort((a, b) => +b.date - +a.date);
}

/** Untitled poems are named by their date. */
export const poemTitle = (d: { title?: string; date: Date }) => d.title || `Untitled, ${shortDate(d.date)}`;
