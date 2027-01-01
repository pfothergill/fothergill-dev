import { site } from '@/lib/site';

const links = [
  { href: site.github, label: 'GitHub' },
  { href: site.linkedin, label: 'LinkedIn' },
  { href: `mailto:${site.email}`, label: 'Email' },
  { href: '/feed.xml', label: 'RSS' },
];

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-8 text-base text-muted">
        <p>
          © {new Date().getFullYear()} {site.name}. Built with Next.js, and{' '}
          <a className="link" href={site.repo}>
            the code is public
          </a>
          .
        </p>
        <ul className="flex flex-wrap gap-x-5">
          {links.map(({ href, label }) => (
            <li key={label}>
              <a href={href} className="inline-block py-1 hover:text-ink">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
