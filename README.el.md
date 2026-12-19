# DanceAtlas

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [中文](README.zh.md)

Άτλαντας χορών με κινούμενα αποτυπώματα πελμάτων, μετρονόμο και ρυθμιζόμενο ρυθμό, σε ένα μόνο αρχείο HTML.

**Έκδοση** · 1.0.0 · **Τελευταία ενημέρωση** · 2026-12-13

**Γλώσσες διεπαφής** · English, Română, Français, Italiano, Español, Português, Deutsch, Magyar, Українська, Romani čhib, Türkçe, Qırımtatarca, Русский, Српски, Slovenčina, Български, Hrvatski, Ελληνικά, ייִדיש, Čeština, Polski, Հայերեն, Русиньскый язык, Shqip, Македонски, Esperanto, Latina (οι περιγραφές των χορών είναι στα ρουμανικά)

564 χοροί σε 44 οικογένειες: κλασικοί χοροί σάλονιου, λάτιν, σουίνγκ, χοροί του δρόμου, ρουμανικοί παραδοσιακοί ανά περιοχή, Βαλκάνια, Αφρική, Ασία, Λατινική Αμερική, ιστορικοί χοροί, μπαλέτο και χοροί με αντικείμενα. Για κάθε χορό: κινούμενα αποτυπώματα στο πάτωμα, μετρονόμος, ρυθμιζόμενος ρυθμός, μέτρημα των χρόνων, βήματα, στάση σώματος, συμβουλές και συνηθισμένα λάθη.

## Χρήση

Ανοίξτε το `index.html` σε ένα πρόγραμμα περιήγησης: δεν χρειάζεται διακομιστής, λογαριασμός ή δίκτυο. Μέσω https μπορεί να εγκατασταθεί και λειτουργεί χωρίς σύνδεση. Με κλικ στην έκδοση ανοίγει το παράθυρο «Διαφάνεια» (εξωτερικά αιτήματα: 0, τι αποθηκεύεται τοπικά, δηλωμένο SHA-256).

## Απόρρητο

Χωρίς λογαριασμό, χωρίς παρακολούθηση, χωρίς εξωτερικά αιτήματα (CSP `connect-src 'none'`). Τα μόνα τοπικά δεδομένα: οι χοροί που σημειώθηκαν ως «μαθημένοι» (`danceatlas.invatate`) και η γλώσσα. Αντίγραφο ασφαλείας `.fff.json` από το παράθυρο «Διαφάνεια».

## Περιορισμοί

Το περιεχόμενο γράφτηκε από μνήμης από γλωσσικά μοντέλα και **δεν έχει ελεγχθεί από εκπαιδευτή χορού**· θεωρήστε τα βήματα ενδεικτικά. Οι άνισοι ρυθμοί (π.χ. 2+2+3) περιγράφονται με κείμενο· ο μετρονόμος χτυπά ομοιόμορφα. Οι μεταφράσεις της διεπαφής (fr, it, es, pt, de, hu) είναι αυτόματες και δεν έχουν ελεγχθεί από φυσικούς ομιλητές.

## Ανάπτυξη

Ο πηγαίος κώδικας βρίσκεται στο `src/` (`template.html`, `data/*.json`, `i18n/ui.json`). `node src/validate.js src/data/*.json`, `node src/build.js`, έπειτα το κιτ fff (βλ. `CONTRIBUTING.md`). Μην επεξεργάζεστε απευθείας το `index.html`.

## Άδεια χρήσης

Apache License 2.0 (βλ. `LICENSE` και `NOTICE`). Copyright (c) 2026 Alexandru-Ionuț Chiuță (Alexio). Μέρος της συλλογής [chiuta.ro](https://chiuta.ro).
