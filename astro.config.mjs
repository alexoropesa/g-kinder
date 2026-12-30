import { defineConfig } from 'astro/config';
import node from '@astrojs/node';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://kindergarten.alexoropesa.com',
  output: 'static',
  build: {
    inlineStylesheets: 'always',
  },
  adapter: node({
    mode: 'standalone',
  }),
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/api/') && !page.includes('/404') && !page.includes('/home-static'),
      customPages: [
        'https://kindergarten.alexoropesa.com/',
        'https://kindergarten.alexoropesa.com/folleto-luma-kinder.html',
      ],
      lastmod: new Date(),
    }),
  ],
  image: {
    service: {
      entrypoint: 'astro/assets/services/sharp',
    },
  },
  vite: {
    plugins: [tailwindcss()],
    build: {
      cssMinify: true,
    },
  },
});
