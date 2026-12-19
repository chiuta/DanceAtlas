# DanceAtlas

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

Атлас плесова са анимираним отисцима стопала, метрономом и подесивим темпом, у једној HTML датотеци.

**Верзија** · 1.0.0 · **Последње ажурирање** · 2026-12-13

**Језици интерфејса** · English, Română, Français, Italiano, Español, Português, Deutsch, Magyar, Українська, Romani čhib, Türkçe, Qırımtatarca, Русский, Српски, Slovenčina, Български, Hrvatski, Ελληνικά, ייִדיש, Čeština, Polski, Հայերեն, Русиньскый язык, Shqip, Македонски, Esperanto, Latina (описи плесова су на румунском)

564 плеса у 44 породице: стандардни, латиноамерички, свинг, улични, румунски народни по регијама, Балкан, Африка, Азија, Латинска Америка, историјски плесови, балет и плесови с реквизитима. За сваки плес: анимирани отисци стопала на поду, метроном, подесив темпо, бројање такта, кораци, држање, савети и честе грешке.

## Употреба

Отворите `index.html` у прегледачу: не требају сервер, налог ни мрежа. Преко https може да се инсталира и ради ван мреже. Клик на верзију отвара прозор „Транспарентност“ (спољни захтеви: 0, шта се чува локално, декларисани SHA-256).

## Приватност

Без налога, без праћења, без спољних захтева (CSP `connect-src 'none'`). Једини локални подаци: плесови означени као „научено“ (`danceatlas.invatate`) и језик. Резервна копија `.fff.json` из прозора „Транспарентност“.

## Ограничења

Садржај су по сећању написали језички модели и **није га проверио инструктор плеса**; кораке сматрајте оријентационим. Неједнаки ритмови (нпр. 2+2+3) описани су текстом; метроном откуцава равномерно. Преводи интерфејса (fr, it, es, pt, de, hu) направљени су машински и нису их проверили изворни говорници.

## Развој

Извори су у `src/` (`template.html`, `data/*.json`, `i18n/ui.json`). `node src/validate.js src/data/*.json`, `node src/build.js`, затим fff комплет (видети `CONTRIBUTING.md`). Не уређујте `index.html` директно.

## Лиценца

Apache License 2.0 (видети `LICENSE` и `NOTICE`). Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio). Део збирке [chiuta.ro](https://chiuta.ro).
