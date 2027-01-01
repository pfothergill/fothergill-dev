export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  /** The code. Clicking the card opens this, so the repository must be public. */
  url: string;
  /** The running project, shown as a separate link on the card. */
  liveUrl?: string;
}

export const projects: Project[] = [
  {
    id: 'dispatch',
    title: 'The Dudes and Dads Dispatch',
    description:
      'A weekly newsletter site for my fantasy football league. Each issue predicts every game, and league members sign in to pick against it and climb the season standings.',
    tags: ['JavaScript', 'HTML', 'CSS', 'Cloudflare Pages'],
    url: 'https://github.com/pfothergill/dispatch-fothergill-dev',
    liveUrl: 'https://dispatch.fothergill.dev',
  },
  {
    id: 'website',
    title: 'This website',
    description:
      'A fast static site with a small language model that runs in your browser, posts written in MDX, and automated accessibility tests on desktop and phone layouts.',
    tags: ['TypeScript', 'React', 'Next.js', 'Tailwind CSS', 'Cloudflare Workers'],
    url: 'https://github.com/pfothergill/fothergill-dev',
  },
  {
    id: 'mcclintock',
    title: 'McClintock Pipeline',
    description:
      'A meta-pipeline that identifies transposable element (TE) insertions using next-generation sequencing data. Integrates multiple TE detection tools for comprehensive, reproducible genomic analysis.',
    tags: ['Shell', 'Python', 'Bioinformatics', 'Genomics', 'Linux'],
    url: 'https://github.com/pfothergill/mcclintock',
  },
  {
    id: 'mcclintock-figure',
    title: 'McClintock Figure Recreation',
    description:
      'Programmatic recreation of Figure 5 from the McClintock publication using pipeline output data. Demonstrates data visualization techniques for genomic transposable element analysis results.',
    tags: ['JavaScript', 'Data Visualization', 'Bioinformatics', 'Research'],
    url: 'https://github.com/pfothergill/McClintock-Pipeline-Figure-5-Recreation',
  },
  {
    id: 'ciphers-and-codes',
    title: 'Ciphers & Codes in Python',
    description:
      'An exploration of classic cipher techniques — Caesar, Vigenère, ROT13, and more — all implemented from scratch in Python 3. Great for learning cryptographic fundamentals.',
    tags: ['Python', 'Cryptography', 'Algorithms'],
    url: 'https://github.com/pfothergill/ciphers-and-codes-using-python',
  },
  {
    id: 'git-workshop',
    title: 'Git & GitHub Workshop',
    description:
      'A hands-on educational resource developed for a University of Iowa workshop. Walks students through branching, merging, pull requests, and collaborative development workflows.',
    tags: ['Git', 'GitHub', 'Education', 'Documentation'],
    url: 'https://github.com/pfothergill/git_workshop',
  },
];
