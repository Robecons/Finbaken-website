// @ts-check
import { defineConfig } from 'astro/config';

// Statische site, klaar voor Cloudflare Pages (build: `npm run build`, map: `dist`).
export default defineConfig({
  site: 'https://www.finbaken.nl',
  output: 'static',
});
