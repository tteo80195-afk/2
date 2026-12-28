export const pamokos = [
{
  id: 'pagalba-1', v: 'Žmogus krito ir nejuda', min: 6, pies: 'gaivinimas',
  kabliukas: 'Trys veiksmai, kuriuos gali atlikti bet kas. Net su paltu.',
  zingsniai: [
    { tipas: 'scena', pies: 'krito', t: 'Stovi eilėje prie kasos. Vyras priešais susvyruoja ir griūva. Guli ant nugaros, akys pusiau praviros. Visi žiūri vieni į kitus.', v: [
      { t: 'Papurtau už pečių ir garsiai klausiu: „Ar viskas gerai?“', g: 2, p: 'Taip. Tai trunka dvi sekundes ir viską pasako. Reaguoja – kalbiesi. Nereaguoja – iškart 112.' },
      { t: 'Laukiu: gal kas nors čia gydytojas', g: 0, p: 'Kiti laukia lygiai to paties. Taip dešimt žmonių gali stovėti ratu ir nieko nedaryti. Pirmas pajudėjęs išjudina visus.' },
      { t: 'Pakeliu ir pasodinu prie sienos', g: 0, p: 'Jei širdis sustojo, sėdėdamas jis tik greičiau miršta. Tegul guli ant nugaros.' }] },
    { tipas: 'aiskink', pies: 'trys', a: 'Patikrink. Skambink. Gaivink.', t: 'Nereaguoja? **Skambini 112 iškart** ir įjungi garsiakalbį. Kvėpavimą tikrini jau per skambutį – taip nuo 2025 metų.\nAtlošk galvą, pakelk smakrą. Žiūrėk į krūtinę iki 10 sekundžių.' },
    { tipas: 'mitas', pies: 'gargia', t: 'Žmogus gargia ir tik retai žiopteli. Širdis greičiausiai jau sustojo', tiesa: true, p: 'Tai ne kvėpavimas, o sustojusios širdies garsas. Atrodo, lyg knarktų ar gaudytų orą. Išgirdai – spausk krūtinę. Abejoji – irgi spausk.' },
    { tipas: 'aiskink', pies: 'gaivinimas', a: 'Krūtinės vidurys, stipriai ir greitai', t: 'Delno pamatas ant krūtinės centro, kita ranka ant viršaus. Rankos tiesios. Spaudi **5–6 cm** gylio, **100–120 kartų per minutę**.\nPo kiekvieno paspaudimo leisk krūtinei pakilti. Moki įpūsti – 30 paspaudimų ir 2 įpūtimai. Nemoki – tik spausk ir nesustok.' },
    { tipas: 'scena', pies: 'gaivinimas', t: 'Spaudi jau minutę. Kažkas trakštelėjo. Moteris iš šono: „Jūs jam šonkaulį sulaužėt!“', v: [
      { t: 'Spaudžiu toliau', g: 2, p: 'Šonkaulis sugis. O be tavo rankų į smegenis kraujas neteka. Blogiau už nieko nedarymą padaryti neįmanoma.' },
      { t: 'Sustoju, kad nepakenkčiau', g: 0, p: 'Suprantama, bet dabar tu ir esi jo širdis. Sustoji tu – sustoja ir kraujas.' },
      { t: 'Spaudžiu švelniau', g: 1, p: 'Geriau nei nieko, bet 2 cm kraujo nepastumia. Reikia tų 5–6 cm. Pavargai – keiskis su kitu.' }] },
    { tipas: 'aiskink', pies: 'vaikas', a: 'O jei vaikas?', t: 'Vaikams širdis dažniausiai sustoja dėl oro trūkumo. Todėl **pirma 5 įpūtimai**, tada 30 paspaudimų ir 2 įpūtimai.\nĮspaudi per trečdalį krūtinės gylio. Kūdikiui – dviem nykščiais, delnais apėmus krūtinę. Bijai pūsti? Vis tiek spausk.' },
  ],
  siandien: 'Pusę minutės belsk delnu į stalą: beveik dukart per sekundę, kaip „Stayin’ Alive“. Tai ir yra tas greitis.',
  issinesk: ['**Nereaguoja – 112 ir garsiakalbis.** Kvėpavimą tikrini per skambutį.', '**Gargia – ne kvėpuoja.** Spausk.', '**5–6 cm, 100–120 per minutę**, kol atvažiuos greitoji arba žmogus pabus.'],
  klausimai: [
    { k: 'Žmogus nereaguoja. Ką darai pirmiausia?', v: ['Skambinu 112 ir įjungiu garsiakalbį', 'Minutę klausausi, ar jis dar kvėpuoja', 'Dvi minutes ieškau pulso ant riešo', 'Verčiu ant šono ir laukiu, kol atsigaus'], kodel: 'Nuo 2025 m. pirma skambini, o kvėpavimą tikrini, kol lauki atsakymo.' },
    { k: 'Kokiu greičiu spausti krūtinę?', v: ['100–120 kartų per minutę', '60 kartų per minutę', '80 kartų per minutę', 'Taip greitai, kaip tik galiu'], kodel: 'Maždaug du paspaudimai per sekundę. Per greitai – širdis nespėja prisipildyti.' },
    { k: 'Žmogus be sąmonės retai ir garsiai žiopčioja. Ką tai reiškia?', v: ['Širdis greičiausiai sustojo, gaivinu', 'Kvėpuoja, tik labai giliai miega', 'Atsigauna, reikia minutę palaukti', 'Užspringo, reikia trenkti tarp menčių'], kodel: 'Tai agoninis kvėpavimas. Jis apgauna daugumą žmonių, o tavęs jau nebe.' },
    { k: 'Kuo skiriasi vaiko gaivinimo pradžia?', v: ['Pradedi nuo 5 įpūtimų', 'Vaiko krūtinės spausti negalima', 'Pradedi nuo 30 paspaudimų', 'Pirma paguldai ant šono'], kodel: 'Vaikui dažniausiai pirma pritrūksta oro, tik tada sustoja širdis.' }],
  s: ['ERC', 'RCUK_BLS', 'RCUK_PLS'],
},
{
  id: 'pagalba-2', v: 'Ta dėžutė ant sienos', min: 5, pies: 'aed',
  kabliukas: 'Defibriliatorius kalba. Tau reikia tik klausyti.',
  zingsniai: [
    { tipas: 'spek', pies: 'aed', k: 'Kai niekas nespaudžia krūtinės ir nėra defibriliatoriaus, kiek procentų šansų išgyventi atima kiekviena minutė?', min: 1, max: 30, zing: 1, ats: 10, vnt: '%', paklaida: 2, p: 'Spaudi – šansai tirpsta kur kas lėčiau. Todėl spausk, kol kas nors atneš dėžutę.' },
    { tipas: 'scena', t: 'Sporto salėje žmogui sustojo širdis. Tu spaudi krūtinę, kolega atneša automatinį defibriliatorių (AED). „Aš nemoku juo naudotis“, – sako.', v: [
      { t: '„Įjunk ir klausyk jo. Aš spaudžiu“', g: 2, p: 'Tobula. Aparatas kalba balsu, o piešiniai rodo, kur klijuoti. Vienas klijuoja, kitas nenustoja spausti.' },
      { t: '„Tada neliesk, dar nutrenksi“', g: 0, p: 'Nenutrenks. Aparatas pats patikrina širdį ir, jei smūgio nereikia, jo tiesiog neduoda.' },
      { t: 'Metu spausti ir skaitau instrukciją', g: 1, p: 'Aparatą įjungti gerai, bet spaudimo nutraukti nereikia. Dalinkitės darbais.' }] },
    { tipas: 'aiskink', pies: 'lipdukai', a: 'Du lipdukai: įstrižai per širdį', t: 'Ant **nuogos, sausos** krūtinės. Vienas po dešiniu raktikauliu, kitas kairėje po pažastimi. Srovė turi eiti per širdį, todėl įstrižai.\nLiemenėlė trukdo – patrauk. Netrukdo – palik.' },
    { tipas: 'eile', k: 'Sudėk eilės tvarka', v: ['Įjungti aparatą', 'Priklijuoti lipdukus', 'Niekam neliesti, kol tikrina', 'Smūgis, jei liepia', 'Iškart vėl spausti krūtinę'], p: 'Dažniausia klaida – po smūgio stovėti ir žiūrėti, ar atsigavo. Nežiūrėk. Spausk.' },
    { tipas: 'mitas', t: 'Paprastą defibriliatorių galima naudoti ir vaikui', tiesa: true, p: 'Galima. Yra vaikiškas režimas – junk jį. Nėra – naudok įprastą. Mažam vaikui vieną lipduką klijuok ant krūtinės, kitą ant nugaros.' },
  ],
  siandien: 'Rask, kur artimiausias defibriliatorius prie namų ar darbo, ir vienu sakiniu pasakyk kam nors iš savų.',
  issinesk: ['**Įjunk ir klausyk.** Aparatas be reikalo netrenks.', '**Dešinys raktikaulis ir kairė pažastis.** Oda nuoga ir sausa.', '**Po smūgio iškart spausk.** Nelauk, kol kas nors pasikeis.'],
  klausimai: [
    { k: 'Kur klijuoti AED lipdukus suaugusiajam?', v: ['Po dešiniu raktikauliu ir po kaire pažastimi', 'Abu šalia vienas kito, krūtinės viduryje', 'Po kairiu raktikauliu ir po dešine pažastimi', 'Vieną ant pilvo, kitą ant nugaros'], kodel: 'Srovė turi pereiti per širdį, todėl lipdukai eina įstrižai.' },
    { k: 'AED ką tik davė smūgį. Ką darai?', v: ['Iškart vėl spaudžiu krūtinę', 'Minutę stebiu, ar žmogus atsigavo', 'Ieškau pulso ant kaklo', 'Nuimu lipdukus ir verčiu ant šono'], kodel: 'Širdžiai dar reikia pagalbos. Aparatas pats pasakys, kada stabtelėti.' },
    { k: 'Ar AED gali nutrenkti žmogų, kuriam to nereikia?', v: ['Ne, jis pats patikrina širdies ritmą', 'Taip, dėl to jį liečia medikai', 'Taip, jei lipdukai šlapi', 'Tik jei žmogus sunkesnis nei 100 kg'], kodel: 'Todėl jį ir kabina viešose vietose: sugalvotas tam, kuris mato pirmą kartą.' }],
  s: ['ERC', 'RCUK_BLS'],
},
{
  id: 'pagalba-3', v: 'Kąsnis ne ta kryptimi', min: 5, pies: 'uzspringo',
  kabliukas: 'Tyla prie stalo kartais blogiau už kosulį.',
  zingsniai: [
    { tipas: 'scena', t: 'Pietaujat. Draugas staiga nutyla, griebiasi už kaklo, akys didelės. Garso – jokio.', v: [
      { t: 'Klausiu: „Užspringai?“ Linksi. Palenkiu į priekį ir trenkiu tarp menčių', g: 2, p: 'Nekosti ir nekalba – oro nėra. Iki 5 stiprių smūgių delno pamatu.' },
      { t: 'Duodu vandens', g: 0, p: 'Vandeniui ten nėra kur tekėti. Tik dar labiau užkimš.' },
      { t: 'Kišu pirštus į burną ir ieškau kąsnio', g: 0, p: 'Taip gali įstumti kąsnį dar giliau. Imk tik tai, ką aiškiai matai.' }] },
    { tipas: 'mitas', pies: 'kosti', t: 'Žmogus kosti garsiai. Reikia skubiai daužyti per nugarą', tiesa: false, p: 'Kol kosti – oras eina, ir kosulys stipresnis už tavo ranką. Sakyk „kosėk, kosėk“ ir būk šalia. Veiki tada, kai kosulys nutyla.' },
    { tipas: 'aiskink', pies: 'heimlich', a: '5 ir 5', t: 'Iki **5 smūgių tarp menčių**. Nepadėjo – iki **5 pilvo paspaudimų**: stovi už nugaros, kumštis tarp bambos ir krūtinkaulio, trauki į save ir aukštyn. Nėščiai vietoj pilvo spaudi krūtinės vidurį.\nKąsnis vis dar ten? 112 ir kaitalioji: 5 ir 5. Neteko sąmonės – guldai ir gaivini.' },
    { tipas: 'scena', pies: 'kudikis', t: 'Užspringo sesers 8 mėnesių kūdikis. Nekosti, nerėkia.', v: [
      { t: 'Veidu žemyn ant dilbio ir 5 smūgiai tarp menčių', g: 2, p: 'Taip. Galva žemiau už krūtinę, prilaikai ją ranka. Tada apverti ir spaudi krūtinę dviem nykščiais.' },
      { t: 'Darau pilvo paspaudimus kaip suaugusiajam, tik švelniau', g: 0, p: 'Iki metų – niekada. Mažų vidaus organų nieko nesaugo. Kūdikiui spaudžiam tik krūtinę.' },
      { t: 'Imu už kojų ir purtau', g: 0, p: 'Taip darydavo anksčiau. Purtyti kūdikį pavojinga, o kąsnio tai nepajudina.' }] },
    { tipas: 'mitas', pies: 'heimlich', t: 'Kąsnis išlėkė po pilvo paspaudimų, bet pas gydytoją vis tiek reikia', tiesa: true, p: 'Reikia. Pilvo paspaudimai kartais pažeidžia vidų, o tai pasimato ne iškart.' },
  ],
  siandien: 'Parodyk vienam savo žmogui ore: 5 smūgiai tarp menčių, 5 pilvo paspaudimai. Netrenk, tik parodyk.',
  issinesk: ['**Kosti – netrukdyk.** Tyli – veik.', '**5 smūgiai, 5 paspaudimai**, ir vėl iš naujo. Nepadeda – 112.', '**Kūdikiui iki metų** – tik nugara ir krūtinė, pilvo neliesk.'],
  klausimai: [
    { k: 'Žmogus užspringo, bet garsiai kosti. Ką darai?', v: ['Raginu kosėti ir stebiu', 'Darau pilvo paspaudimus', 'Duodu atsigerti', 'Trenkiu per nugarą kuo stipriau'], kodel: 'Garsus kosulys reiškia, kad oras eina. Tai pats geriausias įrankis.' },
    { k: 'Kas po 5 smūgių tarp menčių, jei kąsnis vis dar ten?', v: ['Iki 5 pilvo paspaudimų', 'Dar 20 smūgių tarp menčių', 'Guldau ant šono ir laukiu', 'Duodu gurkštelėti vandens'], kodel: 'Tada kaitalioji 5 ir 5, kol išlekia arba atvažiuoja pagalba.' },
    { k: 'Ko negalima daryti užspringusiam kūdikiui iki metų?', v: ['Pilvo paspaudimų', 'Smūgių tarp menčių', 'Krūtinės paspaudimų', 'Laikyti galva žemyn ant dilbio'], kodel: 'Vietoj pilvo spaudžiama krūtinė, dviem nykščiais.' }],
  s: ['ERC', 'RCUK_FA', 'RCUK_PLS'],
},
{
  id: 'pagalba-4', v: 'Kai kraujo daug', min: 6, pies: 'spaudimas',
  kabliukas: 'Tavo delnas stabdo geriau nei visa vaistinėlė.',
  zingsniai: [
    { tipas: 'scena', t: 'Kaimynas pjovė lentą, praslydo ranka. Iš dilbio kraujas ne laša, o bėga. Jis pabalęs, tu irgi.', v: [
      { t: 'Spaudžiu žaizdą rankšluosčiu ir skambinu 112', g: 2, p: 'Spaudi tiesiai ant žaizdos ir neatleidi. Rankšluostis, marškinėliai – tiks bet kas, kas švaru.' },
      { t: 'Bėgu ieškoti jodo', g: 0, p: 'Mikrobai palauks. Kraujas – ne. Pirma sustabdai, dezinfekuos ligoninėje.' },
      { t: 'Plaunu po kranu, kad matyčiau, kaip giliai įpjauta', g: 0, p: 'Taip tik nuplausi besiformuojantį krešulį. Pamatys chirurgas.' }] },
    { tipas: 'aiskink', a: 'Spausk ir nekilnok', t: 'Didžiausia pagunda – pakelti ir pažiūrėti, ar dar bėga. Nežiūrėk. Kiekvienas žvilgsnis nuplėšia krešulį.\nPermirko? Dėk dar vieną sluoksnį ant viršaus ir spausk stipriau.' },
    { tipas: 'aiskink', pies: 'turniketas', a: 'Kada reikia turniketo', t: 'Kai ranka ar koja kraujuoja taip, kad gresia mirtis, o spaudimas nestabdo. Tada negaišk.\n**5–7 cm virš žaizdos**, arčiau liemens, ne ant sąnario. Veržk, kol sustos. Skaudės žiauriai – taip ir turi būti. **Užrašyk laiką** ir neatleisk iki medikų.' },
    { tipas: 'mitas', pies: 'turniketas', t: 'Turniketą kas pusvalandį reikia atleisti, kad ranka „pakvėpuotų“', tiesa: false, p: 'Senas patarimas. Atleidus kraujavimas prasideda iš naujo. Nuima tik medikai.' },
    { tipas: 'scena', pies: 'nosis', t: 'O čia lengvesnis atvejis. Vaikui iš nosies bėga kraujas. Kaip laikyti galvą?', k: 'Kaip?', v: [
      { t: 'Palenkti į priekį ir suspausti minkštą nosies dalį 10–15 minučių', g: 2, p: 'Kvėpuoja per burną, o tu žiūri laikrodį. Nesibaigia po 15 minučių – pas medikus.' },
      { t: 'Atlošti atgal', g: 0, p: 'Visi taip darė mokykloje, ir visi rijo kraują. Nuo jo pykina, o kraujavimas nesustoja.' },
      { t: 'Palenkti į priekį ir prikimšti į nosį vatos', g: 1, p: 'Palenkei teisingai. Bet vata prilimpa, ir ištraukus viskas bėga iš naujo. Geriau tiesiog spausk.' }] },
  ],
  siandien: 'Paimk rankšluostį ir minutę visu svoriu spausk juo stalą. Pajusi, kiek jėgos iš tiesų reikia.',
  issinesk: ['**Spausk tiesiai ant žaizdos** ir nekilnok pažiūrėti.', '**Nestabdo spaudimas?** Turniketas 5–7 cm virš žaizdos, užrašyk laiką, neatleisk.', '**Nosis:** galva į priekį, 10–15 minučių.'],
  klausimai: [
    { k: 'Stipriai kraujuoja dilbis. Pirmas veiksmas?', v: ['Stipriai spausti tiesiai ant žaizdos', 'Užpilti jodo, kad neužsikrėstų', 'Nuplauti po kranu ir apžiūrėti gylį', 'Pakelti ranką ir ieškoti tvarsčio'], kodel: 'Dažniausiai spaudimo užtenka. Turniketas – kai jo negana.' },
    { k: 'Kur dedamas turniketas?', v: ['5–7 cm virš žaizdos, ne ant sąnario', 'Tiesiai ant žaizdos, kad ją uždengtų', 'Ant artimiausio sąnario, kad neslystų', '5–7 cm žemiau žaizdos, arčiau plaštakos'], kodel: 'Arčiau liemens, nes kraujas atiteka iš ten.' },
    { k: 'Kas gali atleisti uždėtą turniketą?', v: ['Tik medikai', 'Aš, kas 30 minučių', 'Pats sužeistasis, kai skauda', 'Bet kas, kai kraujas sustoja'], kodel: 'Atleidus kraujavimas gali prasidėti iš naujo, ir antrą kartą kraujo gali neužtekti.' },
    { k: 'Bėga kraujas iš nosies. Kaip laikyti galvą?', v: ['Palenktą į priekį', 'Atloštą atgal', 'Paguldyti ant nugaros', 'Pasuktą į šoną'], kodel: 'Kai galva atlošta, kraują ryji, ir nuo jo pykina.' }],
  s: ['RCUK_FA', 'ERC', 'NHS_NOSIS'],
},
{
  id: 'pagalba-5', v: 'Verdantis vanduo ant rankos', min: 4, pies: 'kranas',
  kabliukas: 'Sviestas – ant duonos, ne ant nudegimo.',
  zingsniai: [
    { tipas: 'scena', t: 'Pylei arbatą ir užsipylei ant rankos. Skauda siaubingai. Mama šaukia: „Sviesto!“', v: [
      { t: 'Ranką po vėsiu vandeniu. Ilgam', g: 2, p: 'Oda dar kepa iš vidaus, net kai vandens nebėra. Vanduo tą kepimą išjungia.' },
      { t: 'Klausau mamos: ji visus taip gydė, ir visi gyvi', g: 0, p: 'Riebalai užrakina karštį viduje. Paskui gydytojui dar reikės tą sviestą nugramdyti.' },
      { t: 'Dedu ledą: kuo šalčiau, tuo geriau', g: 0, p: 'Per šalta: ant nudegimo gausi dar ir nušalimą. Vėsu – gerai, ledas – ne.' }] },
    { tipas: 'spek', k: 'Kiek minučių laikyti po vandeniu?', min: 1, max: 40, zing: 1, ats: 20, vnt: 'min.', paklaida: 3, p: 'Taip, dvidešimt. Tai viena serialo serija. Dauguma ištveria dvi minutes ir mano, kad užteko. Vėsinti verta net praėjus kelioms valandoms, iki trijų.' },
    { tipas: 'aiskink', pies: 'plevele', a: 'Paskui – maistinė plėvelė', t: 'Nuimk žiedus ir laikrodį, kol neištino. Prilipusio drabužio **neplėšk**.\nUždėk maistinės plėvelės lapą – uždėk, o ne apvyniok aplink: ranka tins. Pūslių nesprogdink. Ledo nedėk: jis odą pažeidžia dar kartą, tik šalčiu.' },
    { tipas: 'mitas', pies: 'plevele', t: 'Vaiką su dideliu nudegimu geriausia visą įkišti į šaltą vonią', tiesa: false, p: 'Vėsinam nudegimą, o ne vaiką. Mažas kūnas sušąla per kelias minutes. Patį vaiką šiltai apklok.' },
    { tipas: 'aiskink', pies: 'kranas', a: 'Kada į ligoninę', t: 'Didelis ar gilus. Ant **veido, plaštakų, pėdų, tarpkojo**. Nuo **elektros ar chemikalų**. Arba žmogus prisikvėpavo dūmų.\nČia ne „pažiūrėsim rytoj“, čia dabar.' },
  ],
  siandien: 'Atsuk virtuvės čiaupą ir rask vėsų, bet ne ledinį vandenį. Pažiūrėk, ar namie yra maistinės plėvelės.',
  issinesk: ['**20 minučių** vėsaus tekančio vandens. Pagal laikrodį.', '**Jokio sviesto, ledo ar dantų pastos.**', '**Plėvelę uždėk**, neapvyniok. Pūslių neliesk.'],
  klausimai: [
    { k: 'Kiek laiko vėsinti nudegimą po tekančiu vandeniu?', v: ['Apie 20 minučių', '2 minutes', '5 minutes', 'Kol nustoja skaudėti'], kodel: 'Įprastas NHS ir PSO patarimas dėl mažesnių nudegimų. Skausmas nurimsta anksčiau, nei atvėsta oda.' },
    { k: 'Kuo uždengti atvėsintą nudegimą?', v: ['Maistinės plėvelės lapu', 'Riebiu kremu ir tvarsčiu', 'Vata, kad sugertų skysčius', 'Pleistru, kad nepatektų oro'], kodel: 'Neprilimpa, saugo nuo purvo, o per ją gydytojas mato žaizdą.' },
    { k: 'Kodėl netinka ledas?', v: ['Papildomai pažeidžia odą', 'Per greitai ištirpsta ir nebešaldo', 'Nuo šalčio trūksta pūslės', 'Tinka, tik reikia daug'], kodel: 'Reikia vėsaus, ne ledinio.' }],
  s: ['NHS_NUDEGIMAI', 'PSO_NUDEGIMAI'],
},
{
  id: 'pagalba-6', v: 'Šypsena nusviro į šoną', min: 5, pies: 'insultas',
  kabliukas: 'Trys prašymai, kuriems užtenka 20 sekundžių.',
  zingsniai: [
    { tipas: 'scena', t: 'Per gimtadienį teta staiga ima kalbėti neaiškiai, lyg būtų išgėrusi. Bet ji gėrė sultis. Vienas burnos kampas nusviręs.', v: [
      { t: 'Prašau nusišypsoti, pakelti rankas, pasakyti sakinį', g: 2, p: 'Tiksliai. Veidas, rankos, kalba. Bent vienas dalykas ne taip – 112.' },
      { t: 'Paguldau numigti, gal pavargo', g: 0, p: 'Per insultą kas minutę žūsta smegenų ląstelės. Ji nepailsės, tik praras laiką.' },
      { t: 'Duodu aspirino', g: 0, p: 'Insultas gali būti ir kraujavimas galvoje. Tada kraują skystinantis vaistas tik pakenks. Aspirinas – ne čia.' }] },
    { tipas: 'aiskink', a: 'Veidas. Ranka. Kalba. Laikas.', t: '**Veidas** – nusišypsok: ar vienodai?\n**Ranka** – pakelk abi: ar viena nekrinta?\n**Kalba** – pasakyk sakinį: ar aišku?\n**Laikas** – jei kas ne taip, skambini. Ir įsidėmi, kada prasidėjo: ligoninėje to paklaus pirmiausia.' },
    { tipas: 'mitas', t: 'Po dešimties minučių viskas praėjo, bet 112 vis tiek reikia', tiesa: true, p: 'Tai gali būti trumpas insultas – perspėjimas prieš didelį. Skambini, net jei žmogus jau juokiasi iš savęs.' },
    { tipas: 'scena', pies: 'krutine', t: 'Kita istorija. Darbe kolegai spaudžia krūtinę, lyg kas būtų atsisėdęs. Skausmas eina į žandikaulį ir kairę ranką. „Nieko rimto, čia nuo kebabo.“', v: [
      { t: 'Skambinu 112, pasodinu patogiai ir lieku šalia', g: 2, p: 'Taip. Gali būti infarktas. Dispečeris paklaus apie alergiją ir gali liepti sukramtyti aspirino – daryk, ką sako.' },
      { t: 'Vežu savo mašina, bus greičiau: iki ligoninės dešimt minučių', g: 1, p: 'Jei širdis sustos sankryžoje, vienu metu nei vairuosi, nei gaivinsi. Greitojoje viskas yra vietoje.' },
      { t: 'Patariu pasivaikščioti', g: 0, p: 'Širdžiai trūksta deguonies, o tu jai pasiūlei papildomo darbo. Tegul sėdi.' }] },
    { tipas: 'mitas', pies: 'krutine', t: 'Įtariant infarktą gairės siūlo nealergiškam žmogui sukramtyti aspirino', tiesa: true, p: 'Būtent sukramtyti, kad greičiau veiktų. Dozė skirtingose šalyse skiriasi, tad dėl jos klausk 112. Tik neduok, jei įtari insultą.' },
  ],
  siandien: 'Pasakyk mamai ar tėčiui tris žodžius: veidas, rankos, kalba. Ir numerį 112.',
  issinesk: ['**Veidas, ranka, kalba.** Bent vienas ne taip – 112.', '**Praėjo savaime?** Vis tiek 112.', '**Spaudžia krūtinę** – sėdėti, skambinti, nevairuoti.'],
  klausimai: [
    { k: 'Kokiais trim prašymais patikrini, ar ne insultas?', v: ['Nusišypsok, pakelk abi rankas, pasakyk sakinį', 'Pakvėpuok giliai ir paeik tiesia linija', 'Parodyk liežuvį, suspausk ranką, užsimerk', 'Pasakyk datą, savo amžių ir namų adresą'], kodel: 'Veidas, ranka, kalba. O laikas reiškia: skambink dabar.' },
    { k: 'Insulto požymiai praėjo per dešimt minučių. Ką darai?', v: ['Vis tiek skambinu 112', 'Džiaugiuosi ir stebiu iki ryto', 'Užsirašau pas šeimos gydytoją', 'Duodu aspirino'], kodel: 'Trumpas epizodas dažnai būna perspėjimas prieš tikrą insultą.' },
    { k: 'Kodėl įtariant insultą neduodi aspirino?', v: ['Insultas gali būti kraujavimas smegenyse', 'Aspirinas migdo, o miegoti negalima', 'Aspirinas suveikia tik kitą dieną', 'Aspirinas pakelia kraujospūdį'], kodel: 'Iš šono nepamatysi, ar kraujagyslė užsikimšo, ar plyšo. Tai parodo tik tyrimas ligoninėje.' }],
  s: ['NHS_INSULTAS', 'RCUK_FA', 'ERC'],
},
{
  id: 'pagalba-7', v: 'Kvėpuoja, bet nepabunda', min: 5, pies: 'sonas',
  kabliukas: 'Kodėl žmogaus be sąmonės nepaliekam ant nugaros.',
  zingsniai: [
    { tipas: 'scena', pies: 'vakarelis', t: 'Vakarėlis baigiasi. Vienas svečias guli ant sofos, purtomas nereaguoja, bet kvėpuoja ramiai. „Tegul miega“, – sako visi.', v: [
      { t: 'Verčiu ant šono, skambinu 112 ir lieku šalia', g: 2, p: 'Žmogus, kurio neįmanoma pažadinti, nemiega. Ant šono jis neužsprings vėmalais.' },
      { t: 'Uždengiu antklode, palieku stiklinę vandens ir einu namo', g: 0, p: 'Ant nugaros liežuvis atkrenta ir užkemša gerklę. O jei dar pykins… Būtent taip ir miršta „tiesiog miegantys“.' },
      { t: 'Pilu ant veido šaltą vandenį', g: 0, p: 'Kine veikia. Čia tik gausi šlapią žmogų be sąmonės.' }] },
    { tipas: 'aiskink', pies: 'sonas', a: 'Šoninė padėtis: ką ji daro', t: 'Galva atlošta, burna žemyn. Kas turi ištekėti – išteka laukan, o ne suteka į plaučius.\nTai tinka tik tam, kas **kvėpuoja normaliai**. Gargia ar žiopčioja – guldai ant nugaros ir gaivini.' },
    { tipas: 'eile', k: 'Kaip paversti? Sudėk eilę', v: ['Arčiau esančią ranką padėk stačiu kampu', 'Kitos rankos plaštaką priglausk jam prie skruosto', 'Sulenk tolimesnį kelį', 'Trauk už kelio į save', 'Atlošk galvą ir tikrink kvėpavimą'], p: 'Kelis veikia kaip svertas: dviem pirštais apversi ir šimto kilogramų dėdę. Rimtai, išbandyk ant draugo.' },
    { tipas: 'daryk', a: 'Išbandyk ant gyvo žmogaus', t: 'Paprašyk ko nors namie pabūti „be sąmonės“. Pažymėk, kai pavyko.', kas: 'sarasas', v: ['Pavertei be skubos', 'Galva atlošta, burna žemyn', 'Viršutinė koja sulenkta ir laiko', 'Susikeitėt vietomis'] },
    { tipas: 'mitas', pies: 'sonas', t: 'Nukritusį nuo stogo žmogų irgi reikia iškart versti ant šono', tiesa: false, p: 'Po kritimo ar avarijos gali būti pažeistas stuburas. Nejudink be reikalo, prilaikyk galvą ir lauk pagalbos. Bet kvėpavimas svarbesnis už kaklą. Nekvėpuoja – gaivink. Vemia ar springsta – versk ant šono, galva tiesiai su kūnu.' },
  ],
  siandien: 'Paguldyk ką nors ant kilimo ir paversk ant šono už sulenkto kelio. Dvi minutės ir daug juoko.',
  issinesk: ['**Nepabunda, bet kvėpuoja** – ant šono ir 112.', '**Tikrink kvėpavimą** visą laiką. Dingo – ant nugaros ir gaivink.', '**Po traumos** be reikalo nejudink.'],
  klausimai: [
    { k: 'Kam skirta stabili šoninė padėtis?', v: ['Nereaguojančiam, bet normaliai kvėpuojančiam', 'Nereaguojančiam ir nekvėpuojančiam', 'Nukritusiam iš aukščio', 'Užspringusiam, kad iškristų kąsnis'], kodel: 'Nekvėpuojantį reikia gaivinti, o po traumos – kuo mažiau judinti.' },
    { k: 'Kodėl ant šono, o ne ant nugaros?', v: ['Lieka atviri kvėpavimo takai', 'Širdis tada mažiau apkrauta', 'Taip žmogus greičiau pabunda', 'Geriau teka kraujas į galvą'], kodel: 'Gravitacija dirba už tave.' },
    { k: 'Už ko trauki, kad lengvai paverstum sunkų žmogų?', v: ['Už sulenkto tolimesnio kelio', 'Už artimesnės rankos ir galvos', 'Už diržo arba kelnių', 'Už abiejų pečių iš karto'], kodel: 'Sulenkta koja – ilgas svertas.' }],
  s: ['SJA_SONAS', 'ERC', 'RCUK_FA'],
},
{
  id: 'pagalba-8', v: 'Bitė, traukuliai ir mažas cukrus', min: 6, pies: 'bite',
  kabliukas: 'Trys keisti priepuoliai, trys skirtingi atsakymai.',
  zingsniai: [
    { tipas: 'scena', t: 'Piknikas. Draugei įgėlė bitė. Po kelių minučių ji švokščia, tinsta lūpos, visa išberta. Rankinėje – adrenalino švirkštukas.', v: [
      { t: 'Švirkštukas į išorinę šlaunies pusę ir 112', g: 2, p: 'Taip, ir greitai. Tinka per kelnes. Tada tegul guli, o jei sunku kvėpuoti – sėdi ištiesusi kojas.' },
      { t: 'Duodu tabletę nuo alergijos ir laukiu, kol ji suveiks', g: 0, p: 'Tabletė veiks po pusvalandžio. Gerklė gali užtinti per penkias minutes.' },
      { t: 'Vedu pasivaikščioti, kad atsigautų', g: 0, p: 'Stotis ir vaikščioti dabar pavojinga, net jei pagerėjo: gali staiga nukristi spaudimas.' }] },
    { tipas: 'mitas', t: 'Jei po 5 minučių negeriau, galima durti antrą švirkštuką', tiesa: true, p: 'Galima ir reikia, geriausia į kitą koją. Todėl alergiški žmonės nešiojasi du.' },
    { tipas: 'scena', pies: 'traukuliai', t: 'Autobuse jaunuolis nukrito, visas kūnas trūkčioja. Kažkas šaukia: „Įkiškit šaukštą į burną!“', v: [
      { t: 'Nieko nekišu. Patraukiu daiktus ir žiūriu laiką', g: 2, p: 'Tiksliai. Liežuvio jis neprarys, o dantis į šaukštą susilaužys. Trunka ilgiau nei 5 minutes ar pirmas kartas – 112.' },
      { t: 'Kišu šaukštą', g: 0, p: 'Mitas, dėl kurio lūžta dantys ir pirštai. Į burną – nieko.' },
      { t: 'Prispaudžiu rankas ir kojas, kad nesidaužytų į sėdynes', g: 0, p: 'Raumenys stipresni už tave. Susižalosit abu. Saugok tik galvą.' }] },
    { tipas: 'aiskink', pies: 'cukrus', a: 'Diabetas ir keistas elgesys', t: 'Diabetu sergantis kolega prakaituoja, dreba, kalba nesąmones. Tikriausiai per mažai cukraus.\nJei **budrus ir ryja**: gliukozės tabletės, saldainiai ar pusė stiklinės sulčių. Po 15 minučių negeriau – dar kartą. **Be sąmonės – nieko į burną**, ant šono ir 112.' },
    { tipas: 'mitas', pies: 'cukrus', t: 'Tinka ir „Cola Zero“', tiesa: false, p: 'Ten nulis cukraus, o reikia būtent cukraus. Vienas iš retų kartų, kai cukrus etiketėje – gera žinia.' },
  ],
  siandien: 'Paklausk trijų artimų žmonių: „Ar turi kam nors alergiją?“ Atsakymus užsirašyk telefone.',
  issinesk: ['**Švokščia ir tinsta** – adrenalinas į šlaunį, 112, neleisk stotis.', '**Traukuliai** – saugok galvą, nieko į burną. Ilgiau nei 5 minutes ar pirmą kartą – 112.', '**Mažas cukrus** – saldžiai, bet tik jei ryja.'],
  klausimai: [
    { k: 'Kur duriamas adrenalino švirkštukas?', v: ['Į išorinę šlaunies pusę', 'Į petį, kaip skiepą', 'Į pilvą, šalia bambos', 'Kuo arčiau įgėlimo vietos'], kodel: 'Ten didelis raumuo, vaistas greitai pasklinda. Tinka ir per drabužius.' },
    { k: 'Žmogų tampo traukuliai. Ką kišti į burną?', v: ['Nieko', 'Šaukštą', 'Diržą', 'Savo pirštus, kad neprarytų liežuvio'], kodel: 'Liežuvio praryti neįmanoma, o susilaužyti dantis – dar ir kaip.' },
    { k: 'Diabetu sergantis žmogus be sąmonės. Ar duoti sulčių?', v: ['Ne. Ant šono ir 112', 'Taip, bet po truputį, šaukšteliu', 'Taip, kuo daugiau ir kuo greičiau', 'Tik jei sultys be cukraus'], kodel: 'Be sąmonės žmogus neryja, ir sultys nubėgs į plaučius.' },
    { k: 'Kiek turi trukti traukuliai, kad kviestum 112, net jei jų buvo ir anksčiau?', v: ['Ilgiau nei 5 minutes', 'Ilgiau nei 30 sekundžių', 'Ilgiau nei 20 minučių', 'Niekada, praeina savaime'], kodel: 'Todėl vos pakišai ką nors minkšto po galva, žiūrėk į laikrodį. Pirmą kartą gyvenime – skambini iškart.' }],
  s: ['RCUK_FA', 'NHS_ANAFILAKSIJA', 'NHS_TRAUKULIAI'],
},
];

