# DanceAtlas

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

Danca atlaso kun animaciitaj piedspuroj, metronomo kaj alĝustigebla tempo, en unu HTML-dosiero.

**Versio** · 1.0.0 · **Laste ĝisdatigita** · 2026-12-13

**Lingvoj de la interfaco** · English, Română, Français, Italiano, Español, Português, Deutsch, Magyar, Українська, Romani čhib, Türkçe, Qırımtatarca, Русский, Српски, Slovenčina, Български, Hrvatski, Ελληνικά, ייִדיש, Čeština, Polski, Հայերեն, Русиньскый язык, Shqip, Македонски, Esperanto, Latina (la priskriboj de la dancoj estas en la rumana)

564 dancoj en 44 familioj: societaj, latinaj, svingo, stratdancoj, rumana popoldanco laŭ regionoj, Balkanoj, Afriko, Azio, Latinameriko, historiaj dancoj, baleto kaj dancoj kun objektoj. Por ĉiu danco: animaciitaj piedspuroj sur la planko, metronomo, alĝustigebla tempo, kalkulado de taktoj, paŝoj, sinteno, konsiloj kaj oftaj eraroj.

## Uzado

Malfermu `index.html` en retumilo: ne necesas servilo, konto nek reto. Per https ĝi instaleblas kaj funkcias senrete. Klako sur la versio malfermas la dialogon “Travidebleco” (eksteraj petoj: 0, kio estas konservata loke, deklarita SHA-256).

## Privateco

Neniu konto, neniu spurado, neniuj eksteraj petoj (CSP `connect-src 'none'`). La nuraj lokaj datumoj: dancoj markitaj kiel “lernitaj” (`danceatlas.invatate`) kaj la lingvo. Rezerva kopio `.fff.json` el la dialogo “Travidebleco”.

## Limoj

La enhavo estis verkita el memoro de lingvomodeloj kaj **ne estis kontrolita de dancinstruisto**; rigardu la paŝojn kiel proksimumajn. Malegalaj ritmoj (ekz. 2+2+3) estas priskribitaj per teksto; la metronomo tiktakas egale. La tradukoj de la interfaco (fr, it, es, pt, de, hu) estas maŝinaj kaj ne kontrolitaj de denaskaj parolantoj.

## Evoluigo

La fontoj troviĝas en `src/` (`template.html`, `data/*.json`, `i18n/ui.json`). `node src/validate.js src/data/*.json`, `node src/build.js`, poste la fff-ilaro (vidu `CONTRIBUTING.md`). Ne redaktu `index.html` rekte.

## Licenco

Apache License 2.0 (vidu `LICENSE` kaj `NOTICE`). Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio). Parto de la kolekto [chiuta.ro](https://chiuta.ro).
