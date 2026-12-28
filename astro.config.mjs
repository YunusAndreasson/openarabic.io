import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import { generated } from './src/integrations/generated.mjs';
import { translarePreview } from './src/preview/integration.mjs';

// The Worker name lives in cloudflare.config.ts and is proved in the built config by `pnpm ship`.
export default defineConfig({
  site: 'https://openarabic.io',
  // The floating dev toolbar reads as a broken element on the page.
  devToolbar: { enabled: false },
  trailingSlash: 'never',
  // Styles go inside the page. As files they cost a round trip before anything could be drawn: 200 to 300 ms on a slow phone,
  // measured in docs/decisions/2026-12-23-content-pass.md.
  build: { format: 'file', inlineStylesheets: 'always' },
  session: false,
  // Only `pnpm ship --production` sets this. Everything else is a noindexed preview.
  // Current browsers only: 'esnext' ships the CSS and script as written, with no fallback for older ones.
  // Not Vite's default CSS minifier: Lightning CSS 1.33 folds `animation-timeline` into `animation`, which no browser reads,
  // so every scroll effect works in dev and is gone from the build.
  vite: { define: { __OA_PRODUCTION__: JSON.stringify(process.env.OPENARABIC_PRODUCTION === '1') }, build: { target: 'esnext', cssTarget: 'esnext', cssMinify: 'esbuild' } },
  // 'server' only so the adapter builds src/worker.ts. The integration prerenders every page: no on-demand page exists.
  output: 'server',
  // translarePreview adds /preview under `astro dev` only: translare's draft chapters, never built or shipped.
  integrations: [generated(), translarePreview()],
  // imageService 'compile': images are resized into the build, so no Cloudflare Images binding.
  adapter: cloudflare({ imageService: 'compile', prerenderEnvironment: 'node' }),
});
