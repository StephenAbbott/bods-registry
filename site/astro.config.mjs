// @ts-check
import { defineConfig } from 'astro/config';
import { rewriteRepoLinks } from './src/lib/rewrite-links.mjs';

// The site is a GitHub Pages project site: https://stephenabbott.github.io/bods-registry/
// SITE_URL / SITE_BASE let a fork or a custom domain build without editing this file.
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://stephenabbott.github.io',
  base: process.env.SITE_BASE ?? '/bods-registry',
  trailingSlash: 'always',
  markdown: {
    rehypePlugins: [rewriteRepoLinks],
    shikiConfig: { theme: 'github-light' },
  },
});
