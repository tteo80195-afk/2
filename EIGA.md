# EIGA

## 12-28 13:10
- Padaryta: planas, sprendimai, patikrinta, kas pasiekiama iš tinklo.
- Neveikia: lrs.lt, e-tar.lt, lt72.lt, pagd.lrv.lt, kam.lt, vdi.lt grąžina 403. Tų sričių faktai lieka „nepatikrinta“.

## 12-28 13:39
- Padaryta: veikia visas kelias – pirmas atidarymas, testas, 7 dienų planas, 56 pamokos, 28 situacijos, kartojimas, savaitės iššūkis, pažanga, nustatymai, 23 krizių kortelės. Patikrinta Playwright telefone (390x844), kompiuteryje (1440x900), tamsioje temoje ir be ryšio.
- Rasta ir pataisyta: per vasaros laiko persukimą kartojimo diena pasislinkdavo.
- Neveikia: beveik visi piešiniai dar nenupiešti – vietoj jų rodoma žvaigždutė, todėl vienas testas tyčia raudonas.

## 12-28 13:49
- Padaryta: nupiešti visi piešiniai (apie 175), visi testai žali. Kilpinio mazgo piešinys pirmą kartą buvo neteisingas – perpieštas keturiais žingsniais.

## 12-28 13:53
- Padaryta: nauja patikra pereina visus 535 ekranus (4 dydžiai: 320, 390, 1440 ir didelės raidės) – niekas neišlipa už krašto.
- Padaryta: atsparumo patikra (sugadinti duomenys, atsarginė kopija, klaviatūra, kontrastas, ar krizės žingsnis telpa be slinkimo). Ji rado ir pataisyta: programėlę griovė nuoroda su sugadintu kodavimu; neryškus tekstas ant nepasirinktų atsakymų; gaivinimo žingsnis netilpo mažame telefone.
- Padaryta: TIKRINTI.md – viskas, ką turi patvirtinti projekto chatas.
- Neveikia / neaišku: 32 šaltiniai „nepatikrinta“ (oficialūs LT puslapiai iš čia neatsidaro). Tikrame telefone nebandyta, tik Chromium. Su „didelėmis“ raidėmis mažame ekrane dviejų gaivinimo kortelių paskutinį žingsnį reikia truputį paslinkti.

## 12-28 13:58
- Padaryta: paieška (randa ir su kita galūne, ir be lietuviškų raidžių), „Kas nori išsprūsti“, dienos klausimas plakate, „Įsidėk į pradžios ekraną“, priminimas per kalendoriaus failą.
- Padaryta: piešinių užrašai slepiami, kol neatsakei. Anksčiau piešinys su „12 l“ pats pasakydavo atsakymą.
- Neišbandyta: diegimas ir kalendoriaus failas tikrame telefone.

## 12-28 14:20
- Padaryta: „Mano kortelė“ (kam skambinti, alergijos, vaistai, kur ventilis) – lieka tik įrenginyje; visos krizių kortelės spausdinamos ant 4 A4 lapų.
- Padaryta: du nepriklausomi skaitytojai perskaitė visą turinį ir rado 182 vietas – beveik visos pataisytos. Rimčiausios: teisingi patarimai („vis tiek spausk“) buvo po antrašte „Tik nedaryk šito“; pamoka siūlė sūpynes rišti mazgu, kuris gali atsirišti; įspėjimai apie kūdikį ir traumą ateidavo jau po pavojingo žingsnio.
- Padaryta: 20 naujų krizių kortelių piešinių. Peržiūrėjęs nuotraukas radau, kad keli piešiniai rodė ne tą veiksmą (vaiko įpūtimai – smūgius užspringusiam kūdikiui).
- Neveikia / neaišku: šaltinių būklė ta pati – 32 „nepatikrinta“.

