# Dom Aarvold — Portfolio

A responsive, buildless portfolio with separate HTML, CSS and JavaScript.

Live website: https://daarvo.github.io/Portfolio/

## Files

- `index.html`: the homepage, featuring Croquet applications and Shorekind.
- `styles.css`: the shared layout, responsive rules and colour palette.
- `script.js`: the copyright year and accessible, expandable image previews;
  navigation, content and links to original images work without JavaScript.
- `croquet.html`, `shorekind.html`, `task-board.html`: project information.
- `about.html`: background and the existing GitHub contact route.
- `assets/`: original project imagery, the favicon, and the locally served DM Sans
  font with its Open Font License in `assets/fonts/OFL.txt`.

## Design

The palette is defined at the top of `styles.css`: deep blue, blue turquoise,
light sand, and white. A continuous blue frame connects the navigation, hero,
project grid and footer. On desktop, Croquet and Shorekind share an unequal 7/5
layout with aligned turquoise-and-tan title strips. On smaller screens they
stack into one column. Task board remains a compact, full-width project row.
There are no decorative shadows, section numbers, or headings under images.

The project visuals use original image files. Two flat CSS crops present the
Wrong Ball form and its result. The Shorekind mock-up is cropped to the full
garment and keeps its original proportions. The original files are preserved.
The screenshot is a project illustration, not an embedded app.
Project pages pair the images with short design explanations. Image previews use
a native dialog with keyboard focus handling, Escape and a visible Close button.

## Run and publish

Open `index.html` in a browser, or serve this directory with a static web server.
No package installation or build is required.

GitHub Pages publishes the root of the `main` branch. Keep relative asset and page
URLs so they work under the `/Portfolio/` path. The `.nojekyll` file keeps the
deployment static.

The ignored `dist/` and `.openai/` directories are local preview configuration
and are not required by GitHub Pages.
