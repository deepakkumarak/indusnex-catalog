# INDUSNEX Machinery Catalogue

A responsive React + Vite demonstration catalogue for industrial machinery. The project is structured so customer identity, theme, product data and contact details can be customised without changing the reusable page components.

## Run locally

1. Install Node.js (LTS recommended).
2. Open this folder in VS Code.
3. Open a terminal in the project folder.
4. Run `npm install`.
5. Run `npm run dev` and open the local URL shown by Vite.
6. Run `npm run build` to verify a production build.

## First configuration changes

- `src/config/siteConfig.js`: company name, descriptor, WhatsApp number, email, phone, location and active theme.
- `src/config/themes.js`: ten curated colour palettes. Set `siteConfig.theme` to one of the keys.
- `src/data/catalog.js`: industry list, machine catalogue, descriptions and per-machine specifications.
- `public/assets/`: replace the included original SVG demonstration illustrations with customer-approved product images, retaining or updating the paths in `catalog.js`.

## Enquiry flow

Customers can add multiple machines to an enquiry list. The list is retained in browser local storage. The enquiry form validates name, email and phone, then opens WhatsApp with a prefilled consolidated message. The customer reviews and sends the message in WhatsApp.

**Important:** Change the demonstration WhatsApp number and contact details before publishing. The current number is a placeholder. Product specifications and legal pages are demonstration content and must be verified/replaced before a production launch.

## Routes

- `/` — Home
- `/industries` and `/industries/:id` — Industry browsing
- `/machinery` and `/machinery/:id` — Machinery catalogue and product detail
- `/enquiry` — Multi-machine enquiry
- `/about`, `/contact`, `/privacy`, `/terms` — Company and information pages

## Reuse model

The current build is a configurable front-end demonstration. It does not include an admin dashboard, database, authentication, CMS or server-side enquiry storage. Customer-specific deployments can be configured by updating the central config/data/assets files. A future content-management layer can be added if customer self-service editing is required.
