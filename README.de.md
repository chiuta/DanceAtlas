# DanceAtlas

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

Tanzatlas mit animierten Fußspuren, Metronom und einstellbarem Tempo in einer einzigen HTML-Datei.

**Version** · 1.0.0 · **Letzte Aktualisierung** · 2026-12-13

**Sprachen der Oberfläche** · English, Română, Français, Italiano, Español, Português, Deutsch, Magyar, Українська, Romani čhib, Türkçe, Qırımtatarca, Русский, Српски, Slovenčina, Български, Hrvatski, Ελληνικά, ייִדיש, Čeština, Polski, Հայերեն, Русиньскый язык, Shqip, Македонски, Esperanto, Latina (die Tanzbeschreibungen sind auf Rumänisch)

564 Tänze in 44 Familien: Gesellschaftstänze, Latein, Swing, Street, rumänische Folklore nach Region, Balkan, Afrika, Asien, Lateinamerika, historische Tänze, Ballett und Tänze mit Gegenständen. Zu jedem Tanz: animierte Fußspuren auf dem Boden, Metronom, einstellbares Tempo, Zählzeiten, Schritte, Haltung, Tipps und häufige Fehler.

## Verwendung

`index.html` im Browser öffnen: kein Server, kein Konto, kein Netz nötig. Über https installierbar und offline nutzbar. Ein Klick auf die Version öffnet den Dialog „Transparenz“ (externe Anfragen: 0, lokal gespeicherte Daten, deklarierter SHA-256).

## Datenschutz

Kein Konto, kein Tracking, keine externen Anfragen (CSP `connect-src 'none'`). Einzige lokale Daten: als „gelernt“ markierte Tänze (`danceatlas.invatate`) und die Sprache. `.fff.json`-Sicherung im Dialog „Transparenz“.

## Grenzen

Der Inhalt wurde von Sprachmodellen aus dem Gedächtnis geschrieben und **nicht von einer Tanzlehrkraft geprüft**; die Schritte sind als Orientierung zu verstehen. Ungerade Rhythmen (z. B. 2+2+3) stehen im Text; das Metronom schlägt gleichmäßig. Die Übersetzungen der Oberfläche (fr, it, es, pt, de, hu) sind maschinell und nicht von Muttersprachlern geprüft.

## Entwicklung

Die Quellen liegen in `src/` (`template.html`, `data/*.json`, `i18n/ui.json`). `node src/validate.js src/data/*.json`, `node src/build.js`, danach das fff-Kit (siehe `CONTRIBUTING.md`). `index.html` nicht direkt bearbeiten.

## Lizenz

Apache License 2.0 (siehe `LICENSE` und `NOTICE`). Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio). Teil der Sammlung [chiuta.ro](https://chiuta.ro).
