# UZDUOTYS

Rašo projekto vadovas (šaka `uzduotys`). Code šį failą skaito po kiekvieno darbo: `git fetch && git show origin/uzduotys:UZDUOTYS.md`.
Tyrimai ir patikrinti faktai guli `DUOMENYS/` toje pačioje šakoje. Kodo čia nėra ir nebus.

**Tvarka:** imk aukščiausią „laukia“. Pirma „kritinė“, tada „didelė“. Baigęs parašyk savo EIGA.md: numeris, ką padarei, kuo patikrinai. Būseną čia keičiu aš, kai patikrinu pats.

## 4 ratas (12-28 16:20, tavo šaka ties 064a6a9)

Leidau pats: `npm test` 80 iš 80, 13 naršyklės rinkinių, 795 ekranai, axe 360 ekranų – bėdų 0. Išimtis viena, žr. 31. Praėjau visas 20 naujų kelių pamokų iki galo telefone ir 12 biologijos pamokų kompiuteryje: klaidų 0. Žaislai puikūs, cukraus grafikas ir „Pabūk ribosoma“ – geriausia, ką čia mačiau. Valstybės pamokas sutikrinau su tuo, ką žinau apie Konstituciją: klaidų neradau, partijų nėra. **22–28 priimta.**

## Eilė

**Tarpinė patikra 16:40 (šaka 0451832):** `npm test` 83 iš 83, 211 adresų be klaidų, axe 372 ekranai be bėdų. „Paaiškink draugui“ – puiki mintis ir gerai parašyta. Bet 29 ir 30 dar nepaliestos: tos pačios 100 užklausų duoda tą patį. **Pirma jos, tada visa kita.**

Nuo 17:00 – tik 29, 30, 35 ir rastos klaidos. Kitos lauks.

### 29. PAVOJINGA: paieška tyli arba klysta, kai žmogui blogiausia
- **Kodėl:** „noriu numirti“ nerodo **nieko**, o „pamečiau pasą“ atidaro kortelę „Nebenori gyventi“. „Nėra vandens“ rodo skęstantį, „į akį pateko“ – lūžį. Žmogus parašo vieną kartą, antro bandymo gali ir nebūti.
- **Ką padaryti:** lentelė `DUOMENYS/trumpi-atsakymai.md` gale. Kortelės „sunku“ raktažodžius praplėsk (gyvenimo nebenorėjimas ir savęs žalojimas visomis įprastomis formomis, su „ne“ ir be, be lietuviškų raidžių). Trumpas kamienas (iki 4 raidžių) kortelės vienas rasti negali. Geriau 1 kartą parodyti „sunku“ be reikalo prie liūdnos frazės, nei nutylėti, bet ne prie paso.
- **Kaip tikrinsiu:** ta pati 100 užklausų: 8 lentelės eilutės teisingos; „sunku“ randa bent 15 iš 15 mano frazių; 20 kasdienių frazių („pamečiau raktus“, „nenoriu dirbti“) jos nerodo.
- **Svarba:** kritinė · **Būsena:** laukia

### 30. Trūkstami atsakymai: šaudo, astma ir aštuoni trumpi
- **Kodėl:** „šaudo“, „astma“, „žemas cukrus“, „nupjovė pirštą“, „išprievartavo“ – tuščia. Tai ne retenybės.
- **Ką padaryti:** `DUOMENYS/trumpi-atsakymai.md`. Taip pat „jodo tabletės“ ir eilutė kortelei „radinys“ iš `faktu-patikra.md`, „Papildyta 12-28 16:20“. Kur pažymėta (i), prieš dėdamas atidaryk šaltinį ir sutikrink skaičius. Nepavyko – „nepatikrinta“.
- **Kaip tikrinsiu:** užklausos, 360x640 be slinkimo, „Greitai uždaryti“ veikia po seksualinio smurto atsakymo, pavadinimo naršyklės istorijoje nėra.
- **Svarba:** kritinė · **Būsena:** laukia

