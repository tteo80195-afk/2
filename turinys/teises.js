export const pamokos = [
{
  id: 'teises-1', v: 'Sustabdė policija. Ir ką dabar?', min: 6, pies: 'policija',
  kabliukas: 'Ką gali jie, ką gali tu ir kodėl ginčytis kelkraštyje neverta.',
  zingsniai: [
    { tipas: 'scena', t: 'Eini vakare namo. Prie tavęs prieina du žmonės: „Policija. Dokumentus.“ Vienas be uniformos.', v: [
      { t: '„Gal galit parodyti pažymėjimą?“', g: 2, p: 'Normalus, teisėtas prašymas. Pareigūnas turi prisistatyti, o be uniformos ar tau paprašius – parodyti pažymėjimą. Perskaityk pavardę.' },
      { t: 'Nieko nesakau ir greitai pereinu į kitą gatvės pusę', g: 0, p: 'Jei jie tikri – atrodys kaip bėgimas. Iš paprasto patikrinimo pasidarysi sau nuotykį.' },
      { t: 'Iškart atiduodu dokumentą', g: 1, p: 'Nieko baisaus. Bet be uniformos bet kas gali pasakyti „policija“. Pirma pažymėjimas, tada dokumentas.' }] },
    { tipas: 'aiskink', pies: 'policija2', a: 'Klausk trijų dalykų', t: '**Kas jūs?** **Kodėl mane sustabdėt?** **Ar mane sulaikot, ar galiu eiti?**\nTrečias klausimas svarbiausias. Sako „galit eiti“ – atsisveikini ir eini. Sulaiko – nuo tos minutės skaičiuojamas laikas ir atsiranda tavo teisės.' },
    { tipas: 'citata', patikrinta: true, pies: 'konstitucija', a: 'Laisvė – ne malonė', c: '„Žmogaus laisvė neliečiama. […] Niekam neturi būti atimta laisvė kitaip, kaip tokiais pagrindais ir pagal tokias procedūras, kokias yra nustatęs įstatymas.“', is: 'Konstitucijos 20 straipsnis', t: 'Žmonių kalba: „nes man taip atrodo“ – ne pagrindas. Turi būti įstatymas ir tvarka.' },
    { tipas: 'spek', pies: 'laikas48', k: 'Įtaria nusikaltimu ir sulaiko. Per kiek valandų turi atvežti pas teisėją arba paleisti?', min: 6, max: 96, zing: 6, ats: 48, vnt: 'val.', paklaida: 6, p: 'Bet tai nusikaltimo atvejis. Dėl smulkaus nusižengimo laikoma daug trumpiau: paprastai iki 5 valandų, o jei reikia surašyti protokolą – iki 7.' },
    { tipas: 'scena', pies: 'tyliu', t: 'Komisariate sako: „Papasakok, kaip viskas buvo, ir greičiau eisi namo.“ Tave įtaria.', v: [
      { t: '„Noriu advokato. Iki tol parodymų neduosiu“', g: 2, p: 'Tai ne prisipažinimas, o tavo teisė. Advokatas – nuo sulaikymo arba pirmos apklausos. Neturi pinigų – skiria valstybė.' },
      { t: 'Papasakoju viską, juk nieko blogo nepadariau', g: 1, p: 'Nekalti žmonės irgi susipainioja, ypač trečią nakties. Paskui tą painiavą skaitys teisme.' },
      { t: 'Sugalvoju gražesnę versiją', g: 0, p: 'Tylėti gali. Melas tik sukuria antrą problemą.' }] },
    { tipas: 'mitas', t: 'Tylėjimas dar nieko neįrodo: gali neliudyti prieš save', tiesa: true, p: 'Konstitucija draudžia versti liudyti prieš save, šeimą ir artimus giminaičius. Tik nesupainiok: pasakyti savo vardą – ne tas pats, kas liudyti prieš save.' },
  ],
  siandien: 'Įsirašyk telefone tris klausimus: „Kas jūs? Kodėl sustabdėt? Ar mane sulaikot?“',
  issinesk: ['**Pažymėjimas, priežastis, „ar mane sulaikot?“** Ramiu balsu.', '**Prieš save liudyti neprivalai.** Advokatas – nuo sulaikymo ar pirmos apklausos.', '**Ginčykis raštu, ne kelkraštyje.** Skundas veikia, stumdymasis – ne.'],
  klausimai: [
    { k: 'Pareigūnas be uniformos prašo dokumento. Ko pirma paprašyti?', v: ['Prisistatyti ir parodyti pažymėjimą', 'Parodyti teismo leidimą mane tikrinti', 'Pakviesti du liudytojus', 'Nieko, prašyti tokių dalykų negaliu'], kodel: 'Prisistatyti – jo pareiga. O tau tai apsauga nuo apsimetėlių.' },
    { k: 'Koks klausimas parodo, kokioje padėtyje esi?', v: ['„Ar mane sulaikot, ar galiu eiti?“', '„Ar žinot, kad aš viską filmuoju?“', '„Kur jūsų viršininkas ir kokia jo pavardė?“', '„Kiek man dabar kainuos bauda?“'], kodel: 'Nuo sulaikymo skaičiuojamas laikas ir įsijungia teisės.' },
    { k: 'Įtariamąjį per 48 valandas reikia…', v: ['pristatyti pas teisėją arba paleisti', 'nuteisti arba išteisinti', 'apklausti bent tris kartus su advokatu', 'perkelti į kalėjimą'], kodel: 'Taip sako Konstitucijos 20 straipsnis: dėl suėmimo sprendžia teismas, ne policija.' },
    { k: 'Prieš ką neprivalai liudyti?', v: ['Prieš save, šeimos narius ir artimus giminaičius', 'Prieš save, kaimynus ir bendradarbius', 'Tik prieš save, prieš kitus privalai', 'Privalai prieš visus'], kodel: 'Konstitucijos 31 straipsnis.' }],
  s: ['KONSTITUCIJA', 'POLICIJOS_IST', 'ANK', 'BPK'],
},
{
  id: 'teises-2', v: 'Alga vėluoja jau trečią savaitę', min: 6, pies: 'alga',
  kabliukas: '„Rytoj tikrai pervesim“ galiojimo laikas baigėsi vakar.',
  zingsniai: [
    { tipas: 'scena', t: 'Alga vėluoja. Vadovas: „Klientas nesumokėjo, palauk dar savaitėlę, mes gi šeima.“', v: [
      { t: 'Parašau laišką su suma ir data', g: 2, p: 'Taip. Pokalbis virtuvėje išgaruoja, laiškas lieka. Rašai mandagiai, bet su skaičiais ir data.' },
      { t: 'Laukiu, nenoriu gadinti santykių', g: 0, p: 'Kol lauki, bėga terminas skųstis. O santykius gadina tas, kuris nemoka.' },
      { t: 'Nebeinu į darbą, kol nesumokės', g: 0, p: 'Pavojinga: gali pavirsti tavo pravaikšta. Pirma raštas, paskui komisija.' }] },
    { tipas: 'aiskink', pies: 'kalendorius', a: 'Kada alga jau vėluoja', t: 'Mokėti turi ne rečiau kaip **du kartus per mėnesį**, nebent prašei mokėti kartą.\nJei sutartyje neparašyta kitaip, už praėjusį mėnesį – **ne vėliau kaip per 10 darbo dienų** jam pasibaigus. Todėl pirma atsidaryk savo sutartį.' },
    { tipas: 'mitas', t: 'Jei klientas nesumokėjo įmonei, įmonė gali nemokėti tau', tiesa: false, p: 'Verslo rizika – savininko. Jis ir pelnu su tavim nesidalija, kai klientas sumoka laiku. Už kiekvieną pavėluotą dieną dar priklauso delspinigiai. Jų dydį kasmet tvirtina ministras, tad šių metų skaičių pasitikrink vdi.lrv.lt.' },
    { tipas: 'aiskink', pies: 'dgk', a: 'Darbo ginčų komisija: nemokama', t: 'Tai ne teismas, togų nebus. Prašymą rasi Darbo inspekcijos puslapyje **vdi.lrv.lt**. Pridedi sutartį, laiškus, banko išrašą. Advokato nereikia.\nTuri išspręsti per mėnesį. Kartais pratęsia dar vienu.' },
    { tipas: 'aiskink', pies: 'laiskas', a: 'Laimėjai, o pinigų vis tiek nėra?', t: 'Sprendimas įsiteisėja po mėnesio, jei niekas nepadavė į teismą. Tada **tu** neši jį antstoliui: pats jis neateis.\nDar gali prašyti komisijos skirti darbdaviui baudą: iki **500 eurų** už kiekvieną praleistą savaitę, ne ilgiau kaip už 6 mėnesius. Ji atitenka tau.' },
    { tipas: 'spek', pies: 'kalendorius', k: 'Per kiek mėnesių turi kreiptis dėl nesumokėtos algos?', min: 1, max: 24, zing: 1, ats: 3, vnt: 'mėn.', paklaida: 1, p: 'Trys mėnesiai nuo tada, kai sužinojai. O jei ginčiji **atleidimą** – tik **vienas** mėnuo. Čia nemažai kas ir pavėluoja.' },
    { tipas: 'mitas', t: 'Atleisti už tai, kad kreipeisi į darbo ginčų komisiją, negalima', tiesa: true, p: 'Negalima. Žinoma, visko pasitaiko. Todėl laiškų apie algą kopijas laikyk ir asmeniniame pašte, ne tik darbo.' },
  ],
  siandien: 'Atsiversk darbo sutartį ir rask eilutę, kurią dieną turi ateiti alga.',
  issinesk: ['**Raštu, su skaičiais ir data.** Tą pačią savaitę.', '**Darbo ginčų komisija – nemokama.** Dėl algos per 3 mėnesius.', '**Dėl atleidimo – tik 1 mėnuo.** Nelauk.'],
  klausimai: [
    { k: 'Per kiek laiko kreiptis į darbo ginčų komisiją dėl nesumokėtos algos?', v: ['Per 3 mėnesius', 'Per 1 mėnesį', 'Per 6 mėnesius', 'Per 3 metus'], kodel: 'Skaičiuojama nuo tada, kai sužinojai ar turėjai sužinoti.' },
    { k: 'O dėl neteisėto atleidimo?', v: ['Per 1 mėnesį', 'Per 3 mėnesius', 'Per pusmetį', 'Per metus'], kodel: 'Čia terminas trumpesnis, ir dėl to daug kas pralošia dar prieš pradžią.' },
    { k: 'Kiek kainuoja kreiptis į darbo ginčų komisiją?', v: ['Nieko', '50 eurų', '10 % skolos', 'Advokato honorarą'], kodel: 'Ji veikia prie Darbo inspekcijos, ir advokato nereikia.' },
    { k: 'Pirmas žingsnis, kai alga vėluoja?', v: ['Parašyti darbdaviui su suma ir data', 'Nebeiti į darbą, kol nesumokės visko', 'Paskambinti ir gražiai paprašyti dar kartą', 'Palaukti dar vieną mėnesį'], kodel: 'Raštas tampa įrodymu, o neatėjimas – tavo problema.' }],
  s: ['DK', 'DK_228', 'DK_232', 'VDI_ALGA', 'VDI_DGK', 'VDI_VYKDYMAS'],
},
{
  id: 'teises-3', v: 'Šeimininkas nori, kad išsikraustytum', min: 6, pies: 'nuoma',
  kabliukas: 'Butas jo. Bet namai – tavo, kol teismas nepasakė kitaip.',
  zingsniai: [
    { tipas: 'scena', t: 'Penktadienio vakarą žinutė: „Radau brangesnius nuomininkus. Iki sekmadienio išsikraustyk, kitaip pakeisiu spyną.“', v: [
      { t: 'Atrašau: „Turime sutartį. Iškeldinti gali tik teismas“', g: 2, p: 'Trumpai, ramiai ir jau turi įrodymą. Išsaugok jo žinutę – ji tau dar pravers.' },
      { t: 'Pakuojuosi. Butas gi jo', g: 0, p: 'Daug kas taip ir daro, nes nežino. Nuosavybė jo, bet nuomos sutartis – abiejų.' },
      { t: 'Nustoju mokėti nuomą, tegul žino, kaip elgtis su žmonėmis', g: 0, p: 'Taip padovanoji jam priežastį. Jei nemoki tris mėnesius, savininkas sutartį jau gali nutraukti per teismą.' }] },
    { tipas: 'aiskink', pies: 'teismas', a: 'Iškelti gali tik teismas', t: 'Ne savininkas, ne jo pusbrolis, ne policija jo prašymu. **Teismo sprendimas**, o tada **antstolis**.\nSpynos keitimas, daiktai laiptinėje, išjungtas vanduo – ne „priemonės“, o savavaliavimas.' },
    { tipas: 'spek', pies: 'kalendorius', k: 'Sutartis neterminuota. Prieš kiek mėnesių savininkas turi įspėti raštu?', min: 1, max: 12, zing: 1, ats: 6, vnt: 'mėn.', paklaida: 1, p: 'Pusmetis jam. O tau, jei nori išeiti tu, užtenka įspėti prieš vieną mėnesį.' },
    { tipas: 'mitas', pies: 'nuoma', t: 'Nuomos kainą šeimininkas gali kelti kada nori', tiesa: false, p: 'Tik abiem sutarus ir ne dažniau kaip kartą per metus. Punktas „keisiu, kada panorėsiu“ negalioja, net jei pasirašei.' },
    { tipas: 'scena', pies: 'spyna', t: 'Grįžti namo. Raktas nebetinka. Viduje tavo daiktai ir katė.', v: [
      { t: 'Filmuoju spyną, skambinu 112: neįleidžia į namus', g: 2, p: 'Turėk po ranka sutartį ir mokėjimo išrašą. O pirmadienį – į savivaldybę dėl nemokamos teisinės pagalbos.' },
      { t: 'Laužiu duris: ten mano namai', g: 1, p: 'Namai tavo, bet tada ginčas bus dėl durų, o ne dėl jo elgesio.' },
      { t: 'Einu pas draugą ir palieku viską kaip yra', g: 0, p: 'Su kiekviena savaite įrodyti vis sunkiau. Ir katė nesutiktų.' }] },
    { tipas: 'daryk', pies: 'nuoma', a: 'Penkios minutės, kurios išgelbės', t: 'Jei nuomojiesi, padaryk dabar. Jei ne – perduok draugui.', kas: 'sarasas', v: ['Sutartis nufotografuota ir išsaugota', 'Mokėjimai eina pavedimu, ne grynais', 'Buto nuotraukos iš įsikėlimo dienos', 'Skaitiklių rodmenys užrašyti'] },
  ],
  siandien: 'Nufotografuok nuomos sutartį ir nusiųsk sau į paštą. Nesinuomoji – primink draugui.',
  issinesk: ['**Iškeldina tik teismas ir antstolis.** Ne šeimininkas.', '**Neterminuota sutartis – 6 mėnesiai** raštu iš jo, 1 mėnuo iš tavęs.', '**Mokėk toliau, bet pavedimu.** Nemoki tris mėnesius – teismas gali stoti jo pusėn.'],
  klausimai: [
    { k: 'Kas gali priverstinai iškeldinti nuomininką?', v: ['Tik teismas, o vykdo antstolis', 'Savininkas, jei įspėjo prieš savaitę', 'Policija, jei paprašo savininkas', 'Namo bendrijos pirmininkas'], kodel: 'Taip numato Civilinio kodekso 6.610 straipsnis.' },
    { k: 'Prieš kiek laiko savininkas įspėja, jei būsto sutartis neterminuota?', v: ['Prieš 6 mėnesius', 'Prieš 3 mėnesius', 'Prieš 1 mėnesį', 'Prieš savaitę'], kodel: 'O nuomininkui išeinant užtenka vieno mėnesio.' },
    { k: 'Kodėl neverta „iš principo“ nustoti mokėti nuomos?', v: ['Tai teisėta priežastis nutraukti sutartį', 'Už tai gali iškart pakeisti spyną', 'Nuoma pagal įstatymą padvigubėja', 'Bankas uždarys sąskaitą'], kodel: 'Po trijų mėnesių nemokėjimo teismas gali stoti jo pusėn.' }],
  s: ['CK_NUOMA', 'VGTPT'],
},
{
  id: 'teises-4', v: 'Kas iš tiesų yra Seimas', min: 5, pies: 'seimas',
  kabliukas: '141 Seimo narys, ir visus pasamdėm mes. Ką jie gali?',
  zingsniai: [
    { tipas: 'spek', k: 'Kiek yra Seimo narių?', min: 50, max: 300, zing: 1, ats: 141, vnt: '', paklaida: 5, p: 'Nelyginis skaičius patogus: lygiosios mažiau tikėtinos. Išrenkam ketveriems metams.' },
    { tipas: 'aiskink', a: 'Trys jų darbai', t: '**Rašo taisykles** – priima įstatymus.\n**Tvirtina piniginę** – valstybės biudžetą.\n**Prižiūri vadovus** – gali pareikšti nepasitikėjimą premjerui ar ministrui.\nVisa kita, ką matai per žinias, yra triukšmas aplink šituos tris.' },
    { tipas: 'scena', pies: 'skundas', t: 'Tavo gatvėje pusę metų duobė. Kam rašai?', v: [
      { t: 'Savivaldybei', g: 2, p: 'Duobės, darželiai, šiukšlės, autobusai – savivaldybė. Seimo narys atrašys tau gražų laišką, o tavąjį persiųs ten pat.' },
      { t: 'Seimo nariui, už kurį balsavau', g: 1, p: 'Jis kuria įstatymus, o ne lygina asfaltą. Bet jei problema pačiame įstatyme – tada tikrai jam.' },
      { t: 'Prezidentui', g: 0, p: 'Jis nuomonę apie duobes gal ir turi, asfalto – ne.' }] },
    { tipas: 'mitas', t: 'Kandidatuoti į Seimą galima nuo 21 metų', tiesa: true, p: 'Anksčiau reikėjo 25. Konstituciją pataisė, galioja nuo 2022 metų. Internete dar pilna senų tekstų.' },
    { tipas: 'aiskink', pies: 'valdzios', a: 'Kodėl valdžia padalyta', t: 'Seimas rašo taisykles. Vyriausybė ir Prezidentas vykdo. Teismas žiūri, ar jų laikomasi.\nNe todėl, kad taip gražu. Todėl, kad vienas žmogus su visais raktais anksčiau ar vėliau užrakina kitus.' },
  ],
  siandien: 'Sužinok, kuris Seimo narys atstovauja tavo apygardai. Viena paieška, viena pavardė.',
  issinesk: ['**Įstatymai, biudžetas, priežiūra.** Tai Seimo darbas.', '**Duobė – savivaldybei, įstatymas – Seimo nariui.**', '**Jie pasamdyti ketveriems metams.** Darbo pokalbis – rinkimai.'],
  klausimai: [
    { k: 'Kas tvirtina valstybės biudžetą?', v: ['Seimas', 'Prezidentas', 'Konstitucinis Teismas', 'Lietuvos bankas'], kodel: 'Vyriausybė parengia, Seimas tvirtina.' },
    { k: 'Kiek Seimo narių ir kuriam laikui renkama?', v: ['141, ketveriems metams', '100, penkeriems metams', '141, penkeriems metams', '200, ketveriems metams'], kodel: 'Konstitucijos 55 straipsnis.' },
    { k: 'Kam rašyti dėl duobės gatvėje?', v: ['Savivaldybei', 'Seimui', 'Prezidentui', 'Konstituciniam Teismui'], kodel: 'Vietos reikalus tvarko savivalda.' }],
  s: ['KONSTITUCIJA'],
},
{
  id: 'teises-5', v: 'Prezidentas: ką gali ir ko ne', min: 5, pies: 'prezidentas',
  kabliukas: 'Per rinkimus žadama daug. Konstitucija leidžia mažiau.',
  zingsniai: [
    { tipas: 'scena', t: 'Kandidatas į prezidentus per debatus: „Kitą dieną po rinkimų padidinsiu pensijas ir sumažinsiu mokesčius!“', k: 'Ką galvoji?', v: [
      { t: 'To jis negali: mokesčius tvirtina Seimas', g: 2, p: 'Siūlyti, spausti, kalbėti jis gali. Bet mygtuko „mokesčiai“ jo kabinete nėra.' },
      { t: 'Puiku, balsuoju: pagaliau kažkas kalba konkrečiai', g: 0, p: 'Balsuok už ką nori. Tik žinok, kad šitas pažadas ne jo rankose.' },
      { t: 'Prezidentas apskritai nieko negali', g: 1, p: 'Irgi ne. Užsienio politika, kariuomenė, veto – čia jo balsas svarbus.' }] },
    { tipas: 'citata', patikrinta: true, a: 'Kas jis toks', c: '„Respublikos Prezidentas yra valstybės vadovas. Jis atstovauja Lietuvos valstybei ir daro visa, kas jam pavesta Konstitucijos ir įstatymų.“', is: 'Konstitucijos 77 straipsnis', t: 'Paskutiniai žodžiai svarbiausi: daro tai, kas pavesta. Ne viską, ką nori.' },
    { tipas: 'aiskink', pies: 'veto', a: 'Veto: stabdis, ne siena', t: 'Seimas priima įstatymą. Prezidentas per **10 dienų** pasirašo arba grąžina su paaiškinimu, kas negerai.\nGrąžino? Seimas svarsto iš naujo ir gali priimti vis tiek. Tai ne „ne“, o „pagalvokit dar kartą“.' },
    { tipas: 'mitas', t: 'Prezidentas gali paleisti Seimą tik dviem atvejais', tiesa: true, p: 'Abu aprašyti Konstitucijoje: kai Seimas nesusitvarko su Vyriausybės programa arba kai pareiškia nepasitikėjimą Vyriausybe ir ši pati to paprašo.' },
    { tipas: 'aiskink', pies: 'prezidentas', a: 'Kur jis tikrai svarbus', t: '**Užsienio politika** – kartu su Vyriausybe.\n**Kariuomenė** – jis vyriausiasis ginkluotųjų pajėgų vadas.\n**Malonė ir pilietybė** – jo parašas.\nTad per debatus klausyk, ką jis sako apie šituos dalykus.' },
  ],
  siandien: 'Rask vieną pažadą, kurį girdėjai per televizorių, ir paklausk savęs: ar tai apskritai jo darbas?',
  issinesk: ['**Užsienio politika, kariuomenė, veto.** Čia jo galia.', '**Mokesčiai ir pensijos – Seimo ir Vyriausybės.**', '**Pažadą tikrink klausimu:** ar tai apskritai jo darbas?'],
  klausimai: [
    { k: 'Kandidatas į prezidentus žada sumažinti mokesčius. Kas negerai?', v: ['Mokesčius tvirtina Seimas, ne Prezidentas', 'Mokesčius tvirtina Konstitucinis Teismas', 'Mokesčius keičia tik Vyriausybė', 'Viskas gerai, tai jo darbas'], kodel: 'Prezidentas gali siūlyti, bet balsuoja Seimas.' },
    { k: 'Ką reiškia prezidento veto?', v: ['Grąžina įstatymą Seimui svarstyti iš naujo', 'Panaikina įstatymą visam laikui', 'Perrašo įstatymą savo nuožiūra', 'Paleidžia Seimą ir skelbia rinkimus'], kodel: 'Seimas gali veto įveikti.' },
    { k: 'Kas yra vyriausiasis ginkluotųjų pajėgų vadas?', v: ['Prezidentas', 'Krašto apsaugos ministras', 'Seimo Pirmininkas', 'Kariuomenės vadas'], kodel: 'Taip numato Konstitucijos 140 straipsnis.' }],
  s: ['KONSTITUCIJA'],
},
{
  id: 'teises-6', v: 'Teismas: ne tik filmuose', min: 5, pies: 'teismas',
  kabliukas: 'Be plaktuko, be „prieštarauju!“ ir be skambučių iš ministerijos.',
  zingsniai: [
    { tipas: 'mitas', t: 'Teisėjui gali paskambinti ministras ir liepti, kaip nuspręsti', tiesa: false, p: 'Kištis į teisėjo darbą draudžia Konstitucija, ir už tai baudžiama. Teisėjas klauso tik įstatymo. Skambutis būtų ne įsakymas, o skandalas.' },
    { tipas: 'citata', patikrinta: true, a: 'Vienas sakinys, kurį verta mokėti', c: '„Teisėjai, nagrinėdami bylas, klauso tik įstatymo. Teismas priima sprendimus Lietuvos Respublikos vardu.“', is: 'Konstitucijos 109 straipsnis', t: 'Ne valdžios vardu ir ne liaudies pykčio vardu. Todėl teismas kartais nusprendžia tai, kas visiems nepatinka.' },
    { tipas: 'scena', pies: 'skundas', t: 'Gavai baudą, bet žinai, kad tai klaida: automobilis tą dieną stovėjo servise.', v: [
      { t: 'Žiūriu terminą ir rašau skundą su serviso kvitu', g: 2, p: 'Terminas parašytas pačiame dokumente, dažniausiai apačioje mažomis raidėmis. Pirmas dalykas, kurį ten skaitai.' },
      { t: 'Sumoku: nervai brangesni', g: 1, p: 'Tavo valia. Bet su kvitu rankose šansai puikūs, o skundas – vienas puslapis.' },
      { t: 'Numetu į stalčių', g: 0, p: 'Terminas praeis, bauda įsigalios, prisidės antstolio išlaidos. Stalčius – brangiausias advokatas.' }] },
    { tipas: 'aiskink', pies: 'teismas', a: 'Laiptai aukštyn', t: 'Nesutinki su sprendimu? Yra **apeliacija**, o civilinėse ir baudžiamosiose bylose – dar ir **kasacija**.\nVisai pabaigoje – **Konstitucinis Teismas**: nuo 2019 metų ten gali kreiptis ir paprastas žmogus, jei perėjo visus teismus ir mano, kad pats įstatymas prieštarauja Konstitucijai.' },
    { tipas: 'aiskink', pies: 'pagalbaT', a: 'Neturi pinigų advokatui?', t: '**Pirminė teisinė pagalba – savo savivaldybėje.** Nemokamai, visiems, kad ir kiek uždirbtum. Iki valandos pokalbio su teisininku. Tuo pačiu klausimu dažniausiai konsultuoja **vieną kartą**, tad ateik su visais popieriais.\nJei pajamos mažos, valstybė gali skirti ir advokatą byloje.' },
  ],
  siandien: 'Atsiversk paskutinį oficialų raštą ir rask, kur parašyta, iki kada galima skųsti.',
  issinesk: ['**Pirma – terminas.** Rask datą, iki kada gali skųsti.', '**Nemokamas teisininkas** – savo savivaldybėje, visiems.', '**Teisėjas klauso įstatymo**, ne telefono.'],
  klausimai: [
    { k: 'Gavai oficialų sprendimą, su kuriuo nesutinki. Ko ieškai pirmiausia?', v: ['Iki kada ir kam galima skųsti', 'Kas pasirašė ir kur jis dirba', 'Panašių istorijų socialiniuose tinkluose', 'Pažįstamo, kuris dirba policijoje'], kodel: 'Praleistas terminas pražudo net pačią teisingiausią bylą.' },
    { k: 'Kur gauti nemokamą teisininko konsultaciją?', v: ['Savo savivaldybėje', 'Konstituciniame Teisme', 'Bažnyčioje', 'Tik privačiai už pinigus'], kodel: 'Pirminė teisinė pagalba teikiama visiems, nepriklausomai nuo pajamų.' },
    { k: 'Ar paprastas žmogus gali kreiptis į Konstitucinį Teismą?', v: ['Taip, kai praeina kitus teismus', 'Ne, tai gali tik Seimas ir Prezidentas', 'Taip, iškart, vietoj kitų teismų', 'Tik su teisininko diplomu'], kodel: 'Taip yra nuo 2019 m. rugsėjo.' }],
  s: ['KONSTITUCIJA', 'KT', 'VGTPT'],
},
{
  id: 'teises-7', v: 'Mano durys, mano žinutės', min: 5, pies: 'durys',
  kabliukas: 'Kas gali įeiti pas tave ir skaityti tavo telefoną.',
  zingsniai: [
    { tipas: 'scena', t: 'Beldžiasi du pareigūnai: „Gavom skundą dėl triukšmo. Įsileiskit apsižiūrėti.“ Pas tave tylu.', v: [
      { t: 'Išeinu į laiptinę, pasikalbu, bet vidun nekviečiu', g: 2, p: 'Galima. Be tavo sutikimo į būstą įeinama tik su teismo sprendimu arba skubiais įstatymo atvejais, pavyzdžiui, gelbstint žmogų.' },
      { t: 'Užtrenkiu duris', g: 1, p: 'Teisę neįsileisti turi, bet pokalbis tarpduryje baigiasi per dvi minutes, o užtrenktos durys jį tik pailgina.' },
      { t: 'Įsileidžiu: juk policija, o slėpti neturiu ko', g: 1, p: 'Gali. Tik žinok, kad tai tavo sprendimas, o ne pareiga.' }] },
    { tipas: 'citata', patikrinta: true, a: 'Namai', c: '„Žmogaus būstas neliečiamas. Be gyventojo sutikimo įeiti į būstą neleidžiama kitaip, kaip tik teismo sprendimu arba įstatymo nustatyta tvarka tada, kai reikia garantuoti viešąją tvarką, sulaikyti nusikaltėlį, gelbėti žmogaus gyvybę, sveikatą ar turtą.“', is: 'Konstitucijos 24 straipsnis', t: 'Žodis – **gyventojo**, ne savininko. Nuomojamas kambarys irgi tavo namai.' },
    { tipas: 'mitas', pies: 'telefonasS', t: 'Vadovas gali be tavo žinios skaityti asmenines žinutes, nes telefonas darbo', tiesa: false, p: 'Susirašinėjimas neliečiamas – 22 straipsnis. Bet nežaisk: asmeninius reikalus tvarkyk savo telefone, ir ginčytis nereikės.' },
    { tipas: 'scena', pies: 'telefonasS', t: 'Pareigūnas nori paimti tavo telefoną: „Čia įrodymas.“', v: [
      { t: 'Atiduodu, bet prašau protokolo ir pavardės', g: 2, p: 'Taip. Protokole – kas, kada ir kodėl paimta. Jei baudžiamojoje byloje paėmė skubiai, be teisėjo, per 3 dienas jis tą paėmimą turi patvirtinti. Kitaip telefoną grąžina.' },
      { t: 'Greitai ištrinu nuotraukas ir žinutes, tada atiduodu', g: 0, p: 'Iš liudytojo tampi tuo, kuris naikina įrodymus. Bloga karjera.' },
      { t: 'Ištraukiu iš rankų', g: 0, p: 'Dabar kalbam nebe apie telefoną, o apie pasipriešinimą pareigūnui.' }] },
    { tipas: 'citata', patikrinta: true, pies: 'durys', a: 'Ir tavo kūnas', c: '„Su žmogumi, be jo žinios ir laisvo sutikimo, negali būti atliekami moksliniai ar medicinos bandymai.“', is: 'Konstitucijos 21 straipsnis', t: 'Tas pats straipsnis draudžia kankinti ir žeminti orumą. Niekam, jokiomis aplinkybėmis.' },
  ],
  siandien: 'Įjunk telefono užraktą su kodu, jei dar neįjungtas. Šešių skaitmenų, ne 1234.',
  issinesk: ['**Be sutikimo į namus** – tik su teismo sprendimu arba skubiu atveju.', '**Paima daiktą – prašyk protokolo.** Nieko netrink, nesistumdyk.', '**Nuomininko namai irgi namai.**'],
  klausimai: [
    { k: 'Kada į tavo namus gali įeiti be sutikimo?', v: ['Su teismo sprendimu arba skubiais įstatymo atvejais', 'Kai pareigūnas mano, kad to reikia', 'Kai paprašo buto savininkas', 'Niekada, net gelbstint gyvybę'], kodel: 'Konstitucijos 24 straipsnis. Skubus atvejis – pavyzdžiui, kai reikia gelbėti žmogų.' },
    { k: 'Pareigūnas paima tavo telefoną. Ko prašai?', v: ['Protokolo', 'Pakaitinio telefono', 'Pinigų', 'Nieko, tik ištrinu nuotraukas'], kodel: 'Be popieriaus vėliau neįrodysi nei ką paėmė, nei kada.' },
    { k: 'Ar nuomininko kambarį saugo būsto neliečiamybė?', v: ['Taip, saugomas tas, kas ten gyvena', 'Ne, saugomi tik savininko namai', 'Taip, bet tik kai nuomoja ilgiau nei metus', 'Tik jei kambarys atskirai rakinamas'], kodel: 'Šeimininkas irgi negali ateiti kada nori.' }],
  s: ['KONSTITUCIJA', 'POLICIJOS_IST', 'BPK_147', 'BPK'],
},
{
  id: 'teises-8', v: 'Žodis, plakatas, skundas', min: 5, pies: 'protestas',
  kabliukas: 'Kritikuoti valdžią galima. Meluoti apie kaimyną – ne.',
  zingsniai: [
    { tipas: 'scena', t: 'Parašei internete, kad savivaldybė tvarkosi blogai ir merui trūksta sveiko proto. Skambina tarnautojas: „Ištrinkit, bus nemalonumų.“', v: [
      { t: '„Atsiųskit savo prašymą raštu“', g: 2, p: 'Stebuklingas sakinys. Dauguma tokių skambučių po jo ir baigiasi. Už kritiką persekioti draudžia Konstitucija.' },
      { t: 'Ištrinu', g: 0, p: 'Tavo valia, bet už nuomonę apie valdžios darbą bausti negali.' },
      { t: 'Parašau dar vieną įrašą: kad meras vagis', g: 0, p: 'Stop. „Blogai tvarkosi“ – nuomonė. „Vagis“ – kaltinimas nusikaltimu, ir jį teks įrodyti teisme.' }] },
    { tipas: 'citata', patikrinta: true, a: 'Tavo teisė būti nepatenkintam', c: '„Piliečiams laiduojama teisė kritikuoti valstybės įstaigų ar pareigūnų darbą, apskųsti jų sprendimus. Draudžiama persekioti už kritiką.“', is: 'Konstitucijos 33 straipsnis', t: 'Gražiausias šito straipsnio žodis – „apskųsti“. Bambėti gali kiekvienas, skundas verčia atsakyti.' },
    { tipas: 'aiskink', pies: 'burbulai', a: 'Kur baigiasi nuomonė', t: '**Nuomonė:** „Man šita paslauga siaubinga.“\n**Faktas, kurį teks įrodyti:** „Jie vagia pinigus.“\n**Už ribos:** kurstyti neapykantą ar smurtą, šmeižti. Žodžio laisvė to nedengia.' },
    { tipas: 'mitas', t: 'Taikaus protesto negalima uždrausti vien dėl to, kad tema nepatinka valdžiai', tiesa: true, p: 'Rinktis be ginklo į taikius susirinkimus drausti ar trukdyti negalima – 36 straipsnis. Riboti galima tik įstatymu ir tik dėl saugumo, tvarkos, sveikatos, dorovės ar kitų žmonių teisių. Ar tema kam nors patinka, nesvarbu.' },
    { tipas: 'daryk', pies: 'skundas', a: 'Skundas, į kurį atsako', t: 'Penkios eilutės, daugiau nereikia. Pažymėk, ką jau turi savo problemai.', kas: 'sarasas', v: ['Kas nutiko: vienas sakinys', 'Kada ir kur: data, adresas', 'Įrodymas: nuotrauka ar dokumentas', 'Ko prašau: konkretus veiksmas', 'Iki kada laukiu atsakymo raštu'] },
  ],
  siandien: 'Pagalvok apie vieną bėdą savo gatvėje ir parašyk pirmą skundo sakinį: ko prašau.',
  issinesk: ['**„Atsiųskit raštu“** – geriausias atsakymas į spaudimą.', '**Nuomonę sakyk drąsiai, faktus – tik įrodomus.**', '**Skundas:** kas, kada, įrodymas, ko noriu, iki kada.'],
  klausimai: [
    { k: 'Kuris sakinys gali atvesti į teismą dėl šmeižto?', v: ['„Direktorius vagia pinigus“ be įrodymų', '„Direktorius man visai nepatinka“', '„Čia blogiausia įstaiga mieste“', '„Meras dirba prastai“'], kodel: 'Tai teiginys apie nusikaltimą, o ne nuomonė.' },
    { k: 'Tau skambina ir spaudžia ištrinti kritišką įrašą. Geriausias atsakymas?', v: ['„Atsiųskit prašymą raštu“', '„Gerai, tuoj ištrinsiu ir atsiprašysiu“', '„Tuoj pasamdysiu advokatą, ir pasigailėsit“', 'Tyliai padėti ragelį'], kodel: 'Raštu grasinti niekas nenori.' },
    { k: 'Kas būtina gerame skunde?', v: ['Konkretus prašymas ir data', 'Stiprūs žodžiai, kad sureaguotų', 'Visa istorija nuo pat pradžių', 'Pažįstamų pavardės'], kodel: 'Jei neparašyta, ko nori, tau atsakys „susipažinome“.' }],
  s: ['KONSTITUCIJA'],
},
];

