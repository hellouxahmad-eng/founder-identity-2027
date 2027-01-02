import { defineConfig, loadEnv } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';
// One self-contained index.html: styles, script and fonts are inlined, so the site is a single static file.
export default defineConfig(({ mode }) => {
  const site = (loadEnv(mode, '.', 'VITE_').VITE_WEBSITE_URL || '').replace(/\/$/, '');
  return { plugins: [viteSingleFile(), { name: 'site-url', transformIndexHtml: { order: 'pre' as const, handler: (h: string) => h.replace(/__SITE__/g, site) } }], build: { assetsInlineLimit: 100000000 } };
});
