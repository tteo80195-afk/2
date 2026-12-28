export const pamokos = [
{
  id: 'kunas-1', v: 'Miestas, kurio nematai', min: 5, pies: 'lastele',
  kabliukas: 'Kol skaitai šį sakinį, tavyje pluša trilijonai darbininkų.',
  zingsniai: [
    { tipas: 'spek', k: 'Kiek trilijonų ląstelių maždaug yra suaugusiame žmoguje?', min: 1, max: 100, zing: 1, ats: 32, vnt: 'trln', paklaida: 10, atsT: 'apie 28–36 trln', p: 'Trilijonas – tai tūkstantis milijardų. Jei skaičiuotum po vieną per sekundę, užtruktum maždaug milijoną metų.' },
    { tipas: 'aiskink', a: 'Kas gyvena viduje', t: '**Branduolys** – archyvas su instrukcijomis (tavo DNR).\n**Mitochondrijos** – elektrinės.\n**Membrana** – siena su sargais prie durų: ką įleisti, ką išmesti.\nIr viskas telpa į daiktą, kurio akimi nematai.' },
    { tipas: 'scena', pies: 'mitochondrija', t: 'Lipi į penktą aukštą. Ketvirtame jau šnopuoji. Kam tau tiek oro?', k: 'Kam?', v: [
      { t: 'Ląstelių elektrinėms: be jo jos sustoja', g: 2, p: 'Kvėpuoji ne plaučiams, o mitochondrijoms. Jos iš maisto ir deguonies pagamina ATP – ląstelės „pinigus“, kuriais ji už viską sumoka.' },
      { t: 'Kad atvėstų plaučiai, kurie nuo lipimo įkaista', g: 0, p: 'Gražu, bet ne. Plaučiai čia tik durys, tikrasis pirkėjas giliau.' },
      { t: 'Iš įpročio', g: 1, p: 'Labai naudingas įprotis! Bet greitėja jis dėl priežasties: raumenims staiga prireikė daugiau energijos.' }] },
    { tipas: 'mitas', pies: 'bakterijos', t: 'Bakterijų tavyje maždaug tiek pat, kiek tavo ląstelių', tiesa: true, p: 'Ilgai visi rašė, kad dešimt kartų daugiau, kol kas nors perskaičiavo. Išėjo maždaug **lygiosios**. Vis tiek įspūdinga: pusė tavo gyventojų – nuomininkai.' },
    { tipas: 'aiskink', pies: 'mitochondrija', a: 'Senas susitarimas', t: 'Mitochondrijos turi **savo** DNR, atskirą nuo tos, kuri branduolyje. Mokslininkai mano, kad kadaise jos buvo atskiros bakterijos, apsigyvenusios didesnėje ląstelėje.\nViena davė stogą, kita – energiją. Geriausias nuomos sandoris istorijoje.' },
  ],
  siandien: 'Užlipk laiptais du aukštus ir stebėk, po kelių sekundžių pagreitėja kvėpavimas.',
  issinesk: ['**Apie 30 trilijonų ląstelių.** Tu esi miestas.', '**Kvėpuoji mitochondrijoms**, ne plaučiams.', '**Bakterijų – maždaug tiek pat**, ne dešimt kartų daugiau.'],
  klausimai: [
    { k: 'Kam ląstelei reikia deguonies?', v: ['Kad mitochondrijos pagamintų energiją', 'Kad kraujas nesutirštėtų', 'Kad ląstelė būtų lengvesnė', 'Kad atvėstų plaučiai'], kodel: 'Iš maisto ir deguonies gaminamas ATP, kuriuo ląstelė „moka“ už darbą.' },
    { k: 'Kas ląstelėje veikia kaip elektrinė?', v: ['Mitochondrija', 'Branduolys', 'Ląstelės membrana', 'Bakterija'], kodel: 'Branduolys – archyvas, membrana – siena su sargais.' },
    { k: 'Kiek žmoguje bakterijų, palyginti su jo ląstelėmis?', v: ['Maždaug tiek pat', '10 kartų daugiau', '100 kartų daugiau', 'Beveik nėra'], kodel: 'Dešimt kartų – senas skaičius, kurį vėliau perskaičiavo.' }],
  s: ['LASTELES', 'BAKTERIJOS', 'OS_LASTELE', 'ML_LASTELE'],
},
{
  id: 'kunas-2', v: 'Tavo asmeninė kariuomenė', min: 6, pies: 'imunitetas',
  kabliukas: 'Kodėl karščiuoji, kodėl pasveiksti ir kodėl žali snargliai dar nereiškia antibiotikų.',
  zingsniai: [
    { tipas: 'aiskink', a: 'Dvi linijos', t: '**Sargai** – įgimtas imunitetas. Greiti, muša visus įtartinus iš eilės.\n**Detektyvai** – įgytas imunitetas. Pirmą kartą užtrunka kelias dienas, bet veidą įsimena.\nTodėl antrą kartą ta pati liga dažnai praeina nė nepastebėta.' },
    { tipas: 'mitas', pies: 'karstis', t: 'Karščiavimas – tai liga, kurią reikia kuo greičiau numušti', tiesa: false, p: 'Karštis dažniausiai yra tavo ginklas: daugumai virusų ir bakterijų labiausiai patinka 37 °C. Jei gali gerti, ilsėtis ir miegoti – leisk jam padirbėti. Tik **kūdikis iki 3 mėnesių su 38 °C** – iškart pas gydytoją.' },
    { tipas: 'scena', pies: 'antibiotikai', t: 'Trečia peršalimo diena, snargliai žali. Stalčiuje liko antibiotikų nuo pavasario.', v: [
      { t: 'Neliečiu. Arbata, vanduo, lova', g: 2, p: 'Peršalimą sukelia virusai, o antibiotikai muša tik bakterijas. Žalia spalva reiškia, kad dirba tavo ląstelės.' },
      { t: 'Geriu, blogiau nebus: juk žali, vadinasi, bakterijos', g: 0, p: 'Gali būti: nukentės savos bakterijos, galbūt ir pilvas, o virusas liks. Dar ir padėsi išlikti atsparioms bakterijoms.' },
      { t: 'Geriu pusę, dėl viso pikto', g: 0, p: 'Pusė ne tos priemonės prieš ne tą priešą. Gydytojas – vienintelis, kas turėtų atidaryti tą stalčių.' }] },
    { tipas: 'aiskink', pies: 'atmintis', a: 'Ką daro skiepas', t: 'Parodo detektyvams **nuotrauką**, kol nusikaltėlis dar toli. Tikras atvyksta – jį pažįsta prie durų.\nPo skiepo gali skaudėti ranką ar pakilti temperatūra. Tai pratybos, o ne mūšis.' },
    { tipas: 'mitas', pies: 'imunitetas', t: 'Imunitetą galima „sustiprinti“ viena stebuklinga kapsule', tiesa: false, p: 'Imunitetas – ne raumuo, o visas miestas tarnybų. Jam labiausiai padeda nuobodybės: miegas, judėjimas, normalus maistas, skiepai ir švarios rankos. Ant jų sunku užklijuoti kainą.' },
  ],
  siandien: 'Peržiūrėk vaistų stalčių: likusių antibiotikų nelaikyk „kitam kartui“, nunešk į vaistinę.',
  issinesk: ['**Antibiotikai virusų neveikia.** Net jei žalia.', '**Karštis – ginklas**, bet kūdikiui iki 3 mėn. su 38 °C reikia gydytojo.', '**Skiepas – nuotrauka detektyvams.**'],
  klausimai: [
    { k: 'Kodėl antibiotikai nepadeda nuo peršalimo?', v: ['Jie veikia bakterijas, o čia virusai', 'Jie per silpni, reikia stipresnių iš ligoninės', 'Padeda, tik reikia gerti ilgiau', 'Peršalimo virusai prie jų priprato'], kodel: 'Snarglių spalva to nekeičia.' },
    { k: 'Kodėl antrą kartą ta pačia liga dažnai sergama lengviau?', v: ['Lieka ląstelės, kurios priešą pažįsta', 'Virusas po pirmo karto nusilpsta visiems', 'Kūnas pripranta ir nebereaguoja', 'Kraujyje lieka vaistų'], kodel: 'Tuo pačiu principu veikia ir skiepai.' },
    { k: 'Kam 38 °C temperatūra reiškia „iškart pas gydytoją“?', v: ['Kūdikiui iki 3 mėnesių', 'Paaugliui, jei serga antrą dieną', 'Kiekvienam suaugusiajam', 'Niekam, kol nėra 40 °C'], kodel: 'Tokio mažo vaiko gynyba dar silpna, o liga gali greitai plisti.' }],
  s: ['ML_IMUNITETAS', 'ML_KARSTIS', 'CDC_ANTIBIOTIKAI'],
},
{
  id: 'kunas-3', v: 'Variklis be išeiginių', min: 5, pies: 'sirdisP',
  kabliukas: 'Dirba be atostogų dar nuo tada, kai mama tave nešiojo.',
  zingsniai: [
    { tipas: 'spek', k: 'Kiek kartų per parą susitraukia tavo širdis?', min: 10000, max: 200000, zing: 1000, ats: 108000, vnt: '', paklaida: 20000, atsT: 'apie 108 000', p: 'Skaičiuojant 75 dūžius per minutę. Suspausk kumštį šimtą kartų ir pajusi, koks čia raumuo.' },
    { tipas: 'daryk', pies: 'pulsas', a: 'Surask savo pulsą', t: 'Du pirštai kakle, šalia gerklos. Baksnok į taktą.', kas: 'pulsas' },
    { tipas: 'aiskink', pies: 'pulsas', a: 'Ką reiškia tavo skaičius', t: 'Ramybėje suaugusiajam įprasta **60–100**. Treniruotiems – ir 40–60: stipri širdis vienu dūžiu išstumia daugiau, tad gali neskubėti.\nKą tik gėrei kavą, lipai laiptais ar pykai? Pamatuok dar kartą po penkių minučių.' },
    { tipas: 'aiskink', a: 'Du siurbliai viename kumštyje', t: 'Dešinė pusė varo kraują į **plaučius** pasiimti deguonies. Kairė – į **visą kūną**.\nPer minutę ji perpumpuoja apie 5 litrus: beveik visą tavo kraują. Per parą – apie 7500 litrų, maždaug penkiasdešimt vonių.' },
    { tipas: 'mitas', pies: 'spaudimas2', t: 'Aukšto kraujospūdžio dažniausiai visai nejauti', tiesa: true, p: 'Todėl jį ir vadina tyliuoju. Normalu – mažiau nei 120/80. Nežinai savo skaičiaus? Pamatuok šią savaitę: užtrunka dvi minutes.' },
  ],
  siandien: 'Atsisėsk ir ramiai minutę skaičiuok savo pulsą. Užsirašyk skaičių, po mėnesio palyginsi.',
  issinesk: ['**60–100 ramybėje.** Žinok savo skaičių.', '**Aukšto spaudimo nejunti.** Todėl matuok.', '**Stipri širdis plaka rečiau**, nes nereikia skubėti.'],
  klausimai: [
    { k: 'Koks ramybės pulsas įprastas suaugusiajam?', v: ['60–100 dūžių per minutę', '20–40 dūžių per minutę', '110–150 dūžių per minutę', 'Visiems lygiai 72 dūžiai'], kodel: 'Treniruotų žmonių gali būti ir 40–60.' },
    { k: 'Kodėl aukštą kraujospūdį lengva pražiopsoti?', v: ['Dažniausiai jo nejauti', 'Jis sukelia stiprų skausmą', 'Jis būna tik senatvėje', 'Nuo jo iškart alpstama'], kodel: 'Sužinosi tik tada, kai pamatuosi.' },
    { k: 'Kodėl sportininko širdis ramybėje plaka rečiau?', v: ['Vienu dūžiu išstumia daugiau kraujo', 'Jo kraujas skystesnis', 'Ji pavargusi nuo treniruočių', 'Jam ramybėje nereikia deguonies'], kodel: 'Tas pats darbas, tik mažiau susitraukimų.' }],
  s: ['OS_SIRDIS', 'ML_PULSAS', 'ML_SPAUDIMAS'],
},
{
  id: 'kunas-4', v: 'Naktinė pamaina galvoje', min: 6, pies: 'miegas',
  kabliukas: 'Tu miegi. Smegenys – ne.',
  zingsniai: [
    { tipas: 'scena', pies: 'kava', t: '17 valanda, akys merkiasi, o vakare dar darbai. Ranka tiesiasi prie kavos.', v: [
      { t: 'Vanduo, dešimt minučių lauke', g: 2, p: 'Taip. Šviesa ir judesys pažadina be sąskaitos vidurnaktį.' },
      { t: 'Dvigubas espreso, vakare kaip nors užmigsiu', g: 0, p: 'Jis veikia iki aštuonių valandų. Vadinasi, 23 val. tavo kraujyje dar šoka kava, o tu guli ir galvoji apie 2014-uosius.' },
      { t: 'Kava be kofeino', g: 1, p: 'Gudru. Ritualas lieka, o miegas nenukenčia.' }] },
    { tipas: 'aiskink', pies: 'kava', a: 'Kaip kava apgauna', t: 'Visą dieną smegenyse kaupiasi **adenozinas** – mieguistumo žetonai. Kofeinas užsėda jų kėdę: žetonai yra, bet signalo negirdi.\nKofeinas pasitraukia – visi žetonai atsisėda vienu metu. O popietinis snūdis užklumpa ir be kavos: toks vidinis laikrodis.' },
    { tipas: 'aiskink', a: 'Naktis turi dvi dalis', t: 'Miegi ciklais po **80–100 minučių**. Pirmoje pusėje daugiau **gilaus miego**, antroje – daugiau **sapnų**. Atmintis tvarkoma ne tik sapnuojant: gilus miegas jai irgi svarbus.\nMiegi keturias valandas vietoj aštuonių? Praradai ne pusę miego, o beveik visą antrą pamainą.' },
    { tipas: 'mitas', pies: 'miegas', t: 'Prie penkių valandų miego galima priprasti', tiesa: false, p: 'Pripranti prie jausmo, o ne prie žalos. Suaugusiajam reikia septynių ar daugiau. Tas, kas sako „man užtenka penkių“, dažniausiai seniai nebuvo pailsėjęs, kad galėtų palyginti.' },
    { tipas: 'daryk', pies: 'miegas', a: 'Vienas dalykas šiam vakarui', t: 'Ne visi. Išsirink **vieną**.', kas: 'sarasas', v: ['Telefonas kraunasi kitame kambaryje', 'Paskutinė kava iki 14 val.', 'Kambaryje vėsu ir tamsu', 'Keliuosi tuo pačiu laiku ir šeštadienį'] },
  ],
  siandien: 'Palik telefoną nakčiai kitame kambaryje. Tik šiąnakt, ne visą gyvenimą.',
  issinesk: ['**7 ir daugiau valandų.** Ne prabanga.', '**Kava po 14 val.** gula į lovą kartu su tavimi.', '**Trumpa naktis atima antrą pamainą**, o joje daugiausia sapnų.'],
  klausimai: [
    { k: 'Kaip kofeinas nuvaro mieguistumą?', v: ['Uždengia mieguistumo signalą', 'Suteikia energijos, kaip maistas', 'Išplauna mieguistumą iš kraujo', 'Pakeičia dalį miego'], kodel: 'Nuovargis niekur nedingsta, tik jo negirdi.' },
    { k: 'Kiek miego reikia suaugusiajam?', v: ['7 ir daugiau valandų', '5–6 valandų, jei pripranti', 'Lygiai 8, nei daugiau, nei mažiau', 'Kiek pavyksta'], kodel: 'Prie mažiau pripranta tik jausmas, o ne kūnas.' },
    { k: 'Ko labiausiai netenki, jei nakties antrą pusę nemiegi?', v: ['Sapnų miego, kurio tada daugiausia', 'Gilaus miego, kurio tada daugiausia', 'Nieko, jei pirma pusė rami', 'Tik poilsio akims'], kodel: 'Gilus miegas daugiausia pirmoje pusėje, sapnai – antroje.' }],
  s: ['NHLBI_MIEGAS', 'NHLBI_IPROCIAI', 'CDC_MIEGAS', 'NINDS_MIEGAS'],
},
{
  id: 'kunas-5', v: 'Kas skauda antradienį po pirmadienio', min: 5, pies: 'raumuo',
  kabliukas: 'Laiptai žemyn. Rankos ant turėklo. Oriai.',
  zingsniai: [
    { tipas: 'mitas', pies: 'laiptai', t: 'Po treniruotės skauda dėl pieno rūgšties', tiesa: false, p: 'Tai sena teorija, ir viena ji skausmo nepaaiškina. Dažniausias paaiškinimas – mikroskopiniai raumenų pažeidimai, kuriuos kūnas dabar tvarko. Stipriausiai – po vienos ar dviejų parų.' },
    { tipas: 'aiskink', a: 'Kaip auga raumuo', t: 'Naujų ląstelių beveik nedaugėja. **Storėja esamos skaidulos** – lyg virvė, į kurią įpina daugiau siūlų.\nTreniruotė tik **užsako** remontą. Pats remontas vyksta, kai valgai ir miegi. Be jų lieka užsakymas be statybininkų.' },
    { tipas: 'scena', pies: 'laiptai', t: 'Vakar po metų pertraukos padarei 100 pritūpimų. Šiandien kojos medinės. Ką darai?', v: [
      { t: 'Lengvai pajudu, kitas krūvis po poros dienų', g: 2, p: 'Lengvas judėjimas sumažina sustingimą. O kitą kartą – 30, ne 100. Tik jei šlapimas tamsus kaip kola – pas gydytoją dar šiandien.' },
      { t: 'Dar 100, reikia pramušti skausmą', g: 0, p: 'Remontininkai dar viduje, o tu atvežei naują griovimo brigadą.' },
      { t: 'Metu sportą, matyt, ne man', g: 0, p: 'Antrą savaitę skaudės gerokai mažiau. Raumenys greitai mokosi, tik pirma pamoka jiems žiauri.' }] },
    { tipas: 'spek', pies: 'raumuo', k: 'Kiek minučių vidutinio judėjimo per savaitę užtenka?', min: 30, max: 600, zing: 10, ats: 150, vnt: 'min.', paklaida: 30, p: 'Tai penkis kartus po pusvalandį greito ėjimo. Plius du kartus per savaitę jėgos pratimai. Ir svarbiausia PSO mintis: **bet kiek** geriau nei nieko.' },
    { tipas: 'daryk', pies: 'raumuo', a: 'Viena minutė, dabar', t: 'Atsistok nuo kėdės ir atsisėsk be rankų. Kiek kartų per 60 sekundžių? Užsirašyk. Po mėnesio palyginsi.', kas: 'laikmatis', sek: 60 },
  ],
  siandien: 'Dešimt kartų atsistok nuo kėdės be rankų. Dabar, kol niekas nemato.',
  issinesk: ['**Skauda ne nuo pieno rūgšties**, o nuo remonto.', '**Raumuo auga miegant ir valgant**, ne sporto salėje.', '**150 minučių per savaitę** ir du kartus jėgos pratimai.'],
  klausimai: [
    { k: 'Kodėl raumenis skauda kitą dieną po krūvio?', v: ['Dėl smulkių pažeidimų ir jų remonto', 'Dėl susikaupusios pieno rūgšties', 'Dėl vandens trūkumo', 'Dėl prasto apšilimo prieš krūvį'], kodel: 'Pieno rūgštis – viena iš senų teorijų. Vien ja skausmo po dviejų parų nepaaiškinsi.' },
    { k: 'Kaip auga raumenys?', v: ['Storėja esamos skaidulos', 'Atsiranda daug naujų ląstelių', 'Riebalai virsta raumenimis', 'Ilgėja kaulai'], kodel: 'Lyg į virvę įpintum daugiau siūlų.' },
    { k: 'Kiek mažiausiai vidutinio judėjimo per savaitę rekomenduojama?', v: ['150 minučių', '30 minučių', '90 minučių', '600 minučių'], kodel: 'Plius jėgos pratimai du kartus per savaitę.' }],
  s: ['OS_RAUMENYS', 'DOMS', 'CDC_JUDEJIMAS', 'PSO_JUDEJIMAS'],
},
{
  id: 'kunas-6', v: 'Tigras tavo el. pašte', min: 6, pies: 'tigras',
  kabliukas: 'Laiškas „reikia pasikalbėti“ – o širdis bėga nuo plėšrūno.',
  zingsniai: [
    { tipas: 'aiskink', a: 'Kas vyksta per tris sekundes', t: 'Smegenys pamato grėsmę ir paleidžia **adrenaliną**: širdis greičiau, spaudimas aukštyn, cukrus į kraują. Bėk arba muškis!\nTik tigro nėra. Yra viršininko laiškas. O kūnas skirtumo nemato.' },
    { tipas: 'mitas', pies: 'tigras', t: 'Trumpas stresas gali padėti', tiesa: true, p: 'Padeda prieš egzaminą, varžybas, pokalbį. Kenkia tas, kuris **nepasibaigia**. Tada kortizolis ilgai nenukrinta, ir kūnas mėnesiais gyvena lyg tigras stovėtų už durų.' },
    { tipas: 'daryk', pies: 'kvepuoja', a: 'Kvėpavimas – vienintelis pultelis', t: 'Širdžiai įsakyti negali. Kvėpavimui – gali, ir širdis paklauso. Įkvėpk 5 sekundes, iškvėpk 5.', kas: 'kvepavimas', i: 5, o: 5, kartu: 6 },
    { tipas: 'scena', pies: 'panika', t: 'Parduotuvėje staiga daužosi širdis, trūksta oro, dreba rankos. „Mirštu.“ Taip jau buvo du kartus, gydytojas sakė – panikos ataka.', v: [
      { t: '„Čia ataka. Ji praeis.“ Lėtai kvėpuoju, laukiu', g: 2, p: 'Taip. Dažniausiai trunka 5–20 minučių, ir pati praeina. Nereikia jos nugalėti, užtenka jos nepaversti priešu.' },
      { t: 'Bėgu lauk ir daugiau į tą parduotuvę neinu', g: 1, p: 'Palengvės. Bet galva įsimins: „parduotuvė pavojinga“. Paskui prisidės autobusas, liftas…' },
      { t: 'Giliai ir greitai kvėpuoju', g: 0, p: 'Greitas kvėpavimas tik sustiprins svaigulį. Lėtai: 5 sekundes įkvėpk, 5 iškvėpk.' }] },
    { tipas: 'mitas', pies: 'panika', t: 'Pirmą kartą gyvenime skauda ir spaudžia krūtinę. Turbūt panika', tiesa: false, p: 'Nespėliok. Panikos ataka ir infarktas gali atrodyti vienodai. Pirmą kartą – 112. Geriau dešimt kartų be reikalo nei vieną per vėlai.' },
  ],
  siandien: 'Penkias minutes kvėpuok: 5 sekundes įkvėpk, 5 iškvėpk. Tinka autobuse ir eilėje.',
  issinesk: ['**Kūnas neskiria tigro nuo laiško.**', '**Kvėpavimas – pultelis:** 5 įkvėpti, 5 iškvėpti.', '**Panika dažniausiai praeina per 5–20 minučių.** Pirmą kartą skauda krūtinę – 112, ne „turbūt panika“.'],
  klausimai: [
    { k: 'Kuris stresas kenkia labiausiai?', v: ['Tas, kuris nesibaigia', 'Trumpas prieš egzaminą', 'Kiekvienas', 'Joks'], kodel: 'Trumpas sutelkia, ilgas sekina.' },
    { k: 'Kiek dažniausiai trunka panikos ataka?', v: ['5–20 minučių', '2–3 dienas', 'Kelias valandas', 'Kol išgeri vaistų'], kodel: 'Žinojimas, kad ji baigsis, jau padeda.' },
    { k: 'Kaip kvėpuoti, kai užplūsta stresas?', v: ['Lėtai: apie 5 sekundes įkvėpti ir 5 iškvėpti', 'Giliai ir greitai, kad gautum daugiau oro', 'Sulaikyti kvėpavimą kuo ilgiau', 'Tik pro burną, paviršutiniškai'], kodel: 'Greitas kvėpavimas svaigulį tik stiprina.' }],
  s: ['OS_STRESAS', 'HARVARD_STRESAS', 'NHS_KVEPAVIMAS', 'NHS_PANIKA', 'NIMH_PANIKA'],
},
{
  id: 'kunas-7', v: 'Bandelė ryte, drebulys vienuoliktą', min: 5, pies: 'cukruskreive',
  kabliukas: 'Kodėl po saldžių pusryčių norisi dar vienų pusryčių.',
  zingsniai: [
    { tipas: 'scena', pies: 'bandele', t: 'Pusryčiams – bandelė su glajumi ir saldi kava. 11 val. rankos dreba, kolega erzina vien tuo, kad kvėpuoja. Kodėl?', k: 'Kodėl?', v: [
      { t: 'Cukrus greitai pakilo ir greitai krito', g: 2, p: 'Taip gali nutikti. Greitas cukrus, daug insulino, ir po poros valandų jėgų nebėra. Kolega niekuo dėtas.' },
      { t: 'Suvalgiau per mažai, reikėjo imti dvi bandeles', g: 1, p: 'Kalorijų buvo gausu. Trūko to, kas lėtina: skaidulų ir baltymų.' },
      { t: 'Kolega tikrai erzina', g: 0, p: 'Gali būti ir tai. Bet pabandyk patikrinti po avižų.' }] },
    { tipas: 'aiskink', a: 'Insulinas – raktininkas', t: 'Pavalgei – cukraus kraujyje daugiau. Kasa išleidžia **insuliną**, jis atrakina ląsteles, ir cukrus įeina vidun.\nBet spynos kartais ima strigti: ląstelės į insuliną reaguoja vis prasčiau. Tai vadinama **atsparumu insulinui**, ir taip prasideda kelias į 2 tipo diabetą. Prie to prisideda antsvoris, mažai judėjimo, prastas miegas ir genai, o ne viena bandelė.' },
    { tipas: 'aiskink', pies: 'skaidulos', a: 'Skaidulos – kelininkai', t: 'Jų yra avižose, pupelėse, daržovėse, juodoje duonoje. Pačių skaidulų kūnas nesuskaldo, tad cukraus šuolio jos nesukelia, o pilvas ilgiau sotus.\nTikslas – **25 gramai** per dieną. Lėkštė avižų, obuolys ir puodelis pupelių beveik tiek ir duoda.' },
    { tipas: 'spek', pies: 'bandele', k: 'Kiek arbatinių šaukštelių pridėtinio cukraus per dieną PSO laiko viršutine riba?', min: 1, max: 40, zing: 1, ats: 12, vnt: 'šaukšt.', paklaida: 2, p: 'Apie 50 gramų, kartu su medumi ir sultimis. O dar geriau – perpus mažiau. Puslitris limonado vienu ypu sunaudoja beveik visą dienos limitą.' },
    { tipas: 'mitas', pies: 'skaidulos', t: 'Vaisiuose cukrus, tad jų reikia vengti kaip saldainių', tiesa: false, p: 'Obuolyje cukrus suvyniotas į skaidulas ir vandenį. Tris obuolius suvalgyti sunku, o jų sulčių stiklinę išgersi per dešimt sekundžių. Todėl obuolys – taip, sultys – retai.' },
  ],
  siandien: 'Prie šiandienos valgio pridėk vieną skaidulų dalyką: obuolį, pupelių ar juodos duonos riekę.',
  issinesk: ['**Greitai pakilęs cukrus gali greitai ir kristi.**', '**Skaidulos lėtina.** 25 gramai per dieną.', '**Obuolys, ne sultys.**'],
  klausimai: [
    { k: 'Ką daro insulinas?', v: ['Padeda cukrui iš kraujo patekti į ląsteles', 'Suskaldo cukrų dar skrandyje', 'Pakelia cukraus kiekį kraujyje', 'Paverčia riebalus raumenimis'], kodel: 'Jis kaip raktas ląstelės durims.' },
    { k: 'Kodėl obuolys geriau nei jo sultys?', v: ['Skaidulos lėtina cukrų ir sotina', 'Obuolyje cukraus visai nėra', 'Sultyse per daug vandens', 'Skirtumo nėra, vaisius tas pats'], kodel: 'Sultys – tai obuolys be stabdžių.' },
    { k: 'Kiek skaidulų per dieną siekti?', v: ['Bent 25 gramų', 'Bent 5 gramų', 'Bent 100 gramų', 'Kuo mažiau'], kodel: 'Avižos, pupelės, daržovės ir rupi duona.' }],
  s: ['OS_INSULINAS', 'CDC_INSULINAS', 'CDC_SKAIDULOS', 'PSO_MITYBA'],
},
{
  id: 'kunas-8', v: 'Kodėl pamiršti ir kaip nepamiršti', min: 5, pies: 'smegenys',
  kabliukas: 'Ši pamoka paaiškina, kodėl programėlė tave klausinėja.',
  zingsniai: [
    { tipas: 'scena', t: 'Rytoj svarbus pristatymas. Tekstą jau perskaitei tris kartus. Turi dar valandą.', v: [
      { t: 'Užverčiu ir bandau papasakoti mintinai', g: 2, p: 'Nemalonu, stringi – ir būtent tada įsimena. Tas užstrigimas ir yra mokymasis.' },
      { t: 'Perskaitau dar tris kartus, tik lėtai ir atidžiai', g: 1, p: 'Jausmas puikus: viskas pažįstama! Tik pažinti ir prisiminti – skirtingi raumenys.' },
      { t: 'Pabraukiu geltonai', g: 0, p: 'Gražu. Lapas įsimins, tu – ne.' }] },
    { tipas: 'spek', k: 'Vieni studentai skaitė tekstą vis iš naujo. Kiti skaitė mažiau, bet bandė prisiminti. Po savaitės skaitę prisiminė 40 %. O bandę?', min: 20, max: 100, zing: 1, ats: 61, vnt: '%', paklaida: 6, p: 'Skaitę perskaitė tekstą 14 kartų, bandę – vos tris ar keturis. Mažiau skaitymo, daugiau atminties. Beveik nesąžininga.' },
    { tipas: 'mitas', pies: 'smegenys', t: 'Jausmas „jau moku“ gali apgauti', tiesa: true, p: 'Tame pačiame tyrime po penkių minučių geriau pasirodė būtent skaitę. Jausmas matuoja šiandieną, o ne kitą savaitę.' },
    { tipas: 'aiskink', pies: 'kreiveA', a: 'Geriausia akimirka kartoti', t: '**Kai jau pradedi pamiršti.** Per anksti – tuščias darbas. Per vėlai – mokaisi iš naujo.\nTodėl tarpai ilgėja: rytoj, po kelių dienų, po kelių savaičių. Lygiai taip tave klausinėja ir ši programėlė.' },
    { tipas: 'daryk', pies: 'smegenys', a: 'Išbandyk su svetimu vardu', t: 'Šiandien sutiksi naują žmogų ar išgirsi naują vardą. Štai kaip jį išlaikyti.', kas: 'sarasas', v: ['Pasakyk vardą garsiai iškart: „Malonu, Rasa“', 'Po minutės prisimink mintyse, be raštelio', 'Prieš „iki“ pavartok dar kartą', 'Vakare prisimink: koks buvo vardas?'] },
  ],
  siandien: 'Užversk telefoną ir garsiai pasakyk tris dalykus, kuriuos šiandien sužinojai.',
  issinesk: ['**Bandyk prisiminti, ne perskaityti.**', '**„Pažįstama“ dar nereiškia „moku“.**', '**Kartok, kai pradedi pamiršti**: rytoj, po kelių dienų, po kelių savaičių.'],
  klausimai: [
    { k: 'Kas geriau įsimena ilgam?', v: ['Bandyti prisiminti užvertus knygą', 'Perskaityti dar kartą lėtai ir atidžiai', 'Pabraukti svarbiausias vietas spalvotai', 'Klausytis įrašo prieš miegą'], kodel: 'Po savaitės bandę prisiminti žinojo 61 %, skaitę – 40 %.' },
    { k: 'Kada geriausia kartoti?', v: ['Kai jau pradedi pamiršti', 'Iškart, kol dar šviežia galvoje', 'Kai viską seniai pamiršai', 'Naktį prieš egzaminą'], kodel: 'Pastanga prisiminti ir sustiprina atmintį.' },
    { k: 'Kodėl pakartotinis skaitymas apgauna?', v: ['Atpažinti tekstą – dar ne mokėti', 'Akys pavargsta, ir pradedi praleidinėti eilutes', 'Antrą kartą skaitai per greitai', 'Neapgauna, kartoti visada verta'], kodel: 'Pažinti matant ir prisiminti nematant – skirtingi dalykai.' }],
  s: ['ROEDIGER', 'CEPEDA'],
},
];

