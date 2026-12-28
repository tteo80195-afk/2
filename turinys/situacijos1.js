// Antra situacijų pusė: kad kiekviena pamoka turėtų savo istoriją. Faktai – tik iš tos pačios pamokos.
export const pagalba = [
{
  id: 'pagalba-s5', v: 'Trečias kėlinys', pamoka: 'pagalba-2', pies: 'aikstele', kabliukas: 'Teisėjas guli vidury aikštelės. Ant sienos – dėžutė su širdele.',
  mazgai: {
    pradzia: { t: 'Teisėjas sukniumba vidury aikštelės. Nereaguoja, nekvėpuoja. Kolega jau kalba su 112, tu spaudi krūtinę. Ant sienos kabo dėžutė su širdele.', v: [
      { t: '„Atnešk ir įjunk!“ O aš spaudžiu', i: 'atnesa' }, { t: 'Metu spausti ir bėgu dėžutės', i: 'begu' }, { t: 'Dėžutės neliečiam, čia medikams', i: 'laukia' }] },
    atnesa: { t: 'Aparatas prabyla: „Priklijuokite lipdukus.“ Teisėjas su marškinėliais ir šlapias nuo prakaito.', v: [
      { t: 'Marškinėlius šalin, nušluostom, klijuojam įstrižai', i: 'smugis' }, { t: 'Klijuojam ant marškinėlių, taip greičiau', i: 'nelimpa' }] },
    smugis: { t: '„Neliesti. Smūgis.“ Kūnas krūpteli. Visa salė žiūri, ar jis atsimerks.', v: [
      { t: 'Iškart vėl spaudžiu krūtinę', i: 'gera' }, { t: 'Laukiu ir žiūriu į veidą', i: 'vidutine' }] },
    nelimpa: { t: 'Aparatas neskuba: „Patikrinkite lipdukus.“ Pusė minutės dingo.', v: [
      { t: 'Marškinėlius šalin ir klijuojam iš naujo', i: 'vidutine2' }, { t: 'Sugedęs. Metam į šoną', i: 'bloga' }] },
    begu: { t: 'Grįžti su dėžute. Niekas nespaudė: visi žiūrėjo į tave.', v: [
      { t: 'Dėžutė kolegai, o aš vėl spaudžiu', i: 'vidutine3' }, { t: 'Atsiverčiu instrukciją ir skaitau', i: 'bloga2' }] },
    laukia: { t: 'Rankos dega. Greitoji dar už kelių kilometrų. Dėžutė kabo už penkių metrų.', v: [
      { t: 'Vis dėlto: „Atnešk ir įjunk!“', i: 'vidutine4' }, { t: 'Kentėsiu, jie moka geriau', i: 'bloga3' }] },
    gera: { pabaiga: 'gera', t: 'Dar dvi minutės spaudimo. Jis sudejuoja. Kitą sezoną vėl švilpia, ir vėl ne į tavo pusę.', kodel: 'Vienas spaudžia, kitas klijuoja, o po smūgio – vėl spaudimas. Aparatas pats pasako, kada stabtelėti.' },
    vidutine: { pabaiga: 'vidutine', t: 'Aparatas primena: „Tęskite spaudimą.“ Pradedi, bet minutė jau dingo. Jis išgyvena, tik atsigauna ilgai.', kodel: 'Po smūgio širdžiai dar reikia pagalbos. Nežiūrėk, ar atsimerks. Spausk.' },
    vidutine2: { pabaiga: 'vidutine', t: 'Šįkart lipdukai laiko, smūgis suveikia. Jis gyvas. Medikai sako: spėjot, bet per plauką.', kodel: 'Lipdukams reikia nuogos ir sausos odos. Marškinėliai atima laiką du kartus.' },
    vidutine3: { pabaiga: 'vidutine', t: 'Smūgis, spaudimas, dar smūgis. Jis išgyvena, bet reabilitacija truks mėnesius.', kodel: 'Kol niekas nespaudžia, kiekviena minutė atima apie dešimtadalį šansų. Dėžutės siųsk kitą.' },
    vidutine4: { pabaiga: 'vidutine', t: 'Kolega atneša, aparatas pats viską pasako. Smūgis suveikia. Tik gaila tų minučių, kai dėžutė kabojo šalia.', kodel: 'Aparatas skirtas ne medikams, o tam, kas stovi arčiausiai. Įjunk ir klausyk.' },
    bloga: { pabaiga: 'bloga', t: 'Greitoji atveža tokį patį aparatą ir priklijuoja prie nuogos krūtinės. Per vėlai.', kodel: 'Aparatas nebuvo sugedęs. Jis prašė odos, o ne medvilnės.' },
    bloga2: { pabaiga: 'bloga', t: 'Ketvirtame puslapyje randi piešinį su lipdukais. Teisėjas guli jau keturias minutes be jokio spaudimo.', kodel: 'Skaityti nereikia: įjungi, ir jis kalba. O krūtinę kas nors turi spausti visą laiką.' },
    bloga3: { pabaiga: 'bloga', t: 'Spaudei iki galo, ir tai buvo daug. Medikas pakelia akis į sieną: „O kodėl jo neėmėt?“', kodel: 'Spaudimas perka laiko, bet širdį dažnai paleidžia tik smūgis. Nutrenkti be reikalo aparatas neleis.' },
  },
  s: ['ERC', 'RCUK_BLS'],
},
{
  id: 'pagalba-s6', v: 'Sriuba ant kelių', pamoka: 'pagalba-5', pies: 'sriuba', kabliukas: 'Trys metai, sriuba ir vienas staigus judesys.',
  mazgai: {
    pradzia: { t: 'Trimetis trukteli staltiesę. Karšta sriuba – ant šlaunies. Rėkia. Tu rėki. Šuo irgi.', v: [
      { t: 'Šlapias kelnes šalin, šlaunį po vėsiu vandeniu', i: 'vanduo' }, { t: 'Visą vaiką į šaltą vonią', i: 'vonia' }, { t: 'Tepu riebiu kremu ir pučiu', i: 'kremas' }] },
    vanduo: { t: 'Po dviejų minučių nurimsta ir sako: „Jau viskas.“ Vieta raudona, kyla pūslė.', v: [
      { t: 'Dar ne viskas: iki dvidešimties minučių, su filmuku', i: 'plevele' }, { t: 'Išjungiu, juk nebeverkia', i: 'vidutine' }] },
    plevele: { t: 'Dvidešimt minučių, du filmukai, kilimas šlapias. Pūslė delno dydžio.', v: [
      { t: 'Uždedu maistinės plėvelės lapą ir vežu parodyti', i: 'gera' }, { t: 'Praduriu pūslę, kad greičiau sudžiūtų', i: 'vidutine2' }] },
    vonia: { t: 'Po kelių minučių lūpos melsvos, dantys kalena.', v: [
      { t: 'Išimu, šiltai apkloju, vėsinu tik šlaunį', i: 'vidutine3' }, { t: 'Laikau toliau, sakė dvidešimt minučių', i: 'bloga' }] },
    kremas: { t: 'Blizga gražiai. Vaikas rėkia dar garsiau.', v: [
      { t: 'Nuplaunu ir laikau po vėsiu vandeniu', i: 'vidutine4' }, { t: 'Tepu antrą sluoksnį', i: 'bloga2' }] },
    gera: { pabaiga: 'gera', t: 'Gydytoja nuima plėvelę, linkteli: „Kas čia taip gražiai padarė?“ Po poros savaičių lieka tik istorija apie sriubą.', kodel: 'Dvidešimt minučių vėsaus vandens ant nudegimo, ne ant viso vaiko. Prilipusio drabužio neplėšiam. Tada plėvelės lapas ir gydytojas.' },
    vidutine: { pabaiga: 'vidutine', t: 'Vakare pūslė didesnė, verkia iš naujo. Gydytoja klausia, kiek laikėt po vandeniu. Atsakymas jai nepatinka.', kodel: 'Oda kepa iš vidaus dar ilgai. Dvi minutės numalšina rėksmą, o ne nudegimą.' },
    vidutine2: { pabaiga: 'vidutine', t: 'Atvėsinta puikiai. Bet po trijų dienų žaizda parausta ir ima tvinkti. Prireikia antibiotikų.', kodel: 'Sveika pūslė – sterilus tvarstis, kurį kūnas pasidarė pats. Nesprogdink.' },
    vidutine3: { pabaiga: 'vidutine', t: 'Sušyla, nurimsta. Nudegimas sugis. Tik tas drebantis vaikas dar ilgai stovės tau prieš akis.', kodel: 'Vėsinam nudegimą, o vaiką šildom. Mažas kūnas šilumą praranda per kelias minutes.' },
    vidutine4: { pabaiga: 'vidutine', t: 'Vanduo padeda. Tik gydytoja paskui ilgai valo kremo likučius, ir tai skauda labiau nei sriuba.', kodel: 'Riebalai laiko karštį viduje. Pirma vanduo. Bet vėsinti verta ir pavėlavus.' },
    bloga: { pabaiga: 'bloga', t: 'Vaikas pasidaro vangus. Greitoji pirmiausia šildo jį, o tik tada žiūri į šlaunį.', kodel: 'Dvidešimt minučių – nudegimui, ne visam kūnui. Mažas vaikas sušąla labai greitai.' },
    bloga2: { pabaiga: 'bloga', t: 'Nudegimas gilesnis, nei galėjo būti. Ligoninėje pirmas darbas – nuvalyti kremą. Ir tai skauda labiausiai.', kodel: 'Kremas, sviestas, pasta – viskas užrakina karštį. Tik vėsus vanduo jį išleidžia.' },
  },
  s: ['NHS_NUDEGIMAI', 'PSO_NUDEGIMAI'],
},
{
  id: 'pagalba-s7', v: '„Tegul išsimiega“', pamoka: 'pagalba-7', pies: 'vakarelis', kabliukas: 'Bendrabutis, antra nakties. Paulius „tiesiog miega“.',
  mazgai: {
    pradzia: { t: 'Paulius guli ant nugaros vidury kambario. Kratai, šauki vardu – nieko. Kvėpuoja ramiai. Kambariokas: „Jam taip būna, tegul išsimiega.“', v: [
      { t: 'Verčiu ant šono ir skambinu 112', i: 'ant' }, { t: 'Pakišu pagalvę po galva ir išeinu', i: 'pagalve' }, { t: 'Tempiu po šaltu dušu', i: 'dusas' }] },
    ant: { t: 'Guli ant šono. Dispečerė prašo sekti kvėpavimą. Po penkių minučių jis ima gargti, tarp įkvėpimų – ilgos tylos.', v: [
      { t: 'Guldau ant nugaros ir pradedu spausti krūtinę', i: 'gera' }, { t: 'Gerai, kad bent knarkia. Laukiu toliau', i: 'bloga' }] },
    pagalve: { t: 'Po pusvalandžio užsuki pasiimti striukės. Guli kaip gulėjo, tik kambaryje rūgštus kvapas.', v: [
      { t: 'Verčiu ant šono, valau burną, skambinu 112', i: 'vidutine' }, { t: 'Atidarau langą ir einu miegoti', i: 'bloga2' }] },
    dusas: { t: 'Jis sunkus kaip šaldytuvas. Plytelės slidžios. Nepabunda, tik visas šlapias.', v: [
      { t: 'Užteks. Ant šono, apkloju, 112', i: 'vidutine2' }, { t: 'Dar šaltesnį vandenį', i: 'bloga3' }] },
    gera: { pabaiga: 'gera', t: 'Greitoji randa tave spaudžiant. Kitą popietę Paulius rašo iš ligoninės: „Kodėl man skauda šonkaulius?“ Geresnės žinutės šiemet negausi.', kodel: 'Ant šono – tik kol kvėpuoja normaliai. Gargia ir žiopčioja – jau nebekvėpuoja, ir reikia gaivinti.' },
    vidutine: { pabaiga: 'vidutine', t: 'Suspėjai. Ligoninėje išbūna savaitę: dalis vėmalų pateko į plaučius.', kodel: 'Žmogus, kurio nepažadini, nemiega. Ant nugaros jis gali užspringti tuo, kas pakyla iš skrandžio.' },
    vidutine2: { pabaiga: 'vidutine', t: 'Medikai Paulių išsiveža sušalusį, bet gyvą. Tave išsiveža su patempta nugara.', kodel: 'Vanduo be sąmonės žmogaus nepažadina, tik atšaldo. Pavertimas ant šono užtrunka dešimt sekundžių.' },
    bloga: { pabaiga: 'bloga', t: 'Dispečerė išgirsta tą garsą per ragelį ir šaukia: „Čia ne knarkimas!“ Kelios minutės jau prarastos.', kodel: 'Retas gargesys su pauzėmis – ne kvėpavimas. Iškart ant nugaros ir spaudi.' },
    bloga2: { pabaiga: 'bloga', t: 'Ryte ateina ne Paulius, o policija su klausimais.', kodel: 'Taip ir miršta „tiesiog miegantys“. Neatsibunda – ant šono, 112 ir lieki šalia.' },
    bloga3: { pabaiga: 'bloga', t: 'Jis išslysta iš rankų ir trenkiasi galva į plytelių kampą. Dabar dvi bėdos vietoj vienos.', kodel: 'Dušas veikia filmuose. Žmogui be sąmonės reikia šono, šilumos ir 112.' },
  },
  s: ['SJA_SONAS', 'ERC', 'RCUK_FA'],
},
{
  id: 'pagalba-s8', v: 'Keistas Dariaus rytas', pamoka: 'pagalba-8', pies: 'darius', kabliukas: 'Kolega kalba nesąmones, o darbo diena dar neprasidėjo.',
  mazgai: {
    pradzia: { t: 'Darius prie kompiuterio prakaituoja, dreba ir ginčijasi su spausdintuvu. Ant jo rankos – diabetiko apyrankė.', v: [
      { t: '„Dariau, gal cukrus?“ Ir duodu sulčių', i: 'sultys' }, { t: 'Nešu kolą „Zero“, kitokios nėra', i: 'zero' }, { t: 'Pagirios. Nelendu', i: 'pagirios' }] },
    sultys: { t: 'Išgeria pusę stiklinės. Po penkiolikos minučių vis dar dreba, bet jau atpažįsta spausdintuvą.', v: [
      { t: 'Duodu dar pusę stiklinės ir lieku šalia', i: 'gera' }, { t: 'Atrodo geriau, einu į susirinkimą', i: 'vidutine' }] },
    zero: { t: 'Išgeria. Niekas nesikeičia, tik žiovauja ir ima šlubuoti kalba. Dar ryja.', v: [
      { t: 'Randu saldainių, liepiu sukramtyti', i: 'vidutine2' }, { t: 'Duodu dar vieną „Zero“', i: 'bloga' }] },
    pagirios: { t: 'Po dvidešimties minučių – dunkst. Darius ant grindų, nereaguoja, bet kvėpuoja.', v: [
      { t: 'Verčiu ant šono, 112, į burną nieko', i: 'vidutine3' }, { t: 'Pilu į burną sulčių', i: 'bloga2' }] },
    gera: { pabaiga: 'gera', t: 'Dar po ketvirčio valandos Darius normalus ir raudonas: „Praleidau pusryčius.“ Nuo tada tavo stalčiuje guli jo sultys.', kodel: 'Sąmoningas ir ryja – duok cukraus. Po 15 minučių negeriau – dar kartą. Ir nepalik vieno.' },
    vidutine: { pabaiga: 'vidutine', t: 'Per susirinkimą išgirsti triukšmą: Darius vėl dreba, šįkart jį sultimis girdo buhalterė. Baigiasi gerai, bet ne dėl tavęs.', kodel: 'Pagerėjo – dar ne viskas. Po 15 minučių tikrini iš naujo ir lieki šalia.' },
    vidutine2: { pabaiga: 'vidutine', t: 'Saldainiai suveikia. Darius paskui parodo skardinę: „Čia nulis. Man reikėjo atvirkščiai.“', kodel: 'Diabetikui, kuriam cukraus per mažai, „be cukraus“ yra tiesiog vanduo su burbulais.' },
    vidutine3: { pabaiga: 'vidutine', t: 'Medikai suleidžia vaistų, ir jis atsimerkia. Kol nešė, dar spėjo aprėkti spausdintuvą.', kodel: 'Be sąmonės į burną nieko. Bet dvidešimt minučių anksčiau būtų užtekę stiklinės sulčių.' },
    bloga: { pabaiga: 'bloga', t: 'Po dešimties minučių Darius nuslysta nuo kėdės. Greitoji klausia, ką davei. Rodai dvi tuščias skardines su užrašu „0“.', kodel: 'Reikia būtent cukraus: sulčių, saldainių, gliukozės. „Zero“ čia nedaro nieko.' },
    bloga2: { pabaiga: 'bloga', t: 'Sultys patenka ne į skrandį, o į plaučius. Dabar jam trūksta ir cukraus, ir oro.', kodel: 'Be sąmonės žmogus neryja. Ant šono, 112, ir lauki.' },
  },
  s: ['RCUK_FA'],
},
];

