# DanceAtlas

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

Atlas plesova s animiranim otiscima stopala, metronomom i podesivim tempom, u jednoj HTML datoteci.

**Verzija** · 1.0.0 · **Zadnje ažuriranje** · 2026-12-13

**Jezici sučelja** · English, Română, Français, Italiano, Español, Português, Deutsch, Magyar, Українська, Romani čhib, Türkçe, Qırımtatarca, Русский, Српски, Slovenčina, Български, Hrvatski, Ελληνικά, ייִדיש, Čeština, Polski, Հայերեն, Русиньскый язык, Shqip, Македонски, Esperanto, Latina (opisi plesova su na rumunjskom)

564 plesa u 44 skupine: standardni, latinskoamerički, swing, ulični, rumunjski narodni po regijama, Balkan, Afrika, Azija, Latinska Amerika, povijesni plesovi, balet i plesovi s rekvizitima. Za svaki ples: animirani otisci stopala na podu, metronom, podesivi tempo, brojanje dobi, koraci, držanje, savjeti i česte pogreške.

## Upotreba

Otvorite `index.html` u pregledniku: ne trebaju poslužitelj, račun ni mreža. Preko https-a se može instalirati i radi izvan mreže. Klik na verziju otvara prozor „Transparentnost“ (vanjski zahtjevi: 0, što se sprema lokalno, deklarirani SHA-256).

## Privatnost

Bez računa, bez praćenja, bez vanjskih zahtjeva (CSP `connect-src 'none'`). Jedini lokalni podaci: plesovi označeni kao „naučeno“ (`danceatlas.invatate`) i jezik. Sigurnosna kopija `.fff.json` iz prozora „Transparentnost“.

## Ograničenja

Sadržaj su po sjećanju napisali jezični modeli i **nije ga provjerio instruktor plesa**; korake smatrajte okvirnima. Nejednaki ritmovi (npr. 2+2+3) opisani su tekstom; metronom otkucava ravnomjerno. Prijevodi sučelja (fr, it, es, pt, de, hu) strojni su i nisu ih provjerili izvorni govornici.

## Razvoj

Izvori su u `src/` (`template.html`, `data/*.json`, `i18n/ui.json`). `node src/validate.js src/data/*.json`, `node src/build.js`, zatim fff komplet (vidi `CONTRIBUTING.md`). Ne uređujte `index.html` izravno.

## Licenca

Apache License 2.0 (vidi `LICENSE` i `NOTICE`). Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio). Dio zbirke [chiuta.ro](https://chiuta.ro).
