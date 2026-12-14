// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// TODO: replace with the real production domain before launch.
const SITE = 'https://www.example.ae';

export default defineConfig({
  site: SITE,
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [
    sitemap({
      // Ad landing pages, thank-you and internal review pages are noindex — keep them out.
      filter: (page) => !page.includes('/lp/') && !page.includes('/thank-you') && !page.includes('/logos'),
      // Emits <xhtml:link hreflang> pairs for each EN/AR page.
      i18n: { defaultLocale: 'en', locales: { en: 'en-AE', ar: 'ar-AE' } },
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
