# Tabshur | طبشور — Official Website + Admin Dashboard

Bilingual (Arabic-first) website for Tabshur creative studio, built with Next.js 14 (App Router), Tailwind CSS and TypeScript.

## Pages
- `/ar` (default) and `/en` — Home: hero, about, founder message, services, statistics, featured work, clients
- `/{locale}/work` — portfolio with category filter (`?cat=...`)
- `/{locale}/work/[slug]` — project details: client, location, size, duration, services, description, gallery, prev/next
- `/{locale}/media` — YouTube embeds, uploaded videos, Instagram cards
- `/{locale}/contact` — validated form (stored as dashboard messages), contact info, social links, Google Map
- `/admin` — protected dashboard: projects (drafts/publish/featured), services, stats, clients, media, categories, messages inbox, site settings. All fields bilingual, image uploads with preview, delete confirmations, mobile friendly.

## Run locally
```bash
npm install
npm run dev        # http://localhost:3000
```
Admin: `http://localhost:3000/admin` — username `tabshur`, password `tabshur2026` (change before deploying!).

## Change admin credentials
```bash
npm run hash-password -- yourNewPassword
```
Put the printed hash in `ADMIN_PASSWORD_HASH`, set `ADMIN_USERNAME`, and set a long random `AUTH_SECRET`.

⚠️ In `.env` files, escape every `$` in the bcrypt hash as `\$` (Next.js expands `$VAR`). In the Vercel dashboard env UI, paste the hash **without** escaping.

## Content storage
- **Local / VPS:** JSON files in `content/` + uploads in `public/uploads/` (works out of the box).
- **Vercel:** create a Blob store (Storage → Blob) and add its `BLOB_READ_WRITE_TOKEN` env var. Content and uploads are then stored in Vercel Blob automatically; the JSON files in the repo act as the initial seed. Without the token on Vercel, dashboard saves won't persist (serverless filesystem is read-only).

## Deploy to Vercel
1. Push this folder to a GitHub repo.
2. Import the repo in Vercel (framework auto-detected).
3. Add env vars: `ADMIN_USERNAME`, `ADMIN_PASSWORD_HASH`, `AUTH_SECRET`, `BLOB_READ_WRITE_TOKEN`, and optionally `NEXT_PUBLIC_SITE_URL=https://yourdomain.com` (used in sitemap).
4. Deploy. Publishing from the dashboard revalidates all pages instantly.

## Brand system
- Colors: red `#B82132`, clay `#D2665A`, peach `#F2B28C`, blush `#F6DED8`, paper `#FDF9F7`, ink `#231F20`
- Font: The Year of The Camel (thin 300 / bold 700), self-hosted woff2, Arabic + Latin
- Signature element: the chalk-stick pattern (`src/components/ChalkPattern.tsx`), drawn from the brand identity
