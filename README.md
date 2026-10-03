# GK Tours & Travels — website + admin panel

Cab & travel services website for **GK Tours & Travels, Coimbatore**: local hourly cabs, outstation (per day / per km), airport transfers, corporate travel and South India tour & temple packages — with a hidden admin panel to manage everything.

- **Public site**: statically generated (fast), refreshed instantly when the admin saves.
- **Admin panel**: secret URL (`/<ADMIN_PATH>`), email + password login.
- **Data**: SQLite / libSQL (local file on a VPS, or Turso) via Drizzle ORM.

---

## Tech stack

| Area | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack), React 19, TypeScript |
| Styling | Tailwind CSS v4 (design tokens in `src/app/globals.css`) |
| Database | libSQL/SQLite + Drizzle ORM (`drizzle-orm`, `@libsql/client`, `drizzle-kit`) |
| Validation | Zod (server), shared dependency-free booking validator (client + server) |
| Icons | lucide-react (+ inline brand SVGs) |
| Images | `next/image` (AVIF/WebP), uploads re-encoded to WebP with `sharp` |

Runtime dependencies: `next`, `react`, `react-dom`, `drizzle-orm`, `@libsql/client`, `zod`, `lucide-react`, `server-only`.
Dev: `typescript`, `tailwindcss`, `@tailwindcss/postcss`, `eslint`, `eslint-config-next`, `drizzle-kit`, `tsx`.

---

## Quick start (local)

Requires **Node.js 20.9+** (22 LTS recommended).

```bash
npm install
cp .env.example .env.local      # then edit values (see below)
npm run db:setup                # create tables + load seed data + first admin
npm run dev                     # http://localhost:3000
```

Admin panel: `http://localhost:3000/<ADMIN_PATH>` (value from `.env.local`). `/admin` itself always returns 404.

> **Windows note:** the npm scripts call each tool's Node entry point directly
> (`node node_modules/next/dist/bin/next …`) so they work even when the project
> folder name contains `&` (e.g. `gktours&travels`), which breaks npm's `.cmd` shims.

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build (needs the database to exist — run `db:setup` first) |
| `npm start` | Serve the production build |
| `npm run lint` / `npm run typecheck` | ESLint / TypeScript checks |
| `npm run db:generate` | Create a new SQL migration after editing `src/db/schema.ts` |
| `npm run db:migrate` | Apply migrations in `./drizzle` |
| `npm run db:seed` | Seed empty tables (safe to re-run; never overwrites admin edits). `-- --reset-content` reloads the catalogue |
| `npm run db:setup` | `db:migrate` + `db:seed` |

---

## Environment variables

| Variable | Required | Description |
| --- | --- | --- |
| `DATABASE_URL` | yes | `file:./data/gk.db` (SQLite file) or `libsql://…` (Turso) |
| `DATABASE_AUTH_TOKEN` | Turso only | Turso auth token |
| `NEXT_PUBLIC_SITE_URL` | yes (prod) | e.g. `https://www.gktoursandtravels.com` — canonical URLs, sitemap, Open Graph |
| `ADMIN_PATH` | yes | Secret admin URL segment, 12–64 chars `a-z 0-9 -`. Keep private. Set it before `npm run build` and keep it unchanged at runtime |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | first run | Used **only** by `db:seed` to create the first admin (password ≥ 10 chars). Change the password later in Admin → Settings, then remove `ADMIN_PASSWORD` from the server |
| `UPLOAD_DIR` | no | Folder for admin uploads (default `./storage/uploads`). Must be persistent disk |

---

## Admin panel

URL: `https://your-domain/<ADMIN_PATH>` — never linked anywhere, not in the sitemap or robots.txt, sent with `X-Robots-Tag: noindex`.

| Section | What the admin can do |
| --- | --- |
| Dashboard | New-request count, catalogue counts, warning if contact details are missing |
| Booking requests | Inbox of website bookings/messages, call/WhatsApp the customer, status (new → contacted → confirmed → completed / cancelled), internal notes, delete |
| Vehicles & tariff | Add / edit / hide / delete vehicles; per-vehicle **Local 10-hr**, **Outstation per day**, **Outstation per km** and **Airport** fares (each can be switched on/off); photo upload |
| Tour categories | Tour (by duration) and Temple categories; cover image; hide / delete (blocked while routes exist) |
| Tour & temple packages | Add / edit / hide / delete routes, highlights, inclusions and the **per-vehicle fare table**; feature on homepage |
| Offers | Promotions with badge, promo code, expiry date (auto-hidden after expiry), image and button |
| Gallery / FAQs / Testimonials | Full CRUD; testimonials stay hidden until genuine reviews are added |
| Settings | Business name, phone, WhatsApp, email, address, map location, hours, social links; change password |

