export const pamokos = [
{
  id: 'mastymas-1', v: 'Kodėl visiems reikia „dabar“', min: 5, pies: 'skuba',
  kabliukas: 'Skuba – pats pigiausias būdas išjungti galvą.',
  zingsniai: [
    { tipas: 'scena', t: 'Buto apžiūra. Agentas: „Po jūsų ateina dar trys. Jei norit – užstatą dabar, grynais. Po valandos jo nebebus.“', v: [
      { t: '„Man reikia vakaro pagalvoti. Jei nebus – nebus“', g: 2, p: 'Geras butas ištvers vieną tavo vakarą. O jei ne – bus kitas, su mažiau streso.' },
      { t: 'Duodu grynus, kol neišnuomojo', g: 0, p: 'Grynais, be sutarties, per penkias minutes. Kartais tokio buto išvis nebūna – būna tik agentas.' },
      { t: 'Prašau sutarties ir užstatą pervedu tuoj pat, vietoje', g: 1, p: 'Daug geriau: lieka pėdsakas. Bet nuosavybę registre patikrinti irgi trunka tik kelias minutes.' }] },
    { tipas: 'aiskink', a: 'Ką daro skuba', t: 'Kai laiko mažai, galva nebeklausia „ar man to reikia?“. Ji klausia „ar spėsiu?“.\nTodėl skuba – ne aplinkybė, o **įrankis**. Ją naudoja sukčiai, pardavėjai, viršininkai ir kartais mama.' },
    { tipas: 'aiskink', pies: 'svertai', a: 'Keturi mygtukai tavyje', t: '**Autoritetas:** „Čia policija.“\n**Trūkumas:** „Liko du.“\n**Visi taip daro:** „Tavo kolegos jau pasirašė.“\n**Skola:** „Aš tau padėjau, tai dabar tu…“\nPamatai mygtuką – jis nustoja veikti. Beveik.' },
    { tipas: 'mitas', pies: 'skuba', t: 'Protingą žmogų apgauti irgi galima', tiesa: true, p: 'Mygtukai spaudžia ne protą, o nuovargį, baimę ir norą patikti. Protingi žmonės dar ir puikiai sugalvoja, kodėl pasielgė teisingai.' },
    { tipas: 'daryk', pies: 'skuba', a: 'Sakinys, kurį verta mokėti mintinai', t: '„**Šiandien nesprendžiu. Atsakysiu rytoj.**“\nPasakyk garsiai. Dabar. Taip, balsu. Kai reikės, jis turi išlįsti pats.', kas: 'sarasas', v: ['Pasakiau garsiai vieną kartą', 'Pasakiau be „atsiprašau“ priekyje', 'Žinau, kam pasakysiu šią savaitę'] },
  ],
  siandien: 'Bent į vieną skubų prašymą atsakyk: „Šiandien nesprendžiu.“ Ir nesiaiškink.',
  issinesk: ['**Skuba – įrankis**, ne aplinkybė.', '**„Šiandien nesprendžiu.“** Taškas, be pasiteisinimų.', '**Autoritetas, trūkumas, visi, skola** – keturi mygtukai.'],
  klausimai: [
    { k: 'Kodėl manipuliuotojai skubina?', v: ['Kad nespėtum pagalvoti ir pasitarti', 'Kad nepabrangtų, kol svarstai', 'Kad spėtų aptarnauti ir kitus pirkėjus', 'Nes tikrai liko paskutinis'], kodel: 'Kai yra laiko, atsiranda klausimų. O klausimai jiems kenkia.' },
    { k: 'Koks geriausias atsakymas į „tik dabar arba niekada“?', v: ['„Šiandien nesprendžiu, atsakysiu rytoj“', '„Gerai, bet tik jei duosit nuolaidą dabar“', '„O kiek dar žmonių laukia?“', '„Duokit penkias minutes, apsispręsiu čia“'], kodel: 'Trumpai ir be paaiškinimų: už kiekvieno paaiškinimo galima užsikabinti.' },
    { k: '„Tavo kolegos jau pasirašė.“ Kuris tai mygtukas?', v: ['„Visi taip daro“', '„Liko paskutinis“', '„Čia policija“', '„Aš juk tau padėjau“'], kodel: 'Gal pasirašė, gal ne. Bet tai nieko nesako apie tai, ar reikia tau.' }],
  s: ['FTC', 'NCSC', 'CIALDINI'],
},
{
  id: 'mastymas-2', v: 'Galva – tavo advokatė, ne teisėja', min: 5, pies: 'lupaG',
  kabliukas: 'Ji randa įrodymų bet kam. Net tam, kad niekada neklysti.',
  zingsniai: [
    { tipas: 'scena', t: 'Žaidimas. Sakau skaičius: 2, 4, 6. Jie atitinka mano taisyklę. Gali siūlyti savo trejetus, ir pasakysiu, ar tinka. Ką siūlai?', k: 'Kurį trejetą?', v: [
      { t: '5, 3, 1', g: 2, p: 'Puikus ėjimas: bandai **sugriauti** savo spėjimą. „Netinka.“ Štai dabar jau kažką sužinojai. Taisyklė buvo paprasčiausia: „skaičiai didėja“.' },
      { t: '8, 10, 12', g: 1, p: '„Tinka.“ Ir 20, 22, 24 tinka. Gali taip tikrinti visą dieną, šventai tikėti „lyginiais“ ir klysti. Taisyklė buvo „skaičiai didėja“.' },
      { t: '1, 2, 3', g: 2, p: '„Tinka.“ Oho, vadinasi, lyginiai čia ne prie ko! Geras klausimas: jis galėjo parodyti, kad klysti. Taisyklė – „skaičiai didėja“.' }] },
    { tipas: 'aiskink', a: 'Patvirtinimo šališkumas', t: 'Ieškom to, kas patvirtina, ką jau manom. Nepiktybiškai ir net nepastebėdami.\nManai, kad bendradarbis tinginys? Matysi kiekvieną jo kavą. O tą vakarą, kai jis dirbo iki devynių, – ne.' },
    { tipas: 'mitas', pies: 'lupaG', t: 'Jei perskaitysiu dešimt straipsnių, būsiu objektyvus', tiesa: false, p: 'Priklauso nuo to, kaip juos radai. Paieškos „kodėl kava kenkia“ ir „kodėl kava sveika“ veda į du skirtingus pasaulius. Klausimas jau parinko atsakymą.' },
    { tipas: 'aiskink', pies: 'svarstykles', a: 'Vienas klausimas viską keičia', t: '„**Kas turėtų nutikti, kad pakeisčiau nuomonę?**“\nJei atsakymas „niekas“ – tai ne nuomonė, o komandos marškinėliai. Dėvėti galima, bet nevadink to mąstymu.' },
    { tipas: 'daryk', pies: 'lupaG', a: 'Pabandyk su tikra savo nuomone', t: 'Išsirink vieną, dėl kurios neseniai ginčijaisi.', kas: 'sarasas', v: ['Pasakiau sau: „neabejoju, kad…“', 'Sugalvojau vieną dalyką, kuris mane perkalbėtų', 'Suradau bent vieną protingą žmogų, kuris mano kitaip'] },
  ],
  siandien: 'Užrašyk vieną savo nuomonę ir po ja – kas turėtų nutikti, kad ją pakeistum.',
  issinesk: ['**Ieškok, kas tave paneigtų**, ne kas pagirtų.', '**„Kas pakeistų mano nuomonę?“** Niekas – vadinasi, marškinėliai.', '**Klausimas paieškoje jau parenka atsakymą.**'],
  klausimai: [
    { k: 'Kas yra patvirtinimo šališkumas?', v: ['Ieškome to, kas patvirtina, ką jau manome', 'Tikime viskuo, ką pasako ekspertas', 'Sutinkame su dauguma, kad neišsiskirtume', 'Naujausią žinią laikome svarbiausia'], kodel: 'Dažniausiai netyčia, todėl ir pavojinga.' },
    { k: 'Kaip geriausia patikrinti savo spėjimą?', v: ['Bandyti jį sugriauti', 'Rinkti pavyzdžius, kurie tinka', 'Paklausti bendraminčių', 'Kartoti jį garsiai'], kodel: 'Tinkamų pavyzdžių rasi visada, net klaidingam spėjimui.' },
    { k: 'Koks klausimas atskiria nuomonę nuo „komandos marškinėlių“?', v: ['„Kas pakeistų mano nuomonę?“', '„Kiek žmonių su manimi sutinka?“', '„Kas mano oponentas?“', '„Ar aš garsiau kalbu?“'], kodel: 'Jei niekas – vadinasi, faktų čia nebereikia.' }],
  s: ['NICKERSON'],
},
{
  id: 'mastymas-3', v: 'Ginčas, po kurio dar kalbatės', min: 6, pies: 'gincas',
  kabliukas: 'Tikslas ne laimėti. Tikslas – kad kitas nenustotų galvoti.',
  zingsniai: [
    { tipas: 'scena', t: 'Tėtis: „Jaunimas dabar tinginiai, niekas dirbti nenori.“ Tu ką tik grįžai iš antros pamainos.', v: [
      { t: '„Ką tu matai, kad taip atrodo?“', g: 2, p: 'Taip. Gal jo darbe trečias naujokas išėjo per mėnesį. Dabar kalbat apie tikrą dalyką, o ne apie visą kartą.' },
      { t: '„O jūsų karta mums tik skolas paliko!“', g: 0, p: 'Gražus smūgis. Rezultatas: du įsižeidę žmonės ir šaltas cepelinas.' },
      { t: 'Tyliu ir vartau akis', g: 1, p: 'Ramu, bet jis dabar tikras, kad teisus. Akių vartymas niekada nieko neperkalbėjo.' }] },
    { tipas: 'eile', pies: 'gincas', k: 'Rapoporto taisyklės: kokia tvarka ginčytis?', v: ['Perpasakok jo mintį taip gerai, kad jis pasakytų „būtent!“', 'Pasakyk, kur sutinkat', 'Pasakyk, ką naujo iš jo sužinojai', 'Tik dabar – kur nesutinki'], p: 'Skamba kaip mandagumas, bet iš tiesų tai strategija: žmogus, kurį suprato, nustoja gintis ir ima klausytis.' },
    { tipas: 'aiskink', pies: 'siaudas', a: 'Mušk stipriausią, ne šiaudinį', t: 'Lengva nugalėti kvailiausią kito minties versiją. Tik tada nugalėjai **šiaudinę kaliausę**, ne žmogų.\nPagalvok: kaip jo mintį pasakytų protingiausias žmogus, kuris taip mano? **Su ta** versija ir kalbėk.' },
    { tipas: 'scena', pies: 'gincas', t: 'Balsai kyla. Jauti, kaip kaista ausys.', v: [
      { t: '„Aš jau pykstu. Duok dešimt minučių“', g: 2, p: 'Kai širdis daužosi, ginčijasi ne tu, o adrenalinas. Pertrauka – ne pralaimėjimas.' },
      { t: 'Prisimenu, ką jis padarė 2019-aisiais, ir pasakau', g: 0, p: 'Ir dabar ginčijatės dėl visko nuo pat Vytauto Didžiojo laikų.' },
      { t: '„Tu visada taip!“', g: 0, p: '„Visada“ paneigiama vienu pavyzdžiu. Ir jis jį turi.' }] },
    { tipas: 'mitas', pies: 'gincas', t: 'Kitas nepripažino, kad klydo, o ginčas vis tiek galėjo būti ne veltui', tiesa: true, p: 'Nuomonės keičiasi tyliai, namie, po savaitės. Niekas nesako „tu mane perkalbėjai“. Bet kartais išgirsi savo argumentą iš jo lūpų. Nusišypsok ir patylėk.' },
  ],
  siandien: 'Kai kas nors šiandien su tavim nesutiks, pirma perpasakok jo mintį. Tik tada sakyk savo.',
  issinesk: ['**Pirma perpasakok jo mintį**, kad pasakytų „būtent!“.', '**Kalbėk su stipriausia versija**, ne su kaliause.', '**Jokio „visada“ ir „niekada“:** juos sugriauna vienas pavyzdys. Kaista ausys? Pertrauka.'],
  klausimai: [
    { k: 'Ką padaryti prieš sakant, kad nesutinki?', v: ['Perpasakoti jo mintį taip, kad jis sutiktų', 'Išvardyti klaidas nuo didžiausios iki mažiausios', 'Paklausti, iš kur jis tai ištraukė', 'Surasti ką nors, kas tau pritars'], kodel: 'Suprastas žmogus nustoja gintis.' },
    { k: 'Kas yra „šiaudinė kaliausė“ ginče?', v: ['Iškreipta, silpna kito minties versija', 'Argumentas, kurio neįmanoma paneigti', 'Žmogus, kuris pritaria abiem', 'Tylus stebėtojas'], kodel: 'Nugalėti ją lengva, tik kitas žmogus to niekada nesakė.' },
    { k: 'Kodėl verta vengti žodžio „visada“?', v: ['Jį paneigia vienas pavyzdys', 'Jis skamba per daug mokytai', 'Jis reiškia, kad tau visai nerūpi', 'Geriau tinka „niekada“'], kodel: 'Ir pokalbis nukrypsta nuo problemos prie to pavyzdžio.' }],
  s: ['RAPOPORT'],
},
{
  id: 'mastymas-4', v: '17 procentų siaubo', min: 5, pies: 'proc',
  kabliukas: 'Kaip teisingas skaičius gali meluoti.',
  zingsniai: [
    { tipas: 'scena', t: 'Antraštė: „Dešrelės 17 % padidina vėžio riziką!“ Rankoje – kepta dešrelė.', k: 'Ką galvoji?', v: [
      { t: '17 % nuo ko?', g: 2, p: 'Geriausias klausimas pasaulyje. Be jo šis skaičius nieko nereiškia.' },
      { t: 'Kas šeštas, valgantis dešreles, susirgs', g: 0, p: 'Taip ir skamba, ir tam antraštė sukurta. Bet tai visai kas kita.' },
      { t: 'Nesąmonė, senelis valgė ir gyveno 90 metų', g: 0, p: 'Senelis – šaunuolis, bet vienas žmogus. Rizika matoma tik tūkstančiuose.' }] },
    { tipas: 'aiskink', pies: 'tukstantis', a: 'Išversk į žmones', t: 'Iš **1000** žmonių, valgančių mažai perdirbtos mėsos, storosios žarnos vėžiu per gyvenimą suserga apie **56**. Iš valgančių daugiausia – apie **66**.\nTai ir yra tie „17 %“: dešimt žmonių iš tūkstančio. Nei nulis, nei katastrofa.' },
    { tipas: 'mitas', pies: 'proc', t: '„Rizika padvigubėjo“ visada yra baisi žinia', tiesa: false, p: 'Nuo 1 iš milijono iki 2 iš milijono – irgi padvigubėjo. Nuo 30 iš 100 iki 60 iš 100 – taip pat. Tas pats žodis, visai kita žinia.' },
    { tipas: 'spek', pies: 'proc', k: 'Vaistas sumažina riziką perpus: nuo 2 iš 1000 iki 1 iš 1000. Kiek žmonių turi jį gerti, kad vienas išvengtų ligos?', min: 2, max: 2000, zing: 1, ats: 1000, vnt: '', paklaida: 150, atsT: '1000', p: '„Perpus“ – tiesa. „Vienam iš tūkstančio“ – irgi tiesa. Reklama visada pasirinks pirmą.' },
    { tipas: 'aiskink', pies: 'asis', a: 'Ir grafikai moka gąsdinti', t: 'Pažiūrėk, nuo kur prasideda ašis. Jei ne nuo nulio, 2 % skirtumas atrodo kaip Everestas.\nTrys klausimai bet kuriam skaičiui: **nuo ko? iš kiek? kas skaičiavo?**' },
  ],
  siandien: 'Rask vieną antraštę su procentais ir paklausk: „Nuo ko?“ Atsakymo greičiausiai nebus.',
  issinesk: ['**„Procentų nuo ko?“** Visada.', '**Išversk į žmones iš 1000.**', '**Pažiūrėk, ar grafikas prasideda nuo nulio.**'],
  klausimai: [
    { k: 'Rizika „padidėjo 50 %“. Ko trūksta, kad suprastum, ar tai daug?', v: ['Kokia rizika buvo iš pradžių', 'Kas tai paskelbė pirmas ir kada', 'Ką apie tai rašo kiti portalai', 'Nieko, 50 % visada daug'], kodel: 'Nuo 2 iki 3 iš milijono ir nuo 20 iki 30 iš šimto – tie patys 50 %.' },
    { k: 'Kaip lengviausia suprasti riziką?', v: ['Paversti ją žmonėmis iš 1000', 'Palyginti su praėjusių metų antraštėmis', 'Prisiminti pažįstamą, kuriam taip buvo', 'Suapvalinti iki dešimčių'], kodel: 'Dešimt žmonių galva įsivaizduoja, dešimt procentų – sunkiai.' },
    { k: 'Grafiko ašis prasideda ne nuo nulio. Kas nutinka?', v: ['Maži skirtumai atrodo milžiniški', 'Dideli skirtumai atrodo mažyčiai', 'Skaičiai tampa neteisingi', 'Grafikas tampa tikslesnis'], kodel: 'Tai dažniausias būdas pagražinti nuobodžius skaičius.' }],
  s: ['CRUK', 'COCHRANE'],
},
{
  id: 'mastymas-5', v: 'Ledai, dėl kurių daugėja nusikaltimų', min: 4, pies: 'ledai',
  kabliukas: 'Du dalykai kyla kartu. Ar vienas kaltas dėl kito?',
  zingsniai: [
    { tipas: 'scena', t: 'Duomenys tikri: kai mieste parduodama daugiau ledų, daugėja ir nusikaltimų.', k: 'Kodėl?', v: [
      { t: 'Abu kelia tas pats dalykas – karštis', g: 2, p: 'Karšta: daugiau ledų, daugiau žmonių gatvėse, daugiau konfliktų. Ledai niekuo dėti.' },
      { t: 'Cukrus daro žmones agresyvius', g: 0, p: 'Skamba moksliškai, todėl ir pavojinga. Galva mėgsta istoriją, kur A sukelia B.' },
      { t: 'Atsitiktinumas: skaičiai kartais tiesiog sutampa', g: 1, p: 'Kartais būna ir taip. Bet čia sutampa kiekvieną vasarą, tad kažkas trečias už to slepiasi.' }] },
    { tipas: 'aiskink', pies: 'trys3', a: 'Trys klausimai prieš tikint', t: '**Gal atvirkščiai?** O jei ne sportas daro žvalų, o žvalūs eina sportuoti?\n**Gal kažkas trečias?** Karštis, pinigai, amžius.\n**Gal sutapo?** Jei lygini tūkstantį dalykų, keli tikrai sutaps.' },
    { tipas: 'mitas', pies: 'trys3', t: 'Sėkmingi žmonės keliasi 5 ryto, tad kelkis anksti, ir tau seksis', tiesa: false, p: 'O kiek nesėkmingų irgi keliasi 5? Paklausk bet kurio kepėjo. Apie juos knygų nerašo, todėl jų nematai.' },
    { tipas: 'scena', pies: 'arbata', t: 'Peršalai. Gėrei močiutės arbatą ir po savaitės pasveikai. Vadinasi…', k: 'Vadinasi?', v: [
      { t: 'Nežinau. Per savaitę ir taip praeina', g: 2, p: 'Taip. „Po to“ nereiškia „dėl to“. Arbatą vis tiek gerk: ji šilta, o močiutei malonu.' },
      { t: 'Arbata išgydė: gėriau ir pasveikau, aišku kaip dieną', g: 0, p: 'Kad žinotum, reikėtų dviejų vienodų tavęs: su arbata ir be. Todėl mokslininkai ir lygina grupes.' },
      { t: 'Arbata gal ir neišgydė, bet tikrai pagreitino', g: 1, p: 'Gal. Bet kad žinotum, reikėtų antro tavęs be arbatos. Be palyginimo tai tik maloni istorija.' }] },
  ],
  siandien: 'Prisimink vieną „jis taip daro, todėl jam sekasi“ istoriją ir sugalvok jai kitą priežastį.',
  issinesk: ['**Kartu ≠ dėl to.**', '**Atvirkščiai? Trečias? Sutapo?**', '**„Po to“ nereiškia „dėl to“.**'],
  klausimai: [
    { k: 'Miestuose, kur daugiau gaisrininkų, daugiau gaisrų. Ką tai reiškia?', v: ['Dideliuose miestuose daugiau ir to, ir to', 'Gaisrininkai dirba vis prasčiau', 'Gaisrininkai ir sukelia gaisrus', 'Duomenys tikriausiai netikri'], kodel: 'Trečias veiksnys – miesto dydis.' },
    { k: 'Kokius tris klausimus užduodi, kai du dalykai kyla kartu?', v: ['Gal atvirkščiai? Gal trečias? Gal sutapo?', 'Kas sakė? Kur? Kada?', 'Kiek žmonių? Kokio amžiaus? Kokioje šalyje?', 'Ar patinka? Ar tikiu? Ar dalinuosi?'], kodel: 'Dažniausiai graži teorija užkliūva jau už pirmo ar antro.' },
    { k: 'Kodėl „sėkmingų žmonių įpročių“ sąrašai apgauna?', v: ['Nematai tų, kam tas pats nepavyko', 'Sėkmingi žmonės tikruosius įpročius slepia', 'Įpročiai veikia tik jaunus', 'Neapgauna, jei sąrašas ilgas'], kodel: 'Tai atrankos klaida: laimėtojus matai, kitų – ne.' }],
  s: ['OS_KORELIACIJA'],
},
{
  id: 'mastymas-6', v: '„Tau vaidenasi“ ir kiti kabliukai', min: 6, pies: 'migla',
  kabliukas: 'Kaip pastebėti, kad ginčijatės jau nebe dėl to, nuo ko pradėjot.',
  zingsniai: [
    { tipas: 'scena', t: 'Partneris vakar šaukė. Šiandien pasakai, kad skaudėjo. Atsakymas: „Aš nešaukiau. Tu visada viską išsigalvoji. Tau reikėtų pas gydytoją.“', v: [
      { t: '„Aš žinau, ką girdėjau, ir man skaudėjo“', g: 2, p: 'Taip. Neįrodinėji, nešauki ir **neatiduodi savo prisiminimo**. Daugiau nieko ir nereikia.' },
      { t: '„Gal tikrai išsigalvojau…“', g: 0, p: 'Vieną kartą – gal. Bet jei taip galvoji kas savaitę, problema ne tavo atmintyje.' },
      { t: 'Ieškau įrodymų ir liudytojų', g: 1, p: 'Suprantama. Tik pokalbis apie skausmą virsta teismo posėdžiu, o tau jame lieka kaltinamojo suolas.' }] },
    { tipas: 'aiskink', a: 'Gaslighting: žodis ir jo ribos', t: 'Tai kai žmogus **nuolat** verčia tave abejoti savo atmintimi ir jausmais, kad galėtų tave valdyti. Žodis iš senos pjesės, kur vyras slapta temdo lempas ir sako žmonai, kad jai rodosi.\nBet „aš prisimenu kitaip“ – dar **ne** gaslighting. Žmonės tikrai prisimena skirtingai.' },
    { tipas: 'scena', pies: 'kaltekabl', t: 'Draugė: „Jei aš tau tikrai rūpėčiau, padėtum man kraustytis šeštadienį.“ Tavo šeštadienis jau suplanuotas.', v: [
      { t: '„Šeštadienį negaliu. Sekmadienį nuo dviejų – galiu“', g: 2, p: 'Atskyrei du dalykus, kuriuos ji sulipdė: draugystę ir šeštadienį.' },
      { t: 'Atšaukiu savo planus, kad tik neįsižeistų ir nepyktų', g: 0, p: 'Kabliukas suveikė. Kitas „jei tau rūpėčiau…“ ateis greičiau, nei manai.' },
      { t: '„Tu manim manipuliuoji!“', g: 1, p: 'Gal ir taip, bet greičiausiai ji tiesiog pavargusi ir apsikrovusi dėžėmis. Užteko pasakyti „negaliu“.' }] },
    { tipas: 'aiskink', pies: 'as', a: '„Aš“ vietoj „tu visada“', t: '**Kas nutiko:** „Kai vėluoji ir neparašai…“\n**Kas man:** „…aš nerimauju ir pykstu.“\n**Ko prašau:** „Parašyk bent žodį.“\nGinčytis su „tu niekada negalvoji“ lengva. Su „aš nerimauju“ – beveik neįmanoma.' },
    { tipas: 'mitas', pies: 'migla', t: 'Jei žmogus tave gąsdina ar kontroliuoja, reikia tiesiog geriau komunikuoti', tiesa: false, p: 'Ne. Gražūs sakiniai veikia tarp lygių. Jei bijai, jei tikrina telefoną, atima pinigus ar draugus – reikia ne sakinio, o žmogaus iš šalies. Gresia pavojus – 112.' },
  ],
  siandien: 'Perrašyk vieną „tu visada…“ į „kai…, aš jaučiuosi…, prašau…“. Siųsti nebūtina.',
  issinesk: ['**„Prisimenam skirtingai. Man skaudėjo.“**', '**Atskirk prašymą nuo kabliuko** „jei tikrai mylėtum…“.', '**Bijai? Čia ne komunikacijos klausimas.** Ieškok pagalbos.'],
  klausimai: [
    { k: 'Kas yra gaslighting?', v: ['Kai nuolat verčia abejoti savo atmintimi', 'Kai nesutinka su tavo nuomone', 'Kai per ginčą pakelia balsą', 'Kai pamiršta tavo gimtadienį'], kodel: 'Raktiniai žodžiai: „nuolat“ ir „kad galėtų valdyti“.' },
    { k: 'Kaip skamba „aš“ žinutė?', v: ['„Kai vėluoji ir neparašai, aš nerimauju. Parašyk bent žodį“', '„Tu visada vėluoji“', '„Aš jaučiu, kad tau rūpi tik tu“', '„Visi sako, kad tu vėluoji“'], kodel: 'Įvykis, tavo jausmas, prašymas. „Aš manau, kad tu…“ – vis dar kaltinimas.' },
    { k: '„Jei aš tau tikrai rūpėčiau…“ Kaip atsakyti?', v: ['Atskirti draugystę nuo prašymo ir pasiūlyti, ką gali', 'Nusileisti, kad tik neįsižeistų', 'Priminti, kada ji pati nepadėjo tau', 'Nutraukti draugystę'], kodel: 'Ji gali tau rūpėti, o šeštadienis vis tiek būti užimtas.' }],
  s: ['APA_GAS', 'GORDON'],
},
{
  id: 'mastymas-7', v: 'Blogas filmas ir likusi valanda', min: 4, pies: 'kinas',
  kabliukas: 'Bilietas jau nupirktas. O vakaras – dar ne.',
  zingsniai: [
    { tipas: 'scena', t: 'Kinas. Bilietas – 9 €. Praėjo valanda, filmas siaubingas, liko dar viena.', v: [
      { t: 'Einu lauk: 9 € dingo abiem atvejais', g: 2, p: 'Klausimas ne „kiek sumokėjau?“, o „ką noriu daryti su šita valanda?“.' },
      { t: 'Lieku: juk sumokėta, o bilieto negrąžins', g: 0, p: 'Dabar sumokėsi ir pinigais, ir valanda. Bilieto tai nesugrąžins.' },
      { t: 'Lieku, gal pabaiga gera', g: 1, p: 'Sąžininga priežastis! Ji apie ateitį. Tik pasitikrink, ar tikrai tiki pabaiga, o ne gailiesi bilieto.' }] },
    { tipas: 'aiskink', pies: 'inkaras', a: 'Nuskendusios išlaidos', t: 'Pinigai, laikas ar metai, kurių **nebeatgausi**, traukia toliau dėti ten pat.\nTaip žmonės baigia nekenčiamas studijas, remontuoja mirusį automobilį ir metų metus lieka santykiuose, nes „jau tiek kartu“.' },
    { tipas: 'aiskink', pies: 'nulis', a: 'Klausimas nuo nulio', t: '„**Jei šiandien rinkčiausi iš naujo, ar vėl tai pasirinkčiau?**“\nJei taip – tęsk ramiai. Jei ne – praeičiai skolos neturi.' },
    { tipas: 'mitas', pies: 'kinas', t: 'Mesti tai, ką pradėjai, kartais yra protinga', tiesa: true, p: 'Mesti, kai **sunku**, ir mesti, kai **beprasmiška** – du skirtingi dalykai. Bėgti maratoną su nuospauda – ištvermė. Su lūžusia koja – jau ne.' },
    { tipas: 'scena', pies: 'automobilisR', t: 'Senas automobilis. Pernai įdėjai 1200 €. Dabar reikia dar 900 €, o vertas jis 1000 €.', v: [
      { t: 'Skaičiuoju nuo šiandien: ką gaunu už tuos 900 €', g: 2, p: 'Taip. Pernykščių 1200 čia nebėra, jie nebalsuoja. Kartais taisyti vis tiek verta, bet dėl ateities, ne dėl praeities.' },
      { t: 'Taisau. Tiek jau įdėta!', g: 0, p: 'Tai ir yra tas balsas. Kitąmet jis sakys „jau įdėta 2100“.' },
      { t: 'Parduodu iškart, kol dar kas perka', g: 1, p: 'Gal ir teisingai, tik per greitai. Pirma palygink: kiek kainuotų kitas, toks pat patikimas? Tada ir matysi.' }] },
  ],
  siandien: 'Mesk vieną dalyką, kurį tęsi tik iš gailesčio: serialą, knygą ar pokalbį grupėje.',
  issinesk: ['**Dingę pinigai nebalsuoja.**', '**„Ar šiandien rinkčiausi iš naujo?“**', '**Sunku – dar ne priežastis mesti. Beprasmiška – priežastis.**'],
  klausimai: [
    { k: 'Kuris klausimas padeda nepakliūti į nuskendusių išlaidų spąstus?', v: ['„Ar šiandien rinkčiausi tą patį iš naujo?“', '„Kiek man dar liko, kol viską atsiimsiu?“', '„Ką pasakys tie, kuriems jau papasakojau?“', '„Kiek jau įdėjau?“'], kodel: 'Jis žiūri į priekį, o ne atgal.' },
    { k: 'Kuris sakinys rodo nuskendusių išlaidų spąstus?', v: ['„Negaliu mesti, jau tiek įdėjau“', '„Man čia patinka“', '„Rytoj bus geriau, nes gavau pasiūlymą“', '„Tai per brangu“'], kodel: 'Priežastis tęsti yra tik praeityje.' },
    { k: 'Kada tęsti tikrai verta?', v: ['Kai ateityje to vis dar nori', 'Kai jau įdėta daugiau nei pusė', 'Kai būtų gėda prieš kitus', 'Visada: pradėjai – baik'], kodel: 'Sprendi dėl to, kas bus, o ne dėl to, kas buvo.' }],
  s: ['SUNK'],
},
{
  id: 'mastymas-8', v: 'Visi sako „taip“. O tu matai „ne“', min: 5, pies: 'asch',
  kabliukas: 'Kodėl trys iš keturių bent kartą pasako akivaizdžią nesąmonę.',
  zingsniai: [
    { tipas: 'scena', t: 'Kambaryje septyni žmonės. Rodo linijas: kuri tokio pat ilgio kaip pavyzdys? Aiškiai B. Šeši iš eilės ramiai sako: „C.“ Tavo eilė.', v: [
      { t: '„B“, nors balsas truputį dreba', g: 2, p: 'Gerbiu. Skamba paprastai, kol nesėdi ten. Tie šeši buvo pasamdyti aktoriai.' },
      { t: '„C“. Šeši žmonės vienu metu suklysti negali', g: 1, p: 'Klubas didelis. Bent kartą nusileido maždaug trys iš keturių žmonių.' },
      { t: '„Man lyg ir B, bet gal aš blogai matau…“', g: 1, p: 'Pusė drąsos – irgi drąsa. Tik „gal blogai matau“ leidžia visiems tavo B praleisti pro ausis. Užteko pasakyti „B“.' }] },
    { tipas: 'spek', k: 'Jei tiesą pasako bent vienas žmogus iš grupės, kiek procentų vis dar pritaria grupės klaidai?', min: 0, max: 80, zing: 1, ats: 5, vnt: '%', paklaida: 6, p: 'Tiek reiškia vienas sąjungininkas. Todėl kartais svarbiausias žmogus susirinkime – ne tas, kas teisus pirmas, o tas, kas pasako „aš irgi taip matau“.' },
    { tipas: 'aiskink', pies: 'asch', a: 'Nereikia didvyrio', t: 'Ne „jūs visi klystat“. Užtenka klausimo:\n„**Gal aš ko nesuprantu – kodėl ne B?**“\nTai atidaro langą visiems, kurie tyliai galvojo tą patį. O jų beveik visada yra.' },
    { tipas: 'aiskink', pies: 'skirtukai', a: 'Skaityk į šoną', t: 'Kaip tikrina profesionalai? Jie **nesėdi** įtartiname puslapyje ir nežiūri, ar gražus logotipas. Atsidaro naują langą ir ieško, ką apie jį sako **kiti**.\nTrisdešimt sekundžių į šoną duoda daugiau nei pusvalandis žemyn.' },
    { tipas: 'eile', pies: 'skirtukai', k: 'Matai šokiruojantį įrašą. Kokia tvarka?', v: ['Sustok, nesidalyk', 'Pažiūrėk, kas čia per šaltinis', 'Surask geresnį šaltinį ta pačia tema', 'Nueik iki originalo: kas tiksliai pasakyta'], p: 'Dažnai jau trečias žingsnis viską išsprendžia, ir skaityti pirmo įrašo nebereikia.' },
  ],
  siandien: 'Užduok vieną klausimą ten, kur dažniausiai linkteli. Pradėk nuo „Gal ko nesuprantu…“',
  issinesk: ['**Vienas „aš irgi taip matau“** sugriauna grupės spaudimą.', '**„Gal ko nesuprantu – kodėl ne B?“**', '**Tikrink į šoną:** ką apie šaltinį sako kiti.'],
  klausimai: [
    { k: 'Kas labiausiai sumažina grupės spaudimą?', v: ['Bent vienas, kas pasako tą patį', 'Kuo didesnė ir įvairesnė grupė', 'Laikas: po valandos spaudimas dingsta', 'Garsesnis balsas'], kodel: 'Su vienu sąjungininku grupės klaidai pritarė tik apie 5 %.' },
    { k: 'Ką reiškia „skaityti į šoną“?', v: ['Naujame lange paieškoti, ką apie šaltinį sako kiti', 'Perskaityti puslapį iki galo ir tik tada spręsti, ar tikėti', 'Skaityti tik antraštes', 'Skaityti komentarus po straipsniu'], kodel: 'Puslapis apie save visada kalba gražiai.' },
    { k: 'Kaip švelniausiai paprieštarauti visai grupei?', v: ['Klausimu: „Gal ko nesuprantu, kodėl ne taip?“', 'Sakiniu: „Jūs visi klystat, ir aš įrodysiu“', 'Laišku visiems, bet jau po susirinkimo', 'Balsuoti kaip visi'], kodel: 'Klausimas neverčia nieko gintis ir pakviečia tuos, kurie tylėjo.' }],
  s: ['OS_ASCH', 'ASCH', 'SIFT'],
},
];

