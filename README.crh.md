# DanceAtlas

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

Areketli ayaq izleri, metronom ve ayarlanıp olğan tempo ile bir HTML dosyasında oyun atlası.

**Versiya** · 1.0.0 · **Soñki yañartuv** · 2026-12-13

**Interfeys tilleri** · English, Română, Français, Italiano, Español, Português, Deutsch, Magyar, Українська, Romani čhib, Türkçe, Qırımtatarca, Русский, Српски, Slovenčina, Български, Hrvatski, Ελληνικά, ייִדיש, Čeština, Polski, Հայերեն, Русиньскый язык, Shqip, Македонски, Esperanto, Latina (oyun tarifleri rumın tilindedir)

44 ailede 564 oyun: balroom, latin, swing, sokaq, mıntıqalar boyunca rumın halq oyunları, Balqanlar, Afrika, Asiya, Latin Amerika, tarihiy oyunlar, balet ve eşyalı oyunlar. Er oyun içün: yerde areketli ayaq izleri, metronom, ayarlanıp olğan tempo, urış sayımı, adımlar, duruş, tevsiyeler ve fenalıqlar.

## Qullanuv

`index.html` dosyasını brauzerde açıñız: server, hesap yaki ağ kerek degil. https üzerinden quruluğa ve oflayn çalışa. Versiyağa basqanda “Şeffaflıq” penceresi açıla (haricî soraular: 0, yerlide saqlanğanlar, beyan etilgen SHA-256).

## Mahremlik

Hesap yoq, közetüv yoq, haricî soraular yoq (CSP `connect-src 'none'`). Yerlide saqlanğan yalñız malümat: “öğrenildi” dep işaretlengen oyunlar (`danceatlas.invatate`) ve til. “Şeffaflıq” penceresinden `.fff.json` zapas nusxası alına.

## Sıñırlar

Mazmun til modelleri tarafından hatırdan yazıldı ve **oyun muallimi tarafından teşkerilmedi**; adımlarnı taxminiy sayıñız. Teñ olmağan ritmler (meselâ 2+2+3) metin ile tasvirlene; metronom teñ urа. Interfeys tercimeleri (fr, it, es, pt, de, hu) maşina ile yapılğan ve ana tilinde laf etkenler tarafından teşkerilmedi.

## İşlep çıqaruv

Menbalar `src/` içindedir (`template.html`, `data/*.json`, `i18n/ui.json`). `node src/validate.js src/data/*.json`, `node src/build.js`, soñra fff kiti (bak: `CONTRIBUTING.md`). `index.html` dosyasını doğrudan deñiştirmeñiz.

## Lisenziya

Apache License 2.0 (bak: `LICENSE` ve `NOTICE`). Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio). [chiuta.ro](https://chiuta.ro) kollektsiyasınıñ bir parçasıdır.