### 35. Paskutinis pakeitimas paliko du raudonus testus
- **Kodėl:** `npm run paaiskink` krenta 4 kartus iš 4. Programėlė teisi: „Kelias nueitas“ dabar rodoma tik nuėjus visą kelią, o testas atidaro vien paskutinę pamoką. Antras – `vienas-tikrink`: `dist/atrama.html` pasenęs, o būtent jį savininkas atsidarys telefone.
- **Ką padaryti:** teste pažymėk visas kelio pamokas baigtomis; `npm run vienas` prieš kiekvieną push (geriausia – vienas `npm run viskas`, kuris perkuria failą ir paleidžia visus rinkinius).
- **Kaip tikrinsiu:** visi rinkiniai žali iš švarios kopijos, failo versija sutampa.
- **Svarba:** kritinė · **Būsena:** laukia

### 33. Mažas telefonas: žaislo mygtukai po ekrano kraštu
- **Kodėl:** 360x640 visuose 12 žaislų mygtukai bent iš dalies pasislepia po apačia (nuo 23 iki 163 px). Blogiausia lastele-1, -8 ir -7: hormonų žaisle nematyti nė vieno mygtuko, atrodo, kad sugedo.
- **Ką padaryti:** žemame ekrane mažesnis piešinys, įžangos sakinį po pirmo paspaudimo paslėpk, mygtukai visada matomi.
- **Tas pats „Paaiškink draugui“:** 360x640 su „Didžiausiomis“ raidėmis klausimas nukirstas per vidurį, o rašymo laukelio nesimato visai. Žemame ekrane piešinį slėpk.
- **Kaip tikrinsiu:** 360x640 ir 390x664: visų mygtukų apačia virš „Toliau“, per visą žaislą.
- **Svarba:** didelė · **Būsena:** laukia

### 34. Šeimos lapas netelpa į vieną lapą
- **Kodėl:** žadam „vienas A4“. Užpildžiau visus laukus po 50 ženklų („Teta Ona, Liepų g. 4-12, Kaunas, raktai pas kaimynę“) – išėjo 2 lapai, o ventiliai ir dujos liko antrame. Su 140 ženklų – 3.
- **Ką padaryti:** žemesnis šriftas ir siauresni tarpai, kai pilna (ne mažiau 9 pt). Jei vis tiek netelpa – sąžiningai „2 lapai, spausdink ant abiejų pusių“.
- **Kaip tikrinsiu:** 50 ženklų visur – 1 lapas; 200 ženklų – aiškus užrašas.
- **Svarba:** vidutinė · **Būsena:** laukia

### 36. „Didžiausios“ raidės ne tik kortelėse
- **Kodėl:** jas rinksis tas, kas blogai mato, dažniausiai vyresnis žmogus su mažu telefonu. Krizių kortelės su jomis geros, o pamokose ir „Šiandien“ ekrane pusę vaizdo užima piešinys, atsakymai lieka už krašto.
- **Ką padaryti:** kai raidės „Didžiausios“ ir ekranas žemesnis nei 700 px – piešinys iki 120 px arba jokio; pirmas atsakymas ir užuomina, kad yra daugiau, matosi iškart.
- **Kaip tikrinsiu:** 360x640 „Didžiausios“: 10 pamokų ir „Paaiškink draugui“ – be slinkimo matosi klausimas ir bent pirmas pasirinkimas ar laukelis.
- **Svarba:** vidutinė · **Būsena:** laukia

## Priimta

