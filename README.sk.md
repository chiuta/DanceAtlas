# DanceAtlas

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

Atlas tancov s animovanými stopami chodidiel, metronómom a nastaviteľným tempom v jedinom súbore HTML.

**Verzia** · 1.0.0 · **Posledná aktualizácia** · 2026-12-13

**Jazyky rozhrania** · English, Română, Français, Italiano, Español, Português, Deutsch, Magyar, Українська, Romani čhib, Türkçe, Qırımtatarca, Русский, Српски, Slovenčina, Български, Hrvatski, Ελληνικά, ייִדיש, Čeština, Polski, Հայերեն, Русиньскый язык, Shqip, Македонски, Esperanto, Latina (opisy tancov sú v rumunčine)

564 tancov v 44 rodinách: spoločenské, latinskoamerické, swing, street, rumunské ľudové podľa regiónov, Balkán, Afrika, Ázia, Latinská Amerika, historické tance, balet a tance s rekvizitami. Pri každom tanci: animované stopy chodidiel na podlahe, metronóm, nastaviteľné tempo, počítanie dôb, kroky, držanie tela, tipy a časté chyby.

## Použitie

Otvorte `index.html` v prehliadači: netreba server, účet ani sieť. Cez https sa dá nainštalovať a funguje offline. Kliknutím na verziu sa otvorí okno „Transparentnosť“ (externé požiadavky: 0, čo sa ukladá lokálne, deklarovaný SHA-256).

## Súkromie

Bez účtu, bez sledovania, bez externých požiadaviek (CSP `connect-src 'none'`). Jediné lokálne údaje: tance označené ako „naučené“ (`danceatlas.invatate`) a jazyk. Záloha `.fff.json` z okna „Transparentnosť“.

## Obmedzenia

Obsah napísali z pamäte jazykové modely a **neskontroloval ho inštruktor tanca**; kroky berte ako orientačné. Nerovnomerné rytmy (napr. 2+2+3) sú opísané textom; metronóm tikká rovnomerne. Preklady rozhrania (fr, it, es, pt, de, hu) sú strojové a nekontrolovali ich rodení hovoriaci.

## Vývoj

Zdroje sú v `src/` (`template.html`, `data/*.json`, `i18n/ui.json`). `node src/validate.js src/data/*.json`, `node src/build.js`, potom súprava fff (pozri `CONTRIBUTING.md`). `index.html` neupravujte priamo.

## Licencia

Apache License 2.0 (pozri `LICENSE` a `NOTICE`). Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio). Súčasť zbierky [chiuta.ro](https://chiuta.ro).
