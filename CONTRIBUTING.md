# Contribuții

Proiectul e un singur fișier HTML, fără dependențe și fără rețea. Păstrează regula: fără CDN, fără `fetch`, fără fonturi sau biblioteci externe.

## Structura
- `src/template.html` — interfața (HTML, CSS, JS). `src/data/*.json` — dansurile pe familii (schema în `src/BRIEF.md`). `src/i18n/ui.json` — textele interfeței în 8 limbi (generat din `src/i18n/ui.py`).
- `src/build.js` — asamblează `index.html`. **Nu edita `index.html` direct.**
- `src/validate.js` și `src/audit.js` — validarea schemei și auditul de calitate.

## Flux
```
node src/validate.js src/data/*.json
node src/build.js
# apoi kitul comun (din depozitul chiuta.github.io): 
node fff-kit/build.mjs release . --bump patch   # apply + fixcsp + info + check; rulează și pwa.mjs apply la prima instalare
```
Un dans nou: un obiect în fișierul familiei potrivite (`id` unic, kebab-case, figuri închise, `beats` multiplu al măsurii). Spune onest dacă o sursă diferă de alta.

Licență: Apache-2.0 (vezi `LICENSE`); contribuțiile sunt sub aceeași licență.
