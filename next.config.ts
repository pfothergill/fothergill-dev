import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // GitHub Pages only serves files, so every page is built ahead of time into ./dist.
  output: 'export',
  distDir: 'dist', // The folder the deploy workflow uploads.
  // Writes /blog/post/index.html, which GitHub Pages serves with a normal 200 response.
  trailingSlash: true,
};

export default nextConfig;