export const krize = [
{
  id: 'krize-s5', v: 'Kirpykloje, pusė galvos', pamoka: 'krize-1', pies: 'kirpykla', kabliukas: 'Vienas šonas jau trumpas. Lauke kaukia.',
  mazgai: {
    pradzia: { t: 'Sėdi kirpykloje, vienas šonas jau nukirptas. Lauke ima kaukti: kyla, nutyla, vėl kyla. Kirpėja sustingsta su žirklėmis.', v: [
      { t: 'Žiūriu į telefoną ir prašau įjungti LRT', i: 'zinute' }, { t: 'Einam prie vitrinos pažiūrėti', i: 'vitrina' }, { t: '„Turbūt tikrina. Kirpkit toliau“', i: 'kirpkit' }] },
    zinute: { t: 'Telefone: „Geltona. Pavojus tikėtinas.“ Radijas kartoja tą patį. Klientai žiūri į tave.', v: [
      { t: 'Klausiu, kur čia patalpa be langų', i: 'sandelis' }, { t: 'Lekiu namo, kol dar ne raudona', i: 'vidutine' }] },
    sandelis: { t: 'Raudona. Sėdit sandėliuke tarp šampūnų. Po pusvalandžio lauke tylu, telefone – vėl geltona.', v: [
      { t: 'Laukiam baltos', i: 'gera' }, { t: 'Tylu juk. Einam baigti šono', i: 'vidutine2' }] },
    vitrina: { t: 'Vitrina – nuo grindų iki lubų. Gatvėje žmonės bėga. Telefonas kišenėje suvibruoja: „Raudona.“', v: [
      { t: 'Visi nuo stiklo, į sandėliuką', i: 'vidutine3' }, { t: 'Filmuoju, tokio dar nebuvo', i: 'bloga' }] },
    kirpkit: { t: 'Žirklės čekši toliau. Telefonas striukėje suvibruoja vieną kartą. Paskui antrą.', v: [
      { t: 'Vis dėlto paprašau paduoti telefoną', i: 'vidutine4' }, { t: 'Paskui pažiūrėsiu', i: 'bloga2' }] },
    gera: { pabaiga: 'gera', t: 'Balta. Kirpėja pabaigia antrą šoną nemokamai. Nuotrauka iš sandėliuko tarp šampūnų lieka geriausia tų metų.', kodel: 'Telefonas pasakė, kas vyksta, geltona davė laiko rasti vietą, o išėjot tik po baltos.' },
    vidutine: { pabaiga: 'vidutine', t: 'Raudona užklumpa pusiaukelėje. Prasėdi svetimoje laiptinėje, su puse šukuosenos ir smarkiai plakančia širdimi.', kodel: 'Geltona skirta rasti vietą čia, o ne lėkti per visą miestą.' },
    vidutine2: { pabaiga: 'vidutine', t: 'Po dešimties minučių vėl raudona. Atgal į sandėliuką bėgat šlapiomis galvomis, su pelerinomis ant pečių.', kodel: 'Geltona po raudonos reiškia „dar neišeik“. Tyla irgi. Lauk baltos.' },
    vidutine3: { pabaiga: 'vidutine', t: 'Dunksteli kažkur toli. Vitrina suskyla. Jūs jau sandėliuke, ir pabyra tik ant tuščių kėdžių.', kodel: 'Spėjot per plauką. Pavojingiausia vieta kirpykloje buvo gražiausia: prie stiklo.' },
    vidutine4: { pabaiga: 'vidutine', t: 'Dvi žinutės: „Geltona“ ir „Raudona“. Į sandėliuką įgriūvat paskutinę sekundę, kirpėja – vis dar su žirklėmis rankoje.', kodel: 'Gal ir tikrina. Bet sužinoti užtrunka penkias sekundes: žinutė telefone.' },
    bloga: { pabaiga: 'bloga', t: 'Vaizdo įrašas gavosi trumpas. Stiklas sužeidė veidą ir rankas.', kodel: 'Per sprogimą dažnai žeidžia ne jis, o langas. Nuo stiklo traukiamės pirmiausia.' },
    bloga2: { pabaiga: 'bloga', t: 'Trečią kartą vibruoja jau kartu su stiklais. Kirpėja sužeista, tu po kėde.', kodel: 'Sirena sako „dėmesio“, žinutė sako, ką daryti. Jos neperskaitei du kartus.' },
  },
  s: ['LT72_SIGNALAI', 'LT72_ORO', 'LT72_ZINUTES'],
},
{
  id: 'krize-s6', v: 'Viena padala', pamoka: 'krize-5', pies: 'padala', kabliukas: '23 procentai, viena ryšio padala ir labai nerami mama.',
  mazgai: {
    pradzia: { t: 'Visame rajone nėra elektros, internetas vos kvėpuoja. Telefone 23 %, viena ryšio padala. Mama kitame mieste tikrai jau vaikšto ratais.', v: [
      { t: 'SMS mamai ir sutartas laikas', i: 'sms' }, { t: 'Skambinu, kol prisiskambinsiu', i: 'skambina' }, { t: 'Naršau, gal kur atsiras žinių', i: 'narso' }] },
    sms: { t: '„Man viskas gerai, namie. Parašysiu 20 val.“ Nuėjo iš trečio karto. Dabar norisi žinoti, kas čia vyksta.', v: [
      { t: 'Radijas. Yra bent automobilyje, lauke', i: 'radijas' }, { t: 'Feisbukas, ten viskas greičiausiai', i: 'vidutine' }] },
    radijas: { t: 'LRT radijas: „Vandens punktas prie mokyklos, elektra – rytoj.“ Kaimynas klausia, ar tikrai.', v: [
      { t: 'Užrašau ir pakabinu lapelį laiptinėje', i: 'gera' }, { t: 'Tikrai. Ir einu miegoti', i: 'gera2' }] },
    skambina: { t: 'Aštuntas bandymas. „Ryšio nėra.“ Liko 11 %.', v: [
      { t: 'Gana. Rašau SMS', i: 'vidutine2' }, { t: 'Dar kartą. Ir dar', i: 'bloga' }] },
    narso: { t: 'Puslapis kraunasi ketvirtą minutę. Atsidarė pusė antraštės: „SKUBIAI! Visam mieste…“ Liko 9 %.', v: [
      { t: 'Išjungiu, rašau mamai SMS', i: 'vidutine3' }, { t: 'Laukiu antros pusės', i: 'bloga2' }] },
    gera: { pabaiga: 'gera', t: 'Vakare prie lapelio – pusė laiptinės ir kažkieno arbata. 20:00 parašai mamai. Telefone dar 15 %.', kodel: 'Žinutei užtenka akimirkos ryšio, radijui jo nereikia visai, o popierius niekada neišsikrauna.' },
    gera2: { pabaiga: 'gera', t: 'Ryte su dviem kibirais prie mokyklos ateini tarp pirmųjų. Mama rami: 20 val. gavo žinutę, kaip ir žadėta.', kodel: 'SMS ramybei, radijas žinioms. O lapelis laiptinėje būtų padėjęs dar dešimčiai žmonių.' },
    vidutine: { pabaiga: 'vidutine', t: 'Po valandos žinai tris gandus ir vieną anekdotą. Baterija miršta 19:40. Mama 20:00 žinutės nesulaukia.', kodel: 'Per krizę oficialius nurodymus skelbia LRT radijas. Jis veikia ir tada, kai internetas – ne.' },
    vidutine2: { pabaiga: 'vidutine', t: 'Žinutė nueina iš pirmo karto. Mama nurimsta. Tau visam vakarui lieka 10 % ir žvakė.', kodel: 'SMS prasprūsta ten, kur skambutis neprasimuša. Pradėk nuo jos ir pusę baterijos pasiliksi.' },
    vidutine3: { pabaiga: 'vidutine', t: 'Žinutė nueina. Tik visą naktį svarstai, kas ten buvo toje antraštėje. Buvo reklama.', kodel: 'Kai ryšio mažai, pirma saviškiams viena žinutė. Žinios – per radiją.' },
    bloga: { pabaiga: 'bloga', t: 'Telefonas užgęsta. Mama tuo metu skambina visiems tavo draugams ir ruošiasi važiuoti naktį pati.', kodel: 'Skambučiai ryja bateriją ir užkemša tinklą. Viena SMS su sutartu laiku būtų viską išsprendusi.' },
    bloga2: { pabaiga: 'bloga', t: 'Ekranas juodas. Nežinai nei kas nutiko, nei kur vanduo, nei mamos numerio: jis buvo telefone.', kodel: 'Ekranas ir ryšio paieška valgo daugiausia. O svarbiausi numeriai turi būti ir ant popieriaus.' },
  },
  s: ['BPC_SMS', 'BEREC', 'LRT_DAZNIAI'],
},
{
  id: 'krize-s7', v: 'Klausimas iš galinės sėdynės', pamoka: 'krize-7', pies: 'galine', kabliukas: 'Šviesoforas, lietus ir penkiametė su pačiu sunkiausiu klausimu.',
  mazgai: {
    pradzia: { t: 'Per radiją – žinios. Iš galinės sėdynės, penkerių metų balsu: „O jei mus susprogdins, kas maitins Rainį?“', v: [
      { t: '„Kas tau čia baisiausia?“', i: 'klauso' }, { t: '„Ko tu čia prisigalvojai. Nieko nebus“', i: 'nebus' }, { t: 'Papasakoju viską sąžiningai, su detalėmis', i: 'viskas' }] },
    klauso: { t: '„Kad Rainis liks vienas.“ Tyla. Ji laukia, ką pasakysi.', v: [
      { t: '„Mes tai aptarėm. Rainis turi narvelį ir važiuoja kartu“', i: 'planas' }, { t: '„Pažadu, kad niekada nieko nenutiks“', i: 'vidutine' }] },
    planas: { t: '„O jei tuo metu aš darželyje?“ Šviesoforas žalias. Už nugaros pypsi.', v: [
      { t: '„Auklėtoja veda visus į priedangą, o aš ateinu po to“', i: 'gera' }, { t: '„Tada iškart lekiu tavęs“', i: 'vidutine2' }] },
    nebus: { t: 'Ji nutyla. Vakare jos kuprinėlėje randi Rainio maistą. Ir savo batą. Ji ruošiasi be tavęs.', v: [
      { t: 'Atsisėdu šalia: „Pasakok, ką čia kraunam“', i: 'gera2' }, { t: 'Išimu maistą ir liepiu miegoti', i: 'bloga' }] },
    viskas: { t: 'Įpusėji apie raketų tipus. Veidrodėlyje – dvi didelės akys ir virpanti lūpa.', v: [
      { t: 'Sustoju: „Per daug pripasakojau. Ko tu klausei?“', i: 'vidutine3' }, { t: 'Baigiu mintį, tegul žino', i: 'bloga2' }] },
    gera: { pabaiga: 'gera', t: 'Pagalvoja ir sako: „Gerai. Tada įjunk dainą.“ Tą savaitę daugiau neklausia. Rainis savo narvelyje miega ir taip.', kodel: 'Atsakei į tai, ko klausė, ir parodei, kad yra planas. Garantijų vaikui nereikia.' },
    gera2: { pabaiga: 'gera', t: 'Kuprinėlė dabar oficiali: Rainio maistas, meškiukas, lapelis su tavo numeriu. Batą grąžina po derybų.', kodel: 'Pirma jai pasirodė, kad apie tai kalbėti negalima. Bet grįžai ir paklausei, o bendra kuprinė ramina labiau nei „nebijok“.' },
    vidutine: { pabaiga: 'vidutine', t: 'Nurimsta iki kitų žinių. Tada klausia: „Bet tu pažadėjai?“ Ir tau nėra ką atsakyti.', kodel: 'Pažado, kurio negali tesėti, vaikas neužmiršta. Planas laiko geriau: „žinom, ką daryti“.' },
    vidutine2: { pabaiga: 'vidutine', t: 'Per pratybas darželyje ji atsisako eiti į priedangą: „Man sakė, kad iškart mane pasiims.“ Auklėtoja paprašo pasikalbėti.', kodel: 'Raudonos metu niekur nelekiam. Vaikas turi žinoti: auklėtoja veda, o tu ateini po to.' },
    vidutine3: { pabaiga: 'vidutine', t: '„Kas maitins Rainį.“ Atsakai per vieną sakinį. Bet naktį ji ateina miegoti pas tave. Ir kitą naktį.', kodel: 'Vaikui užtenka atsakymo į jo klausimą. Detalės lieka galvoje ilgiau, nei norėtum.' },
    bloga: { pabaiga: 'bloga', t: 'Kitą rytą darželyje ji visiems pasakoja, kad namie apie karą kalbėti negalima, nes suaugę irgi bijo.', kodel: 'Nutildytas klausimas nedingsta. Jis lieka, tik jau be tavęs.' },
    bloga2: { pabaiga: 'bloga', t: 'Savaitę nemiega, krūpčioja nuo kiekvieno lėktuvo. Tenka eiti pas psichologę. Pirmas jos klausimas: „O ko mergaitė tada klausė?“', kodel: 'Klausimas buvo apie katiną. Atsakyk į klausimą ir sustok.' },
  },
  s: ['VAIKAI', 'LT72_ATSAKYMAI'],
},
{
  id: 'krize-s8', v: 'Šeštas aukštas, minus dvylika', pamoka: 'krize-8', pies: 'kaimynai', kabliukas: 'Antra para be šildymo. Viršuje kažko per tylu.',
  mazgai: {
    pradzia: { t: 'Antra para be elektros ir šildymo, lauke minus dvylika. Ponia Aldona iš šešto aukšto nesirodė nuo vakar. Liftas neveikia.', v: [
      { t: 'Lipu ir pasibeldžiu', i: 'beldziu' }, { t: 'Klausiu namo grupėje, gal kas matė', i: 'grupe' }, { t: 'Ji turi sūnų, susitvarkys', i: 'sunus' }] },
    beldziu: { t: 'Atidaro su dviem megztiniais. Kambaryje 13 °C, dega trys žvakės, viena – prie užuolaidos. „Man nieko nereikia, vaikeli.“', v: [
      { t: '„Man reikia. Gal pabūtumėt su mano vaikais?“', i: 'gera' }, { t: 'Palieku žibintuvėlį vietoj žvakių, užeisiu vakare', i: 'gera2' }, { t: '„Na, jei nereikia…“ Ir nulipu', i: 'bloga' }] },
    grupe: { t: 'Keturi liūdni veidukai ir vienas „+1“. Niekas neužlipo.', v: [
      { t: 'Gerai, lipu', i: 'vidutine' }, { t: 'Palaukiu, gal kas atrašys', i: 'bloga2' }] },
    sunus: { t: 'Vakare sūnų pamatai. Feisbuke. Tenerifėje.', v: [
      { t: 'Tada lipu iškart, su termosu', i: 'vidutine2' }, { t: 'Parašau jam žinutę ir ramu', i: 'bloga3' }] },
    gera: { pabaiga: 'gera', t: 'Vakare jūsų virtuvėje: Aldona moko vaikus lošti kortomis ir laimi. Žvakės užpūstos, šiltų kojų dabar daugiau.', kodel: 'Prašymas padėti veikia geriau nei gailestis. O keli žmonės viename kambaryje sušyla greičiau – paprasta fizika.' },
    gera2: { pabaiga: 'gera', t: 'Vakare randi ją su žibintuvėliu ir kryžiažodžiu. Sutariat: kasryt pabeldi du kartus, ji atsako vienu.', kodel: 'Žibintuvėlis vietoj žvakės ir sutartas laikas. Tiek dažnai ir užtenka, kad niekas neliktų vienas.' },
    vidutine: { pabaiga: 'vidutine', t: 'Aldona atidaro, pirštai balti nuo šalčio. „O, maniau, kad visi išvykę.“ Dvi valandos pas jus po pledais, ir pirštai vėl rausvi.', kodel: 'Grupėje linkčioja visi, o lipa vienas. Pati Aldona toje grupėje nesėdi.' },
    vidutine2: { pabaiga: 'vidutine', t: 'Su termosu spėji, bet per plauką. Greitoji sako: dar viena naktis būtų buvusi per ilga.', kodel: 'Vienas padėjėjas gali būti išvykęs. Todėl vyresniam žmogui reikia kelių, sutartų iš anksto.' },
    bloga: { pabaiga: 'bloga', t: 'Naktį užuolaida paliečia žvakę. Ugniagesiai Aldoną išneša gyvą. Buto nebėra.', kodel: '„Man nieko nereikia“ dažnai reiškia „nenoriu trukdyti“. Žvakę prie užuolaidos matei.' },
    bloga2: { pabaiga: 'bloga', t: 'Kitą rytą kažkas parašo: „Prie namo greitoji, nežinot, pas ką?“ Dabar jau žinai.', kodel: 'Taip galvoja visa laiptinė, ir niekas nepasibeldžia. Keli aukštai – dvi minutės.' },
    bloga3: { pabaiga: 'bloga', t: 'Žinutė lieka neperskaityta: Tenerifėje irgi naktis. Ryte Aldoną išveža labai sušalusią.', kodel: 'Žinutė sūnui – geras antras žingsnis. Pirmas buvo laiptai.' },
  },
  s: ['LT72_NEGALIA', 'PAGD_ELEKTRA'],
},
];

