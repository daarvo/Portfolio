# Dom Aarvold — Portfolio

A responsive, buildless portfolio with separate HTML, CSS and JavaScript.

Live website: https://daarvo.github.io/Portfolio/

## Files

- `index.html`: the portfolio gallery and project index.
- `styles.css`: shared typography, colours, project boxes and responsive layout.
- `script.js`: fitted title lines, the phone project-index disclosure, copyright
  year and accessible image previews.
- `diary.html`, `shorekind.html`, `croquet.html`, `calendars.html`,
  `notepads.html`, `task-board.html` and `shorekind-ai.html` cover the projects.
- `sample-task.js` runs the preset task walkthrough entirely in the browser.
  It has no access to any private account or live data.
- `about.html`: background, professional enquiries and GitHub.
- `assets/`: project artwork, favicon and locally served DM Sans font.
  The font license is in `assets/fonts/OFL.txt`.

## Approved design

A warm-white sidebar holds the three-line title, **Design / & Digital /
Products**, and the project index. Each title line is individually sized to the
same width, preserving the font's natural proportions. The visible top of the
heading aligns with the project boxes. A shared gutter aligns the name, title
and gallery edges. A blue-teal field holds
six separate project boxes with deep-blue borders and pale interiors. The
desktop gallery leads with AI at Shorekind and the personal assistant, then
croquet applications and the diary, followed by calendars and notepads. Artwork keeps its original
proportions within these shared row boundaries.

At smaller widths the title moves above the gallery. On phones, the boxes stack
in a single column and the project index becomes an expandable disclosure.
There are no decorative shadows, numbered sections or captions below images.
Project headings and artwork link to their detail pages.

## Artwork and accessibility

The gallery uses project artwork and interface screenshots. Assistant screenshots
show the actual interface populated offline with fictional tasks and chat.
The shop report and messages are illustrative. Keep both examples free of
private correspondence, live workspace links and credentials.
The diary front and the hoodie garment are cropped with CSS; their original
source proportions and content are retained. The Cardiff calendar is encoded
as a full-resolution WebP for a smaller download. The Wrong Ball image is a
development screenshot, not an embedded interactive app.

All pages have skip links, meaningful image alternatives and visible keyboard
focus. Native image dialogs support Escape, a Close button, and focus returning
to the triggering link. Content, project navigation and original-image links
remain usable without JavaScript. The mobile index stays expanded without it.

## Run and publish

Open `index.html` in a browser, or serve this directory with a static web server.
No package installation or build is required.

GitHub Pages publishes the root of the `main` branch. Relative URLs keep the
site working under `/Portfolio/`, and `.nojekyll` keeps deployment static.

The ignored `dist/` and `.openai/` directories are local preview configuration
and are not required by GitHub Pages. Keep local QA fixtures outside the published tree.
