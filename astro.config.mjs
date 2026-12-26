// @ts-check
import { defineConfig } from 'astro/config';

// Absolute URLs (Open Graph image, canonical, hreflang) need the site origin.
// Set SITE_URL, or let Vercel provide its production domain at build time.
const site = process.env.SITE_URL
    ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`);

// https://astro.build/config
export default defineConfig({
    site,
    // Inline the stylesheet: it is small, and it saves a render-blocking request
    // chained behind the HTML.
    build: { inlineStylesheets: 'always' },
    i18n: {
        defaultLocale: 'vi',
        locales: ['vi', 'en'],
        routing: { prefixDefaultLocale: false },
    },
});
