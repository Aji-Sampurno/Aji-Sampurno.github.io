import { defineConfig } from 'astro/config';

const site = process.env.SITE_URL || 'https://username.github.io';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'ignore',
  build: {
    assets: '_astro',
  },
});
