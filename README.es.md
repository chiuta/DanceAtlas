# DanceAtlas

[Română](README.ro.md) · [English](README.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md)

Atlas de bailes con huellas animadas, metrónomo y tempo ajustable, en un solo archivo HTML.

**Versión** · 1.0.0 · **Última actualización** · 2026-12-13

**Idiomas de la interfaz** · Română, English, Français, Italiano, Español, Português, Deutsch, Magyar (las descripciones de los bailes están en rumano)

564 bailes en 44 familias: salón, latinos, swing, street, folclore rumano por regiones, Balcanes, África, Asia, América Latina, bailes históricos, ballet y bailes con objetos. Para cada baile: huellas animadas en el suelo, metrónomo, tempo ajustable, conteo de pulsos, pasos, postura, consejos y errores frecuentes.

## Uso

Abre `index.html` en un navegador: sin servidor, cuenta ni red. Con https se puede instalar y funciona sin conexión. Al pulsar la versión se abre el cuadro «Transparencia» (solicitudes externas: 0, datos guardados localmente, SHA-256 declarado).

## Privacidad

Sin cuenta, sin seguimiento, sin solicitudes externas (CSP `connect-src 'none'`). Únicos datos locales: los bailes marcados como «aprendidos» (`danceatlas.invatate`) y el idioma. Copia `.fff.json` desde el cuadro «Transparencia».

## Límites

El contenido lo escribieron de memoria modelos de lenguaje y **no lo ha revisado un profesor de baile**; trata los pasos como orientativos. Los ritmos irregulares (p. ej. 2+2+3) se describen en el texto; el metrónomo marca de forma uniforme. Las traducciones de la interfaz (fr, it, es, pt, de, hu) son automáticas y no las han revisado hablantes nativos.

## Desarrollo

Las fuentes están en `src/` (`template.html`, `data/*.json`, `i18n/ui.json`). `node src/validate.js src/data/*.json`, `node src/build.js`, y luego el kit fff (ver `CONTRIBUTING.md`). No edites `index.html` directamente.

## Licencia

Apache License 2.0 (ver `LICENSE` y `NOTICE`). Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio). Parte de la colección [chiuta.ro](https://chiuta.ro).
