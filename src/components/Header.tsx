import Link from 'next/link';
import ThemeToggle from './ThemeToggle';

const links = [
  { href: '/journey/', label: 'Journey' },
  { href: '/blog/', label: 'Blog' },
  { href: '/#projects', label: 'Projects' },
  { href: '/#about', label: 'About' },
];

export default function Header() {
  return (
    <header className="sm:sticky sm:top-0 z-40 border-b border-line bg-page">
      <div className="wrap flex min-h-16 flex-wrap items-center justify-between gap-x-6 py-2">
        <Link href="/" className="font-display text-lg font-bold tracking-tight">
          Paul Fothergill
        </Link>
        <div className="flex items-center gap-1 max-sm:-mx-2 max-sm:w-[calc(100%+1rem)] max-sm:justify-between">
          <nav aria-label="Main" className="flex">
            {links.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="rounded px-2 py-2 text-base text-muted hover:text-ink sm:px-3"
              >
                {label}
              </Link>
            ))}
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
