# Meet Your Feelings · complete prototype

This folder is a static bilingual website. Open `index.html` through a local web server; no build step or framework is required.

## Pages

- `index.html` — home and four emotion entrances
- `sadness.html`, `happiness.html`, `anger.html`, `fear.html` — complete six-step explorations
- `resources.html` — official picture-book links and visual notes
- `science.html` — research ideas and source links

## Add or revise emotion content

All emotion copy lives in `assets/js/data.js`. Each emotion uses the same six fields:

`feel → name → stay → understand → respond → reflect`

Every visible string has an `{ en, zh }` pair. Keep both versions complete so the language switch never mixes languages.

To add a new emotion:

1. Copy one emotion object in `assets/js/data.js` and change its key, accent, and bilingual content.
2. Copy an existing emotion HTML file and change its `data-emotion` value.
3. Add the new page to the emotion entrance grid in `index.html`.
4. Add the new key to `NEXT_EMOTION` in `assets/js/app.js` if it should appear in the next-emotion navigation.

## Change resource links

The two official picture-book links are in `resources.html`. Replace only the `href` values if a different regional publisher page is preferred. Avoid placing copyrighted book PDFs in this folder unless distribution permission is confirmed.

Research links are in `science.html` and open in a new tab.

## Visual assets

- `assets/img/promo-map.png` — full promotional experience map
- `assets/img/awareness-map.png` — personal-awareness visual note

The characters used in the interface are original CSS-drawn shapes. They borrow only high-level paper, crayon, collage, and hand-drawn qualities from the visual references.
