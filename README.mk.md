# DanceAtlas

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

Атлас на плесови со анимирани стапала, метроном и подесливо темпо, во една HTML-датотека.

**Верзија** · 1.0.0 · **Последно ажурирање** · 2026-12-13

**Јазици на интерфејсот** · English, Română, Français, Italiano, Español, Português, Deutsch, Magyar, Українська, Romani čhib, Türkçe, Qırımtatarca, Русский, Српски, Slovenčina, Български, Hrvatski, Ελληνικά, ייִדיש, Čeština, Polski, Հայերեն, Русиньскый язык, Shqip, Македонски, Esperanto, Latina (описите на плесовите се на романски)

564 плесови во 44 семејства: салонски, латино, свинг, улични, романски народни по краишта, Балкан, Африка, Азија, Латинска Америка, историски плесови, балет и плесови со реквизити. За секој плес: анимирани стапала на подот, метроном, подесливо темпо, броење на тактови, чекори, држење, совети и чести грешки.

## Употреба

Отворете го `index.html` во прелистувач: не се потребни сервер, сметка ниту мрежа. Преку https може да се инсталира и работи без интернет. Со клик на верзијата се отвора прозорецот „Транспарентност“ (надворешни барања: 0, што се чува локално, декларираниот SHA-256).

## Приватност

Без сметка, без следење, без надворешни барања (CSP `connect-src 'none'`). Единствените локални податоци: плесовите означени како „научени“ (`danceatlas.invatate`) и јазикот. Резервна копија `.fff.json` од прозорецот „Транспарентност“.

## Ограничувања

Содржината е напишана по сеќавање од јазични модели и **не е проверена од инструктор по плесови**; чекорите сметајте ги за ориентациони. Нерамномерните ритми (на пр. 2+2+3) се опишани со текст; метрономот чука рамномерно. Преводите на интерфејсот (fr, it, es, pt, de, hu) се машински и не се проверени од мајчин говорители.

## Развој

Изворниот код е во `src/` (`template.html`, `data/*.json`, `i18n/ui.json`). `node src/validate.js src/data/*.json`, `node src/build.js`, потоа fff-комплетот (видете `CONTRIBUTING.md`). Не го менувајте `index.html` директно.

## Лиценца

Apache License 2.0 (видете `LICENSE` и `NOTICE`). Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio). Дел од колекцијата [chiuta.ro](https://chiuta.ro).
