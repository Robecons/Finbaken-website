# Finbaken website

Statische website van Finbaken, gebouwd met [Astro](https://astro.build) en bedoeld voor Cloudflare Pages.

## Lokaal werken

```sh
npm install
npm run dev      # ontwikkelserver op http://localhost:4321
npm run build    # bouwt de site naar ./dist
npm run preview  # bekijk de gebouwde site
```

## Cloudflare Pages

| Instelling        | Waarde           |
| ----------------- | ---------------- |
| Framework preset  | Astro            |
| Build command     | `npm run build`  |
| Output directory  | `dist`           |
| Node-versie       | 22 (zie `.nvmrc`) |

Zet na het koppelen van het domein `site` in `astro.config.mjs` op de definitieve URL.

## Structuur

- `src/data/site.ts` – bedrijfsgegevens (adres, telefoon) en menu
- `src/components/` – de secties van de homepage
- `src/layouts/Basis.astro` – HTML-kop, header en footer
- `src/styles/global.css` – kleuren, lettertypen en knoppen
- `public/` – logo, favicon, `_headers` voor Cloudflare, `robots.txt`

Lettertypen (Poppins en Source Sans 3) worden zelf gehost via Fontsource, dus er gaat geen verkeer naar Google Fonts.
