import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { z } from 'zod';

const POSTS_DIR = path.join(process.cwd(), 'content/posts');

const frontmatter = z.strictObject({
  title: z.string().min(1),
  date: z.iso.date(),
  summary: z.string().min(1).max(200),
  tags: z.array(z.string()).min(1),
  /** The Journey phase this post belongs to, if any. */
  phase: z.number().int().min(1).max(4).optional(),
  /** Drafts show up in `npm run dev` but are left out of the built site. */
  draft: z.boolean().default(false),
});

export interface Post extends z.infer<typeof frontmatter> {
  slug: string;
  body: string;
  minutes: number;
}

export function parsePost(slug: string, source: string): Post {
  const { data, content } = matter(source);
  const result = frontmatter.safeParse(data);
  if (!result.success) {
    throw new Error(`content/posts/${slug}.mdx: ${z.prettifyError(result.error)}`);
  }
  const words = content.split(/\s+/).filter(Boolean).length;
  return { ...result.data, slug, body: content, minutes: Math.max(1, Math.round(words / 200)) };
}

/** Every published post, newest first. */
export function getPosts(): Post[] {
  return fs
    .readdirSync(POSTS_DIR)
    .filter(file => file.endsWith('.mdx'))
    .map(file =>
      parsePost(file.replace(/\.mdx$/, ''), fs.readFileSync(path.join(POSTS_DIR, file), 'utf8')),
    )
    .filter(post => !post.draft || process.env.NODE_ENV === 'development')
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(slug: string): Post | undefined {
  return getPosts().find(post => post.slug === slug);
}

export function formatDate(date: string): string {
  // Dates have no time, so read them as UTC or US visitors see the day before.
  return new Date(date).toLocaleDateString('en-US', { dateStyle: 'long', timeZone: 'UTC' });
}

/** The plain sentences from every post, used to train the demo on the home page. */
export function getTrainingText(): string {
  return getPosts()
    .map(post =>
      post.body
        .replace(/```[\s\S]*?```/g, '')
        .replace(/<[^>]*>/g, '')
        .replace(/^#+ .*$/gm, '')
        .replace(/^[->] /gm, '')
        .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
        .replace(/[\\*`]/g, ''),
    )
    .join('\n')
    .replace(/\s+/g, ' ')
    .trim();
}
