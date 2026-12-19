# DanceAtlas

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

Պարերի ատլաս՝ շարժվող հետքերով, մետրոնոմով և կարգավորվող տեմպով, մեկ HTML ֆայլում։

**Տարբերակ** · 1.0.0 · **Վերջին թարմացումը** · 2026-12-13

**Ինտերֆեյսի լեզուներ** · English, Română, Français, Italiano, Español, Português, Deutsch, Magyar, Українська, Romani čhib, Türkçe, Qırımtatarca, Русский, Српски, Slovenčina, Български, Hrvatski, Ελληνικά, ייִדיש, Čeština, Polski, Հայերեն, Русиньскый язык, Shqip, Македонски, Esperanto, Latina (պարերի նկարագրությունները ռումիներեն են)

564 պար 44 ընտանիքում՝ սրահային, լատինաամերիկյան, սվինգ, փողոցային, ռումինական ժողովրդական՝ ըստ տարածաշրջանների, Բալկաններ, Աֆրիկա, Ասիա, Լատինական Ամերիկա, պատմական պարեր, բալետ և պարեր պարագաներով։ Յուրաքանչյուր պարի համար՝ շարժվող հետքեր հատակին, մետրոնոմ, կարգավորվող տեմպ, զարկերի հաշվարկ, քայլեր, կեցվածք, խորհուրդներ և հաճախ թույլ տրվող սխալներ։

## Օգտագործում

Բացեք `index.html`-ը զննիչում․ սերվեր, հաշիվ կամ ցանց պետք չեն։ https-ի միջոցով այն կարելի է տեղադրել, և այն աշխատում է անցանց։ Տարբերակի վրա սեղմելով բացվում է «Թափանցիկություն» պատուհանը (արտաքին հարցումներ՝ 0, ինչ է պահվում տեղում, հայտարարված SHA-256)։

## Գաղտնիություն

Առանց հաշվի, առանց հետևման, առանց արտաքին հարցումների (CSP `connect-src 'none'`)։ Միակ տեղային տվյալները՝ «սովորած» նշված պարերը (`danceatlas.invatate`) և լեզուն։ `.fff.json` պահուստային պատճեն՝ «Թափանցիկություն» պատուհանից։

## Սահմանափակումներ

Բովանդակությունը գրվել է լեզվական մոդելների կողմից հիշողությամբ և **չի ստուգվել պարի ուսուցչի կողմից**․ քայլերը դիտարկեք որպես մոտավոր։ Անհավասար ռիթմերը (օրինակ՝ 2+2+3) նկարագրված են տեքստով․ մետրոնոմը զարկում է հավասարաչափ։ Ինտերֆեյսի թարգմանությունները (fr, it, es, pt, de, hu) մեքենայական են և չեն ստուգվել մայրենի լեզվակիրների կողմից։

## Մշակում

Սկզբնական ֆայլերը գտնվում են `src/`-ում (`template.html`, `data/*.json`, `i18n/ui.json`)։ `node src/validate.js src/data/*.json`, `node src/build.js`, ապա fff հավաքածուն (տես `CONTRIBUTING.md`)։ `index.html`-ը անմիջապես մի խմբագրեք։

## Արտոնագիր

Apache License 2.0 (տես `LICENSE` և `NOTICE`)։ Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio)։ [chiuta.ro](https://chiuta.ro) հավաքածուի մաս։
