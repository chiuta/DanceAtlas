# DanceAtlas

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

A dance atlas with animated footprints, metronome and adjustable tempo, in a single HTML file.

**Version** · 1.0.0 · **Last updated** · 2026-12-13

**Interface languages** · English, Română, Français, Italiano, Español, Português, Deutsch, Magyar, Українська, Romani čhib, Türkçe, Qırımtatarca, Русский, Српски, Slovenčina, Български, Hrvatski, Ελληνικά, ייִדיש, Čeština, Polski, Հայերեն, Русиньскый язык, Shqip, Македонски, Esperanto, Latina (dance descriptions are in Romanian)

564 dances in 44 families: ballroom, Latin, swing, street, Romanian folk by region, Balkans, Africa, Asia, Latin America, historical dances, ballet and prop dances. For each dance: animated footprints on the floor, metronome, adjustable tempo, beat counting, steps, posture, tips and common mistakes.

## Usage

Open `index.html` in a browser: no server, account or network needed. Over https it can be installed and works offline. Clicking the version opens the “Transparency” dialog (external requests: 0, what is stored locally, declared SHA-256).

## Privacy

No account, no tracking, no external requests (CSP `connect-src 'none'`). The only local data: dances marked “learned” (`danceatlas.invatate`) and the language. `.fff.json` backup from the “Transparency” dialog.

## Limits

The content was written from memory by language models and **has not been checked by a dance instructor**; treat the steps as indicative. Uneven rhythms (e.g. 2+2+3) are described in text; the metronome ticks evenly. Interface translations (fr, it, es, pt, de, hu) are machine-made and not checked by native speakers.

## Development

Sources are in `src/` (`template.html`, `data/*.json`, `i18n/ui.json`). `node src/validate.js src/data/*.json`, `node src/build.js`, then the fff kit (see `CONTRIBUTING.md`). Do not edit `index.html` directly.

## License

Apache License 2.0 (see `LICENSE` and `NOTICE`). Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio). Part of the [chiuta.ro](https://chiuta.ro) collection.