export const situacijos = [
{
  id: 'teises-s1', v: '„Pasirašyk savo noru“', pamoka: 'teises-2', pies: 'dabarPat', kabliukas: 'Penktadienis, 16:50. Personalo skyrius labai malonus.',
  mazgai: {
    pradzia: { t: 'Kviečia „trumpam pokalbiui“. Ant stalo lapas: „Prašau atleisti mane savo noru.“ Vadovė šypsosi: „Taip tau bus gražiau.“', v: [
      { t: '„Pasiimsiu namo perskaityti“', i: 'namo' }, { t: 'Pasirašau, nepatogu ginčytis', i: 'pasirase' }, { t: '„O kas bus, jei nepasirašysiu?“', i: 'namo' }] },
    namo: { t: '„Reikia dabar. Kitaip atleisim pagal straipsnį.“', v: [
      { t: '„Tada atsiųskit pasiūlymą raštu, atsakysiu“', i: 'rastas' }, { t: 'Išsigąstu ir pasirašau', i: 'pasirase' }] },
    pasirase: { t: 'Namie nemiegi. Supranti: savo noru – vadinasi, be išeitinės. Prašyme paskutinė darbo diena – tik po dviejų savaičių. Šiandien antra darbo diena po parašo.', v: [
      { t: 'Rašau: „Atšaukiu savo prašymą“', i: 'atsaukta' }, { t: 'Kas pasirašyta, tas pasirašyta', i: 'bloga' }] },
    rastas: { t: 'Pirmadienį laiškas: siūlo nutraukti sutartį šalių susitarimu ir vieną algą. Atsakymui – 5 darbo dienos.', v: [
      { t: 'Deruosi: prašau trijų algų ir pasitariu su teisininku', i: 'gera' }, { t: 'Neatsakau nieko', i: 'tyla' }] },
    gera: { pabaiga: 'gera', t: 'Susitariat dėl dviejų su puse algos ir gero atsiliepimo. Išeini su pinigais ir turi laiko ieškoti naujo darbo.', kodel: 'Nepasirašei iš karto. Kai darbdaviui labai reikia tavo parašo, tas parašas turi kainą.' },
    tyla: { pabaiga: 'vidutine', t: 'Tyla reiškia atsisakymą – tu vis dar dirbi. Bet derybų progą praleidai, o atmosfera nekokia.', kodel: 'Tyla nėra sutikimas, ir tai gerai žinoti. Bet pasiūlymas buvo pradžia derėtis.' },
    atsaukta: { pabaiga: 'vidutine', t: 'Spėjai. Prašymas atšauktas, darbas liko. Dabar jau žinai, kad popierius skaitomas namie.', kodel: 'Persigalvoti gali per 3 darbo dienas nuo prašymo padavimo, bet tik kol sutartis dar nenutraukta. Todėl niekada nesutik su „nuo šiandien“. O šalių susitarimo atšaukti įstatymas nenumato.' },
    bloga: { pabaiga: 'bloga', t: 'Išeini be išeitinės. Po mėnesio sužinai, kad kolega, kuris „pasiėmė paskaityti“, gavo dvi algas.', kodel: '„Savo noru“ reiškia, kad išeiti nusprendei tu. Jei išeiti nori jie – tegul taip ir parašo.' },
  },
},
{
  id: 'teises-s2', v: 'Grįžti namo, o raktas netinka', pamoka: 'teises-3', pies: 'spyna', kabliukas: 'Nuoma sumokėta. Spyna nauja. Lauke lyja.',
  mazgai: {
    pradzia: { t: 'Raktas nesisuka: spyna nauja. Šeimininkas ragelio nekelia. Nuomą sumokėjai prieš savaitę.', v: [
      { t: 'Fotografuoju spyną, susirandu telefone sutartį ir pavedimą', i: 'irodymai' }, { t: 'Spardau duris', i: 'spardau' }, { t: 'Pervedu dar už mėnesį, kad tik greičiau atrakintų', i: 'moku' }] },
    spardau: { t: 'Durys atlaikė, kaimynės nervai – ne: ji iškvietė policiją.', v: [{ t: 'Ramiai parodau sutartį ir pavedimą', i: 'policija' }, { t: 'Šaukiu, kad čia mano namai', i: 'bloga' }] },
    irodymai: { t: 'Šeimininkas atrašo: „Butas mano. Daiktus atsiimsi, kai sumokėsi už mėnesį į priekį.“', v: [
      { t: 'Išsaugau žinutę ir skambinu 112', i: 'policija' }, { t: 'Pervedu, kad tik atidarytų', i: 'moku' }] },
    moku: { t: 'Pervedei. Neatidarė. Dabar nori dar vieno mėnesio.', v: [{ t: 'Gana. Skambinu 112', i: 'policija' }, { t: 'Moku dar kartą', i: 'bloga2' }] },
    policija: { t: 'Pareigūnai paskambina šeimininkui. Jis: „Ai, čia nesusipratimas“, ir po valandos atrakina.', v: [
      { t: 'Kitą dieną einu į savivaldybę pas nemokamą teisininką', i: 'gera' }, { t: 'Viskas gerai, pamirštu', i: 'vidutine' }] },
    gera: { pabaiga: 'gera', t: 'Teisininkas padeda parašyti pretenziją. Šeimininkas staiga tampa labai mandagus, o tu ramiai ieškai kito buto savo tempu.', kodel: 'Sutartis ir pavedimas telefone, rami galva – ir ginčo nebeliko.' },
    vidutine: { pabaiga: 'vidutine', t: 'Po mėnesio jis išjungia vandenį. Viskas iš naujo, tik jau be pažymos apie pirmą kartą.', kodel: 'Tas, kas kartą pabandė, bandys vėl. Užfiksuok raštu iškart.' },
    bloga: { pabaiga: 'bloga', t: 'Naktį praleidi pas draugą. Įrodyti savo tiesą vis sunkiau.', kodel: 'Iškeldinti gali tik teismas. Bet tam, kad tave apgintų, reikia ramybės ir įrodymų, o ne spyrių.' },
    bloga2: { pabaiga: 'bloga', t: 'Pinigai pervesti, durys užrakintos. Kitą savaitę jis prisimena dar ir „valymo mokestį“. Nakvoji pas draugą.', kodel: 'Kai moki už tai, kas ir taip tavo, parodai, kad spaudimas veikia. Iškeldinti gali tik teismas, ne pavedimas.' },
  },
},
{
  id: 'teises-s3', v: '„Parodyk telefoną“', pamoka: 'teises-7', pies: 'telefonasS', kabliukas: 'Vakaras, skveras, du pareigūnai ir tavo galerija.',
  mazgai: {
    pradzia: { t: 'Skvere buvo muštynės, tu tik ėjai pro šalį. Pareigūnas: „Matėm, filmavot. Parodykit telefoną.“', v: [
      { t: '„Prašau prisistatyti. Aš čia liudiju ar mane įtariat?“', i: 'klausia' }, { t: 'Atrakinu ir paduodu', i: 'padave' }, { t: '„Nieko aš nefilmavau“, ir einu savo keliu', i: 'eina' }] },
    padave: { t: 'Jis naršo ne tik šiandienos vaizdus, bet ir žinutes.', v: [{ t: '„Vaizdą atsiųsiu, bet žinutes prašau uždaryti“', i: 'klausia' }, { t: 'Tyliu', i: 'vidutine2' }] },
    klausia: { t: '„Jūs liudijat, o vaizdas svarbus bylai.“', v: [
      { t: 'Siūlau nukopijuoti būtent tą įrašą ir palieku kontaktus', i: 'gera' }, { t: 'Ištrinu, kad atstotų', i: 'bloga' }, { t: '„Neturit teisės!“, ir einu šalin', i: 'eina' }] },
    eina: { t: 'Tave sustabdo ir sako, kad telefoną paims kaip svarbų bylai.', v: [{ t: 'Atiduodu, reikalauju protokolo', i: 'vidutine' }, { t: 'Stumiu ranką šalin', i: 'bloga2' }] },
    gera: { pabaiga: 'gera', t: 'Įrašas nukopijuotas, telefonas kišenėje, tu namie dar prieš vienuoliktą.', kodel: 'Pasiūlei tai, ko jiems iš tiesų reikėjo: tą vieną įrašą, o ne visą telefoną.' },
    vidutine: { pabaiga: 'vidutine', t: 'Telefono neturi kelias savaites, bet turi protokolą: kas, kada ir kodėl paėmė.', kodel: 'Protokolas. Be jo telefonas dingsta stalčiuje, su juo – grįžta pas tave.' },
    bloga: { pabaiga: 'bloga', t: 'Prašė tik liudyti. Dabar aiškinsies dėl savo elgesio.', kodel: 'Trinti įrodymus – tikriausias būdas įklimpti į svetimą bylą.' },
    vidutine2: { pabaiga: 'vidutine', t: 'Įrašą rado. Pakeliui perskaitė ir tavo susirašinėjimą su broliu. Teisėtai ar ne, jau nebeatskaitysi.', kodel: 'Padėti gali tiksliai: vienas įrašas, ne visas gyvenimas.' },
    bloga2: { pabaiga: 'bloga', t: 'Telefoną paima vis tiek. Tik dabar yra ir antras protokolas – dėl pasipriešinimo.', kodel: 'Stumdymasis skundo nepakeičia. Nesutinki – atiduok, prašyk protokolo ir skųsk raštu.' },
  },
},
{
  id: 'teises-s4', v: 'Laiškas su antspaudu', pamoka: 'teises-6', pies: 'bauda', kabliukas: 'Voke bauda, kurios neužsidirbai.',
  mazgai: {
    pradzia: { t: 'Registruotas laiškas: bauda už greitį. Tą dieną automobilis buvo servise, turi kvitą.', v: [
      { t: 'Ieškau apačioje, iki kada galima skųsti', i: 'terminas' }, { t: 'Dedu į stalčių, susitvarkysiu vėliau', i: 'stalcius' }, { t: 'Paskambinu ir viską paaiškinu žodžiu', i: 'telefonu' }] },
    stalcius: { t: 'Po dviejų mėnesių rašo antstolis. Suma jau didesnė.', v: [{ t: 'Einu į savivaldybę pas nemokamą teisininką', i: 'vidutine' }, { t: 'Ir šitą į stalčių', i: 'bloga' }] },
    terminas: { t: 'Parašyta: skundas per nurodytą terminą. Liko dvylika dienų.', v: [
      { t: 'Rašau šiandien: kas, kada, kvitas, ko prašau', i: 'skundas' }, { t: 'Skambinu ir ilgai aiškinu telefonu', i: 'telefonu' }] },
    telefonu: { t: 'Moteris telefonu labai užjaučia. Bet telefonu skundų nepriima.', v: [{ t: 'Rašau tą patį vakarą', i: 'skundas' }, { t: 'Ji juk užjautė, tvarka', i: 'stalcius' }] },
    skundas: { t: 'Parašei puslapį. Kaip išsiųsi?', v: [{ t: 'El. būdu su patvirtinimu arba registruotu laišku', i: 'gera' }, { t: 'Įmetu į dėžutę be jokio kvito', i: 'vidutine2' }] },
    gera: { pabaiga: 'gera', t: 'Po trijų savaičių atsakymas: bauda panaikinta. Skaitytuvas supainiojo vieną raidę numeryje.', kodel: 'Terminas, įrodymas ir patvirtinimas, kad išsiuntei. Viskas tilpo į vieną vakarą.' },
    vidutine: { pabaiga: 'vidutine', t: 'Teisininkas padeda paprašyti atnaujinti terminą. Pavyksta, bet pusė metų nervų.', kodel: 'Tiesa nuo pradžių buvo tavo pusėje. Trūko tik vieno: pažiūrėti datą apačioje.' },
    bloga: { pabaiga: 'bloga', t: 'Nuskaičiuoja nuo sąskaitos baudą, antstolio išlaidas ir priedus. Kvitas iš serviso vis dar stalčiuje.', kodel: 'Nepasiskundei laiku – sprendimas įsigalioja, net jei tiesa tavo.' },
    vidutine2: { pabaiga: 'vidutine', t: '„Jūsų skundo negavom.“ Rašai iš naujo ir dar prašai atnaujinti terminą. Baudą panaikina, tik po pusmečio.', kodel: 'Skundas geras. Trūko tik popierėlio, kad jis išsiųstas.' },
  },
},
];