export const situacijos = [
{
  id: 'kunas-s1', v: 'Naktis prieš egzaminą', pamoka: 'kunas-8', pies: 'egzaminas', kabliukas: '23:10. Trys temos, vienas energetinis.',
  mazgai: {
    pradzia: { t: 'Egzaminas 9 ryto. Dabar 23:10. Trys temos dar neliestos. Šaldytuve – energetinis.', v: [
      { t: 'Viena svarbiausia tema, bandau prisiminti be užrašų, tada miegas', i: 'tema' }, { t: 'Energetinis ir visos trys iki ryto', i: 'energ' }, { t: 'Pusvalandis su telefonu, kad galva pailsėtų', i: 'telefonas' }] },
    energ: { t: '3:40. Skaitai tą patį sakinį šeštą kartą. Širdis daužosi, galva tuščia.', v: [{ t: 'Gana. Guluosi bent keturioms valandoms', i: 'vidutine' }, { t: 'Dar vienas energetinis', i: 'bloga' }] },
    tema: { t: '00:10. Papasakojai temą sienai, strigai du kartus, pasitikrinai. Akys merkiasi.', v: [
      { t: 'Žadintuvas 6:30, telefonas į virtuvę', i: 'rytas' }, { t: 'Dar truputį telefono, atsipalaiduoti', i: 'telefonas' }] },
    telefonas: { t: '1:35. Žinai viską apie delfinų miegą. Tavo egzaminas – istorija.', v: [{ t: 'Dabar tikrai miegu', i: 'vidutine' }] },
    rytas: { t: '6:30. Turi dvi valandas.', v: [{ t: 'Prisimenu vakarykštę temą be užrašų ir peržiūriu antrą', i: 'gera' }, { t: 'Greitai perbėgu akimis viską', i: 'vidutine2' }] },
    gera: { pabaiga: 'gera', t: 'Pasitaiko būtent ta tema, kurią pasakojai sienai. Siena būtų gavusi dešimt.', kodel: 'Prisiminimas + miegas. Naktį smegenys sutvarkė tai, dėl ko vakar kankinaisi.' },
    vidutine: { pabaiga: 'vidutine', t: 'Išlaikei. Bet nuo trečio klausimo galvoje – rūkas.', kodel: 'Neišsimiegojai – neįsiminei. Atminčiai reikia visos nakties.' },
    vidutine2: { pabaiga: 'vidutine', t: 'Viskas atrodė pažįstama. Kol nereikėjo parašyti.', kodel: '„Perbėgau akimis“ duoda jausmą, o ne atmintį. Penki klausimai sau būtų davę daugiau.' },
    bloga: { pabaiga: 'bloga', t: 'Egzamine rankos dreba, širdis lekia, o prezidentų pavardės susimaišė su ledynų pavadinimais.', kodel: 'Kofeinas nepakeičia miego, jis tik paslepia nuovargį. Iki pirmo sunkaus klausimo.' },
  },
},
{
  id: 'kunas-s2', v: 'Trečia diena su sloga', pamoka: 'kunas-2', pies: 'sloga', kabliukas: 'Žalia, bjauru ir rytoj svarbus susitikimas.',
  mazgai: {
    pradzia: { t: 'Sloga, 37,9 °C, laužo kaulus. Rytoj susitikimas. Kolegė siūlo: „Imk mano antibiotikų, man per dieną praėjo!“', v: [
      { t: '„Ačiū, ne.“ Rašau, kad dirbsiu iš namų', i: 'namie' }, { t: 'Imu, rytoj reikia būti geros formos', i: 'geria' }, { t: 'Išgeriu nuo karščio ir einu į susitikimą', i: 'susitikimas' }] },
    geria: { t: 'Kitą rytą sloga ta pati, o skrandyje – revoliucija.', v: [{ t: 'Nustoju ir skambinu šeimos gydytojui, pasakau, ką gėriau', i: 'vidutine' }, { t: 'Didinu dozę', i: 'bloga' }] },
    namie: { t: '38,2 °C. Rankoje vaistai nuo karščio.', v: [
      { t: 'Geriu daug vandens, ilsiuosi. Vaistai, jei tikrai bloga ar negaliu užmigti', i: 'laukia' }, { t: 'Numušu ir važiuoju į susitikimą', i: 'susitikimas' }] },
    susitikimas: { t: 'Dvi valandas buvai šaunuolis. Po trijų dienų serga pusė skyriaus.', v: [{ t: 'Pripažįstu ir lieku namie', i: 'vidutine2' }] },
    laukia: { t: 'Septinta diena. Buvo geriau, o dabar vėl 39 °C ir skauda krūtinę kvėpuojant.', v: [
      { t: 'Skambinu gydytojui šiandien', i: 'gera' }, { t: 'Dar palauksiu savaitę', i: 'bloga2' }] },
    gera: { pabaiga: 'gera', t: 'Gydytoja paklauso plaučius: prisidėjo bakterinis uždegimas. Štai **dabar** antibiotikai tinka, ir jie suveikia.', kodel: 'Žinojai skirtumą: virusui – laikas, o „buvo geriau ir vėl blogiau“ – gydytojui.' },
    vidutine: { pabaiga: 'vidutine', t: 'Pasveikai per tas pačias septynias dienas, tik su papildomu nuotykiu.', kodel: 'Kolegei „praėjo per dieną“ greičiausiai todėl, kad ir taip jau buvo pabaiga. Po to – ne dėl to.' },
    vidutine2: { pabaiga: 'vidutine', t: 'Pasveiksti savaitgalį. Skyrius serga iki kito mėnesio. Kava virtuvėje dabar geriama tyliai.', kodel: 'Vaistas numušė karštį, ne virusą. Jis važiavo į susitikimą kartu.' },
    bloga: { pabaiga: 'bloga', t: 'Virusui visiškai tas pats. O tavo žarnynas savaitę streikuoja.', kodel: 'Antibiotikas ne tam priešui. Žali snargliai – dar ne priežastis jį gerti.' },
    bloga2: { pabaiga: 'bloga', t: 'Atsiduri priimamajame su plaučių uždegimu.', kodel: 'Pagerėjo ir staiga vėl pablogėjo, sunku kvėpuoti – tai signalas skambinti tą pačią dieną.' },
  },
},
{
  id: 'kunas-s3', v: 'Pirma treniruotė po dvejų metų', pamoka: 'kunas-5', pies: 'stanga', kabliukas: 'Draugas sako: „Lengvai, tik pašilsim.“',
  mazgai: {
    pradzia: { t: 'Salė. Draugas krauna svorius sau ir „truputį mažiau“ tau. Dveji metai ant sofos.', v: [
      { t: '„Man pusę to. Ir tik dvi serijos“', i: 'lengvai' }, { t: 'Dar pasijuoks. Kraunam', i: 'sunkiai' }, { t: '„Darom viską, bet su tuščia štanga“', i: 'lengvai' }] },
    sunkiai: { t: 'Kitą rytą negali pakelti rankų ir išsivalyti dantų. Trečią dieną šlapimas tamsus kaip kola.', v: [
      { t: 'Skubiai pas gydytoją', i: 'vidutine' }, { t: 'Čia tik nuo treniruotės, praeis', i: 'bloga' }] },
    lengvai: { t: 'Po dviejų dienų kojos skauda, bet laiptai įveikiami. Kada kitas kartas?', v: [
      { t: 'Poryt, vėl lengvai, truputį daugiau', i: 'ritmas' }, { t: 'Kai visai nebeskaudės, gal po dviejų savaičių', i: 'vidutine2' }] },
    ritmas: { t: 'Trečia savaitė. Lyja, nenoriu.', v: [{ t: 'Susitariu su savim: tik dešimt minučių', i: 'gera' }, { t: 'Praleidžiu, tada dar kartą…', i: 'vidutine2' }] },
    gera: { pabaiga: 'gera', t: 'Po dešimties minučių jau nebenorėjai išeiti. Po trijų mėnesių laiptai į penktą aukštą – tik laiptai.', kodel: 'Pradėjai juokingai mažai ir nenutraukei. Įprotis laimi prieš didvyriškumą.' },
    vidutine: { pabaiga: 'vidutine', t: 'Raumenys buvo pažeisti tiek, kad kentėjo inkstai. Spėjai laiku.', kodel: 'Įprastas skausmas praeina per kelias dienas. Tamsus šlapimas ir didelis silpnumas po krūvio – jau ne skausmas, o skubus vizitas.' },
    vidutine2: { pabaiga: 'vidutine', t: 'Kojos jau ne tokios medinės, bet kiekvienas grįžimas – vėl pirma diena.', kodel: 'Prie skausmo raumenys pripranta greitai. O jėgos pratimams patariama bent du kartai per savaitę.' },
    bloga: { pabaiga: 'bloga', t: 'Ligoninė, lašinės ir savaitė lovoje.', kodel: 'Tamsus šlapimas po labai sunkaus krūvio gali reikšti rimtą raumenų irimą. Tai ne kantrybės klausimas.' },
  },
},
{
  id: 'kunas-s4', v: 'Prekybos centras, širdis daužosi', pamoka: 'kunas-6', pies: 'eile', kabliukas: 'Šviesa per ryški, oro per mažai, išėjimas per toli.',
  mazgai: {
    pradzia: { t: 'Eilė prie kasos. Staiga karšta, širdis daužosi, pirštai dilgčioja. Tai jau trečias kartas šiemet, gydytoja sakė: panikos ataka.', v: [
      { t: 'Mintyse: „Žinau, kas čia. Praeis“', i: 'zino' }, { t: 'Metu krepšį ir bėgu', i: 'bega' }, { t: 'Bandau giliai ir greitai prisikvėpuoti', i: 'svaigsta' }] },
    bega: { t: 'Lauke palengvėja. O galvoje: „Čia daugiau neisiu.“', v: [{ t: 'Pakvėpuoju ir grįžtu, kad ir penkioms minutėms', i: 'grizta' }, { t: 'Nuo šiol tik siunta į namus', i: 'bloga' }] },
    zino: { t: 'Banga kyla. Krūtinės nespaudžia, viskas lygiai kaip aną kartą. Bet galva vis tiek: „O jei šį kartą tikra?“', v: [
      { t: 'Lėtai iškvepiu, įvardiju penkis daiktus, kuriuos matau', i: 'banga' }, { t: 'Kvėpuoju kuo giliau ir greičiau', i: 'svaigsta' }] },
    svaigsta: { t: 'Svaigsta dar labiau. Kasininkė: „Jums bloga?“', v: [{ t: '„Panikos ataka. Pabūkit su manim minutę“', i: 'banga' }, { t: '„Viskas gerai“, ir bėgu', i: 'bega' }] },
    banga: { t: 'Aštuonios minutės. Pečiai nusileidžia. Eilė pajudėjo.', v: [{ t: 'Sumoku ir ramiai išeinu', i: 'gera' }] },
    grizta: { t: 'Vis dar neramu, bet jau pakenčiama.', v: [{ t: 'Nuperku bent pieno', i: 'gera2' }] },
    gera: { pabaiga: 'gera', t: 'Pienas šaldytuve. Smegenys gavo naują įrašą: „Buvo baisu, ir nieko nenutiko.“ Kitą kartą banga mažesnė.', kodel: 'Likai, kol banga praėjo. Taip galva pamažu išmoksta, kad parduotuvė – ne tigras. O jei atakos kartojasi, terapija čia labai padeda.' },
    bloga: { pabaiga: 'bloga', t: 'Po pusmečio nebevažiuoji nei autobusu, nei liftu. Pasaulis susitraukė iki buto.', kodel: 'Vengimas ramina šiandien ir augina baimę rytoj. Čia verta pasikalbėti su specialistu, ir kuo anksčiau, tuo lengviau.' },
    gera2: { pabaiga: 'gera', t: 'Pienas šaldytuve, krepšys surastas. Kasininkė tik linktelėjo: tokių dienų mato visokių. Kitą kartą banga mažesnė.', kodel: 'Sugrįžai tą pačią dieną. Taip galva neišmoksta, kad parduotuvė pavojinga. O jei atakos kartojasi, terapija čia labai padeda.' },
  },
},
];
