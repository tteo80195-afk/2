// „Kaip veikia valstybė“: 8 pamokos nuo tautos iki teismo. Kiekvienoje – situacija „Ką gali?“ su straipsnio numeriu.
// Tik taisyklės: jokių partijų, pavardžių ir vertinimų, kuri pusė teisi.
const K = (nr) => `Konstitucijos ${nr} straipsnis`;
export const pamokos = [
{
  id: 'valstybe-1', v: 'Kam priklauso valstybė', min: 4, pies: 'balsadeze',
  kabliukas: 'Užuomina: savininko vardas – tavo pase.',
  zingsniai: [
    { tipas: 'scena', pies: 'balsadeze', t: 'Seimas, Prezidentas, Vyriausybė, teismas. Kas iš jų valstybėje svarbiausias?', v: [
      { t: 'Nė vienas: visi jie dirba žmonėms', g: 2, p: 'Taip ir parašyta: suverenitetas – aukščiausia galia – priklauso Tautai. Visi kiti turi tik tiek, kiek jiems paskolinta.' },
      { t: 'Prezidentas, jis juk valstybės vadovas', g: 1, p: 'Vadovas – taip. Savininkas – ne. Vadovą savininkai pasamdo ir po penkerių metų gali pakeisti.' },
      { t: 'Seimas, nes jis priima visus įstatymus', g: 1, p: 'Įstatymus – taip. Bet pats atsirado iš tavo balso ir po ketverių metų vėl ateis jo prašyti.' }] },
    { tipas: 'citata', patikrinta: false, pies: 'knyga', a: 'Du trumpi, bet svarbiausi sakiniai', c: '„Lietuvos valstybę kuria Tauta. Suverenitetas priklauso Tautai.“', is: K(2), t: 'Neparašyta „priklausys, jei gerai elgsis“. Tiesiog priklauso.' },
    { tipas: 'aiskink', pies: 'balsadeze', a: 'Du būdai naudotis galia', t: '**Tiesiogiai** – referendumu, kai patys atsakom į klausimą (9 straipsnis). Jį turi paskelbti Seimas, jei prašo ne mažiau kaip 300 tūkstančių rinkėjų.\n**Per atstovus** – išrenkam žmones, kurie sprendžia už mus (4 straipsnis).\nDažniausiai einam antru keliu: visiems balsuoti dėl kiekvieno kelio ženklo būtų ilgoka.' },
    { tipas: 'scena', pies: 'protestas', t: '**Ką gali?** Ministerija nori uždaryti tavo miestelio autobusų maršrutą. Rinkimai – tik po dvejų metų.', v: [
      { t: 'Kritikuoju viešai, renku parašus ir teikiu peticiją', g: 2, p: '33 straipsnis: gali kritikuoti įstaigas, skųsti jų sprendimus ir teikti peticiją. Persekioti už kritiką draudžiama.' },
      { t: 'Laukiu rinkimų, iki jų niekas nuo manęs nepriklauso', g: 1, p: 'Rinkimai svarbūs, bet jie ne vienintelės durys. Tarp jų turi balsą, skundą ir peticiją.' },
      { t: 'Savavališkai užtveriu gatvę', g: 0, p: 'Susirinkti gali (36 straipsnis), bet taikiai ir pagal taisykles. Kitaip kalbės apie spūstį, o ne apie autobusą.' }] },
  ],
  siandien: 'Prisimink vieną dalyką savo mieste, kurį keistum. Kitose pamokose išsiaiškinsi, kieno tai darbas.',
  issinesk: ['**Valstybė priklauso Tautai** (2 straipsnis).', '**Galia naudojamės** tiesiogiai arba per atstovus (4).', '**Kritikuoti, skųsti, teikti peticiją** gali bet kada (33).'],
  klausimai: [
    { k: 'Kam pagal Konstituciją priklauso suverenitetas?', v: ['Tautai', 'Seimui', 'Prezidentui, kaip valstybės vadovui', 'Konstituciniam Teismui'], kodel: '2 straipsnis. Visi kiti galią tik pasiskolina.' },
    { k: 'Kas yra referendumas?', v: ['Kai piliečiai patys balsuoja dėl klausimo', 'Kai Seimas balsuoja du kartus iš eilės', 'Kai Prezidentas klausia ministrų nuomonės', 'Kai teismas klausia liudytojų'], kodel: 'Tai tiesioginis kelias. Kitas – per išrinktus atstovus.' },
    { k: 'Ką gali daryti tarp rinkimų, jei nesutinki su įstaigos sprendimu?', v: ['Kritikuoti, skųsti, teikti peticiją', 'Nieko, reikia sulaukti kitų rinkimų dienos', 'Nemokėti mokesčių', 'Atšaukti sprendimą savo parašu'], kodel: '33 straipsnis. Už kritiką persekioti draudžiama.' }],
  s: ['KONST_WIPO', 'KONSTITUCIJA'],
},
{
  id: 'valstybe-2', v: 'Taisyklės pačiai valdžiai', min: 4, pies: 'knyga',
  kabliukas: 'Yra viena knyga, kurios turi klausyti ir tie, kurie rašo įstatymus.',
  zingsniai: [
    { tipas: 'aiskink', a: 'Žaidimo taisyklės', t: 'Praeitą kartą: galia priklauso Tautai, ji paskolinta atstovams. O kas neleidžia atstovams pasilikti jos visam laikui?\n**Konstitucija.** Ne dar vienas įstatymas, o taisyklės tiems, kurie įstatymus rašo.' },
    { tipas: 'citata', patikrinta: false, pies: 'knyga', a: 'Svarbiausias sakinys', c: '„Negalioja joks įstatymas ar kitas aktas, priešingas Konstitucijai. Galioja tik paskelbti įstatymai.“', is: K(7), t: 'Du sargai vienoje vietoje: nei prieštaraujančio, nei slapto. Tik ar prieštarauja, sprendi ne tu ir ne įstaiga, o Konstitucinis Teismas. Iki jo sprendimo įstatymo laikomės.' },
    { tipas: 'scena', pies: 'laiskas', t: '**Ką gali?** Įstaigos darbuotoja sako: „Čia vidinė mūsų taisyklė, jos rodyti negaliu. Bet jūs privalot.“', v: [
      { t: 'Prašau raštu nurodyti, kokiu įstatymu remiasi', g: 2, p: '7 straipsnis: galioja tik tai, kas paskelbta. Dažnai jau šitas klausimas atšildo pokalbį: arba atsiranda numeris, arba dingsta reikalavimas.' },
      { t: 'Vykdau, juk įstaiga geriau žino', g: 1, p: 'Gal ir žino. Bet paklausti nieko nekainuoja, o „vidinė taisyklė“ tau pareigų paprastai nesukuria.' },
      { t: 'Trenkiu durimis: nieko aš neprivalau', g: 0, p: 'O jei įstatymas yra? 7 straipsnis turi ir trečią sakinį: įstatymo nežinojimas nuo atsakomybės neatleidžia.' }] },
    { tipas: 'mitas', pies: 'knyga', t: 'Konstitucija – politikams ir teisininkams, paprastas žmogus ja remtis negali', tiesa: false, p: '6 straipsnis sako priešingai: savo teises Konstitucija gali ginti kiekvienas. Kiekvienas – tai ir tu, net jei skunde trys rašybos klaidos.' },
    { tipas: 'spek', pies: 'knyga', k: 'Kiek mažiausiai mėnesių turi praeiti tarp dviejų Seimo balsavimų dėl Konstitucijos pataisos?', min: 0, max: 24, zing: 1, ats: 3, vnt: 'mėn.', paklaida: 2, p: '148 straipsnis: du balsavimai, tarp jų – bent trys mėnesiai, ir abu kartus „už“ turi būti du trečdaliai visų Seimo narių. Pirmo skirsnio apskritai nepakeisi be referendumo. Lėta tyčia.' },
  ],
  siandien: 'Atsiversk Konstituciją ir perskaityk vieną straipsnį. Dauguma jų trumpesni už žinutę mamai.',
  issinesk: ['**Konstitucija – taisyklės tiems, kurie rašo įstatymus.**', '**Galioja tik tai, kas paskelbta** (7 straipsnis).', '**Remtis ja gali kiekvienas** (6 straipsnis).'],
  klausimai: [
    { k: 'Kas nutinka įstatymui, kuris prieštarauja Konstitucijai?', v: ['Jis negalioja', 'Galioja iki artimiausių Seimo rinkimų', 'Galioja, jei jį pasirašė Prezidentas', 'Galioja tik įstaigoms, ne žmonėms'], kodel: '7 straipsnis. O ar prieštarauja, pasako Konstitucinis Teismas.' },
    { k: 'Įstaiga remiasi „slapta vidine taisykle“. Ko paprašai?', v: ['Nurodyti paskelbtą įstatymą', 'Leisti pasikalbėti su vyriausiuoju vadovu asmeniškai', 'Padaryti išimtį', 'Nieko, reikia vykdyti'], kodel: 'Galioja tik paskelbti įstatymai.' },
    { k: 'Kodėl Konstituciją pakeisti sunkiau nei įstatymą?', v: ['Kad niekas nepakeistų taisyklių paskubomis', 'Kad Seimas turėtų daugiau darbo tarp sesijų', 'Nes ji labai ilga', 'Nes keisti ją draudžiama'], kodel: 'Du balsavimai, trys mėnesiai, du trečdaliai balsų.' }],
  s: ['KONST_WIPO', 'KONSTITUCIJA'],
},
{
  id: 'valstybe-3', v: 'Darbo pokalbis kas ketverius metus', min: 5, pies: 'seimas',
  kabliukas: '141 darbo vieta. O į darbą priimi ir tu.',
  zingsniai: [
    { tipas: 'aiskink', a: 'Atstovai', t: 'Pirmoje pamokoje buvo antras kelias: spręsti **per atstovus**. Tie atstovai ir yra Seimas.\n**141 narys, ketveriems metams** (55 straipsnis). Dalis jų renkama apygardose – šalies dalyse. Renka Lietuvos piliečiai, kuriems rinkimų dieną jau 18 (34 straipsnis). Balsas slaptas.' },
    { tipas: 'mitas', pies: 'seimas', t: 'Seimo narys privalo balsuoti taip, kaip liepia jo rinkėjai', tiesa: false, p: '59 straipsnis: jis vadovaujasi Konstitucija, valstybės interesais ir savo sąžine, o įpareigojimų varžyti jo negali. Tu gali rašyti, prašyti, gėdyti. Ir kitą kartą balsuoti kitaip.' },
    { tipas: 'aiskink', pies: 'seimoDarbai', a: 'Ką Seimas daro', t: '**Leidžia įstatymus.** Tvirtina **biudžetą**. **Prižiūri Vyriausybę** ir gali pareikšti nepasitikėjimą. Pritaria arba ne Ministro Pirmininko kandidatūrai.\nVisas sąrašas – 67 straipsnyje. Asfalto lyginimo ten nėra.' },
    { tipas: 'scena', pies: 'laiskas', t: '**Ką gali?** Įstatymas verčia tavo močiutę kas mėnesį važiuoti šimtą kilometrų dėl popieriaus.', v: [
      { t: 'Rašau savo apygardos Seimo nariui: kas blogai ir ką keisti', g: 2, p: 'Jis turi teisę teikti įstatymo pataisą (68 straipsnis). Trumpas laiškas su konkrečiu pavyzdžiu dirba geriau nei trys puslapiai pykčio.' },
      { t: 'Rašau Prezidentui, nes jis aukščiausias', g: 1, p: 'Teikti įstatymus gali ir jis, tad kelias nėra tuščias. Bet tavo krašte išrinktas Seimo narys arčiau vietos bėdų.' },
      { t: 'Rašau komentarą po straipsniu', g: 0, p: 'Palengvės. Močiutei – ne.' }] },
    { tipas: 'eile', pies: 'balsadeze', k: 'Kaip atsiranda Seimas?', v: ['Slaptai balsuoja piliečiai nuo 18 metų', 'Išrenkamas 141 Seimo narys', 'Naujas Seimas susirenka į pirmą posėdį', 'Narys prisiekia ir įgyja visas teises'], p: 'Be priesaikos atstovas dar ne visai atstovas (59 straipsnis). Žodis čia turi svorį.' },
  ],
  siandien: 'Rask savo apygardos Seimo narį ir pažiūrėk, dėl ko jis balsavo paskutinį kartą.',
  issinesk: ['**141 narys, ketveriems metams** (55 straipsnis).', '**Balsuoja pagal sąžinę**, ne pagal nurodymą (59).', '**Blogas įstatymas?** Rašyk savo Seimo nariui.'],
  klausimai: [
    { k: 'Nuo kelerių metų gali balsuoti?', v: ['Nuo 18', 'Nuo 16', 'Nuo 21, kaip ir kandidatuoti', 'Nuo 25'], kodel: '34 straipsnis: rinkimų dieną turi būti sukakę 18.' },
    { k: 'Ar Seimo narys privalo vykdyti rinkėjų nurodymus?', v: ['Ne, jis sprendžia pagal sąžinę', 'Taip, jei nurodymą pasirašė tūkstantis žmonių', 'Taip, visada', 'Tik biudžeto klausimais'], kodel: '59 straipsnis. Tavo svertas – argumentas ir kiti rinkimai.' },
    { k: 'Kuris darbas priklauso Seimui?', v: ['Tvirtinti biudžetą', 'Remontuoti miesto gatves ir skirstyti darželius', 'Spręsti, kas kaltas dėl vagystės', 'Vadovauti policijai'], kodel: 'Įstatymai, biudžetas, Vyriausybės priežiūra.' }],
  s: ['KONST_WIPO', 'KONSTITUCIJA'],
},
{
  id: 'valstybe-4', v: 'Kaip gimsta įstatymas', min: 5, pies: 'veto',
  kabliukas: 'Nuo „reikėtų uždrausti“ iki tikro draudimo – ilgokas kelias.',
  zingsniai: [
    { tipas: 'aiskink', pies: 'siulo', a: 'Kas gali pasiūlyti', t: '68 straipsnis išvardija: **Seimo nariai, Prezidentas, Vyriausybė**. Ir dar – **50 tūkstančių piliečių**. Tada Seimas projektą **privalo** svarstyti.\nSvarstyti – dar nereiškia priimti. Bet numesti į stalčių nebegali.' },
    { tipas: 'eile', pies: 'veto', k: 'Sudėk įstatymo kelią', v: ['Kas nors pateikia projektą', 'Seimas svarsto ir balsuoja', 'Prezidentas pasirašo', 'Įstatymas paskelbiamas', 'Įsigalioja'], p: '68–70 straipsniai. Neparašyta kitaip – galioja po paskelbimo. Bet dažnai pačiame įstatyme nurodyta vėlesnė diena, tad visada ieškok datos.' },
    { tipas: 'scena', pies: 'veto', t: 'Prezidentui įstatymas nepatinka. Jis grąžina jį Seimui – tai vadinama **veto**. Kas toliau?', v: [
      { t: 'Seimas gali jį priimti dar kartą, jei surenka daugiau balsų', g: 2, p: 'Paprastam įstatymui reikia daugiau nei pusės **visų** Seimo narių, ne tik tų, kurie salėje (72 straipsnis). Tada Prezidentas pasirašo per tris dienas.' },
      { t: 'Viskas, įstatymas miręs: Prezidento žodis paskutinis', g: 0, p: 'Veto – stabdis, ne siena. Paskutinis žodis lieka Seimui.' },
      { t: 'Seimas priima Prezidento pataisas', g: 1, p: 'Ir taip gali būti. Bet jis neprivalo: gali likti ir prie savo.' }] },
    { tipas: 'mitas', pies: 'melagiena', t: 'Antraštė „Seimas uždraudė…“ reiškia, kad jau draudžiama', tiesa: false, p: 'Dažnai tai tik projektas arba pirmas balsavimas. Klausk trijų dalykų: ar priimta? ar pasirašyta? nuo kada galioja?' },
    { tipas: 'scena', pies: 'parasai', t: '**Ką gali?** Su bendraminčiais sugalvojot gerą įstatymą, o Seime niekam neįdomu.', v: [
      { t: 'Renkam 50 tūkstančių parašų', g: 2, p: '68 straipsnis: tada Seimas projektą svarstyti privalo. Daug? Taip. Užtat tokio projekto į stalčių nebenumesi.' },
      { t: 'Renkam 300 tūkstančių parašų dėl referendumo', g: 1, p: 'Galima, jei klausimas labai svarbus visai valstybei (9 straipsnis). Paprastam įstatymui pakanka mažesnio laiptelio.' },
      { t: 'Patys paskelbiam jį internete, ir tegul visi laikosi', g: 0, p: 'Drąsu. Bet galioja tik tai, kas priimta ir oficialiai paskelbta – prisimeni antrą pamoką?' }] },
  ],
  siandien: 'Rask vieną antraštę apie „naują įstatymą“ ir patikrink: priimta, pasirašyta ar tik siūloma?',
  issinesk: ['**Siūlo, svarsto, pasirašo, paskelbia, įsigalioja.**', '**50 tūkstančių piliečių** – ir Seimas privalo svarstyti (68).', '**Veto – stabdis:** Seimas gali priimti dar kartą (72).'],
  klausimai: [
    { k: 'Kiek piliečių parašų reikia, kad Seimas privalėtų svarstyti jų projektą?', v: ['50 tūkstančių', '1 tūkstančio', '300 tūkstančių', 'Pusės visų rinkėjų'], kodel: '68 straipsnis. 300 tūkstančių – jau referendumui.' },
    { k: 'Kas nutinka po Prezidento veto?', v: ['Seimas gali svarstyti ir priimti iš naujo', 'Įstatymas laikomas atmestu visam laikui', 'Įstatymą perrašo Vyriausybė', 'Skelbiami nauji rinkimai'], kodel: '72 straipsnis: reikia daugiau nei pusės visų Seimo narių balsų.' },
    { k: 'Seimas įstatymą priėmė šiandien. Ar jis jau galioja?', v: ['Dar ne: jį turi pasirašyti ir paskelbti', 'Taip, nuo balsavimo pabaigos toje pačioje posėdžių salėje', 'Taip, bet tik valstybės įstaigoms', 'Tik jei apie jį parašė spauda'], kodel: '70 straipsnis. O kartais data nurodyta dar vėlesnė.' }],
  s: ['KONST_WIPO', 'KONSTITUCIJA'],
},
{
  id: 'valstybe-5', v: 'Vienas žmogus, penkeri metai', min: 5, pies: 'prezidentas',
  kabliukas: 'Vienintelis, kurį renka visa šalis iš karto. Ir vis tiek negali visko.',
  zingsniai: [
    { tipas: 'citata', patikrinta: true, pies: 'prezidentas', a: 'Pareigų aprašymas', c: '„Respublikos Prezidentas yra valstybės vadovas. Jis atstovauja Lietuvos valstybei ir daro visa, kas jam pavesta Konstitucijos ir įstatymų.“', is: K(77), t: 'Svarbiausia – galas: **kas jam pavesta**. Tai sąrašas su pabaiga.' },
    { tipas: 'aiskink', pies: 'prezidentas', a: 'Kas sąraše', t: 'Renkam **penkeriems metams**, ne daugiau kaip du kartus iš eilės. Kandidatui – bent 40 metų (78 straipsnis).\n84 straipsnis: sprendžia pagrindinius **užsienio politikos** klausimus kartu su Vyriausybe, skiria Ministrą Pirmininką **Seimo pritarimu**, pasirašo įstatymus arba grąžina juos Seimui.' },
    { tipas: 'scena', pies: 'valdzios', t: 'Prezidentas nori naujo Ministro Pirmininko. Seimas nenori. Kas laimi?', v: [
      { t: 'Niekas vienas: reikia abiejų', g: 2, p: '92 straipsnis: skiria Prezidentas, bet tik Seimui pritarus. Du raktai vienai spynai. Lėčiau, užtat niekas neįeina vienas.' },
      { t: 'Prezidentas, juk pavardę siūlo jis', g: 1, p: 'Siūlo jis, tiesa. Bet be Seimo pritarimo pasiūlymas taip ir lieka pasiūlymu.' },
      { t: 'Seimas, nes jame daugiau žmonių', g: 1, p: 'Sustabdyti gali. O pats paskirti vietoj Prezidento – ne.' }] },
    { tipas: 'mitas', pies: 'prezidentas', t: 'Prezidentas gali atleisti teisėją, kurio sprendimas jam nepatinka', tiesa: false, p: 'Teisėjai nepriklausomi (109 straipsnis), o jų atleidimo priežastys surašytos Konstitucijoje. „Nepatiko sprendimas“ tarp jų nėra.' },
    { tipas: 'scena', pies: 'laiskas', t: '**Ką gali?** Seimas ką tik priėmė įstatymą, kuris, tavo manymu, blogas. Prezidentas dar nepasirašė.', v: [
      { t: 'Rašau Prezidentui: prašau grąžinti, ir štai kodėl', g: 2, p: 'Dešimt dienų jis svarsto – pasirašyti ar grąžinti (71 straipsnis). Tai langas, kai argumentai dar ką nors keičia.' },
      { t: 'Kreipiuosi į teismą, kad įstatymą sustabdytų', g: 1, p: 'Teismas įprastai žiūri tada, kai įstatymas jau tau pritaikytas. Kol jis dar kelyje – kalbėk su tais, kurie sprendžia.' },
      { t: 'Per vėlu, viskas jau nuspręsta', g: 0, p: 'Dar ne! Kol nepasirašyta ir nepaskelbta, įstatymas negalioja.' }] },
  ],
  siandien: 'Kai per žinias kas nors ką nors pažada, paklausk: ar tai jo sąraše?',
  issinesk: ['**Daro tik tai, kas pavesta** (77 straipsnis).', '**Ministrą Pirmininką skiria kartu su Seimu** (92).', '**Dešimt dienų** pasirašyti arba grąžinti įstatymą (71).'],
  klausimai: [
    { k: 'Kiek laiko renkamas Prezidentas?', v: ['Penkeriems metams', 'Ketveriems metams, kaip ir Seimas', 'Septyneriems metams', 'Iki gyvos galvos'], kodel: '78 straipsnis. Ir ne daugiau kaip du kartus iš eilės.' },
    { k: 'Kas skiria Ministrą Pirmininką?', v: ['Prezidentas, Seimui pritarus', 'Prezidentas vienas, savo nuožiūra per dešimt dienų', 'Seimo Pirmininkas', 'Piliečiai tiesiogiai per rinkimus'], kodel: 'Du raktai vienai spynai – 92 straipsnis.' },
    { k: 'Per kiek dienų Prezidentas pasirašo arba grąžina įstatymą?', v: ['Per 10', 'Per 3', 'Per 30', 'Terminas nenustatytas'], kodel: '71 straipsnis. Tai laikas, kai dar verta rašyti laišką.' }],
  s: ['KONST_WIPO', 'KONSTITUCIJA'],
},
{
  id: 'valstybe-6', v: 'Kas laiko piniginę', min: 5, pies: 'susirinkimas',
  kabliukas: 'Vieni rašo įstatymus. Kiti pirmadienį ateina juos įgyvendinti.',
  zingsniai: [
    { tipas: 'aiskink', a: 'Vykdytojai', t: 'Seimas nusprendžia: „Mokykloms reikia naujų vadovėlių.“ O kas juos užsako, veža, skaičiuoja?\n**Vyriausybė** – Ministras Pirmininkas ir ministrai (91 straipsnis). Ji tvarko krašto reikalus ir vykdo įstatymus (94 straipsnis).' },
    { tipas: 'eile', pies: 'seimas', k: 'Kaip atsiranda biudžetas?', v: ['Vyriausybė parengia projektą', 'Seimas svarsto ir gali keisti', 'Seimas patvirtina įstatymu', 'Vyriausybė leidžia pinigus pagal jį', 'Vyriausybė atsiskaito Seimui'], p: '94 ir 131 straipsniai. Vienas planuoja, kitas tvirtina ir tikrina. Kaip šeimoje, tik su daugiau nulių.' },
    { tipas: 'scena', pies: 'susirinkimas', t: 'Seimo narys pasiūlo: „Padvigubinam išmokas!“ Salė ploja. Ko trūksta?', v: [
      { t: 'Pasakyti, iš kur paims pinigų', g: 2, p: 'Taip ir parašyta, 131 straipsnyje: svarstant biudžetą didinti išlaidas galima **tik nurodžius, iš ko jas finansuosim**. Tas pats klausimas tinka ir pažadui mažinti mokesčius: kuo užpildysim skylę?' },
      { t: 'Nieko, jei nubalsuos dauguma', g: 0, p: 'Balsų užtektų, o pinigų – ne. Todėl Konstitucija liepia parodyti ir antrą pusę.' },
      { t: 'Prezidento leidimo', g: 1, p: 'Pasirašyti jis turės vėliau. Bet pirmas klausimas – kur šaltinis.' }] },
    { tipas: 'mitas', pies: 'valdzios', t: 'Ministras atsako tik Ministrui Pirmininkui', tiesa: false, p: '96 straipsnis: ministrai atsakingi ir **Seimui**, ir **Prezidentui**, o tiesiogiai pavaldūs Ministrui Pirmininkui. Seimas gali pareikšti nepasitikėjimą, ir tada ministras turi atsistatydinti (101 straipsnis).' },
    { tipas: 'scena', pies: 'laiskas', t: '**Ką gali?** Ministerijos skyrius jau pusmetį neatsako į tavo prašymą.', v: [
      { t: 'Rašau skundą, o nepadeda – kreipiuosi į Seimo kontrolierius', g: 2, p: '73 straipsnis: jie tiria žmonių skundus dėl pareigūnų piktnaudžiavimo ir biurokratizmo. Nemandagus tylėjimas – kaip tik jų sritis.' },
      { t: 'Rašau tą patį prašymą dar penkis kartus', g: 1, p: 'Vieną kartą priminti verta. Penktas laiškas guls ant ketvirto. Reikia ne garsiau, o aukščiau.' },
      { t: 'Numoju ranka: su valdžia nepakovosi', g: 0, p: 'Tada niekas ir nepasikeis. O skundas nieko nekainuoja.' }] },
  ],
  siandien: 'Kai išgirsi „duosim daugiau“ arba „imsim mažiau“, paklausk: iš kur pinigai?',
  issinesk: ['**Seimas nusprendžia, Vyriausybė vykdo** (94 straipsnis).', '**Didesnės išlaidos?** Parodyk šaltinį (131).', '**Įstaiga tyli?** Seimo kontrolieriai (73).'],
  klausimai: [
    { k: 'Kas sudaro Vyriausybę?', v: ['Ministras Pirmininkas ir ministrai', 'Prezidentas, Seimo Pirmininkas ir jų patarėjai', 'Visi 141 Seimo narys', 'Savivaldybių vadovai'], kodel: '91 straipsnis, vienas trumpiausių.' },
    { k: 'Kas parengia, o kas patvirtina valstybės biudžetą?', v: ['Rengia Vyriausybė, tvirtina Seimas', 'Rengia Seimas, tvirtina Prezidentas', 'Rengia ir tvirtina ministerija', 'Rengia Prezidentas, tvirtina teismas'], kodel: '94 ir 131 straipsniai.' },
    { k: 'Kam skųstis, kai valdininkas mėnesius vilkina ir tyli?', v: ['Seimo kontrolieriams', 'Konstituciniam Teismui, ir iškart', 'Artimiausiam policijos ekipažui', 'Lietuvos bankui'], kodel: '73 straipsnis: skundai dėl piktnaudžiavimo ir biurokratizmo.' }],
  s: ['KONST_WIPO', 'KONSTITUCIJA'],
},
{
  id: 'valstybe-7', v: 'Valdžia, kurią sutinki parduotuvėje', min: 4, pies: 'gatve',
  kabliukas: 'Šaligatvis, darželis, šiukšlės. Didžioji politika prasideda po langais.',
  zingsniai: [
    { tipas: 'scena', pies: 'gatve', t: 'Prie namų neveikia pusė žibintų. Kas atsakingas?', v: [
      { t: 'Savivaldybė', g: 2, p: 'Vietos reikalai – jos. Ir ji daug arčiau nei ministerija: tarybos narį gali sutikti eilėje prie bulvių.' },
      { t: 'Seimo narys, kurį čia išrinkom', g: 1, p: 'Jis kuria taisykles visai šaliai. Dėl lemputės persiųs laišką… savivaldybei.' },
      { t: 'Kaimynas, kuris viską žino', g: 0, p: 'Žino jis viską, bet kopėčių neturi.' }] },
    { tipas: 'aiskink', pies: 'savivaldybe', a: 'Atskira valdžia', t: '**Savivaldybės taryba** renkama ketveriems metams (119 straipsnis) ir sprendžia. **Meras** renkamas tiesiogiai ir rūpinasi, kad sprendimai virstų darbais. Balsuoja **visi nuolatiniai gyventojai**, ne tik piliečiai.\nTai ne ministerijos skyrius: pagal savo kompetenciją savivaldybė veikia **laisvai ir savarankiškai** (120 straipsnis) ir turi savo biudžetą (127).' },
    { tipas: 'mitas', pies: 'balsadeze', t: 'Savivaldybės tarybos rinkimuose balsuoja tik Lietuvos piliečiai', tiesa: false, p: 'Balsuoja ir kiti nuolatiniai gyventojai. Seimas – valstybės reikalas, o šaligatviu vaikšto visi.' },
    { tipas: 'scena', pies: 'laiskas', t: '**Ką gali?** Savivaldybė nusprendė iškirsti alėją ir, tavo manymu, pažeidė tavo teises. Į laiškus neatsako.', v: [
      { t: 'Skundžiu sprendimą teismui, žiūriu termino', g: 2, p: '124 straipsnis: savivaldybės aktai ir veiksmai, pažeidžiantys žmonių teises, gali būti skundžiami teisme. Terminai trumpi, tad pirma – data.' },
      { t: 'Skundžiuosi Prezidentui, kad jis atšauktų', g: 0, p: 'Savivaldybės sprendimų jis neatšaukia. Prisimeni jo sąrašą?' },
      { t: 'Einu į tarybos posėdį ir kalbu ten', g: 1, p: 'Gera mintis, kol dar sprendžiama. Kai jau nuspręsta, terminas skundui bėga ir posėdžio nelaukia.' }] },
    { tipas: 'eile', pies: 'savivaldybe', k: 'Kas arčiausiai tavo durų? Pradėk nuo artimiausio', v: ['Tavo savivaldybė', 'Ministerija', 'Seimas'], p: 'Paprasta taisyklė: pradėk nuo artimiausio laiptelio. Aukštesnis dažniausiai pasiųs atgal.' },
  ],
  siandien: 'Pranešk savivaldybei apie vieną mažą gedimą gatvėje. Dažnai tam užtenka nuotraukos.',
  issinesk: ['**Žibintai, šaligatviai, darželiai – savivaldybė.**', '**Balsuoja visi nuolatiniai gyventojai** (119 straipsnis).', '**Pažeidė tavo teises?** Skųsk teismui (124).'],
  klausimai: [
    { k: 'Kas gali balsuoti savivaldybės tarybos rinkimuose?', v: ['Visi nuolatiniai jos gyventojai nuo 18 metų', 'Tik Lietuvos piliečiai, gimę toje savivaldybėje', 'Tik būsto savininkai', 'Tik sumokėję mokesčius'], kodel: '119 straipsnis: ir piliečiai, ir kiti nuolatiniai gyventojai.' },
    { k: 'Kur kreiptis, jei savivaldybės sprendimas pažeidė tavo teises?', v: ['Į teismą', 'Į Seimą, kad perbalsuotų', 'Į kaimyninę savivaldybę', 'Niekur, jis galutinis'], kodel: '124 straipsnis. Ir nepraleisk termino.' },
    { k: 'Ar savivaldybė yra ministerijos skyrius?', v: ['Ne, ji veikia savarankiškai', 'Taip, ir vykdo visus ministro nurodymus', 'Taip, bet tik miestuose', 'Ne, ji pavaldi Prezidentui'], kodel: '120 straipsnis: laisvai ir savarankiškai pagal savo kompetenciją.' }],
  s: ['KONST_WIPO', 'KONSTITUCIJA', 'VU_MERAS'],
},
{
  id: 'valstybe-8', v: 'Vieta, kur valdžia lygi su tavim', min: 5, pies: 'teismas',
  kabliukas: 'Čia ministerija laukia koridoriuje, kaip ir visi.',
  zingsniai: [
    { tipas: 'aiskink', a: 'Paskutinis sargas', t: 'Seimas rašo, Vyriausybė vykdo. O jei susiginčijat – tu ir valstybė?\nSprendžia **teismas**, ir niekas kitas. Ne ministras, ne Seimas, ne komentarai internete.' },
    { tipas: 'citata', patikrinta: true, pies: 'teismas', a: 'Sakinys, dėl kurio verta kovoti', c: '„Teisėjas ir teismai, vykdydami teisingumą, yra nepriklausomi.“', is: K(109), t: 'Nepriklausomi ir nuo tų, kurie juos skyrė. Ir nuo tų, kurie garsiausiai šaukia.' },
    { tipas: 'scena', pies: 'teismas', t: 'Teisėja mato: byloje reikia taikyti įstatymą, kuris, jos manymu, prieštarauja Konstitucijai. Ką ji daro?', v: [
      { t: 'Sustabdo bylą ir klausia Konstitucinio Teismo', g: 2, p: '110 straipsnis: taikyti įstatymo, prieštaraujančio Konstitucijai, teisėjas negali. Bet pats jo ir nepanaikina – klausia tų, kurie tam ir yra.' },
      { t: 'Taiko: įstatymas yra įstatymas', g: 0, p: 'Prisimeni antrą pamoką? Prieštaraujantis Konstitucijai negalioja. Todėl teisėjas sustoja ir klausia, o ne aklai taiko.' },
      { t: 'Tyliai apeina jį ir sprendžia pagal sąžinę', g: 1, p: 'Sąžinė gerai, bet tyla ne. Kitoje byloje tas pats įstatymas vėl kam nors pakenktų.' }] },
    { tipas: 'aiskink', pies: 'sulygina', a: 'Konstitucinis Teismas', t: 'Jis nesprendžia, kas pavogė dviratį. Jis klausia vieno: **ar šitas įstatymas neprieštarauja Konstitucijai?** (102 straipsnis)\nPrieštarauja – nebetaikomas (107 straipsnis). Nuo 2019 metų ten gali kreiptis ir žmogus, kai jau perėjo visus kitus teismus.' },
    { tipas: 'scena', pies: 'skundas', t: '**Ką gali?** Institucija atėmė iš tavęs leidimą. Manai – neteisingai.', v: [
      { t: 'Ieškau termino ir einu į teismą', g: 2, p: '30 straipsnis: kai pažeidžiamos konstitucinės teisės, gali kreiptis į teismą. Ten institucija turės paaiškinti lygiai taip pat, kaip ir tu.' },
      { t: 'Iškart rašau Konstituciniam Teismui', g: 1, p: 'Per anksti. Pirma – paprasti teismai, iki galo. Tik tada ten.' },
      { t: 'Ieškau pažįstamo, kuris „sutvarkys“', g: 0, p: 'Tiesa buvo tavo pusėje, o dabar teisintis teks tau.' }] },
    { tipas: 'eile', pies: 'valdzios', k: 'Visa valstybė per penkias eilutes', v: ['Tauta išrenka Seimą', 'Seimas priima įstatymą', 'Prezidentas jį pasirašo', 'Vyriausybė vykdo', 'Teismas sprendžia, kai kyla ginčas'], p: 'Penki veikėjai, ir nė vienas negali visko. Taip ir sumanyta.' },
  ],
  siandien: 'Teismo posėdžiai paprastai vieši. Pasižiūrėk, kada artimiausias tavo mieste.',
  issinesk: ['**Teisingumą vykdo tik teismai** (109 straipsnis).', '**Pažeidė teises?** Gali kreiptis į teismą (30).', '**Konstitucinis Teismas** tikrina įstatymus, ne vagis (102).'],
  klausimai: [
    { k: 'Ką sprendžia Konstitucinis Teismas?', v: ['Ar įstatymas neprieštarauja Konstitucijai', 'Kas kaltas, kai byla labai sunki ir garsi', 'Kaip paskirstyti biudžetą', 'Kas laimėjo savivaldos rinkimus'], kodel: '102 straipsnis.' },
    { k: 'Ką daro teisėjas, kai įtaria, kad įstatymas prieštarauja Konstitucijai?', v: ['Stabdo bylą ir klausia Konstitucinio Teismo', 'Pats perrašo įstatymą ir tada sprendžia bylą', 'Taiko jį, nes privalo', 'Klausia Prezidento'], kodel: '110 straipsnis.' },
    { k: 'Kas Lietuvoje vykdo teisingumą?', v: ['Tik teismai', 'Teismai ir Teisingumo ministerija kartu', 'Policija ir prokurorai', 'Seimas'], kodel: '109 straipsnis. Ministerija tvarko reikalus, bet bylų nesprendžia.' }],
  s: ['KONST_WIPO', 'KONSTITUCIJA', 'KONST_2019'],
},
];
