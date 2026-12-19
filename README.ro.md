# DanceAtlas

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

Atlas de dansuri cu tălpi animate, metronom și tempo reglabil, într-un singur fișier HTML.

**Versiune** · 1.0.0 · **Ultima actualizare** · 2026-12-13

**Limbile interfeței** · English, Română, Français, Italiano, Español, Português, Deutsch, Magyar, Українська, Romani čhib, Türkçe, Qırımtatarca, Русский, Српски, Slovenčina, Български, Hrvatski, Ελληνικά, ייִדיש, Čeština, Polski, Հայերեն, Русиньскый язык, Shqip, Македонски, Esperanto, Latina (descrierile dansurilor sunt în română)

564 de dansuri în 44 de familii: salon, latino, swing, street, folclor românesc pe regiuni, Balcani, Africa, Asia, America Latină, dansuri istorice, balet și dansuri cu obiecte. Pentru fiecare dans: tălpi animate pe podea, metronom, tempo reglabil, numărătoare pe bătăi, pași, ținută, sfaturi și greșeli frecvente.

## Utilizare

Deschide `index.html` în browser: nu are nevoie de server, cont sau rețea. Pe https se poate instala și funcționează offline. Click pe versiune deschide dialogul „Transparență” (cereri externe: 0, ce se stochează local, SHA-256 declarat).

## Confidențialitate

Fără cont, fără urmărire, fără cereri externe (CSP `connect-src 'none'`). Singura dată salvată local: dansurile marcate „învățate” (`danceatlas.invatate`) și limba. Copie de siguranță `.fff.json` din dialogul „Transparență”.

## Limite

Conținutul a fost scris din memorie de modele de limbaj și **nu a fost verificat de un instructor de dans**; tratează pașii ca orientativi. Ritmurile inegale (de ex. 2+2+3) sunt descrise în text, metronomul bate uniform. Traducerile interfeței (fr, it, es, pt, de, hu) sunt automate și neverificate de vorbitori nativi.

## Dezvoltare

Sursele sunt în `src/` (`template.html`, `data/*.json`, `i18n/ui.json`). `node src/validate.js src/data/*.json`, `node src/build.js`, apoi kitul fff (vezi `CONTRIBUTING.md`). Nu edita `index.html` direct.

## Licență

Apache License 2.0 (vezi `LICENSE` și `NOTICE`). Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio). Parte din colecția [chiuta.ro](https://chiuta.ro).
