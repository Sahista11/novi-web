// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.sahklubkoncar.com',
  trailingSlash: 'always',
  // The whole stylesheet is a few KB, so it ships inside the HTML and nothing blocks the first paint.
  build: { inlineStylesheets: 'always' },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  experimental: {
    // Chromium browsers prerender the hovered link, so the next page opens instantly.
    clientPrerender: true,
  },
  image: { layout: 'constrained', responsiveStyles: true },
  // Own subsets of Fira (Latin + Croatian letters): one small file per weight, no request to Google.
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Fira Sans',
      cssVariable: '--font-fira',
      fallbacks: ['Arial', 'sans-serif'],
      options: {
        variants: [
          { weight: 400, style: 'normal', src: ['./src/assets/fonts/fira-sans-400.woff2'] },
          { weight: 600, style: 'normal', src: ['./src/assets/fonts/fira-sans-600.woff2'] },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Fira Sans Condensed',
      cssVariable: '--font-fira-condensed',
      fallbacks: ['Arial Narrow', 'Arial', 'sans-serif'],
      options: {
        variants: [
          { weight: 400, style: 'normal', src: ['./src/assets/fonts/fira-sans-condensed-400.woff2'] },
          { weight: 500, style: 'normal', src: ['./src/assets/fonts/fira-sans-condensed-500.woff2'] },
        ],
      },
    },
  ],
  integrations: [
    sitemap({ filter: (page) => !/\/(hvala|admin)\//.test(page) }),
  ],
  vite: {
    build: { cssTarget: ['chrome107', 'edge107', 'firefox104', 'safari16', 'ios16'] },
  },
});
