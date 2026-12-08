// @ts-check
import { defineConfig } from 'astro/config';

// Statische site, klaar voor Cloudflare Pages (build: `npm run build`, map: `dist`).
// Zet `site` op het definitieve domein zodra dat bekend is, bv. 'https://www.finbaken.nl'.
export default defineConfig({
  output: 'static',
});
