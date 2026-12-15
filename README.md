# My Wallet Details

A small Next.js app to share **MFS** and **bank** payment details. The public page is server-rendered; wallet data is stored in the browser (`localStorage`) so you can add or remove entries from the admin view without a database.

**Live wallet list** is stored on the server (Vercel Blob in production, `data/wallet-store.json` locally). Every browser loads the same list from `GET /api/wallets`. Admin add/delete updates that shared store.

## Features

- **Public route (`/`)** — centered card with wallet tabs on the side and details on the right
- **MFS** — holder name and mobile number with one-click copy
- **Bank** — account number, name, branch, optional sub-branch and routing number (all copyable)
- **SSR** — home page renders on the server with seeded wallet data
- **Client storage** — `localStorage` key `my-wallet-details-store`, versioned store shape
- **Admin (`/login` → `/`)** — server-checked credentials via environment variables; after login you stay on the public route with add/delete controls
- **API routes** — seed payload, wallet validation, delete validation, and login (`/api/wallets`, `/api/auth/login`)
- **UX** — Fraunces + DM Sans, skeleton loader, Sonner toasts on copy/submit/delete

## Environment variables

Copy `.env.example` to `.env.local` and set admin credentials (server-only, not committed):

```bash
cp .env.example .env.local
```

| Variable | Description |
|----------|-------------|
| `ADMIN_USERNAME` | Admin login username |
| `ADMIN_PASSWORD` | Admin login password |

On Vercel or another host, add the same variables in the project settings. Restart `npm run dev` after changing `.env.local`.

Admin session is stored in `sessionStorage` for the current browser tab only.

## Project structure

```
src/
  app/
    page.tsx                 # Public SSR page
    login/page.tsx           # Admin login (hidden entry)
    admin/page.tsx           # Redirects to /
    api/wallets/route.ts     # Seed GET, validate POST/DELETE
    api/auth/login/route.ts  # Login validation
  components/
    wallet/                  # Sidebar, details, form, skeleton
    admin/                   # Login, guard, logout
    ui/                      # Copy field
    providers/               # Toaster
  hooks/                     # Wallet store, clipboard
  lib/
    data/seed-wallets.ts     # SSR seed (edit locally for defaults)
    storage/wallet-storage.ts
    server/admin-auth.ts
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

Push this repo to GitHub. CI can run lint and production build on push/PR (see `.github/workflows/ci.yml` when enabled).

### Vercel (recommended for Next.js)

**Production:** https://my-wallet-details.vercel.app  
**Project:** [rahatkabir04s-projects / my-wallet-details](https://vercel.com/rahatkabir04s-projects/my-wallet-details)

The project is linked locally via the Vercel CLI. `ADMIN_USERNAME` and `ADMIN_PASSWORD` are set in the Vercel project for Production, Preview, and Development.

To enable deploys on every push, connect the GitHub repo in the Vercel project (**Settings → Git**) after authorizing the [Vercel GitHub app](https://github.com/apps/vercel) for `rahatkabir007/my-wallet-details`.

If the production URL asks you to sign in, turn off or relax **Deployment Protection** for Production in the Vercel project settings.

API routes and SSR work on Vercel. Wallet changes still live in each visitor's `localStorage`.

## Tech stack

- Next.js 16 (App Router, TypeScript)
- Tailwind CSS 4
- Sonner, Lucide React

## License

Private / personal use.