export const situacijos = [
{
  id: 'pagalba-s1', v: 'Stotelė, 7:40', pamoka: 'pagalba-1', pies: 'stotele', kabliukas: 'Moteris susmunka. Autobusas atvažiuoja po minutės.',
  mazgai: {
    pradzia: { t: 'Moteris, stovėjusi šalia, susmunka. Penki žmonės. Trys žiūri į telefonus. Tavo autobusas – po minutės.', v: [
      { t: 'Prieinu ir pakalbinu', i: 'nereaguoja' }, { t: 'Lipu į autobusą, kiti juk liko', i: 'isvaziavo' }, { t: 'Pamojuoju kitiems, kad kas nors paskambintų', i: 'kaskas' }] },
    nereaguoja: { pies: 'krito', t: 'Papurtai už pečių, klausi garsiai. Nieko. Žmonės susirenka ratu, kažkas pradeda filmuoti.', v: [
      { t: '„Jūs, su raudona kepure, atneškit defibriliatorių iš stoties!“ O aš skambinu 112', i: 'kvepavimas' },
      { t: '„Gal kas nors gali iškviesti greitąją?“', i: 'kaskas' }] },
    kaskas: { t: 'Visi linkteli. Niekas neskambina. Kiekvienas mano, kad paskambino kitas. Praeina minutė.', v: [
      { t: 'Skambinu iškart', i: 'kvepavimas' }, { t: 'Laukiu greitosios, tikriausiai jau važiuoja', i: 'velu' }] },
    kvepavimas: { pies: 'gargia', t: 'Dispečeris garsiakalbiu: „Ar ji kvėpuoja?“ Moteris vieną kartą gargteli. Po dešimties sekundžių dar kartą.', k: 'Ką atsakai?', v: [
      { t: '„Normaliai nekvėpuoja. Pradedu spausti“', i: 'gera' }, { t: '„Taip, kvėpuoja“, ir verčiu ant šono', i: 'sonas' }] },
    sonas: { t: 'Guli ant šono. Dar vienas gargtelėjimas. Tada tyla. Lūpos mėlynuoja.', v: [
      { t: 'Verčiu ant nugaros ir spaudžiu', i: 'vidutine' }, { t: 'Laukiu, juk padėtis teisinga', i: 'velu' }] },
    gera: { pabaiga: 'gera', pies: 'gaivinimas', t: 'Spaudi. Kažkas atbėga su defibriliatoriumi iš stoties, moteris su paltu klijuoja lipdukus. Greitoji atvažiuoja ir perima gyvą žmogų.', kodel: 'Nepatikėjai gargimu ir iškart spaudei. O pagalbos visada prašyk konkretaus žmogaus: „jūs, su raudona kepure“, ne „gal kas nors“.' },
    vidutine: { pabaiga: 'vidutine', t: 'Greitoji perima. Širdis vėl plaka, bet porą minučių smegenys buvo be deguonies.', kodel: 'Gargimas nėra kvėpavimas. Abejoji – spausk iškart, tos dvi minutės labai brangios.' },
    velu: { pabaiga: 'bloga', t: 'Medikai dirba ilgai. Po to vienas tyliai paklausia, ar kas nors spaudė krūtinę. Niekas neatsako.', kodel: 'Laukimas. Kol greitoji važiuoja, vienintelė širdis – tavo rankos.' },
    isvaziavo: { pabaiga: 'bloga', t: 'Pro langą matai, kaip žmonės stovi ratu. Niekas nesilenkia. Galvoji apie tai visą dieną.', kodel: 'Kai žmonių daug, kiekvienas laukia kito. Vienas pajudėjęs išjudina visus. Autobusas bus ir kitas.' },
  },
},
{
  id: 'pagalba-s2', v: 'Kebabinė, pusė pirmos nakties', pamoka: 'pagalba-3', pies: 'uzspringo', kabliukas: 'Draugas juokėsi pilna burna. Dabar nebesijuokia.',
  mazgai: {
    pradzia: { t: 'Lukas pasakojo anekdotą pilna burna. Dabar tyli, rodo į kaklą ir raudonuoja.', v: [
      { t: '„Užspringai? Kosėk!“', i: 'nekosti' }, { t: 'Paduodu gėrimo', i: 'gerimas' }, { t: '„Baik vaidinti“, – sakau ir laukiu', i: 'laukiau' }] },
    gerimas: { t: 'Gėrimas grįžta pro nosį. Lukas nebegali net kostelėti. Praradai pusę minutės.', v: [
      { t: 'Palenkiu ir trenkiu tarp menčių', i: 'smugiai' }, { t: 'Kišu pirštus gilyn', i: 'pirstai' }] },
    nekosti: { t: 'Bando. Garso nėra. Lūpos keičia spalvą.', v: [
      { t: 'Palenkiu į priekį, 5 smūgiai tarp menčių', i: 'smugiai' }, { t: 'Paguldau ant grindų', i: 'pirstai' }] },
    smugiai: { t: 'Penki smūgiai. Mėsa vis dar ten.', v: [
      { t: 'Apimu iš nugaros, kumštis virš bambos, 5 paspaudimai į save ir aukštyn', i: 'iskrito' }, { t: 'Dar penkiolika smūgių', i: 'ilgai' }] },
    ilgai: { t: 'Lukas pradeda svirti. Virėjas rėkia: „Spausk pilvą!“', v: [{ t: 'Darau pilvo paspaudimus', i: 'vidutine' }, { t: 'Skambinu mamai', i: 'bloga2' }] },
    pirstai: { t: 'Lukas suglemba. Nebereaguoja.', v: [{ t: '112 garsiakalbiu ir spaudžiu krūtinę', i: 'vidutine' }, { t: 'Toliau bandau ištraukti pirštais', i: 'bloga' }] },
    iskrito: { t: 'Ketvirtas paspaudimas – ir gabalas mėsos nuskrenda ant gretimo stalo. Lukas įkvepia. „Važiuojam toliau“, – sako jis.', v: [
      { t: '„Važiuojam, bet pas gydytoją“', i: 'gera' }, { t: '„Važiuojam!“', i: 'namo' }] },
    laukiau: { t: 'Praeina pusė minutės. Niekas nebesijuokia. Lūpos keičia spalvą.', v: [{ t: 'Palenkiu į priekį, 5 smūgiai tarp menčių', i: 'smugiai' }, { t: 'Paguldau ant grindų', i: 'pirstai' }] },
    gera: { pabaiga: 'gera', t: 'Priimamajame patikrina pilvą – viskas gerai. Anekdoto pabaigos taip ir neišgirdai.', kodel: '5 ir 5, kol kąsnis išlėkė. O gydytojas po pilvo paspaudimų – ne perdėtas atsargumas, nes vidus kartais nukenčia.' },
    namo: { pabaiga: 'vidutine', t: 'Greičiausiai viskas bus gerai. Bet kitą dieną Luką suima stiprus pilvo skausmas, ir vis tiek tenka važiuoti.', kodel: 'Po pilvo paspaudimų visada verta pasirodyti gydytojui, net jei jautiesi puikiai.' },
    vidutine: { pabaiga: 'vidutine', t: 'Lukas kvėpuoja. Greitoji pasiima jį patikrinti. Buvo per plauką.', kodel: 'Sugaištos sekundės. Eilė paprasta: kosėk → 5 smūgiai → 5 paspaudimai → 112.' },
    bloga: { pabaiga: 'bloga', t: 'Kol tu gaišai, virėjas pradėjo gaivinti. Tik jo dėka Lukas pasiekė ligoninę gyvas.', kodel: 'Aklai kišami pirštai kąsnio neištrauks. Neteko sąmonės – spausk krūtinę, tai gali išstumti ir kąsnį.' },
    bloga2: { pabaiga: 'bloga', t: 'Kol ragelyje pypsi, virėjas stumteli tave į šoną ir pats apima Luką iš nugaros. Kąsnis išlekia. Mama atsiliepia: „Kas nutiko?“', kodel: 'Dūstantis žmogus turi minutes, ne valandas. Mamai papasakosi vakare.' },
  },
},
{
  id: 'pagalba-s3', v: 'Avokadas ir didelis peilis', pamoka: 'pagalba-4', pies: 'peilis', kabliukas: 'Klasikinė brunčo trauma. Kraujo daugiau, nei norėtum.',
  mazgai: {
    pradzia: { t: 'Merginai praslydo peilis per kauliuką. Delne gili žaizda, kraujas varva ant grindų. Ji žiūri ir balsta.', v: [
      { t: 'Pasodinu, švarus rankšluostis ant žaizdos, spaudžiu', i: 'spaudi' }, { t: 'Vedu prie kriauklės plauti', i: 'plauni' }, { t: 'Bėgu ieškoti vaistinėlės su tikru tvarsčiu', i: 'vaistinele' }] },
    plauni: { t: 'Kriauklė raudona, kraujas nesustoja. Ji sako: „Man silpna“, ir pradeda smukti.', v: [{ t: 'Guldau ant grindų ir spaudžiu rankšluosčiu', i: 'spaudi' }, { t: 'Bėgu į vaistinę tvarsčių', i: 'bloga' }] },
    spaudi: { pies: 'spaudimas', t: 'Praėjo dvi minutės. Rankšluostis raudonas. Labai knieti pažiūrėti, kaip ten.', v: [
      { t: 'Nežiūriu. Dedu antrą sluoksnį ir spaudžiu toliau', i: 'laikosi' }, { t: 'Pakeliu dirstelėti', i: 'dirst' }] },
    dirst: { t: 'Krešulys nusiplėšia kartu su rankšluosčiu. Viskas iš naujo.', v: [{ t: 'Spaudžiu dar dešimt minučių, šįkart nežiūriu', i: 'vidutine' }, { t: 'Užklijuoju pleistru', i: 'bloga2' }] },
    laikosi: { t: 'Po dešimties minučių kraujas sustojo. Bet ji negali sulenkti piršto.', v: [{ t: 'Sutvarstau ir vežu į traumatologiją', i: 'gera' }, { t: 'Rytoj praeis', i: 'pirstas' }] },
    vaistinele: { t: 'Radai tris pleistrus ir seną termometrą. Ant grindų jau bala. Ji sako: „Man silpna.“', v: [{ t: 'Guldau ant grindų ir spaudžiu rankšluosčiu', i: 'spaudi' }, { t: 'Bėgu į vaistinę tvarsčių', i: 'bloga' }] },
    gera: { pabaiga: 'gera', t: 'Buvo nutraukta sausgyslė. Susiuvo tą pačią dieną, pirštas judės.', kodel: 'Spaudei ir nežiūrėjai. O kai nejuda pirštas ar nutirpo ranka – tai jau ne pleistro reikalas.' },
    pirstas: { pabaiga: 'vidutine', t: 'Po savaitės pirštas vis dar nejuda. Chirurgas atsidūsta: „Reikėjo iškart.“', kodel: 'Kraują sustabdei puikiai. Bet nejudantis pirštas reiškia nutrauktą sausgyslę, ir čia svarbios dienos.' },
    vidutine: { pabaiga: 'vidutine', t: 'Sustojo. Ligoninėje susiuva. Rankšluostį teko išmesti.', kodel: 'Dirstelėjimas kainavo dešimt minučių ir nemažai kraujo. Uždėjai – laikyk.' },
    bloga: { pabaiga: 'bloga', t: 'Ji nualpsta. Greitoji spėja, bet kraujo netekta daug.', kodel: 'Nepalik kraujuojančio žmogaus vieno. Tavo rankos – geriausias tvarstis, kito ieškoti nereikia.' },
    bloga2: { pabaiga: 'bloga', t: 'Pleistras atsiklijuoja per minutę. Ji nualpsta. Greitoji spėja, bet kraujo netekta daug.', kodel: 'Pleistras skirtas įbrėžimui. Giliai žaizdai reikia rankų, svorio ir dešimties minučių.' },
  },
},
{
  id: 'pagalba-s4', v: 'Močiutė telefonu kalba keistai', pamoka: 'pagalba-6', pies: 'mociute', kabliukas: 'Skambini pasveikinti, o ji sako „žalias ketvirtadienis kėdė“.',
  mazgai: {
    pradzia: { t: 'Skambini močiutei. Ji velia žodžius, sakiniai be prasmės. Prieš valandą rašė normaliai. Ji viena, tu kitame mieste.', v: [
      { t: 'Prašau nusišypsoti prieš veidrodį ir pakelti abi rankas', i: 'ranka' }, { t: 'Sakau, kad pailsėtų, paskambinsiu vakare', i: 'vakaras' }, { t: 'Skambinu jos kaimynei, kad užeitų pažiūrėti', i: 'kaimyne' }] },
    ranka: { pies: 'insultas', t: 'Sako, kad viena ranka „neklauso“. Telefonas iškrenta.', v: [
      { t: 'Skambinu 112 ir duodu jos adresą', i: 'adresas' }, { t: 'Skambinu kaimynei, kad nuneštų vaistų', i: 'kaimyne' }] },
    kaimyne: { t: 'Kaimynė sako: „Guli ant sofos, daviau aspirino ir arbatos.“', v: [{ t: 'Prašau nieko daugiau neduoti ir skambinu 112', i: 'vidutine' }, { t: 'Ačiū, tegul pailsi', i: 'vakaras' }] },
    adresas: { t: 'Dispečeris klausia: „Kada paskutinį kartą kalbėjo normaliai?“', v: [
      { t: '„13:10 parašė žinutę be klaidų“', i: 'gera' }, { t: '„Nežinau, kažkada šiandien“', i: 'vidutine2' }] },
    gera: { pabaiga: 'gera', t: 'Greitoji nuveža ją tiesiai ten, kur gydo insultą. Laikas aiškus, tad gydymą pradeda iškart. Po savaitės ji vėl bara tave, kad per mažai valgai.', kodel: 'Tikslus laikas. Nuo jo priklauso, kokį gydymą dar galima taikyti.' },
    vidutine: { pabaiga: 'vidutine', t: 'Ligoninėje pirmiausia klausia, ar ji ką nors gėrė ir kokių vaistų gavo. Tyrimai užtrunka ilgiau. Kairė ranka atsigaus lėtai.', kodel: 'Pirma 112, tada kaimynė. Ir jokio aspirino ar arbatos, kol nežinia, ar galvoje ne kraujuoja.' },
    vakaras: { pabaiga: 'bloga', t: 'Vakare ji nebekelia ragelio.', kodel: 'Staiga susivėlusi kalba – ne nuovargis. Net per telefoną gali patikrinti veidą, ranką ir kalbą, o 112 iškviesti į kitą miestą.' },
    vidutine2: { pabaiga: 'vidutine', t: 'Ligoninėje gydytoja vis klausia: „Kada?“ Niekas nežino. Vieno iš vaistų nebegali duoti. Ranka atsigaus, bet lėtai.', kodel: 'Laikas. Žinutė telefone jį rodė, tik nepažiūrėjai: 13:10.' },
  },
},
];
