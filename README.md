# SinoHealthBridge

A coordination & concierge service site for international patients seeking
advanced medical care in China. Built with **Next.js 16 (App Router) +
TypeScript + Tailwind CSS v4**, designed to deploy on **Vercel**.

## Run locally

```bash
npm install          # first time only (use --registry=https://registry.npmmirror.com in China)
npm run dev          # http://localhost:3000
npm run build        # production build
npm run start        # serve the production build
```

## Project structure

```
src/
  app/               # routes (App Router)
    page.tsx         # home
    why-china/ cost/ treatments/ car-t/ how-it-works/ hospitals/
    visa-travel/ medical-tourism/ about/ contact/ faq/ blog/
    legal/{disclaimer,privacy,terms}/
    sitemap.ts  robots.ts  icon.svg  layout.tsx  globals.css
  components/        # Logo, Header, Footer, Consult, ContactForm
  content/posts/     # blog posts (each post = meta + Body JSX)
  lib/site.ts        # ⚠️ SINGLE SOURCE OF TRUTH for contact + domain
```

## Before launch — fill these in

All contact details and the domain live in **`src/lib/site.ts`**:

- `whatsapp` — full international number, digits only (e.g. `+8613800000000`)
- `email` — real inbox (only works once email is set up on your domain)
- `wechat`, `telegram` — your real IDs
- `domain` — currently `https://sinohealthbridge.com` (matches the domain you register)
- `company` — the legal operator name (used on legal pages)

## Add a blog post

1. Create `src/content/posts/<slug>.tsx` — copy an existing post, edit `meta` + `Body`.
2. Import and add it to the array in `src/content/posts/index.ts`.

## Deploy to Vercel

1. Push this folder to a Git repo (GitHub/GitLab).
2. In Vercel: **Add New Project → import the repo**.
3. Framework auto-detects (Next.js). Build command `next build`, output `.next`.
4. Add your domain in **Settings → Domains**, then point the domain's DNS at Vercel.

> Note: Vercel's dashboard is not reliably reachable from mainland China — use a
> VPN when you need to manage the deployment. The site itself serves overseas
> visitors normally.

## Still TODO (after first patient / later)

- Replace placeholder contact details with real ones (`src/lib/site.ts`).
- Add real photography (hospital, team, patient journeys) — do not use fake stock
  "doctor" images; use official/press photos or your own.
- Sign real hospital partnerships, then add "partner" labeling where accurate.
- Add Arabic / Russian / Spanish localisation after revenue.
- Optional: wire the contact form to a real backend (currently opens a draft
  email via `mailto:`).