export const teises = [
{
  id: 'teises-s5', v: 'Klubas, trečia nakties', pamoka: 'teises-1', pies: 'klubas', kabliukas: 'Muštynėse nedalyvavai. Bet stovėjai per arti.',
  mazgai: {
    pradzia: { t: 'Prie klubo – muštynės. Tu tik laukei taksi. Du vyrai be uniformų: „Policija. Einam su mumis.“', v: [
      { t: '„Gal galit parodyti pažymėjimą?“', i: 'pazymejimas' }, { t: 'Traukiuosi ir bandau dingti minioje', i: 'dingsta' }, { t: 'Einu ir nieko neklausiu', i: 'eina' }] },
    pazymejimas: { t: 'Parodo. Pavardę perskaitei. „Įtariam, kad dalyvavot muštynėse.“', v: [
      { t: '„Ar mane sulaikot, ar galiu eiti?“', i: 'sulaiko' }, { t: 'Pradedu rėkti, kad čia nesąmonė', i: 'vidutine' }] },
    sulaiko: { t: '„Sulaikom.“ Komisariate – šilta, kava ir malonus balsas: „Papasakok, kaip buvo, ir eisi namo.“', v: [
      { t: '„Noriu advokato. Tada kalbėsiu“', i: 'gera' }, { t: 'Pasakoju viską, juk nieko nepadariau', i: 'vidutine2' }, { t: 'Sakau, kad manęs ten nebuvo', i: 'bloga' }] },
    dingsta: { t: 'Nueini dvidešimt metrų. Ranka ant peties: „Kur skubam?“', v: [
      { t: 'Sustoju ir paprašau pažymėjimo', i: 'vidutine3' }, { t: 'Trūkteliu ranką ir bėgu', i: 'bloga2' }] },
    eina: { t: 'Jie veda ne prie policijos automobilio, o už kampo, kur tamsu.', v: [
      { t: 'Sustoju šviesoje: „Pirma pažymėjimas“', i: 'gera2' }, { t: 'Einu toliau, nenoriu ginčytis', i: 'bloga3' }] },
    gera: { pabaiga: 'gera', t: 'Atvyksta valstybės paskirtas advokatas. Kameros rodo, kaip stovi su telefonu ir lauki taksi. Ryte tu namie, be jokios bylos.', kodel: 'Du ramūs klausimai ir vienas sakinys apie advokatą. Tylėti – teisė, o ne prisipažinimas.' },
    gera2: { pabaiga: 'gera', t: 'Vienas sumurma „tuoj“, ir abu greitai nueina. Po dešimties minučių atvažiuoja tikra policija, su uniformomis ir klausimais apie du apsimetėlius.', kodel: 'Be uniformos „policija“ gali pasakyti bet kas. Pažymėjimo paprašyti galima bet kurią akimirką.' },
    vidutine: { pabaiga: 'vidutine', t: 'Protokole atsiranda „triukšmavo“. Dėl muštynių paleidžia, dėl triukšmo – bauda.', kodel: 'Pyktis suprantamas, bet naudingesnis buvo klausimas: „Ar mane sulaikot?“' },
    vidutine2: { pabaiga: 'vidutine', t: 'Trečią nakties supainioji laiką ir striukės spalvą. Paskui tą painiavą dar du kartus tenka aiškinti. Galiausiai kameros viską išsprendžia.', kodel: 'Kalbėti galima. Tik geriau išsimiegojus ir su advokatu šalia.' },
    vidutine3: { pabaiga: 'vidutine', t: 'Pažymėjimas tikras. Bet pirmas klausimas komisariate: „Tai kodėl bėgot?“ Aiškinies iki ryto.', kodel: 'Paprasčiau buvo paklausti iškart. Nuo policijos tolstantis žmogus visada atrodo įdomesnis.' },
    bloga: { pabaiga: 'bloga', t: 'Įraše tu stovi pačiame viduryje kadro. Nuo šiol niekas nebetiki tuo, ką sakai.', kodel: 'Tylėti gali. Meluoti – ne ta pati teisė. Melas tik prideda antrą bėdą prie pirmos.' },
    bloga2: { pabaiga: 'bloga', t: 'Už muštynes tau nieko nebūtų buvę. Už pasipriešinimą – protokolas ir teismas.', kodel: 'Nuo tikros policijos nebėk ir nesistumdyk, net jei tiesa tavo pusėje. Paprašyk pažymėjimo, o ginčykis raštu ir ryte.' },
    bloga3: { pabaiga: 'bloga', t: 'Už kampo jie paprašo ne dokumentų, o piniginės. Pažymėjimo taip ir nebuvo.', kodel: 'Pirma pažymėjimas, tada visa kita. Tikram pareigūnui šis prašymas įprastas.' },
  },
  s: ['KONSTITUCIJA', 'POLICIJOS_IST', 'BPK'],
},
{
  id: 'teises-s6', v: 'Tamsi gatvė prie mokyklos', pamoka: 'teises-4', pies: 'zibintai', kabliukas: 'Trys žibintai nedega. Trys valdžios. Kuri kalta?',
  mazgai: {
    pradzia: { t: 'Prie mokyklos jau mėnesį nedega trys žibintai. Vaikai eina per tamsą. Tėvų grupė verda: „Reikia rašyti!“ Kam?', v: [
      { t: 'Savivaldybei: adresas, nuotrauka, terminas', i: 'savivaldybe' }, { t: 'Seimo nariui, jis mums per rinkimus žadėjo', i: 'seimas' }, { t: 'Prezidentui. Tegul žino', i: 'prezidentas' }] },
    savivaldybe: { t: 'Po trijų savaičių – tyla. Grupėje: „Sakiau, kad neverta.“', v: [
      { t: 'Rašau dar kartą, su pirmo laiško data ir numeriu', i: 'gera' }, { t: 'Numoju ranka', i: 'vidutine' }] },
    seimas: { t: 'Atrašo mandagiai: „Persiuntėme savivaldybei.“ Ir prideda: „Beje, svarstom įstatymą dėl saugių kelių prie mokyklų.“', v: [
      { t: 'Rašau savivaldybei, o jam – ko trūksta įstatyme', i: 'gera2' }, { t: 'Laukiu, juk persiuntė', i: 'vidutine2' }] },
    prezidentas: { t: 'Po mėnesio ateina gražus laiškas su herbu: „Klausimas priklauso savivaldybei.“', v: [
      { t: 'Gerai, rašau savivaldybei', i: 'vidutine3' }, { t: 'Visi jie vienodi. Daugiau neberašau', i: 'bloga' }] },
    gera: { pabaiga: 'gera', t: 'Po savaitės atvažiuoja automobilis su keltuvu. Vienas vaikas ploja. Grupė apsimeta, kad visada tuo tikėjo.', kodel: 'Gatvės, žibintai, darželiai – savivaldybė. O antras laiškas su data dažnai veikia geriau nei pirmas.' },
    gera2: { pabaiga: 'gera', t: 'Žibintai dega. O po pusmečio įstatymo projekte atsiranda sakinys, labai panašus į tavo.', kodel: 'Lempą keičia savivaldybė, taisykles rašo Seimas. Kiekvienam parašei apie jo darbą.' },
    vidutine: { pabaiga: 'vidutine', t: 'Žibintus sutaiso pavasarį, kai ir taip šviesu. Kažkas kitas parašė antrą kartą.', kodel: 'Adresas buvo teisingas. Trūko tik priminimo su pirmo laiško data.' },
    vidutine2: { pabaiga: 'vidutine', t: 'Persiųstas laiškas klaidžioja du mėnesius. Žibintai užsidega, tik mokslo metai jau baigiasi.', kodel: 'Seimo narys gatvių neapšviečia, jis rašo įstatymus. Tiesiai savivaldybei būtų buvę greičiau.' },
    vidutine3: { pabaiga: 'vidutine', t: 'Savivaldybė sutaiso per dvi savaites. Tik tas mėnuo tamsoje buvo dovanotas laiškui su herbu.', kodel: 'Prezidentas atsako už užsienio politiką, kariuomenę, veto. Žibintų jo sąraše nėra.' },
    bloga: { pabaiga: 'bloga', t: 'Žibintai nedega iki gegužės. Vieną vakarą mergaitė tamsoje susilaužo riešą. Savivaldybė nustemba: „Mums niekas nerašė.“', kodel: 'Valdžios nėra vienodos, jos turi skirtingus darbus. Vienas laiškas ne tuo adresu – dar ne pabaiga.' },
  },
  s: ['KONSTITUCIJA'],
},
{
  id: 'teises-s7', v: 'Vestuvės ir politika', pamoka: 'teises-5', pies: 'vestuves', kabliukas: 'Dėdė Algis žino, kas kaltas dėl visko. Taurė pilna.',
  mazgai: {
    pradzia: { t: 'Vestuvės. Dėdė Algis per visą stalą: „Jei prezidentas norėtų, rytoj pat sumažintų mokesčius! Bet nenori!“ Visi žiūri į tave.', v: [
      { t: '„O kas pas mus tvirtina mokesčius?“', i: 'klausimas' }, { t: '„Dėde, tu visai nieko nesupranti“', i: 'pyktis' }, { t: '„Prezidentas čia išvis nieko nesprendžia“', i: 'nieko' }] },
    klausimas: { t: '„Na… Seimas gal.“ Dėdė susimąsto. „Bet prezidentas gali neleisti!“', v: [
      { t: '„Gali grąžinti. O Seimas vis tiek gali priimti“', i: 'gera' }, { t: '„Na matai, pats nežinai“', i: 'vidutine' }] },
    pyktis: { t: 'Stalas nutyla. Muzikantai groja garsiau. Dėdė raudonuoja.', v: [
      { t: '„Atsiprašau. Papasakok, kas tave labiausiai pykdo“', i: 'gera2' }, { t: '„Tai internete pasiskaityk!“', i: 'bloga' }] },
    nieko: { t: 'Pusseserė, istorijos mokytoja, padeda šakutę: „Tikrai nieko?“', v: [
      { t: '„Gerai, perlenkiau: užsienio politika, kariuomenė, veto“', i: 'gera3' }, { t: '„Nieko. Jis tik kaspinus karpo“', i: 'vidutine2' }] },
    gera: { pabaiga: 'gera', t: '„Tai kam tada tas jo parašas?“ – „Kad dar kartą pagalvotų.“ Dėdė įpila tau sulčių. Iš jo tai aukščiausias įvertinimas.', kodel: 'Veto – stabdis, o ne siena. Ir dėdė pats priėjo prie Seimo, tu tik paklausei.' },
    gera2: { pabaiga: 'gera', t: 'Paaiškėja: pykdo ne prezidentas, o sąskaita už šildymą. Kalbat apie ją iki torto. Net sutariat.', kodel: 'Kai kas kalba per garsiai, dažnai po politika slepiasi visai konkreti bėda.' },
    gera3: { pabaiga: 'gera', t: 'Pusseserė šypsosi. Dėdė sako: „Štai, protingas žmogus prisipažįsta.“ Toliau visi kalba apie tortą.', kodel: 'Prezidentas daro tai, kas jam pavesta Konstitucijoje: ne viską, bet ir ne nieko.' },
    vidutine: { pabaiga: 'vidutine', t: 'Dėdė jau buvo pusiaukelėje, bet dabar turi gintis. Iki vidurnakčio pasakoja apie mokesčius jaunajai.', kodel: 'Klausimas atvėrė duris, o „pats nežinai“ jas užtrenkė.' },
    vidutine2: { pabaiga: 'vidutine', t: 'Pusseserė išvardija tris dalykus ant pirštų. Fotografas kaip tik tada tave nufotografuoja.', kodel: '„Nieko negali“ – tokia pati klaida kaip „gali viską“. Yra veto, kariuomenė ir užsienio politika.' },
    bloga: { pabaiga: 'bloga', t: 'Dėdė išeina parūkyti ir nebegrįžta. Jaunoji verkia. Mokesčiai tie patys.', kodel: 'Faktas, pasakytas su „nieko nesupranti“, negirdimas. Ypač per vestuves.' },
  },
  s: ['KONSTITUCIJA'],
},
{
  id: 'teises-s8', v: 'Įrašas apie vaikų aikštelę', pamoka: 'teises-8', pies: 'supynes', kabliukas: '340 patiktukų ir vienas skambutis iš savivaldybės.',
  mazgai: {
    pradzia: { t: 'Įkeli nuotrauką: sulūžusios sūpynės ir tekstas „Taip savivaldybė rūpinasi mūsų vaikais“. 340 patiktukų. Skambina: „Trinkit, čia šmeižtas.“', v: [
      { t: '„Atsiųskit prašymą raštu. Ir kada sutaisysit?“', i: 'rastu' }, { t: 'Ištrinu, nenoriu bėdų', i: 'trinu' }, { t: 'Prirašau: „Pinigus tikrai pasivogė“', i: 'vagys' }] },
    rastu: { t: 'Rašto, aišku, nėra. Bet kaimynai klausia: „Tai ką darom?“', v: [
      { t: 'Rašom skundą: nuotrauka, adresas, iki kada', i: 'gera' }, { t: 'Einam į mero namus parėkauti', i: 'vidutine' }] },
    trinu: { t: 'Po valandos kaimynė klausia: „Kur dingo įrašas? Mano sūnus ant tų sūpynių prasiskėlė antakį.“', v: [
      { t: 'Įkeliu atgal, su data ir nuotrauka', i: 'gera2' }, { t: '„Prašė ištrinti…“', i: 'bloga' }] },
    vagys: { t: 'Kitą rytą – jau laiškas nuo advokato. „Pagrįskite arba paneikite.“', v: [
      { t: 'Pataisau: „Įrodymų neturiu. Sūpynės tikrai sulūžusios“', i: 'vidutine2' }, { t: 'Rašau dar aštriau', i: 'bloga2' }] },
    gera: { pabaiga: 'gera', t: 'Po dviejų savaičių – naujos sūpynės ir oficialus atsakymas dviejuose lapuose. Įrašas vis dar kabo. Dabar su „ačiū“.', kodel: 'Kritikuoti valdžią – tavo teisė pagal Konstituciją. O skundas verčia atsakyti raštu.' },
    gera2: { pabaiga: 'gera', t: 'Po įrašu atsiranda dar trys sūpynių nuotraukos. Sūpynes tą pačią savaitę aptveria, paskui pakeičia.', kodel: 'Už nuomonę ir tikrą sulūžusių sūpynių nuotrauką bausti negalima. Trinti nebuvo nė vienos priežasties.' },
    vidutine: { pabaiga: 'vidutine', t: 'Meras kalba per televiziją jau ne apie sūpynes, o apie „minią prie namų“. Sūpynės sutvarkomos rudenį.', kodel: 'Protestuoti taikiai galima, bet prie namų slenksčio kalba pakrypsta kitur. Popierius tiesesnis.' },
    vidutine2: { pabaiga: 'vidutine', t: 'Advokatas nurimsta. Bet visi komentarai dabar apie tave, o ne apie sūpynes.', kodel: '„Blogai rūpinasi“ – nuomonė. „Pasivogė“ – kaltinimas, kurį reikia įrodyti.' },
    bloga: { pabaiga: 'bloga', t: 'Sūpynės stovi, kaip stovėjo. Kitą mėnesį – dar vienas antakis.', kodel: 'Skambutis be rašto nieko neįpareigoja. „Atsiųskit raštu“ būtų užtekę.' },
    bloga2: { pabaiga: 'bloga', t: 'Teismas. Įrodyti vagystės negali. Tenka paneigti viešai ir sumokėti. Sūpynes sutaiso, bet švenčia ne tavo pusė.', kodel: 'Žodžio laisvė saugo nuomonę, bet ne kaltinimą be įrodymų.' },
  },
  s: ['KONSTITUCIJA'],
},
];

