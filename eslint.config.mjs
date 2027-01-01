import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // next/image needs a server to resize images, which a static export doesn't have.
    rules: { '@next/next/no-img-element': 'off' },
  },
  globalIgnores(['.wrangler/**', '.next/**', 'dist/**', 'next-env.d.ts', 'playwright-report/**', 'test-results/**']),
]);
