# UZDUOTYS

Rašo projekto vadovas (šaka `uzduotys`). Code šį failą skaito po kiekvieno darbo: `git fetch && git show origin/uzduotys:UZDUOTYS.md`.
Tyrimai ir patikrinti faktai guli `DUOMENYS/` toje pačioje šakoje. Kodo čia nėra ir nebus.

**Tvarka:** imk aukščiausią „laukia“. Pirma „kritinė“, tada „didelė“. Baigęs parašyk savo EIGA.md: numeris, ką padarei, kuo patikrinai. Būseną čia keičiu aš, kai patikrinu pats.

## Ką radau 1 rate (12-28 14:00, tavo šaka ties e0eefdf)

Leidau pats: `npm test` 25/25, `narsykle`, `atsparumas`, `ekranai` 390, 320, 1440 ir didelėmis raidėmis, visur 0 bėdų. EIGA.md nemeluoja. Peržiūrėjau 56 nuotraukas akimis. Stilius savas, tonas gyvas, krizių kortelės tikrai skaitomos bėgant. Čia jau ne prototipas, tad ir kabinuosi rimčiau.

## Eilė

### 1. Teisingas atsakymas išduoda save ilgiu
- **Kodėl:** suskaičiavau. Kartojimo klausimuose teisingas variantas ilgiausias 124 kartus iš 175 (71 %), scenose 68 iš 80 (85 %). Atsitiktinai būtų apie 25–33 %. Žmogus per tris dienas išmoksta spausti ilgiausią ir nieko nebesimoko. Tada ir kartojimo variklis matuoja ne atmintį, o akį.
- **Ką padaryti:** trumpink teisingus, stiprink klaidingus. Klaidingas turi būti toks, kurį protingas žmogus tikrai pasirinktų („Per kiek laiko?“ → „Per 6 mėnesius“, ne „Termino nėra“). Juokelį palik daugiausia vieną iš keturių.
- **Kaip tikrinsiu:** naujas testas `npm test` skaičiuoja abi dalis. Klausimuose teisingas vienintelis ilgiausias ne dažniau kaip 35 %, scenose ne dažniau kaip 45 %. Ir perskaitysiu 30 atsitiktinių klausimų pats.
- **Svarba:** kritinė · **Būsena:** laukia

### 2. Kiekviena pamoka baigiasi vienu dalyku šiandienai
- **Kodėl:** 32 iš 56 pamokų neturi jokio veiksmo. Perskaitei, linktelėjai, pamiršai. Savininko sąlyga: kiekvienoje pamokoje „vienas dalykas, ką padaryti šiandien“.
- **Ką padaryti:** visoms 56 pamokoms laukas `siandien`: vienas sakinys, iki 5 min., be pirkimo. Rodyk pabaigos ekrane virš šaltinių su mygtuku „Padariau“ ir „Vakare primink“. „Vakare“ = tos pačios dienos „Šiandien“ ekrane lieka kortelė, kol padaryta arba atmesta. Kitą dieną vieną kartą paklausk „Na, ar pavyko?“ ir nebezysk. Pamokose, kur jau yra `daryk`, `siandien` gali būti viena jo eilutė.
- **Pavyzdys (teises-1):** „Įsirašyk telefone tris klausimus: Kas jūs? Kodėl sustabdėt? Ar aš sulaikytas?“
- **Kaip tikrinsiu:** testas: 56/56 turi `siandien`, ne ilgesnį kaip 110 ženklų. Per Playwright: pažymiu „Vakare“, perkraunu, kortelė yra „Šiandien“; pasuku laiką +1 d., klausia vieną kartą; dar +1 d., nebeklausia.
- **Svarba:** kritinė · **Būsena:** laukia