export const pinigai = [
{
  id: 'pinigai-s5', v: 'Pirmoji tikra alga', pamoka: 'pinigai-3', pies: 'sniegas', kabliukas: 'Po visų sąskaitų liko 60 €. Draugai jau renkasi bare.',
  mazgai: {
    pradzia: { t: 'Pirmoji tikra alga. Viskas apmokėta, ir vis tiek liko 60 €. Mama sako: „Atsidėk.“ Draugai sako: „Atšvęsk!“', v: [
      { t: '30 € atidedu automatiškai, 30 € atšvenčiu', i: 'auto' }, { t: 'Švenčiu. Taupyti pradėsiu, kai alga bus didesnė', i: 'svente' }, { t: 'Viską atidedu ir niekur neinu', i: 'viskas' }] },
    auto: { t: 'Po metų sąskaitoje 367 €. Draugas juokiasi: „Septyni eurai uždarbio? Rimtai?“', v: [
      { t: 'Palieku. O pakėlus algą atidėsiu 50 €', i: 'gera' }, { t: 'Jis teisus. Nutraukiu', i: 'vidutine' }] },
    svente: { t: 'Po trejų metų alga dvigubai didesnė. Mėnesio gale vis tiek lieka tie patys 60 €.', v: [
      { t: 'Gerai, nuo šiandien 50 € algos dieną', i: 'vidutine2' }, { t: 'Dar truputį, kai bus dar didesnė', i: 'bloga' }] },
    viskas: { t: 'Trečias mėnuo be nė vieno kakavos puodelio su draugais. Pyktis ant viso pasaulio, o ypač ant sąskaitos.', v: [
      { t: 'Sumažinu iki sumos, kurios nejaučiu', i: 'gera2' }, { t: 'Išimu viską ir išleidžiu per savaitgalį', i: 'bloga2' }] },
    gera: { pabaiga: 'gera', t: 'Praeina dvidešimt metų. Draugas klausia: „Iš kur tau tiek?“ Daugiausia palūkanų prisidėjo pačiais paskutiniais metais, kai jau seniai nebeskaičiavai.', kodel: 'Pirmais metais gniūžtė atrodo juokingai. Čia dauguma ir meta, o įdomiausia dalis – pabaigoje.' },
    gera2: { pabaiga: 'gera', t: 'Atidedi 25 € per mėnesį ir vėl eini kakavos. Po penkerių metų įprotis vis dar gyvas, draugystės irgi.', kodel: 'Geriausia suma – ta, kurios nemeti po trijų mėnesių. Padidinti visada lengviau nei pradėti.' },
    vidutine: { pabaiga: 'vidutine', t: 'Už 367 € nusiperki ausines. Geras. Po dešimties metų randi seną išrašą ir pasidaro smalsu, kiek būtų buvę.', kodel: 'Pirmų metų palūkanos ir turi būti mažos. Jos auga nuo jau užaugusių.' },
    vidutine2: { pabaiga: 'vidutine', t: 'Šįkart lieka. Tik trejus metus gniūžtė stovėjo kalno viršuje, ir tų metų jau nebeatpirksi.', kodel: 'Taupymas prasideda ne nuo didelės algos, o nuo pavedimo algos dieną.' },
    bloga: { pabaiga: 'bloga', t: 'Penkiasdešimties sužinai, kad kolegė, uždirbusi mažiau, turi butą. Ji pradėjo nuo 20 € per mėnesį.', kodel: '„Kai bus daugiau“ neateina: išlaidos užauga kartu su alga. Laikas buvo brangesnis už sumą.' },
    bloga2: { pabaiga: 'bloga', t: 'Sekmadienio vakaras. Sąskaitoje nulis, galvoje mintis „taupymas ne man“. Ji lieka dešimčiai metų.', kodel: 'Ne tau netiko taupymas, o suma. Per griežtas planas visada baigiasi savaitgaliu.' },
  },
},
{
  id: 'pinigai-s6', v: 'Pokalbis, kurio bijai', pamoka: 'pinigai-4', pies: 'tyla', kabliukas: 'Dveji metai, ta pati alga ir vis brangesnis pienas.',
  mazgai: {
    pradzia: { t: 'Dvejus metus alga ta pati, 1700 € ant popieriaus. Kainos – ne tos pačios. Rytoj metinis pokalbis su vadove.', v: [
      { t: 'Užsirašau du padarytus darbus ir sumą', i: 'pasiruosta' }, { t: 'Sakysiu, kad viskas brangu', i: 'brangu' }, { t: 'Nieko. Pati turėtų matyti', i: 'tyliu' }] },
    pasiruosta: { t: '„Sutvarkiau sandėlio programą, apmokiau du naujokus. Kainos kilo 6,6 %. Prašau 1900.“ Vadovė tyli. Tyla ilga kaip žiema.', v: [
      { t: 'Tyliu ir aš', i: 'gera' }, { t: '„Na, gerai būtų ir 1750…“', i: 'vidutine' }] },
    brangu: { t: '„Visiems brangu, – atsidūsta vadovė. – Man irgi.“', v: [
      { t: '„Tiesa. Tada apie tai, ką šiemet padariau…“', i: 'vidutine2' }, { t: '„Tai aš išeisiu!“ Nors nėra kur', i: 'bloga' }] },
    tyliu: { t: 'Pokalbis baigiasi. „Turi klausimų?“ – „Ne, viskas gerai.“ Koridoriuje sutinki kolegę: jai ką tik pridėjo.', v: [
      { t: 'Grįžtu: „Dar vienas dalykas. Galim rytoj 15 minučių?“', i: 'gera2' }, { t: 'Pykstu tyliai, bet ilgai', i: 'bloga2' }] },
    gera: { pabaiga: 'gera', t: '„1850 nuo kito mėnesio.“ Išeini ramiai, o laiptinėje pašoksti. Kažkas tai mato. Nesvarbu.', kodel: 'Du darbai, vienas skaičius, konkreti suma ir tyla. Kas po sumos prabyla pirmas, tas nusileidžia.' },
    gera2: { pabaiga: 'gera', t: 'Kitą dieną ateini su lapeliu: du darbai, viena suma. Gauni ne viską, bet daugiau nei kolegė. Ji paskui prašo lapelio.', kodel: 'Vadovė tavo darbų mintinai nežino. Ir antras pokalbis po dienos – visai normalu.' },
    vidutine: { pabaiga: 'vidutine', t: '„1750? Puiku, sutarta.“ Ji sutinka taip greitai, kad viskas aišku.', kodel: 'Tyla spaudžia abu. Tu ją nutraukei savo pinigais: 150 € per mėnesį.' },
    vidutine2: { pabaiga: 'vidutine', t: 'Pokalbis pasisuka gerai, bet sumos nepasakai. „Pagalvosiu“, – sako vadovė. Galvoja iki rudens.', kodel: 'Darbai – stiprus argumentas, „brangu“ – silpnas. Trūko trečio dalyko: konkretaus skaičiaus.' },
    bloga: { pabaiga: 'bloga', t: '„Gaila. Kada paskutinė diena?“ Dabar ieškai darbo be algos ir be plano.', kodel: 'Grasinti verta tik tada, kai tikrai turi kur eiti. Kitaip tai ne derybos, o loterija.' },
    bloga2: { pabaiga: 'bloga', t: 'Po metų pinigai ant popieriaus tie patys, o nuperka dar mažiau. Vadovė nustebusi: „Tau juk viskas buvo gerai.“', kodel: 'Kai kainos kyla, o alga stovi, tau kasmet ją tyliai sumažina. „Viskas gerai“ ji išgirdo pažodžiui.' },
  },
},
{
  id: 'pinigai-s7', v: 'Vokelis su šypsena', pamoka: 'pinigai-6', pies: 'kavine', kabliukas: 'Šefas draugiškas, kolektyvas šaunus, sutartyje – mažiau.',
  mazgai: {
    pradzia: { t: 'Naujas darbas kavinėje. Savininkas draugiškas: „Žodžiu tariam 1400. Popieriuje – pusė etato, likusius duosiu vokelyje. Visi taip dirba.“', v: [
      { t: '„Man reikia, kad visa suma būtų sutartyje“', i: 'prasau' }, { t: 'Sutinku, komanda juk gera', i: 'sutinku' }, { t: 'Sutinku, bet viską užsirašau', i: 'uzsirasau' }] },
    prasau: { t: '„Oi, tada į rankas išeis mažiau.“ Jis ne pyksta, jis skaičiuoja.', v: [
      { t: '„Žinau. Bet ligos ir atostogos irgi bus tikros“', i: 'gera' }, { t: '„Na, gerai, tada vokelis“', i: 'sutinku' }] },
    sutinku: { t: 'Vasaris. Gripas, dvi savaitės lovoje. Ligos išmoka – nuo pusės etato. Vokelio šį mėnesį nėra: „Juk nedirbai.“', v: [
      { t: 'Kalbu: nuo kovo viskas oficialiai, kitaip išeinu', i: 'vidutine' }, { t: 'Pakentėsiu, vasarą bus daugiau darbo', i: 'bloga' }] },
    uzsirasau: { t: 'Turi žinutes, grafiką ir sąsiuvinį su datomis. Balandį vokelis plonesnis 300 €. „Sunkus mėnuo.“', v: [
      { t: 'Einu į darbo ginčų komisiją su visais įrašais', i: 'vidutine2' }, { t: 'Nutyliu, juk gražiai sutarėm', i: 'bloga2' }] },
    gera: { pabaiga: 'gera', t: 'Jis pagalvoja ir perrašo sutartį. Rudenį bankas be jokių klausimų duoda paskolą dviračiui. Barmenas, dirbęs už vokelį, negauna.', kodel: 'Ligos išmoka, atostogos, pensija ir paskola skaičiuojamos tik nuo oficialios algos.' },
    vidutine: { pabaiga: 'vidutine', t: 'Nuo kovo sutartis tikra. Bet vasaris liko minuse, o jo jau niekas nebegrąžins.', kodel: 'Vokelis atrodo didesnis tik tol, kol sveikata gera ir kavinei sekasi.' },
    vidutine2: { pabaiga: 'vidutine', t: 'Sąsiuvinis padeda įrodyti dalį. Atgauni ne viską. Bet dirbi jau kitur, ir ten visa alga – sutartyje.', kodel: 'Be oficialios sumos viską tenka įrodinėti po trupinį. Pasisekė, kad rašei.' },
    bloga: { pabaiga: 'bloga', t: 'Vasarą kavinė užsidaro. Nedarbo išmoka – nuo pusės etato. Likusi pusė tavęs, pasirodo, niekada nedirbo.', kodel: 'Vokelis dingsta pirmas, kai įmonei sunku. Kartu dingsta ir draudimas nuo tos dalies.' },
    bloga2: { pabaiga: 'bloga', t: 'Gegužę vokelio visai nėra. „Koks vokelis?“ – nustemba savininkas. Vis dar draugiškai.', kodel: 'Neoficialus pažadas laikosi ant geros nuotaikos. O tu ir įrašus turėjai, tik nepanaudojai.' },
  },
},
{
  id: 'pinigai-s8', v: 'Ausinės, kurios nutilo', pamoka: 'pinigai-8', pies: 'ausines', kabliukas: '89 €, aštuoni mėnesiai ir labai mandagus „negalim“.',
  mazgai: {
    pradzia: { t: 'Internetu pirktos ausinės už 89 € po aštuonių mėnesių nutilo. Pardavėjas atrašo: „Garantija šiai prekei – 6 mėnesiai. Labai apgailestaujam.“', v: [
      { t: '„Įstatyme – bent dveji metai. Prašau sutaisyti“', i: 'istatymas' }, { t: 'Išardau, gal ten tik laidelis', i: 'ardau' }, { t: 'Perku naujas, nervai brangesni', i: 'naujos' }] },
    istatymas: { t: '„Gal jas sušlapinot? Įrodykit, kad ne.“', v: [
      { t: '„Pirmais metais įrodinėti turiu ne aš“', i: 'gera' }, { t: 'Rašau ilgą istoriją, kaip jas saugojau', i: 'vidutine' }] },
    ardau: { t: 'Laidelis kaip laidelis. Dabar turi ausines, tris varžtelius ir vieną nežinomą detalę.', v: [
      { t: 'Surenku, parašau pardavėjui ir viską pasakau', i: 'vidutine2' }, { t: 'Klijuoju superklijais', i: 'bloga' }] },
    naujos: { t: '23:40. Naujos, 119 €. „Liko 2 vienetai! Žiūri 14 žmonių!“', v: [
      { t: 'Įsidedu į krepšelį ir einu miegoti', i: 'gera2' }, { t: 'Perku, kol neišgraibstė', i: 'bloga2' }] },
    gera: { pabaiga: 'gera', t: 'Po dviejų dienų: „Atsiųskit, pakeisim.“ Mandagumas niekur nedingo, tik kryptis pasikeitė.', kodel: 'ES pardavėjas atsako bent dvejus metus. O pirmais metais aiškintis, kodėl sugedo, turi jis, ne tu.' },
    gera2: { pabaiga: 'gera', t: 'Ryte krepšelis atrodo kvailai: vienetų vis dar „2“. Prie kavos parašai pardavėjui apie dvejus metus ir gauni pakeistas.', kodel: 'Viena naktis kainuoja nulį. O skubos užrašas nebuvo skirtas tavo naudai.' },
    vidutine: { pabaiga: 'vidutine', t: 'Susirašinėjat tris savaites, tada pakeičia. Tavo istorija apie dėkliuką visą skyrių sujaudino, bet nieko nelėmė.', kodel: 'Teisinti savęs nereikėjo. Vieno sakinio apie pirmus metus būtų užtekę.' },
    vidutine2: { pabaiga: 'vidutine', t: '„Kadangi ardėt, pakeisti negalim, bet pasiūlysim nuolaidą.“ Gauni 30 € nuolaidą kitoms ir vieną pamoką.', kodel: 'Pirma garantija, paskui atsuktuvas. Išardytą daiktą lengva nurašyti tau.' },
    bloga: { pabaiga: 'bloga', t: 'Ausinės dabar negroja, bet labai tvirtai. Garantijos klausti jau nebėra ko.', kodel: 'Kartu su ausinėmis užklijavai ir garantiją. Pirma reikėjo rašyti pardavėjui.' },
    bloga2: { pabaiga: 'bloga', t: 'Naujos spaudžia ausis. Senosios guli stalčiuje, nors jas būtų pakeitę nemokamai. Iš viso 208 €.', kodel: 'Pavargusi galva pirko vidurnaktį. Bet pirktas internetu naujas dar 14 dienų gali grąžinti, o senosioms garantija tebegalioja.' },
  },
},
];

