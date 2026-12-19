# DanceAtlas

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

Hareketli ayak izleri, metronom ve ayarlanabilir tempo içeren, tek bir HTML dosyasında dans atlası.

**Sürüm** · 1.0.0 · **Son güncelleme** · 2026-12-13

**Arayüz dilleri** · English, Română, Français, Italiano, Español, Português, Deutsch, Magyar, Українська, Romani čhib, Türkçe, Qırımtatarca, Русский, Српски, Slovenčina, Български, Hrvatski, Ελληνικά, ייִדיש, Čeština, Polski, Հայերեն, Русиньскый язык, Shqip, Македонски, Esperanto, Latina (dans açıklamaları Rumencedir)

44 ailede 564 dans: salon, Latin, swing, sokak, bölgelere göre Rumen halk dansları, Balkanlar, Afrika, Asya, Latin Amerika, tarihî danslar, bale ve nesneli danslar. Her dans için: zeminde hareketli ayak izleri, metronom, ayarlanabilir tempo, vuruş sayımı, adımlar, duruş, ipuçları ve sık yapılan hatalar.

## Kullanım

`index.html` dosyasını tarayıcıda açın: sunucu, hesap ya da ağ gerekmez. https üzerinden kurulabilir ve çevrimdışı çalışır. Sürüme tıklamak “Şeffaflık” penceresini açar (harici istekler: 0, yerelde saklananlar, beyan edilen SHA-256).

## Gizlilik

Hesap yok, izleme yok, harici istek yok (CSP `connect-src 'none'`). Yerelde tutulan tek veri: “öğrenildi” olarak işaretlenen danslar (`danceatlas.invatate`) ve dil. “Şeffaflık” penceresinden `.fff.json` yedeği alınabilir.

## Sınırlar

İçerik dil modelleri tarafından hafızadan yazılmıştır ve **bir dans eğitmeni tarafından denetlenmemiştir**; adımları yaklaşık kabul edin. Eşit olmayan ritimler (örn. 2+2+3) metinle anlatılır; metronom eşit aralıkla tıklar. Arayüz çevirileri (fr, it, es, pt, de, hu) makine çevirisidir ve anadili konuşanlarca denetlenmemiştir.

## Geliştirme

Kaynaklar `src/` içindedir (`template.html`, `data/*.json`, `i18n/ui.json`). `node src/validate.js src/data/*.json`, `node src/build.js`, ardından fff kiti (bkz. `CONTRIBUTING.md`). `index.html` dosyasını doğrudan düzenlemeyin.

## Lisans

Apache License 2.0 (bkz. `LICENSE` ve `NOTICE`). Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio). [chiuta.ro](https://chiuta.ro) koleksiyonunun bir parçasıdır.
