# Bechedaw.com: Client

A community marketplace where people buy and sell pre-owned goods. This is the Next.js front end.

**Live URL:** _add after deployment_ · **Server repository:** _add link_

## Test accounts
| Role | Email | Password |
|---|---|---|
| Admin | admin@bechedaw.com | _the server's SEED_PASSWORD_ |
| User | user@bechedaw.com | _same_ |
| Seller | seller@bechedaw.com | _same_ |

## Key features
- Buyer, seller and admin dashboards with charts
- Search, filters, sorting and pagination handled by the API
- SSLCommerz checkout, order timeline and printable receipt
- Seller applications, listing approval, reviews, wishlist and notifications
- Bechedaw Assistant, an AI chat that links to real listings

## npm packages
next, react, react-dom, better-auth, tailwindcss, daisyui, motion, recharts, sonner, react-icons, typescript

## Run locally
Start the server first (port 5000), then:

    npm install
    cp .env.example .env.local
    npm run dev

Open http://localhost:3000.

## Deploy (Vercel)
1. Import this repository.
2. Set `API_URL` to the live server URL (no trailing slash). Set it before building.
3. On the server, set `CLIENT_URL` and `BETTER_AUTH_URL` to this site's URL, then redeploy it.
