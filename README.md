# DanceAtlas

Aplicație web în limba română care învață pași de dans: 96 de dansuri în 8 familii (salon, latino, tango și dansuri sociale, swing, street dance, populare românești, dansuri ale lumii, balet și scenă).

Pentru fiecare dans: tălpi animate pe podea, metronom, tempo reglabil, numărătoare pe bătăi, instrucțiuni pas cu pas, ținută, sfaturi și greșeli frecvente.

## Rulare locală

`index.html` încarcă dansurile din `data/` cu `fetch`, deci are nevoie de un server:

```
python3 -m http.server 8000
```

apoi deschide http://localhost:8000.

## Date

Fiecare fișier din `data/` este o familie de dansuri (figuri cu poziții de tălpi, în bătăi). Conținutul a fost scris din memorie și nu a fost verificat de un instructor de dans.
