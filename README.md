# Vishnu K Nair · Portfolio

Static site: `index.html`, `styles.css`, `script.js`. No build step, no dependencies.

## Preview locally

    python -m http.server 5178

then open http://localhost:5178

## Deploy

**Through the existing GitHub repo (Vercel redeploys on push):** copy these files into the
`portfolio` repo, replacing the old `index.html`, then commit and push.

**Or with the Vercel CLI:** `npx vercel --prod` from this folder.

Live at https://vishnuknair.vercel.app (the old portfolio-omega-rosy-72.vercel.app address still works). If the site moves to a new domain, update `og:url` and `og:image` in `index.html`.

## Updating content

- Projects, experience and skills are plain HTML in `index.html`.
- Résumés live in `resume/`. `Vishnu_K_Nair_Resume.pdf` at the root is kept so old links still work.
- Command menu entries (Ctrl K) are the `commands` list in `script.js`.