## 12-28 14:27
Projekto chato užduotys (numeriai kaip UZDUOTYS.md):
- 1, 4 – padaryta. Teisingas atsakymas ilgiausias 21 % klausimų ir 28 % scenų, visur trys pasirinkimai. Tikrina `testai/turinys.test.mjs`.
- 2 – padaryta. Visos 56 pamokos baigiasi vienu dalyku šiandienai: vakare primena, kitą dieną vieną kartą paklausia. Tikrina `npm run dienos` (naršyklė su pasuktu laikrodžiu).
- 3 – padaryta. „Oro pavojus“: spalva → kur esi → žingsniai. Tikrina `npm run oro`. Mažiausiame 320x568 ekrane spalvų sąrašą reikia truputį paslinkti (iki 29 px).
- 5 – padaryta. Tinkama krizės kortelė visada pirma ir didelė, paieška yra ir „Kas dabar?“ ekrane. 25+ krizinių užklausų testas.
- 6, 7 – padaryta. Vadovo patikrinti šaltiniai nebe TIKRINTI.md sąraše; liko 21.
- 8 – padaryta. Pirma situacijos, kurių pamoka baigta. Bet sąžiningai: pirmomis savaitėmis apie pusė situacijų vis tiek ateina prieš pamoką, nes 28 iš 56 pamokų savo situacijos neturi. Tada plakatas pasako: „Pamokos apie tai dar nebuvo, tad eik nuojauta.“
- 9 – padaryta. Po 7 pasisveikinimus kiekvienam metui, tas pats grįžta tik po savaitės; kartojimas mini konkrečią temą; po 3 dienų pertraukos – 5 klausimai. Tikrina `testai/eiga.test.mjs`.
- 10 – padaryta. „Palaikom formą“: simuliuotos 28 dienos po 56 pamokų, tuščios nė vienos. Pakartota situacija pasako, kiek pabaigų jau rasta.
- 11 – padaryta. Rastos ir pataisytos dar 6 pabaigos be 14 iš sąrašo; testas neleidžia „arba“ pabaigos tekste.
- 12 – padaryta kitaip: viskas perrašyta neutraliai, todėl klausimo „Kaip kreiptis?“ nereikia. Tikrina `testai/kreipinys.test.mjs`.
- Neišbandyta: tikras telefonas (tik Chromium).

## 12-28 14:45
- Padaryta: dar 28 situacijos, po vieną kiekvienai pamokai, kuri jos neturėjo. Iš viso 56. Dabar 8 užduotis įvykdyta iki galo: 56 dienų simuliacijoje nė viena situacija neateina prieš savo pamoką.
- Padaryta: peržiūrėti visi pamokų piešiniai. Rasta ir pataisyta: prie „ledų ir nusikaltimų“ buvo nupieštas skęstantis žmogus; linijų bandyme visi sakė „A“, o turi „C“; ląstelės „siena“ (gyvūnų ląstelės sienos neturi) dabar „membrana“.
- Padaryta: piešinių užrašai, kurie pasako atsakymą („neliesk“, „20 minučių“), pasislepia, kol nepasirenki.
- Padaryta: 24 naujos scenos istorijoms (kirpykla, aikštelė, vestuvės, beržas miške…), nes senieji piešiniai istorijoms netiko: prie ausinių buvo telefonas, prie sirenos kirpykloje užrašas jau sakė atsakymą. 390x844 peržiūrėjau visas 28 naujas istorijas.
- Padaryta: naujas istorijas nuo pradžios iki pabaigos perskaitė atskiras skaitytojas (irgi modelis, ne žmogus). Rado 46 bėdas, 45 pataisytos. Svarbiausios: po užmigimo prie vairo istorija ramiai leido važiuoti toliau; nuo sriubos permirkusių drabužių niekas nenuvilko; žvejys be reikalo laikytas šaltame vandenyje. Nepridėta spaudimo riba „180“: jai neturiu šaltinio, todėl parašyta pagal požymius (skauda krūtinę, sunku kvėpuoti ar kalbėti – 112).
- Padaryta: dar 8 scenos senosioms istorijoms, kurių piešinys išduodavo atsakymą. Eilutės nebelūžta tarp skaičiaus ir vieneto („3 %“) ir po vienos raidės žodžių.
- Žinau: istorijoje „Klubas, trečia nakties“ tie patys du vyrai viename kelyje yra tikri policininkai, kitame – apsimetėliai. Palikta tyčia: iš pradžių to nežinai, todėl ir prašai pažymėjimo.
- Padaryta: akimis peržiūrėti visų 56 pamokų ekranai (390x844) ir kas vienuoliktas kompiuteryje (1440x900). Rasta ir pataisyta: pamokos gale „Šiandien, tikrame gyvenime“ su mygtukais slėpėsi po apačia, dabar matosi neslenkant ir 360x640 telefone; „5–6 cm“ ir „41 600“ nebelūžta per vidurį.

