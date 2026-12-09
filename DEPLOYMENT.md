# Deployment Guide — EcoLend Circular Hub

## Architecture Overview
- **Database:** Managed PostgreSQL on Render
- **Backend (`api/`):** NestJS Web Service on Render (`Node.js`)
- **Frontend (`client/`):** Static Vite React SPA on Vercel

## 1. Database & Backend Deployment (Render)
1. Create a new **PostgreSQL** instance on Render (`ecolend-db`) and copy its **Internal Database URL**.
2. Create a new **Web Service** on Render connected to `DGathinwa/ecolend-circular-hub`:
   - **Root Directory:** `api`
   - **Build Command:** `npm install && npx prisma generate && npm run build`
   - **Start Command:** `npx prisma migrate deploy && node dist/main.js`
3. Configure **Environment Variables** on Render:
   - `DATABASE_URL`: `<Render PostgreSQL Internal URL>`
   - `JWT_SECRET`: `<strong-random-production-secret>`
   - `FRONTEND_URL`: `https://<your-vercel-domain>.vercel.app`
   - `PORT`: `3000`
4. Once deployed, open the Render **Shell** tab and run `npx prisma db seed` once to populate initial categories, tools, workstations, and demo accounts.

## 2. Frontend Deployment (Vercel)
1. Import `DGathinwa/ecolend-circular-hub` into Vercel:
   - **Root Directory:** `client`
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
2. Add the **Environment Variable** on Vercel:
   - `VITE_API_URL`: `https://<your-render-service>.onrender.com`
3. Included `client/vercel.json` rewrite rule (`/(.*) -> /index.html`) so refreshing deep links like `/tools/1` or `/admin` routes cleanly through React Router without `404` errors.

## 3. Issues Resolved During Setup & Deployment
- **Prisma Client Generation on Fresh Builds:** Added `npx prisma generate` explicitly to the Render build command because generated Prisma client artifacts are excluded from Git.
- **Production Migrations vs. Dev Migrations:** Used `npx prisma migrate deploy` in the Render start command instead of `migrate dev` to apply versioned migrations non-interactively without risking production data resets.
- **SPA Deep-Link Routing:** Added `client/vercel.json` catch-all rewrite so direct browser refreshes on client-side routes resolve to `index.html`.
- **CORS Origin Alignment:** Configured `app.enableCors({ origin: process.env.FRONTEND_URL || true })` in `api/src/main.ts` so the deployed Vercel domain communicates cleanly with the Render API.