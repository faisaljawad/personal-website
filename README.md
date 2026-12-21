# Faisal Jawad · Portfolio

Personal portfolio of Faisal Jawad, Principal Full Stack Engineer. Built with Next.js (App Router), TypeScript and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Edit content

Almost everything on the site lives in `src/data/site.ts`:

- `profile`: name, role, email, WhatsApp number, links, resume path
- `projects`: project cards, screenshots and architecture diagrams
- `experience`: career timeline
- `toolkit` / `techMarquee`: skills

Case study pages are in `src/app/work/<slug>/page.tsx`. Images are in `public/images`, the resume in `public/resume`.

## Deploy on Vercel

1. Push this repository to GitHub.
2. In Vercel, choose **Add New → Project** and import the repository. The defaults for Next.js work as is.
3. After the first deploy, set `NEXT_PUBLIC_SITE_URL` in **Settings → Environment Variables** to the live URL (for example `https://faisaljawad.vercel.app` or your own domain) and redeploy, so the share previews and sitemap use the right address.
