# DanceAtlas

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

Атлас танців з анімованыма слїдами ногу, метрономом і наставленым темпом в єдній HTML файлї.

**Верзія** · 1.0.0 · **Остатнє обновлїня** · 2026-12-13

**Языкы інтерфейсу** · English, Română, Français, Italiano, Español, Português, Deutsch, Magyar, Українська, Romani čhib, Türkçe, Qırımtatarca, Русский, Српски, Slovenčina, Български, Hrvatski, Ελληνικά, ייִדיש, Čeština, Polski, Հայերեն, Русиньскый язык, Shqip, Македонски, Esperanto, Latina (описы танців суть по румунськы)

564 танцї в 44 родинах: товаришскы, латиноамерицькы, свінґ, уличны, румуньскы народны подля реґіонів, Балкан, Африка, Азія, Латиньска Америка, історічны танцї, балет і танцї з предметами. Про кажде танець: анімованы слїды ногу на підлозї, метроном, наставлене темпо, почитаня удерів, кроки, постава, порады і частї хыбы.

## Хоснованя

Отворте `index.html` в проґлядачу: не треба сервер, конто, анї сіть. Через https ся дасть інсталовати і робить офлайн. Клікнутя на верзію одкрыває діалоґ «Прозрачность» (внішнї запросы: 0, што ся уходжує локално, заявленый SHA-256).

## Приватность

Без конта, без слїдованя, без внішнїх запросів (CSP `connect-src 'none'`). Єдины локалны дата: танцї означены яко «научены» (`danceatlas.invatate`) і язык. Резервна копія `.fff.json` з діалоґу «Прозрачность».

## Обмеджіня

Зміст написали з памяти языкові моделї і **не перевірів го учітель танця**; кроки берте орієнтачно. Нерівны ритмы (напр. 2+2+3) суть описаны текстом; метроном тіка рівномірно. Переклады інтерфейсу (fr, it, es, pt, de, hu) суть машиновы і не перевірили їх рідны ґоворці.

## Розвой

Жрідла суть в `src/` (`template.html`, `data/*.json`, `i18n/ui.json`). `node src/validate.js src/data/*.json`, `node src/build.js`, потім набор fff (позри `CONTRIBUTING.md`). Файл `index.html` не едітуйте напрямо.

## Ліценція

Apache License 2.0 (позрите `LICENSE` і `NOTICE`). Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio). Часть збіркы [chiuta.ro](https://chiuta.ro).
