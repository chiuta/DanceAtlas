# DanceAtlas

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

Atlas tańców z animowanymi śladami stóp, metronomem i regulowanym tempem w jednym pliku HTML.

**Wersja** · 1.0.0 · **Ostatnia aktualizacja** · 2026-12-13

**Języki interfejsu** · English, Română, Français, Italiano, Español, Português, Deutsch, Magyar, Українська, Romani čhib, Türkçe, Qırımtatarca, Русский, Српски, Slovenčina, Български, Hrvatski, Ελληνικά, ייִדיש, Čeština, Polski, Հայերեն, Русиньскый язык, Shqip, Македонски, Esperanto, Latina (opisy tańców są po rumuńsku)

564 tańce w 44 rodzinach: towarzyskie, latynoamerykańskie, swing, uliczne, rumuńskie ludowe według regionów, Bałkany, Afryka, Azja, Ameryka Łacińska, tańce historyczne, balet i tańce z rekwizytami. Przy każdym tańcu: animowane ślady stóp na podłodze, metronom, regulowane tempo, liczenie uderzeń, kroki, postawa, wskazówki i częste błędy.

## Użycie

Otwórz `index.html` w przeglądarce: nie potrzebujesz serwera, konta ani sieci. Przez https można ją zainstalować i działa offline. Kliknięcie wersji otwiera okno „Przejrzystość” (żądania zewnętrzne: 0, co jest zapisywane lokalnie, zadeklarowany SHA-256).

## Prywatność

Bez konta, bez śledzenia, bez żądań zewnętrznych (CSP `connect-src 'none'`). Jedyne dane lokalne: tańce oznaczone jako „poznane” (`danceatlas.invatate`) oraz język. Kopia zapasowa `.fff.json` z okna „Przejrzystość”.

## Ograniczenia

Treść została napisana z pamięci przez modele językowe i **nie została sprawdzona przez instruktora tańca**; kroki traktuj orientacyjnie. Rytmy nierówne (np. 2+2+3) są opisane tekstem; metronom tyka równomiernie. Tłumaczenia interfejsu (fr, it, es, pt, de, hu) są maszynowe i nie zostały sprawdzone przez rodzimych użytkowników języka.

## Rozwój

Źródła są w `src/` (`template.html`, `data/*.json`, `i18n/ui.json`). `node src/validate.js src/data/*.json`, `node src/build.js`, następnie zestaw fff (zob. `CONTRIBUTING.md`). Nie edytuj bezpośrednio pliku `index.html`.

## Licencja

Apache License 2.0 (zob. `LICENSE` i `NOTICE`). Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio). Część kolekcji [chiuta.ro](https://chiuta.ro).
