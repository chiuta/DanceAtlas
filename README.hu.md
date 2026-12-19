# DanceAtlas

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

Táncatlasz animált lábnyomokkal, metronómmal és állítható tempóval, egyetlen HTML-fájlban.

**Verzió** · 1.0.0 · **Utolsó frissítés** · 2026-12-13

**A felület nyelvei** · English, Română, Français, Italiano, Español, Português, Deutsch, Magyar, Українська, Romani čhib, Türkçe, Qırımtatarca, Русский, Српски, Slovenčina, Български, Hrvatski, Ελληνικά, ייִדיש, Čeština, Polski, Հայերեն, Русиньскый язык, Shqip, Македонски, Esperanto, Latina (a táncleírások románul vannak)

564 tánc 44 családban: társastánc, latin, swing, street, román néptánc régiók szerint, Balkán, Afrika, Ázsia, Latin-Amerika, történeti táncok, balett és tárgyas táncok. Minden tánchoz: animált lábnyomok a padlón, metronóm, állítható tempó, ütemszámolás, lépések, testtartás, tippek és gyakori hibák.

## Használat

Nyisd meg az `index.html` fájlt böngészőben: nem kell szerver, fiók vagy hálózat. https-en telepíthető és offline is működik. A verzióra kattintva megnyílik az „Átláthatóság” ablak (külső kérések: 0, helyben tárolt adatok, megadott SHA-256).

## Adatvédelem

Nincs fiók, nincs követés, nincsenek külső kérések (CSP `connect-src 'none'`). Az egyetlen helyi adat: a „megtanultnak” jelölt táncok (`danceatlas.invatate`) és a nyelv. `.fff.json` mentés az „Átláthatóság” ablakból.

## Korlátok

A tartalmat nyelvi modellek írták emlékezetből, és **táncoktató nem ellenőrizte**; a lépéseket tájékoztató jellegűnek tekintsd. A szabálytalan ritmusokat (pl. 2+2+3) a szöveg írja le; a metronóm egyenletesen üt. A felület fordításai (fr, it, es, pt, de, hu) gépiek, anyanyelvi beszélő nem ellenőrizte őket.

## Fejlesztés

A források az `src/` mappában vannak (`template.html`, `data/*.json`, `i18n/ui.json`). `node src/validate.js src/data/*.json`, `node src/build.js`, majd az fff-kit (lásd `CONTRIBUTING.md`). Ne szerkeszd közvetlenül az `index.html`-t.

## Licenc

Apache License 2.0 (lásd `LICENSE` és `NOTICE`). Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio). A [chiuta.ro](https://chiuta.ro) gyűjtemény része.
