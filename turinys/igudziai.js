export const pamokos = [
{
  id: 'igudziai-1', v: 'Išmušė saugiklį. Tamsu', min: 5, pies: 'skydine',
  kabliukas: 'Skydinė atrodo baisiai. Kalba ji gana paprastai.',
  zingsniai: [
    { tipas: 'scena', t: 'Įjungei virdulį, skalbyklė sukasi, orkaitė kaista. Spragt – ir tamsu.', v: [
      { t: 'Išjungiu prietaisus, tada pakeliu nukritusį jungiklį', g: 2, p: 'Trys galingi daiktai vienu metu – per daug vienam laidui. Automatas suveikė teisingai: neleido jam įkaisti.' },
      { t: 'Iškart keliu jungiklį ir laikau, kad nenukristų', g: 0, p: 'Jis krenta, nes laidas perkraunamas. Laikai jį ranka – prašai, kad laidas užsidegtų.' },
      { t: 'Kviečiu elektriką', g: 1, p: 'Atvažiuos, išjungs virdulį ir paims 40 €. Pirma pabandyk be jo.' }] },
    { tipas: 'aiskink', a: 'Du sargai skydinėje', t: '**Automatas** saugo **laidus**: per daug prietaisų ar trumpasis jungimas – išsijungia.\n**Nuotėkio relė** saugo **tave**: jei srovė teka ne ten, pavyzdžiui, per žmogų, ji išjungia akimirksniu. Ją atpažinsi iš mygtuko „T“ arba „Test“.' },
    { tipas: 'eile', k: 'Relė krenta vis iš naujo. Kaip rasti kaltininką?', v: ['Ištraukti visus prietaisus iš lizdų', 'Pakelti relę', 'Jungti prietaisus po vieną', 'Radus tą, nuo kurio krenta, – jo nebenaudoti'], p: 'Krenta ir kai viskas ištraukta? Tada bėda laiduose ir čia jau tikrai elektriko darbas.' },
    { tipas: 'mitas', t: 'Jei paliesi abu laidus iš karto, nuotėkio relė gali neišsijungti', tiesa: true, p: 'Gali. Srovė teka per tave kaip per virdulį, ir relei viskas atrodo gerai. Todėl prieš lendant prie lizdo ar šviestuvo – jungiklis žemyn ir patikrini, ar tikrai nėra srovės.' },
    { tipas: 'daryk', pies: 'skydine', a: 'Nueik prie skydinės', t: 'Penkios minutės. Perspėk šeimą, kad trumpam mirktelės.', kas: 'sarasas', v: ['Radau skydinę (taip, kai kas ieško pirmą kartą)', 'Radau relę su mygtuku „T“ ir paspaudžiau – išsijungė', 'Pakėliau atgal', 'Užrašiau, kuris jungiklis kam'] },
  ],
  siandien: 'Paspausk mygtuką „T“ ant nuotėkio relės. Išsijungė – veikia. Įjunk atgal.',
  issinesk: ['**Automatas saugo laidus, relė – tave.**', '**Pirma ištrauk prietaisus, tada kelk.** Niekada nelaikyk per jėgą.', '**Krenta net viską ištraukus arba smirda degėsiais?** Nebejunk, kviesk elektriką.'],
  klausimai: [
    { k: 'Ką saugo nuotėkio relė?', v: ['Žmogų nuo elektros smūgio', 'Laidus nuo per didelės apkrovos', 'Šaldytuvą nuo sugedimo', 'Skaitiklį nuo klaidų'], kodel: 'Laidus nuo perkrovos saugo automatas.' },
    { k: 'Kam skirtas mygtukas „T“?', v: ['Patikrinti, ar relė dar veikia', 'Trumpam išjungti visą butą', 'Nustatyti laikmatį', 'Pakelti nukritusį jungiklį'], kodel: 'Paspaudei, o neišsijungė – kviesk elektriką.' },
    { k: 'Automatas krenta. Ką darai pirmiausia?', v: ['Išjungiu dalį prietaisų', 'Laikau jungiklį pakeltą', 'Dedu storesnį saugiklį', 'Keičiu lemputę'], kodel: 'Dažniausiai tai tiesiog per daug prietaisų vienu metu.' }],
  s: ['RCD', 'HSE_RCD'],
},
{
  id: 'igudziai-2', v: 'Vanduo ant grindų', min: 4, pies: 'ventilis',
  kabliukas: 'Potvynį sustabdo ne šluostė. Jį sustabdo rankena.',
  zingsniai: [
    { tipas: 'scena', t: 'Po kriaukle trūko žarnelė. Vanduo čiurkšlėmis, jau teka po šaldytuvu.', v: [
      { t: 'Užsuku pagrindinį ventilį', g: 2, p: 'Taip. Pirma – šaltinis, paskui – pasekmės. Žinai, kur jis? Ne? Tada ši pamoka ką tik atsipirko.' },
      { t: 'Bėgu šluosčių', g: 0, p: 'Šluostė sugeria pusę litro, o vamzdis per minutę duoda dešimt. Matematika prieš tave.' },
      { t: 'Bandau ranka užspausti skylę', g: 0, p: 'Rankos užimtos, rūbai šlapi, o ventilis vis dar atsuktas.' }] },
    { tipas: 'aiskink', a: 'Kur ieškoti', t: 'Bute – dažniausiai **tualete ar vonioje už durelių**, prie skaitiklių. Name – kur vamzdis įeina iš gatvės.\nSukamas ventilis – pagal laikrodžio rodyklę. Rankenėlė – **skersai vamzdžio** reiškia uždaryta.' },
    { tipas: 'mitas', pies: 'ventilis', t: 'Vandens ventilį verta pasukti ir tada, kai niekas nebėga', tiesa: true, p: 'Pasuk jį šiandien. Jei nesuktas dešimt metų, gali būti užstrigęs, ir geriau tai sužinoti ramų vakarą, o ne per potvynį. Nesisuka – nelaužk, kviesk santechniką.' },
    { tipas: 'scena', pies: 'lasa', t: 'Laša nuo lubų. Virš tavęs kaimynai, niekas neatidaro.', v: [
      { t: 'Išjungiu to kambario elektrą, pakišu dubenį, skambinu namo avarinei tarnybai ir fotografuoju', g: 2, p: 'Vanduo ir šviestuvas – pavojingas duetas. O nuotraukos prireiks draudimui.' },
      { t: 'Pastatau dubenį ir einu miegoti', g: 0, p: 'Naktį dubuo prisipildys, o lubos gali ir nukristi.' },
      { t: 'Pakišu dubenį ir laukiu, kol kaimynai grįš', g: 1, p: 'Dubuo – gerai. Bet vanduo jau šalia šviestuvo, o kaimynai gali būti Tenerifėje. Išjunk to kambario elektrą ir skambink avarinei tarnybai.' }] },
    { tipas: 'daryk', pies: 'ventilis', a: 'Dabar pat: dvi minutės', t: 'Nueik ir rask.', kas: 'sarasas', v: ['Radau pagrindinį ventilį', 'Pasukau ten ir atgal – juda', 'Parodžiau kitiems namuose', 'Įsirašiau namo avarinės tarnybos numerį'] },
  ],
  siandien: 'Nueik prie pagrindinio vandens ventilio, užsuk ir atsuk. Nesisuka – nelaužk, pasižymėk.',
  issinesk: ['**Pirma ventilis, paskui šluostė.**', '**Rankenėlė skersai vamzdžio** – uždaryta.', '**Parodyk visiems namuose.** Potvynis nelaukia, kol grįši.'],
  klausimai: [
    { k: 'Trūko vamzdis. Pirmas veiksmas?', v: ['Užsukti pagrindinį ventilį', 'Kloti rankšluosčius', 'Skambinti draudimui', 'Skambinti santechnikui ir laukti'], kodel: 'Kol vanduo teka, visa kita beprasmiška.' },
    { k: 'Ventilio rankenėlė skersai vamzdžio. Ką tai reiškia?', v: ['Uždaryta', 'Atidaryta', 'Sugedęs', 'Pusiau atidaryta'], kodel: 'Išilgai vamzdžio – vanduo teka, skersai – ne.' },
    { k: 'Laša nuo lubų šalia šviestuvo. Ko nepamiršti?', v: ['Išjungti to kambario elektrą', 'Uždaryti langą', 'Įjungti šviesą, kad geriau matytum', 'Pastumti sofą'], kodel: 'Vanduo laidus elektrai, o šviestuvas kaip tik jo kelyje.' }],
  s: ['READY'],
},
{
  id: 'igudziai-3', v: 'Dega keptuvė', min: 5, pies: 'keptuve',
  kabliukas: 'Viena stiklinė vandens paverčia vakarienę ugnies kamuoliu.',
  zingsniai: [
    { tipas: 'scena', t: 'Kepei bulves, atsiliepei telefonu. Grįžti – aliejus dega. Liepsna dar nedidelė, dangtis guli šalia.', v: [
      { t: 'Išjungiu kaitrą ir uždengiu dangčiu', g: 2, p: 'Taip. Be oro ugnis užgęsta. Dangčio nekelk bent pusvalandį: karštas aliejus gali užsidegti iš naujo. Neprieini saugiai – išeik, uždaryk duris, 112.' },
      { t: 'Pilu vandens', g: 0, p: 'Vanduo nugrimzta, akimirksniu virsta garais ir išmeta degantį aliejų iki lubų. Tai ugnies kamuolys, tikrąja prasme.' },
      { t: 'Nešu keptuvę į lauką, kol virtuvė dar nesudegė', g: 0, p: 'Degantis aliejus liejasi ant rankų. Numesi pusiaukelėje, ir degs jau koridorius.' }] },
    { tipas: 'aiskink', pies: 'gesintuvas', a: 'Gesintuvas: keturi judesiai', t: '**Ištrauk** kaištį. **Taikyk** į liepsnos apačią. **Spausk.** **Vedžiok** į šonus.\nTik jei ugnis maža ir už nugaros turi laisvas duris. Į degantį aliejų keptuvėje nepurkšk: srovė jį ištaškys.' },
    { tipas: 'spek', pies: 'detektorius', k: '2026 m. gaisruose iki lapkričio vidurio žuvo 65 žmonės. Kiek procentų jų namuose **nebuvo** dūmų detektoriaus?', min: 0, max: 100, zing: 1, ats: 98, vnt: '%', paklaida: 6, p: 'Dešimt eurų ir viena baterija. Lietuvoje detektoriai būste privalomi, bet svarbiau ne bauda, o kad per miegus dūmų neužuosi.' },
    { tipas: 'mitas', pies: 'detektorius', t: 'Dūmų detektorių geriausia kabinti virtuvėje, juk ten dega', tiesa: false, p: 'Virtuvėje jis klyks nuo kiekvieno blyno, kol išimsi bateriją. Kabink ant lubų ten, kur miegi, ir koridoriuje prie miegamųjų.' },
    { tipas: 'scena', pies: 'dumai', t: 'Naktis. Pypsi detektorius, koridoriuje dūmai, durų rankena karšta.', v: [
      { t: 'Neatidarau. Užkamšau plyšį, prie lango skambinu 112', g: 2, p: 'Karšta rankena reiškia, kad ugnis už durų. Uždarytos durys tau laimi brangių minučių.' },
      { t: 'Atidarau ir bėgu per dūmus, kol jų dar nedaug', g: 0, p: 'Dažniausiai žudo ne liepsna, o dūmai. Jei kelias laisvas ir rankena šalta – tada pažemiui ir lauk.' },
      { t: 'Neatidarau ir slepiuosi vonioje, ten vanduo', g: 1, p: 'Durų neatidarei – puiku. Bet vonioje dažniausiai nėra lango: nei oro, nei kas tave pamatys. Rinkis kambarį su langu.' }] },
  ],
  siandien: 'Paspausk dūmų detektoriaus mygtuką. Tyli arba detektoriaus nėra – jau žinai, ką daryti šią savaitę.',
  issinesk: ['**Degančiam aliejui – niekada vandens.** Išjunk, uždenk arba išeik.', '**Detektorius ten, kur miegi.** Šiandien, ne kada nors.', '**Karšta rankena – durų neatidaryk.**'],
  klausimai: [
    { k: 'Dega aliejus keptuvėje. Ko niekada nedaryti?', v: ['Pilti vandens', 'Išjungti kaitrą', 'Uždengti dangčiu', 'Išeiti ir kviesti 112'], kodel: 'Vanduo virsta garais ir išmeta degantį aliejų į viršų.' },
    { k: 'Kur kabinti dūmų detektorių?', v: ['Ant lubų ten, kur miegama', 'Virtuvėje, tiesiai virš viryklės', 'Ant grindų, nes dūmai leidžiasi', 'Balkone'], kodel: 'Per miegus kvapo nejauti, reikia garso.' },
    { k: 'Kur taikyti gesintuvą?', v: ['Į liepsnos apačią', 'Į liepsnos viršūnę', 'Į dūmus virš ugnies', 'Į lubas'], kodel: 'Dega ne liepsna, dega daiktas po ja.' }],
  s: ['LONDONAS', 'USFA_VIRTUVE', 'USFA_GESINTUVAS', 'LRT_DETEKTORIAI'],
},
{
  id: 'igudziai-4', v: 'Dujos, kurių neužuosi', min: 5, pies: 'smalkes',
  kabliukas: 'Visiems namuose skauda galvą. Tai ne oras.',
  zingsniai: [
    { tipas: 'scena', t: 'Žiema, kūrenate krosnį. Vakare tau skauda galvą, žmonai bloga, vaikas mieguistas. Išeini malkų, ir pasidaro geriau.', v: [
      { t: 'Visi laukan, 112, atgal neinam', g: 2, p: 'Taip. Skauda **visiems**, o lauke palengvėja – klasikinis smalkių parašas.' },
      { t: 'Visiems po tabletę ir miegoti', g: 0, p: 'Baisiausias variantas. Nuo smalkių miegantis žmogus tiesiog nebepabunda.' },
      { t: 'Turbūt virusas, matuoju temperatūrą', g: 1, p: 'Panašu į gripą, tik be temperatūros ir visiems iškart. Tada pirma laukan, paskui diagnozės.' }] },
    { tipas: 'aiskink', a: 'Kodėl jos tokios klastingos', t: 'Smalkės **bespalvės, bekvapės, beskonės**. Kraujas jas griebia mieliau už deguonį, ir kūnas dūsta, nors kvėpuoji.\nAtsiranda visur, kur kas nors dega ir trūksta oro: krosnis, dujinis katilas, kepsninė, generatorius, automobilis garaže.' },
    { tipas: 'mitas', pies: 'langas', t: 'Kepsnine galima šildytis viduje, jei pravertas langas', tiesa: false, p: 'Ne. Langas nespėja. Kepsninė, turistinė viryklė ir generatorius – tik lauke, o generatorius dar ir bent 6 metrai nuo langų.' },
    { tipas: 'scena', pies: 'krosnis', t: 'Krosnis baigia kūrentis, dar rusena. Gaila šilumos, norisi uždaryti sklendę.', v: [
      { t: 'Laukiu, kol žarijos visai užges', g: 2, p: 'Kol žarijos rausvos, jos gamina smalkes, o uždaryta sklendė tas smalkes grąžina į kambarį.' },
      { t: 'Uždarau, kad laikytų iki ryto', g: 0, p: 'Taip Lietuvoje ir apsinuodijama kiekvieną žiemą. Už šilumą tai per didelė kaina.' },
      { t: 'Uždarau pusiau: ir šilta, ir saugu', g: 1, p: 'Pusė sklendės – pusė smalkių kambaryje. Kol žarijos rausvos, ji turi būti atvira.' }] },
    { tipas: 'daryk', pies: 'daviklis', a: 'Smalkių daviklis', t: 'Tai ne tas pats, kas dūmų detektorius.', kas: 'sarasas', v: ['Turiu smalkių daviklį arba įsidėjau į pirkinių sąrašą', 'Jis netoli miegamojo', 'Paspaudžiau „Test“ – pypsi', 'Kaminas šiemet valytas', 'Pas senelius yra toks pat'] },
  ],
  siandien: 'Pažiūrėk, kas pas tave dega: krosnis, dujos, židinys. Kada paskutinį kartą kas nors tikrino kaminą?',
  issinesk: ['**Skauda visiems, lauke geriau** – laukan ir 112.', '**Sklendę uždaryk tik visai užgesus.**', '**Kepsninė ir generatorius – niekada viduje.**'],
  klausimai: [
    { k: 'Kas labiausiai išduoda smalkes?', v: ['Namuose skauda galvą, lauke praeina', 'Aštrus kvapas, kaip dujų', 'Matomi pilki dūmai palubėje', 'Staiga pakilusi temperatūra'], kodel: 'Kvapo ir spalvos jos neturi, tad stebėk žmones.' },
    { k: 'Kada galima uždaryti krosnies sklendę?', v: ['Kai žarijos visai užgeso', 'Kai liepsna sumažėja, bet dar šilta', 'Prieš miegą, kad laikytų šilumą', 'Kai kambaryje šilta'], kodel: 'Kol žarijos rusena, jos vis dar gamina smalkes.' },
    { k: 'Ar dūmų detektorius įspės apie smalkes?', v: ['Ne, reikia atskiro daviklio', 'Taip, smalkės juk irgi dūmai', 'Taip, jei pakeista baterija', 'Taip, bet tik virtuvėje'], kodel: 'Smalkės nėra dūmai. Yra dvigubų prietaisų, bet tai turi būti parašyta.' }],
  s: ['CDC_CO', 'NHS_CO'],
},
{
  id: 'igudziai-5', v: 'Nuleista padanga, lyja', min: 6, pies: 'ratas',
  kabliukas: 'Dvidešimt minučių, kurias verta mokėti mintinai.',
  zingsniai: [
    { tipas: 'scena', t: 'Užmiesčio kelias, vakaras. Vairas traukia į šoną, girdi „plapt plapt“.', v: [
      { t: 'Avarinis signalas ir lėtai iki lygios vietos', g: 2, p: 'Domkratui reikia kieto pagrindo, o automobiliui – užtraukto rankinio stabdžio. Ratlankis brangus, bet gyvybė brangesnė: geriau 200 metrų lėtai nei stovėti posūkyje.' },
      { t: 'Staigiai stabdau, kur esu, kol ratas nenulėkė', g: 0, p: 'Su nuleista padanga staigus stabdymas mėto automobilį. O už posūkio kažkas dar važiuoja.' },
      { t: 'Važiuoju namo, tik 20 km', g: 0, p: 'Atvažiuosi be padangos, be ratlankio ir be pusės algos.' }] },
    { tipas: 'spek', pies: 'trikampis', k: 'Kiek mažiausiai metrų už automobilio statyti avarinį trikampį **užmiestyje**?', min: 5, max: 150, zing: 5, ats: 50, vnt: 'm', paklaida: 5, p: 'Gyvenvietėje – ne arčiau kaip 25 m. Išlipi tamsoje? Pirma ryškiaspalvė liemenė, ir laikyk ją **salone**, ne bagažinėje.' },
    { tipas: 'eile', k: 'Kokia tvarka keičiamas ratas?', v: ['Atlaisvinti veržles, kol ratas dar ant žemės', 'Pakelti domkratu', 'Nuimti ratą ir uždėti atsarginį', 'Prisukti veržles ranka', 'Nuleisti ir priveržti kryžmai'], p: 'Dažniausia klaida – pirma pakelti. Tada suki veržlę, o sukasi visas ratas.' },
    { tipas: 'mitas', t: 'Po automobiliu, kurį laiko tik domkratas, galima trumpam palįsti', tiesa: false, p: 'Niekada, nė ranka. Domkratas skirtas kelti, o ne laikyti. Automobilis nukrinta be perspėjimo.' },
    { tipas: 'aiskink', pies: 'ratas', a: 'Kada pakviesti pagalbą', t: '**Automagistralėje.** Išlipk pro duris, kurios toliau nuo eismo, atsistok už atitvaro ir kviesk pagalbą.\nTen kiti lekia 130, o tu klūpi prie jų juostos. Joks ratas to nevertas.\nIr dar: su siauru atsarginiu ratu dažniausiai galima važiuoti ne greičiau kaip 80 km/h.' },
    { tipas: 'daryk', pies: 'ratas', a: 'Patikrink bagažinę, kol sausa', t: 'Kartą atidaryk ir pažiūrėk.', kas: 'sarasas', v: ['Yra atsarginis ratas arba remonto rinkinys', 'Atsarginis ne tuščias', 'Domkratas ir raktas veržlėms', 'Trikampis, liemenė, žibintuvėlis', 'Žinau, kur mašinoje dedamas domkratas'] },
  ],
  siandien: 'Atidaryk bagažinę ir rask atsarginį ratą, domkratą ir liemenę. Neturi automobilio – paklausk to, kas veža.',
  issinesk: ['**Atlaisvink ant žemės**, tik tada kelk.', '**Trikampis:** 25 m mieste, 50 m už jo.', '**Magistralėje – už atitvaro** ir kviesk pagalbą.'],
  klausimai: [
    { k: 'Kada atlaisvinti rato veržles?', v: ['Kol ratas dar ant žemės', 'Kai automobilis pakeltas', 'Kai ratas nuimtas', 'Nereikia'], kodel: 'Pakeltas ratas suksis kartu su veržle.' },
    { k: 'Kokiu mažiausiu atstumu statyti trikampį ne gyvenvietėje?', v: ['50 metrų', '5 metrų', '15 metrų', '200 metrų'], kodel: 'Gyvenvietėje – 25 metrai.' },
    { k: 'Kaip priveržti veržles?', v: ['Kryžmai, po truputį', 'Iš eilės ratu, iškart iki galo', 'Tik dvi', 'Užtenka priveržti ranka'], kodel: 'Kryžmai ratas prisispaudžia lygiai. Po kelių dešimčių kilometrų patikrink dar kartą.' }],
  s: ['KET', 'RAC'],
},
{
  id: 'igudziai-6', v: 'Du mazgai visam gyvenimui', min: 5, pies: 'mazgas',
  kabliukas: 'Triušis išlenda iš urvo, apibėga medį ir grįžta namo.',
  zingsniai: [
    { tipas: 'aiskink', a: 'Kilpa, kuri neslysta', t: 'Kilpinis mazgas. Padarai **urvą** (mažą kilpelę). **Triušis** (galas) išlenda iš urvo, apibėga **medį** (ilgąją virvę) ir grįžta į urvą. Patrauki.\nKilpa nesusiveržia, o paskui lengvai atsiriša. Valčiai pririšti, tentui įtempti, daiktui pakelti. Tik pasitikrink: kai virvė laisva, mazgas gali atsirišti pats.' },
    { tipas: 'eile', pies: 'mazgas', k: 'Sudėk triušio kelionę', v: ['Padarai urvą – mažą kilpelę', 'Triušis išlenda iš urvo', 'Apibėga aplink medį', 'Grįžta į urvą', 'Patrauki medį – mazgas susiveržia'], p: 'Vaikai išmoksta per penkias minutes, suaugę – per dešimt, nes ginčijasi su triušiu.' },
    { tipas: 'mitas', pies: 'mazgas2', t: 'Paprastu batų mazgu saugu surišti dvi virves, kai kažkas kabo', tiesa: false, p: 'Tiesusis mazgas tinka dovanai, batui ar tvarsčiui. Kai nuo mazgo priklauso žmogus ar sunkus daiktas – ne: jis išslysta kaip tik tada, kai patiki.' },
    { tipas: 'scena', pies: 'tiltelis', t: 'Draugas nukrito nuo lieptelio, laikosi, bet pats neišlips. Turi virvę.', v: [
      { t: 'Šaukiu, skambinu 112, metu neslystančią kilpą', g: 2, p: 'Kilpa neužverš jam krūtinės. Tu – ant tvirto pagrindo, geriausia gulomis.' },
      { t: 'Šoku pas jį', g: 0, p: 'Dabar vandenyje du, o krante – niekas. Nemokytam gelbėtojui šokti nereikia.' },
      { t: 'Metu virvę be kilpos, tegul stipriai laikosi rankomis', g: 1, p: 'Virvė – gerai, bet sušalusios rankos jos neišlaiko. Kilpa laiko pati.' }] },
    { tipas: 'daryk', pies: 'mazgas', a: 'Paimk batraištį', t: 'Arba kroviklio laidą, triušiui vis tiek. Aplink stalo koją.', kas: 'sarasas', v: ['Pavyko vieną kartą žiūrint', 'Pavyko nežiūrint į piešinį', 'Pavyko užmerktomis akimis', 'Išmokiau dar vieną žmogų'] },
  ],
  siandien: 'Paimk batraištį ir penkis kartus užrišk kilpinį mazgą. Triušis iš urvo, aplink medį, atgal.',
  issinesk: ['**Urvas, triušis, medis.** Kilpa, kuri neslysta.', '**Tiesusis mazgas** – dovanoms ir tvarsčiams, ne svoriui.', '**Žmogui kelti ar laipioti** mokykis su instruktoriumi, ne čia.'],
  klausimai: [
    { k: 'Kuo ypatingas kilpinis mazgas?', v: ['Kilpa neslysta ir paskui lengvai atsiriša', 'Kilpa traukiant vis labiau veržiasi', 'Jo neįmanoma atrišti be peilio', 'Jis tinka tik plonai virvei'], kodel: 'Todėl jį renkasi buriuotojai ir gelbėtojai.' },
    { k: 'Kam NETINKA tiesusis (batų) mazgas?', v: ['Virvėms, ant kurių kabo žmogus', 'Dėžei ar dovanai perrišti', 'Tvarsčiui ant rankos sutvirtinti', 'Šiukšlių maišui užrišti'], kodel: 'Jis gali išslysti be jokio perspėjimo.' },
    { k: 'Kokia triušio kelionė?', v: ['Iš urvo, aplink medį, atgal į urvą', 'Į urvą, aplink medį ir ten pasilieka', 'Aplink medį du kartus ir į krūmus', 'Per tvorą'], kodel: 'Urvas – kilpelė, triušis – virvės galas, medis – ilgoji dalis.' }],
  s: ['MAZGAS_KILPA', 'MAZGAS_TIESUS'],
},
{
  id: 'igudziai-7', v: 'Ar dar galima valgyti?', min: 5, pies: 'saldytuvas',
  kabliukas: 'Nosis – puiki kvepalams. Bakterijoms – nelabai.',
  zingsniai: [
    { tipas: 'scena', t: 'Vakar vakare plovas liko ant viryklės. Rytas. Kvepia puikiai.', v: [
      { t: 'Metu lauk', g: 2, p: 'Skaudu, bet taip. Per naktį šiltai stovėjęs maistas – poilsio namai bakterijoms. Kvapo jos dažnai neturi.' },
      { t: 'Pakaitinu gerai, bakterijos žus', g: 0, p: 'Bakterijos – taip. Bet kai kurios spėja palikti nuodų, kurių kaitra nesunaikina.' },
      { t: 'Paragauju truputį patikrinti', g: 0, p: 'Patikrinsi, tik ne taip, kaip norėtum. Atsakymas ateis po šešių valandų.' }] },
    { tipas: 'spek', k: 'Kiek valandų pagamintas maistas gali stovėti ant stalo?', min: 1, max: 12, zing: 1, ats: 2, vnt: 'val.', paklaida: 0, p: 'O per kaitrą, kai daugiau nei 32 °C, – tik valandą. Prisimink kitą kartą per gimtadienį, kai mišrainė stovi nuo trijų.' },
    { tipas: 'aiskink', pies: 'termometras', a: 'Pavojinga zona: nuo 4 iki 60 °C', t: 'Čia bakterijos dauginasi greičiausiai. Tad maistas turi būti arba **šaltas**, arba **karštas**, bet ne „toks šiltukas“.\nŠaldytuve – ne daugiau kaip **4–5 °C**. Pigus termometras ant lentynos dažnai nustebina.' },
    { tipas: 'mitas', pies: 'saldytuvas', t: 'Karšto maisto į šaldytuvą dėti negalima', tiesa: false, p: 'Galima, tik nedidelėmis porcijomis plokščiuose induose. Pilnas penkių litrų puodas sriubos vėsta visą naktį, ir per vidurį šilta – štai kur bėda.' },
    { tipas: 'mitas', pies: 'saldytuvas', t: 'Likučius iš šaldytuvo verta suvalgyti per tris–keturias dienas', tiesa: true, p: 'Paskui – loterija. Užsirašyk datą ant dėžutės, nes ketvirtadienį niekas neprisimena, kurios dienos ta sriuba. Nespėsi – šaldyk.' },
  ],
  siandien: 'Atidaryk šaldytuvą ir išmesk virtą maistą, kuris stovi ilgiau nei keturias dienas. Kvapu nepasikliauk.',
  issinesk: ['**2 valandos ant stalo.** Per kaitrą – viena.', '**Šaldytuvas iki 5 °C**, likučiai 3–4 dienas.', '**Kvapas nieko neįrodo.** Abejoji – mesk.'],
  klausimai: [
    { k: 'Kiek laiko pagamintas maistas gali stovėti kambaryje?', v: ['Iki 2 valandų', 'Iki 8 valandų', 'Per naktį, jei uždengtas', 'Kol kvepia'], kodel: 'Karštą dieną – tik valandą.' },
    { k: 'Kiek dienų laikyti likučius šaldytuve?', v: ['3–4 dienas', '1–2 savaites', '7–10 dienų', 'Tik iki vakaro'], kodel: 'Nespėsi suvalgyti – į šaldiklį.' },
    { k: 'Ar kvapas parodo, kad maistas saugus?', v: ['Ne, bakterijos gali ir nekvepėti', 'Taip, sugedęs maistas visada dvokia', 'Taip, jei paragavus irgi skanu', 'Tik mėsos ir žuvies'], kodel: 'Kvapas išduoda gedimą, o ne pavojų. Tai skirtingos bakterijos.' }],
  s: ['CDC_MAISTAS', 'KANADA_MAISTAS', 'UNL_LIKUCIAI', 'FDA_ELEKTRA'],
},
{
  id: 'igudziai-8', v: 'Pasiklydau miške', min: 5, pies: 'miskas',
  kabliukas: 'Grybų pilnas krepšys. O tako – nė vieno.',
  zingsniai: [
    { tipas: 'scena', t: '16 valanda, spalis. Supranti, kad šitą beržą matai trečią kartą.', v: [
      { t: 'Sustoju, atsisėdu, pažiūriu bateriją ir laiką', g: 2, p: 'Taip. Pasiklydę žmonės eina ratais ir vis greičiau. Pirmas teisingas žingsnis – jokio žingsnio.' },
      { t: 'Einu greičiau, kol dar šviesu: kelias turi būti visai čia pat', g: 0, p: 'Panika mėgsta greitį. Po valandos būsi toliau, rūbai šlapi, jėgų nebėra, ir tada tikrai sutems.' },
      { t: 'Lipu į medį apsižiūrėti', g: 0, p: 'Kelio vis dar nežinai, o koja jau išnarinta.' }] },
    { tipas: 'aiskink', a: 'Sėsk. Galvok. Žiūrėk. Planuok.', t: '**Sėsk** – širdis nurims.\n**Galvok** – kada paskutinį kartą žinojai, kur esi?\n**Žiūrėk** – ką girdi? Kelią, geležinkelį, šunis?\n**Planuok** – jei abejoji, lik vietoje. Ieško ten, kur tave matė paskutinį kartą.' },
    { tipas: 'mitas', pies: 'telefonas112', t: '112 gali veikti ir tada, kai tavo operatorius ryšio nerodo', tiesa: true, p: 'Gali: jungiasi per bet kurio operatoriaus tinklą, net be SIM. Skambučio metu jie gauna tavo apytikslę vietą, bet papasakok ir ką matai.' },
    { tipas: 'scena', pies: 'saltis', t: 'Temsta, 6 °C, megztinis šlapias. Laukti dar valandą.', v: [
      { t: 'Šlapią keičiu sausu, sausi lapai po manim, kepurė', g: 2, p: 'Kūnas šąla ir virš nulio, ypač šlapias. Daugiausia šilumos atima žemė, tad po savimi krauk daugiau nei ant savęs.' },
      { t: 'Išgeriu iš gertuvės „sušilti“', g: 0, p: 'Alkoholis tik apgauna: oda sušyla, o vidus šąla greičiau.' },
      { t: 'Guluosi ant žemės taupyti jėgas', g: 0, p: 'Jėgas sutaupysi, šilumą atiduosi samanoms.' }] },
    { tipas: 'daryk', pies: 'miskas', a: 'Prieš kitą grybavimą', t: 'Penkios minutės automobilyje.', kas: 'sarasas', v: ['Pasakiau kam nors, kur einu ir kada grįšiu', 'Telefonas įkrautas, žemėlapis atsisiųstas ir veikia be ryšio', 'Pažymėjau automobilio vietą', 'Švilpukas, vanduo, ryški striukė'] },
  ],
  siandien: 'Atsisiųsk į telefoną savo rajono žemėlapį, kad jis veiktų be interneto.',
  issinesk: ['**Sustok ir sėsk.** Neik greičiau.', '**112 bandyk net be ryšio padalų.**', '**Izoliuokis nuo žemės**, nusivilk šlapią. Alkoholis nešildo: šiluma nuo jo išeina per odą.'],
  klausimai: [
    { k: 'Supratai, kad pasiklydai. Pirmas veiksmas?', v: ['Sustoti ir atsisėsti', 'Eiti greičiau, kol dar šviesu', 'Sukti atgal ta kryptimi, kuri atrodo teisinga', 'Lipti į medį ir apsižvalgyti'], kodel: 'Be plano tik tolsti nuo vietos, kur tavęs ieškos.' },
    { k: 'Tavo operatorius ryšio nerodo. Ar verta skambinti 112?', v: ['Taip, padės kito operatoriaus tinklas', 'Ne, be savo operatoriaus neveiks', 'Tik jei veikia internetas', 'Tik jei telefone yra lietuviška SIM'], kodel: '112 veikia net be SIM kortelės.' },
    { k: 'Kodėl alkoholis nesušildo?', v: ['Šiluma iš vidaus išeina per odą', 'Alkoholis gertuvėje būna per šaltas', 'Sušildo, bet tik valandai ar dviem', 'Jis šildo tik rankas ir kojas'], kodel: 'Oda kaista, o svarbiausi organai šąla.' }],
  s: ['DEC_MISKAS', 'BPC', 'NHS_SALTIS'],
},
];

