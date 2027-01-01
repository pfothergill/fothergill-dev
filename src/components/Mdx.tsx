import { evaluate } from '@mdx-js/mdx';
import rehypeShiki from '@shikijs/rehype';
import * as runtime from 'react/jsx-runtime';
import remarkGfm from 'remark-gfm';
import { getTrainingText } from '@/lib/posts';
import NextWord from './NextWord';

// Components a post can use without importing them. Add new demos here.
const components = {
  NextWord: (props: { start?: string; text?: string }) => (
    <NextWord start={props.start} text={props.text ?? getTrainingText()} />
  ),
};

export default async function Mdx({ source }: { source: string }) {
  const { default: Content } = await evaluate(source, {
    ...runtime,
    remarkPlugins: [remarkGfm],
    rehypePlugins: [
      [rehypeShiki, { themes: { light: 'github-light-high-contrast', dark: 'github-dark-high-contrast' } }],
    ],
  });
  return <Content components={components} />;
}
