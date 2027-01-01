import type { Metadata } from 'next';
import { site } from './site';

interface PageInfo {
  title: string;
  description: string;
  path: string;
  /** File name of the share image in /og, without .png. */
  image: string;
  publishedTime?: string;
}

/** The tags LinkedIn, Slack and search engines read to describe a page. */
export function pageMetadata({ title, description, path, image, publishedTime }: PageInfo): Metadata {
  const shared = {
    title,
    description,
    url: path,
    siteName: site.name,
    images: [{ url: `/og/${image}.png`, width: 1200, height: 630, alt: title }],
  };

  return {
    title: path === '/' ? { absolute: title } : title,
    description,
    alternates: { canonical: path, types: { 'application/rss+xml': '/feed.xml' } },
    openGraph: publishedTime
      ? { ...shared, type: 'article', publishedTime, authors: [site.name] }
      : { ...shared, type: 'website' },
    twitter: { card: 'summary_large_image' },
  };
}
