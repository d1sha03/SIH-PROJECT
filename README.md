# GoldenHour AI

A production-grade emergency detection, verification, and response coordination experience for smart cities.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Demo access

The login screen is pre-filled for the command center. Select any role to enter its dedicated workspace:

- **Admin** → `/command-center`
- **Citizen** → `/dashboard/citizen`
- **Ambulance** → `/dashboard/ambulance`
- **Hospital** → `/dashboard/hospital`
- **Police** → `/dashboard/police`

Role boundaries are enforced by `middleware.ts` after login. In unauthenticated demo mode, pages remain directly previewable.

## Architecture

- **Next.js 15 App Router** with TypeScript and strict mode
- **Tailwind CSS** plus a purpose-built cinematic design system
- **Framer Motion** for entrances, transitions, counters, pulsing and map motion
- **Recharts** for operational data storytelling
- **Mapbox GL** token-aware underlay with a cinematic zero-config vector fallback (`NEXT_PUBLIC_MAPBOX_TOKEN`)
- **React Hook Form + Zod** for validated role authentication
- **TanStack Query provider** and typed service layer for future API migration
- **Next.js Route Handlers** for mock domain APIs
- **Socket.IO client-ready** dependency for live transport integration

### Domain APIs

`/api/auth`, `/api/citizen`, `/api/ambulance`, `/api/hospital`, `/api/police`, `/api/incidents`, `/api/analytics`, `/api/reports`

All mock data and interfaces live under `lib/`, allowing the route handlers to be replaced by FastAPI without changing page-level data contracts.

## Quality checks

```bash
npm run build
npm audit --omit=dev
```

The production build passes, all routes render, and the dependency audit reports zero known vulnerabilities.
