import PostList from '@/components/PostList';
import { pageMetadata } from '@/lib/metadata';
import { getPosts } from '@/lib/posts';

export const metadata = pageMetadata({
  title: 'Blog',
  description: 'Posts on AI, software engineering, bioinformatics and automation.',
  path: '/blog/',
  image: 'blog',
});

export default function Blog() {
  return (
    <div className="wrap pt-12 sm:pt-20">
      <h1 className="text-4xl sm:text-6xl">Blog</h1>
      <p className="mt-5 mb-12 max-w-[60ch] text-lg text-muted">
        AI, software engineering, bioinformatics and automation.
      </p>
      <PostList posts={getPosts()} />
    </div>
  );
}
