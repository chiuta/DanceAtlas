# DanceAtlas

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

Atlas de danses avec empreintes animées, métronome et tempo réglable, dans un seul fichier HTML.

**Version** · 1.0.0 · **Dernière mise à jour** · 2026-12-13

**Langues de l'interface** · English, Română, Français, Italiano, Español, Português, Deutsch, Magyar, Українська, Romani čhib, Türkçe, Qırımtatarca, Русский, Српски, Slovenčina, Български, Hrvatski, Ελληνικά, ייִדיש, Čeština, Polski, Հայերեն, Русиньскый язык, Shqip, Македонски, Esperanto, Latina (les descriptions des danses sont en roumain)

564 danses en 44 familles : danses de salon, latines, swing, street, folklore roumain par région, Balkans, Afrique, Asie, Amérique latine, danses historiques, ballet et danses avec accessoires. Pour chaque danse : empreintes animées sur le sol, métronome, tempo réglable, comptage des temps, pas, posture, conseils et erreurs fréquentes.

## Utilisation

Ouvrez `index.html` dans un navigateur : ni serveur, ni compte, ni réseau. En https, l'application est installable et fonctionne hors ligne. Un clic sur la version ouvre la boîte « Transparence » (requêtes externes : 0, données stockées localement, SHA-256 déclaré).

## Confidentialité

Pas de compte, pas de suivi, aucune requête externe (CSP `connect-src 'none'`). Seules données locales : les danses marquées « apprises » (`danceatlas.invatate`) et la langue. Sauvegarde `.fff.json` depuis la boîte « Transparence ».

## Limites

Le contenu a été écrit de mémoire par des modèles de langage et **n'a pas été vérifié par un professeur de danse** ; considérez les pas comme indicatifs. Les rythmes inégaux (p. ex. 2+2+3) sont décrits dans le texte ; le métronome bat régulièrement. Les traductions de l'interface (fr, it, es, pt, de, hu) sont automatiques et non vérifiées par des locuteurs natifs.

## Développement

Les sources sont dans `src/` (`template.html`, `data/*.json`, `i18n/ui.json`). `node src/validate.js src/data/*.json`, `node src/build.js`, puis le kit fff (voir `CONTRIBUTING.md`). Ne modifiez pas `index.html` directement.

## Licence

Apache License 2.0 (voir `LICENSE` et `NOTICE`). Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio). Fait partie de la collection [chiuta.ro](https://chiuta.ro).
