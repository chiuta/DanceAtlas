# DanceAtlas

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

足跡のアニメーション、メトロノーム、調整できるテンポを備えたダンスのアトラスです。単一のHTMLファイルにまとまっています。

**バージョン** · 1.0.0 · **最終更新** · 2026-12-13

**インターフェース言語** · English, Română, Français, Italiano, Español, Português, Deutsch, Magyar, Українська, Romani čhib, Türkçe, Qırımtatarca, Русский, Српски, Slovenčina, Български, Hrvatski, Ελληνικά, ייִדיש, Čeština, Polski, Հայերեն, Русиньскый язык, Shqip, Македонски, Esperanto, Latina（ダンスの説明はルーマニア語です）

44のファミリーに分けた564のダンス：社交ダンス、ラテン、スウィング、ストリート、地域別のルーマニア民俗舞踊、バルカン、アフリカ、アジア、ラテンアメリカ、歴史的なダンス、バレエ、小道具を使うダンス。各ダンスには、床の上を動く足跡のアニメーション、メトロノーム、調整できるテンポ、拍のカウント、ステップ、姿勢、コツ、よくある間違いを用意しています。

## 使い方

ブラウザで `index.html` を開いてください。サーバーもアカウントもネットワークも不要です。https で配信すればインストールでき、オフラインでも動作します。バージョンをクリックすると「透明性」ダイアログが開きます（外部リクエスト：0件、ローカルに保存される内容、宣言された SHA-256）。

## プライバシー

アカウントなし、トラッキングなし、外部リクエストなし（CSP `connect-src 'none'`）。ローカルに保存されるデータは、「習得済み」とマークしたダンス（`danceatlas.invatate`）と言語だけです。「透明性」ダイアログから `.fff.json` のバックアップを取得できます。

## 制限事項

内容は言語モデルが記憶をもとに書いたもので、**ダンスの講師による確認は受けていません**。ステップは目安としてお考えください。不均等なリズム（例：2+2+3）は文章で説明しており、メトロノームは均等に刻みます。インターフェースの翻訳（fr、it、es、pt、de、hu）は機械翻訳で、母語話者による確認は受けていません。

## 開発

ソースは `src/` にあります（`template.html`、`data/*.json`、`i18n/ui.json`）。`node src/validate.js src/data/*.json`、`node src/build.js` を実行し、続いて fff キットを使います（`CONTRIBUTING.md` を参照）。`index.html` を直接編集しないでください。

## ライセンス

Apache License 2.0（`LICENSE` と `NOTICE` を参照）。Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio)。[chiuta.ro](https://chiuta.ro) コレクションの一部です。
