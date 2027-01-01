import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Every page is built ahead of time into ./dist.
  output: 'export',
  distDir: 'dist', // The folder named in wrangler.jsonc.
  // Writes /blog/post/index.html, so old links and new ones both reach a real page.
  trailingSlash: true,
};

export default nextConfig;