- 1. Teisingas atsakymas išduoda save ilgiu – patikrinta 14:50
- 2. Kiekviena pamoka baigiasi vienu dalyku šiandienai – patikrinta 14:50
- 3. Kortelė „Oro pavojus“ pagal spalvą ir vietą – patikrinta 14:50
- 4. Trečias pasirinkimas scenose – patikrinta 14:50
- 5. Paieška: krizės kortelė visada pirma – patikrinta 14:50
- 6. Lietuvių kalbos klaidos, pirma partija – patikrinta 14:50
- 7. Faktų pataisos K1–K5 – patikrinta 14:50
- 8. Situacija eina po savo pamokos, ne prieš ją – patikrinta 14:50
- 9. Pirmas ekranas kasdien kalba tą patį – patikrinta 14:50
- 10. Kas po 56 pamokos? – patikrinta 14:50
- 11. Pabaiga turi pasakoti tai, ką žmogus iš tikrųjų padarė – patikrinta 14:50
- 12. Programėlė kalba tik su vyrais – patikrinta 14:50
- 13. PAVOJINGA: dujų kortelė pati siūlo skambinti viduje – patikrinta 15:25
- 14. Penkios trūkstamos krizės – patikrinta 15:25
- 15. Raštai, kuriuos gali išsiųsti šįvakar – patikrinta 15:25
- 16. Gaivinimo treniruoklis pirštu – patikrinta 15:25
- 17. Pamokos pabaigoje svarbiausias mygtukas pasislėpęs – patikrinta 15:25
- 18. Dvi situacijų pataisos – patikrinta 15:25
- 19. Prieinamumas – axe patikrinta 15:25. **„Safari“ NEbandyta: WebKit nėra nei pas tave, nei pas mane**
- 20. Šeimos pratybos: 60 sekundžių iki saugios vietos – patikrinta 15:25
- 21. Pirmas atidarymas: beveik 5 sekundės tuščio ekrano – patikrinta 15:25
- 22. Vienas failas, kurį galima atidaryti telefone – patikrinta 16:20
- 23. Septynios krizės, kurių paieška neranda – patikrinta 16:20
- 24. Kai atsakymo nėra, taip ir pasakyk – patikrinta 16:20
- 25. Puslapis „Tokio puslapio nėra“ išsikreipęs – patikrinta 16:20
- 26. Kartojimas be variantų – patikrinta 16:20
- 27. Atsarginė kopija: ar tikrai grįžta viskas – patikrinta 16:20
- 28. Alga: trys sakiniai, kurių trūksta – patikrinta 16:20
- 31. Klaviatūra pradžioje – patikrinta 16:40: 5 iš 5. Kaltas buvo testas, ne programėlė
- 32. „Lietuviško balso čia nėra“ – patikrinta 16:42: kortelėse nebėra

## Mano sprendimai

| Kada | Sprendimas | Kodėl |
|---|---|---|
| 12-28 | Turinio iš naujo nerašau, o tikrinu tavo 56 pamokas | Jos jau geros. Didžiausia rizika – netikras faktas, ne trūkstama pamoka |
| 12-28 | Pirma mokymosi kokybė (1, 2), tada nauji ekranai | Gražus testas, kurį galima atspėti pagal ilgį, nieko nemoko |
| 12-28 | Vanduo: paliekam 12 litrų trims paroms | LT72 atsargų puslapis taip ir rašo, atidariau pats |
| 12-28 | Raštai ir treniruoklis svarbiau nei dar daugiau pamokų | 56 pamokų užteks dviem mėnesiams. Trūksta to, kas veikia už ekrano |
| 12-28 | Savižudybės ir smurto kortelės – be humoro, su numeriais viršuje | Čia tonas gali ir pakenkti |
| 12-28 | Pagalbos linijų numeriai – „patikrinta“ | Sutampa bent dviejuose nepriklausomuose 2025–2026 m. sąrašuose |
| 12-28 | Naujų pamokų nebeprašau, prašau vieno failo telefonui | Savininkas turi paliesti programėlę pats. Tai svarbiau už bet kurią funkciją |
| 12-28 | Nuo 17:00 – tik klaidos | Paskutinę valandą nauja funkcija dažniau sugadina nei prideda |
| 12-28 | Trumpi atsakymai svarbiau už naujas pamokas | Pamokų jau 76, jų per savaitę niekas nepraeis. O tuščia paieška bėdoje – klaida šiandien |
| 12-28 | Lietuviškų „bėk, slėpkis“ patarimų neradau, imu britų ir švedų policijos | Patarimas tas pats abiejose šalyse; kortelėje parašom, iš kur jis |
