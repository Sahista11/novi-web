// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.sahklubkoncar.com',
  trailingSlash: 'always',
  // The whole stylesheet is a few KB, so it ships inside the HTML and nothing blocks the first paint.
  build: { inlineStylesheets: 'always' },
  image: { layout: 'constrained', breakpoints: [400, 800, 1200] },
  // One variable file with Latin and Croatian letters covers every weight. No request to Google.
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Schibsted Grotesk',
      cssVariable: '--font',
      fallbacks: ['Arial', 'sans-serif'],
      options: { variants: [{ weight: '400 700', src: ['./src/assets/fonts/schibsted-grotesk.woff2'] }] },
    },
  ],
  integrations: [sitemap({ filter: (page) => !/\/(hvala|admin)\//.test(page) })],
  vite: { build: { cssTarget: ['chrome107', 'edge107', 'firefox104', 'safari16', 'ios16'] } },
});
