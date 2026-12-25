# Glava: interaktivna prezentacija

Stranica za advokatske kancelarije: jedan izmišljen spor od tužbe do zatvaranja, redom kojim parnica teče, sa strane tuženog ili tužioca, svakodnevni rad, spisak funkcija, plan razvoja i poređenje sa drugim programima. Srpski (latinica) i ruski.

Adresa: https://alexbeo.github.io/glava-presentation/ (jezik: `?lang=sr` ili `?lang=ru`; put tužioca: `?strana=tuzilac`)

Statična stranica bez koraka izgradnje i bez spoljnih biblioteka.

| Datoteka | Sadržaj |
| --- | --- |
| `js/rules.js`, `js/calc.js` | pravila rokova, praznici, tarifa, takse i obračun, preneti iz programa |
| `js/core.js` | slajdovi, navigacija, dva jezika |
| `js/path.js` | naslovna i put jednog predmeta (koraci 1–10) |
| `js/office.js` | Danas, skener, pravna baza, poverljivost, dnevnik |
| `js/features.js` | sve funkcije i plan razvoja |
| `js/compare.js` | poređenje po javnim izvorima, stanje na dan 24.12.2026. |
| `js/start.js` | granice, kontakt, pokretanje |
| `og/card.html` | izvor slike za deljenje `img/og.png` (1200×630) |

Tekst se piše u parovima `T('srpski', 'ruski')`; oba jezika su u stranici, a CSS prikazuje izabrani. Isto važi za dve strane spora: `G.B(tuženi, tužilac)` u tekstu, `{ d: …, p: … }` u podacima slajda.

Lokalni pregled:

```bash
python3 -m http.server 8793 --bind 127.0.0.1
```

Fontovi Literata, IBM Plex Sans i IBM Plex Mono su pod licencom SIL Open Font License; tekstovi licenci su u `fonts/`.
