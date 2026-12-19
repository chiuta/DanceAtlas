# DanceAtlas

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

Атлас танцев с анимированными следами ног, метрономом и настраиваемым темпом в одном HTML-файле.

**Версия** · 1.0.0 · **Последнее обновление** · 2026-12-13

**Языки интерфейса** · English, Română, Français, Italiano, Español, Português, Deutsch, Magyar, Українська, Romani čhib, Türkçe, Qırımtatarca, Русский, Српски, Slovenčina, Български, Hrvatski, Ελληνικά, ייִדיש, Čeština, Polski, Հայերեն, Русиньскый язык, Shqip, Македонски, Esperanto, Latina (описания танцев на румынском языке)

564 танца в 44 семействах: бальные, латиноамериканские, свинг, уличные, румынский фольклор по регионам, Балканы, Африка, Азия, Латинская Америка, исторические танцы, балет и танцы с предметами. Для каждого танца: анимированные следы ног на полу, метроном, настраиваемый темп, счёт, шаги, осанка, советы и частые ошибки.

## Использование

Откройте `index.html` в браузере: сервер, учётная запись и сеть не нужны. По https его можно установить, и он работает офлайн. Щелчок по версии открывает окно «Прозрачность» (внешние запросы: 0, что хранится локально, заявленный SHA-256).

## Конфиденциальность

Без учётной записи, без слежки, без внешних запросов (CSP `connect-src 'none'`). Единственные локальные данные: танцы, отмеченные как «выученные» (`danceatlas.invatate`), и язык. Резервная копия `.fff.json` в окне «Прозрачность».

## Ограничения

Содержимое написано по памяти языковыми моделями и **не проверено инструктором по танцам**; считайте шаги ориентировочными. Неровные ритмы (например, 2+2+3) описаны текстом; метроном отбивает ровно. Переводы интерфейса (fr, it, es, pt, de, hu) сделаны машиной и не проверялись носителями языка.

## Разработка

Исходники в `src/` (`template.html`, `data/*.json`, `i18n/ui.json`). `node src/validate.js src/data/*.json`, `node src/build.js`, затем набор fff (см. `CONTRIBUTING.md`). Не редактируйте `index.html` напрямую.

## Лицензия

Apache License 2.0 (см. `LICENSE` и `NOTICE`). Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio). Часть коллекции [chiuta.ro](https://chiuta.ro).
