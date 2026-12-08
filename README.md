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

Live op https://www.finbaken.nl (Cloudflare Pages-project `finbaken-website`, ook bereikbaar via https://finbaken-website.pages.dev). Elke push naar `main` wordt automatisch gepubliceerd.

## Structuur

- `src/data/site.ts` – bedrijfsgegevens (adres, telefoon) en menu
- `src/components/` – de secties van de homepage
- `src/layouts/Basis.astro` – HTML-kop, header en footer
- `src/styles/global.css` – kleuren, lettertypen en knoppen
- `public/` – logo, favicon, `_headers` voor Cloudflare, `robots.txt`

Lettertypen (Poppins en Source Sans 3) worden zelf gehost via Fontsource, dus er gaat geen verkeer naar Google Fonts.
