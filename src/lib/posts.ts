import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

/** All posts, oldest entry first. Drafts only show while running locally. */
export async function getPosts(): Promise<Post[]> {
  const all = await getCollection('posts', ({ data }) => import.meta.env.DEV || !data.draft);
  return all.sort((a, b) => a.data.entry - b.data.entry || +a.data.date - +b.data.date);
}

/** Join a path onto the site base (/Passion-Project/). */
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.replace(/^\//, '');
  return `${base}/${clean}`;
}

export const postUrl = (p: Post) => url(`posts/${p.id}/`);

export function fmtDate(d?: Date): string {
  if (!d) return '----.--.--';
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getUTCFullYear()}.${pad(d.getUTCMonth() + 1)}.${pad(d.getUTCDate())}`;
}

export const pad2 = (n: number) => String(n).padStart(2, '0');

/** Rough plain text of a markdown body, for search and reading time. */
export function plainText(md = ''): string {
  return md
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_`|\-\[\]!]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export const readingMinutes = (md = '') => Math.max(1, Math.round(plainText(md).split(' ').length / 200));
