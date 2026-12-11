# HTML to Next.js / React Migration Report — AGK Real Estate Platform

## 1. Migration Summary

- **Total Original HTML Files Discovered**: `7` (`index.html`, `about.html`, `projects.html`, `investment.html`, `portfolio.html`, `sustainability.html`, `contact.html`)
- **Total Original CSS / JS Files Discovered**: `2` (`css/style.css`, `js/script.js`) + `images/` (found empty in the original workspace)
- **Total App Router Pages Created**: `16` public/auth/admin routes + `13` API Route Handlers + `robots.txt` + `sitemap.xml` + custom `not-found.tsx`
- **Legacy Redirects Configured**: Permanent `308` redirects in `next.config.ts` from all `*.html` URLs and top-level slug aliases (`/ongoing-projects`, `/upcoming-projects`, `/completed-projects`, `/residential-properties`, `/commercial-properties`) to their App Router destinations.

---

## 2. Original Files Mapped to New Next.js App Router Routes

| Original Static File | New Next.js Route | File Path | Migration Notes |
| --- | --- | --- | --- |
| `index.html` | `/` | `src/app/page.tsx` | Preserved hero, Featured Collections, Bespoke Investment & Register Interest form; added Property Search bar, Ongoing/Upcoming/Completed overview, Statistics, Why Choose Us, Testimonials, Insights, and Enquiry CTA. |
| `about.html` | `/about` | `src/app/about/page.tsx` | Preserved Est. 1994 story, 4 company stats, 6 Core Values, and Leadership Team (*Alistair Grey*, *Keiko Nakamura*, *Marcus Whitfield*); added Vision & Mission and testimonials block. |
| `projects.html` | `/projects` (+ status/category routes & detail pages) | `src/app/projects/page.tsx`, `/ongoing`, `/upcoming`, `/completed`, `/residential`, `/commercial`, `/[slug]` | Migrated all 9 verified developments into PostgreSQL/Prisma seed & typed DTOs with full filtering, sorting, pagination, and dynamic `/projects/[slug]` property detail pages. |
| `investment.html` | `/investment` | `src/app/investment/page.tsx` | Preserved `$4.8B` AUM highlight, 5-point institutional checklist, 6-step allocation process, and DB-backed Register Interest form. |
| `portfolio.html` | `/portfolio` | `src/app/portfolio/page.tsx` | Migrated gallery items (`exterior`, `interior`, `landscape`) into `PortfolioGallery` linked directly to each project's detail page. |
| `sustainability.html` | `/sustainability` | `src/app/sustainability/page.tsx` | Preserved Net Zero by 2035 commitment, 4 pillars, and metrics (`42%`, `18`, `65%`, `2035`). |
| `contact.html` | `/contact` | `src/app/contact/page.tsx` | Preserved London, Tokyo, and Lisbon offices, email, and phone; upgraded static form to Zod/Prisma/Nodemailer `EnquiryForm` and replaced static map placeholder with interactive `OfficeMap`. |
| `css/style.css` | Global theme & Tailwind CSS 4 | `src/app/globals.css` | Preserved Navy, Gold, Cream, and Ink palette plus `Playfair Display` & `Inter` typography via `next/font/google`. |
| `js/script.js` | React Client Components & Hooks | `site-header.tsx`, `enquiry-form.tsx`, `project-filters.tsx`, `portfolio-gallery.tsx` | Replaced DOM queries (`querySelector`, `classList`) with React state, Next.js `Link`, debounced URL filtering, and server API routes. |

### Additional Platform Routes Added
- `/blog` & `/blog/[slug]` (`src/app/blog/page.tsx`, `src/app/blog/[slug]/page.tsx`)
- `/login`, `/register`, `/portal` (`src/app/login/page.tsx`, `src/app/register/page.tsx`, `src/app/portal/page.tsx`)
- `/admin` (`src/app/admin/page.tsx`) — Role-protected Admin Dashboard
- `/privacy-policy` & `/terms-of-service` (`src/app/privacy-policy/page.tsx`, `src/app/terms-of-service/page.tsx`)
- `/sitemap.xml` & `/robots.txt` (`src/app/sitemap.ts`, `src/app/robots.ts`)

