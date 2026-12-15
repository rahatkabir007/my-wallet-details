# My Wallet Details

A small Next.js app to share **MFS** (Bkash, Nagad, Rocket) and **bank** payment details. The public page is server-rendered; wallet data is stored in the browser (`localStorage`) so you can add entries from the admin panel without a database.

**Live data** is per browser. The server ships **seed data** for first paint and API reference; after load, `localStorage` is the source of truth.

## Features

- **Public route (`/`)** — centered card with wallet tabs on the side and details on the right
- **MFS** — holder name and mobile number with one-click copy
- **Bank** — account number, name, branch, optional sub-branch and routing number (all copyable)
- **SSR** — home and admin pages render on the server with seeded wallet data
- **Client storage** — `localStorage` key `my-wallet-details-store`, versioned store shape
- **Admin (`/admin/login` → `/`)** — static credentials (frontend session); after login you stay on the public route with an add-wallet form
- **API routes** — validation and seed payload (`GET/POST /api/wallets`, `POST /api/auth/login`)
- **UX** — Fraunces + DM Sans, skeleton loader, Sonner toasts on copy/submit

## Seeded wallets

Preloaded for **Md Rahat Kabir Chowdhury**:

| Name       | Type  | Details |
|-----------|-------|---------|
| Bkash     | MFS   | 01891644265 |
| City Bank | Bank  | 2183102712001 — Shyamoli Branch |
| IFIC Bank | Bank  | 0200066409811 — Khatunganj; Korbaniganj sub-branch |
| UCB       | Bank  | 0523201000656902 — Anderkilla Branch, Ctg |

## Admin access

| Field    | Value |
|----------|--------|
| Username | `rahat` |
| Password | `107xossRahat` |

Session is kept in `sessionStorage` for the current browser tab session only. Credentials are static in the frontend bundle as requested; this is fine for a personal link, not for sensitive production secrets.

## Project structure

```
src/
  app/
    page.tsx                 # Public SSR page
    admin/login/page.tsx     # Admin login
    admin/page.tsx           # Admin dashboard + add form
    api/wallets/route.ts     # Seed GET + validate POST
    api/auth/login/route.ts  # Login validation
  components/
    wallet/                  # Sidebar, details, form, skeleton
    admin/                   # Login, guard, logout
    ui/                      # Copy field
    providers/               # Toaster
  hooks/                     # Wallet store, clipboard
  lib/
    data/seed-wallets.ts     # SSR seed
    storage/wallet-storage.ts
    api/wallet-client.ts
    auth/admin-session.ts
    constants/
  types/wallet.ts
```

## Scripts

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run start
npm run lint
```

## Deploy

### GitHub

Push this repo to GitHub. The included **CI** workflow (`.github/workflows/ci.yml`) runs lint and production build on push/PR.

### Vercel (recommended for Next.js)

1. Import the GitHub repository in [Vercel](https://vercel.com).
2. Use default Next.js settings; deploy.

API routes and SSR work on Vercel. Wallet additions still live in each visitor's `localStorage`.

### GitHub Pages

Next.js needs a Node server for API routes and dynamic SSR. For static hosting only, you would need `output: 'export'` and would lose route handlers—prefer Vercel or similar for this project.

## Tech stack

- Next.js 16 (App Router, TypeScript)
- Tailwind CSS 4
- Sonner, Lucide React

## License

Private / personal use.