# DanceAtlas

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

Atlas tanců s animovanými stopami, metronomem a nastavitelným tempem v jediném souboru HTML.

**Verze** · 1.0.0 · **Naposledy aktualizováno** · 2026-12-13

**Jazyky rozhraní** · English, Română, Français, Italiano, Español, Português, Deutsch, Magyar, Українська, Romani čhib, Türkçe, Qırımtatarca, Русский, Српски, Slovenčina, Български, Hrvatski, Ελληνικά, ייִדיש, Čeština, Polski, Հայերեն, Русиньскый язык, Shqip, Македонски, Esperanto, Latina (popisy tanců jsou v rumunštině)

564 tanců ve 44 rodinách: společenské, latinskoamerické, swing, street, rumunské lidové podle regionů, Balkán, Afrika, Asie, Latinská Amerika, historické tance, balet a tance s rekvizitami. U každého tance: animované stopy na podlaze, metronom, nastavitelné tempo, počítání dob, kroky, držení těla, tipy a časté chyby.

## Použití

Otevřete `index.html` v prohlížeči: nepotřebujete server, účet ani připojení k síti. Přes https lze aplikaci nainstalovat a funguje offline. Kliknutím na verzi se otevře dialog „Transparentnost“ (externí požadavky: 0, co se ukládá lokálně, deklarovaný SHA-256).

## Soukromí

Žádný účet, žádné sledování, žádné externí požadavky (CSP `connect-src 'none'`). Jediná lokální data: tance označené jako „naučené“ (`danceatlas.invatate`) a jazyk. Záloha `.fff.json` z dialogu „Transparentnost“.

## Omezení

Obsah byl napsán z paměti jazykovými modely a **nebyl zkontrolován učitelem tance**; kroky berte jako orientační. Nepravidelné rytmy (např. 2+2+3) jsou popsány textem; metronom tiká rovnoměrně. Překlady rozhraní (fr, it, es, pt, de, hu) jsou strojové a nezkontrolovali je rodilí mluvčí.

## Vývoj

Zdrojové soubory jsou v `src/` (`template.html`, `data/*.json`, `i18n/ui.json`). `node src/validate.js src/data/*.json`, `node src/build.js`, poté sada fff (viz `CONTRIBUTING.md`). Soubor `index.html` neupravujte přímo.

## Licence

Apache License 2.0 (viz `LICENSE` a `NOTICE`). Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio). Součást kolekce [chiuta.ro](https://chiuta.ro).
