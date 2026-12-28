# SPRENDIMAI

| Kada | Sprendimas | Kodėl |
|---|---|---|
| 12-28 | Paprastas JS su ES moduliais, be karkaso ir kūrimo žingsnio | Atsidaro iš bet kokio statinio serverio, nėra ko sugesti po metų |
| 12-28 | Pavadinimas „Atrama“ (darbinis) | Trumpas, lietuviškas, sako esmę. Lengva pakeisti |
| 12-28 | Duomenys tik telefone (localStorage), jokių paskyrų ir sekimo | Privatumas; veikia be interneto |
| 12-28 | Šaltinio žyma „patikrinta“ tik tada, kai atidariau patį puslapį | lrs.lt, e-tar, lt72.lt, PAGD, KAM iš mano aplinkos grąžina 403 (robotų apsauga). Jos neapeidinėju, žymiu „nepatikrinta“ |
| 12-28 | Kur ERC neduoda konkretaus patarimo (nudegimai, nosis, traukuliai, hipotermija), remiuosi NHS, PSO, St John Ambulance ir RCUK | Tai atidaryti ir perskaityti šaltiniai. ERC ir Raudonasis Kryžius lieka pirmi ten, kur turi atsakymą |
| 12-28 | Vanduo: 12 l žmogui trims dienoms | Taip rašo LT72 ir KAM leidinys, bet kituose oficialiuose tekstuose yra kitokių skaičių. Laukia patikrinimo |
| 12-28 | Rūsys – tik oro pavojui, cheminei taršai eiti aukštyn | Sunkesni už orą chemikalai kaupiasi apačioje |
| 12-28 | Aspirino dozės, turniketo laiko ribos, delspinigių procento nerašau | Šaltiniai skiriasi arba keičiasi, o klaida kainuotų brangiai |
| 12-28 | Deganti keptuvė: dengti tik jei liepsna maža ir dangtis po ranka, kitaip išeiti ir skambinti 112 | Saugiausias bendras vardiklis iš ugniagesių patarimų |
| 12-28 | Įsivaizduojamas skaitytojas – suaugęs; kreipiuosi „tu“ | Prašytas draugo tonas |
| 12-28 | Kortelėje, jei tekstas netelpa, traukiasi piešinys, ne raidės | Krizės metu niekas neslenka žemyn |
| 12-28 | Šriftai Bricolage Grotesque ir Shantell Sans guli projekte (OFL licencija) | Veikia be interneto, niekas nesikreipia į svetimus serverius |
| 12-28 | „Mano kortelės“ duomenys lieka tik įrenginyje | Alergijos ir artimųjų telefonai – jautrūs duomenys. Į kitą įrenginį keliauja tik per paties žmogaus atsarginę kopiją |
| 12-28 | Piešinio užrašai slepiami, kol neatsakei | Kitaip piešinys išduoda atsakymą ir kartojimas nieko neveikia |
| 12-28 | Po „Atsargiai“ – tik draudimai (yra testas). Anksčiau vadinosi „Tik nedaryk šito“ | Krizėje skaitoma antraštė ir pusė sakinio, o „nedaryk“ + „nelauk“ virsta dvigubu neigimu |
| 12-28 | Klausimo „Kaip kreiptis?“ nėra – visi tekstai neutralūs | Vienu klausimu mažiau pradžioje, ir niekam nereikia rinktis. Testas saugo, kad vyriškos formos negrįžtų |
| 12-28 | Grįžus po pertraukos – penki klausimai, pradedant lengviausiais | Kad grįžti būtų lengva. Kiti niekur nedingsta, ateina kitą dieną |
| 12-28 | „Bijau namuose“ turi „Greitai uždaryti“, dingsta iš naršyklės istorijos ir nespausdinama | Telefoną gali paimti tas, ko bijoma |
| 12-28 | „Nebenori gyventi“ paieškoje rodoma viena, be pamokų ir juokelių šalia | Tokią akimirką nereikia nieko daugiau |
| 12-28 | Turinys ir kopija darbui be ryšio kraunasi tik po pirmo vaizdo | Kas atsidarė nuorodą į krizės kortelę, nelaukia 56 pamokų |
| 12-28 | Raštuose nėra laukų „darbdavys“, „vadovas“, „šeimininkas“, nors jie sąraše | Šablonų tekste jų nėra, o laukas, kuris nieko nekeičia, tik klaidina |
| 12-28 | „+5 darbo dienos“ skaičiuojamos be savaitgalių ir valstybinių švenčių | Nuo gruodžio 28 d. išeina sausio 5-oji, ne 4-oji |
| 12-28 | Rašte „Neatsakė“ vietoj daugtaškio parašyta „dėl to paties“ | Šablone buvo „dėl…“, o toliau vis tiek eina visa problema |
| 12-28 | „Nuomą moku laiku“ iš pradžių nepažymėta | Saugiau praleisti tiesą nei netyčia parašyti netiesą |
| 12-28 | Pratybų signalas – du tylūs varpeliai kas tris sekundes | Neturi priminti sirenos nei vaikams, nei kaimynams |
| 12-28 | axe-core projekte nelaikom, kelias nurodomas komandai | Projektas be priklausomybių, o įrankis reikalingas tik patikrai |

