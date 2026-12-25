import { getCollection, getEntry, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

export const POSTS_PER_PAGE = 8;

export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('blog');
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf() || a.id.localeCompare(b.id));
}

export const postUrl = (post: Post) => `/blog/${post.id}/`;

export async function getAuthor(post: Post) {
  const author = await getEntry(post.data.author);
  if (!author) throw new Error(`Nepoznat autor u članku ${post.id}`);
  return author.data;
}

const longDate = new Intl.DateTimeFormat('hr-HR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export const formatDate = (date: Date) => longDate.format(date);
export const isoDate = (date: Date) => date.toISOString().slice(0, 10);

/** Logotipi su SVG: ne režu se nego se prikazuju cijeli. */
export const isLogo = (post: Post) => post.data.image.format === 'svg';
