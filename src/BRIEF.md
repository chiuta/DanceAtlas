# Brief: date pentru aplicația „învață să dansezi”

Construim o aplicație web (în limba română) care învață oamenii pași de dans cu diagrame animate de tălpi pe podea și metronom.
Tu scrii UN fișier JSON cu dansurile unei familii. Aplicația îl citește direct, deci schema trebuie respectată exact.
Scrie doar fișierul tău din /home/user/dans/data/. Nu modifica nimic altceva. Nu ai nevoie de internet: scrie din ce știi.

## Schema

```json
{
  "family": { "id": "<dat în sarcină>", "name": "<dat>", "description": "1-2 propoziții" },
  "dances": [ {
    "id": "vals-lent",                 // kebab-case ASCII, unic
    "name": "Vals lent",               // în română (cu diacritice)
    "origin": "Anglia",                // țară/regiune
    "era": "anii 1920",
    "meter": "3/4",
    "beatsPerBar": 3,
    "bpm": { "min": 84, "max": 96, "default": 87 },   // bătăi pe minut reale ale muzicii
    "difficulty": 2,                   // 1 (ușor) .. 5 (greu)
    "formation": "pereche",            // pereche | solo | grup | linie | cerc
    "summary": "1-2 propoziții: ce este dansul",
    "character": "cum se simte / ce exprimă",
    "posture": "ținuta corpului, priza, brațele",
    "music": "ce gen de muzică, ce instrumente, cum se numără",
    "tips": ["3-5 sfaturi concrete pentru începători"],
    "mistakes": ["2-4 greșeli frecvente"],
    "figures": [ {                     // 2-3 figuri de bază reale ale dansului
      "name": "Pasul de bază (cutia)",
      "description": "ce face figura, pe scurt",
      "beats": 6,                      // lungimea totală în bătăi; figura se reia în buclă
      "start": { "L": {"x":-0.5,"y":0,"rot":0}, "R": {"x":0.5,"y":0,"rot":0} },
      "steps": [                       // 4-20 pași, în ordinea timpului
        { "t": 0, "count": "1", "foot": "L", "type": "pas", "x": -0.5, "y": 1, "rot": 0,
          "text": "Stângul înainte, pe călcâi" }
      ]
    } ]
  } ]
}
```

## Reguli pentru pași

- Pașii sunt ai conducătorului (la dansurile de pereche) sau ai dansatorului (solo/grup). Privit de sus, dansatorul pornește cu fața spre „sus”.
- Coordonate: x = dreapta (+) / stânga (−), y = înainte (+) / înapoi (−). 1 unitate ≈ un pas normal (lățimea umerilor). Totul în [-3, 3]. Poziția de plecare obișnuită: L la x=-0.5, R la x=0.5 (pune altceva în `start` dacă dansul o cere).
- x, y, rot din fiecare pas = poziția FINALĂ a piciorului respectiv după pas (absolută, nu relativă). `rot` = unde arată vârful: 0 înainte, 90 spre dreapta, -90 spre stânga, 180 înapoi.
- `t` = momentul în bătăi de la începutul figurii (0 = prima bătaie; 0.5 = „și”; pentru triolet de swing folosește 0.67). Necrescător interzis; t < beats.
- `count` = cum se numără cu voce tare: "1", "2", "și", "lent", "repede", "cha" etc.
- `foot`: "L" sau "R". Săritură pe ambele picioare = doi pași cu același t.
- `type`: pas (cu transfer de greutate) | atingere (tap/punctare fără greutate) | lovitura (kick/flick) | saritura | pivot (răsucire pe loc) | alunecare.
- `text`: instrucțiune scurtă în română, max ~70 de caractere, cu detaliul tehnic care contează (călcâi/pingea, șold, genunchi, rotație).
- Figura trebuie să fie corectă ritmic pentru dans (ex. cha-cha: 2, 3, 4-și-1; salsa pe 1: pauză pe 4 și 8; vals: 1-2-3) și ideal să se termine în poziția de start ca să se poată relua în buclă. Dacă e o figură care se deplasează, rămâi în limite.
- Fii corect: descrie figuri reale, cu numele lor consacrate. La dansurile unde tălpile spun doar o parte din poveste (balet, popping etc.), alege exerciții/pași de bază reali și pune restul (brațe, trunchi) în `text` și `posture`.
- Tot textul în română corectă, cu diacritice. Fără emoji. Fără titluri de melodii sau nume de artiști.

## Verificare (obligatoriu)

Rulează `node /home/user/dans/validate.js /home/user/dans/data/<fișierul tău>.json` și repară până afișează OK.
Raportul final: o singură linie cu numărul de dansuri și faptul că validarea a trecut.

## Notă pentru rundele noi
- Lista numelor deja existente e în /home/user/dans/EXISTING_NAMES.txt, a id-urilor în /home/user/dans/EXISTING_IDS.txt. Nu repeta un dans (nici sub alt nume) și nu refolosi un id. Alți agenți scriu în paralel alte familii: pune id-uri specifice (nume complet al dansului, nu doar „horo”, „kolo”, „dans”).
- Calitate: figurile 1 și 2 ale unui dans trebuie să fie cu adevărat diferite (nu oglindă). Dacă un dans nu are pași de picioare caracteristici (improvizație, mișcare de braț), spune asta în `summary` și `posture`. Dacă nu ești sigur de un fapt (an, origine, nume), formulează prudent sau omite-l. Nu inventa dansuri: dacă nu ești sigur că există, alege altul.
- Dansuri în 6/8, 12/8 sau cu ritm asimetric: `meter` real, `beatsPerBar` = pulsațiile percepute, structura explicată în `music`.
- Fără nume de mărci, personaje sau titluri de melodii/filme protejate în `name`; descrie mișcarea.
