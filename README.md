# Travel with Vishal — Premium Cab Booking Website

A cinematic, animation-driven, fully responsive cab booking website built with **React**, **TypeScript**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide Icons**.

## Features

- **Cinematic Preloader & Scroll Progress**: Animated brand monogram reveal, route progress bar, and smooth curtain wipe.
- **Parallax Hero Section**: Full-screen midnight-navy hero photography with kinetic headline reveals, magnetic CTAs, ambient lighting, and scroll indicator.
- **Interactive 3D Vehicle Fleet**: Filterable vehicle showcase (Sedans, MPVs, 17-Seater Group Vans) with 3D perspective tilt hover and glare sweep.
- **Transparent Per-KM & Local Duty Tariffs**: Published tariffs for all 6 vehicles plus the 8 Hours / 80 KM local duty package.
- **Dedicated Fixed Airport Transfers**: Animated route illustrations for Mumbai Airport (BOM) and Surat Airport (STV) ↔ Silvassa / Vapi with clear pickup parking & drop toll/driver notices.
- **Interactive WhatsApp Booking System**: Full validation, passenger stepper, spring-animated One-way / Round trip toggle, live fixed-airport fare detection, formatted message preview modal, and copy-to-clipboard support. No fake confirmations.
- **Authentic Reviews Carousel**: Reads from `TESTIMONIALS` in `src/config/siteConfig.ts`; displays honest empty-state review slots until real verified feedback is added.
- **Accessibility & Performance**: `<MotionConfig reducedMotion="user">`, GPU-composited transforms/opacity, WebP imagery, lazy loading, manual vendor chunking, and SEO metadata (Open Graph, `TaxiService` JSON-LD, `robots.txt`, `sitemap.xml`).

## Quick Configuration

All editable business data lives in one file:

**`src/config/siteConfig.ts`**

Update these values before going live:

1. `whatsappNumber`: Client's WhatsApp number with country code, digits only (e.g. `"919876543210"`).
2. `phoneDisplay`, `emailDisplay`, `officeLocationDisplay`: Real contact details.
3. `FLEET_VEHICLES`: Vehicle names, seating, AC status, and per-km rates.
4. `AIRPORT_FARE_ROUTES` & `LOCAL_DUTY_PACKAGE`: Fixed fare packages.
5. `TESTIMONIALS`: Add real verified customer reviews once collected.

Also update the production domain URL inside:
- `public/robots.txt`
- `public/sitemap.xml`
- `index.html` (`TaxiService` JSON-LD)

## Zero-Build Live Preview

A standalone preview file (`preview.html`) is included at the project root so you can inspect the site immediately even without Node.js installed:

```bash
python -m http.server 8765
# then open http://localhost:8765/preview.html
```

## Local Development (React + Vite + Framer Motion)

```bash
npm install
npm run dev
```

*(Note: Vehicle photos currently ship as optimized `.jpg` files in `public/images/`. When deploying on Node.js, you can optionally convert them to `.webp`/`.avif` for even smaller payloads and update the extensions in `src/config/siteConfig.ts`, `Hero.tsx`, `AirportTransfers.tsx`, and `index.html`.)*

## Production Build

```bash
npm run build
npm run preview
```