## 12-28 15:45 – vientisi keliai
- „Nuo ląstelės iki žmogaus“ (12) ir „Kaip veikia valstybė“ (8) stovi **šalia** 56 dienos pamokų, ne tarp jų. Kodėl: jos eina griežtai iš eilės, o 7 dienų planas maišo sritis. Žmogus kelią pasirenka pats („Noriu kasdien po vieną iš čia“), tada dienos pamoka ateina iš jo. Baigus 56 pamokas keliai pasiūlomi savaime.
- Klausimai iš kelių patenka į tą patį kartojimą, su ta pačia dienos riba.
- Kiekvienoje biologijos pamokoje – vienas žaislas (`js/piesiniai/zaislai.js`). Logika be DOM, tad tikrinama testu.
- Konstitucijos tekstas skaitytas WIPO bibliotekoje: lietuviškas, bet 2006 m. redakcija, tad šaltinis pažymėtas „nepatikrinta“. Pažodžiui cituojami tik 2, 7, 77 ir 109 straipsniai; 2 ir 7 pažymėti matomai. Tiesioginių mero rinkimų ir kitų vėliau keistų vietų pamokose nėra.

## 12-28 16:10 – popietė
- **Kai susikaupia 20 ir daugiau klausimų, nauja pamoka kas antrą dieną palaukia**, o klausimų tą dieną iki 16 vietoj 10. Kodėl: 60 dienų simuliacija parodė, kad klystant kas trečią klausimą krūva auga be galo (iki 66). Dabar ji tirpsta, o diena vis tiek telpa į 15 min. Dvi dienos iš eilės be pamokos nebūna.
- **Savaitės įrodymas – vieną kartą.** Klausimai turi būti nematyti, o antrą kartą jie jau matyti. Palyginimas vadinamas apytikriu: klausimai kiti, po vieną sričiai. Vieno taško skirtumo laimėjimu nevadinam.
- **Šeimos planas ir „Mano kortelė“ dalijasi laukais** (telefonai, susitikimo vietos, ventilis), kad niekas nerašytų dusyk.
- **Kartojimas be variantų** nuo trečio karto, krizei ir pirmajai pagalbai – nuo antro. Suklydai – kitą kartą variantai grįžta. Nustatymuose galima palikti variantus visada.
- **Kopiją primena vieną kartą po 14 dienų.** „Nereikia, žinau“ nutildo iki kitos kopijos.
- **Vienas failas** (`dist/atrama.html`) slepia tai, kas jame neveiktų: diegimą ir nuorodos į kortelę siuntimą.
- **Kai kortelės nėra, paieška taip ir sako**, o erkei, šuns įkandimui, apiplėšimui ir gimdymui duoda trumpą atsakymą vietoj apsimetimo.
- **Avarijos kortelėje trikampio atstumo nėra**: šaltiniai rašo skirtingai.
- **teises-2**: bauda iki 500 € per savaitę (DK 232 str.) perskaityta „Infolex“; antstolio dalis – iš vadovo skaitytos VDI atmintinės, todėl „nepatikrinta“.
- **„Paaiškink draugui“ savęs nevertina.** Programėlė be ryšio negali sąžiningai įvertinti laisvo teksto, todėl neapsimeta: žmogus pats lygina ir pasižymi, ką paminėjo. Galima atidaryti ir nebaigus kelio, tik pasakoma, kad geriausia baigus.
- **Kartojime iki pusės vietų – vakarykštei pamokai**, nes jos gale žadam „Rytoj paklausiu“.

## 12-28 17:00 – pirmos trys dienos
- **Planas prasideda nuo klausimo, kurio nežinojai**, o ne nuo pirmos srities pamokos. Kiekvienas testo klausimas turi savo pamoką.
- **Praleidus testą rezultato nėra visai**: nei „0 iš 7“, nei savaitės palyginimo. Išgalvotas nulis būtų melas.
- **Antras bandymas kartojime – ne daugiau kaip trims klausimams.** Kiti grįš rytoj. Kitaip po kelių klaidų prieš pamoką laukia trisdešimt bakstelėjimų.
- **Pradėta pamoka laukia dvi savaites**, o ne dvi paras.
- **Paaugliui – ta pati vaiko kortelė**, kaip gairėse (RCUK 2025): 5 įpūtimai ir 30:2, tik gylis 5–6 cm.
- **Mažame telefone mažėja piešinys, o ne raidės.** Žaislo piešinys nedingsta niekada.
