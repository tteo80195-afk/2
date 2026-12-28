# Atrama

Programėlė telefonui ir kompiuteriui: 10–15 minučių per dieną apie tai, ko mokykloje pritrūko. Teisės, kūnas, krizės, pirmoji pagalba, pinigai, mąstymas ir rankų darbai. Veikia be interneto, be paskyros, be sekimo: viskas, ką darai, lieka tik tavo įrenginyje.

- **Šiandien** – klausimai, kuriuos pradedi pamiršti, viena pamoka ir viena situacija su pasekmėmis.
- **Kas dabar?** – 29 krizių kortelės didelėmis raidėmis. Veikia be ryšio.
- **Raštai** – gatavi laiškai darbdaviui, šeimininkui, savivaldybei, parduotuvei. Lieka įrašyti sumą ir nukopijuoti.
- **Gaivinimo ritmas** ir **Pratybos** – kad mokėtų ne tik galva.
- **Pažanga** – ne taškai, o tai, ką dar prisimeni.

## Paleisti

```bash
npm start
```

Tada atsidaryk `http://localhost:8080`. Kūrimo žingsnio ir priklausomybių nėra: paprastas HTML, CSS ir JS moduliai.

## Patikros

| Komanda | Ką tikrina |
|---|---|
| `npm test` | Turinys, kartojimo variklis, dienos planas, paieška, neutralus kreipinys |
| `npm run narsykle` | Visas kelias naršyklėje, ir be ryšio (reikia Playwright) |
| `npm run ekranai` | Visi ekranai: ar niekas neišlipa už krašto |
| `npm run atsparumas` | Sugadinti duomenys, klaviatūra, kontrastas, ar krizės žingsnis telpa |
| `npm run dienos`, `npm run oro` | Priminimas po pamokos; „Oro pavojaus“ šakos |
| `npm run krizes`, `npm run pabaigos` | Kortelės ir pamokų pabaigos telpa be slinkimo |
| `npm run rastai`, `npm run irankiai` | Raštai raidė raidėn; ritmo tempas; pratybos |
| `npm run greitis` | Pirmas vaizdas lėtame telefone ir lėtame ryšyje |
| `npm run prieinamumas` | axe-core visiems ekranams. Paties įrankio projekte nėra: `AXE=/kelias/axe.min.js` |
| `npm run tikrinti` | Perrašo `TIKRINTI.md`: ką dar turi patvirtinti žmogus |

Po bet kokio pakeitimo: `npm run sw` (atnaujina failų sąrašą darbui be ryšio).

## Kur kas

`turinys/` – pamokos, situacijos, krizių kortelės ir šaltiniai. `js/` – programėlė, `js/piesiniai/` – SVG piešiniai. `PLANAS.md`, `EIGA.md`, `SPRENDIMAI.md` – kaip visa tai atsirado.

Tai nėra medicininė ar teisinė konsultacija. Kai bėda tikra – 112.
