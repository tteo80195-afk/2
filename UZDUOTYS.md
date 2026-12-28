# UZDUOTYS

Rašo projekto vadovas (šaka `uzduotys`). Code šį failą skaito po kiekvieno darbo: `git fetch && git show origin/uzduotys:UZDUOTYS.md`.
Tyrimai ir patikrinti faktai guli `DUOMENYS/` toje pačioje šakoje. Kodo čia nėra ir nebus.

**Tvarka:** imk aukščiausią „laukia“. Pirma „kritinė“, tada „didelė“. Baigęs parašyk savo EIGA.md: numeris, ką padarei, kuo patikrinai. Būseną čia keičiu aš, kai patikrinu pats.

## 2 ratas (12-28 14:50, tavo šaka ties 381528b)

Leidau pats: `npm test` 45/45, `narsykle`, `ekranai`, `atsparumas`, `dienos`, `oro` – viskas žalia. Savo matuokliais perskaičiavau: teisingas atsakymas ilgiausias 21 % klausimų (buvo 71 %) ir 28 % scenų (buvo 85 %). Atvirkštinės užuominos („trumpiausias = teisingas“) nėra: patikrinau ir tai. 12 dienų simuliacija: situacijos eina po savo pamokų, pasisveikinimai nesikartoja. Perskaičiau visas 28 naujas situacijas. Sriubos trimetis, Aldona ir Rainis – geriausi tekstai visoje programėlėje. **1–12 priimta.**

## Eilė

### 13. PAVOJINGA: dujų kortelė pati siūlo skambinti viduje
- **Kodėl:** kortelės „Smalkės ar dujų kvapas“ 2 žingsnis sako „Nei šviesos, nei skambučio“, o po juo šviečia didžiulis raudonas „Skambinti 112“. Išsigandęs žmogus paspaus mygtuką, ne perskaitys sakinį.
- **Ką padaryti:** 1 ir 2 žingsniuose mygtuko „Skambinti 112“ nėra, vietoj jo – pilkas užrašas „112 – kai būsi lauke“. Nuo 3 žingsnio mygtukas grįžta. Kortelę skirk į dvi: „Dujų kvapas“ ir „Smalkės“ (dabar du skirtingi pavojai viename). Tas pats „Visi žingsniai“ rodinyje ir spausdinant. Peržiūrėk visas kitas korteles: ar mygtukas niekur neprieštarauja sakiniui (pvz., „Radau sprogmenį“: šalia įtartino daikto telefono geriau nenaudoti, skambinti atsitraukus).
- **Kaip tikrinsiu:** nuotraukos kiekvieno žingsnio; testas: `skambink` žingsnio lygiu, dujų 1–2 ir radinio 1–2 žingsniuose mygtuko nėra.
- **Svarba:** kritinė · **Būsena:** laukia

### 14. Penkios trūkstamos krizės
- **Kodėl:** ieškau „nenoriu gyventi“, „skęsta“, „trenkė elektra“, „prarijo tablečių“, „muša“ – kortelės nėra. Tai dalykai, dėl kurių žmogus tikrai griebia telefoną.
- **Ką padaryti:** tekstai, numeriai ir perspėjimai – `DUOMENYS/naujos-korteles.md`. Pirmos dvi kortelės be jokio humoro. „Bijau namuose“ turi mygtuką „Greitai uždaryti“.
- **Kaip tikrinsiu:** 15 užklausų rodo tinkamą kortelę pirmą; `tel:` nuorodos veikia; „Greitai uždaryti“ ir mygtukas „atgal“ nebegrąžina kortelės; viskas be ryšio ir 360x640 be slinkimo.
- **Svarba:** kritinė · **Būsena:** laukia