export const mastymas = [
{
  id: 'mastymas-s5', v: 'Naujokė ir trys pavėlavimai', pamoka: 'mastymas-2', pies: 'velavimas', kabliukas: 'Tavo galva jau nusprendė. Liko surasti įrodymų.',
  mazgai: {
    pradzia: { t: 'Naujokė Ieva trečią kartą vėluoja. Galvoje jau užrašas: „Neatsakinga.“ Vadovas klausia, ką apie ją manai.', v: [
      { t: '„Vėlavo tris kartus. Kodėl – dar nežinau“', i: 'faktas' }, { t: '„Neatsakinga, visi tai mato“', i: 'verdiktas' }, { t: 'Pasižiūriu, ką dar blogo padarė', i: 'ieskau' }] },
    faktas: { t: '„Tai sužinok“, – sako vadovas. Ieva prie kavos aparato.', v: [
      { t: '„Matau, rytai sunkūs. Kas nutiko?“', i: 'gera' }, { t: '„Kodėl tu nuolat vėluoji?“', i: 'vidutine' }] },
    verdiktas: { t: 'Vadovas linkteli: „Tada per bandomąjį ir atsisveikinsim.“ Greitai kažkaip.', v: [
      { t: '„Palaukit. Pirma pasikalbėsiu su ja“', i: 'vidutine2' }, { t: 'Tyliu, juk jau pasakiau', i: 'bloga' }] },
    ieskau: { t: 'Per dieną randi viską: ilgą pietų pertrauką, neatsakytą laišką, net per garsų juoką. O kas sutvarkė visą ketvirčio ataskaitą, nepasižymėjai.', v: [
      { t: 'Klausiu savęs: kas mane perkalbėtų?', i: 'gera2' }, { t: 'Nešu sąrašą vadovui', i: 'bloga2' }] },
    gera: { pabaiga: 'gera', t: 'Pasirodo, pasikeitė autobuso grafikas, o paprašyti kito laiko ji nedrįso. Nuo pirmadienio pradeda pusvalandžiu vėliau ir niekada nevėluoja.', kodel: 'Pasakei faktą, o ne nuosprendį. Kol nežinai „kodėl“, trys pavėlavimai yra tik trys pavėlavimai.' },
    gera2: { pabaiga: 'gera', t: '„Jei būtų padariusi ką nors sunkaus.“ Atsiverti ataskaitą, o ten jos vardas. Sąrašą išmeti, o Ievą pasikvieti kavos.', kodel: 'Kas ieško blogo, tas randa. Klausimas „kas mane perkalbėtų?“ pasuka lempą į kitą pusę.' },
    vidutine: { pabaiga: 'vidutine', t: '„Atsiprašau, nebesikartos.“ Nesikartoja. Bet kad tada pasikeitė jos autobuso grafikas, sužinai tik po pusmečio, per kalėdinį vakarėlį.', kodel: '„Nuolat“ skamba kaip nuosprendis, ir žmogus ginasi. Smalsus klausimas atneša priežastį.' },
    vidutine2: { pabaiga: 'vidutine', t: 'Ieva lieka. Tik vadovas dabar į ją žiūri tavo akimis, ir tą užrašą nuvalyti užtrunka mėnesius.', kodel: 'Etiketę užklijuoti – sekundė. Gerai, kad spėjai pasakyti „palaukit“.' },
    bloga: { pabaiga: 'bloga', t: 'Ieva išeina. Po savaitės paaiškėja, kad pusę skyriaus darbo tyliai darė ji. Dabar ją darai tu.', kodel: 'Nuomonę palaikei faktu. Vieno klausimo prie kavos aparato būtų užtekę.' },
    bloga2: { pabaiga: 'bloga', t: 'Vadovas perskaito ir klausia: „O apie ataskaitą kodėl nieko?“ Sąrašas pasako daugiau apie tave nei apie Ievą.', kodel: 'Tai ir yra patvirtinimo šališkumas: matei tik tai, kas tiko išvadai.' },
  },
},
{
  id: 'mastymas-s6', v: '„Rizika perpus mažesnė!“', pamoka: 'mastymas-4', pies: 'plakatas', kabliukas: 'Vaistinėje šypsosi plakatas ir prašo 49 € per mėnesį.',
  mazgai: {
    pradzia: { t: 'Vaistinėje tėtis rodo į plakatą: „Papildas sumažina ligos riziką 50 %! Tik 49 € per mėnesį.“ Jau traukia kortelę.', v: [
      { t: '„Tėti, 50 procentų nuo ko?“', i: 'nuoko' }, { t: '„Imam, sveikata svarbiausia“', i: 'imam' }, { t: '„Čia viskas apgavystė“', i: 'apgavyste' }] },
    nuoko: { t: 'Vaistininkė randa mažą raštą: „Nuo 2 iš 1000 iki 1 iš 1000. Tyrimą užsakė gamintojas.“', v: [
      { t: '„Vadinasi, 999 iš 1000 nieko nepajus“', i: 'gera' }, { t: '„Bet perpus yra perpus“', i: 'vidutine' }] },
    imam: { t: 'Po trijų mėnesių – 147 €. Ir tėtis pasako: „O tų tabletėlių nuo spaudimo nuo tada nebeperku, juk abiem neužtenka.“', v: [
      { t: '„Stop. Skambinam šeimos gydytojai“', i: 'vidutine2' }, { t: '„Na, papildas juk irgi padeda“', i: 'bloga' }] },
    apgavyste: { t: 'Tėtis užsispiria: „Tau viskas apgavystė! Ir skiepai turbūt?“ Žmonės eilėje atsisuka.', v: [
      { t: '„Gerai, pažiūrėkim kartu, kas parašyta mažai“', i: 'gera2' }, { t: '„Pirk ką nori, tavo pinigai“', i: 'bloga2' }] },
    gera: { pabaiga: 'gera', t: 'Tėtis pasuka dėžutę rankoje ir padeda atgal. Už 49 € perkat jam gerus batus vaikščioti. Jis vaikšto.', kodel: '„Perpus“ ir „vienas iš tūkstančio“ gali būti tas pats skaičius. Reklama visada pasirenka pirmą.' },
    gera2: { pabaiga: 'gera', t: 'Tėtis pats perskaito garsiai: „Vienam iš tūkstančio… Užsakė gamintojas…“ Ir sako visai eilei: „Nu matot!“', kodel: 'Ne tu jį įtikinai, o skaičius. „Pažiūrėkim kartu“ veikia geriau nei „apgavystė“.' },
    vidutine: { pabaiga: 'vidutine', t: 'Perkat metams. 588 €. Tėtis sveikas. Ir kaimynas, kuris nieko negėrė, sveikas.', kodel: 'Perpus nuo labai mažo – vis tiek labai mažai. Klausk ne „kiek procentų?“, o „kiek žmonių iš tūkstančio?“.' },
    vidutine2: { pabaiga: 'vidutine', t: 'Gydytoja grąžina tikrus vaistus. Spaudimas jau buvo pašokęs. 147 € lieka vaistinei.', kodel: 'Gražus procentas nustūmė tai, kas tikrai veikia. Pirma skaičius iš tūkstančio, tada kortelė.' },
    bloga: { pabaiga: 'bloga', t: 'Rudenį tėtis ligoninėje: spaudimas. Gydytoja paima papildo dėžutę ir ilgai tyli.', kodel: 'Papildas nepakeičia gydytojo skirtų vaistų. O 50 % nuo dviejų iš tūkstančio tėčio neapsaugojo.' },
    bloga2: { pabaiga: 'bloga', t: 'Perka. Ir dar tris kitus, internetu, nes dabar tai principo reikalas.', kodel: '„Viskas apgavystė“ skamba kaip „tu kvailys“. Po to žmogus gina jau ne tabletę, o save.' },
  },
},
{
  id: 'mastymas-s7', v: 'Stebuklingi rytiniai pratimai', pamoka: 'mastymas-5', pies: 'manksta', kabliukas: 'Direktorius atrado sėkmės paslaptį. Ji prasideda 6 ryto.',
  mazgai: {
    pradzia: { t: 'Direktorius rodo skaidrę: „Skyrius, kuris mankštinasi 6 ryto, parduoda 30 % daugiau. Nuo pirmadienio mankštinamės VISI.“ Salė sustingsta.', v: [
      { t: '„O kiek jie pardavė prieš pradėdami?“', i: 'pries' }, { t: 'Ploju. Direktorius geriau žino', i: 'ploju' }, { t: '„Koreliacija – ne priežastis!“', i: 'pamoka' }] },
    pries: { t: 'Direktorius verčia skaidres atgal. „Hm. Irgi 30 % daugiau.“', v: [
      { t: '„Gal išbandom su vienu skyriumi du mėnesius?“', i: 'gera' }, { t: '„Štai! Vadinasi, mankšta – nesąmonė“', i: 'vidutine' }] },
    ploju: { t: 'Antra savaitė, 6:04. Tamsu, šalta, buhalterė verkia. Pardavimai tokie patys.', v: [
      { t: 'Pasiūlau palyginti skaičius prieš ir po', i: 'gera2' }, { t: 'Šokinėju toliau', i: 'bloga' }] },
    pamoka: { t: 'Direktorius: „Kas, atsiprašau?“ Kažkas prunkšteli.', v: [
      { t: '„Norėjau paklausti: gal jie ir anksčiau pardavė geriau?“', i: 'vidutine2' }, { t: '„Pasiskaitykit statistikos vadovėlį“', i: 'bloga2' }] },
    gera: { pabaiga: 'gera', t: 'Po dviejų mėnesių pardavimai nepasikeitė, bet trys žmonės mankštintis liko: jiems smagu. Visi kiti miega ir parduoda kaip parduodavo.', kodel: 'Galbūt energingi žmonės ir mankštinasi, ir gerai parduoda. Bandymas su palyginimu pasako daug daugiau nei viena skaidrė.' },
    gera2: { pabaiga: 'gera', t: 'Skaičiai sutampa iki kablelio. Direktorius atšaukia mankštą ir vietoj jos nuperka gerą kavos aparatą. Buhalterė tave apkabina.', kodel: 'Prieš ir po – paprasčiausias patikrinimas. Geriau vėlai nei visą žiemą 6 ryto.' },
    vidutine: { pabaiga: 'vidutine', t: 'Mankštą atšaukia visiems. Ir trims kolegoms, kuriems ji tikrai patiko. Dabar jie su tavimi nesisveikina.', kodel: 'Pardavimų ji nekelia, bet „nesąmonė“ – irgi per greita išvada. Užteko pasakyti „neįrodyta“.' },
    vidutine2: { pabaiga: 'vidutine', t: 'Paklausei antru bandymu, ir direktorius suklūsta. Mankštą atideda mėnesiui, kol „kas nors pažiūrės skaičius“.', kodel: 'Lotyniškas žodis nieko nepaaiškina. Paprastas klausimas – paaiškina.' },
    bloga: { pabaiga: 'bloga', t: 'Kovą serga pusė skyriaus, pardavimai krinta. Naujoje skaidrėje: „Mankštintis reikia DAUGIAU.“', kodel: 'Kai niekas neklausia „o kaip buvo prieš?“, bet koks rezultatas patvirtina idėją.' },
    bloga2: { pabaiga: 'bloga', t: 'Tave paskiria atsakingu žmogumi už mankštą. 5:45, su švilpuku.', kodel: 'Tiesa buvo tavo pusėje, tonas – ne. Klausimą žmogus priima, pamokymą – retai.' },
  },
},
{
  id: 'mastymas-s8', v: 'Treti studijų metai', pamoka: 'mastymas-7', pies: 'sasiuvinis', kabliukas: 'Dveji metai jau praėjo. Klausimas, kieno bus kiti dveji.',
  mazgai: {
    pradzia: { t: 'Treti teisės studijų metai. Per paskaitas sąsiuvinio kraštuose vis atsiranda nupiešti namai. Brolis: „Bet tu jau dvejus metus įdėjai!“', v: [
      { t: 'Klausiu: ar šiandien vėl rinkčiausi teisę?', i: 'klausimas' }, { t: 'Baigsiu. Dveji metai juk nedingsta', i: 'baigsiu' }, { t: 'Rytoj pat metu viską', i: 'metu' }] },
    klausimas: { t: 'Atsakymas ateina greitai: ne. Baisu tik dėl to, kas bus toliau.', v: [
      { t: 'Vasarą padirbu architektų biure, tada spręsiu', i: 'gera' }, { t: 'Nieko nesakau ir toliau piešiu kraštuose', i: 'vidutine' }] },
    baigsiu: { t: 'Diplomas. Dabar jau „ketveri metai įdėti“. Kontora siūlo vietą.', v: [
      { t: 'Imu, juk ne veltui mokiausi', i: 'bloga' }, { t: 'Klausiu iš naujo: ko noriu nuo šiandien?', i: 'vidutine2' }] },
    metu: { t: 'Laisvė! Iki antradienio. Antradienį klausia mama, trečiadienį – nuoma.', v: [
      { t: 'Susidarau planą: darbas dabar, architektūra rudenį', i: 'gera2' }, { t: 'Guliu ir laukiu ženklo', i: 'bloga2' }] },
    gera: { pabaiga: 'gera', t: 'Vasara biure: pusę laiko nuobodu, pusę – akys dega. Rudenį keiti studijas, ir šįkart žinai kodėl.', kodel: 'Praeiti metai nebalsuoja, balsuoja kiti. O pabandyti pigiau nei spėlioti.' },
    gera2: { pabaiga: 'gera', t: 'Vasarą neši padėklus, rudenį – brėžinius. Teisės egzaminai pravertė kartą: skaitant nuomos sutartį.', kodel: 'Mesti, kai beprasmiška, – ne silpnumas. Tik kitą dieną reikia plano, ne vien drąsos.' },
    vidutine: { pabaiga: 'vidutine', t: 'Po metų turi pilną sąsiuvinį namų ir tris skolas. Dekanatas paklausia už tave.', kodel: 'Atsakymą jau žinojai. Nieko nedaryti – irgi pasirinkimas, tik lėtas.' },
    vidutine2: { pabaiga: 'vidutine', t: 'Dvidešimt trejų pradedi iš naujo. Kurse visi jaunesni, ir niekam tai nerūpi. Tau irgi.', kodel: 'Klausimas veikia bet kada. Tiesiog dvejais metais anksčiau jis kainavo pigiau.' },
    bloga: { pabaiga: 'bloga', t: 'Keturiasdešimties ant darbo stalo guli bylos, o jų kraštuose – maži namai.', kodel: '„Jau tiek įdėta“ kasmet tampa svaresnis. Praeitų metų neatgausi, bet kitus dar gali rinktis.' },
    bloga2: { pabaiga: 'bloga', t: 'Ženklo nėra, yra skolos už nuomą. Žiemą grįži į teisę, nes „ten bent aišku“.', kodel: 'Išeiti nuo – tik pusė sprendimo. Kita pusė – kur.' },
  },
},
];

