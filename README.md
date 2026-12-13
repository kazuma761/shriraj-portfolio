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
| `research.ts` | papers, the featured compendium entry, the landslide deep dive |
| `proof.ts` | photos, event certificates, course certificates |

Files linked from the site (papers, certificates, résumé, photos) are in `public/`.

## Deploy

Vercel, framework preset "Vite". `vercel.json` rewrites routes to `index.html` so `/research` and `/proof` work on refresh.
