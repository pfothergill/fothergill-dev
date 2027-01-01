import Link from 'next/link';
import { notFound } from 'next/navigation';
import Mdx from '@/components/Mdx';
import { phases } from '@/content/journey';
import { pageMetadata } from '@/lib/metadata';
import { formatDate, getPost, getPosts } from '@/lib/posts';

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<'/blog/[slug]'>) {
  const post = getPost((await params).slug);
  if (!post) return {};
  return pageMetadata({
    title: post.title,
    description: post.summary,
    path: `/blog/${post.slug}/`,
    image: post.slug,
    publishedTime: post.date,
  });
}

export default async function BlogPost({ params }: PageProps<'/blog/[slug]'>) {
  const { slug } = await params;
  const posts = getPosts();
  const index = posts.findIndex(post => post.slug === slug);
  if (index === -1) notFound();

  const post = posts[index];
  const phase = phases.find(({ number }) => number === post.phase);
  const neighbours = [
    { label: 'Older', post: posts[index + 1] },
    { label: 'Newer', post: posts[index - 1] },
  ].filter(neighbour => neighbour.post);

  return (
    <div className="wrap pt-12 sm:pt-20">
      <article className="mx-auto max-w-[44rem]">
        <header>
          <h1 className="text-4xl leading-[1.08] sm:text-5xl">{post.title}</h1>
          <p className="mt-5 text-xl leading-snug text-muted">{post.summary}</p>
          <p className="mt-5 text-base text-muted">
            <time dateTime={post.date}>{formatDate(post.date)}</time>, {post.minutes} min read. Filed
            under {post.tags.join(', ')}.
          </p>
          {phase && (
            <p className="mt-2 text-base">
              Part of my AI journey:{' '}
              <Link href={`/journey/#phase-${phase.number}`} className="link">
                {phase.title}
              </Link>
            </p>
          )}
        </header>
        <div className="prose mt-10 border-t border-line pt-10">
          <Mdx source={post.body} />
        </div>
        <nav aria-label="More posts" className="mt-16 grid gap-6 border-t border-line pt-8 sm:grid-cols-2">
          {neighbours.map(({ label, post: neighbour }) => (
            <div key={label} className={label === 'Newer' ? 'sm:col-start-2 sm:text-right' : ''}>
              <p className="text-base text-muted">{label}</p>
              <Link href={`/blog/${neighbour.slug}/`} className="font-bold hover:underline">
                {neighbour.title}
              </Link>
            </div>
          ))}
        </nav>
      </article>
    </div>
  );
}
