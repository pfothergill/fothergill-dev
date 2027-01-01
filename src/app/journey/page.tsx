import Link from 'next/link';
import { phaseColor, statusLabel } from '@/components/phase-style';
import { phases } from '@/content/journey';
import { pageMetadata } from '@/lib/metadata';
import { site } from '@/lib/site';
import { getPosts } from '@/lib/posts';

export const metadata = pageMetadata({
  title: 'Learning how AI works, in public',
  description:
    'A web developer’s 26-week plan to understand AI by building it, from a tiny language model to a finished app.',
  path: '/journey/',
  image: 'journey',
});

export default function Journey() {
  const posts = getPosts();

  return (
    <div className="wrap pt-12 sm:pt-20">
      <h1 className="max-w-[18ch] text-4xl leading-[1.06] sm:text-6xl">Learning how AI works, in public</h1>
      <p className="mt-6 max-w-[62ch] text-lg text-muted">
        I want to get more out of AI, and to understand what is going on underneath. So I’m setting
        aside five hours a week for 26 weeks. Each phase starts with a question, ends with something
        I built, and gets a write-up here, including the parts that didn’t work.
      </p>

      <ol className="mt-16 space-y-16">
        {phases.map(phase => {
          const related = posts.filter(post => post.phase === phase.number);
          return (
            <li
              key={phase.number}
              id={`phase-${phase.number}`}
              className="grid gap-x-10 gap-y-5 border-t-4 pt-5 md:grid-cols-[13rem_1fr]"
              style={{ borderColor: phaseColor[phase.number] }}
            >
              <div>
                <p className="font-bold" style={{ color: phaseColor[phase.number] }}>
                  Phase {phase.number}: {statusLabel[phase.status].toLowerCase()}
                </p>
                <p className="text-base text-muted">{phase.dates}</p>
              </div>
              <div>
                <h2 className="text-2xl sm:text-3xl">{phase.title}</h2>
                <p className="mt-2 text-lg">{phase.question}</p>
                <dl className="mt-6 space-y-3">
                  {[
                    { label: 'Learn', value: phase.learn },
                    { label: 'Build', value: phase.build, href: phase.buildUrl },
                    { label: 'Done when', value: phase.doneWhen },
                  ].map(({ label, value, href }) => (
                    <div key={label} className="grid gap-x-4 sm:grid-cols-[6rem_1fr]">
                      <dt className="font-bold">{label}</dt>
                      <dd className="max-w-[58ch] text-muted">
                        {href ? (
                          <a href={href} className="link">
                            {value}
                          </a>
                        ) : (
                          value
                        )}
                      </dd>
                    </div>
                  ))}
                  {related.length > 0 && (
                    <div className="grid gap-x-4 sm:grid-cols-[6rem_1fr]">
                      <dt className="font-bold">Posts</dt>
                      <dd>
                        <ul>
                          {related.map(post => (
                            <li key={post.slug}>
                              <Link href={`/blog/${post.slug}/`} className="link">
                                {post.title}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </dd>
                    </div>
                  )}
                </dl>
              </div>
            </li>
          );
        })}
      </ol>

      <p className="mt-20 max-w-[62ch] text-muted">
        To follow along, use the{' '}
        <a href="/feed.xml" className="link">
          RSS feed
        </a>{' '}
        or find me on{' '}
        <a href={site.linkedin} className="link">
          LinkedIn
        </a>
        . If I get something wrong, please tell me.
      </p>
    </div>
  );
}
