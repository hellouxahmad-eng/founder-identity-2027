import { defineConfig, loadEnv, type Plugin } from 'vite';
import { CONFIG } from './src/config';

/** Fills the social tags from src/config.ts and writes robots.txt and sitemap.xml at build time. */
function seo(siteUrl: string): Plugin {
  const site = siteUrl.replace(/\/$/, '');
  return {
    name: 'founder-identity-seo',
    transformIndexHtml: { order: 'pre', handler: html => (site ? html : html.replace(/^.*rel="canonical".*\n/m, '').replace(/^.*property="og:url".*\n/m, '')).replace(/__SITE__/g, site).replace(/__HANDLE__/g, CONFIG.CREATOR_X_HANDLE) },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: `User-agent: *\nAllow: /\n${site ? `Sitemap: ${site}/sitemap.xml\n` : ''}` });
      if (site) this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${site}/</loc><changefreq>monthly</changefreq><priority>1.0</priority></url>\n</urlset>\n` });
    },
  };
}
export default defineConfig(({ mode }) => ({ plugins: [seo(loadEnv(mode, '.', 'VITE_').VITE_WEBSITE_URL || CONFIG.WEBSITE_URL)], build: { target: 'es2020', assetsInlineLimit: 0 } }));
