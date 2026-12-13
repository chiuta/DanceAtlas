# Istoric versiuni / Changelog

## Neversionat — 2026-12 (îmbunătățiri)

- Tastatură: bara de figuri respectă modelul ARIA «tablist» (săgeți, Home/End, un singur oprire de Tab); înainte, săgețile pe o filă avansau pașii dansului în loc să schimbe figura.
- Robustețe: lista «învățate» din localStorage este validată (doar șiruri, max. 5000).
- Teste: `tests/tablist.test.mjs` (`npm test`).

## 1.0.0 — 2026-12-13

- Mobil: conținutul dansului nu mai rămânea ascuns sub antet (kitul rescria regulile cu `vh` și suprascria stilul pentru ecrane mici); bara de zoom a kitului e oprită (`fff-view`), butoane de comandă pe tot rândul, loc liber pentru butonul ✕ al kitului. / Mobile: the dance content was pushed below the fold (the kit rewrote `vh` rules and overrode the small-screen layout); kit zoom bar off, full-width controls, room for the kit's ✕ button.

- Interfață mai clară pe telefon: butonul „Alege alt dans” arată dansul curent, căutarea și familiile se închid corect, selectorul de limbă e mereu la vedere, ținte tactile de 44 px; texte românești corectate („564 de dansuri”, „Măsura muzicală”). / Clearer mobile UI: the dance switcher shows the current dance, filters collapse properly, the language selector is always visible, 44 px touch targets; Romanian wording fixed.

- 564 de dansuri în 44 de familii; tălpi animate, metronom, tempo reglabil, numărătoare, note, „învățat” salvat local. / 564 dances in 44 families; animated footprints, metronome, adjustable tempo, counting, notes, locally saved “learned” flag.
- fff-kit 1.8.3 (`core, store, dialog, label, bundle, a11y, view, ux, share, exit, qr, p2p, sync, history`): dialogul „Transparență”, copie `.fff.json`, accesibilitate, zoom, distribuire. / fff-kit 1.8.3: “Transparency” dialog, `.fff.json` backup, accessibility, zoom, sharing.
- Interfață și README în cele 27 de limbi ale portofoliului chiuta.ro (8 de bază + 19; idișul de la dreapta la stânga); traduse cu IA, fără revizie nativă; descrierile dansurilor rămân în română. / UI and README in the 27 portfolio languages (8 core + 19; Yiddish right-to-left); AI-translated, no native review; dance descriptions stay in Romanian. Sursele: `src/i18n/translations/`.
- PWA (manifest, service worker, iconițe), CSP strict fără resurse externe (fonturile Google au fost scoase), imagine de distribuire `og-image.png`. / PWA, strict CSP with no external resources (Google Fonts removed), share image.
- Semnătura colecției chiuta.ro și licența Apache-2.0 (`LICENSE`, `NOTICE`). / chiuta.ro collection signature and Apache-2.0 license.
- Cheia de stocare: `danceatlas.invatate` (înainte `dans-invatate`). / Storage key renamed.
