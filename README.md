# Portfolio

My portfolio site, live at https://vishnuknair.vercel.app. Plain HTML, CSS and JavaScript with no framework and no build step. Vercel publishes it on every push to `main`.

Run it with any static server, for example `python3 -m http.server`.

- `index.html`: all the content. Each project is an `<article class="case">`, and its name in the list on the left opens it. Links such as `/#card` go straight to one.
- `styles.css`: both themes. Colour is kept for stress and test results; everything else is black, white and grey.
- `script.js`: the project list, the demos, the terminal and its payments service drill, the bug hunt, the skills list, the theme button and search.
- `specimen.js`: the plastic bar at the top, drawn with WebGL. `img/stress-*.png` hold the stress in the bar, solved with plane-stress finite elements (16 bits across red and green). `img/fringes.png` holds the colour that polarised white light shows for each amount of stress. `img/specimen-*.webp` are stills for browsers without WebGL.
- `splitbrain.js`: the simulator from the splitbrain repo, copied from its published page. Copy it again to update it. It runs only while its project is open.
- `Vishnu_K_Nair_Resume.pdf`: the résumé the page offers. Keep the file name, and replace the preview in `img/resume.webp` when it changes. `resume/` holds older versions for each role, which the page no longer links to.
- `fonts/`: Atkinson Hyperlegible Next and Mono, under the SIL Open Font License (`OFL.txt`).
