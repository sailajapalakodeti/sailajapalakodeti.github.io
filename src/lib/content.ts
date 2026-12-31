import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;
export type Video = CollectionEntry<'videos'>;

// Drafts show with `npm run dev` and are left out of every build.
const isVisible = (entry: Post | Video) => import.meta.env.DEV || !entry.data.draft;
const newestFirst = (a: Post | Video, b: Post | Video) => b.data.date.valueOf() - a.data.date.valueOf();

export async function getContent(): Promise<{ posts: Post[]; videos: Video[] }> {
  const posts = await getCollection('blog');
  const videos = await getCollection('videos');

  // A reference to a file that does not exist stops the build.
  for (const { id, data } of posts) {
    if (data.relatedVideo && !videos.some((v) => v.id === data.relatedVideo)) {
      throw new Error(`Post "${id}": relatedVideo "${data.relatedVideo}" does not match a file in src/content/videos.`);
    }
  }
  for (const { id, data } of videos) {
    if (data.relatedPost && !posts.some((p) => p.id === data.relatedPost)) {
      throw new Error(`Video "${id}": relatedPost "${data.relatedPost}" does not match a file in src/content/blog.`);
    }
  }

  return {
    posts: posts.filter(isVisible).sort(newestFirst),
    videos: videos.filter(isVisible).sort(newestFirst),
  };
}

// Either side may name the other. Callers pass visible items only, so drafts are never linked.
export const isRelated = (post: Post, video: Video) =>
  post.data.relatedVideo === video.id || video.data.relatedPost === post.id;

export const formatDate = (date: Date) =>
  date.toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
