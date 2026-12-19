# DanceAtlas

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

애니메이션 발자국, 메트로놈, 조절할 수 있는 템포를 갖춘 춤 아틀라스로, 하나의 HTML 파일에 담겨 있습니다.

**버전** · 1.0.0 · **마지막 업데이트** · 2026-12-13

**인터페이스 언어** · English, Română, Français, Italiano, Español, Português, Deutsch, Magyar, Українська, Romani čhib, Türkçe, Qırımtatarca, Русский, Српски, Slovenčina, Български, Hrvatski, Ελληνικά, ייִדיש, Čeština, Polski, Հայերեն, Русиньскый язык, Shqip, Македонски, Esperanto, Latina (춤 설명은 루마니아어로 되어 있습니다)

44개 계열의 춤 564가지: 볼룸, 라틴, 스윙, 스트리트, 지역별 루마니아 민속춤, 발칸, 아프리카, 아시아, 라틴아메리카, 역사적인 춤, 발레, 소품을 사용하는 춤. 각 춤마다 바닥 위에서 움직이는 발자국 애니메이션, 메트로놈, 조절할 수 있는 템포, 박자 세기, 스텝, 자세, 요령, 흔한 실수를 제공합니다.

## 사용법

브라우저에서 `index.html`을 여십시오. 서버, 계정, 네트워크가 필요하지 않습니다. https로 접속하면 설치할 수 있고 오프라인에서도 작동합니다. 버전을 클릭하면 “투명성” 대화상자가 열립니다(외부 요청: 0건, 로컬에 저장되는 내용, 선언된 SHA-256).

## 개인정보 보호

계정 없음, 추적 없음, 외부 요청 없음(CSP `connect-src 'none'`). 로컬에 저장되는 데이터는 “학습 완료”로 표시한 춤(`danceatlas.invatate`)과 언어뿐입니다. “투명성” 대화상자에서 `.fff.json` 백업을 받을 수 있습니다.

## 제한 사항

콘텐츠는 언어 모델이 기억에 의존해 작성한 것이며 **춤 강사의 검토를 받지 않았습니다**. 스텝은 참고용으로만 생각해 주십시오. 불균등한 리듬(예: 2+2+3)은 글로 설명하며, 메트로놈은 균등하게 박자를 울립니다. 인터페이스 번역(fr, it, es, pt, de, hu)은 기계 번역이며 원어민의 검토를 받지 않았습니다.

## 개발

소스는 `src/`에 있습니다(`template.html`, `data/*.json`, `i18n/ui.json`). `node src/validate.js src/data/*.json`, `node src/build.js`를 실행한 다음 fff 키트를 사용합니다(`CONTRIBUTING.md` 참조). `index.html`을 직접 수정하지 마십시오.

## 라이선스

Apache License 2.0(`LICENSE`와 `NOTICE` 참조). Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio). [chiuta.ro](https://chiuta.ro) 컬렉션의 일부입니다.
