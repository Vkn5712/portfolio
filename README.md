# Vishnu K Nair, portfolio

Static site: `index.html`, `styles.css`, `script.js` and `field.js`. No build step, no dependencies. Geist is in `fonts/` under its open licence.

## Preview locally

    python -m http.server 5178

then open http://localhost:5178

## Deploy

**Through the GitHub repo (Vercel redeploys on push):** copy these files into the `portfolio` repo, replacing the old ones, then commit and push.

**Or with the Vercel CLI:** `npx vercel --prod` from this folder.

Live at https://vishnuknair.vercel.app. If the domain changes, update the `canonical`, `og:url` and `og:image` tags in `index.html`.

## What is where

- `index.html`: all text. Each project has a tile and a `<dialog>` with its case. Link straight to one with its id, for example `/#ledger`.
- `field.js`: the 3D field of points (plain WebGL). It reacts to the cursor, clicks and the state of the simulated service.
- `script.js`: terminal commands (`C`), the drill (`KINDS`, timings from CI run 49003420766 of ledger-reliability-lab), project demos, bug hunt, skill map and the Ctrl K menu.
- `splitbrain.js`: the simulator from the splitbrain repo, copied from its published page. Copy it again to update it. It loads only when its project is opened.
- `Vishnu_K_Nair_Resume.pdf`: the résumé the page offers. Keep the file name, and replace the preview in `img/resume.webp` when it changes. `resume/` holds older versions for each role, which the page no longer links to.

Visitors who ask their device for reduced motion get a still version. Without JavaScript, project tiles link to GitHub.
