# Kydevo: business website

Next.js (App Router) and TypeScript. All pages are static, with no database or API keys.

## Run
    npm install
    npm run dev

## Deploy to Vercel
1. Push this folder to a GitHub repository.
2. In Vercel: Add New, Project, import the repository, Deploy (default settings).
3. After adding your domain, set the environment variable `NEXT_PUBLIC_SITE_URL` (for example `https://yourdomain.com`) and redeploy.

## Where things live
    src/data/        text, services, projects, links (edit these first)
    src/components/  cards/ (StatCard, ServiceCard, ProjectCard), sections/, layout/, ui/
    src/app/         pages: /, /services, /work, /work/[slug], /about, /contact

To add a project, add one object to `src/data/projects.ts`. Its page and card are generated. Set `listed: false` to keep its detail page but hide it from `/work`.

## Check before going live
- The promises in `src/data/content.ts` (free first call, written quote, code ownership, support) are drafts. Keep only what you will honour.
- Confirm every Loom video plays for a signed-out visitor.
- Confirm BreatheFree is happy to be named as a client.
- A business website normally needs a legal notice (aviso legal) and privacy page.

## Screenshots
Put an image (16:10 works best) in `public/work/` and set `image` on the project in `src/data/projects.ts`.
