# DanceAtlas

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

Атлас на танците с анимирани стъпала, метроном и регулируемо темпо, в един HTML файл.

**Версия** · 1.0.0 · **Последна актуализация** · 2026-12-13

**Езици на интерфейса** · English, Română, Français, Italiano, Español, Português, Deutsch, Magyar, Українська, Romani čhib, Türkçe, Qırımtatarca, Русский, Српски, Slovenčina, Български, Hrvatski, Ελληνικά, ייִדיש, Čeština, Polski, Հայերեն, Русиньскый язык, Shqip, Македонски, Esperanto, Latina (описанията на танците са на румънски)

564 танца в 44 семейства: стандартни, латино, суинг, улични, румънски фолклорни по региони, Балкани, Африка, Азия, Латинска Америка, исторически танци, балет и танци с реквизит. За всеки танц: анимирани стъпала на пода, метроном, регулируемо темпо, броене на тактовете, стъпки, стойка, съвети и чести грешки.

## Употреба

Отворете `index.html` в браузър: не са нужни сървър, акаунт или мрежа. През https може да се инсталира и работи офлайн. Щракване върху версията отваря прозореца „Прозрачност“ (външни заявки: 0, какво се съхранява локално, декларираният SHA-256).

## Поверителност

Без акаунт, без проследяване, без външни заявки (CSP `connect-src 'none'`). Единствените локални данни: танците, отбелязани като „научени“ (`danceatlas.invatate`), и езикът. Резервно копие `.fff.json` от прозореца „Прозрачност“.

## Ограничения

Съдържанието е написано по памет от езикови модели и **не е проверено от инструктор по танци**; приемайте стъпките като ориентировъчни. Неравномерните ритми (напр. 2+2+3) са описани с текст; метрономът тиктака равномерно. Преводите на интерфейса (fr, it, es, pt, de, hu) са машинни и не са проверени от носители на езика.

## Разработка

Изходният код е в `src/` (`template.html`, `data/*.json`, `i18n/ui.json`). `node src/validate.js src/data/*.json`, `node src/build.js`, после комплектът fff (вижте `CONTRIBUTING.md`). Не редактирайте `index.html` директно.

## Лиценз

Apache License 2.0 (вижте `LICENSE` и `NOTICE`). Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio). Част от колекцията [chiuta.ro](https://chiuta.ro).