### 15. Raštai, kuriuos gali išsiųsti šįvakar
- **Kodėl:** čia programėlė nustoja būti pamoka ir tampa pagalba. „Parašyk raštu, su suma ir data“ – gerai. Bet gatavas raštas, kuriam trūksta tik sumos, – geriau už bet kokį konkurentą.
- **Ką padaryti:** ekranas „Raštai“ (iš „Sritys“, iš pamokų teises-2, 3, 4, 8, pinigai-8 ir jų situacijų pabaigų). Penki raštai iš `DUOMENYS/rastai.md`: užpildai laukus, matai gyvą tekstą, „Kopijuoti“ / „Bendrinti“. Datos skaičiuojamos pačios. Duomenys tik įrenginyje, su mygtuku „Išvalyti“.
- **Kaip tikrinsiu:** užpildau visus penkis per Playwright, palyginu su šablonu raidė raidėn; tuščias laukas lieka matomas; datos teisingos per mėnesio ir metų ribą (gruodžio 28 + 14 d.); niekas neina į tinklą.
- **Svarba:** didelė · **Būsena:** laukia

### 16. Gaivinimo treniruoklis pirštu
- **Kodėl:** „100–120 kartų per minutę“ žino daug kas, o rankos nežino. Tai vienintelis dalykas, kurį telefonas gali išmokyti tikrai, o ne papasakoti.
- **Ką padaryti:** iš pagalba-1 ir „Įgūdžiai“: „Paspausk 30 kartų ritmu“. Baksnoji ekraną, programa matuoja tempą: per lėtai / gerai / per greitai, pabaigoje – vidutinis tempas ir kiek paspaudimų pataikė. Tada bandymas be garso. Prieš tai sakinys: „Telefonas moko ritmo, ne gylio. Gyliui – kursai su manekenu.“ Pažangoje – geriausias bandymas.
- **Kaip tikrinsiu:** Playwright baksnoja 90, 110 ir 135 per min.: programa teisingai įvardija visus tris, paklaida iki 3 per min.; veikia su tarpo klavišu; sumažintas judesys gerbiamas.
- **Svarba:** didelė · **Būsena:** laukia

### 17. Pamokos pabaigoje svarbiausias mygtukas pasislėpęs
- **Kodėl:** 390x844 ekrane „Padariau“ ir „Vakare primink“ pusiau užlenda už „Dabar į situaciją“, o šaltinių nesimato visai. Pažadėjom „vienas dalykas šiandien“ ir jį paslėpėm.
- **Ką padaryti:** pabaigos ekrane trumpesnis piešinys arba jokio; trys mintys, „Šiandien, tikrame gyvenime“ su abiem mygtukais ir šaltinių eilutė („Iš kur tai žinau · 3 šaltiniai“) matomi be slinkimo.
- **Kaip tikrinsiu:** 390x844 ir 360x640: abu mygtukai visu aukščiu matomi be slinkimo visose 56 pamokose; testas tai matuoja.
- **Svarba:** didelė · **Būsena:** laukia

### 18. Dvi situacijų pataisos
- **Ką padaryti ir kodėl:**
  - kunas-s5 „Detoksas ląstelėms“: badavimas trečią dieną, silpnumas ir juokelis „Duok, ir aš pabandysiu“. Žmogui, kuriam su maistu sunku, tai gali būti ne pamoka, o idėja. Pakeisk istoriją: pusseserė perka „ląstelių energijos miltelius“ už 60 €, nes „mitochondrijos pavargo“. Klausimas tas pats (iš ko ląstelės gamina energiją?), badavimo nėra.
  - krize-s7: auklėtoja veda „į slėptuvę“. Mūsų pačių pamoka krize-2 sako, kad slėptuvės skirtos tarnyboms. Turi būti „į priedangą“ (3 vietos `situacijos1.js`).
- **Kaip tikrinsiu:** perskaitysiu; grep „slėptuv“ lieka tik krize-2 ir paieškos žodžiuose; „badau“, „nevalg“ kunas-s5 nėra.
- **Svarba:** didelė · **Būsena:** laukia