export const kunas = [
{
  id: 'kunas-s5', v: 'Milteliai mitochondrijoms', pamoka: 'kunas-1', pies: 'milteliai', kabliukas: 'Pusseserė sako, kad jos mitochondrijos pavargo. Vaistas kainuoja 60 €.',
  mazgai: {
    pradzia: { t: 'Pusseserė rodo telefoną: „Ląstelių energijos milteliai“, 60 €. „Mano mitochondrijos pavargo, čia parašyta!“ Pati miega po penkias valandas, nes naktimis žiūri serialą apie vikingus.', v: [
      { t: '„O iš ko ląstelės tą energiją gamina?“', i: 'klausimas' }, { t: '„Imkim du, gal bus nuolaida“', i: 'perkam' }, { t: '„Tai tau už kvailumą 60 €“', i: 'tyciojuosi' }] },
    klausimas: { t: '„Na… iš miltelių?“ Ji pati išgirsta, kaip tai skamba. „Gerai, tai iš ko?“', v: [
      { t: '„Iš pietų ir deguonies. Kiek tu šiandien miegojai?“', i: 'gera' }, { t: 'Piešiu ant servetėlės visą ląstelę', i: 'vidutine' }] },
    perkam: { t: 'Atvažiuoja du stiklainiai. Skonis – lyg kreida būtų susipykusi su mango. Sudėtis: cukrus, kofeinas, dažiklis.', v: [
      { t: 'Perskaitau etiketę balsu ir paklausiu, ar dar galima grąžinti', i: 'gera2' }, { t: 'Geriu toliau: juk žvalina', i: 'bloga' }] },
    tyciojuosi: { t: '„Ačiū, labai padėjai.“ Ji užverčia telefoną. Krepšelyje – jau trys stiklainiai, iš principo.', v: [
      { t: '„Atsiprašau. O kada tu paskutinį kartą išsimiegojai?“', i: 'vidutine2' }, { t: '„Tai ir pirk, man kas“', i: 'bloga2' }] },
    gera: { pabaiga: 'gera', t: 'Ji skaičiuoja ant pirštų. „Penkias… ir vakar penkias.“ Vikingai lieka savaitgaliui, 60 € – piniginėje. Po savaitės parašo: „Mitochondrijos atleido.“', kodel: 'Ląstelės energiją gamina iš maisto ir deguonies. Milteliai čia tik brangus tarpininkas. O jei nuovargis nepraeina ir išsimiegojus – pas gydytoją, ne į parduotuvę.' },
    gera2: { pabaiga: 'gera', t: 'Vienas stiklainis keliauja atgal, atidarytas lieka jums. Pusseserė ant jo užrašo: „Kreida su mango. 60 € pamoka.“', kodel: 'Etiketė pasakoja daugiau nei reklama. Cukrus ir kofeinas – ne remontas ląstelėms, o kava su kaukės kostiumu.' },
    vidutine: { pabaiga: 'vidutine', t: 'Servetėlė graži, branduolys pavyko. Bet ties „ATP“ ji užmiega tiesiog prie stalo.', kodel: 'Paaiškinimas geras, tik atsakymas jau miegojo priešais tave: jai trūksta ne biologijos, o miego.' },
    vidutine2: { pabaiga: 'vidutine', t: 'Tyla. „Prieš kokį mėnesį.“ Iš krepšelio du stiklainiai dingsta. Vienas lieka – už tą „kvailumą“.', kodel: 'Klausimas geras, tik atėjo po įgėlimo. Kai iš žmogaus pasišaipo, jis gina ne miltelius, o save.' },
    bloga: { pabaiga: 'bloga', t: 'Dvi savaites žvalu iki pietų, o naktį spoksai į lubas. Užsisakai dar vieną: „pavargo ir mano“.', kodel: 'Žvalino kofeinas. Jis atima miegą, paskui parduoda tau žvalumą atgal – už 60 €.' },
    bloga2: { pabaiga: 'bloga', t: 'Ateina visi trys stiklainiai. 180 €. Po mėnesio ji vis tiek pavargusi, tik dabar dar ir pykstanti.', kodel: 'Sukčiai laimi tada, kai artimi žmonės pasitraukia iš pokalbio. Užteko vieno klausimo: iš ko ląstelės gamina energiją?' },
  },
},
{
  id: 'kunas-s6', v: 'Tėčio „viskas gerai“', pamoka: 'kunas-3', pies: 'spaudimas2', kabliukas: 'Šventėje kažkas atsinešė spaudimo matuoklį. Žaidimas virto kitkuo.',
  mazgai: {
    pradzia: { t: 'Šeimos šventė. Močiutės matuoklis eina ratu kaip žaidimas. Tėčiui rodo 168/102. „Nesąmonė, aš puikiai jaučiuosi!“', v: [
      { t: '„Pasėdėk penkias minutes, pamatuosim dar“', i: 'dar' }, { t: '„Taip, matuoklis senas“', i: 'senas' }, { t: '„Tėti, tau tuoj infarktas!“', i: 'panika' }] },
    dar: { t: 'Po penkių minučių ramybės: 162/98. Tėtis nustoja juokauti.', v: [
      { t: 'Sutariam: savaitę matuoti ryte ir vakare, paskui pas gydytoją', i: 'gera' }, { t: '„Na, bent sumažėjo“, ir prie torto', i: 'vidutine' }] },
    senas: { t: 'Močiutė įsižeidžia ir pamatuoja save: 128/78, kaip visada. Matuoklis veikia.', v: [
      { t: '„Tada, tėti, sėsk dar kartą“', i: 'gera2' }, { t: 'Keičiu temą, nesinori gadinti šventės', i: 'bloga' }] },
    panika: { t: 'Tėtis išraudęs, mama verkia, močiutė ieško lašų. Matuoklis dabar rodo 181.', v: [
      { t: '„Atsiprašau. Sėdam visi, kvėpuojam, matuojam vėliau“', i: 'vidutine2' }, { t: 'Duodu jam močiutės vaistų', i: 'bloga2' }] },
    gera: { pabaiga: 'gera', t: 'Lapelis su keturiolika skaičių įtikina gydytoją per minutę. Vaistai, pasivaikščiojimai. Po mėnesio tėtis visiems matuoja spaudimą pats.', kodel: 'Aukšto spaudimo dažniausiai nejauti. Vienas matavimas – užuomina, savaitė matavimų – atsakymas.' },
    gera2: { pabaiga: 'gera', t: '163/99. Močiutė pergalingai žiūri į visus. Pirmadienį tėtis jau registruojasi pas gydytoją, nes su močiute nesiginčijama.', kodel: '„Puikiai jaučiuosi“ apie spaudimą nieko nesako. Skaičius – sako.' },
    vidutine: { pabaiga: 'vidutine', t: 'Prisimenat po metų, kai per darbo patikrą gydytoja pakelia antakius. Gerai, kad tik antakius.', kodel: 'Vis tiek buvo per aukštas, o tylus spaudimas laukia ir kenkia. Tortas palauktų.' },
    vidutine2: { pabaiga: 'vidutine', t: 'Po pusvalandžio 164/100. Pas gydytoją tėtis nueina, bet matuoklio nuo tada bijo kaip vapsvos.', kodel: 'Išgąstis spaudimą tik pakelia. Pirma ramybė, tada matavimas. O jei kartu skauda krūtinę, sunku kvėpuoti ar kalbėti – iškart 112.' },
    bloga: { pabaiga: 'bloga', t: 'Po pusantrų metų – insultas. Močiutės matuoklis visą tą laiką gulėjo stalčiuje. Veikiantis.', kodel: 'Tylus nereiškia nekaltas. Vieną nejaukią minutę verta iškentėti per bet kurią šventę.' },
    bloga2: { pabaiga: 'bloga', t: 'Po valandos tėtis nualpsta: svetima dozė spaudimą numušė per staigiai. Šventė baigiasi greitosios automobilyje.', kodel: 'Svetimi vaistai – ne pagalba. Vaistus ir dozę parenka gydytojas, ne močiutės stalčius.' },
  },
},
{
  id: 'kunas-s7', v: 'Trečia naktis be miego', pamoka: 'kunas-4', pies: 'nemiga', kabliukas: '01:40. Lubos labai įdomios. Rytoj – vairuoti.',
  mazgai: {
    pradzia: { t: 'Trečia naktis: 01:40, o tu spoksai į lubas. Popiet buvo dvi kavos, lovoje – telefonas. Ryte su kolege trys valandos kelio, vairuoji tu.', v: [
      { t: 'Telefoną į virtuvę, šviesą prigesinu, skaitau popierinę knygą', i: 'knyga' }, { t: 'Dar viena serija, vis tiek nemiegu', i: 'serija' }, { t: 'Skaičiuoju, kiek valandų dar liko', i: 'skaiciuoju' }] },
    knyga: { t: 'Trečias puslapis, akys limpa. 7:00 žadintuvas. Miegota penkias valandas.', v: [
      { t: 'Prašau kolegės vairuoti pirmą pusę', i: 'gera' }, { t: 'Dviguba kava ir langas pravertas', i: 'vidutine' }] },
    serija: { t: '03:20. Baigėsi serija, prasidėjo kita. Pagrindinis veikėjas irgi nemiega.', v: [
      { t: 'Išjungiu. Kelionę perkeliu į popietę', i: 'vidutine2' }, { t: 'Išmiegosiu savaitgalį, o ryte važiuosiu', i: 'bloga' }] },
    skaiciuoju: { t: '„Jei užmigsiu dabar – penkios. Dabar – keturios su puse.“ Kuo tiksliau skaičiuoji, tuo budriau.', v: [
      { t: 'Nusuku laikrodį į sieną ir atsikeliu paskaityti', i: 'gera2' }, { t: 'Geriu tėvų migdomųjų', i: 'bloga2' }] },
    gera: { pabaiga: 'gera', t: 'Užmiegi dar mašinoje, keleivio vietoje. Tą dieną paskutinė kava – 13:00, vakare telefonas – virtuvėje. Ketvirta naktis: 23:10 ir tyla.', kodel: 'Kava kraujyje laikosi iki aštuonių valandų, o telefonas žadina. Ir po penkių valandų miego geriau, kai vairuoja kitas.' },
    gera2: { pabaiga: 'gera', t: 'Po dvidešimties puslapių grįžti į lovą ir nebeprisimeni, kaip užmigai. Ryte vairuoja kolegė, popiet nebegeri kavos.', kodel: 'Laikrodis lovoje tik kelia įtampą. O kaltininkas buvo popietinė kava, ne tu.' },
    vidutine: { pabaiga: 'vidutine', t: 'Antroje kelio pusėje pabundi nuo ratų dundesio į kelkraščio juostą. Suki į artimiausią aikštelę ir drebančiomis rankomis užleidi vairą kolegei.', kodel: 'Kava paslepia mieguistumą, bet jo nepanaikina. Kai tik ji pasitraukia, visi žetonai susėda iškart.' },
    vidutine2: { pabaiga: 'vidutine', t: 'Klientas suraukia nosį, bet popietė tinka. Miegojai iki dešimtos ir vakare vėl nemiegi.', kodel: 'Gerai, kad ne už vairo. Bet kėlimasis vis kitu laiku kitą naktį vėl pavagia miegą.' },
    bloga: { pabaiga: 'bloga', t: 'Trečia valanda kelio, tiesi atkarpa, sekundė užmerktų akių. Griovys minkštas. Šįkart.', kodel: 'Savaitgalis nepadės, jei prie vairo sėdi šįryt, beveik be miego. Atšaukta kelionė – pigiausia avarija.' },
    bloga2: { pabaiga: 'bloga', t: 'Žadintuvo neišgirsti. Atsibundi pusę dvylikos, su dvylika praleistų skambučių ir medvilnine galva.', kodel: 'Svetimi migdomieji veikia ne pagal tavo tvarkaraštį. Dėl nemigos, kuri nepraeina, eik pas gydytoją.' },
  },
},
{
  id: 'kunas-s8', v: 'Biuro saldainių dubuo', pamoka: 'kunas-7', pies: 'dubuo', kabliukas: 'Dubuo stovi strategiškai: pakeliui visur.',
  mazgai: {
    pradzia: { t: 'Naujame biure dubuo saldainių stovi pakeliui į viską. Trečią savaitę kasdien ketvirtą popiet „nulūžti“. Pusryčiai – kava ir sausainis.', v: [
      { t: 'Rytoj pusryčiams avižos ir kiaušinis', i: 'avizos' }, { t: 'Nuo rytojaus jokio cukraus. Niekada', i: 'niekada' }, { t: 'Reikia energetinio, ir viskas', i: 'energetinis' }] },
    avizos: { t: 'Vienuoliktą netikėtai ramu. Ketvirtą popiet vis tiek norisi kažko. Dubuo mirkteli.', v: [
      { t: 'Obuolys ir riešutai iš stalčiaus', i: 'gera' }, { t: 'Vienas saldainis. Na, keturi', i: 'vidutine' }] },
    niekada: { t: 'Ketvirta diena be nieko. Sapnuoji tortą. Kolegė atneša gimtadienio pyragą.', v: [
      { t: 'Suvalgau gabalą ir ramiai gyvenu toliau', i: 'gera2' }, { t: 'Suvalgau pusę pyrago: vis tiek jau viskas prarasta', i: 'bloga' }] },
    energetinis: { t: 'Puslitris, beveik visa dienos cukraus riba. Valandą esi raketa. Paskui raketa krenta.', v: [
      { t: 'Kitą dieną vietoj jo – pietūs ir pasivaikščiojimas', i: 'vidutine2' }, { t: 'Antras energetinis', i: 'bloga2' }] },
    gera: { pabaiga: 'gera', t: 'Po dviejų savaičių pastebi, kad ketvirtos valandos duobės nebėra. Dubenį kažkas perstatė prie spausdintuvo. Tu.', kodel: 'Skaidulos ir baltymai sulėtina cukraus šuolį, tad nėra nuo ko kristi. O dubuo toliau nuo akių – mažiau valios reikia.' },
    gera2: { pabaiga: 'gera', t: 'Pyragas geras. Rytoj avižos, poryt gal vėl pyragas. „Niekada“ išbrauki iš žodyno.', kodel: 'Vienas gabalas nieko nesugadina, svarbu, ką valgai dažniausiai. Taisyklė, kurios laikaisi, geriau už tobulą.' },
    vidutine: { pabaiga: 'vidutine', t: 'Pusė šeštos, akys vėl merkiasi. Bet jau ne kasdien. Rytai geri, popietės dar derinamos.', kodel: 'Pusryčiai suveikė. Popiet trūko to paties: ko nors su skaidulomis po ranka.' },
    vidutine2: { pabaiga: 'vidutine', t: 'Veikia keistai gerai. Tik naktis po energetinio buvo kreiva: jame ir kofeino nemažai.', kodel: 'Cukrus duoda valandą, o pietūs – popietę. Dar dešimt minučių lauke, ir visai kitas žmogus.' },
    bloga: { pabaiga: 'bloga', t: 'Vakare bloga nuo pyrago ir pykčio. Kitą dieną dubuo vėl geriausias draugas, dabar jau dvigubai.', kodel: 'Griuvo ne valia, o taisyklė „niekada“. Po jos vienas gabalas atrodo kaip pabaiga.' },
    bloga2: { pabaiga: 'bloga', t: 'Širdis daužosi, rankos dreba, naktis be miego. Rytoj viskas nuo pradžių, tik jau su trimis.', kodel: 'Du puslitriai – cukraus gerokai per PSO ribą ir dar kofeinas. Nuovargio jie negydo, tik skolina iš rytojaus.' },
  },
},
];

