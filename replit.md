# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Artifacts

### Soul Sync (`artifacts/soul-sync`)
A full AI influencer SaaS website + app.

**Tech stack**: React + Vite + Tailwind CSS + Framer Motion + Wouter + Recharts + ShadCN UI

**Pages (public)**:
- `/` — Landing page (Hero, TrustBar, HowItWorks, Features, ContentTabs, InfluencerSection, Benefits, Pricing, Testimonials, FAQ, FinalCTA)
- `/pricing` — Dedicated pricing page with comparison table
- `/use-cases` — Use cases grid for e-commerce, agencies, creators, startups
- `/auth/login` — Login form (navigates to /dashboard on submit)
- `/auth/signup` — Signup form (navigates to /dashboard on submit)

**Pages (app)**:
- `/dashboard` — Stats, quick actions, recent projects
- `/dashboard/influencers` — AI influencer grid + create influencer modal
- `/dashboard/create-video` — Core video generation flow (product + influencer + content type + prompt)
- `/dashboard/templates` — Template gallery
- `/dashboard/projects` — Video project management
- `/dashboard/analytics` — Charts and metrics (Recharts)
- `/dashboard/settings` — Profile, billing, API keys, notifications

**Design**: Dark SaaS theme. Deep navy/near-black background (#0a0a0f), violet primary (262°), glassmorphism cards, AI influencer portrait images.

**Data**: All mock static data in `src/data/mock-data.ts`. Images in `src/assets/images/`.

**Components**: Organized by page in `src/components/{page}/`. Shared layout in `src/components/shared/`.

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
