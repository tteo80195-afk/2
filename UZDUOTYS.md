# UZDUOTYS

Rašo projekto vadovas (šaka `uzduotys`). Code šį failą skaito po kiekvieno darbo: `git fetch && git show origin/uzduotys:UZDUOTYS.md`.
Tyrimai ir patikrinti faktai guli `DUOMENYS/` toje pačioje šakoje. Kodo čia nėra ir nebus.

**Tvarka:** imk aukščiausią „laukia“. Pirma „kritinė“, tada „didelė“. Baigęs parašyk savo EIGA.md: numeris, ką padarei, kuo patikrinai. Būseną čia keičiu aš, kai patikrinu pats.

## Ką radau 1 rate (12-28 14:05, šaka ties 79bb462)

Leidau pats: `npm test` 31/31, `narsykle`, `atsparumas`, `ekranai` visais dydžiais, 0 bėdų. EIGA.md nemeluoja. Perskaičiau visas 56 pamokas ir „pragyvenau“ su programėle 12 dienų, sukdamas laikrodį: lūžių ir klaidų konsolėje nėra. Tonas gyvas, krizių kortelės skaitomos bėgant. Čia jau ne prototipas, tad ir kabinuosi rimčiau.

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

### 5. Paieška: krizės kortelė visada pirma
- **Kodėl:** paiešką padarei greičiau, nei spėjau paprašyti, ir su „uzspringo“ ji puiki. Bet „kraujas“, „gaisras“, „sirena“ ir „infarktas“ pirmiau rodo pamoką, o „evakuacija“ krizės kortelės nerodo visai. Blogiausia: „negaliu kvėpuoti“ pirma siūlo pamoką „Kvėpuoja, bet nepabunda“. Kas dabar kraujuoja, tam pamokos nereikia.
- **Ką padaryti:** tinkama krizės kortelė visada viršuje, atskirta ir didesnė. Paieškos laukas ir ekrane „Kas dabar?“ (dabar tik „Sritys“). Sinonimai kortelėms: „negaliu kvėpuoti“, „dūsta“, „evakuacija“, „dega“, „kraujas“, „infarktas“, „mentai“ → policija, „tokas“ → elektra. Tuščias rezultatas ne tyli, o siūlo „Kas dabar?“. „miegas“ pirma turi rasti kunas-4, ne bandelę.
- **Kaip tikrinsiu:** testas su 25 užklausomis; visoms krizinėms pirmas rezultatas – kortelė `#/dabar/…`.
- **Svarba:** kritinė · **Būsena:** laukia

### 6. Lietuvių kalbos klaidos, pirma partija
- **Kodėl:** viena klaida teisės pamokoje, ir žmogus nebetiki 48 valandomis.
- **Ką padaryti:**
  - teises-2: „Užpildai prašymą internetu, **prideda** sutartį“ → „pridedi“.
  - teises-3: „Už tris mėnesius nemokėjimo“ → „Jei nemoki tris mėnesius, savininkas sutartį jau gali nutraukti per teismą“.
  - krize-3: „Kokioms savaitėms, dienoms ar valandoms planuojamos asmeninės atsargos?“ → „Kiek laiko turi išsiversti pats, be pagalbos?“
  - pagalba-3, klausimas apie 5 smūgius: „**Gulda** ant šono“ → „Guldau ant šono“.
  - mastymas-5: „Nematai tų, kurie darė tą patį **ir nepasisekė**“ → „Nematai tų, kuriems nepasisekė, nors darė tą patį“.
  - kunas-7: „norisi užmušti kolegą“ → „kolega erzina vien tuo, kad kvėpuoja“.
  - krize-1: „Per sprogimą žaloja ne tik sprogimas, bet ir stiklas“ → „Per sprogimą dažnai sužeidžia ne jis pats, o langas“.
- **Kaip tikrinsiu:** grep, senų frazių nėra. Kita partija – perskaičius situacijas ir iššūkius.
- **Svarba:** didelė · **Būsena:** laukia

### 7. Faktų pataisos K1–K5
- **Kodėl:** K1 yra tikra teisinė klaida. Žmogus patikės, kad per tris dienas atšauks, o sutartis jau nutraukta.
- **Ką padaryti:** pataisyk penkis punktus iš `DUOMENYS/faktu-patikra.md` A dalies, B dalyje patvirtintus šaltinius pakeisk į `taip` su mano nuorodomis, pridėk C dalies tris dalykus.
- **Kaip tikrinsiu:** perskaitysiu pataisytas vietas; `npm run tikrinti` nebemini DK, KONSTITUCIJA, ANK, LT72_ORO, LT72_DRONAI, LT72_ATSARGOS.
- **Svarba:** kritinė · **Būsena:** laukia