---

## 3. Reusable Components Created (`src/components/`)

- **Layout & Navigation**: `SiteHeader` (`layout/site-header.tsx`), `SiteFooter` (`layout/site-footer.tsx`), `PageHero` (`layout/page-hero.tsx`), `AuthProvider` (`providers/auth-provider.tsx`)
- **Projects & Search**: `ProjectCard` (`projects/project-card.tsx`), `ProjectFilters` (`projects/project-filters.tsx`), `ProjectGallery` (`projects/project-gallery.tsx`), `ProjectsCatalogView` (`projects/projects-catalog-view.tsx`), `HeroSearchBar` (`home/hero-search-bar.tsx`), `PortfolioGallery` (`portfolio/portfolio-gallery.tsx`)
- **Forms, Maps & Integrations**: `EnquiryForm` (`forms/enquiry-form.tsx`), `OfficeMap` (`maps/office-map.tsx`), `WhatsAppButton` (`common/whatsapp-button.tsx`), `Reveal` (`motion/reveal.tsx`)
- **UI Primitives**: `Button` (`ui/button.tsx`), `Input`, `Textarea`, `Select` (`ui/input.tsx`), `Badge`, `Card` (`ui/card.tsx`)
- **Administration**: `AdminDashboard` (`admin/admin-dashboard.tsx`)

---

## 4. Assets & Typography Migrated

- **Fonts**: `Playfair Display` (600, 700, 800) and `Inter` (400, 500, 600, 700) configured with `next/font/google` in `src/app/layout.tsx` and mapped to Tailwind CSS 4 theme variables.
- **Photography**: All verified Unsplash architectural, interior, landscape, and leadership portrait URLs preserved and rendered via `next/image` (`images.unsplash.com` whitelisted in `next.config.ts`). Local `public/uploads/` created for admin image uploads.
- **Icons**: Inline SVG icons from the static HTML files replaced cleanly with tree-shaken `lucide-react` icons.

---

## 5. Functionality Preserved & Upgraded

- **Sticky Header & Mobile Menu**: Scroll-aware sticky header, active route highlighting, dropdown navigation, and mobile drawer.
- **Header Search**: Previously non-functional search icon now opens an accessible search dialog routing to `/projects?search=...`.
- **Category & Gallery Filtering**: Client-side DOM hide/show replaced with URL-synchronized server/database filtering across Status, Category, Location, Budget, Size, Sorting, and Pagination.
- **Forms**: All 3 legacy forms (`Register Interest` on Home & Investment, `Send an Inquiry` on Contact) replaced with `EnquiryForm` featuring client & Zod server validation, honeypot spam protection, IP rate limiting, PostgreSQL persistence, and Nodemailer SMTP alerts.
- **Cleanup**: Superseded static `.html`, `css/`, `js/`, and empty `images/` removed after migration so Next.js App Router is the single source of truth.

---

## 6. Remaining Setup Items / Environment Notes

1. **PostgreSQL Connection**: No local PostgreSQL server was present during build/verification; configure `.env` from `.env.example` and run `npm run db:migrate && npm run db:seed` to connect live PostgreSQL persistence.
2. **Pending Project Details**: The 9 original projects lacked verified pricing, exact street addresses, configurations, possession dates, and regulatory approvals in the static HTML. Those fields remain `null` (`needsAdminCompletion: true`) so no fabricated facts are displayed, and can be completed inside `/admin`.
3. **Windows Build Note**: On Windows environments where Turbopack hits NTFS junction restrictions (`os error 5`), `npx next build --webpack` produces the verified production build cleanly.
