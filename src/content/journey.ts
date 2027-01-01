export interface Phase {
  number: 1 | 2 | 3 | 4;
  title: string;
  dates: string;
  status: 'done' | 'now' | 'next';
  question: string;
  learn: string;
  build: string;
  /** Link to the code once it is public. */
  buildUrl?: string;
  doneWhen: string;
}

export const phases: Phase[] = [
  {
    number: 1,
    title: 'How language models work',
    dates: 'January to mid-February 2027',
    status: 'now',
    question: 'What happens between my prompt and the next word?',
    learn: 'Tokens, training loss and attention, by coding along with Andrej Karpathy’s Zero to Hero.',
    build: 'A tiny language model in Python, trained from scratch.',
    doneWhen: 'I can explain all three to a colleague without notes.',
  },
  {
    number: 2,
    title: 'Use AI like an expert',
    dates: 'Mid-February to March 2027',
    status: 'next',
    question: 'How do I know an AI tool did the job right?',
    learn: 'Claude Code, the Claude API and the Model Context Protocol.',
    build: 'A TypeScript agent that does one real chore, with a test suite that scores it.',
    doneWhen: 'A change I made raises the score, and I can say why.',
  },
  {
    number: 3,
    title: 'Shape a model',
    dates: 'April to early May 2027',
    status: 'next',
    question: 'When is training a model better than prompting one?',
    learn: 'Fine-tuning and post-training, with Hugging Face’s free courses.',
    build: 'A small open model tuned for one narrow task, measured against a well-prompted one.',
    doneWhen: 'There is a fair comparison that anyone can rerun.',
  },
  {
    number: 4,
    title: 'Put it together',
    dates: 'Mid-May to early July 2027',
    status: 'next',
    question: 'What can I build now that I couldn’t in January?',
    learn: 'Whatever the first three phases showed I was missing.',
    build: 'A web app that shows, step by step, what an AI agent did and where it failed.',
    doneWhen: 'The demo, the code and the write-up are all public.',
  },
];
