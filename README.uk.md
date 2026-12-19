# DanceAtlas

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

Атлас танців з анімованими слідами ніг, метрономом і регульованим темпом в одному HTML-файлі.

**Версія** · 1.0.0 · **Останнє оновлення** · 2026-12-13

**Мови інтерфейсу** · English, Română, Français, Italiano, Español, Português, Deutsch, Magyar, Українська, Romani čhib, Türkçe, Qırımtatarca, Русский, Српски, Slovenčina, Български, Hrvatski, Ελληνικά, ייִדיש, Čeština, Polski, Հայերեն, Русиньскый язык, Shqip, Македонски, Esperanto, Latina (описи танців румунською мовою)

564 танці у 44 родинах: бальні, латиноамериканські, свінг, вуличні, румунський фольклор за регіонами, Балкани, Африка, Азія, Латинська Америка, історичні танці, балет і танці з предметами. Для кожного танцю: анімовані сліди ніг на підлозі, метроном, регульований темп, рахунок, кроки, постава, поради та типові помилки.

## Використання

Відкрийте `index.html` у браузері: сервер, обліковий запис і мережа не потрібні. Через https його можна встановити, і він працює офлайн. Клік на версії відкриває вікно «Прозорість» (зовнішні запити: 0, що зберігається локально, заявлений SHA-256).

## Приватність

Без облікового запису, без стеження, без зовнішніх запитів (CSP `connect-src 'none'`). Єдині локальні дані: танці, позначені як «вивчені» (`danceatlas.invatate`), і мова. Резервна копія `.fff.json` у вікні «Прозорість».

## Обмеження

Вміст написали з пам'яті мовні моделі, і його **не перевіряв інструктор з танців**; сприймайте кроки як орієнтовні. Нерівні ритми (наприклад, 2+2+3) описані текстом; метроном відбиває рівномірно. Переклади інтерфейсу (fr, it, es, pt, de, hu) виконано машиною, носії мови їх не перевіряли.

## Розробка

Вихідний код у `src/` (`template.html`, `data/*.json`, `i18n/ui.json`). `node src/validate.js src/data/*.json`, `node src/build.js`, потім набір fff (див. `CONTRIBUTING.md`). Не редагуйте `index.html` напряму.

## Ліцензія

Apache License 2.0 (див. `LICENSE` і `NOTICE`). Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio). Частина колекції [chiuta.ro](https://chiuta.ro).
