# Setu Solution — Marketing Website

Production marketing website for **Setu Solution** (Wadi, Nagpur, Maharashtra 440023, India), showcasing the flagship **Solar EPC CRM**, custom business software, high-converting websites, AI workflow automation, and 8 industry verticals.

## Tech Stack

- **Framework**: Next.js 15 (App Router, React Server Components by default) + TypeScript (`strict`)
- **Styling & UI**: Tailwind CSS v4, custom light/dark token scale (`src/styles/tokens.css`), Radix UI primitives, `lucide-react`, `next-themes`
- **Motion**: `framer-motion` (`LazyMotion` + `m` + `MotionConfig reducedMotion="user"`)
- **Content**: Typed data modules (`src/data/`) + MDX (`next-mdx-remote/rsc`, `gray-matter`, `remark-gfm`, `rehype-slug`, `reading-time`)
- **Forms & Lead Capture**: React Hook Form + Zod (`src/lib/validators.ts`), Server Action (`src/components/forms/actions.ts`), Resend email, `LeadStore` adapter (`src/lib/leads.ts`), Upstash Redis rate limiting (with in-memory fallback), optional Cloudflare Turnstile
- **SEO & Analytics**: `next/og` dynamic OG images, `sitemap.ts`, `robots.ts`, Schema.org JSON-LD (`Organization`, `LocalBusiness`, `WebSite`, `Service`, `FAQPage`, `Article`, `BreadcrumbList`), Vercel Analytics & Speed Insights, optional PostHog

---

## Local Setup

```bash
# 1. Enable pnpm if needed
corepack enable

# 2. Install dependencies
pnpm install

# 3. Copy environment variables
cp .env.example .env.local

# 4. Start development server
pnpm dev
```

Open `http://localhost:3000`. To build and preview the 100% static export (`out/` directory) locally:

```bash
corepack pnpm build
npx serve out
```

### Static Hosting & Lead Form

This site is configured with `output: "export"` in `next.config.ts` and generates a pure static bundle in `out/` (deployable to GitHub Pages, Cloudflare Pages, Netlify, Vercel, or any static web server).

- Set `NEXT_PUBLIC_FORM_ENDPOINT` (e.g. a Formspree, Web3Forms, or external API endpoint) if you want the enquiry form to POST over HTTPS in addition to its prefilled WhatsApp handoff.
- Security headers are configured in `vercel.json` and `public/_headers`.

### Firebase Auth & Admin Dashboard (`/admin`, `/admin/login`)

Because this project uses `output: "export"`, Firebase Authentication (Email/Password) and Firestore lead storage run securely on the client using the Web SDK (`src/lib/firebase.ts`) and Firestore Security Rules (`firestore.rules`):

1. In **Firebase Console → Project Settings → Your Apps → Web**, copy your Web App config into `.env` and Vercel Environment Variables:
   - `NEXT_PUBLIC_FIREBASE_API_KEY`
   - `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
   - `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
   - `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
   - `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
   - `NEXT_PUBLIC_FIREBASE_APP_ID`
   - `NEXT_PUBLIC_ADMIN_EMAILS` (comma-separated allowed admin emails, e.g. `official@setusolution.in`)
2. In **Firebase Console → Authentication → Sign-in method**, enable **Email/Password** and create your admin user(s).
3. In **Firebase Console → Firestore Database → Rules**, publish the contents of `firestore.rules` (allows public lead creation with validation, and restricts read/update/delete strictly to verified admin emails).

### Available Scripts

| Script | Command | Purpose |
| --- | --- | --- |
| Dev server | `pnpm dev` | Runs Next.js with Turbopack |
| Typecheck | `pnpm typecheck` | Strict `tsc --noEmit` |
| Lint | `pnpm lint` | ESLint (`next/core-web-vitals`, `next/typescript`) |
| Format | `pnpm format` | Prettier + Tailwind class sorting |
| Format check | `pnpm format:check` | Verify formatting in CI |
| Build | `pnpm build` | Production static & server build |
| Start | `pnpm start` | Serve production build locally |

---

## Environment Variables

See `.env.example` for all supported variables, validated at runtime/build via `@t3-oss/env-nextjs` (`src/env.ts`):

- `NEXT_PUBLIC_SITE_URL`: Canonical base URL (defaults to `https://setusolution.in`)
- `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `LEAD_RECIPIENT_EMAIL`: Email delivery for lead capture (skips send cleanly in local dev if `RESEND_API_KEY` is unset)
- `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`: Distributed rate limiting (falls back to in-memory sliding window if unset)
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`: Optional Cloudflare Turnstile widget & server verification
- `NEXT_PUBLIC_POSTHOG_KEY`, `NEXT_PUBLIC_POSTHOG_HOST`: Optional PostHog analytics
- `DATABASE_URL`: Optional Postgres / Supabase connection for `PostgresLeadStoreStub` in `src/lib/leads.ts`

---

## Deploying to Vercel

1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import the project in **Vercel** (`pnpm` is auto-detected via `pnpm-lock.yaml` & `packageManager`).
3. Configure environment variables (`NEXT_PUBLIC_SITE_URL`, `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `LEAD_RECIPIENT_EMAIL`, and optional Upstash / Turnstile / PostHog keys).
4. Verify `LeadStore` in `src/lib/leads.ts`: serverless functions have a read-only filesystem, so connect Supabase/Postgres inside `PostgresLeadStoreStub` if you want persistent DB storage alongside Resend emails.
5. Deploy and run Lighthouse Mobile against `/` and `/solutions/solar-crm`.

---

## Content Authoring Guide

### Adding a Blog Post

1. Create a new `.mdx` file in `src/content/blog/<slug>.mdx`.
2. Include the required frontmatter:
   ```yaml
   ---
   title: "Your Article Title"
   description: "Concise meta description."
   publishedAt: "2026-12-10"
   author: "Rishabh Tripathi"
   category: "Solar EPC"
   tags: ["Solar CRM", "Nagpur"]
   keywords: ["solar CRM India"]
   ---
   ```
3. Use `##` and `###` headings—reading time, Table of Contents, static route generation, OG image, `Article` JSON-LD, and `sitemap.xml` update automatically.

### Adding a Case Study (`/work/[slug]`)

1. Add a `.mdx` file in `src/content/work/<slug>.mdx` with `title`, `description`, `client`, `sector`, `location`, `publishedAt`, `deliverables`, `outcomeSummary`, and optional `screenImage`, `quote`, and `quoteVerified`.
2. Add any corresponding preview summary to `src/data/work-previews.ts` if you want it featured on the home page.

### Adding an Industry Page (`/industries/[slug]`)

1. Append a typed entry to `industries` in `src/data/industries.ts`.
2. Add its navigation entry in `src/data/site.ts` (`navigation.industriesMegaMenu` and `footerColumns.industries`), and map its icon/businessType in `src/components/sections/industries-bento.tsx` and `src/app/industries/[slug]/page.tsx`.
3. `generateStaticParams`, dynamic OG images, JSON-LD, and `sitemap.xml` pick up the new slug automatically.
