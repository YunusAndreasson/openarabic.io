import { bindings, defineConfig } from 'cf/config';

// A plain object, never a function: scripts/ship/guard.mjs has to see the one config that every mode deploys.
export default defineConfig({
  worker: {
    // NOT "openarabic-web", this folder's name. Cloudflare's build names a Worker
    // after the package or folder when no config sets one, and openarabic-web was
    // the old admin panel's Worker (deleted 2026-11-08), so this file must exist
    // and keep this name.
    name: 'openarabic-site',

    // No newer than the installed workerd supports, or `astro dev` won't start.
    compatibilityDate: '2026-10-23',

    // AGENTS.md `Prerender or on-demand`: only what a file can't answer. Prerendered pages never run this.
    entrypoint: './src/worker.ts',
    assets: {
      // Assets alone answer a trailing slash with a 307 and ignore the query.
      runWorkerFirst: ['/', '/download-app', '/dictionary/search', '/v', '/_astro/*.mp3', '/word/*/', '/read/*/', '/author/*/', '/category/*/', '/dictionary/*/', '/books/*/'],
    },

    env: {
      ASSETS: bindings.assets(),
      // Page views and store taps: page type, event and day only. docs/decisions/2026-11-01-counters.md.
      COUNTS: bindings.analyticsEngineDataset({ name: 'openarabic_site_counts' }),
    },

    // The owner's go, 2026-11-02. Must stay here: a deploy without it could detach the domain. Under `pnpm ship --production` only.
    domains: ['openarabic.io'],
    workersDev: false,
    previewUrls: false,
  },
});
