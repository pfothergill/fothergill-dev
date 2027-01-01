import { describe, expect, it } from 'vitest';
import { buildFeed } from './feed';
import { formatDate, getPosts, getTrainingText, parsePost } from './posts';

const source = (extra = '') => `---
title: Hello
date: "2027-01-04"
summary: A test & more
tags: [AI]
${extra}
---

Some text.`;

describe('parsePost', () => {
  it('reads the details at the top of a post', () => {
    expect(parsePost('hello', source('phase: 1'))).toMatchObject({
      slug: 'hello', title: 'Hello', date: '2027-01-04', phase: 1, draft: false, minutes: 1,
    });
  });

  it('names the file when something is wrong', () => {
    expect(() => parsePost('hello', source('phase: 9'))).toThrow(/content\/posts\/hello\.mdx/);
    expect(() => parsePost('hello', source('sumary: typo'))).toThrow(/sumary/);
  });
});

it('lists posts newest first', () => {
  const dates = getPosts().map(post => post.date);
  expect(dates).toEqual([...dates].sort().reverse());
});

it('shows the written date in every time zone', () => {
  expect(formatDate('2024-03-20')).toBe('March 20, 2024');
});

it('keeps code and markup out of the training text', () => {
  expect(getTrainingText()).not.toMatch(/```|import |\\|^#/m);
});

it('builds a feed with full links and safe text', () => {
  const feed = buildFeed([parsePost('hello', source())]);
  expect(feed).toContain('<link>https://fothergill.dev/blog/hello/</link>');
  expect(feed).toContain('A test &amp; more');
});
