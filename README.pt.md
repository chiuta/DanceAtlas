# DanceAtlas

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

Atlas de danças com pegadas animadas, metrónomo e tempo ajustável, num único ficheiro HTML.

**Versão** · 1.0.0 · **Última atualização** · 2026-12-13

**Idiomas da interface** · English, Română, Français, Italiano, Español, Português, Deutsch, Magyar, Українська, Romani čhib, Türkçe, Qırımtatarca, Русский, Српски, Slovenčina, Български, Hrvatski, Ελληνικά, ייִדיש, Čeština, Polski, Հայերեն, Русиньскый язык, Shqip, Македонски, Esperanto, Latina (as descrições das danças estão em romeno)

564 danças em 44 famílias: salão, latinas, swing, street, folclore romeno por região, Balcãs, África, Ásia, América Latina, danças históricas, bailado e danças com objetos. Para cada dança: pegadas animadas no chão, metrónomo, tempo ajustável, contagem de tempos, passos, postura, dicas e erros frequentes.

## Utilização

Abra `index.html` num navegador: sem servidor, conta ou rede. Em https pode ser instalada e funciona offline. Clicar na versão abre a janela «Transparência» (pedidos externos: 0, dados guardados localmente, SHA-256 declarado).

## Privacidade

Sem conta, sem rastreio, sem pedidos externos (CSP `connect-src 'none'`). Únicos dados locais: as danças marcadas como «aprendidas» (`danceatlas.invatate`) e o idioma. Cópia `.fff.json` na janela «Transparência».

## Limites

O conteúdo foi escrito de memória por modelos de linguagem e **não foi verificado por um professor de dança**; trate os passos como indicativos. Ritmos irregulares (p. ex. 2+2+3) são descritos no texto; o metrónomo bate de forma uniforme. As traduções da interface (fr, it, es, pt, de, hu) são automáticas e não foram verificadas por falantes nativos.

## Desenvolvimento

As fontes estão em `src/` (`template.html`, `data/*.json`, `i18n/ui.json`). `node src/validate.js src/data/*.json`, `node src/build.js` e depois o kit fff (ver `CONTRIBUTING.md`). Não edite `index.html` diretamente.

## Licença

Apache License 2.0 (ver `LICENSE` e `NOTICE`). Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio). Parte da coleção [chiuta.ro](https://chiuta.ro).