## 12-28 15:11
Projekto chato užduotys 13–21:
- 13 – padaryta. „Dujos“ ir „Smalkės“ atskirai: užuodus dujas 112 mygtuko nėra, kol neišėjai.
- 14 – padaryta. Naujos kortelės: skęsta, srovė, nuodai, „Nebenori gyventi“, „Bijau namuose“. Nepatikrinta: Apsinuodijimų informacijos biuro numeris; 8 metrų atstumas nuo laido (seno ESO straipsnio ištrauka).
- 15 – padaryta. Aštuoni raštai (penki ir trys antri variantai). Tekstai sulyginti raidė raidėn, datos – per metų, mėnesio ir švenčių ribą, į tinklą neina nieko. `npm run rastai`.
- 16 – padaryta. Tikri paspaudimai 90, 110 ir 135 per minutę atpažįstami, paklaida iki 3; veikia pele ir tarpo klavišu. `npm run irankiai`.
- 17 – padaryta. Visose 56 pamokose abu mygtukai ir šaltinių eilutė matosi be slinkimo 390x844 ir 360x640. `npm run pabaigos`.
- 18 – padaryta.
- 19 – padaryta iš dalies. axe-core: 320 ekranų būsenų, šviesi ir tamsi tema, bėdų nerasta. Radau ir pataisiau: „Visi žingsniai“ vaizde šaltinių datos tamsioje temoje buvo beveik nematomos; atidarius naują ekraną fokusas likdavo niekur. **WebKit šioje aplinkoje nėra, todėl „Safari“ nebandyta.** Peržiūrėtas tik kodas: atsarginis aukštis seniems „iPhone“, laukeliai ne mažesni nei 16px (kitaip ekranas prisiartina), užuomina apie tylos jungiklį, įspėjimas, kad „Safari“ po savaitės ištrina neįsidėtos programėlės duomenis.
- 20 – padaryta. „Čia pratybos“ matosi visą laiką, garsas tik paspaudus ir nutyla išėjus, rezultatas išlieka perkrovus, po pusmečio „Šiandien“ pasiūlo pakartoti.
- 21 – padaryta. Lėtas 4G ir 4 kartus lėtesnis procesorius: pirmas vaizdas buvo 4,7 s, dabar 0,3–1 s; „Pradedam“ – 1,1–1,7 s; krizės kortelė iš nuorodos – apie 3 s. `npm run greitis`.

Kita:
- Naujokas (atskiras modelis, ne žmogus) praėjo pirmą savaitę: 24 pastabos, sutvarkytos. Svarbiausios: „dega butas“ ir „žmogus nukrito“ nerasdavo krizės kortelės; dešimt klausimų klausė to, ko pamoka aiškiai nepasakė; „Šiandien“ ekranas kartais pats pasakydavo kartojimo atsakymą; „Ištrinti viską“ trynė be klausimo.
- Padaryta: krizių žingsniai telpa be slinkimo ir su „Didelėmis“ raidėmis 390x664 ekrane (jei netelpa, raidės truputį sumažėja, bet ne mažiau nei įprastos). 320x568 ekrane „Oro pavojaus“ spalvų sąrašą vis dar reikia paslinkti 30 px.

