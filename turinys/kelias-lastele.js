// „Nuo ląstelės iki žmogaus“: 12 pamokų, kiekviena remiasi ankstesnėmis. Naujas žodis paaiškinamas ten, kur pasirodo pirmą kartą.
export const pamokos = [
{
  id: 'lastele-1', v: 'Mažiausias dalykas, kuris gyvas', min: 5, pies: 'z-lastele',
  kabliukas: 'Viską, ką šiandien nuveikei, padarė jos. Tu tik pasirašei.',
  zingsniai: [
    { tipas: 'aiskink', a: 'Nuo ko pradėsim', t: '**Ląstelė – mažiausias gyvas dalykas.** Mažesnių gyvų nebūna.\nAkmuo nieko nedaro. O ląstelė ima maistą, meta šiukšles, taiso save ir daro savo kopijas. Šitas kelias eis nuo vienos tokios iki viso žmogaus.' },
    { tipas: 'zaisk', kas: 'lastele', a: 'Apžiūrėk iš vidaus', t: 'Tai supaprastinta ląstelė. Paliesk visas keturias dalis.' },
    { tipas: 'scena', pies: 'z-lastele', t: 'Įsivaizduok ląstelę be membranos – tos sienos aplink. Kas nutiktų?', v: [
      { t: 'Ji nustotų būti: viskas išsimaišytų su aplinka', g: 2, p: 'Membrana ir yra riba tarp „aš“ ir „visa kita“. Per ją eina tik tai, ką praleidžia durys.' },
      { t: 'Nieko tokio, svarbiausia, kad branduolys sveikas', g: 1, p: 'Branduolys svarbus, bet nurodymai be sienų – kaip receptas, plaukiantis upe. Nėra virtuvės, nėra pietų.' },
      { t: 'Ji taptų greitesnė, nes niekas netrukdytų', g: 0, p: 'Trumpam gal ir taip. Labai trumpam.' }] },
    { tipas: 'mitas', pies: 'lastele', t: 'Nervo ląstelė gali turėti metro ilgio siūlą', tiesa: true, p: 'Gali. O raudonoji kraujo ląstelė – maždaug 8 tūkstantųjų milimetro blynelis. Darbas skirtingas, tad ir drabužiai skirtingi.' },
    { tipas: 'eile', pies: 'z-lastele', k: 'Sudėk nuo mažiausio iki didžiausio', v: ['Ribosoma', 'Branduolys', 'Ląstelė', 'Raumuo', 'Žmogus'], p: 'Dalys sudaro ląstelę, ląstelės – audinį ir organą, organai – tave. Kopėčios, kuriomis lipsim visą kelią.' },
  ],
  siandien: 'Pažiūrėk į savo ranką: viskas, ką matai, yra ląstelės arba jų pagaminta. Net nagai.',
  issinesk: ['**Ląstelė – mažiausias gyvas dalykas.**', '**Membrana** – siena su durimis, **branduolys** – nurodymai.', '**Mitochondrija** – elektrinė, **ribosoma** – surinkėja.'],
  klausimai: [
    { k: 'Kam ląstelei membrana?', v: ['Atskiria nuo aplinkos ir renkasi, ką įleisti', 'Saugo DNR ir skaito jos nurodymus kitoms dalims', 'Gamina energiją iš maisto', 'Laiko ląstelę šiltai'], kodel: 'Siena su durimis: be jos ląstelės tiesiog nebūtų.' },
    { k: 'Kur ląstelėje laikomi nurodymai?', v: ['Branduolyje', 'Membranoje', 'Ribosomose', 'Tarp ląstelių, skystyje'], kodel: 'Branduolys – archyvas. Iš jo ląstelė pasitikrina, ką ir kada gaminti.' },
    { k: 'Kas ląstelėje surenka naujas dalis pagal nurodymus?', v: ['Ribosomos', 'Branduolys', 'Membranos durys', 'Mitochondrijos'], kodel: 'Nurodymai ateina iš branduolio, o surinkinėja ribosomos.' }],
  s: ['OS_CB1', 'OS_CB3', 'OS_B4'],
},
{
  id: 'lastele-2', v: 'Kur dingsta bandelė', min: 5, pies: 'z-energija',
  kabliukas: 'Bandelė buvo. Bandelės nėra. O tu lipi laiptais.',
  zingsniai: [
    { tipas: 'aiskink', a: 'Ląstelei reikia pinigų', t: 'Praeitą kartą matei elektrinę – **mitochondriją**. Ji gamina **ATP**: mažas molekules, kuriose sukrauta energija. Jomis ląstelė moka už viską. Už judesį, už šilumą, už naują ląstelę.\nBandelė – tik popierinis banknotas. ATP – monetos, kurias priima visi automatai.' },
    { tipas: 'zaisk', kas: 'energija', a: 'Paleisk elektrinę', t: 'Pirma pabandyk tik su cukrumi. Paskui pridėk deguonies.' },
    { tipas: 'scena', pies: 'z-energija', t: 'Bėgi iš visų jėgų paskui autobusą. Kojos ima degti, kvėpuoji kaip garvežys. Kas vyksta?', v: [
      { t: 'Raumenims trūksta deguonies, jie dirba ir be jo', g: 2, p: 'Be deguonies iš cukraus išeina vos truputis ATP, užtat greitai. Todėl sprintas trumpas, o ne maratono ilgio.' },
      { t: 'Baigėsi cukrus, reikia skubiai suvalgyti šokoladą', g: 0, p: 'Cukraus raumenyse dar yra. Šiuo metu trūksta ne kuro, o oro jam sudeginti.' },
      { t: 'Kojos pavargo, ir tiek', g: 1, p: 'Pavargo, bet dėl ko? Dėl to, kad elektrinės nespėja, ir raumuo griebiasi atsarginio kelio.' }] },
    { tipas: 'mitas', pies: 'mitochondrija', t: 'Iškvepiamas anglies dioksidas – tai panaudotas maistas', tiesa: true, p: 'Cukruje yra anglies atomų. Ląstelė cukrų suskaido, ir anglis išeina su iškvepiamu dioksidu. Kai žmogus numeta svorio, didelė jo dalis tiesiog iškvepiama.' },
    { tipas: 'aiskink', pies: 'z-energija', a: 'O iš kur bandelė?', t: 'Augalai daro tą patį atbulai: iš **saulės šviesos**, vandens ir anglies dioksido pagamina cukrų, o deguonį paleidžia.\nTad visas tavo ATP kadaise buvo saulė. Tu esi šiek tiek pavėlavusi vasara.' },
  ],
  siandien: 'Kai pavalgysi, pagalvok: kvėpuoji ne šiaip sau, o tam, kad šitas maistas virstų energija.',
  issinesk: ['**ATP** – monetos, kuriomis ląstelė moka už viską.', '**Su deguonimi energijos daug**, be jo – vos lašelis.', '**Visa maisto energija** kadaise buvo saulės šviesa.'],
  klausimai: [
    { k: 'Kas yra ATP?', v: ['Molekulės su energija, kuriomis ląstelė moka už darbą', 'Cukraus rūšis, kurios daugiausia randama bandelėse', 'Ląstelės siena', 'Deguonies atsargos raumenyse'], kodel: 'Maistas – banknotas, ATP – monetos.' },
    { k: 'Kas nutinka, kai raumeniui trūksta deguonies?', v: ['Iš to paties cukraus gauna mažiau energijos', 'Jis iškart visai sustoja', 'Jis ima deginti kaulus, kad gautų cukraus', 'Iš to paties cukraus gauna daugiau energijos'], kodel: 'Dirba atsarginiu keliu: greitai, bet skurdžiai.' },
    { k: 'Iš kur energija bandelėje?', v: ['Iš saulės šviesos', 'Iš orkaitės karščio', 'Iš dirvos, kurioje augo kviečiai', 'Iš vandens'], kodel: 'Augalas šviesą paverčia cukrumi, o tu cukrų – ATP.' }],
  s: ['OS_CB42', 'OS_CB43', 'OS_CB44', 'OS_CB5', 'BMJ_RIEBALAI'],
},
{
  id: 'lastele-3', v: 'Knyga iš keturių raidžių', min: 5, pies: 'z-dnr',
  kabliukas: 'Trys milijardai raidžių, ir nė vieno kablelio.',
  zingsniai: [
    { tipas: 'aiskink', a: 'Atidarom branduolį', t: 'Pirmoje pamokoje branduolys buvo „nurodymai“. Dabar pažiūrim, kokiomis raidėmis jie parašyti.\n**DNR** – ilgas siūlas iš keturių rūšių cheminių grandžių. Jas trumpai žymim raidėmis **A, T, G, C**. Žmogaus knygoje jų apie 3 milijardus. Beveik kiekviena ląstelė turi savo egzempliorių.' },
    { tipas: 'zaisk', kas: 'dnr', a: 'Sudėk antrą pusę', t: 'Siūlai yra du, ir raidės kabinasi tik poromis. Kokiomis – paaiškės bandant.' },
    { tipas: 'mitas', pies: 'z-dnr', t: 'Dviejų nepažįstamų žmonių DNR sutampa daugiau nei 99 %', tiesa: true, p: 'Sutampa. Tu ir žmogus, kuris tave erzina eilėje, – beveik ta pati knyga su keliais kitokiais sakiniais.' },
    { tipas: 'scena', pies: 'z-dnr', t: 'Odos ląstelė dalijasi į dvi. Abiem reikia visos knygos. Kaip ją nukopijuoti?', v: [
      { t: 'Išskirti siūlus ir prie kiekvieno prikabinti poras', g: 2, p: 'Tą ką tik ir darei. Viena pusė visada pasako, kokia kita. Iš vienos knygos išeina dvi.' },
      { t: 'Perplėšti knygą per pusę: pusė vienai, pusė kitai ląstelei', g: 0, p: 'Tada nė viena nežinotų visko. Lyg receptas be antro puslapio: „kepk tol, kol…“' },
      { t: 'Parašyti naują iš atminties', g: 1, p: 'Kopijuoti reikia, bet ne iš atminties: senas siūlas pats yra šablonas.' }] },
    { tipas: 'aiskink', pies: 'z-dnr', a: 'Kas yra genas', t: 'Genas – **viena knygos vieta su vienu receptu**. Tokių receptų baltymams žmogus turi apie 20 tūkstančių.\nOdos ir smegenų ląstelė turi tą pačią knygą. Skiriasi tik tai, kuriuos puslapius skaito.' },
  ],
  siandien: 'Papasakok kam nors: jūsų DNR sutampa daugiau nei 99 %. Net jei dėl politikos nesutampa niekas.',
  issinesk: ['**DNR – keturios raidės**, ir kabinasi jos poromis: A su T, G su C.', '**Viena pusė pasako kitą.** Taip knyga kopijuojama.', '**Genas** – vieta knygoje su vienu receptu.'],
  klausimai: [
    { k: 'Kuri raidė DNR siūle kabinasi prie A?', v: ['T', 'G', 'C', 'Kita A'], kodel: 'A visada su T, G visada su C.' },
    { k: 'Kodėl DNR lengva nukopijuoti?', v: ['Viena pusė pasako, kokia turi būti kita', 'Ji trumpa, vos kelių tūkstančių raidžių', 'Branduolys ją prisimena', 'Kiekviena ląstelė ją gauna iš kraujo'], kodel: 'Raidės kabinasi tik savo poromis, tad senas siūlas yra šablonas.' },
    { k: 'Kas yra genas?', v: ['DNR vieta su receptu', 'Maža ląstelė, gyvenanti branduolio viduje', 'Viena DNR raidė', 'Visa žmogaus DNR kartu'], kodel: 'Knyga viena, receptų joje – tūkstančiai.' }],
  s: ['OS_CB91', 'ML_DNR', 'ML_GENAS'],
},
{
  id: 'lastele-4', v: 'Nuo recepto iki piršto', min: 5, pies: 'z-baltymai',
  kabliukas: 'Viena raidė ne vietoje – ir kraujo ląstelė keičia formą.',
  zingsniai: [
    { tipas: 'aiskink', a: 'Receptas dar ne pyragas', t: 'DNR – receptų knyga branduolyje. Pati ji nieko nedaro. Dirba **baltymai**: raumens siūlai, membranos durys, dauguma ląstelės įrankių.\nTad kelias toks: **DNR → kopija → baltymas**.' },
    { tipas: 'aiskink', pies: 'z-baltymai', a: 'Kopija kelionei', t: 'Knygos iš branduolio neišneša. Nurašo vieną receptą ant lapelio – jis vadinasi **RNR**. Raidės beveik tos pačios, tik vietoj T rašoma **U**.\nLapelis nukeliauja pas pažįstamą iš pirmos pamokos – **ribosomą**. Ji skaito po tris raides. Trys raidės – vienas karoliukas, vadinamas aminorūgštimi.' },
    { tipas: 'zaisk', kas: 'baltymai', a: 'Pabūk ribosoma', t: 'Surink grandinę, o paskui pakeisk vieną raidę.' },
    { tipas: 'spek', pies: 'z-baltymai', k: 'Kiek skirtingų karoliukų (aminorūgščių) užtenka visiems tavo baltymams?', min: 4, max: 200, zing: 1, ats: 20, vnt: '', paklaida: 8, p: 'Kaip abėcėlė: raidžių nedaug, o knygų – kiek nori. Skiriasi tik eilė ir ilgis.' },
    { tipas: 'scena', pies: 'z-grandine', t: 'Grandinė surinkta. Ji susilanksto į tam tikrą formą. Kam ta forma reikalinga?', v: [
      { t: 'Nuo formos priklauso, ką baltymas gali daryti', g: 2, p: 'Kaip raktas: tas pats metalas, kitaip išlankstytas, durų neatrakina. Šitą mintį pasidėk, jos prireiks septintoje ir aštuntoje pamokoje.' },
      { t: 'Kad užimtų mažiau vietos ankštoje ląstelėje', g: 1, p: 'Vietos irgi sutaupo. Bet svarbiausia, kad susilanksčius atsiranda „dantukai“, kuriais jis prie ko nors tinka.' },
      { t: 'Niekam, susivėlė atsitiktinai, kaip laidas kišenėje', g: 0, p: 'Laidas kaskart susivelia kitaip. O baltymo karoliukų eilė pasako, kur lenktis.' }] },
  ],
  siandien: 'Valgai kiaušinį? Žarnynas jo baltymus išardys į karoliukus, o ląstelės suvers iš jų tavuosius.',
  issinesk: ['**DNR → kopija (RNR) → baltymas.**', '**Trys raidės – vienas karoliukas.** Skirtingų karoliukų – 20.', '**Baltymo forma – tai jo darbas.** Kaip rakto.'],
  klausimai: [
    { k: 'Kokia tvarka iš geno atsiranda baltymas?', v: ['DNR → RNR kopija → baltymas', 'Baltymas → DNR → RNR kopija', 'RNR kopija → cukrus → DNR', 'DNR iškart virsta baltymu'], kodel: 'Knyga lieka branduolyje, į darbą keliauja nurašas.' },
    { k: 'Kiek raidžių reikia vienai aminorūgščiai užrašyti?', v: ['Trijų', 'Vienos', 'Keturių, po vieną kiekvienos rūšies', 'Dvidešimties'], kodel: 'Ribosoma skaito po tris.' },
    { k: 'Kodėl baltymui svarbi forma?', v: ['Pagal ją jis prie ko nors tinka, kaip raktas', 'Tik taip jis telpa branduolyje šalia DNR siūlų', 'Nuo jos priklauso jo spalva', 'Ji nesvarbi, svarbus tik dydis'], kodel: 'Pakeisk formą – ir raktas durų neberakina.' }],
  s: ['OS_CB2', 'OS_CB93', 'OS_CB94'],
},
{
  id: 'lastele-5', v: 'Laidas nuo piršto iki galvos', min: 5, pies: 'z-nervas',
  kabliukas: 'Patrauki ranką nuo puodo anksčiau, nei spėji pasakyti „oi“.',
  zingsniai: [
    { tipas: 'scena', pies: 'keptuve', t: 'Pirštas prisilietė prie karšto puodo. Kaip apie tai sužino ranka?', v: [
      { t: 'Signalas nubėga ilga ląstele, kaip laidu', g: 2, p: 'Ląstelė, kuri tuo užsiima, vadinasi **neuronas**. Turi kūną, kaip visos, ir ilgą siūlą, kaip niekas kitas.' },
      { t: 'Karštis pats nukeliauja per kraują iki smegenų', g: 0, p: 'Kol nukeliautų, pirštas jau būtų pietūs. Reikia ko nors gerokai greitesnio.' },
      { t: 'Pirštas nusprendžia pats', g: 1, p: 'Arti! Patraukti ranką nugaros smegenys liepia dar nesulaukusios galvos. Bet signalas vis tiek turi iki jų nubėgti.' }] },
    { tipas: 'aiskink', pies: 'z-nervas', a: 'Durys, kurios šauna', t: 'Atsimeni membraną su durimis? Neurono membranoje jos ypatingos: įleidžia **jonus** – daleles su elektros krūviu. Todėl signalas ir yra elektrinis. Atsidaro vienos, nuo jų – kaimyninės, ir taip iki galo. Kaip banga stadione.\nO durys – tai baltymai iš praeitos pamokos.' },
    { tipas: 'zaisk', kas: 'nervas', a: 'Rask slenkstį', t: 'Dirgink neuroną trimis stiprumais.' },
    { tipas: 'mitas', pies: 'z-nervas', t: 'Kuo stipriau skauda, tuo didesnis nervo signalas', tiesa: false, p: 'Signalas visada vienodas: **viskas arba nieko**. Kai skauda smarkiau, jų tiesiog daugiau ir dažniau.' },
    { tipas: 'aiskink', pies: 'z-smegenys', a: 'Tarpelis gale', t: 'Laidas baigiasi, bet iki kitos ląstelės lieka mažytis tarpas. Tokia jungtis vadinasi **sinapsė**. Elektra tarpo paprastai neperšoka. Todėl neuronas išbarsto **chemines žinutes**, o kitas jas pagauna savo baltymais.\nElektra, chemija, vėl elektra. Taip ir galvoji.' },
  ],
  siandien: 'Pagnybk sau švelniai, paskui stipriau. Signalas tas pats, tik jų daugiau.',
  issinesk: ['**Neuronas** – ląstelė su ilgu siūlu, kuriuo bėga signalas.', '**Viskas arba nieko.** Stiprumą rodo dažnis.', '**Sinapsė** – neuronų jungtis: per jos tarpelį žinutę perneša chemija.'],
  klausimai: [
    { k: 'Kaip smegenys supranta, kad skauda smarkiau?', v: ['Signalai ateina dažniau', 'Kiekvienas signalas būna didesnis ir ilgesnis', 'Signalas ateina kitu nervu', 'Signalas būna karštesnis'], kodel: 'Vienas signalas visada vienodas – viskas arba nieko.' },
    { k: 'Kas yra sinapsė?', v: ['Jungtis tarp dviejų neuronų', 'Ilgas neurono siūlas, kuriuo bėga signalas', 'Neurono branduolys', 'Skausmo rūšis'], kodel: 'Per ją žinutė keliauja nebe elektra, o chemija.' },
    { k: 'Kas atidaro kelią signalui neurono membranoje?', v: ['Baltymai-durys, įleidžiantys jonus', 'Raudonosios kraujo ląstelės, atnešančios deguonį', 'Šiluma iš raumenų', 'DNR kopijos'], kodel: 'Vienos durys atidaro kitas, kaip banga stadione.' }],
  s: ['OS_CB166', 'OS_AP124', 'OS_AP125', 'OS_B361'],
},
{
  id: 'lastele-6', v: 'Kurjeris be branduolio', min: 5, pies: 'z-kraujas',
  kabliukas: 'Išmetė viską, kas savo, kad tilptų daugiau svetimo krovinio.',
  zingsniai: [
    { tipas: 'aiskink', a: 'Kaip deguonis pasiekia elektrines', t: 'Antroje pamokoje mitochondrijoms reikėjo deguonies. Plaučiai – krūtinėje, o raumuo – blauzdoje. Kas neša?\n**Eritrocitas** – raudonoji kraujo ląstelė. Pilna baltymo **hemoglobino**, kuris plaučiuose deguonį pagriebia, o raumenyje paleidžia.' },
    { tipas: 'zaisk', kas: 'kraujas', a: 'Važiuok kartu', t: 'Apsuk visą ratą: keturios stotelės.' },
    { tipas: 'mitas', pies: 'z-kraujas', t: 'Eritrocitas turi branduolį, kaip visos ląstelės', tiesa: false, p: 'Subrendęs jį išmeta – daugiau vietos hemoglobinui. Užtat ir taisytis negali: gyvena apie **120 dienų**, tada pakeičiamas nauju.' },
    { tipas: 'scena', pies: 'z-kraujas', t: 'Žmogui trūksta geležies. Jis nuolat pavargęs, ant laiptų dūsta. Kodėl?', v: [
      { t: 'Mažiau hemoglobino – mažiau deguonies raumenims', g: 2, p: 'Geležis hemoglobine ir laiko deguonį. Deguonies plaučiuose pilna, tik trūksta kam jį nuvežti.' },
      { t: 'Susitraukė plaučiai, tad įkvepiama mažiau oro', g: 0, p: 'Plaučiai sveiki. Bėda ne durys, o kurjeriai.' },
      { t: 'Turbūt per mažai miega', g: 1, p: 'Gali būti ir tai. Bet jei nuovargis ilgas, paprastas kraujo tyrimas atsako greičiau už spėliones.' }] },
    { tipas: 'aiskink', pies: 'sirdisP', a: 'Kraujas neša ne tik deguonį', t: 'Tame pačiame skystyje plaukia cukrus iš žarnyno, šiukšlės į inkstus, anglies dioksidas į plaučius, šiluma ir **žinutės** iš vieno organo kitam.\nTaigi kraujas – ir greitkelis, ir paštas. Pašto prireiks aštuntoje pamokoje.' },
  ],
  siandien: 'Paspausk nagą, kol pabals, ir paleisk. Per porą sekundžių parausta: grįžo eritrocitai.',
  issinesk: ['**Eritrocitas** veža deguonį iš plaučių į raumenis.', '**Hemoglobinas** – baltymas, kuris deguonį laiko.', '**Kraujas – greitkelis ir paštas:** cukrus, šiukšlės, žinutės.'],
  klausimai: [
    { k: 'Kam eritrocitui hemoglobinas?', v: ['Deguoniui pagriebti ir nunešti', 'Bakterijoms atpažinti ir sunaikinti', 'Kraujui krešėti', 'Naujoms ląstelėms gaminti'], kodel: 'Plaučiuose pagriebia, raumenyje paleidžia.' },
    { k: 'Kodėl eritrocitas gyvena tik apie 120 dienų?', v: ['Neturi branduolio, tad nepasitaiso', 'Jį greitai suėda imuninės ląstelės, nes laiko svetimu', 'Baigiasi deguonis', 'Jis išplaunamas su prakaitu'], kodel: 'Branduolį išmetė dėl krovinio, o be nurodymų naujų dalių nepasigaminsi.' },
    { k: 'Kur kraujas pasiima deguonies?', v: ['Plaučiuose', 'Širdyje', 'Raumenyse', 'Kepenyse'], kodel: 'Širdis tik stumia. Krauna plaučiai, iškrauna raumenys.' }],
  s: ['OS_AP183', 'OS_SIRDIS', 'OS_CB42'],
},
{
  id: 'lastele-7', v: 'Kaip kūnas atpažįsta svetimus', min: 5, pies: 'z-imunitetas',
  kabliukas: 'Viduje gyvena kariuomenė, kuri prisimena veidus.',
  zingsniai: [
    { tipas: 'aiskink', a: 'Tuo pačiu keliu – sargyba', t: 'Įsibrovėliai būna dvejopi. **Bakterija** – savarankiška ląstelė. **Virusas** – ne ląstelė, tik svetimas receptas, kurį nukopijuoja tavo ląstelės.\nBet krauju keliauja ne tik kurjeriai. Yra ir **baltosios kraujo ląstelės** – sargyba.\nPirmieji sureaguoja rajūnai: apsupa bet ką įtartino ir tiesiog **suėda**. Greitai, bet be didelio subtilumo.' },
    { tipas: 'aiskink', pies: 'z-imunitetas', a: 'Specialistai ir jų raktai', t: 'Tada ateina specialistai. Dalis jų gamina **antikūnus** – baltymus, kurių forma tinka tik vienam įsibrovėlio ženklui.\nPrisimeni ketvirtą pamoką: baltymo forma – tai jo darbas. Čia ji gaudo.' },
    { tipas: 'zaisk', kas: 'imunitetas', a: 'Rask tinkamą raktą', t: 'Raudonas – įsibrovėlis. Parink antikūną pagal ženklo formą.' },
    { tipas: 'scena', pies: 'z-imunitetas', t: 'Vaikystėje persirgai vėjaraupiais. Po dvidešimties metų sergantis vaikas čiaudi tau į veidą. Kas nutinka?', v: [
      { t: 'Atminties ląstelės atpažįsta ir greitai sutvarko', g: 2, p: 'Dalis specialistų po pirmos kovos liko budėti. Antrą kartą atsakas greitas ir stiprus, dažniausiai net nepajunti.' },
      { t: 'Viskas iš pradžių: antikūnų juk seniai nebėra', g: 1, p: 'Antikūnų gali būti ir mažai. Bet ląstelės, kurios moka juos gaminti, išliko.' },
      { t: 'Sergi sunkiau, nes imunitetas jau pavargo nuo pirmo karto', g: 0, p: 'Ne pavargo, o išmoko. Tai ir yra visa skiepų idėja: parodyti įsibrovėlio ženklą be ligos, o atminties ląstelės lieka.' }] },
    { tipas: 'mitas', pies: 'karstis', t: 'Kai sergi, karštį sukelia tavo paties kūnas, o ne virusas', tiesa: true, p: 'Temperatūrą pakelia kūnas: daugeliui virusų šilčiau – blogiau. Nemalonu, bet tai gynyba.' },
  ],
  siandien: 'Pasitikrink, kada paskutinį kartą skiepijaisi nuo stabligės. Atminčiai kartais reikia priminti.',
  issinesk: ['**Rajūnai** ėda bet ką įtartino, **antikūnai** kimba prie vieno ženklo.', '**Atminties ląstelės** antrą kartą atsako greitai.', '**Skiepas** – treniruotė be tikro karo.'],
  klausimai: [
    { k: 'Kas yra antikūnas?', v: ['Baltymas, kimbantis prie vieno konkretaus ženklo', 'Ląstelė, kuri suėda visus įsibrovėlius iš eilės', 'Silpnas virusas', 'Vaistas nuo bakterijų'], kodel: 'Forma tinka vienam ženklui, kaip raktas vienai spynai.' },
    { k: 'Kodėl antrą kartą ta pačia liga dažnai nesergi?', v: ['Liko atminties ląstelių', 'Virusas tavęs bijo ir renkasi kitus žmones', 'Kraujas būna tirštesnis', 'Kūnas nuolat laiko aukštesnę temperatūrą'], kodel: 'Jos budi ir, pamačiusios pažįstamą ženklą, puola iškart.' },
    { k: 'Ką daro skiepas?', v: ['Parodo ženklą be tikros ligos', 'Pats ieško ir naikina virusus kraujyje', 'Sustiprina kraują', 'Pakeičia tavo DNR'], kodel: 'Imunitetas pasitreniruoja ir pasilieka atminties ląstelių.' }],
  s: ['OS_CB172', 'OS_CB173', 'ML_KARSTIS'],
},
{
  id: 'lastele-8', v: 'Laiškai, plaukiantys krauju', min: 6, pies: 'z-hormonai',
  kabliukas: 'Vienas lašas – ir visas kūnas gauna tą patį laišką.',
  zingsniai: [
    { tipas: 'aiskink', a: 'Du būdai pasakyti', t: 'Penktoje pamokoje buvo **nervas**: laidas, žinutė vienam adresui, akimirksniu.\nYra ir kitas būdas – **hormonas**. Cheminis laiškas, įmestas į kraują. Lėčiau, užtat pasiekia **visus** ir veikia ilgiau.' },
    { tipas: 'aiskink', pies: 'z-imunitetas', a: 'Kas laišką perskaito', t: 'Laiškus rašo **liaukos** – organai, kurie gamina ir išleidžia tam tikras medžiagas. Viena jų – **kasa**, už skrandžio. Laiškas praplaukia pro visas ląsteles, bet atsiliepia tik tos, kurios turi **receptorių** – baltymą, dažniausiai membranoje, prie kurio tas hormonas tinka.\nVėl ta pati mintis: forma, raktas, spyna. Nėra spynos – laiškas praplaukia pro šalį.' },
    { tipas: 'zaisk', kas: 'hormonai', a: 'Pabandyk išmušti cukrų iš vėžių', t: 'Žalia juosta – kiek cukraus kraujyje turi būti. Suvalgyk, pabėk ir žiūrėk, kas jį grąžina.' },
    { tipas: 'aiskink', pies: 'z-hormonai', a: 'Termostatas tavyje', t: 'Per karšta – šildymas išsijungia, per šalta – įsijungia. Kūnas daro tą patį: cukraus daug – kasa išleidžia **insuliną**, ir ląstelės atidaro cukrui duris. Mažai – kasa išleidžia **gliukagoną**, ir kepenys paleidžia pasidėtą cukrų.\nKai pasekmė pati sustabdo priežastį, tai vadinama **neigiamu grįžtamuoju ryšiu**. Vienas svarbiausių triukų visoje biologijoje.' },
    { tipas: 'scena', pies: 'z-hormonai', t: 'Žmogus serga 1 tipo diabetu: jo kasa insulino beveik nebegamina. Ką tik suvalgė pietus. Kas bus?', v: [
      { t: 'Cukrus liks kraujyje, o daug ląstelių badaus', g: 2, p: 'Keista padėtis: aplink pilna maisto, o durys užrakintos. Todėl insuliną tenka susileisti – kaip rakto atsarginę kopiją.' },
      { t: 'Cukrus nukris, nes nėra kam jo pakelti', g: 0, p: 'Atvirkščiai. Insulinas cukrų **nuleidžia**. Nėra jo – cukrus kyla.' },
      { t: 'Nieko, gliukagonas perims insulino darbą', g: 1, p: 'Protingas spėjimas, bet jis traukia į kitą pusę: cukrų didina. Dvi virvės, dvi kryptys.' }] },
    { tipas: 'eile', pies: 'z-hormonai', k: 'Suvalgai bandelę. Kas po ko?', v: ['Cukraus kraujyje padaugėja', 'Kasa išleidžia insuliną į kraują', 'Insulinas prilimpa prie receptorių', 'Ląstelės atidaro duris cukrui', 'Cukraus sumažėja, insulino irgi'], p: 'Cukraus sumažėjo – kasa insulino nebeleidžia. Pasekmė sustabdė priežastį: štai ir ratas.' },
  ],
  siandien: 'Po sotaus valgio pavaikščiok dešimt minučių: dirbantys raumenys cukraus irgi pasiima.',
  issinesk: ['**Nervas** – skambutis vienam, **hormonas** – laiškas visiems.', '**Atsiliepia tik tas, kas turi receptorių.**', '**Insulinas** cukrų nuleidžia, **gliukagonas** pakelia. Kaip termostatas.'],
  klausimai: [
    { k: 'Kuo hormonas skiriasi nuo nervo signalo?', v: ['Keliauja krauju, lėčiau, bet pasiekia visus', 'Keliauja laidu ir pasiekia tik vieną raumenį ar liauką', 'Veikia tik miegant', 'Jis greitesnis'], kodel: 'Nervas – skambutis, hormonas – laiškas visam miestui.' },
    { k: 'Kodėl į hormoną atsiliepia ne visos ląstelės?', v: ['Ne visos turi jam tinkamą receptorių', 'Hormonas nuplaukia tik iki artimiausio organo', 'Kitos tuo metu miega', 'Kitos jį suvirškina'], kodel: 'Nėra spynos – raktas praplaukia pro šalį.' },
    { k: 'Ką daro insulinas?', v: ['Įleidžia cukrų į ląsteles', 'Pakelia cukraus kiekį kraujyje tarp valgymų', 'Skaido riebalus žarnyne', 'Neša deguonį'], kodel: 'Todėl po valgio cukrus kraujyje vėl nukrinta.' }],
  s: ['OS_CB164', 'OS_INSULINAS'],
},
{
  id: 'lastele-9', v: 'Kaip atsiranda prisiminimas', min: 5, pies: 'z-smegenys',
  kabliukas: 'Po šitos pamokos tavo galva bus fiziškai kitokia. Truputį.',
  zingsniai: [
    { tipas: 'spek', pies: 'smegenys', k: 'Kiek procentų tavo energijos ramybėje suvalgo smegenys?', min: 1, max: 60, zing: 1, ats: 20, vnt: '%', paklaida: 6, p: 'O sveria vos apie 2 % kūno. Jose apie 86 milijardai neuronų, ir visiems reikia ATP.' },
    { tipas: 'aiskink', pies: 'z-smegenys', a: 'Žinios gyvena jungtyse', t: 'Penktoje pamokoje tarp neuronų buvo **sinapsė** – jungtis, kurios tarpelį peršoka cheminė žinutė.\nPasirodo, jungtys nevienodos. Kuo dažniau per tokią eina signalas, tuo **lengviau praeina kitas**. Mokytis – reiškia keisti jungtis: vienas stiprinti, kitas silpninti.' },
    { tipas: 'zaisk', kas: 'smegenys', a: 'Nutiesk kelią', t: 'Sujunk „sireną“ su „slėpkis“. O paskui pažiūrėk, ką daro mėnuo be kartojimo.' },
    { tipas: 'scena', pies: 'z-smegenys', t: 'Rytoj egzaminas. Turi tris valandas. Kaip jas panaudosi?', v: [
      { t: 'Užverčiu ir bandau atsiminti, pasitikrinu, kartoju', g: 2, p: 'Kai traukiesi atsakymą iš galvos, signalas bėga tuo pačiu keliu, kuriuo reikės rytoj. O kai tik skaitai, bėga akys.' },
      { t: 'Perskaitau viską tris kartus su spalvotu žymekliu rankoje', g: 1, p: 'Atrodo pažįstama, bet pažįstama – dar ne „moku“. Bent paskutinę valandą užversk.' },
      { t: 'Nemiegu visą naktį ir kalu', g: 0, p: 'Miegant smegenys sutvarko, ką išmokai. Be miego žinias pili į kiaurą kibirą.' }] },
    { tipas: 'mitas', pies: 'smegenys', t: 'Smegenys ir siunčia hormonus, ir pačios jų klauso', tiesa: true, p: 'Išsigandai – streso hormonas keičia ir tai, ką įsidėmėsi. Abu ryšio būdai iš penktos ir aštuntos pamokų dirba kartu.' },
  ],
  siandien: 'Prieš miegą be telefono prisimink tris dalykus iš šios dienos. Tai pirmas takelis. Rytoj pakartok.',
  issinesk: ['**Mokytis** – keisti jungtis tarp neuronų.', '**Traukti iš galvos** veikia geriau, nei skaityti dar kartą.', '**Nenaudojama jungtis silpsta** – todėl čia ir kartojam.'],
  klausimai: [
    { k: 'Kas pasikeičia smegenyse, kai ko nors išmoksti?', v: ['Sustiprėja jungtys tarp neuronų', 'Atsiranda daug naujų neuronų, po vieną kiekvienai minčiai', 'Pailgėja nervai rankose', 'Padaugėja kraujo galvoje'], kodel: 'Dažnai naudojama sinapsė signalą praleidžia lengviau.' },
    { k: 'Kuris mokymosi būdas stipriausias?', v: ['Užversti ir bandyti atsiminti', 'Skaityti tą patį kelis kartus iš eilės', 'Pabraukti svarbiausias vietas', 'Klausytis miegant'], kodel: 'Signalas turi nubėgti tuo keliu, kuriuo reikės vėliau.' },
    { k: 'Kiek kūno energijos ramybėje sunaudoja smegenys?', v: ['Apie penktadalį', 'Apie pusę', 'Apie vieną šimtąją dalį', 'Beveik visą'], kodel: 'O sveria tik apie 2 % kūno.' }],
  s: ['SMEGENU_NEURONAI', 'OS_B352', 'OS_CB166'],
},
{
  id: 'lastele-10', v: 'Pusė mamos, pusė tėčio', min: 5, pies: 'z-dauginimasis',
  kabliukas: 'Kad atsirastum būtent tu, reikėjo laimėti nepadoriai didelę loteriją.',
  zingsniai: [
    { tipas: 'aiskink', a: 'Knyga supakuota į tomus', t: 'DNR branduolyje ne palaida: ji suvyniota į **chromosomas**. Jų 46 – tai **23 poros**. Iš kiekvienos poros vieną gavai iš mamos, kitą iš tėčio.\nTad beveik kiekvieną receptą turi dviem egzemplioriais: kartais vienodais, kartais ne.' },
    { tipas: 'scena', pies: 'z-dauginimasis', t: 'Paprasta ląstelė turi 46 chromosomas. Kiek jų turi būti kiaušialąstėje ir spermatozoide?', v: [
      { t: 'Po 23: susidėjus vėl išeis 46', g: 2, p: 'Lytinės ląstelės gauna tik po vieną iš kiekvienos poros. Pusė plius pusė – vėl visa knyga.' },
      { t: 'Po 46, kaip ir visose kitose kūno ląstelėse', g: 0, p: 'Tada vaikas turėtų 92, anūkas 184… Po dešimties kartų knyga nebetilptų į namą.' },
      { t: 'Kiaušialąstėje 46, spermatozoide – nė vienos', g: 1, p: 'Suma teisinga! Bet tada visi vaikai būtų vien mamos kopijos.' }] },
    { tipas: 'zaisk', kas: 'dauginimasis', a: 'Sudėk vaiko rinkinį', t: 'Dėl aiškumo – tik keturios poros. Išbandyk bent tris kartus su tais pačiais tėvais.' },
    { tipas: 'mitas', pies: 'z-dauginimasis', t: 'Ar gims berniukas, ar mergaitė, priklauso nuo mamos', tiesa: false, p: 'Lytį paprastai lemia viena iš 23 porų: jos chromosomos vadinamos X ir Y. Mama visada duoda X, o tėtis – X arba Y: su X dažniausiai gimsta mergaitė, su Y – berniukas. Kiek karalienių be reikalo dėl to kaltinta.' },
    { tipas: 'aiskink', pies: 'z-lastele', a: 'Viena ląstelė', t: 'Dvi pusės susitinka, ir atsiranda **viena ląstelė** su visa knyga. Ji dalijasi: 2, 4, 8… Vienos ląstelės ima skaityti raumens puslapius, kitos – nervo.\nKnyga beveik visose ta pati. Taip iš vieno taško išeina žmogus.' },
  ],
  siandien: 'Pažiūrėk į brolį, sesę ar senelių nuotrauką ir rask vieną bruožą, kurį „ištraukei“ ir tu.',
  issinesk: ['**23 poros:** pusė iš mamos, pusė iš tėčio.', '**Lytinė ląstelė** turi tik pusę – po vieną iš poros.', '**Tie patys tėvai, bet kaskart kitas rinkinys.**'],
  klausimai: [
    { k: 'Kiek chromosomų yra kiaušialąstėje?', v: ['23', '46', '92', '2'], kodel: 'Po vieną iš kiekvienos poros. Su spermatozoidu vėl išeis 46.' },
    { k: 'Kodėl broliai ir seserys skirtingi, nors tėvai tie patys?', v: ['Kaskart iš porų patenka kitas rinkinys', 'Tėvų DNR su metais pasikeičia beveik iš pagrindų', 'Pirmas vaikas gauna geriausius genus', 'Dėl skirtingo maisto'], kodel: 'Vien iš vieno žmogaus – daugiau nei 8 milijonai galimų rinkinių.' },
    { k: 'Nuo ko prasideda žmogus?', v: ['Nuo vienos ląstelės', 'Nuo mažo kraujo lašo', 'Nuo dviejų ląstelių, kurios taip ir lieka atskiros', 'Nuo smegenų, prie kurių priauga kūnas'], kodel: 'Dvi pusės susilieja į vieną, ir ji ima dalytis.' }],
  s: ['OS_CB72', 'OS_CB183', 'GENOME_Y'],
},
{
  id: 'lastele-11', v: 'Klaida, kuri pravertė', min: 5, pies: 'z-evoliucija',
  kabliukas: 'Niekas nieko nesumanė. Ir vis tiek išėjo tu.',
  zingsniai: [
    { tipas: 'aiskink', a: 'Kopijuotojai suklysta', t: 'Trečioje pamokoje DNR kopijavosi poromis. Labai tiksliai, bet ne tobulai: kartais raidė pasikeičia. Tai **mutacija**.\nKetvirtoje matei, ką gali viena raidė. Dažniausiai – nieko. Kartais pakenkia. O retkarčiais **praverčia**.' },
    { tipas: 'zaisk', kas: 'evoliucija', a: 'Duok antibiotiko', t: '**Evoliucija** – kai iš kartos į kartą kinta, kokių savybių grupėje daugiau. Bakterijos dauginasi greitai, tad ją pamatysi per vieną gydymą.' },
    { tipas: 'scena', pies: 'z-evoliucija', t: 'Kodėl po antibiotikų liko daugiausia atsparių bakterijų?', v: [
      { t: 'Kitos žuvo, o šitos paliko palikuonių', g: 2, p: 'Tai ir yra **natūrali atranka**. Skirtumai jau buvo, aplinka tik išrinko, kas liks.' },
      { t: 'Bakterijos pajuto vaistą ir prisitaikė tyčia', g: 0, p: 'Taip norisi galvoti, bet bakterija nieko neplanuoja. Atsparumas jau buvo: iš atsitiktinės klaidos arba su kitos bakterijos genu.' },
      { t: 'Vaistas jas užgrūdino, kaip sportas raumenis', g: 1, p: 'Panašiai skamba, bet raumuo keičiasi per gyvenimą, o čia keičiasi **kas gyvena toliau**.' }] },
    { tipas: 'mitas', pies: 'z-evoliucija', t: 'Žmogus kilo iš šimpanzės', tiesa: false, p: 'Šimpanzė – ne prosenelė, o artimiausia gyva pusseserė, kartu su bonobu. Turėjom bendrą protėvį, o tada kiekvienas nuėjom savo keliu.' },
    { tipas: 'aiskink', pies: 'antibiotikai', a: 'Tau tai praktiška', t: 'Kuo dažniau antibiotikai geriami be reikalo, tuo dažniau atrenkamos atsparios bakterijos. Antibiotikas gadina bakterijos dalis, o virusas tokių neturi – jis juk ne ląstelė. Todėl **nuo viruso jie neveikia visai.**\nTad geri tik paskirtus ir taip, kaip paskirta. Likučių stalčiuje „kitam kartui“ nelaikyk.' },
  ],
  siandien: 'Patikrink vaistų stalčių: ar neguli antibiotikų likučių? Juos priima vaistinė.',
  issinesk: ['**Mutacija** – DNR pasikeitimas. Dažniausiai jo nė nepajunti.', '**Natūrali atranka:** kas išgyvena ir susilaukia vaikų, to savybių daugėja.', '**Niekas neprisitaiko tyčia.** Aplinka tik išrenka.'],
  klausimai: [
    { k: 'Kaip bakterijos tampa atsparios antibiotikams?', v: ['Išgyvena jau atsparios ir pasidaugina', 'Pajunta vaistą ir tyčia pakeičia savo DNR', 'Vaistas jas užgrūdina', 'Žmogaus kūnas pripranta prie vaisto'], kodel: 'Skirtumai buvo iš anksčiau, vaistas tik atrinko.' },
    { k: 'Kas yra mutacija?', v: ['DNR raidžių pasikeitimas', 'Liga, kuria susergama nuo blogo maisto', 'Naujas organas', 'Greitas prisitaikymas prie šalčio'], kodel: 'Tai naujų skirtumų šaltinis. Atranka renkasi iš jų.' },
    { k: 'Kuriuo atveju antibiotikai nepadeda?', v: ['Kai liga – viruso', 'Kai liga – bakterijų ir gydytojas juos paskyrė', 'Kai žmogus vyresnis nei 60 metų', 'Kai pakilusi temperatūra'], kodel: 'Antibiotikas gadina bakterijos dalis, o virusas tokių neturi.' }],
  s: ['OS_CB111', 'OS_CB112', 'EV_MUTACIJOS', 'CDC_ATSPARUMAS', 'SI_GENAI'],
},
{
  id: 'lastele-12', v: 'Niekas negyvena atskirai', min: 5, pies: 'z-ekosistema',
  kabliukas: 'Dingo ūdros – ir per kelerius metus nebeliko miško. Po vandeniu.',
  zingsniai: [
    { tipas: 'aiskink', a: 'Paskutinis laiptelis', t: 'Ląstelė, organas, žmogus. Virš žmogaus yra dar vienas aukštas – **ekosistema**: visi gyvi vienoje vietoje ir tai, kas aplink juos.\nTaisyklė sena, iš antros pamokos: energija ateina iš saulės per augalus. Jūroje – per dumblius.' },
    { tipas: 'zaisk', kas: 'ekosistema', a: 'Išimk vieną detalę', t: 'Dumblių miškas prie jūros kranto. Ūdros ėda jūrų ežius, o ežiai – dumblius. Pašalink ūdras ir praleisk laiko.' },
    { tipas: 'scena', pies: 'z-ekosistema', t: 'Miške vilkai kelia rūpesčių. Kas nors siūlo: „Išnaikinam, ir bus ramu.“ Ką pirmiausia paklaustum?', v: [
      { t: 'O ką vilkai ėda, ir kas bus, kai to padaugės?', g: 2, p: 'Kaip su ūdromis: plėšrūnas laiko pusiausvyrą. Ar vilkams reikia taisyklių – atskiras ginčas, bet šitas klausimas eina pirmas.' },
      { t: 'Kiek vilkų iš viso yra ir kiek jie kainuoja ūkininkams?', g: 1, p: 'Geras klausimas, jo reikės. Tik jis nieko nesako apie visus kitus, su vilku susietus.' },
      { t: 'Nieko, siūlymas skamba protingai', g: 0, p: 'Dumblių miške irgi atrodė, kad ūdros su dumbliais nesusijusios.' }] },
    { tipas: 'mitas', pies: 'z-ekosistema', t: 'Energija gamtoje sukasi ratu, kaip vanduo', tiesa: false, p: 'Ratu sukasi **medžiagos**: anglis, vanduo, azotas. O energija eina viena kryptimi – iš saulės per augalus ir dumblius į ėdikus, ir didžioji dalis pakeliui dingsta šiluma. Todėl liūtų mažai, o žolės daug.' },
    { tipas: 'eile', pies: 'z-lastele', k: 'Visas kelias, kurį ką tik nuėjai', v: ['DNR saugo receptą', 'Ribosoma pagal jį surenka baltymą', 'Baltymai dirba ląstelėje', 'Ląstelės sudaro žmogų', 'Žmogus gyvena ekosistemoje'], p: 'Dvylika pamokų vienoje eilutėje. Jei gali ją papasakoti savais žodžiais – biologiją supranti.' },
  ],
  siandien: 'Išeik į lauką ir rask tris gyvus dalykus, kurie priklauso vienas nuo kito.',
  issinesk: ['**Ekosistemoje viskas surišta:** ištrauk vieną – sujuda ir kiti.', '**Energija eina viena kryptimi**, medžiagos sukasi ratu.', '**Nuo DNR iki miško – viena istorija.**'],
  klausimai: [
    { k: 'Kodėl be ūdrų dingo dumblių miškas?', v: ['Padaugėjo jūrų ežių, kurie ėda dumblius', 'Ūdros dumblius laistė ir purendavo jiems dugną', 'Vanduo be ūdrų atšalo', 'Dumbliai pražydo ir nuvyto'], kodel: 'Plėšrūnas laikė ežius. Neliko plėšrūno – neliko ir ribos.' },
    { k: 'Kas gamtoje keliauja viena kryptimi, o ne ratu?', v: ['Energija', 'Vanduo', 'Anglis', 'Azotas'], kodel: 'Didžioji jos dalis pakeliui virsta šiluma, tad saulė turi šviesti kasdien.' },
    { k: 'Kodėl plėšrūnų paprastai mažiau nei jų grobio?', v: ['Kiekviename laiptelyje dingsta daug energijos', 'Jie patys susitaria neturėti daug vaikų', 'Jie trumpiau gyvena', 'Juos išmedžioja žmonės'], kodel: 'Iki viršaus jos ateina tik trupiniai.' }],
  s: ['OS_CB201', 'OS_CB202', 'NPS_DUMBLIAI', 'OS_B455'],
},
];
