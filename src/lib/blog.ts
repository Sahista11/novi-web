import { getCollection, getEntry, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

export const getPosts = async () =>
  (await getCollection('blog')).sort((a, b) => +b.data.date - +a.data.date || a.id.localeCompare(b.id));

export const getAuthor = async (post: Post) => (await getEntry(post.data.author))!.data;

export const postUrl = (post: Post) => `/blog/${post.id}/`;

/** Keeps an ordinal and its noun on one line: "2. ligi", "3.A lige". */
export const tidyTitle = (post: Post) => post.data.title.replace(/(\d\.[A-Za-z]?) (?=\p{L}{2})/gu, '$1\u00a0');

export const isoDate = (post: Post) => post.data.date.toISOString().slice(0, 10);

/** Logos are SVG. They are shown whole, never cropped. */
export const isLogo = (post: Post) => post.data.image.format === 'svg';
