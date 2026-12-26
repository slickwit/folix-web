# Folix Marketing Website (`folix-web`)

Standalone static marketing site for **Folix**, a multi-tenant clinic and service operations platform built for Philippine front desks.

Built with **Astro 7**, **Tailwind CSS v4** (`@tailwindcss/vite`), **React 19** (`client:visible` interactive islands), **`@astrojs/sitemap`**, and **Lucide** icons.

## Commands

Run all commands from the `folix-web` directory using **`pnpm`**:

| Command        | Description                                             |
| :------------- | :------------------------------------------------------ |
| `pnpm install` | Install dependencies from `pnpm-lock.yaml`              |
| `pnpm dev`     | Start local Astro dev server at `http://localhost:4321` |
| `pnpm build`   | Build static production site and sitemap into `./dist/` |
| `pnpm preview` | Preview the `./dist/` production build locally          |
| `pnpm check`   | Run ESLint (`eslint .`) and Prettier format check       |
| `pnpm format`  | Format project files with Prettier                      |

## Configuration & Content Locations

- **Domain, App URLs & Support Contact**:
    - Copy `.env.example` to `.env` (never commit `.env`) and set `PUBLIC_SITE_URL` (marketing domain) and `PUBLIC_APP_URL` (Folix Laravel app origin, e.g. `https://app.folix.com`).
    - Default fallbacks, trial duration (`trialDays`), and Philippine contact details live in `src/config/site.ts`.
    - When changing the final production domain, also update the `Sitemap:` URL in `public/robots.txt`.
- **PHP Pricing Tiers**:
    - Edit monthly/annual PHP amounts, tier descriptions, and feature bullets in `src/data/pricing.ts`.
- **Verticals, Core Features & FAQ**:
    - Vertical tabs and `/for/[slug]` landing pages: `src/data/verticals.ts`
    - Core feature metadata: `src/data/features.ts`
    - FAQ accordion & `FAQPage` JSON-LD source: `src/data/faq.ts`
- **Product Screenshots**:
    - Place anonymized `.webp` screenshots inside `public/images/screenshots/` (`intake-mobile-form.webp`, `walk-in-queue-link.webp`, `qr-studio-desk-card.webp`, `appointments-followup-tracker.webp`, `ph-messaging-panel.webp`, `billing-sc-pwd-ledger.webp`, `receipt-print-light.webp`, `client-profile-alerts-media.webp`, `dental-fdi-tooth-chart.webp`).
    - `src/components/ui/screenshot-frame.astro` automatically switches from its structured fallback UI to the `.webp` image once a file is present on disk.
- **Deployment & Security Headers**:
    - Vercel headers: `vercel.json`
    - Cloudflare Pages headers: `public/_headers`

## Pre-Launch Checklist

- [ ] Set `PUBLIC_SITE_URL` and `PUBLIC_APP_URL` in your hosting provider environment variables (and update `src/config/site.ts` fallbacks + `public/robots.txt` if the final domain differs from `https://folix.com`).
- [ ] Replace placeholder PHP pricing tiers in `src/data/pricing.ts` with finalized commercial rates.
- [ ] Replace all `[COMPANY / LEGAL ENTITY DETAILS]`, `[EFFECTIVE DATE]`, and Data Protection Officer (DPO) placeholders in `src/pages/privacy.astro` and `src/pages/terms.astro`, and update Philippine support phone/email in `src/config/site.ts`.
- [ ] Review or replace `public/og-image.png` (`1200×630`) with final brand social share artwork.
- [ ] Drop real anonymized `.webp` app screenshots into `public/images/screenshots/` and run `pnpm build`.