export const situacijos = [
{
  id: 'igudziai-s1', v: 'Bulvės, telefonas ir liepsna', pamoka: 'igudziai-3', pies: 'keptuve', kabliukas: 'Dvi minutės pokalbio. Kambaryje dūmai.',
  mazgai: {
    pradzia: { t: 'Grįžti į virtuvę: aliejus dega, liepsna dar nedidelė. Dangtis kabo šalia, gesintuvas – koridoriuje.', v: [
      { t: 'Išjungiu kaitrą ir iš šono užslenku dangtį', i: 'dangtis' }, { t: 'Čiumpu puodą vandens', i: 'vanduo' }, { t: 'Išeinu, uždarau duris, 112', i: 'iseina' }] },
    vanduo: { t: 'Kaukštelėjimas, šnypštimas, ir ugnies stulpas liečia lubas. Rankovė rusena.', v: [{ t: 'Laukan, durys, 112, ranka po vandeniu', i: 'bloga' }] },
    dangtis: { t: 'Tyla. Po dangčiu dar šnypščia. Praėjo dvi minutės.', v: [
      { t: 'Nieko neliečiu bent pusvalandį, atidarau langą', i: 'gera' }, { t: 'Pakeliu pažiūrėti', i: 'vel' }] },
    vel: { t: 'Oras grįžta – grįžta ir liepsna. Tau prieš nosį.', v: [{ t: 'Dedu dangtį atgal ir nebekeliu', i: 'vidutine' }, { t: 'Nešu į balkoną', i: 'bloga2' }] },
    iseina: { t: 'Durys uždarytos, visi laiptinėje. Dispečeris klausia: „Ar viduje kas nors liko?“', v: [{ t: '„Ne. Trečias aukštas, 12 butas“', i: 'gera2' }, { t: '„Katė!“, ir bėgu atgal', i: 'bloga3' }] },
    gera: { pabaiga: 'gera', t: 'Nukentėjo tik bulvės ir gartraukio filtras. Kitą dieną nuperki dūmų detektorių ir miegamajam.', kodel: 'Kaitra, dangtis, laikas. Ir dangčio nekėlei – tai sunkiausia dalis.' },
    gera2: { pabaiga: 'gera', t: 'Ugniagesiai atvyksta po šešių minučių. Sudegė virtuvė, bet ne namai ir ne žmonės. Katė sėdi ant kaimynės.', kodel: 'Uždarytos durys sulaikė ugnį. Virtuvę atstatysi.' },
    vidutine: { pabaiga: 'vidutine', t: 'Antakių nebėra, visa kita vietoje.', kodel: 'Karštas aliejus vėl užsidega, vos gauna oro. Pusvalandis – ne perdėjimas.' },
    bloga: { pabaiga: 'bloga', t: 'Ranką gydo tris savaites, virtuvę – tris mėnesius. Puodas vandens kainavo brangiausiai gyvenime.', kodel: 'Vanduo karštame aliejuje akimirksniu virsta garais ir ištaško ugnį. Kaitra, dangtis, laikas.' },
    bloga2: { pabaiga: 'bloga', t: 'Aliejus išsilieja ant rankos ties slenksčiu. Keptuvė krenta, dega jau ir kilimas.', kodel: 'Degančios keptuvės niekas nenuneša iki galo. Dangtis ir laikas.' },
    bloga3: { pabaiga: 'bloga', t: 'Ugniagesiai išneša tave, prisikvėpavusį dūmų. Katė sėdi ant kaimynės. Ji išėjo pirma.', kodel: 'Dūmai nugali per kelis įkvėpimus. Pasakyk ugniagesiams, kas liko, jie turi kaukes.' },
  },
},
{
  id: 'igudziai-s2', v: 'Daviklis pypsi 3 nakties', pamoka: 'igudziai-4', pies: 'pyp3', kabliukas: 'Tikriausiai baterija. Tikriausiai.',
  mazgai: {
    pradzia: { t: '3:12. Smalkių daviklis pypsi be perstojo. Lauke −9 °C, krosnis kūrenta vakare. Dūmų nėra, kvapo nėra.', v: [
      { t: 'Žadinu visus, laukan su striukėmis', i: 'lauke' }, { t: 'Išimu bateriją, ryt pažiūrėsiu', i: 'baterija' }, { t: 'Pauostau. Nekvepia, vadinasi, gerai', i: 'uosto' }] },
    uosto: { t: 'Smalkės bekvapės. Atsistojai ir pajutai: galva sunki, kojos minkštos.', v: [{ t: 'Žadinu visus ir laukan', i: 'lauke' }, { t: 'Prisėdu minutei', i: 'bloga' }] },
    baterija: { t: 'Tylu. Guliesi. Skauda galvą, bet miegoti norisi labai.', v: [{ t: 'Palauk… galva skauda. Laukan!', i: 'lauke2' }, { t: 'Miegu', i: 'bloga' }] },
    lauke: { t: 'Visi automobilyje, 112 iškviestas. Duktė: „Pamiršau telefoną, tik minutei!“', v: [{ t: 'Niekas niekur neina', i: 'gera' }, { t: 'Tik greitai', i: 'vidutine' }] },
    lauke2: { t: 'Sūnų teko nešti, jis nebeatsibudo pats. Lauke po minutės atsimerkė.', v: [{ t: '112 ir į ligoninę visi', i: 'vidutine2' }] },
    gera: { pabaiga: 'gera', t: 'Ugniagesiai pamatuoja: koncentracija pavojinga. Kaltas užsikimšęs kaminas. Daviklis kainavo 25 eurus.', kodel: 'Patikėjai prietaisu, ne nosimi, ir niekas negrįžo atgal.' },
    vidutine: { pabaiga: 'vidutine', t: 'Visi gyvi. Kelios valandos deguonies ligoninėje ir labai tylus rytas.', kodel: 'Smalkės kaupiasi kraujyje kiekvieną minutę viduje. Net jei bėgi „tik telefono“.' },
    bloga: { pabaiga: 'bloga', t: 'Ryte į darbą neatėjai. Kaimynai iškvietė tarnybas.', kodel: 'Daviklis pypsi ne tada, kai tau blogai, o prieš tai. Baterijos perspėjimas – retas pyptelėjimas, o ne nuolatinis.' },
    vidutine2: { pabaiga: 'vidutine', t: 'Visi gyvi. Kelios valandos deguonies ligoninėje. Sūnus klausia, kodėl neprisimena, kaip išėjo.', kodel: 'Daviklis pypsi – iškart laukan, galvosi lauke.' },
  },
},
{
  id: 'igudziai-s3', v: 'Sekmadienis, 23:00, vanduo iš po kriauklės', pamoka: 'igudziai-2', pies: 'ventilis', kabliukas: 'Apačioje gyvena ponia, kuri ką tik pasidarė remontą.',
  mazgai: {
    pradzia: { t: 'Girdi čiurlenimą. Po virtuvės kriaukle trūkusi žarnelė, ant grindų jau centimetras vandens.', v: [
      { t: 'Bėgu prie pagrindinio ventilio tualete', i: 'ventilis' }, { t: 'Metu rankšluosčius', i: 'ranksluosciai' }, { t: 'Skambinu namo avarinei tarnybai', i: 'avarine' }] },
    ranksluosciai: { t: 'Šeši rankšluosčiai, visi permirkę. Skambutis į duris: ponia iš apačios.', v: [{ t: '„Atsiprašau! Ar žinot, kur ventiliai?“', i: 'ventilis' }, { t: 'Neatidarau', i: 'bloga' }] },
    ventilis: { t: 'Ventilis nesisuka. Paskutinį kartą jį kažkas suko, kai dar mokėjom litais.', v: [
      { t: 'Yra dar mažas kranelis po pačia kriaukle – jį!', i: 'kranelis' }, { t: 'Suku replėmis iš visų jėgų', i: 'reples' }, { t: 'Skambinu namo avarinei', i: 'avarine' }] },
    reples: { t: 'Trakšt. Dabar bėga ir iš čia.', v: [{ t: 'Avarinė: tegul užsuka visą stovą', i: 'vidutine' }] },
    avarine: { t: '„Atvyksim per 40 minučių, stovą užsuks budintis.“', v: [{ t: 'Pakišu kibirą, išjungiu virtuvės elektrą, įspėju apačią', i: 'vidutine2' }] },
    kranelis: { t: 'Pasisuko! Tyla. Ant grindų balos.', v: [{ t: 'Nusileidžiu pas ponią, kartu pažiūrim lubas, fotografuoju', i: 'gera' }, { t: 'Einu miegoti, gal nepastebės', i: 'vidutine3' }] },
    gera: { pabaiga: 'gera', t: 'Dėmė delno dydžio. Draudimas padengia, ponia vaišina arbata. Pirmadienį santechnikas pakeičia ir ventilį.', kodel: 'Šaltinis pirma. Ir nusileidai pas kaimynus: dėmę žmonės atleidžia, slėpimą – ne.' },
    vidutine: { pabaiga: 'vidutine', t: 'Stovą užsuka. Visa laiptinė iki pirmadienio be vandens ir jau žino, kurio buto numeris kaltas.', kodel: 'Užstrigusio ventilio nelaužk. O geriausia jį pasukti kartą per pusmetį, kai nieko nebėga.' },
    vidutine2: { pabaiga: 'vidutine', t: 'Per 40 minučių nubėgo daug, bet elektra išjungta ir apačia įspėta.', kodel: 'Padarei beveik viską. Mažas kranelis po kriaukle būtų sutaupęs pusvalandį.' },
    bloga: { pabaiga: 'bloga', t: 'Naujos lubos guli ant naujų ponios grindų.', kodel: 'Rankšluostis prieš vamzdį pralaimi visada. Ir duris atidaryk: ji galėjo žinoti, kur ventilis.' },
    vidutine3: { pabaiga: 'vidutine', t: 'Septintą ryto skambutis į duris. Ponia su telefonu, jame dvidešimt lubų nuotraukų.', kodel: 'Vandenį sustabdei puikiai. Bet dėmę žmonės atleidžia, slėpimą – ne.' },
  },
},
{
  id: 'igudziai-s4', v: 'Ratas, naktis, magistralė', pamoka: 'igudziai-5', pies: 'ratas', kabliukas: 'A1, 22:40. Vilkikai praskrieja per metrą.',
  mazgai: {
    pradzia: { t: 'Magistralė, tamsu, lyja. Dešinė galinė padanga leidžia orą. Už 200 metrų – degalinė.', v: [
      { t: 'Avarinės, lėtai kelkraščiu iki degalinės', i: 'degaline' }, { t: 'Stoju čia ir keičiu', i: 'stoja' }, { t: 'Stoju čia, visi liekam viduje, skambinu pagalbai', i: 'vidutine' }] },
    stoja: { t: 'Atidarai dureles, vėjas nuo vilkiko vos neišplėšia jų iš rankų.', v: [
      { t: 'Liemenė, išlipu per keleivio pusę, visi už atitvaro', i: 'atitvaras' }, { t: 'Greitai pakeisiu, 15 minučių', i: 'bloga' }] },
    atitvaras: { t: 'Stovit už atitvaro. Vaikas sako: „Šalta, einam į mašiną.“', v: [{ t: 'Ne, liekam čia. Apgaubiu jį ir skambinu kelio pagalbai', i: 'gera' }, { t: 'Gerai, palauksim viduje', i: 'vidutine' }] },
    degaline: { t: 'Atšliaužei. Šviesu, lygu. Atsarginis ratas yra.', v: [
      { t: 'Atlaisvinu veržles, tada keliu', i: 'keicia' }, { t: 'Pirma pakeliu, tada suku', i: 'sukasi' }] },
    sukasi: { t: 'Veržlė nesisuka, sukasi ratas. Automobilis ant domkrato svyra.', v: [{ t: 'Nuleidžiu ir pradedu iš naujo teisingai', i: 'keicia' }, { t: 'Spardau raktą', i: 'vidutine2' }] },
    keicia: { t: 'Atsarginis uždėtas. Siauras, su lipduku „80“.', v: [{ t: 'Priveržiu kryžmai ir važiuoju iki 80', i: 'gera2' }, { t: 'Lekiu 130, jau vėlu', i: 'vidutine3' }] },
    gera: { pabaiga: 'gera', t: 'Pagalba atvyksta po 50 minučių. Per tą laiką vienas automobilis pervažiuoja kelkraščio liniją. Jūsų ten nebuvo.', kodel: 'Magistralėje saugiausia vieta – už atitvaro, ne automobilyje ir ne prie rato.' },
    gera2: { pabaiga: 'gera', t: 'Namie pusę pirmos. Rankos juodos, savivertė aukšta.', kodel: 'Ratlankis kainuoja mažiau nei kelkraštis naktį. Ir veržles atsukai ant žemės.' },
    vidutine: { pabaiga: 'vidutine', t: 'Nieko nenutiko. Bet kelio darbuotojas pasako, kiek kartų būtent taip nutinka.', kodel: 'Stovintis automobilis kelkraštyje yra taikinys. Šalta už atitvaro geriau nei šilta jame.' },
    vidutine2: { pabaiga: 'vidutine', t: 'Veržlė pasidavė, bet kreivai. Servise ją gręžia pusę dienos ir skaičiuoja kiekvieną minutę.', kodel: 'Tvarka: atlaisvink ant žemės, tada kelk, keisk, priveržk kryžmai.' },
    bloga: { pabaiga: 'bloga', t: 'Vilkiko veidrodis praeina per dešimt centimetrų nuo galvos. Kitas gali nebepraeiti.', kodel: 'Greitkelio kelkraštyje ratus keičia tik tie, kurie atvažiuoja su švyturėliais.' },
    vidutine3: { pabaiga: 'vidutine', t: 'Ties 120 vairas ima drebėti taip, kad barška dantys. Likusius 40 km važiuoji 70, su avarinėmis.', kodel: 'Siauras ratas skirtas iki 80. Ant jo net parašyta.' },
  },
},
];
