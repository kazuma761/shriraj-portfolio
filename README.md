# shriraj.blog

Personal portfolio of Shriraj Pardeshi, full stack AI/ML engineer.

React 18 + Vite + TypeScript + Tailwind CSS + framer-motion. Three routes: `/` (home), `/research`, `/proof`.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build into dist/
```

## Edit content

All copy lives in `src/content/`, so changing text never means touching layout:

| File | What it holds |
|---|---|
| `site.ts` | name, hero line, links, background clips, About text |
| `experience.ts` | current role, headline stats, the three production systems |
| `projects.ts` | project cards and their case studies |
| `achievements.ts` | achievement tiles and the tech-stack rows |
| `hackathons.ts` | the Hackathons section; add a win here and it also reaches the search data |
| `research.ts` | papers, the featured compendium entry, the landslide deep dive |
| `proof.ts` | photos, event certificates, course certificates |
| `seo.ts` | title and search description of each page |

Files linked from the site (papers, certificates, résumé, photos) are in `public/`.

## Deploy

Vercel, framework preset "Vite". `npm run build` also runs `scripts/prerender.mjs`, which writes a finished HTML file for each page in `src/content/seo.ts`, plus `404.html` and `sitemap.xml`.
