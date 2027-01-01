# fothergill.dev

My portfolio, blog and AI learning journey. Built with Next.js, TypeScript, Tailwind and MDX, and
served by Cloudflare Workers as static files.

## Run it

```sh
npm install
npm run dev        # http://localhost:3000
```

Before opening a pull request:

```sh
npm run lint && npm run typecheck && npm test
npm run build && npm run e2e   # tests the built site in a real browser
```

The first browser test run needs `npx playwright install chromium`.

## Write a post

Add `content/posts/my-post.mdx`. The file name becomes the address, `/blog/my-post/`.

```mdx
---
title: "My post"
date: "2027-01-15"
summary: "One or two sentences, shown in lists and link previews."
tags: [AI]
phase: 1      # optional: lists the post under that phase on the Journey page
draft: true   # optional: only shows up in `npm run dev`
---

Write in Markdown. Live demos work too:

<NextWord start="You can" />
```

A wrong or missing field stops the build and names the file. Share images, the RSS feed and the
sitemap update by themselves. To add a demo, register the component in `src/components/Mdx.tsx`.

## Where things are

| What | Where |
| --- | --- |
| Journey phases | `src/content/journey.ts` |
| Projects and skills | `src/content/` |
| The tiny language model on the home page | `src/lib/language-model.ts` |
| Colours and type | `src/app/globals.css` |

## Pilot and live

Cloudflare builds and hosts two copies of the site, set up in `wrangler.jsonc`:

| Copy | Branch | Address | Deploy command in Cloudflare |
| --- | --- | --- | --- |
| Pilot | `pilot` | pilot.fothergill.dev | `npx wrangler deploy --env pilot` |
| Live | `main` | fothergill.dev | `npx wrangler deploy` |

Push work to `pilot` to try it, then open a pull request to `main` to publish it.

Both use the build command `npm run build`. The pilot is kept out of search engines by
`public/_headers`.
