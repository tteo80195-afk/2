# Atrama

Programėlė telefonui ir kompiuteriui: 10–15 minučių per dieną apie tai, ko mokykloje pritrūko. Teisės, kūnas, krizės, pirmoji pagalba, pinigai, mąstymas ir rankų darbai. Veikia be interneto, be paskyros, be sekimo: viskas, ką darai, lieka tik tavo įrenginyje.

- **Šiandien** – klausimai, kuriuos pradedi pamiršti, viena pamoka ir viena situacija su pasekmėmis.
- **Kas dabar?** – 38 krizių kortelės didelėmis raidėmis, vienam pirštui, su balsu (jei telefone yra lietuviškas). Veikia be ryšio.
- **Šeimos planas** – kur susitinkam, kas paima vaiką, kas neša krepšį. Vienas A4 lapas ant šaldytuvo.
- **Du vientisi keliai** – „Nuo ląstelės iki žmogaus“ (12 pamokų su žaislais) ir „Kaip veikia valstybė“ (8 pamokos).
- **Savaitės įrodymas** – po septynių dienų nematytos situacijos ir palyginimas su pirma diena.
- **Raštai** – gatavi laiškai darbdaviui, šeimininkui, savivaldybei, parduotuvei. Lieka įrašyti sumą ir nukopijuoti.
- **Gaivinimo ritmas** ir **Pratybos** – kad mokėtų ne tik galva.
- **Didžiausios raidės** – mygtukas „Aa“ pačiame pirmame ekrane, kad būtų galima skaityti be akinių.
- **Pažanga** – ne taškai, o tai, ką dar prisimeni.

## Atidaryti „Android“ telefone

1. Šitame puslapyje atidaryk `dist/atrama.html` ir paspausk atsisiuntimo ženkliuką (Download raw file).
2. Programėlėje „Failai“ (Files) susirask jį tarp atsisiuntimų ir bakstelėk.
3. Paklaus, kuo atidaryti – rinkis „Chrome“. Viskas, interneto nebereikia.

Failas vienas, apie 1 MB, be serverio. „Chrome“ jį paprastai rodo ir be ryšio, bet pažanga atidarius failą ne visada išlieka, tad kasdien patogiau tikra svetainė. „iPhone“ programėlėje „Failai“ jis tik parodomas ir neveikia: peržiūra nepaleidžia programos. Tikrame telefone šių žingsnių išbandyti neturėjau kaip.

## Paleisti kompiuteryje

```bash
npm start
```

Tada atsidaryk `http://localhost:8080`. Kūrimo žingsnio ir priklausomybių nėra: paprastas HTML, CSS ir JS moduliai. Vieno failo versiją perkuria `npm run vienas`.

## Patikros

Viskas iš karto (perkuria `sw.js` ir `dist/atrama.html`, tada paleidžia visus rinkinius, apie pusantros minutės):

```bash
npm run viskas
```

| Komanda | Ką tikrina |
|---|---|
| `npm test` | Turinys, kartojimo variklis, dienos planas, 60 dienų su pertraukomis, atsarginė kopija, paieška, neutralus kreipinys |
| `npm run narsykle` | Visas kelias naršyklėje, ir be ryšio (reikia Playwright) |
| `npm run ekranai` | Visi ekranai: ar niekas neišlipa už krašto |
| `npm run atsparumas` | Sugadinti duomenys, klaviatūra, kontrastas, ar krizės žingsnis telpa |
| `npm run dienos`, `npm run oro` | Priminimas po pamokos; „Oro pavojaus“ šakos |
| `npm run krizes`, `npm run pabaigos` | Kortelės ir pamokų pabaigos telpa be slinkimo |
| `npm run rastai`, `npm run irankiai` | Raštai raidė raidėn; ritmo tempas; pratybos |
| `npm run savaite` | Savaitės įrodymas, šeimos planas viename A4, kartojimas be variantų, kopija laukas į lauką |
| `npm run plotis` | 320 px ekrane niekas neslenka į šoną: 3 raidžių dydžiai × 3 temos × 3 būsenos, ir robotas, kuris spaudinėja bet ką |
| `npm run ekranai320` | Kiekvienas pamokos, situacijos ir atvejo žingsnis 320 px ekrane, visomis raidžių ir temos poromis |
| `npm run rankoms` | Atvejai iki kiekvienos pabaigos, išbandymai rankoms, ribos puslapis viename ekrane |
| `npm run zodziai` | Kortelių pavadinimai mažame telefone nelūžta per žodžio vidurį |
| `npm run dideles` | Krizės kortelės su „Didelėmis“ ir „Didžiausiomis“ raidėmis: telpa, žodžiai nelūžta, šaltinis nenukirstas |
| `npm run telpa` | Mažas telefonas: žaislo mygtukai ir pirmas atsakymas visada matosi; šeimos lapas viename A4 |
| `npm run marsrutai` | Atidaro visus adresus, korteles ir jų šakas: ar nėra klaidų |
| `npm run klaidos` | Jau kartą rastos klaidos negrįžta |
| `npm run paaiskink` | „Paaiškink draugui“ nuo klausimo iki išvados |
| `npm run vienas-tikrink` | Vieno failo versija atsidaro iš disko ir nieko nesiunčia |
| `npm run greitis` | Pirmas vaizdas lėtame telefone ir lėtame ryšyje |
| `npm run prieinamumas` | axe-core visiems ekranams. Paties įrankio projekte nėra: `AXE=/kelias/axe.min.js` |
| `npm run tikrinti` | Perrašo `TIKRINTI.md`: ką dar turi patvirtinti žmogus |

Po bet kokio pakeitimo: `npm run sw` (atnaujina failų sąrašą darbui be ryšio).

## Kur kas

`turinys/` – pamokos, situacijos, krizių kortelės ir šaltiniai. `js/` – programėlė, `js/piesiniai/` – SVG piešiniai. `PLANAS.md`, `EIGA.md`, `SPRENDIMAI.md` – kaip visa tai atsirado.

Tai nėra medicininė ar teisinė konsultacija. Kai bėda tikra – 112.
