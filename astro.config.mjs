// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://ayush987goyal.dev',
  trailingSlash: 'never',
  integrations: [mdx(), sitemap()],
  build: {
    inlineStylesheets: 'always',
  },
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
  vite: {
    build: {
      // Never base64-inline .woff2 fonts into render-blocking CSS, while preserving
      // Astro's default 4 KB inlining for small per-page CSS/JS chunks.
      assetsInlineLimit: (filePath) => (filePath.endsWith('.woff2') ? false : undefined),
    },
  },
});
