import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const owner = process.env.GITHUB_REPOSITORY_OWNER;
export default defineConfig({
  site: owner ? `https://${owner}.github.io` : 'https://astrolabs.example',
  output: 'static',
  integrations: [sitemap()],
  build: { format: 'directory' }
});
