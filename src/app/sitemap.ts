import type { MetadataRoute } from 'next';
import { postUrl } from '@/lib/feed';
import { getPosts } from '@/lib/posts';
import { site } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...['/', '/journey/', '/blog/'].map(path => ({ url: `${site.url}${path}` })),
    ...getPosts().map(post => ({ url: postUrl(post.slug), lastModified: post.date })),
  ];
}
