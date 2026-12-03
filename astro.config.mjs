import { defineConfig } from 'astro/config';
// scopedStyleStrategy 'where': component styles add no extra specificity, so a site's own site.css
// (placed after them, at the top of <body>) can override them without !important.
// AMD_OUT_DIR: a private build folder (and Vite cache) per site, so two fix agents can build + QA at the same time.
const out = process.env.AMD_OUT_DIR;
export default defineConfig({ build: { inlineStylesheets: 'auto' }, compressHTML: true, scopedStyleStrategy: 'where',
  ...(out ? { outDir: out, cacheDir: `./node_modules/.astro-${out.replace(/[^\w-]/g, '_')}` } : {}) });