## 12-28 15:20
- Padaryta: krizės kortelę galima nusiųsti („Visi žingsniai“ apačioje), nuoroda atsidaro iškart ties ja. „Bijau namuose“ šio mygtuko tyčia neturi.
- Padaryta: paieška supranta „neatsibunda“, „prievarta“, „užtvindė kaimynas“. Kortelė, kurioje žodis tik paminėtas, nebeapsimeta atsakymu: „pavogė telefoną“ rodydavo „Oro pavojų“.
- Kortelės avarijai kelyje, gyvatės įkandimui ir kaulo lūžiui nėra. Tada ekranas taip ir pasako ir siūlo skambinti 112.
- Dabar: naujas dalis (raštus, ritmą, pratybas, naujas korteles) skaito skaitytojas, kuris jų nematė (modelis, ne žmogus).

## 12-28 16:10
Savininko patikra 13:50:
- 1, 2 – padaryta anksčiau: visi piešiniai yra, kiekviena kortelė atpažįstama, metronomas su garsu ir vibracija.
- 3 – padaryta. Krizių kortelių žingsniai sulyginti su šaltiniais, prie kortelės yra šaltinis ir data. Raudonojo Kryžiaus puslapiai iš čia neatsidaro (403), todėl jų vietoje – ERC, RCUK ir NHS. Kur šaltinio neatidariau, parašyta „nepatikrinta“.
- 4 – padaryta iš dalies: Vikipedija pakeista pirminiais šaltiniais. Kai kurių oficialių puslapių atidaryti nepavyko, jų sąrašas – TIKRINTI.md.
- 5 – padaryta, ir rasta tikra klaida: klystant kas trečią klausimą krūva augo iki 66. Pataisyta. Dabar 60 dienų su 1, 3 ir 14 dienų pertraukomis: ilgiausia diena 15 min., grįžus 5 klausimai, tekste nėra priekaištų. Tikrina `testai/savaite.test.mjs`. Minutės skaičiuotos (25 s klausimui, 3 min. situacijai), o ne matuotos su žmogumi.
- 6 – padaryta. Skaitė modelis, ne žmogus.
- 7 – padaryta: „Padariau“ ir „Ką pastebėjai? Vienas sakinys sau.“

Savininko patikra 14:40:
- 1 – padaryta: pirmas pasirinkimas „iki metų / vyresnis“, tada tik tam vaikui skirti žingsniai.
- 2 – padaryta: mygtukas toje pačioje vietoje, ekranas neužgęsta, balsas. **Lietuviško balso čia nėra, todėl jo negirdėjau** – patikrinta tik tai, kad be jo programėlė tyli ir tai pasako.
- 3 – padaryta: „Savaitės įrodymas“ po 7 dienų.
- 4, 5 – padaryta: 12 biologijos pamokų su žaislais, 8 pamokos apie valstybę. Konstitucijos tekstas skaitytas WIPO bibliotekoje (2006 m. redakcija), todėl „nepatikrinta“.
- 6 – padaryta: „Šeimos planas“ („Kas dabar?“ apačioje), telpa į vieną A4, duomenys lieka įrenginyje.

Vadovo užduotys:
- 22 – padaryta. `dist/atrama.html`, 1 MB. „iPhone“ programėlės „Failai“ peržiūroje neveikia (README).
- 23 – padaryta: galva, lūžis, perkaitimas, sušalimas, gyvatė, avarija, dingęs vaikas. Iš viso 36 kortelės.
- 24 – padaryta: jei kortelės nėra, paieška taip ir sako.
- 25 – padaryta: „Tokio puslapio nėra“ su dviem mygtukais; sena kortelės nuoroda veda į „Kas dabar?“.
- 26 – padaryta: kartojimas be variantų.
- 27 – padaryta: pilna būsena iš failo sugrįžta laukas į lauką, sena kopija atsidaro.
- 28 – padaryta.

Neišbandyta: tikras telefonas ir „Safari“ (tik Chromium).
- Patikrų metu rasta ir pataisyta: po naujos „Avarijos“ kortelės „Atsispausdink viską“ ekranas buvo visai tuščias. Dabar visos 36 kortelės telpa į 5 A4 lapus, o testas neleis klaidai sugrįžti.

