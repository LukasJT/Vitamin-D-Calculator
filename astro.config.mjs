// @ts-check
import { defineConfig } from 'astro/config';

import { writeFile } from 'node:fs/promises';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

const site = 'https://vitamindcalculator.net';

export default defineConfig({
  site,
  trailingSlash: 'always',
  integrations: [
    react(),
    {
      name: 'xml-sitemap',
      hooks: {
        'astro:build:done': async ({ dir, pages }) => {
          const locations = pages
            .map(({ pathname }) => new URL(pathname, site))
            .filter(({ pathname }) => !['/404/', '/404', '/404.html'].includes(pathname))
            .map((url) => `  <url><loc>${url.href.replaceAll('&', '&amp;')}</loc></url>`)
            .sort();
          await writeFile(new URL('sitemap.xml', dir), [
            '<?xml version="1.0" encoding="UTF-8"?>',
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
            ...locations,
            '</urlset>',
            '',
          ].join('\n'));
        },
      },
    },
  ],

  vite: {
    plugins: [tailwindcss()]
  }
});