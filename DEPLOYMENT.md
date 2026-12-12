# Deployment Guide — EcoLend Circular Hub

## Live Production Architecture
- **Database:** Managed PostgreSQL 18 on Render (`ecolend-db`, Virginia US East)
- **Backend (`api/`):** NestJS Web Service on Render (`https://ecolend-db.onrender.com`)
- **Frontend (`client/`):** Static Vite React SPA on Vercel (`https://ecolend-hub.vercel.app`)

## 1. Database & Backend Deployment (Render)
1. Create a new **PostgreSQL** instance on Render (`ecolend-db`) and copy its **Internal Database URL** (for the Render Web Service) and **External Database URL** (for remote seeding).
2. Create a new **Web Service** on Render connected to `DGathinwa/ecolend-circular-hub`:
   - **Root Directory:** `api`
   - **Build Command:** `npm install && npx prisma generate && npm run build`
   - **Start Command:** `npx prisma migrate deploy && node dist/main.js`
3. Configure **Environment Variables** on Render:
   - `DATABASE_URL`: `<Render PostgreSQL Internal Database URL>`
   - `JWT_SECRET`: `<strong-random-production-secret>`
   - `FRONTEND_URL`: `https://ecolend-hub.vercel.app`
   - `PORT`: `3000`
4. Seed the production database once using the PostgreSQL **External Database URL**:
   ```bash
   cd api
   DATABASE_URL="<Render Database External PostgreSQL URL>" npx prisma db seed