## 12-28 16:25
Savininko patikra 15:30 (tikrintas `388575e`; 1, 2, 3 ir 5 atsirado po jo):
- 1 – padaryta. Šakos „Iki metų“ ir „Vyresnis nei metai“. Pereidamas iš naujo radau du likučius ir pataisiau: įspėjimas „Mažą neškis“ buvo bendras abiem, o vyresnio vaiko įpūtimai rodė suaugusiojo kūną. Dabar kiekvienas amžius turi savo piešinius ir įspėjimus. Saugo testas.
- 2, 3 – padaryta. Abu kelius iš eilės perskaitė šviežias skaitytojas (irgi modelis, ne žmogus): aštunta biologijos pamoka suprantama iš pirmų septynių, bet kliuvo „liauka“ ir kas išleidžia insuliną – paaiškinta. Iš viso 40 pastabų; beveik visos pritaikytos. Rimčiausios: ATP ir jonai buvo vadinami tuo pačiu žodžiu; niekur nebuvo paaiškinta, kas yra virusas ir bakterija; savivaldybėje trūko mero; „renka visi“ vietoj „renka piliečiai“.
- 4 – padaryta. „Paaiškink draugui“: trys draugo klausimai keliui, rašai arba pasakai balsu, tada greta – pavyzdys. Ką paminėjai, pasižymi pats žmogus; praleistos mintys veda į savo pamoką. Kviečia paskutinės pamokos galas ir kelio puslapis. Tikrina `npm run paaiskink`.
- 5 – padaryta: „Šeimos planas“, vienas A4.

- Rasta einant 9 dienas iš eilės: jei daug klysti, vakarykštės pamokos klausimai netilpdavo į dešimtuką, nors pamoka žadėjo „Rytoj paklausiu“, o plakate penkias dienas stovėjo tas pats klausimas. Pataisyta, yra testas.
- Nepatikrinta: Konstitucijos tekstas – iš 2006 m. redakcijos (WIPO), nes e-seimas.lrs.lt ir lrkt.lt iš čia atmeta (403). Apie tiesiogiai renkamą merą – pagal Vilniaus universiteto darbą, ne pagal įstatymo tekstą.
- Neišbandyta: tikras telefonas, „Safari“, lietuviškas balsas.

## 12-28 16:50
Savininko patikra 16:15:
- Spausdinimo klaida – pataisyta. Kortelėje „palauk“ buvo ne tekstas, ir visas lapas nulūždavo. Dabar `npm run marsrutai` atidaro kiekvieną adresą, kortelę ir šaką (213 adresų, tuščia ir pilna būsena), o schemos testas neleidžia ten įrašyti ne teksto.
- „Kas tau dabar skauda?“: ketvirtą kartą bakstelėjus – „Jau trys. Vieną atleisk, ir tilps ši.“
- Citatos: 2 ir 7 straipsniai sulyginti su vadovo DUOMENYS ir pažymėti patikrintais. Kitų Konstitucijos straipsnių tekstas vis dar iš 2006 m. redakcijos (WIPO).
- Pirmos 3 dienos. **Penki žmonės buvo modelio vaidmenys, ne tikri žmonės.** Kur jie būtų metę ir kas pakeista:
  - Moksleivis: pirma pinigų pamoka kalbėjo tik apie algą. Dabar tinka ir kišenpinigiams.
  - Statybininkas: teste suklydo dėl algos, o planas siūlė pamoką apie policiją. Dabar pradedi nuo to, ko nežinojai. „Kas dabar?“ paieškoje „alga“ gatavas laiškas buvo po ekranu – dabar pirmas.
  - Mama: nutrūkęs testas dingdavo, pradėta pamoka po dviejų dienų irgi, o Šeimos planas slėpėsi pačioje apačioje. Testas tęsiasi, pamoka laukia dvi savaites, planą randa paieška ir pamokos apie sireną galas.
  - Senelis: naujos „Didžiausios“ raidės, mygtukas „Aa“ pirmame ekrane. Mažame telefone piešinys užleidžia vietą atsakymams. Perėjus jo tris dienas nuo pradžios iki galo rasta dar: gaivinimo pamokoje sakinys „Atlošk galvą“ slėpėsi po mygtuku; kartojimas išlįsdavo į šoną; paieška žodį „širdis“ pirma siejo su nekvėpuojančiu, ne su infarktu; šeimos plano laukelis rodė tik adreso galą. Viskas pataisyta. 29 ilgi tekstai su šiomis raidėmis 360x640 ekrane vis tiek netelpa – virš mygtuko rašoma „yra dar“.
  - Skeptikas: iš 78 „Tiesa ar mitas?“ teiginių 73 buvo mitai, tad galėjai spėti neskaitęs. Dabar tiesų 38. Atsirado „Be testo, iškart į pamokas“ ir „Nežinau“ kartojime. Už nejudintą slankiklį nebegiriam.

