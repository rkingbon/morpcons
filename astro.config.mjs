// @ts-check
import { defineConfig, envField } from 'astro/config';
import node from '@astrojs/node';
import react from '@astrojs/react';
import vue from '@astrojs/vue';
import { privateCatalogPaths, siteCatalog } from './scripts/site-catalog.mjs';

const SITE = process.env.PUBLIC_SITE_URL || 'http://localhost:4321';
const siteHostname = new URL(SITE).hostname;
const allowedHostnames = siteHostname === 'localhost' ? ['localhost', '127.0.0.1'] : [siteHostname];

// Public pages are prerendered. The Library and protected APIs run on the Node server.
export default defineConfig({
  site: SITE,
  output: 'static',
  adapter: node({ mode: 'standalone' }),
  integrations: [react(), vue()],
  vite: {
    plugins: [siteCatalog()],
    server: {
      fs: {
        deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/src/lib/server/**',
          '**/src/lib/registry-data.ts', '**/release/private/**', ...privateCatalogPaths],
      },
    },
  },
  security: { checkOrigin: true, allowedDomains: allowedHostnames.map((hostname) => ({ hostname })) },
  markdown: { shikiConfig: { theme: 'github-dark-default' } },
  env: {
    schema: {
      // ---- Server-only secrets (read at runtime, never sent to the browser)
      POLAR_ACCESS_TOKEN: envField.string({ context: 'server', access: 'secret', optional: true }),
      POLAR_ORGANIZATION_ID: envField.string({ context: 'server', access: 'secret', optional: true }),
      POLAR_BENEFIT_ID: envField.string({ context: 'server', access: 'secret', optional: true }),
      POLAR_SERVER: envField.enum({ context: 'server', access: 'secret', values: ['sandbox', 'production'], default: 'sandbox' }),
      // Test-only override of the Polar API base URL (e.g. a local mock). Leave unset in production.
      POLAR_API_BASE: envField.string({ context: 'server', access: 'secret', optional: true }),
      SESSION_SECRET: envField.string({ context: 'server', access: 'secret', optional: true }),
      MG_PRIVATE_DIR: envField.string({ context: 'server', access: 'secret', default: 'release/private' }),
      TRUST_PROXY: envField.boolean({ context: 'server', access: 'secret', default: false }),
      // ---- Public build-time values (safe to expose)
      PUBLIC_POLAR_CHECKOUT_PERSONAL_URL: envField.string({ context: 'client', access: 'public', optional: true }),
      PUBLIC_POLAR_CHECKOUT_TEAM_URL: envField.string({ context: 'client', access: 'public', optional: true }),
      PUBLIC_POLAR_PORTAL_URL: envField.string({ context: 'client', access: 'public', optional: true }),
      PUBLIC_PRICE_PERSONAL: envField.string({ context: 'client', access: 'public', optional: true }),
      PUBLIC_PRICE_TEAM: envField.string({ context: 'client', access: 'public', optional: true }),
      PUBLIC_TEAM_SEATS: envField.string({ context: 'client', access: 'public', default: '10' }),
    },
  },
});
