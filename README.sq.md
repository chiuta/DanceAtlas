# DanceAtlas

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

Një atlas kërcimesh me gjurmë këmbësh të animuara, metronom dhe tempo të rregullueshme, në një skedar të vetëm HTML.

**Versioni** · 1.0.0 · **Përditësuar së fundi** · 2026-12-13

**Gjuhët e ndërfaqes** · English, Română, Français, Italiano, Español, Português, Deutsch, Magyar, Українська, Romani čhib, Türkçe, Qırımtatarca, Русский, Српски, Slovenčina, Български, Hrvatski, Ελληνικά, ייִדיש, Čeština, Polski, Հայերեն, Русиньскый язык, Shqip, Македонски, Esperanto, Latina (përshkrimet e kërcimeve janë në rumanisht)

564 kërcime në 44 familje: kërcime salloni, latine, swing, rrugore, folklorike rumune sipas rajoneve, Ballkani, Afrika, Azia, Amerika Latine, kërcime historike, balet dhe kërcime me objekte. Për çdo kërcim: gjurmë këmbësh të animuara në dysheme, metronom, tempo e rregullueshme, numërim i rrahjeve, hapa, qëndrim, këshilla dhe gabime të zakonshme.

## Përdorimi

Hap `index.html` në një shfletues: nuk nevojitet server, llogari apo rrjet. Mbi https mund të instalohet dhe punon pa internet. Klikimi mbi versionin hap dritaren “Transparenca” (kërkesa të jashtme: 0, çfarë ruhet lokalisht, SHA-256 i deklaruar).

## Privatësia

Pa llogari, pa gjurmim, pa kërkesa të jashtme (CSP `connect-src 'none'`). Të vetmet të dhëna lokale: kërcimet e shënuara si “të mësuara” (`danceatlas.invatate`) dhe gjuha. Kopja rezervë `.fff.json` nga dritarja “Transparenca”.

## Kufizimet

Përmbajtja është shkruar përmendsh nga modele gjuhësore dhe **nuk është kontrolluar nga një instruktor kërcimi**; hapat shiko si orientues. Ritmet e pabarabarta (p.sh. 2+2+3) përshkruhen me tekst; metronomi rreh në mënyrë të njëtrajtshme. Përkthimet e ndërfaqes (fr, it, es, pt, de, hu) janë bërë me makinë dhe nuk janë kontrolluar nga folës amtarë.

## Zhvillimi

Burimet gjenden te `src/` (`template.html`, `data/*.json`, `i18n/ui.json`). `node src/validate.js src/data/*.json`, `node src/build.js`, pastaj kiti fff (shih `CONTRIBUTING.md`). Mos e modifiko drejtpërdrejt `index.html`.

## Licenca

Apache License 2.0 (shih `LICENSE` dhe `NOTICE`). Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio). Pjesë e koleksionit [chiuta.ro](https://chiuta.ro).