export const igudziai = [
{
  id: 'igudziai-s5', v: 'Spragt, ir tamsu', pamoka: 'igudziai-1', pies: 'spragt', kabliukas: 'Relė krenta. Pakeli – vėl krenta. Kažkas namuose kaltas.',
  mazgai: {
    pradzia: { t: 'Šeštadienis, skalbi. Spragt – tamsu. Skydinėje nukritusi relė su mygtuku „T“. Pakeli – vėl krenta.', v: [
      { t: 'Ištraukiu viską iš lizdų ir pakeliu vėl', i: 'traukiu' }, { t: 'Laikau pakeltą pirštu', i: 'laikau' }, { t: 'Skambinu elektrikui, lai atvažiuoja', i: 'elektrikas' }] },
    traukiu: { t: 'Laikosi. Jungi po vieną: šaldytuvas – gerai, virdulys – gerai, skalbyklė – spragt.', v: [
      { t: 'Skalbyklės kištuką palieku ištrauktą, kviečiu meistrą', i: 'gera' }, { t: 'Įjungiu skalbyklę per ilgintuvą iš kito kambario', i: 'bloga' }] },
    laikau: { t: 'Nesilaiko ir pirštu. Kažkur tyliai zvimbia.', v: [
      { t: 'Paleidžiu. Traukiu kištukus po vieną', i: 'vidutine' }, { t: 'Kaimynas moka relę „apeiti“. Kviečiu jį', i: 'bloga2' }] },
    elektrikas: { t: '„Atvažiuosiu pirmadienį. O skalbyklę ištraukėt?“ – klausia balsas.', v: [
      { t: 'Ištraukiu – ir relė laikosi', i: 'gera2' }, { t: '„Ne, palauksiu jūsų“', i: 'vidutine2' }] },
    gera: { pabaiga: 'gera', t: 'Meistras parodo prakiurusį kaitintuvą: „Per jį srovė ėjo į korpusą.“ Kitą kartą prie būgno būtų buvusi tavo ranka.', kodel: 'Relė saugo tave, o ne skalbyklę. Ji krito ne be reikalo: rodė į kaltininką.' },
    gera2: { pabaiga: 'gera', t: '„Va ir viskas. Už patarimą telefonu neimu.“ Skalbyklę išveža remontuoti, elektriko nebereikia.', kodel: 'Ištraukti ir jungti po vieną gali bet kas. Elektrikas reikalingas, kai krenta ir be jokių prietaisų.' },
    vidutine: { pabaiga: 'vidutine', t: 'Randi: skalbyklė. Tik pirštas dar ilgai prisimena tą zvimbimą.', kodel: 'Jei relė krenta, ji tave gina. Ieškom, kas ją numuša, o ne kovojam su ja.' },
    vidutine2: { pabaiga: 'vidutine', t: 'Savaitgalis su žvakėmis ir tirpstančiais ledais. Pirmadienį meistras ištraukia skalbyklės kištuką ir paima 40 €.', kodel: 'Vienas ištrauktas kištukas būtų sutaupęs savaitgalį. Verta išbandyti prieš laukiant.' },
    bloga: { pabaiga: 'bloga', t: 'Tas pats prietaisas, tas pats gedimas. Spragt, ir šįkart kartu su dūmeliu iš skalbyklės.', kodel: 'Kalta skalbyklė, o ne lizdas. Radus kaltininką, jo nebejungiam niekur.' },
    bloga2: { pabaiga: 'bloga', t: 'Relė nebekrenta, visi patenkinti. Vakare skalbyklę paliečia sūnus. Jį nukrečia ir numeta į šoną. Naktį praleidžiat priimamajame.', kodel: 'Apeiti relę – tas pats, kas nupjauti saugos diržą, nes spaudžia.' },
  },
},
{
  id: 'igudziai-s6', v: 'Palapinė, vėjas ir virvė', pamoka: 'igudziai-6', pies: 'tentas', kabliukas: 'Tentas plaikstosi, lyja, visi žiūri į tave.',
  mazgai: {
    pradzia: { t: 'Stovyklavietė prie ežero. Vėjas plėšia tentą, lyja. Draugas ištiesia virvę: „Tu gi moki mazgus?“', v: [
      { t: 'Rišu kilpą: urvas, triušis, medis, atgal', i: 'kilpa' }, { t: 'Batų mazgas, tris kartus', i: 'batu' }, { t: 'Tiesiog apvynioju aplink medį', i: 'apvynioju' }] },
    kilpa: { t: 'Kilpa laiko, tentas įtemptas. Naktį girdi riksmą: žvejys iškrito iš valties, laikosi už bujos netoli kranto.', v: [
      { t: '112, gulu ant lieptelio ir metu kilpą', i: 'gera' }, { t: 'Šoku gelbėti, moku plaukti', i: 'bloga' }] },
    batu: { t: 'Laiko pusvalandį. Paskui mazgas ištirpsta kaip cukrus, ir tentas nuskrenda pas kaimynus.', v: [
      { t: 'Pasivejam ir rišu kilpą pagal piešinį telefone', i: 'vidutine' }, { t: 'Dabar penkis kartus batų mazgą', i: 'vidutine2' }] },
    apvynioju: { t: 'Vėjo gūsis. Virvė švilpteli per delną ir palieka raudoną ruožą.', v: [
      { t: 'Delną po vandeniu, o tada tikrą kilpą', i: 'gera2' }, { t: 'Laikysiu rankomis visą naktį', i: 'bloga2' }] },
    gera: { pabaiga: 'gera', t: 'Žvejys užsideda kilpą po pažastimis, ir keturiese pritraukiat jį į seklumą. Kol atvyksta gelbėtojai, šyla po visais jūsų miegmaišiais. Ryte atneša žuvies.', kodel: 'Ši kilpa neužsiveržia, todėl tinka žmogui. O tu likai ten, kur nuo tavęs yra naudos: ant krašto.' },
    gera2: { pabaiga: 'gera', t: 'Iš trečio karto triušis grįžta į urvą. Tentas laiko iki ryto. Vaikai prašo parodyti, ir po valandos moka geriau už tave.', kodel: 'Kilpa laiko ir paskui lengvai atsiriša. Trys bandymai lietuje, ir ranka jau prisimena.' },
    vidutine: { pabaiga: 'vidutine', t: 'Nuo ketvirto bandymo laiko. Miegot einat trečią nakties, bet sausi. Kaimynai prašo grąžinti jų kepsninę: parsitempėt ją kartu su tentu.', kodel: 'Batų mazgas tinka batui. Kai traukia vėjas, reikia kilpos, ir geriau ją išmokti prie stalo, ne lietuje.' },
    vidutine2: { pabaiga: 'vidutine', t: 'Dabar neatsiriša niekada. Ryte virvę pjaunat peiliu, o tentas šiek tiek trumpesnis.', kodel: 'Penki blogi mazgai – ne vienas geras. Geras laiko, kai reikia, ir atsiriša, kai nebereikia.' },
    bloga: { pabaiga: 'bloga', t: 'Šaltame vandenyje išsigandęs žvejys griebiasi tavęs. Abu iškelia tik gelbėtojai, ir abiem po to šalčio prireikia ligoninės.', kodel: 'Skęstantis kabinasi į viską. Virvė su kilpa pasiekia jį be tavęs, o krante lieka kas nors, kas traukia.' },
    bloga2: { pabaiga: 'bloga', t: 'Antrą nakties paleidi. Tentas ežere, miegmaišiai šlapi, visi važiuoja namo tylėdami.', kodel: 'Rankos pavargsta, mazgas – ne. Penkios minutės su batraiščiu namuose būtų išgelbėjusios išvyką.' },
  },
},
{
  id: 'igudziai-s7', v: 'Mišrainė po gimtadienio', pamoka: 'igudziai-7', pies: 'misraine', kabliukas: 'Trys kilogramai baltos mišrainės. Nuo pietų ant stalo.',
  mazgai: {
    pradzia: { t: 'Močiutės gimtadienis baigėsi 21 valandą. Ant stalo trys kilogramai baltos mišrainės. Stovi nuo 15:00. „Nešk namo, vaikeli, nebus kam valgyti!“', v: [
      { t: '„Ta, kur šaldytuve, – mielai. Šita stovėjo per ilgai“', i: 'sakau' }, { t: 'Imu, namie paragausiu', i: 'imu' }, { t: 'Imu ir iškepsiu, karštis viską užmuš', i: 'kepsiu' }] },
    sakau: { t: 'Močiutė suspaudžia lūpas: „Mes per karą ir ne tokią valgėm.“', v: [
      { t: '„Žinau. Bet už tave dar noriu dešimt gimtadienių“', i: 'gera' }, { t: '„Čia nuodai, mesk lauk!“', i: 'vidutine' }] },
    imu: { t: 'Namie kvepia normaliai. Atrodo irgi normaliai. 23 valanda, šaukštas rankoje.', v: [
      { t: 'Metu lauk, kvapas nieko nesako', i: 'gera2' }, { t: 'Vieną šaukštą, juk kvepia gerai', i: 'bloga' }] },
    kepsiu: { t: 'Kepta mišrainė atrodo kaip bausmė. Tėtis sako: „Aš tai valgysiu.“', v: [
      { t: '„Nuodų kaitra gali ir nesunaikinti. Į šiukšles“', i: 'vidutine2' }, { t: '„Skanaus“', i: 'bloga2' }] },
    gera: { pabaiga: 'gera', t: 'Močiutė juokiasi pro ašaras ir įdeda dėžutę iš šaldytuvo, su data. Kitais metais mišrainė ant stalo atkeliauja mažais dubenėliais.', kodel: 'Dvi valandos ant stalo – riba, per kaitrą – viena. O sakyti galima ir su meile.' },
    gera2: { pabaiga: 'gera', t: 'Kitą rytą šeimos grupėje: „Kam dar bloga po vakar?“ Penkios rankos. Tavęs tarp jų nėra.', kodel: 'Pavojingos bakterijos dažnai neturi nei kvapo, nei skonio. Tikrinam ne nosimi, o laikrodžiu.' },
    vidutine: { pabaiga: 'vidutine', t: 'Mišrainę išmeta. Močiutė savaitę kalba tik apie orą.', kodel: 'Dėl laiko – tiesa. Bet „nuodai“ apie darbą, kurį ji dirbo nuo šeštos ryto, skaudžiau nei apsinuodijimas.' },
    vidutine2: { pabaiga: 'vidutine', t: 'Tėtis liūdi, bet sveikas. Keptuvę tenka šveisti pusvalandį.', kodel: 'Kaitra užmuša bakterijas, bet kai kurių paliktų nuodų – ne. Tai buvo aišku dar prie stalo.' },
    bloga: { pabaiga: 'bloga', t: 'Pusė šešių ryto. Tu, vonia ir labai aiškus supratimas, kas yra šešios valandos ant stalo.', kodel: 'Paragauti – ne patikrinti. Šiltai stovėjęs maistas gali kvepėti puikiai.' },
    bloga2: { pabaiga: 'bloga', t: 'Tėtis dvi dienas geria tik vandenį. „Bet buvo skanu“, – šnabžda.', kodel: 'Šešias valandas šiltai stovėjusio maisto kepimas neišgelbsti: nuodai jau ten.' },
  },
},
{
  id: 'igudziai-s8', v: 'Trečias tas pats beržas', pamoka: 'igudziai-8', pies: 'berzas', kabliukas: 'Pilnas krepšys baravykų. Mašinos nėra niekur.',
  mazgai: {
    pradzia: { t: 'Krepšys pilnas baravykų, o beržą su dviguba viršūne matai trečią kartą. 17:10, temsta, telefone 18 %, ryšio nėra.', v: [
      { t: 'Atsisėdu ir klausausi', i: 'sedu' }, { t: 'Einu greitai viena kryptimi', i: 'einu' }, { t: 'Šaukiu, kol užkimstu', i: 'saukiu' }] },
    sedu: { t: 'Širdis nurimsta. Kelio negirdi, tik geniai. Kelnės iki kelių šlapios, 7 °C.', v: [
      { t: 'Skambinu 112, nors ryšio lyg ir nėra', i: 'skambina' }, { t: 'Rytoj išsiaiškinsiu, guluosi ant samanų', i: 'bloga' }] },
    skambina: { t: 'Susijungia! „Matau apytikslę vietą. Ką matot aplink?“ Liko 12 %.', v: [
      { t: 'Beržas, pelkė kairėje. Lieku vietoje, po savimi kraunu lapus', i: 'gera' }, { t: 'Padedu ragelį ir einu jų pasitikti', i: 'vidutine' }] },
    einu: { t: 'Po keturiasdešimties minučių – pelkė. Vienas batas liko joje. Visai tamsu.', v: [
      { t: 'Stop. Sėdu sausoje vietoje, skambinu 112', i: 'vidutine2' }, { t: 'Einu toliau, juk kažkur išeisiu', i: 'bloga2' }] },
    saukiu: { t: 'Atsiliepia tik varna. Balsas po dešimties minučių baigiasi. Kišenėje užčiuopi seną švilpuką.', v: [
      { t: 'Trys švilptelėjimai, pauzė. Ir skambinu 112', i: 'gera2' }, { t: 'Kopiu į medį, iš ten geriau girdėsis', i: 'bloga3' }] },
    gera: { pabaiga: 'gera', t: 'Po valandos tarp medžių šviečia žibintuvėliai. Sėdi ant lapų krūvos, sausas šalikas ant kojų. Baravykus dalinat visiems.', kodel: 'Likai ten, kur tave ieškojo. 112 dažnai susijungia per kito operatoriaus tinklą, o lapai laiko šilumą.' },
    gera2: { pabaiga: 'gera', t: 'Vieta nustatyta apytiksliai, o paskutinius tris šimtus metrų gelbėtojus atveda tavo švilpukas.', kodel: 'Švilpti galima valandų valandas, šaukti – ne. Trys garsai, pauzė, vėl trys – taip prašoma pagalbos.' },
    vidutine: { pabaiga: 'vidutine', t: 'Prasilenkiat. Randa tik po trijų valandų, per kilometrą nuo beržo, sušalusį žmogų su krepšiu.', kodel: 'Kai tavo vietą jau žino, geriausias žingsnis – jokio žingsnio.' },
    vidutine2: { pabaiga: 'vidutine', t: 'Susijungia. Ieško ilgai: esi toli nuo vietos, kur tave matė. Randa vidurnaktį, su vienu batu.', kodel: 'Paskubėjus nueini ne namo, o toliau. Gerai, kad sustojai, kol telefonas dar gyvas.' },
    bloga: { pabaiga: 'bloga', t: 'Trečią nakties dantys nebekalena. Tai blogas ženklas. Tave randa ryte, ligoninėje šildo dvi dienas.', kodel: 'Žemė atima šilumą greičiausiai, o šlapios kelnės – dar greičiau. Ir 112 taip ir nepabandei.' },
    bloga2: { pabaiga: 'bloga', t: 'Griovys, kurio nesimatė. Čiurna. Telefonas išsikrovė, kol švietei juo kelią.', kodel: 'Tamsoje kiekvienas žingsnis veda tolyn ir valgo bateriją. Sėsk, galvok, žiūrėk, planuok.' },
    bloga3: { pabaiga: 'bloga', t: 'Trečia šaka supuvusi. Dabar po beržu guli su išnarintu petimi.', kodel: 'Lipti nėra ko: pro medžius vis tiek nesimato. Švilpukas pigesnis už petį.' },
  },
},
];
