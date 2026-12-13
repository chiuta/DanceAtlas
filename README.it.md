# DanceAtlas

[Română](README.ro.md) · [English](README.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md)

Atlante di balli con orme animate, metronomo e tempo regolabile, in un unico file HTML.

**Versione** · 1.0.0 · **Ultimo aggiornamento** · 2026-12-13

**Lingue dell'interfaccia** · Română, English, Français, Italiano, Español, Português, Deutsch, Magyar (le descrizioni dei balli sono in rumeno)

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
