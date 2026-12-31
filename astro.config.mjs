import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://astrolabs704-beep.github.io',
  output: 'static',
  redirects: {
    '/giveaway/': '/new-year-sale/#free-offers',
    '/deals/': '/new-year-sale/#discounted-offers',
    '/apps/': '/#apps',
  },
  integrations: [sitemap({
    filter: (url) => !['/giveaway/', '/deals/', '/apps/'].includes(new URL(url).pathname),
  })],
  build: { format: 'directory' }
});