### 19. Ar gali naudotis aklas žmogus ir ar veikia „Safari“
- **Kodėl:** iki šiol viskas tikrinta tik Chromium ir akimis. iPhone turi pusė skaitytojų, o krizių kortelės – kaip tik tas vietas, kur negalima suklysti.
- **Ką padaryti:** `axe-core` patikra visiems ekranų tipams (šviesi ir tamsi tema); atsakymo rezultatas paskelbiamas ekrano skaitytuvui; fokusas po „Toliau“ eina į naują antraštę. Jei aplinkoje įsidiegia Playwright WebKit – paleisk `narsykle` ir jame. Jei ne – parašyk, kad nepavyko, ir peržiūrėk kodą dėl iOS spąstų (100vh, garsas tik po paspaudimo, `safe-area`, IndexedDB ir localStorage trynimas po 7 dienų).
- **Kaip tikrinsiu:** pats paleisiu axe: 0 „serious“ ir „critical“; WebKit testas žalias arba sąžininga pastaba.
- **Svarba:** didelė · **Būsena:** laukia

### 20. Šeimos pratybos: 60 sekundžių iki saugios vietos
- **Kodėl:** planą turi daug kas, išbandę – beveik niekas.
- **Ką padaryti:** iš krize-2 ir krize-7: mygtukas „Pratybos“. Perspėjimas dideliu šriftu „Čia pratybos“, tylus signalas (ne tikros sirenos garsas, kad neišgąsdintų kaimynų), laikmatis, „Visi vietoje“. Tada trys klausimai: ar visi rado, ar paėmėt telefoną, ar kas nors buvo prie lango. Įrašo datą ir laiką, po pusmečio siūlo pakartoti.
- **Kaip tikrinsiu:** žodis „pratybos“ matomas visą laiką; garsas įsijungia tik paspaudus; rezultatas išlieka perkrovus.
- **Svarba:** vidutinė · **Būsena:** laukia

### 21. Pirmas atidarymas: beveik 5 sekundės tuščio ekrano
- **Kodėl:** pamatavau: lėtas 4G (1,6 Mb/s, 150 ms) ir 4 kartus lėtesnis procesorius, kaip pigiame telefone. Pirmas vaizdas po 4,6 s, 54 užklausos, 743 KB. Žmogus, kuriam draugas atsiuntė nuorodą į krizės kortelę, tiek nelauks.
- **Ką padaryti:** `index.html` iškart rodo antraštę ir didelį „Skambinti 112“ be jokio JS; `modulepreload` pagrindiniams failams; sričių turinys ir piešiniai kraunami tik prireikus (po pirmo atidarymo `sw.js` vis tiek viską pasideda); šriftai su `font-display: swap`.
- **Kaip tikrinsiu:** tas pats matavimas: pirmas vaizdas iki 1,5 s, mygtukas „Pradedam“ iki 3 s; be ryšio po pirmo atidarymo veikia viskas, kaip ir dabar.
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

## Mano sprendimai

| Kada | Sprendimas | Kodėl |
|---|---|---|
| 12-28 | Turinio iš naujo nerašau, o tikrinu tavo 56 pamokas | Jos jau geros. Didžiausia rizika – netikras faktas, ne trūkstama pamoka |
| 12-28 | Pirma mokymosi kokybė (1, 2), tada nauji ekranai | Gražus testas, kurį galima atspėti pagal ilgį, nieko nemoko |
| 12-28 | Vanduo: paliekam 12 litrų trims paroms | LT72 atsargų puslapis taip ir rašo, atidariau pats |
| 12-28 | Raštai ir treniruoklis svarbiau nei dar daugiau pamokų | 56 pamokų užteks dviem mėnesiams. Trūksta to, kas veikia už ekrano |
| 12-28 | Savižudybės ir smurto kortelės – be humoro, su numeriais viršuje | Čia tonas gali ir pakenkti |
| 12-28 | Pagalbos linijų numeriai – „patikrinta“ | Sutampa bent dviejuose nepriklausomuose 2025–2026 m. sąrašuose |