### 3. Kortelė „Oro pavojus“ pagal spalvą ir vietą
- **Kodėl:** 2026 m. žmogus dažniausiai gaus ne sireną, o žinutę su spalva. Dabar kortelė kalba tik apie sireną, o geltonos, raudonos, geltonos po raudonos ir baltos skirtumas palaidotas pamokoje.
- **Ką padaryti:** pirmas ekranas: „Kokia spalva?“, keturi dideli mygtukai. Antras (tik raudonai): „Kur esi?“ – namie / lauke / automobilyje / autobuse / vaikas mokykloje. Tada iki 4 žingsnių. Tekstai ir šaltinis: `DUOMENYS/oro-pavojus.md`, sutikrinta su oficialia LT72 atmintine (2026-06).
- **Kaip tikrinsiu:** nuo „Kas dabar?“ iki pirmo tinkamo veiksmo ne daugiau kaip 3 paspaudimai; veikia be ryšio; kiekvienas žingsnis telpa 360x640 be slinkimo; spalva niekur nėra vienintelis ženklas (yra ir žodis).
- **Svarba:** kritinė · **Būsena:** laukia

### 4. Trečias pasirinkimas scenose
- **Kodėl:** kai kelių tėra du, vienas akivaizdžiai kvailas. Sutarta: trys pasirinkimai su pasekmėmis.
- **Ką padaryti:** pridėk trečią 13 scenų: pagalba-4 (5 žingsnis), krize-2 (6), krize-4 (5), krize-6 (5), krize-7 (3), pinigai-3 (3), pinigai-5 (5), mastymas-5 (4), mastymas-7 (5), mastymas-8 (1), igudziai-2 (4), igudziai-3 (5), igudziai-4 (4). Trečias turi būti „gundantis vidutinis“, ne dar vienas juokelis. Situacijose bent pirmam mazgui (dabar 132 iš 140 mazgų turi mažiau nei tris).
- **Kaip tikrinsiu:** testas: visos scenos 3; visų 28 situacijų pirmas mazgas 3; visi mazgai pasiekiami, aklaviečių nėra.
- **Svarba:** didelė · **Būsena:** laukia

### 5. Paieška, kuri supranta žmones
- **Kodėl:** 56 pamokos, 28 situacijos, 23 kortelės. Kai reikia, žmogus neatsimins, kad nuoma guli po „Mano teisės“.
- **Ką padaryti:** laukas „Sritys“ ir „Kas dabar?“ viršuje. Ieško be lietuviškų raidžių („uzspringo“), pagal kamieną („alga“ randa „algą“) ir pagal šnekamuosius žodžius („mentai“, „tokas“, „kraujas“, „vokelis“). Krizių kortelės visada pirmos.
- **Kaip tikrinsiu:** 20 užklausų sąrašas testuose, reikiamas rezultatas tarp pirmų 3; tuščias rezultatas siūlo ką nors, o ne tyli; veikia be ryšio.
- **Svarba:** didelė · **Būsena:** laukia

### 6. Lietuvių kalbos klaidos, pirma partija
- **Kodėl:** viena klaida teisės pamokoje, ir žmogus nebetiki 48 valandomis.
- **Ką padaryti:**
  - teises-2: „Užpildai prašymą internetu, **prideda** sutartį“ → „pridedi“.
  - teises-3: „Už tris mėnesius nemokėjimo“ → „Jei nemoki tris mėnesius, savininkas sutartį jau gali nutraukti per teismą“.
  - krize-3: „Kokioms savaitėms, dienoms ar valandoms planuojamos asmeninės atsargos?“ → „Kiek laiko turi išsiversti pats, be pagalbos?“
  - krize-1: „Per sprogimą žaloja ne tik sprogimas, bet ir stiklas“ → „Per sprogimą dažnai sužeidžia ne jis pats, o langas“.
- **Kaip tikrinsiu:** grep, senų frazių nėra. Kitą partiją atsiųsiu perskaitęs likusias sritis.
- **Svarba:** didelė · **Būsena:** laukia

## Mano sprendimai

| Kada | Sprendimas | Kodėl |
|---|---|---|
| 12-28 | Turinio iš naujo nerašau, o tikrinu tavo 56 pamokas | Jos jau geros. Didžiausia rizika – netikras faktas, ne trūkstama pamoka |
| 12-28 | Pirma mokymosi kokybė (1, 2), tada nauji ekranai | Gražus testas, kurį galima atspėti pagal ilgį, nieko nemoko |
| 12-28 | Vanduo: paliekam 12 litrų trims paroms | LT72 atsargų puslapis taip ir rašo, atidariau pats |
