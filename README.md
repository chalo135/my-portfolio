# chalo: Charles Ndirangu's portfolio

Next.js 15, React 19, Tailwind 3.4, TypeScript. Four main pages (Home, Work, About, Contact) and three project pages (`/work/salio/`, `/work/pharimz/`, `/work/kahawa-smart/`) in English (`/en/`) and Kiswahili (`/sw/`), in the "Workbench" design: a steel desk with real things on it.

```
npm install
npm run dev            # http://localhost:3000/en/
npm run build          # production build
npm start              # serve the build at http://localhost:3000
npm run check:links    # checks every page and link (needs npm start running)
```

- Copy lives in `src/content/` (`*.en.ts`, `*.sw.ts`). The project pages are `projects*.ts`. Kiswahili drafts to review: `SWAHILI_COPY_REVIEW.md`.
- Shared desk pieces (Pill, Paper, Tape, StickyNote, HandNote, BenchObject, drawings): `src/components/bench/`.
- Colours and fonts: `src/app/globals.css` and `tailwind.config.ts`.
- Hosting: Vercel. Every push to `main` deploys. Steps: `DEPLOY.md`. Redirects for old URLs and security headers: `next.config.ts`.
- Page titles, descriptions and share-card tags: `src/lib/page-meta.ts`. Search-engine data (JSON-LD): `src/lib/structured-data.ts`. Share images: `src/lib/share-card.tsx`.
- Sitemap dates: `routes` in `src/content/site.ts` and `projectPages` in `src/content/projects.ts`. When you change a page's words or pictures, change its date there too.
- Icons: `src/app/favicon.ico` is the site icon (16, 32 and 48 px). `src/app/apple-icon.png` (180×180) is made from it; replace both together when the icon changes.

## Files you add yourself

| File | What it does |
|---|---|
| `public/me/chalo.jpg` | Your photo, on the Home ID card and the About print (under 500 KB). Without it, both show a `C`. |
| `public/cv/charles-ndirangu-cv.pdf` | Shows the "Download my CV" button on About. |
| `public/work/<slug>.webp` or `.jpg` | A 1600×800 screenshot for each project (under 400 KB). Slugs: `salio`, `pharimz`, `jade-wears`, `kahawa-smart`, `car-moto`, `agrofert`. Without one, the print shows a colour panel. |
| `public/bench/<name>.webp` | A cut-out photo (transparent background, about 800px, under 150 KB) to replace a desk drawing. Names: `notebook`, `phone`, `mug`, `pencil`, `wrench`, `leaf`, `laptop`, `sprocket`, `pen`. |

All of these are picked up at build time. Rebuild after adding one.

To add a live link to a project, set `url` for it in `src/content/work.ts`.

To say whose work a project is, set `tag` for it in `src/content/work.en.ts` and `work.sw.ts` (`client work`, `practice project`).
