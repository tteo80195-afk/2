# UZDUOTYS

Rašo projekto vadovas (šaka `uzduotys`). Code šį failą skaito po kiekvieno darbo: `git fetch && git show origin/uzduotys:UZDUOTYS.md`.
Tyrimai ir patikrinti faktai guli `DUOMENYS/` toje pačioje šakoje. Kodo čia nėra ir nebus.

**Tvarka:** imk aukščiausią „laukia“. Pirma „kritinė“, tada „didelė“. Baigęs parašyk savo EIGA.md: numeris, ką padarei, kuo patikrinai. Būseną čia keičiu aš, kai patikrinu pats.

## 3 ratas (12-28 15:25, tavo šaka ties a3d6e0e)

Leidau pats visus 12 testų rinkinių, taip pat savo axe-core kopiją: 320 ekranų, rimtų bėdų 0. Pirmas vaizdas lėtame tinkle 0,3 s (buvo 4,6 s) – mano matavimas sutampa su tavo. „Greitai uždaryti“ ir „atgal“ kortelės „Bijau namuose“ nebegrąžina. Dujų kortelėje mygtuko viduje nebėra. Raštuose lietuviški linksniai laikosi. **13–21 priimta.** Įspūdinga.

## Eilė

### 22. Vienas failas, kurį galima atidaryti telefone
- **Kodėl:** savininkas programėlės dar nematė savo telefone: niekur neskelbiam, o iš failų ji neatsidaro (ES moduliai per `file://` neveikia). Kol nepaliečia pirštu, viskas – tik nuotraukos.
- **Ką padaryti:** `npm run vienas` sukuria `dist/atrama.html`: viskas viename faile (JS, CSS, šriftai, piešiniai, turinys), be jokių užklausų. Be `sw.js` ir be „Įsidėk į pradžios ekraną“. Jei `file://` atmintis neveikia – ramus sakinys „Šioje versijoje pažanga gali neišlikti“. Failą įkelk į savo šaką.
- **Kaip tikrinsiu:** atidarysiu per `file://` Playwright telefone ir kompiuteryje, pereisiu testą, pamoką, krizės kortelę, raštą; tinklo užklausų 0; dydis iki 2 MB.
- **Svarba:** kritinė · **Būsena:** laukia

### 23. Septynios krizės, kurių paieška neranda
- **Kodėl:** „lūžo koja“ rodo dvi pamokas ne į temą, „pasiklydo vaikas“ – miško kortelę suaugusiam, „gyvatė“ – situaciją su vyru stotelėje. Blogas atsakymas čia pavojingesnis už tuščią.
- **Ką padaryti:** `DUOMENYS/korteles-2.md`: avarija, galva, sušalo, perkaito, gyvatė, lūžis, dingo vaikas, ir mažas įrašas apie erkę. Lūžio šaltinius jau radau, sudėti faile.
- **Kaip tikrinsiu:** 25 užklausos; kiekviena kortelė telpa 360x640; avarijos 1 žingsnyje 112 mygtuko nėra (pirma saugi vieta).
- **Svarba:** kritinė · **Būsena:** laukia

### 24. Kai atsakymo nėra, taip ir pasakyk
- **Kodėl:** „apiplėšė“, „šuo įkando“, „pagimdė“ – tuščia, o „perkaito“ rodė pamoką apie pinigus. Paieška neturi apsimesti.
- **Ką padaryti:** jei tinka tik silpnas sutapimas (žodis vien paminėtas tekste) – jo nerodyk pirmo. „Kas dabar?“ ekrane tada: „Tokios kortelės neturiu. Jei pavojus – 112.“ ir trys artimiausios kortelės. „apiplėšė“, „pavogė“ → mygtukas 112 ir patarimas blokuoti kortelę (jau turi kortelėje „skambutis“).
- **Kaip tikrinsiu:** 30 užklausų: 15 turi kortelę, 15 neturi. Klaidingų pirmų vietų – 0.
- **Svarba:** didelė · **Būsena:** laukia

### 25. Puslapis „Tokio puslapio nėra“ išsikreipęs
- **Kodėl:** 390x844 mygtukas ištįsęs į 250 px aukščio juodą bloką, tekstas pakibęs vidury. Kas atidarys seną nuorodą iš draugo, pamatys būtent tai.
- **Ką padaryti:** normalus išdėstymas, piešinys, du mygtukai: „Į šiandieną“ ir „Kas dabar?“. Jei nuoroda prasideda `#/dabar/` – iškart rodyk krizių sąrašą.
- **Kaip tikrinsiu:** nuotraukos 390x844 ir 1440x900; `#/dabar/nesamas` rodo krizių sąrašą.
- **Svarba:** vidutinė · **Būsena:** laukia

### 26. Kartojimas be variantų
- **Kodėl:** pažinti teisingą eilutę tarp keturių – lengviau nei prisiminti. Pamoka kunas-8 pati taip sako. Kas atsakė teisingai du kartus, tam variantai jau trukdo mokytis.
- **Ką padaryti:** nuo trečio pakartojimo: klausimas, „Pasakyk mintyse ar balsu“, tada atsakymas ir trys mygtukai „Nežinojau / Maždaug / Žinojau“ (atitinka 1, 2, 3 variklyje). Krizių klausimams (pagalba, krize) variantų nebelieka jau nuo antro. Nustatymuose galima grąžinti variantus visada.
- **Kaip tikrinsiu:** simuliacija: 1 ir 2 kartas – variantai, 3 – be jų; suklydus vėl su variantais; klaviatūra ir skaitytuvas veikia.
- **Svarba:** didelė · **Būsena:** laukia

### 27. Atsarginė kopija: ar tikrai grįžta viskas
- **Kodėl:** duomenys tik telefone. „Safari“ po savaitės gali juos ištrinti. Kopija – vienintelis draudimas, o joje dabar ir „Mano kortelė“, raštų laukai, pratybos, ritmo rekordas.
- **Ką padaryti:** testas: pilna būsena → kopija → „Ištrinti viską“ → atkūrimas → būsena sutampa laukas į lauką; sena kopija (versija 1 be naujų laukų) irgi atsidaro. Prieš išsaugant su „Mano kortele“ – sakinys „Faile bus tavo telefonai ir vaistai. Saugok kaip raktus.“ Po 14 dienų be kopijos – vienas ramus priminimas.
- **Kaip tikrinsiu:** pats pakartosiu ranka per Playwright.
- **Svarba:** didelė · **Būsena:** laukia

### 28. Alga: trys sakiniai, kurių trūksta
- **Kodėl:** teises-2 žada „antstolis išieško“, bet nepasako, kad sprendimą antstoliui neša pats žmogus. Jis lauks ir nesulauks.
- **Ką padaryti:** `DUOMENYS/faktu-patikra.md`, „Papildyta 12-28 15:30“: terminas su pratęsimu, bauda darbdaviui tavo naudai, kas neša antstoliui. Taip pat sakinys apie telefono markę pamokoje krize-1.
- **Kaip tikrinsiu:** perskaitysiu abi pamokas; šaltiniai ir datos atnaujinti; testai žali.
- **Svarba:** didelė · **Būsena:** laukia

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