Vadovo užduotys 29–36:
- 29 – padaryta. „Nebenori gyventi“ randama iš 35 skirtingų frazių, o „pamečiau pasą“ jos neberodo.
- 30 – padaryta. Kortelės „Astmos priepuolis“ ir „Šaudo ar puola“, devyni trumpi atsakymai. Nepatikrinta: nupjauto piršto laikymas ir jodo tabletės (šaltinių atidaryti nepavyko).
- 31, 32 – padaryta.
- 33, 36 – padaryta. Tikrina `npm run telpa`: visi žaislai po aštuonis paspaudimus 360x640 ir 390x664, visos pamokos ir „Paaiškink draugui“ su „Didžiausiomis“.
- 34 – padaryta. Po 50 ženklų visur – vienas A4 (raidė mažėja iki 9 pt), po 200 – parašyta, kad bus du.
- 35 – padaryta. `npm run viskas` perkuria vieno failo versiją ir paleidžia visus rinkinius.

Pats radau ir pataisiau:
- 12 klaidų tyčia laužydamas: „atgal“ slaptoje kortelėje jos neuždarydavo, per naktį palikta programėlė rodė vakarykštę dieną, dvigubas bakstelėjimas krizėje praleisdavo žingsnį, juodraščiai dingdavo. Saugo `npm run klaidos`.
- Biologijos žaisluose buvo netikslumų (antikūnai, energija be deguonies, užrašai kraujo žaisle, DNR ryšiai). Pataisyta.
- Su „Didžiausiomis“ raidėmis paieškos rezultatai išlįsdavo už krašto.
- Krizių kortelių lapas buvo šeši puslapiai, šeštame – viena eilutė. Dabar penki.

## 12-28 17:15 – pabaiga
Vadovo 37–40:
- 37 – padaryta. Visa lentelė – teste. Pats pridėjau dar: „nebekvėpuoja“, „paspringo“, „užuodžiu dujas“, „matau dūmus“, „nėra pulso“, „dūsta vaikas“ (rodo ir užspringimą), „dulkės akyje“ (nebe alergija), „negaliu įkvėpti“, „pamečiau vaiką“, „veidas nukrito“. Iš viso perėjau dar apie 200 frazių; kitokios formuluotės vis tiek gali nerasti nieko – tada ekranas siūlo 112.
- 38 – padaryta. Abu numeriai matosi neslenkant 360x640, ir su „Didžiausiomis“.
- 39 – padaryta, ir daugiau. Atsidarė dabartinė Konstitucija, Civilinis, Darbo kodeksas, Policijos ir Vartojimo kredito įstatymai (Infolex). Sulyginti visi pamokose minimi Konstitucijos straipsniai – sutampa. Nuomos, algos ir policijos pamokos – taip pat.
- 40 – `npm run viskas` paleista iš švariai klonuotos kopijos, žalia. README pradžioje – trys žingsniai „Android“ telefonui.
- 41 – padaryta. Mažame telefone kortelių pavadinimai nebelūžta per žodžio vidurį. Buvo blogiau, nei rašyta: 320 px su „Didelėmis“ raidėmis lūžo beveik visi, ir sąraše, ir paieškoje. Tikrina `npm run zodziai`: 38 kortelės, trys ekranai, trys raidžių dydžiai.
- 42–45 – laukia žmogaus: tikras telefonas, tikri žmonės, TIKRINTI.md ir medikas, kuris peržiūrėtų pirmąją pagalbą. **Iki tol kitiems žmonėms programėlės neduok.**

