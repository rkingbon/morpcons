// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import vue from '@astrojs/vue';
import { siteCatalog } from './scripts/site-catalog.mjs';

const SITE = process.env.PUBLIC_SITE_URL || 'http://localhost:4321';

// Fully static: every page, image and registry file is prerendered.
export default defineConfig({
  site: SITE,
  output: 'static',
  integrations: [react(), vue()],
  // Old pages: the Unique pack was merged into the icon categories, and licensing was removed.
  redirects: { '/library/unique': '/library', '/docs/unique': '/docs/icons', '/license': '/docs/license', '/docs/unlock': '/docs/license', '/library/social': '/library/brands' },
  vite: {
    plugins: [siteCatalog()],
    server: {
      fs: {
        deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**'],
      },
    },
  },
  markdown: { shikiConfig: { theme: 'github-dark-default' } },
});
