import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE, withBase } from '../data/site';

export async function GET(context) {
  const posts = (
    await getCollection('writing', ({ data }) => !data.draft)
  ).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

  return rss({
    title: `Writing · ${SITE.name}`,
    description:
      'Notes and writeups on engineering, AI systems, and security.',
    // Channel link must include the /portfolio base path.
    site: new URL(import.meta.env.BASE_URL, context.site).href,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: withBase(`/writing/${post.id}/`),
    })),
  });
}