Rastos klaidos, pataisyta:
- Kredito pamoka žadėjo, kad per pirmas dvi dienas atsisakyti galima nemokamai. Nuo 2026-11-20 galiojančioje redakcijoje to nebėra: grąžini sumą ir palūkanas už tas dienas.
- Algos pamoka sakė, kad delspinigių dydis keitėsi lapkritį. Iš tikrųjų jį kasmet tvirtina ministras.
- Pirkinių pamoka sakė, kad parduotuvėje viskas priklauso nuo jos taisyklių. Iš tikrųjų per 14 dienų ne maisto prekę privalo pakeisti, o neturėdami tinkamos – grąžinti pinigus (Civilinis kodeksas, 6.362).
- Paieška: „nebekvėpuoja“ ir „paspringo“ nerodė nieko.
- Telefonui perkrovus puslapį krizės kortelė prasidėdavo iš naujo. Dabar tęsiasi nuo to paties žingsnio (jautrios kortelės – ne, jos pėdsako nepalieka).
- Keturi piešiniai išduodavo teisingą atsakymą. Vienas pinigų klausimas prieštaravo savo pasakojimui.

### Kas veikia
- Pradžia, 7 dienų planas, 76 pamokos, 56 situacijos, kartojimas, du keliai, savaitės įrodymas.
- „Kas dabar?“: 38 krizių kortelės, paieška, spausdinimas, šeimos planas. Be ryšio.
- Didžiausios raidės, tamsus režimas, kopija į failą ir atgal.

### Kas ne
- „iPhone“ programėlėje „Failai“ vieno failo versija neveikia.
- 29 ilgi tekstai su „Didžiausiomis“ raidėmis mažame telefone netelpa be slinkimo (rašoma „yra dar“).
- 20 šaltinių „nepatikrinta“: lt72.lt, kam.lt, pagd.lrv.lt, vdi.lrv.lt ir keli kiti iš čia neatsidaro. Sąrašas – TIKRINTI.md.

### Kas neišbandyta
- Tikras telefonas, „Safari“, lietuviškas balsas. Viskas tikrinta tik Chromium.
- Nė vienas tikras žmogus programėlės dar nebandė. „Penki žmonės“ buvo modelio vaidmenys.

## 12-28 17:45
Savininko patikra 16:55:
- **Slinkimas į šoną 320 px.** Kaltos „Didelės“ ir „Didžiausios“ raidės, tema nesvarbi. Robotas rado 345 vaizdus šešiose vietose: nustatymų jungiklis, sričių pasirinkimas pradžioje, antraštė šalia mygtuko, „Žinojau / Maždaug“, žingsnių rikiavimas, kartojimo stulpeliai. Dabar – 4212 vaizdų, bėdų 0. Tikrina `npm run plotis` (įtraukta į `npm run viskas`) ir `npm run ekranai320`.
- **Šeši sudurtiniai atvejai**, kiekviename – trys sritys ir šešios pabaigos. Siūlo „Šiandien“ po trijų pamokų, po vieną per savaitę. Gale – trys pamokos, iš kurių atvejis sudėtas.
- **Penki išbandymai rankoms**: šoninė padėtis, vandens ventilis, krepšys per 15 min., susitikimo vieta, radijas be interneto. Perskaitai, padedi telefoną, padarai, atsakai į tris klausimus. Kas nepavyko, pasiūloma vėl; po dviejų mėnesių – pakartoti.
- **„Ko šita programėlė nepakeis“** – vienas ekranas, iš „Sričių“ ir nustatymų.
- **Trys skaitytojai** (biologijos mokytoja, teisininkas, paramedikas – **modelio vaidmenys, ne tikri specialistai**) perskaitė visą savo dalį ir pataisė apie 40 vietų pagal šaltinius. Svarbiausios:
  - Žmogų po kritimo, jei vemia ar springsta, versti ant šono reikia, galvą laikant tiesiai. Kortelė sakė neversti niekada.
  - Be sąmonės: 112 garsiakalbiu jau pirmame žingsnyje, ne ketvirtame.
  - Užspringus nėščiai pilvo nespausti, spausti krūtinės vidurį. Pridėta, ką daryti, kai dūsti be nieko šalia.
  - Skubi kontracepcija gali padėti iki 5 parų, ne 3.
  - Nuomos kaina keliama tik abiem sutarus. Savivaldos rinkimuose balsuoja tik nuolatiniai gyventojai. Kasacija – ne visose bylose.
  - Atminčiai svarbus ir gilus miegas, ne tik sapnai. Dalis baltųjų kūnelių gamina antikūnus, ne visi.
