import Link from 'next/link';
import { formatDate, type Post } from '@/lib/posts';

export default function PostList({ posts, heading: Heading = 'h2' }: { posts: Post[]; heading?: 'h2' | 'h3' }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {posts.map(post => (
        <li key={post.slug} className="grid gap-x-8 gap-y-1 py-6 sm:grid-cols-[10rem_1fr]">
          <p className="text-base text-muted sm:pt-0.5">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
          </p>
          <div>
            <Heading className="text-xl">
              <Link href={`/blog/${post.slug}/`} className="hover:underline">
                {post.title}
              </Link>
            </Heading>
            <p className="mt-1 max-w-[62ch] text-muted">{post.summary}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
