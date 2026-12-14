// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import { rehypeFrenchTypography } from './src/lib/typography.mjs';
import pruneUnusedImages from './src/lib/prune-unused-images.mjs';
import comingSoon from './src/lib/coming-soon.mjs';
import { SITE } from './src/site.config.ts';

// SITE_URL and BASE_PATH are set by the deploy workflow.
// GitHub Pages project site: SITE_URL=https://<user>.github.io  BASE_PATH=/<repo>
// Cloudflare Pages or a custom domain: SITE_URL=https://example.com  BASE_PATH=/
const site = process.env.SITE_URL || 'http://localhost:4321';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  output: 'static',
  integrations: [
    mdx(),
    pruneUnusedImages(),
    // Translations are declared with hreflang tags in each page's <head>.
    // The root redirect page and the 404 page are left out of the sitemap.
    sitemap({
      filter: (page) => page !== new URL(base, site).href && !page.includes('/404'),
    }),
    // Must stay last: replaces the whole output when SITE.comingSoon is true.
    comingSoon({ enabled: SITE.comingSoon, name: SITE.name }),
  ],
  markdown: {
    processor: unified({
      rehypePlugins: [rehypeFrenchTypography],
      remarkRehype: { footnoteLabel: 'Notes', footnoteLabelProperties: { className: ['footnotes-title'] } },
      smartypants: false, // keep the author's quotes and dashes exactly as typed
    }),
  },
});
