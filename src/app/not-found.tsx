import Link from 'next/link';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <div className="wrap pt-20">
      <h1 className="text-4xl sm:text-5xl">This page doesn’t exist</h1>
      <p className="mt-4 text-muted">
        It may have moved. Try the{' '}
        <Link href="/blog/" className="link">
          blog
        </Link>{' '}
        or the{' '}
        <Link href="/" className="link">
          home page
        </Link>
        .
      </p>
    </div>
  );
}
