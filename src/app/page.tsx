import Link from 'next/link';
import NextWord from '@/components/NextWord';
import { phaseColor, statusLabel } from '@/components/phase-style';
import PostList from '@/components/PostList';
import { phases } from '@/content/journey';
import { projects } from '@/content/projects';
import { skills, type Skill } from '@/content/skills';
import { pageMetadata } from '@/lib/metadata';
import { getPosts, getTrainingText } from '@/lib/posts';
import { site } from '@/lib/site';

export const metadata = pageMetadata({
  title: site.title,
  description: site.description,
  path: '/',
  image: 'home',
});

const skillGroups: { category: Skill['category']; title: string }[] = [
  { category: 'Language', title: 'Languages' },
  { category: 'Framework', title: 'Frameworks' },
  { category: 'Tool', title: 'Tools' },
  { category: 'Cloud', title: 'Cloud' },
  { category: 'Database', title: 'Databases' },
];

const contacts = [
  { label: 'Email', value: site.email, href: `mailto:${site.email}` },
  { label: 'GitHub', value: 'github.com/pfothergill', href: site.github },
  { label: 'LinkedIn', value: 'linkedin.com/in/pfothergill', href: site.linkedin },
];

export default function Home() {
  const featured = projects.filter(project => project.featured);
  const others = projects.filter(project => !project.featured);

  return (
    <div className="wrap space-y-24 pt-12 sm:space-y-32 sm:pt-20">
      <section>
        <h1 className="max-w-[17ch] text-[2.6rem] leading-[1.04] sm:text-6xl lg:text-7xl">
          I went from reading DNA to writing software. Next up: AI.
        </h1>
        <p className="mt-6 max-w-[60ch] text-lg text-muted sm:text-xl">
          I’m Paul, a software engineer in Iowa with a biology degree. I’m spending 2027 learning how
          AI works by building it, and{' '}
          <Link href="/journey/" className="link">
            sharing what I find
          </Link>
          . Here is a very small language model to start with.
        </p>
        <div className="mt-10">
          <NextWord text={getTrainingText()} />
        </div>
      </section>

      <section aria-labelledby="journey">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
          <h2 id="journey" className="section-title">
            Four phases, 26 weeks
          </h2>
          <Link href="/journey/" className="link">
            See the full journey
          </Link>
        </div>
        <ol className="mt-8 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {phases.map(phase => (
            <li key={phase.number} className="border-t-4 pt-4" style={{ borderColor: phaseColor[phase.number] }}>
              <p className="text-base text-muted">{statusLabel[phase.status]}</p>
              <h3 className="mt-1 text-xl leading-snug">{phase.title}</h3>
              <p className="mt-2 text-base text-muted">{phase.question}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="writing">
        <div className="mb-8 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
          <h2 id="writing" className="section-title">
            Latest posts
          </h2>
          <Link href="/blog/" className="link">
            All posts
          </Link>
        </div>
        <PostList posts={getPosts().slice(0, 3)} heading="h3" />
      </section>

      <section id="projects">
        <h2 className="section-title">Projects</h2>
        <div className="mt-8 grid gap-10 md:grid-cols-3 md:gap-8">
          {featured.map(project => (
            <article key={project.id}>
              <h3 className="text-xl">
                <a href={project.githubUrl} className="hover:underline">
                  {project.title}
                </a>
              </h3>
              <p className="mt-2 text-muted">{project.description}</p>
              <p className="mt-3 text-base">{project.tags.join(', ')}</p>
            </article>
          ))}
        </div>
        <ul className="mt-12 divide-y divide-line border-y border-line">
          {others.map(project => (
            <li key={project.id} className="grid gap-x-8 gap-y-1 py-4 sm:grid-cols-[14rem_1fr]">
              <a href={project.githubUrl} className="font-bold hover:underline">
                {project.title}
              </a>
              <p className="text-muted">{project.description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="about" className="grid gap-10 md:grid-cols-[16rem_1fr] md:gap-14">
        <img
          src="/profile.webp"
          alt="Paul Fothergill"
          width={641}
          height={792}
          loading="lazy"
          className="h-auto w-48 self-start rounded-xl md:w-full"
        />
        <div>
          <h2 className="section-title">I turn curiosity into code</h2>
          <div className="mt-5 max-w-[65ch] space-y-4 text-muted">
            <p>
              I’m a software engineer with an unconventional background: a Biology degree from the
              University of Iowa, where I fell in love with programming while automating genomics
              research pipelines. What started as a necessity became a career.
            </p>
            <p>
              Currently working at Principal Financial Group, I build reliable software that helps
              real people. I’m particularly passionate about automation, data pipelines and developer
              tooling, and anything else that makes other engineers’ lives easier.
            </p>
            <p>
              When I’m not writing code, I’m probably reading about it, tinkering with side projects,
              or thinking about how computational biology is going to reshape medicine.
            </p>
          </div>
        </div>
      </section>

      <section id="skills">
        <h2 className="section-title">Skills</h2>
        <dl className="mt-8 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map(({ category, title }) => (
            <div key={category}>
              <dt className="font-display text-xl font-bold">{title}</dt>
              <dd className="mt-2">
                <ul className="divide-y divide-line">
                  {skills
                    .filter(skill => skill.category === category)
                    .map(skill => (
                      <li key={skill.name} className="flex justify-between gap-4 py-1.5">
                        {skill.name}
                        <span className="text-muted">{skill.level}</span>
                      </li>
                    ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="contact">
        <h2 className="section-title">Let’s connect</h2>
        <p className="mt-4 max-w-[60ch] text-muted">
          Whether you have a project in mind, a question, or just want to say hi, my inbox is always
          open. I’m based in Iowa and open to remote opportunities.
        </p>
        <dl className="mt-6 space-y-2">
          {contacts.map(({ label, value, href }) => (
            <div key={label} className="flex flex-wrap gap-x-4">
              <dt className="w-20 text-muted">{label}</dt>
              <dd>
                <a href={href} className="link">
                  {value}
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