- **Šių pataisymų medikas nematė.** Dalis jų (vertimas po traumos, spaudimas sau) – pagal „St John Ambulance“ ir „MedlinePlus“, nes Europos gairės to neaptaria.
- Neperžiūrėta pagal šaltinį: sirenos, chemijos, evakuacijos ir drono kortelės (lt72.lt iš čia neatsidaro), telefonų numeriai, administracinių bylų tvarka.
- Visos šešios raidžių ir temos poros, po 823 pamokų, situacijų, atvejų ir kortelių vaizdus 320 px ekrane: bėdų 0. `npm run viskas` iš švarios kopijos (`f644468`): 24 iš 24 žali.
- Naujų atvejų ir išbandymų žmogus dar nebandė. Ar po savaitės tikrai mokama daugiau, parodys tik žmogus: programėlėje tam yra „Savaitės įrodymas“.

## 12-28 17:55 – galas
Savininko patikra 17:40:
- 320 px `#/pradzia` ir „Aa“: pataisyta 17:39 (tikrintas buvo senesnis commit'as). Dabar tai saugo atskiras testas `npm run pradzia320`: „Aa“ spaudžiamas kiekviename pradžios žingsnyje, 320 ir 360 px, šviesi ir tamsi tema.
- Sudurtiniai atvejai palikti: visi šeši baigti, robotas nuėjo iki visų 36 pabaigų, tekstą perskaitė antras skaitytojas (modelis) ir 20 vietų pataisyta. Žmogus jų dar neskaitė.

### Kas veikia
- Pradžia, 7 dienų planas, 76 pamokos, 56 situacijos, kartojimas, du keliai, savaitės įrodymas.
- 6 sudurtiniai atvejai, 5 išbandymai rankoms, „Ko šita programėlė nepakeis“.
- „Kas dabar?“: 38 krizių kortelės, paieška, spausdinimas (5 lapai), šeimos planas. Be ryšio.

### Ką prieš rodant kitiems turi patvirtinti tikras specialistas
- **Paramedikas ar gydytojas:** visos pirmosios pagalbos kortelės ir pamokos. Pirmiausia šiandien keistos: vertimas ant šono po kritimo, užspringusi nėščioji, pilvo spaudimas sau, vaikiški defibriliatoriaus lipdukai, įsmigęs daiktas akyje, pagalba po seksualinio smurto. Taip pat atvejai 1, 2, 3 ir 6.
- **Teisininkas:** sulaikymas ir krata, alga ir atleidimas, nuoma, kredito atsisakymas, gatavi raštai. Taip pat atvejai 4 ir 5.
- **Biologijos mokytojas:** 12 kelio „Nuo ląstelės iki žmogaus“ ir 8 „Mano kūnas“ pamokų, ypač energija be deguonies, miegas ir atmintis, evoliucija.
- **Civilinės saugos specialistas:** sirenos, chemijos, evakuacijos, drono ir šaudymo kortelės. Jų su lt72.lt nesulyginau.

### 5 svarbiausi kiti darbai
1. Medikas peržiūri krizių kortelių lapą (5 psl.).
2. Išbandyti tikrame „Android“ ir „iPhone“: garsas, vibracija, darbas be ryšio, didelės raidės.
3. Trys tikri žmonės, bent vienas vyresnis nei 60, po dešimt minučių be pagalbos.
4. Žmogus su paprasta naršykle pereina TIKRINTI.md (lt72.lt, kam.lt, pagd.lrv.lt, vdi.lrv.lt).
5. Po savaitės pažiūrėti tikro žmogaus „Savaitės įrodymą“: ar moka daugiau nei pirmą dieną.
