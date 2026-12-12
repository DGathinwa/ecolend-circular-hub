# EcoLend — Circular Tool Library & Community Makerspace

EcoLend is a full-stack circular economy platform where community members borrow precision repair tools, reserve shared makerspace workbenches, and log verified repairs to measure real carbon and e-waste savings.

## Live Production URLs
- **Frontend (Vercel):** https://ecolend-hub.vercel.app
- **Backend API (Render):** https://ecolend-db.onrender.com
- **Live Catalog Endpoint:** https://ecolend-db.onrender.com/tools
- **Demo Steward (Admin) Login:** `steward@ecolend.org` / `Admin123!`
- **Demo Maker (Patron) Login:** `maker@ecolend.org` / `Patron123!`

## UN Sustainable Development Goals (SDG) Alignment
- **UN SDG 12 (Responsible Consumption & Production):** Extends product lifespans by replacing single-household tool purchases with shared tool loans and logging verified landfill waste diverted (`kg`) and `CO2` avoided (`kg`).
- **UN SDG 11 (Sustainable Cities & Communities):** Provides equitable neighborhood access to makerspace repair bays and diagnostic equipment.
- **UN SDG 4 (Quality Education):** Builds practical repair literacy through peer tool reviews, calibration notes, and documented repair outcomes.

## Core & Advanced Features
- **Tool Library Catalog & Live Search:** Paginated catalog with category filters, impact sorting (`CO2` saved), debounced search (400ms), and skeleton loading states.
- **Project Kit (`Context` + `useReducer` + `localStorage`):** Persistent repair kit builder that survives browser reloads and merges guest kits into user accounts upon login.
- **Transactional Tool Loans & Authoritative Late Fees:** Full loan lifecycle (`REQUESTED` → `APPROVED` → `RETURNED`) inside Prisma transactions (`$transaction`) with atomic inventory updates and server-side overdue fee calculation.
- **Makerspace Bay Reservations with Conflict Detection:** Two-sided interval overlap validation (`startTime < endTime && endTime > startTime`) rejecting double-bookings with `409 Conflict`.
- **Role-Based Steward Admin Portal:** Protected routes and NestJS guards (`JwtAuthGuard` + `RolesGuard('ADMIN')`) for adding tools, approving/returning loans, and managing bay reservations.
- **Advanced Feature — Live SDG 12 Impact Telemetry & Maker Reviews:** Community carbon/e-waste aggregation banner (`GET /repairs/impact`), verified repair submission (`POST /repairs`), and 5-star tool reviews (`POST /tools/:id/reviews`).

## Tech Stack
- **Backend:** NestJS 11, TypeScript, Prisma ORM, PostgreSQL, Passport JWT, `bcryptjs`, `class-validator`
- **Frontend:** React 19, Vite, React Router v7, Tailwind CSS v4, Axios
- **Testing:** Jest, `@nestjs/testing` (mocked PrismaService), Supertest (E2E)
- **Deployment:** Render (PostgreSQL + NestJS API), Vercel (React SPA)

## Local Setup Instructions

### 1. Backend (`api/`)
```bash
cd api
npm install
cp .env.example .env   # Configure DATABASE_URL and JWT_SECRET
npx prisma migrate deploy
npx prisma db seed
npm run start:dev