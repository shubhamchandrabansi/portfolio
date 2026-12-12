# Shubham Kumar Chandrabansi — Portfolio

Personal engineering portfolio built with Next.js (App Router), TypeScript, Tailwind CSS and Framer Motion.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Content

All portfolio content lives in structured, typed data files under `src/data/`:

- `personal.ts` — hero content, bio, focus areas, nav, contact CTA
- `experience.ts` — professional experience timeline
- `projects.ts` — featured projects & case studies
- `skills.ts` — categorized technical skills
- `achievements.ts` — leadership & achievements

Edit these files to update site content without touching UI components.

## Assets to add

- `public/images/profile/` — profile photograph (see README inside)
- `public/images/projects/` — project screenshots / mockups
- `public/images/achievements/` — achievement imagery
- `public/resume.pdf` — already included

## Contact form

The contact form (`/contact`, and the homepage contact section) posts to `src/app/api/contact/route.ts`,
which sends email via SMTP using [Nodemailer](https://nodemailer.com/). Copy `.env.example` to `.env.local`
and fill in your SMTP credentials to enable email delivery:

```bash
cp .env.example .env.local
```

Until configured, the form will show a clear "email not configured" error rather than a fake success message.

## Scripts

```bash
npm run dev     # start dev server
npm run build   # production build
npm run start   # run production build
npm run lint    # lint
```

## Deploy

Deploy on [Vercel](https://vercel.com/new) — connect the repo and set the SMTP environment variables
(`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD`, `SMTP_FROM`, `CONTACT_RECEIVER_EMAIL`) in the
project settings before going live.

Before launch, also update `siteUrl` in `src/app/layout.tsx`, `src/app/sitemap.ts` and `src/app/robots.ts`
to your actual custom domain.
