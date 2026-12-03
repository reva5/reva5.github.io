# reva5.github.io

Personal / academic site for **Rodrigo Vega Ayllon** (surname spelling is configurable in `src/data/site.ts`).

Live site (after Pages is enabled): https://reva5.github.io/

## Stack

- [Astro](https://astro.build/) (static)
- Markdown / MDX for Writings (KaTeX via `remark-math` + `rehype-katex`)
- GitHub Actions → GitHub Pages

## Develop

```bash
npm install
npm run dev
npm run build
```

## Edit content

| What | Where |
| --- | --- |
| Surname (`Ayllon` / `Ayllón`), tagline, email, LinkedIn, research, projects, CV | `src/data/site.ts` |
| About page copy | `src/pages/index.astro` |
| Research / Projects / CV / Contact shells | `src/pages/*.astro` |
| Writings (add a `.md` file; `$...$` / `$$...$$` for math) | `src/content/writings/` |
| Global styles / palette | `src/styles/global.css` |
| CV PDF (optional) | `public/cv.pdf` then set `cv.pdfHref` in `src/data/site.ts` |
| Home portrait photo | Currently hidden. In `src/data/site.ts` set `showPortrait: true` to show it. Optional: drop `public/images/portrait.jpg` and set `portrait: '/images/portrait.jpg'` (placeholder SVG is already at `public/images/portrait.svg`) |

Writings frontmatter: `title`, `description`, `pubDate`, `tags`, optional `draft`.

This user-site repo must **not** ship a `/simikuna` route — link out to the existing project Pages site instead.

## Deploy

1. Repo must be `reva5/reva5.github.io` (user site).
2. GitHub → **Settings → Pages → Build and deployment → GitHub Actions**.
3. Push to `main` runs `.github/workflows/deploy.yml`.

Simikuna project Pages at `/simikuna/` are separate and must not be changed from this repo.
