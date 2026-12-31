import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getContent } from '../lib/content';
import { resume } from '../lib/resume';

// Builds /rss.xml, and only when at least one post is published.
export async function getStaticPaths() {
  const { posts } = await getContent();
  return posts.length ? [{ params: { feed: 'rss' } }] : [];
}

export async function GET(context: APIContext) {
  const { posts } = await getContent();
  return rss({
    title: `${resume.name}: Blog`,
    description: `Articles by ${resume.name}.`,
    site: context.site!,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      categories: post.data.tags,
      link: `/blog/${post.id}/`,
    })),
  });
}