### 8. Situacija eina po savo pamokos, ne prieš ją
- **Kodėl:** antrą dieną gavau „Kebabinė, pusė pirmos nakties“ (užspringimas), nors tos pamokos dar nemačiau: ji tik aštuntą ar vėlesnę dieną. O 2–5 dienomis situacija keturis kartus iš eilės buvo iš pirmosios pagalbos, nors pamokos ėjo apie teises ir pinigus. `kitaSituacija` žiūri tik į sritį.
- **Ką padaryti:** pirma rinkis situaciją, kurios `pamoka` jau baigta, naujausią pirmiausia. Tik jei tokių nėra – iš matytos srities. Ta pati sritis ne daugiau kaip dvi dienas iš eilės, jei yra kitų.
- **Kaip tikrinsiu:** mano 14 dienų simuliacija: nė vienos situacijos prieš jos pamoką, kol yra kitokių; srities pasikartojimas iki 2.
- **Svarba:** didelė · **Būsena:** laukia

### 9. Pirmas ekranas kasdien kalba tą patį
- **Kodėl:** 11 dienų iš eilės vakare mačiau „Prieš vakarą – trumpai.“ ir „Dabar kaip tik tas metas, kai galva pradeda išmesti“. Antrą dieną juokinga, penktą – tapetai. Dar: „apie 3 min.“ rašo ir 4, ir 10 klausimų, o klystant jų būna iki 20.
- **Ką padaryti:** bent 6 pasisveikinimai kiekvienam paros metui, kartojimo tekstas apie konkretų dalyką („Vakar šnekėjom apie algą. Pažiūrėkim, kas liko“). Laikas skaičiuojamas iš klausimų kiekio. Po pertraukos (3+ dienos) – „Seniai nesimatėm, pradedam nuo lengvo“, be gėdinimo, ir tik 5 klausimai.
- **Kaip tikrinsiu:** simuliacija: per 7 dienas tas pats pasisveikinimas ne daugiau kaip 2 kartus; po 5 dienų pertraukos 5 klausimai.
- **Svarba:** didelė · **Būsena:** laukia

### 10. Kas po 56 pamokos?
- **Kodėl:** po dviejų mėnesių pamokos baigsis. Tuščias „Viskas baigta“ – atsisveikinimas.
- **Ką padaryti:** režimas „Palaikom formą“: kasdien kartojimas, viena situacija kitu keliu ir vienas tikro gyvenimo iššūkis. Kas savaitę viena sena pamoka, kurią pagal kartojimo duomenis pamiršai labiausiai.
- **Kaip tikrinsiu:** įkeliu būseną su 56 baigtomis pamokomis: 14 dienų iš eilės „Šiandien“ turi ką pasiūlyti, nieko tuščio.
- **Svarba:** vidutinė · **Būsena:** laukia

### 11. Pabaiga turi pasakoti tai, ką žmogus iš tikrųjų padarė
- **Kodėl:** 14 kelių baigiasi svetima istorija. Kepsninės nemačiau, o mane bara dėl kepsninės. Tą akimirką visa programėlė tampa testu, o ne gyvenimu.
- **Ką padaryti:** `DUOMENYS/situaciju-pabaigos.md`: 14 paruoštų pabaigų ir 6 senų pataisos. Lyderiai čia yra žaidimai, kuriuose kiekvienas pasirinkimas turi savo pasekmę.
- **Kaip tikrinsiu:** programa pereisiu visus kelius ir perskaitysiu pabaigas su dviem ar daugiau įėjimų; nė vienos su „arba“ pasakojime ir nė vienos apie neįvykusį dalyką.
- **Svarba:** kritinė · **Būsena:** laukia

### 12. Programėlė kalba tik su vyrais
- **Kodėl:** „Tu ramus“, „jei esi tikras“, „nepatikrinęs“, „pasiruošęs“. Pusė skaitytojų – moterys, ir lietuviškai tai girdisi kiekvieną kartą.
- **Ką padaryti:** pirmiausia perrašyk neutraliai, kur skamba natūraliai („Tau ramu“, „jei neabejoji“, „persiunčiau nepatikrinus“). Kur nepavyksta – pirmame ekrane vienas nebūtinas klausimas „Kaip kreiptis? Kaip į vaikiną / kaip į merginą“ ir forma `{ramus|rami}`. Nepasirinkus – neutralu.
- **Kaip tikrinsiu:** žodžių sąrašas teste (tikras, ramus, teisus, šlapias, pasiruošęs, pavargęs, nepatikrinęs, sulaikytas…): kiekvienas arba apie trečią asmenį, arba su abiem formom. Pereinu 5 pamokas pasirinkus „ji“.
- **Svarba:** didelė · **Būsena:** laukia

## Mano sprendimai

| Kada | Sprendimas | Kodėl |
|---|---|---|
| 12-28 | Turinio iš naujo nerašau, o tikrinu tavo 56 pamokas | Jos jau geros. Didžiausia rizika – netikras faktas, ne trūkstama pamoka |
| 12-28 | Pirma mokymosi kokybė (1, 2), tada nauji ekranai | Gražus testas, kurį galima atspėti pagal ilgį, nieko nemoko |
| 12-28 | Vanduo: paliekam 12 litrų trims paroms | LT72 atsargų puslapis taip ir rašo, atidariau pats |