Security: scrypt password hashing, random session tokens stored hashed (7-day expiry, httpOnly cookie), login rate-limiting (5 attempts / 15 min / IP), every admin page **and** server action re-checks the session, upload type/size checks with re-encoding, security headers.

---

## Project structure

```
├─ drizzle/                    SQL migrations
├─ public/images/destinations/ Licensed destination photos (see /credits)
├─ scripts/
│  ├─ migrate.ts               Apply migrations
│  └─ seed.ts                  Seed catalogue, settings, first admin
├─ src/
│  ├─ actions/
│  │  ├─ booking.ts            Public booking/contact server action
│  │  └─ admin/                auth · catalogue (vehicles/categories/tours) · content · bookings
│  ├─ app/
│  │  ├─ (site)/               Public site: / · /fleet · /tours · /tours/[category] · /tours/[category]/[route] · /book · /credits
│  │  ├─ admin/                Admin (served only via /<ADMIN_PATH>): login + (panel)/…
│  │  ├─ uploads/[...path]/    Serves uploaded images
│  │  ├─ sitemap.ts · robots.ts · manifest.ts · opengraph-image.tsx · icon.svg · not-found.tsx
│  │  ├─ layout.tsx            Root layout, fonts, SEO defaults
│  │  └─ globals.css           Design tokens & base styles
│  ├─ components/
│  │  ├─ site/                 Navbar, Hero, Services, Offers, FleetShowcase, VehicleCard, TourPackages,
│  │  │                        CategoryCard, TourRouteCard, FareList, About, WhyChooseUs, BookingSection,
│  │  │                        BookingForm, ContactForm, Contact, Gallery, Testimonials, FAQ, Footer,
│  │  │                        FloatingContactButtons, PageHeader
│  │  ├─ admin/                AdminForm, fields, ImageField, FareEditor, TariffSection, RowActions,
│  │  │                        AdminNav, BookingCard, LoginForm, AdminPageHeader
│  │  └─ ui/                   Button, Logo, BrandIcons, Reveal, SectionHeading, SmartImage, VehicleIllustration, form
│  ├─ data/image-credits.json  Photo attribution
│  ├─ db/                      schema.ts · index.ts · seed-data/*.json
│  ├─ lib/                     data queries, auth, admin path, uploads, validation, tariff/format helpers, content
│  └─ proxy.ts                 Secret admin URL rewrite, /admin → 404
└─ drizzle.config.ts · next.config.ts
```

---

## Deployment & hosting

All public pages are pre-rendered static HTML (148 pages at build time) and regenerated on demand after admin edits, so a small server is plenty.

### Recommended: VPS + Cloudflare (cheapest, fastest per rupee, zero code changes)

| Item | Approx. cost (verify current pricing) |
| --- | --- |
| Domain (`.com` / `.in`) | ~₹500–1,200 / year |
| VPS, 1–2 vCPU, 2 GB RAM, Ubuntu (Hostinger KVM, DigitalOcean, Hetzner, AWS Lightsail…) | ~₹400–1,000 / month |
| Cloudflare (DNS, CDN, SSL) | Free |

Steps (Ubuntu):

```bash
# 1. Node 22 + tools
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash - && sudo apt install -y nodejs nginx
sudo npm i -g pm2

# 2. App
git clone <your-repo> gk && cd gk
npm ci
cp .env.example .env && nano .env           # production values
npm run db:setup && npm run build
pm2 start npm --name gk -- start && pm2 save && pm2 startup

# 3. Nginx reverse proxy → http://127.0.0.1:3000 (proxy_set_header Host/X-Forwarded-For),
#    client_max_body_size 10m; then point the domain to the server via Cloudflare (proxied, SSL "Full").
```

Back up `data/gk.db` and `storage/uploads/` daily (e.g. `sqlite3 data/gk.db ".backup backup-$(date +%F).db"` via cron + off-site copy).

### Alternative: Vercel

Possible but needs extra services: Turso for the database (`DATABASE_URL=libsql://…`) **and** a code change to store uploads in Vercel Blob/S3 (Vercel's filesystem is not persistent). A commercial site needs Vercel Pro (~US$20/month). The in-memory login/booking rate limiter should then move to Redis/Upstash.

---

## Content notes

- Business data (services, fleet, tariffs, tour routes and fares, FAQs, service areas) was taken from the information supplied for GK Tours & Travels; all descriptive copy was rewritten.
- **Contact details are intentionally empty** — enter GK's phone, WhatsApp, email and address in Admin → Settings. Until then, Call/WhatsApp buttons fall back to the contact form.
- Ratings, review counts, testimonials and "years in business" were not carried over; add genuine GK reviews in Admin → Testimonials.
- Destination photos are freely licensed from Wikimedia Commons — attribution on `/credits`. Replace with your own photos any time via the admin.
