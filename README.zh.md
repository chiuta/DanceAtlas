# DanceAtlas

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

带有动画脚印、节拍器和可调节速度的舞蹈图集，全部包含在一个 HTML 文件中。

**版本** · 1.0.0 · **最后更新** · 2026-12-13

**界面语言** · English, Română, Français, Italiano, Español, Português, Deutsch, Magyar, Українська, Romani čhib, Türkçe, Qırımtatarca, Русский, Српски, Slovenčina, Български, Hrvatski, Ελληνικά, ייִדיש, Čeština, Polski, Հայերեն, Русиньскый язык, Shqip, Македонски, Esperanto, Latina（舞蹈说明为罗马尼亚语）

564 种舞蹈，分为 44 个类别：交谊舞、拉丁舞、摇摆舞、街舞、按地区划分的罗马尼亚民间舞、巴尔干、非洲、亚洲、拉丁美洲、历史舞蹈、芭蕾以及道具舞。每种舞蹈都提供：地面上的动画脚印、节拍器、可调节速度、节拍计数、步法、姿势、提示和常见错误。

## 使用方法

在浏览器中打开 `index.html`：无需服务器、账户或网络。通过 https 访问时可以安装，并支持离线使用。点击版本号会打开“透明度”对话框（外部请求：0、本地存储的内容、已声明的 SHA-256）。

## 隐私

无账户、无跟踪、无外部请求（CSP `connect-src 'none'`）。唯一的本地数据是：标记为“已学会”的舞蹈（`danceatlas.invatate`）和语言。可在“透明度”对话框中备份为 `.fff.json`。

## 使用限制

内容由语言模型凭记忆撰写，**未经舞蹈教练审核**；请将步法仅作参考。不均匀的节奏（例如 2+2+3）以文字说明；节拍器则均匀地打拍。界面翻译（fr、it、es、pt、de、hu）为机器翻译，未经母语人士审校。

## 开发

源文件位于 `src/`（`template.html`、`data/*.json`、`i18n/ui.json`）。依次运行 `node src/validate.js src/data/*.json`、`node src/build.js`，然后使用 fff 工具包（参见 `CONTRIBUTING.md`）。请勿直接编辑 `index.html`。

## 许可证

Apache License 2.0（参见 `LICENSE` 和 `NOTICE`）。Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio)。属于 [chiuta.ro](https://chiuta.ro) 合集的一部分。
