# Dom Aarvold — Portfolio

A responsive, buildless portfolio with separate HTML, CSS and JavaScript.

Live website: https://daarvo.github.io/Portfolio/

## Files

- `index.html`: the homepage, featuring Croquet applications and Shorekind.
- `styles.css`: the shared layout, responsive rules and colour palette.
- `script.js`: the copyright year; navigation and content work without JavaScript.
- `croquet.html`, `shorekind.html`, `task-board.html`: project information.
- `about.html`: background and the existing GitHub contact route.
- `assets/`: original project imagery and the favicon.

## Design

The palette is defined at the top of `styles.css`: deep blue, blue turquoise,
light sand, and white. The homepage uses flat heading banners, aligned project
images, no decorative drop shadows, and no section numbering or image captions.
The Croquet screenshot has a pale sand surround.

The project visuals use original image files. CSS clips the Wrong Ball image to
its question form, and the Shorekind image to the garment. The original files
are preserved. The screenshot is a project illustration, not an embedded app.

## Run and publish

Open `index.html` in a browser, or serve this directory with a static web server.
No package installation or build is required.

GitHub Pages publishes the root of the `main` branch. Keep relative asset and page
URLs so they work under the `/Portfolio/` path. The `.nojekyll` file keeps the
deployment static.

The ignored `dist/` and `.openai/` directories are local preview configuration
and are not required by GitHub Pages.
