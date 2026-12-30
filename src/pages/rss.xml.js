import rss from '@astrojs/rss';
import { getEverything } from '../lib/entries';
import { site } from '../data/site';

export async function GET(context) {
  const items = (await getEverything()).filter((e) => !e.draft);
  return rss({
    title: site.name,
    description: site.description,
    site: context.site,
    items: items.map((e) => ({ title: e.title, pubDate: e.date, link: e.href, categories: [e.kind] })),
  });
}
