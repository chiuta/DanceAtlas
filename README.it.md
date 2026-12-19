# DanceAtlas

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

Atlante di balli con orme animate, metronomo e tempo regolabile, in un unico file HTML.

**Versione** · 1.0.0 · **Ultimo aggiornamento** · 2026-12-13

**Lingue dell'interfaccia** · English, Română, Français, Italiano, Español, Português, Deutsch, Magyar, Українська, Romani čhib, Türkçe, Qırımtatarca, Русский, Српски, Slovenčina, Български, Hrvatski, Ελληνικά, ייִדיש, Čeština, Polski, Հայերեն, Русиньскый язык, Shqip, Македонски, Esperanto, Latina (le descrizioni dei balli sono in rumeno)

564 balli in 44 famiglie: liscio, latino, swing, street, folclore rumeno per regione, Balcani, Africa, Asia, America Latina, balli storici, balletto e balli con oggetti. Per ogni ballo: orme animate sul pavimento, metronomo, tempo regolabile, conteggio dei tempi, passi, postura, consigli ed errori frequenti.

## Uso

Apri `index.html` in un browser: nessun server, account o rete. Su https si può installare e funziona offline. Un clic sulla versione apre la finestra «Trasparenza» (richieste esterne: 0, dati salvati in locale, SHA-256 dichiarato).

## Privacy

Nessun account, nessun tracciamento, nessuna richiesta esterna (CSP `connect-src 'none'`). Unici dati locali: i balli segnati come «imparati» (`danceatlas.invatate`) e la lingua. Copia `.fff.json` dalla finestra «Trasparenza».

## Limiti

Il contenuto è stato scritto a memoria da modelli linguistici e **non è stato verificato da un insegnante di ballo**; considera i passi indicativi. I ritmi irregolari (es. 2+2+3) sono descritti nel testo; il metronomo batte in modo uniforme. Le traduzioni dell'interfaccia (fr, it, es, pt, de, hu) sono automatiche e non verificate da madrelingua.

## Sviluppo

I sorgenti sono in `src/` (`template.html`, `data/*.json`, `i18n/ui.json`). `node src/validate.js src/data/*.json`, `node src/build.js`, poi il kit fff (vedi `CONTRIBUTING.md`). Non modificare `index.html` direttamente.

## Licenza

Apache License 2.0 (vedi `LICENSE` e `NOTICE`). Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio). Parte della collezione [chiuta.ro](https://chiuta.ro).
