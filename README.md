# Amaze Instruments

A responsive B2B instrument catalog and company-site starter built with Next.js 15 App Router, React 19, TypeScript, and Tailwind CSS. It includes product and category pages, enquiry forms, SEO metadata, a dynamic sitemap, and optional Firebase services.

## Get started

Requirements: Node.js 20.9 or later and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Firebase is optional for local preview; the starter catalog uses sample products when Firebase is not configured.

## Available scripts

```bash
npm run dev       # Start the local development server
npm run lint      # Run ESLint
npm run build     # Create a production build
npm run start     # Serve the production build
```

## Firebase setup

1. Create a Firebase project and register a web app.
2. Copy the web app configuration into `.env.local` using the keys in `.env.example`.
3. Enable Firestore, Authentication, and Storage only for the capabilities your deployment uses.
4. Configure restrictive Firestore/Storage security rules and authorized authentication providers before deployment.
5. Add Firebase App Check and any required server-side authorization before accepting production traffic.

The client Firebase configuration values are public identifiers, not access controls. Never rely on obscurity: authorize access with Firebase Security Rules and server-side checks. The admin page is a placeholder, not a protected dashboard; do not expose admin actions or customer enquiry data until authentication and role checks are implemented.

Firestore collections used by the starter:

- `products` (optional; local sample data is used if this collection is empty)
- `enquiries` (created when the quote/contact form is submitted)

With Firebase unconfigured, quote forms explain that submission is unavailable and provide the business email instead. Set `NEXT_PUBLIC_SITE_URL` to the canonical production origin for metadata and sitemap URLs.

## Before launch

- Replace the sample catalog, company contact information, testimonial, and illustrative product details with verified business content.
- Confirm any certifications, specifications, customer statements, and service claims before publishing them.
- Verify the social sharing artwork at `public/images/og-cover.svg` (convert it to a raster format if a platform requires one).
- Set up Firebase Security Rules, authentication, rate limiting, data retention, and privacy notices for your actual deployment.
- Configure the production domain in Vercel and set the environment variables for the target environment.

## Project map

```text
src/
  app/                 App Router pages, metadata, sitemap, and robots
  components/          Shared navigation, catalog, forms, and UI
  data/                Local starter catalog data
  hooks/               Client-side data hooks
  lib/                 Firebase setup and site constants
  services/            Product and enquiry data access
  types/               Product and enquiry TypeScript types
public/
  categories/          Category artwork
  images/              Site imagery and social image
  logos/               Brand artwork
  products/            Product artwork
```

`tailwind.config.ts` contains the Tailwind theme and content paths. The UI primitives are intentionally dependency-light and can be extended with shadcn/ui components as the product design system grows.

## Deploy to Vercel

Import the repository into Vercel, set `NEXT_PUBLIC_SITE_URL` and any Firebase web configuration variables, then deploy. The project uses Next.js conventions and does not require custom server configuration.