export const situacijos = [
{
  id: 'mastymas-s1', v: 'Kūčių stalas ir dėdė Vytas', pamoka: 'mastymas-3', pies: 'stalas', kabliukas: 'Dvylika patiekalų ir viena nuomonė apie viską.',
  mazgai: {
    pradzia: { t: 'Dėdė Vytas po antros silkės: „Tie jūsų skiepai – viskas dėl pinigų. Aš internete skaičiau.“ Visi žiūri į tave.', v: [
      { t: '„O kas tave labiausiai neramina?“', i: 'klauso' }, { t: '„Dėde, na nenusišnekėk“', i: 'karas' }, { t: 'Ištraukiu telefoną ir parodau tyrimus', i: 'tyrimai' }] },
    karas: { t: '„A, tai aš durnas?!“ Mama tyliai stumia tau kisielių.', v: [{ t: '„Ne. Atsiprašau, bjauriai pasakiau. Papasakok, ką skaitei“', i: 'klauso' }, { t: '„Taip pasakei tu“', i: 'bloga' }] },
    klauso: { t: '„Pažįstamas po skiepo gulėjo savaitę. O gydytojas nė nepaklausė.“ Štai kur šuo pakastas.', v: [
      { t: '„Tai tave papiktino, kad jo neišklausė. Suprantu, ir mane papiktintų“', i: 'suprato' }, { t: 'Atsiverčiu telefoną su dvylika tyrimų', i: 'tyrimai' }] },
    tyrimai: { t: 'Dėdė atsilošia, sukryžiuoja rankas. Tyrimai puikūs. Dėdė nebesiklauso.', v: [{ t: 'Padedu telefoną: „Gerai. Tau svarbiau, kad neišklausė, taip?“', i: 'suprato' }, { t: 'Skaitau garsiai penktą tyrimą', i: 'vidutine' }] },
    suprato: { t: '„Būtent!“ – sako dėdė. Pirmą kartą per vakarą žiūri į tave be priešo akių.', v: [
      { t: '„Tavo širdį juk vis tiek reikia pasitikrinti. Paklauskim gydytojos kartu, aš nuvešiu“', i: 'gera' }, { t: '„Bet vis tiek klysti“', i: 'vidutine' }] },
    gera: { pabaiga: 'gera', t: 'Sausį nuvažiuojat. Gydytoja išklauso dvidešimt minučių. Ką dėdė nusprendė – jo reikalas, bet nusprendė paklausęs.', kodel: 'Po nuomone slypėjo įvykis. Kai jį išgirdai, ginčytis nebereikėjo.' },
    vidutine: { pabaiga: 'vidutine', t: 'Faktai tavo pusėje. Dėdė – ne. Kitąmet sėdėsit skirtinguose stalo galuose.', kodel: 'Faktai veikia tada, kai žmogus jaučiasi išgirstas. Eilė svarbi.' },
    bloga: { pabaiga: 'bloga', t: 'Dėdė išeina parūkyti ir negrįžta. Mama plauna indus tylėdama.', kodel: 'Pavadintas kvailu dar niekas nuomonės nepakeitė. Nė karto istorijoje.' },
  },
},
{
  id: 'mastymas-s2', v: '„Mes gi visi sutinkam, ar ne?“', pamoka: 'mastymas-8', pies: 'susirinkimas', kabliukas: 'Vadovas įsimylėjęs idėją. Tu matai skylę.',
  mazgai: {
    pradzia: { t: 'Vadovas: „Paleidžiam penktadienį. Visi sutinkam?“ Visi linksi. Tu žinai, kad mokėjimai dar neveikia.', v: [
      { t: '„Gal ko nežinau – kaip bus su mokėjimais?“', i: 'klausimas' }, { t: 'Linkteliu. Gal kas kitas pasakys', i: 'linkt' }, { t: 'Patyliu, o po susirinkimo pasakysiu vadovui vienam', i: 'kartu' }] },
    linkt: { t: 'Koridoriuje trys kolegos: „Mokėjimai gi neveikia…“ – „Tai ko tylėjot?“ – „O tu ko linksėjai?“', v: [{ t: 'Einam kartu pas vadovą, dabar', i: 'kartu' }, { t: 'Per vėlu, jau nuspręsta', i: 'bloga' }] },
    klausimas: { t: 'Tyla. Vadovas raukiasi: „Sutvarkysim eigoje. Ar tu prieš?“', v: [
      { t: '„Aš už. Noriu, kad pavyktų. Siūlau pirmadienį“', i: 'pirmad' }, { t: '„Ne ne, viskas gerai“', i: 'linkt' }, { t: '„Čia katastrofa, jūs neatsakingi“', i: 'vidutine' }] },
    pirmad: { t: 'Pauzė. Tada Eglė iš kampo: „Aš irgi taip matau.“ Ir dar du linkteli.', v: [{ t: 'Pasiūlau, kas ką patikrins iki pirmadienio', i: 'gera' }] },
    kartu: { t: 'Vadovas atsidūsta: „Gerai, kad pasakėt. Bet kodėl ne prie visų?“', v: [{ t: '„Kitą kartą pasakysiu iškart“', i: 'vidutine2' }] },
    gera: { pabaiga: 'gera', t: 'Pirmadienį viskas veikia. Vadovas per pietus: „Ačiū, kad sustabdei.“ Eglei nuperki kavos.', kodel: 'Klausimas vietoj kaltinimo ir pasiūlymas vietoj problemos. Vienas balsas pažadino dar tris.' },
    vidutine: { pabaiga: 'vidutine', t: 'Tiesa buvo tavo, paleido vėliau. Bet mėnesį niekas nenorėjo sėdėti šalia.', kodel: 'Turinys – dešimt iš dešimties, forma – dvejetas. „Aš už, ir štai ko reikia“ pasako tą patį.' },
    vidutine2: { pabaiga: 'vidutine', t: 'Išgelbėta, nors vadovui teko pačiam atšaukinėti tai, ką jau pažadėjo.', kodel: 'Kiekvienas laukė kito. Vienas klausimas susirinkime būtų sutaupęs gėdą visiems.' },
    bloga: { pabaiga: 'bloga', t: 'Penktadienį 300 klientų negali sumokėti. Vadovas: „Kodėl niekas nepasakė?“ Visi žiūri į stalą.', kodel: 'Tyla atrodo saugi, kol nepradeda tylėti visi dešimt.' },
  },
},
{
  id: 'mastymas-s3', v: 'Sporto klubas „tik šiandien“', pamoka: 'mastymas-1', pies: 'skuba', kabliukas: 'Atėjai apsižiūrėti. Išeisi su dvejų metų sutartimi?',
  mazgai: {
    pradzia: { t: 'Atėjai pažiūrėti treniruoklių. Konsultantas: „Šiandien paskutinė diena su 60 % nuolaida. Pasirašom?“', v: [
      { t: '„Šiandien nesprendžiu. Galit atsiųsti sutartį?“', i: 'siusti' }, { t: '„Na, jei tik šiandien…“', i: 'sutartis' }, { t: '„Duokit sutartį, perskaitysiu čia pat“', i: 'randa' }] },
    siusti: { t: '„Sutarties nesiunčiam. Bet galiu paklausti vadovo… Va! Jums dar ir rankšluostis!“', v: [{ t: '„Ačiū, rankšluostį turiu“, ir einu', i: 'eina' }, { t: 'Rankšluostis… gerai', i: 'sutartis' }] },
    sutartis: { t: 'Planšetėje – 14 puslapių. „Čia standartas, pasirašykit apačioj.“', v: [
      { t: 'Ieškau: kiek mėnesių ir kaip nutraukti', i: 'randa' }, { t: 'Pasirašau, nepatogu skaityti, kai laukia', i: 'bloga' }] },
    randa: { t: 'Radai: „24 mėnesiai, nutraukus – 300 €.“ Konsultantas tyli.', v: [{ t: '„Tada ne. Yra mėnesinis?“', i: 'gera2' }, { t: 'Vis tiek pasirašau, juk sportuosiu', i: 'vidutine' }] },
    eina: { t: 'Kitą savaitę el. paštu: „Tik šiandien! 60 % nuolaida!“', v: [{ t: 'Nusišypsau ir perku vienkartinį pabandyti', i: 'gera' }] },
    gera: { pabaiga: 'gera', t: 'Pasportavai tris kartus, supratai, kad tau labiau patinka baseinas. Sutaupyta: 700 eurų ir sąžinė.', kodel: '„Tik šiandien“ kartojasi kas savaitę. Tau tereikėjo vieno sakinio.' },
    gera2: { pabaiga: 'gera', t: 'Mėnesinis, pasirodo, yra. Tiesiog apie jį „pamiršo paminėti“.', kodel: 'Du klausimai bet kokiai sutarčiai: kiek laiko ir kaip išeiti.' },
    vidutine: { pabaiga: 'vidutine', t: 'Kovą nustoji vaikščioti. Išeiti kainuoja 300 €, likti – dar dvidešimt įmokų.', kodel: 'Perkam ne sportą, o save – tokius, kokie būsim nuo pirmadienio. Imk trumpą sutartį, ilgą visada spėsi.' },
    bloga: { pabaiga: 'bloga', t: 'Po pusmečio sužinai apie 24 mėnesius. „Bet jūs gi pasirašėt.“', kodel: 'Kai nepatogu skaityti, nes kažkas laukia, – būtent tada ir reikia skaityti.' },
  },
},
{
  id: 'mastymas-s4', v: '„Po visko, ką dėl tavęs padariau“', pamoka: 'mastymas-6', pies: 'kaltekabl', kabliukas: 'Mama nori, kad grįžtum kiekvieną savaitgalį.',
  mazgai: {
    pradzia: { t: 'Mama telefonu: „Vėl neatvažiuosi? Po visko, ką dėl tavęs padariau. Na nieko, pasėdėsiu viena.“', v: [
      { t: '„Girdžiu, kad tau liūdna, mama. Pasiilgai?“', i: 'girdi' }, { t: '„Gerai, atvažiuosiu…“ (vėl)', i: 'vaziuoja' }, { t: '„Nustok manipuliuoti!“', i: 'sprogimas' }] },
    vaziuoja: { t: 'Važiuoji su pykčiu. Prie stalo tyli. Ji: „Kas tau?“ Tu: „Nieko.“', v: [{ t: '„Pavargau važiuoti kas savaitę. Bet noriu tave matyti“', i: 'girdi' }, { t: '„Nieko, sakau!“', i: 'bloga' }] },
    sprogimas: { t: 'Tyla ragelyje. Paskui: „Štai kaip dabar su mama kalba.“', v: [{ t: '„Atsiprašau už toną. Pats dalykas man svarbus, pakalbam?“', i: 'girdi' }, { t: 'Padedu ragelį', i: 'bloga' }] },
    girdi: { t: 'Pauzė. „Na… namuose taip tylu nuo tada, kai tėčio nebėra.“', v: [
      { t: '„Atvažiuosiu kas antrą šeštadienį, o trečiadieniais skambinu. Tiks?“', i: 'gera' }, { t: '„Tada atvažiuosiu kiekvieną savaitgalį“', i: 'vidutine' }] },
    gera: { pabaiga: 'gera', t: 'Pirmą mėnesį dar paburba. Paskui trečiadieniais ima skambinti pati. Su receptais.', kodel: 'Už kabliuko buvo vienatvė. Atsakei į ją, o ribą pasakei su konkrečiu pasiūlymu.' },
    vidutine: { pabaiga: 'vidutine', t: 'Tris savaites pavyksta. Ketvirtą randi priežastį nevažiuoti, ir viskas iš naujo.', kodel: 'Pažadas iš kaltės ilgai netveria. Mažiau, bet tikrai – geriau nei daug ir su pykčiu.' },
    bloga: { pabaiga: 'bloga', t: 'Du mėnesius nesikalbat. Abu laukiat, kol paskambins kitas.', kodel: 'Pyktis nepasako to, kas svarbiausia: „noriu tave matyti, bet ne taip“.' },
  },
},
];
