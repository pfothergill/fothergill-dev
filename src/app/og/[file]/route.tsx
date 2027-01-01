import fs from 'node:fs/promises';
import path from 'node:path';
import { ImageResponse } from 'next/og';
import { getPosts } from '@/lib/posts';
import { site } from '@/lib/site';

// The image people see when a link is shared. Next's built-in opengraph-image
// file has no .png ending once exported, and GitHub Pages needs one to send the
// right file type, so the images are made here instead.
export const dynamic = 'force-static';
export const dynamicParams = false;

const COLORS = ['#14774a', '#1f5cc4', '#8f5b00', '#bb3430'];

function getTitles(): Record<string, string> {
  return {
    home: 'I went from reading DNA to writing software. Next up: AI.',
    journey: 'Learning how AI works, in public',
    blog: 'Posts on AI, software and biology',
    ...Object.fromEntries(getPosts().map(post => [post.slug, post.title])),
  };
}

export function generateStaticParams() {
  return Object.keys(getTitles()).map(name => ({ file: `${name}.png` }));
}

export async function GET(_request: Request, { params }: RouteContext<'/og/[file]'>) {
  const { file } = await params;
  const title = getTitles()[file.replace(/\.png$/, '')];
  const font = await fs.readFile(path.join(process.cwd(), 'src/assets/bricolage-grotesque-700.ttf'));

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          background: '#f5f8f7',
          color: '#12211c',
          fontFamily: 'Bricolage',
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px 16px' }}>
          {title.split(' ').map((word, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                fontSize: title.length > 48 ? 66 : 82,
                lineHeight: 1.12,
                padding: '0 12px',
                borderRadius: 10,
                color: COLORS[i % 4],
                background: `${COLORS[i % 4]}1c`,
              }}
            >
              {word}
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 34 }}>
          <div style={{ display: 'flex' }}>{site.name}</div>
          <div style={{ display: 'flex', color: '#4f625b' }}>fothergill.dev</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts: [{ name: 'Bricolage', data: font, weight: 700 }] },
  );
}
