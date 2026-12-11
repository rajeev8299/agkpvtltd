# AGK — Architectural Prestige & Investment Security

Full-stack Next.js 16 real estate platform built with TypeScript (strict mode), Tailwind CSS 4, Framer Motion, Prisma ORM, PostgreSQL, and Auth.js.

## Architecture Overview

- **Frontend**: Next.js 16 App Router (`src/app`), React 19, TypeScript strict mode, Tailwind CSS 4, `shadcn/ui`-style Radix primitives, Framer Motion, Lucide Icons.
- **Backend**: Next.js Route Handlers (`src/app/api/**`), Zod validation, IP rate limiting, honeypot spam protection, secure file uploads (`POST /api/upload`), and Nodemailer SMTP notifications.
- **Database**: Normalized PostgreSQL schema via Prisma (`prisma/schema.prisma`) covering `User`, `Role`, `Project`, `ProjectImage`, `ProjectAmenity`, `PropertyCategory`, `Location`, `PropertyConfiguration`, `Enquiry`, `Testimonial`, `Blog`, `BlogCategory`, `TeamMember`, and `SiteSetting`.
- **Authentication & RBAC**: Auth.js (`next-auth`) Credentials provider with `bcryptjs` password hashing, JWT sessions, middleware route guards (`/admin`, `/portal`), and server-side `ADMIN` / `CUSTOMER` role checks.
- **SEO & Performance**: Next.js Image optimization, dynamic `generateMetadata`, Open Graph, canonical URLs, JSON-LD structured data (`RealEstateAgent`, `Residence`, `Article`), `/sitemap.xml`, and `/robots.txt`.

## Prerequisites

- **Node.js**: 24 LTS or 26 LTS (`npm` included)
- **PostgreSQL**: PostgreSQL 19 stable (local installation or managed service such as Neon / Supabase / RDS)

## Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create your environment file from `.env.example`:
   ```bash
   cp .env.example .env
   ```
   Update `.env` with your PostgreSQL `DATABASE_URL`, a strong `NEXTAUTH_SECRET` (`openssl rand -base64 32`), and optional SMTP / WhatsApp / Google Maps keys.

3. Generate the Prisma Client, apply migrations, and seed verified AGK baseline records:
   ```bash
   npm run db:generate
   npm run db:migrate
   npm run db:seed
   ```

## Running the Application

- **Development server**:
  ```bash
  npm run dev
  ```
- **Production build & start**:
  ```bash
  npm run build
  npm run start
  ```

## Verification Commands

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

## Admin Dashboard & Verified Data Policy

- Sign in at `/login` using the administrator credentials configured in `SEED_ADMIN_EMAIL` and `SEED_ADMIN_PASSWORD`.
- Unverified project fields (starting prices, possession dates, regulatory approvals, exact site coordinates, floor plans, and brochures) are intentionally stored as `null` with `needsAdminCompletion: true` so no fabricated values are displayed. Complete them directly inside `/admin`.
- WhatsApp integration (`NEXT_PUBLIC_WHATSAPP_NUMBER` or Admin Settings `whatsapp_number`) and SMTP email alerts (`SMTP_*`) activate automatically once configured in `.env` or Admin Settings.

## Deployment & Avoiding Directory Listing

**Important:** This is a Next.js App Router application — **do not** serve the project folder with a static file server (such as VS Code Live Server, `python -m http.server`, or Apache/IIS pointing directly at the repository root without Node/Next.js). Doing so exposes a directory listing (`adapters`, `node_modules`, `prisma`, `public`, `scripts`, `src`, `package.json`, etc.) instead of rendering the Next.js application.

Always run the Next.js server:
- **Development**: `npm run dev` (opens on `http://localhost:3000`)
- **Production**: `npm run build && npm run start` (opens on `http://localhost:3000`)

Production server & reverse-proxy templates are included to disable directory browsing and block internal paths:
- Apache / cPanel: `.htaccess` (`Options -Indexes` + proxy rules)
- Windows IIS: `web.config` (`directoryBrowse enabled="false"` + hiddenSegments + rewrite)
- Nginx: `deploy/nginx.conf` (`autoindex off;` + `proxy_pass http://127.0.0.1:3000`)
- Containers / PaaS: `Dockerfile`, `docker-compose.yml`, and `Procfile`

1. Provision a PostgreSQL 19 instance and set `DATABASE_URL`, `NEXTAUTH_URL`, `NEXTAUTH_SECRET`, and `NEXT_PUBLIC_SITE_URL` in your hosting environment (Vercel, Railway, Render, or Docker).
2. Run `npm run db:migrate` and `npm run db:seed` against the production database.
3. Build and serve with `npm run build && npm run start`.
