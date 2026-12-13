# Contributing

The project is a single HTML file with no dependencies and no network. Keep it that way: no CDN, no `fetch`, no external fonts or libraries.

## Layout
- `src/template.html` — the interface (HTML, CSS, JS). `src/data/*.json` — dances by family (schema in `src/BRIEF.md`). `src/i18n/ui.json` — interface texts in 8 languages (generated from `src/i18n/ui.py`).
- `src/build.js` — assembles `index.html`. **Do not edit `index.html` directly.**
- `src/validate.js` și `src/audit.js` — schema validation and quality audit.

## Workflow
```
node src/validate.js src/data/*.json
node src/build.js
# then the shared kit (from the chiuta.github.io repository):
node fff-kit/build.mjs release . --bump patch   # apply + fixcsp + info + check; also run pwa.mjs apply the first time
```
New dance: add an object to the matching family file (unique kebab-case `id`, closed figures, `beats` a multiple of the meter). Say honestly when sources disagree.

License: Apache-2.0 (see `LICENSE`); contributions are under the same license.
