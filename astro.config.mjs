import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// The site is served from the root of kanjitutor.ch. The workflow passes both.
const site = process.env.SITE_URL || 'https://kanjitutor.ch';
const base = process.env.SITE_BASE || '/';

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
  // English at the root, French under /fr/, Spanish under /es/: the app's three languages.
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'fr', 'es'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      filter: (page) => !/\/404\/?$/.test(page),
      i18n: { defaultLocale: 'en', locales: { en: 'en', fr: 'fr', es: 'es' } },
    }),
  ],
});
