// „Kas dabar?“ – krizių kortelės. Vienas ekranas – vienas veiksmas. z: žingsniai, d – didelis sakinys, t – paaiškinimas.
// Klinikiniai žingsniai pagal ERC 2025 ir RCUK/NHS (žr. s), krizės – pagal LT72, KAM ir PAGD.
const nr = (v, r) => ({ v, r, nr: r.replace(/[^\d+]/g, '') });
const VILTIS = nr('Vilties linija', '116 123'), JAUNIMO = nr('Jaunimo linija', '0 800 28888'), VAIKU = nr('Vaikų linija', '116 111'), MOTERIMS = nr('Pagalbos moterims linija', '0 800 66366'), KRIZIU = nr('Krizių centras', '1815'), NUODAI = nr('Apsinuodijimų informacija', '+370 5 236 2052');
// Žingsnio laukai: palauk – šitame žingsnyje skambinti dar negalima, todėl vietoj 112 mygtuko rodomas tik užrašas;
// tel – kiti numeriai; i: [kortelė, užrašas] – mygtukas į kitą kortelę. rimta – be piešinių su kančia ir be juoko; slapta – su „Greitai uždaryti“.
// „Raudona“ iškelta: tas pats kelias ir tada, kai kaukia sirena, o LRT praneša apie oro pavojų.
const RAUDONA = { id: 'raudona', v: 'Raudona', t: 'Slėpkis dabar', sakos: {
        k: 'Slėpkis dabar. Kur esi?', v: [
          { id: 'namie', v: 'Namie ar darbe', pies: 'sienos', z: [
            { d: 'Į rūsį ar priedangą, jei tikrai arti.', t: 'Tinka ir požeminė aikštelė. Lipk laiptais.', pies: 'iRusi' },
            { d: 'Toli? Koridorius, vonia, sandėliukas.', t: 'Be langų. Tarp tavęs ir gatvės – **dvi sienos**.', pies: 'sienos' },
            { d: 'Toliau nuo langų. Ne balkone, ne lifte.', t: 'Viršutinis aukštas netinka: nulipk laiptais žemiau.', pies: 'neCia' },
            { d: 'Lauk baltos.', t: 'Telefonas, baterija, vaistai, vanduo – tik jei guli po ranka.', pies: 'laukBaltos' },
          ] },
          { id: 'lauke', v: 'Lauke', pies: 'griovys', z: [
            { d: 'Į artimiausią priedangą ar pastatą.', t: 'Tinka ir požeminė perėja. Pastatas – tvirtas, ne paviljonas.', pies: 'zenklai' },
            { d: 'Girdi ar matai, kad skrenda žemai? Gulk.', t: 'Sprogsta – irgi gulk. **Denk galvą ir kaklą.**', pies: 'griovys' },
            { d: 'Griovys ar duobė – geriau nei lygus laukas.', t: 'Lauk ten, kol bus saugu pasiekti priedangą.', pies: 'griovys' },
          ] },
          { id: 'automobilyje', v: 'Automobilyje', pies: 'automobilis', z: [
            { d: 'Nestabdyk staigiai. Rask, kur sustoti.', t: 'Ne ant tilto, ne po estakada, ne tunelyje, ne prie degalinės.', pies: 'neTiltas' },
            { d: 'Sustok ne ant kelio. Variklį išjunk, išlipk.', t: 'Automobilis neapsaugo. Palik vietos kitiems pravažiuoti.', pies: 'islipk' },
            { d: 'Į pastatą ar priedangą.', t: 'Užmiestyje – toliau nuo mašinos, į griovį. Denk galvą ir kaklą.', pies: 'griovys' },
          ] },
          { id: 'autobuse', v: 'Autobuse, troleibuse', pies: 'autobusas', z: [
            { d: 'Klausyk vairuotojo.', t: 'Vietą sustoti parenka vairuotojas. Laikykis.', pies: 'autobusas' },
            { d: 'Sustojo? Į priedangą, perėją ar rūsį.', t: 'Artimiausią, ne geriausią.', pies: 'zenklai' },
            { d: 'Gatvėje be reikalo nestovėk.', t: 'Lauk baltos. Artimiesiems – trumpa žinutė.', pies: 'laukBaltos' },
          ] },
          { id: 'mokykloje', v: 'Vaikas mokykloje', pies: 'mokykla', z: [
            { d: 'Nevažiuok. Mokykla veda vaikus į saugią vietą.', t: 'Sunku, žinau. Bet kelyje pavojinga tau, o jo ten jau nebus.', pies: 'mokykla' },
            { d: 'Slėpkis ten, kur esi.', t: 'Be langų, dvi sienos. Vaikui reikia tavęs po visko.', pies: 'sienos' },
            { d: 'Pasiimsi po baltos.', t: 'Kai mokykla parašys. Mokytojai neskambink: jos rankos dabar užimtos.', pies: 'laukBaltos' },
          ] },
        ] },
        ne: ['Nefilmuok ir nekelk į internetą.', 'Neik prie nukritusio drono ar nuolaužų.', 'Neskambinėk visiems, parašyk žinutę.'] };

export const korteles = [
{
  id: 'nekvepuoja', v: 'Nereaguoja, nekvėpuoja', sritis: 'pagalba', gr: 'zmogus', skambink: true, ciklas: 2,
  z: [
    { d: 'Papurtyk už pečių ir garsiai pašauk.', t: 'Nereaguoja? Iškart **112** ir **garsiakalbis**. Kitą žmogų siųsk defibriliatoriaus.', pies: 'krito' },
    { d: 'Atlošk galvą. Žiūrėk į krūtinę iki 10 sekundžių.', t: 'Smakrą pakelk. Gargia, kriokia, žiopčioja – **tai ne kvėpavimas**. Abejoji? Gaivink.', pies: 'gargia' },
    { d: 'Spausk krūtinės vidurį. Stipriai ir greitai.', t: '5–6 cm gylio, rankos tiesios. Leisk krūtinei pakilti. Moki įpūsti – 30 paspaudimų ir 2 įpūtimai. Nemoki – tik spausk.', pies: 'gaivinimas', ritmas: true },
    { d: 'Atnešė defibriliatorių? Įjunk ir klausyk balso.', t: 'Lipdukai ant nuogos krūtinės: po dešiniu raktikauliu ir kairiame šone po pažastimi. Per klaidą jis netrenks.', pies: 'lipdukai' },
    { d: 'Nesustok, kol perims medikai.', t: 'Arba kol žmogus ims normaliai kvėpuoti. Pavargai – keiskitės kas dvi minutes.', pies: 'gaivinimas', ritmas: true },
  ],
  ne: ['Nelauk, „gal atsigaus“.', 'Neieškok pulso, tik kvėpavimo.', 'Nebijok sulaužyti šonkaulio.'], s: ['ERC', 'RCUK_BLS'],
},
{
  id: 'vaikas', v: 'Vaikas nekvėpuoja', ik: 'vaikasPusk5', sritis: 'pagalba', gr: 'zmogus', skambink: true, ciklas: 3,
  // Pirmas ir vienintelis klausimas – amžius. Toliau kiekvienas mato tik savo žingsnius ir piešinius.
  sakos: { k: 'Kiek vaikui?', t: 'Nežinai tiksliai? Rinkis iš akies.', v: [
    { id: 'ikimetu', v: 'Iki metų', t: 'Kūdikis', pies: 'ikiMetu', ne: ['Nesustok, jei nemoki įpūsti: tada tik spausk krūtinę.', 'Nėra nei žmonių, nei telefono? 5 įpūtimai, minutė gaivinimo, tada eik skambinti. Kūdikį neškis kartu.'], z: [
      { d: 'Nereaguoja? 112 ir garsiakalbis.', t: 'Garsiai pašauk, pakutenk padą. Nepurtyk. Dispečeris ves tave už rankos.', pies: 'telefonas112' },
      { d: 'Nosis į lubas. Ar kvėpuoja?', t: 'Galva tiesiai, neatlošta, smakras truputį pakeltas. Žiūrėk iki 10 sekundžių. Žiopčioja – tai ne kvėpavimas.', pies: 'kudikisGalva' },
      { d: '5 įpūtimai. Apžiok burną ir nosį.', t: 'Po sekundę, švelniai: tik tiek, kad krūtinė pakiltų.', pies: 'kudikisPusk5' },
      { d: '30 paspaudimų dviem nykščiais.', t: 'Apimk krūtinę delnais, nykščiai ant apatinės krūtinkaulio pusės. Gylis – trečdalis krūtinės, apie 4 cm. Kas kartą visai atleisk.', pies: 'kudikis30', ritmas: 30 },
      { d: '2 įpūtimai. Ir vėl 30.', t: 'Nesustok, kol atsigaus ar perims medikai. Defibriliatorius: vaikiškas režimas, nėra – tinka paprastas. Lipdukai ant krūtinės ir nugaros.', pies: 'kudikisPusk2' },
    ] },
    { id: 'vyresnis', v: 'Vyresnis nei metai', t: 'Ir paauglys', pies: 'vyresnis', ne: ['Nesustok, jei nemoki įpūsti: tada tik spausk krūtinę.', 'Nėra nei žmonių, nei telefono? 5 įpūtimai, minutė gaivinimo, tada eik skambinti. Jei pakeli – neškis kartu.'], z: [
      { d: 'Nereaguoja? 112 ir garsiakalbis.', t: 'Pašauk vardu, patapšnok per petį. Dispečeris ves tave už rankos.', pies: 'telefonas112' },
      { d: 'Atlošk galvą, pakelk smakrą.', t: 'Ar kvėpuoja? Žiūrėk iki 10 sekundžių. Žiopčioja – tai ne kvėpavimas.', pies: 'vaikasGalva' },
      { d: '5 įpūtimai. Užspausk nosį, pūsk į burną.', t: 'Po sekundę: tik tiek, kad krūtinė pakiltų.', pies: 'vaikasPusk5' },
      { d: '30 paspaudimų delno pagrindu.', t: 'Apatinė krūtinkaulio pusė. Mažesniam – viena ranka, didesniam – dviem. Gylis – trečdalis krūtinės: apie 5 cm, paaugliui 5–6. Kas kartą visai atleisk.', pies: 'vaikas30', ritmas: 30 },
      { d: '2 įpūtimai. Ir vėl 30.', t: 'Nesustok, kol atsigaus ar perims medikai. Defibriliatorius: iki 25 kg (apie 8 m.) – vaikiškas režimas, lipdukai ant krūtinės ir nugaros. Režimo nėra – tinka paprastas.', pies: 'vaikasPusk2' },
    ] },
  ] },
  ne: ['Nesustok, jei nemoki įpūsti: tada tik spausk krūtinę.', 'Nėra nei žmonių, nei telefono? 5 įpūtimai, minutė gaivinimo, tada eik skambinti. Kūdikį ar mažą vaiką neškis kartu.'], s: ['RCUK_PLS', 'ERC'],
},
{
  id: 'uzspringo', v: 'Užspringo', sritis: 'pagalba', gr: 'zmogus', skambink: true, ciklas: 1,
  z: [
    { d: 'Gali kosėti? Tegul kosti.', t: 'Kosulys stipresnis už tave. Stovėk šalia.', pies: 'kosti' },
    { d: 'Nebegali? Palenk ir 5 kartus trenk tarp menčių.', t: 'Delno pagrindu, stipriai. Po kiekvieno pažiūrėk, ar neiškrito.', pies: 'uzspringo' },
    { d: '5 kartus staigiai paspausk pilvą.', t: '**Ne kūdikiui iki metų:** jam atskira kortelė. Atsistok už nugaros, kumštis virš bambos, trauk į save ir aukštyn.', pies: 'heimlich' },
    { d: 'Neišėjo? 112. Ir vėl 5 + 5.', t: 'Suglebo – gaivink, vaiką – nuo 5 įpūtimų. Dūsti tu, šalia nieko? 112 ir spausk pilvą per kėdės atlošą.', pies: 'uzspringo', i: ['vaikas', 'Suglebo vaikas'] },
  ],
  ne: ['Neieškok kąsnio pirštais aklai: nustumsi gilyn.', '**Kūdikiui iki metų ir nėščiai pilvo nespausk.** Nėščiai – krūtinės vidurį.', 'Nepraleisk gydytojo po pilvo paspaudimų, net jei viskas gerai.'], s: ['RCUK_FA', 'ERC', 'MEDLINE_KASNIS', 'MEDLINE_VIENAS'],
},
{
  id: 'kudikis', v: 'Kūdikis užspringo', sritis: 'pagalba', gr: 'zmogus', skambink: true, ciklas: 0,
  z: [
    { d: 'Veidu žemyn ant dilbio. 5 smūgiai tarp menčių.', t: '**Kosti ar verkia? Leisk kosėti.** Negali – 112 per garsiakalbį ir trenk. Galva žemiau krūtinės, žandikaulį prilaikai.', pies: 'kudikis' },
    { d: 'Apversk. 5 paspaudimai į krūtinę.', t: 'Dviem nykščiais krūtinės viduryje, apėmus rankomis. Staigiau nei gaivinant.', pies: 'kudikisKrutine' },
    { d: 'Neišėjo? Vėl 5 smūgiai ir 5 paspaudimai.', t: '112 dar neskambinai? Dabar. Suglebo, nereaguoja – 5 įpūtimai ir gaivink.', pies: 'kudikis', i: ['vaikas.ikimetu', 'Kaip gaivinti'] },
  ],
  ne: ['**Pilvo nespausk.**', 'Nepraleisk medikų: po paspaudimų būtina parodyti.', 'Netrauk to, ko nematai.'], s: ['RCUK_PLS', 'SJA_KUDIKIS'],
},
{
  id: 'kraujas', v: 'Stipriai kraujuoja', sritis: 'pagalba', gr: 'zmogus', skambink: true,
  z: [
    { d: 'Spausk tiesiai ant žaizdos. Stipriai.', t: '112 per garsiakalbį. Rankšluostis, marškinėliai, kas švaraus yra po ranka. Kyšo daiktas? Netrauk, spausk aplink jį.', pies: 'spaudimas' },
    { d: 'Neatleisk pažiūrėti.', t: 'Permirko – dėk dar sluoksnį ir spausk stipriau. Ranka ar koja, ir vis bėga? Turniketas.', pies: 'spaudimas' },
    { d: 'Ranka ar koja, ir nesustoja? Turniketas.', t: '5–7 cm virš žaizdos, ne ant sąnario. Veržk, kol sustos. Skaudės – taip ir turi būti.', pies: 'turniketas' },
    { d: 'Užrašyk laiką. Paguldyk, apklok.', t: 'Turniketo neatleisk: tai daro medikai.', pies: 'laikrodis' },
  ],
  ne: ['Netrauk įsmigusio daikto: spausk aplink jį.', 'Atviros krūtinės žaizdos neužklijuok.'], s: ['RCUK_FA', 'ERC', 'ML_KRAUJAVIMAS'],
},
{
  id: 'samone', v: 'Be sąmonės, bet kvėpuoja', sritis: 'pagalba', gr: 'zmogus', skambink: true,
  z: [
    { d: 'Ar tikrai kvėpuoja normaliai? 10 sekundžių.', t: '**112 per garsiakalbį jau dabar.** Gargia ar abejoji – **gaivink**. Po avarijos ar kritimo versk tik jei vemia ar springsta: galva tiesiai su kūnu.', pies: 'gargia' },
    { d: 'Artimesnė ranka į šoną. Kita – po skruostu.', t: 'Atsiklaupk šalia, ištiesk jam kojas.', pies: 'rankaSkruostas' },
    { d: 'Sulenk tolimesnį kelį ir versk į save.', t: 'Viršutinė koja lieka sulenkta, kad nesiverstų. Galvą atlošk, kad oras eitų laisvai.', pies: 'versk' },
    { d: 'Žiūrėk, ar kvėpuoja.', t: 'Kas minutę. Nustojo – ant nugaros ir gaivink. 112 dar neskambinta? Dabar.', pies: 'sonas' },
  ],
  ne: ['Po avarijos ar kritimo iš aukščio nejudink, jei kvėpuoja laisvai ir negresia kitas pavojus.', 'Neduok gerti.'], s: ['SJA_SONAS', 'ERC', 'RCUK_FA'],
},
{
  id: 'insultas', v: 'Gal insultas?', sritis: 'pagalba', gr: 'zmogus', skambink: true,
  z: [
    { d: 'Nusišypsok. Pakelk abi rankas. Pasakyk sakinį.', t: 'Kreiva šypsena, krenta ranka, painiojasi kalba – **užtenka vieno**.', pies: 'insultas' },
    { d: '112 iškart. Ir pasakyk, kada prasidėjo.', t: 'Kol lauki, žūsta smegenų ląstelės. Net jei po minutės praėjo – vis tiek skambink.', pies: 'laikrodis' },
    { d: 'Padėk patogiai įsitaisyti ir būk šalia.', t: 'Prilaikyk, kad nenugriūtų. Nereaguoja ir nekvėpuoja – gaivink.', pies: 'sonas' },
  ],
  ne: ['Jokio maisto, gėrimo ir aspirino.', 'Nevežk savo mašina, jei gali atvažiuoti greitoji.'], s: ['NHS_INSULTAS', 'RCUK_FA', 'SJA_INSULTAS'],
},
{
  id: 'krutine', v: 'Spaudžia krūtinę', sritis: 'pagalba', gr: 'zmogus', skambink: true,
  z: [
    { d: '112. Nelauk, kol praeis.', t: 'Spaudimas, skausmas į ranką, kaklą ar žandikaulį, šaltas prakaitas.', pies: 'krutine' },
    { d: 'Pasodink ant grindų. Nugara atremta.', t: 'Keliai sulenkti. Jei žmogus turi **savo** nitroglicerino – padėk juo pasinaudoti.', pies: 'pasodink' },
    { d: 'Klausk dispečerio dėl aspirino.', t: 'Tik jei nealergiškas ir ne jaunesnis nei 16 metų. Sukramtyti, o ne praryti visą. Dozę pasakys 112.', pies: 'telefonas112' },
    { d: 'Nepalik vieno.', t: 'Sukniubo ir nekvėpuoja – gaivink iškart.', pies: 'aed' },
  ],
  ne: ['Neleisk vaikščioti ir vairuoti.', 'Nespėliok „turbūt panika“, jei taip pirmą kartą.'], s: ['ERC', 'RCUK_FA', 'NHS_SIRDIS'],
},
{
  id: 'alergija', v: 'Tinsta, dūsta: alergija', sritis: 'pagalba', gr: 'zmogus', skambink: true,
  z: [
    { d: 'Turi adrenalino švirkštiklį? Durk į šlaunies šoną.', t: 'Tuoj pat, galima per kelnes. Laikyk, kaip parašyta ant jo.', pies: 'bite' },
    { d: '112. Pasakyk: „anafilaksija“.', t: 'Net jei po dūrio pagerėjo.', pies: 'telefonas112' },
    { d: 'Paguldyk. Dūsta – tegul sėdi ištiestomis kojomis.', t: 'Stotis ir vaikščioti negalima, net jei jau geriau.', pies: 'paguldyk' },
    { d: 'Po 5 minučių ne geriau? Antra dozė.', t: 'Geriausia į kitą koją.', pies: 'laikrodis' },
  ],
  ne: ['Nedelsk durti, net jei požymiai atrodo lengvi.', 'Nestatyk ant kojų.'], s: ['NHS_ANAFILAKSIJA', 'RCUK_FA'],
},
{
  id: 'traukuliai', v: 'Traukuliai', sritis: 'pagalba', gr: 'zmogus', skambink: true,
  z: [
    { d: 'Pasižiūrėk į laikrodį.', t: 'Trunka ilgiau nei 5 minutes, pirmas kartas ar kartojasi – **112**.', pies: 'laikrodis' },
    { d: 'Patrauk baldus. Po galva – ką nors minkšto.', t: 'Atlaisvink apykaklę. Paprašyk žmonių nesispiesti.', pies: 'traukuliai' },
    { d: 'Liovėsi? Pažiūrėk, ar kvėpuoja, ir ant šono.', t: 'Nekvėpuoja normaliai – gaivink. Nepabunda – 112. Būk šalia, kol atsigaus.', pies: 'sonas' },
  ],
  ne: ['**Nieko į burną.** Nei šaukšto, nei pirštų.', 'Nelaikyk per jėgą.'], s: ['NHS_TRAUKULIAI', 'ERC'],
},
{
  id: 'nudege', v: 'Nudegė', sritis: 'pagalba', gr: 'zmogus', skambink: 'Didelis ar veidas? 112',
  z: [
    { d: 'Po vėsiu tekančiu vandeniu. 20 minučių.', t: 'Ne ledinis, tiesiog vėsus. Dabar pat, kalbos vėliau.', pies: 'kranas' },
    { d: 'Nuimk žiedus ir laikrodį.', t: 'Kol nesutino. Prilipusio drabužio neplėšk.', pies: 'ziedas' },
    { d: 'Uždenk maistine plėvele.', t: 'Padėk ant viršaus, neapvyniok aplink. Patį žmogų laikyk šiltai.', pies: 'plevele' },
    { d: '112 arba ligoninė, jei…', t: 'didelis, gilus, veidas, plaštakos, pėdos, lytiniai organai, sėdmenys, elektra, chemija, įkvėpta dūmų. Mažas vaikas – pasitark su gydytoju net dėl nedidelio.', pies: 'telefonas112' },
  ],
  ne: ['Jokio ledo, sviesto, dantų pastos, grietinės.', 'Pūslių neprakirpk.'], s: ['PSO_NUDEGIMAI', 'NHS_NUDEGIMAI'],
},
{
  id: 'galva', v: 'Susitrenkė galvą', sritis: 'pagalba', gr: 'zmogus', skambink: true, ik: 'gumbas',
  z: [
    { d: 'Nepabunda, traukuliai, painioja žodžius? 112.', t: 'Taip pat: neišlaiko akių atmerktų, skystis ar kraujas iš ausies ar nosies, silpna ranka ar koja, krito iš daugiau nei metro. Mažyliui iki metų – bet koks gumbas.', pies: 'galvaBlogai' },
    { d: 'Vemia ar svaigsta? Pas gydytojus.', t: 'Ir jei geria kraują skystinančius vaistus ar buvo išgėręs. Vairuoja kas nors kitas.', pies: 'galvaLigonine' },
    { d: 'Šaltis per rankšluostį. Ir ramybė.', t: 'Trumpai, su pertraukom. Krito iš aukščio? Kaklo nejudinam.', pies: 'galvaSaltis' },
    { d: 'Pirmą parą – ne vienam.', t: 'Miegoti galima. Bet šalia turi būti kas nors suaugęs.', pies: 'salia' },
  ],
  ne: ['Jokio alkoholio ir migdomųjų.', 'Nevairuok ir nesportuok, kol nesijausi visiškai gerai.'], s: ['NHS_GALVA', 'RCUK_FA'],
},
{
  id: 'luzis', v: 'Lūžo ar išniro', sritis: 'pagalba', gr: 'zmogus', skambink: true, ik: 'luzis',
  z: [
    { d: 'Nejudink ir netiesink.', t: 'Skauda koją, dubenį ar nugarą – nesikelk. Prilaikyk taip, kaip skauda mažiausiai. Ranką paremk rankšluosčiu kaip kilpa.', pies: 'paremk' },
    { d: 'Kyšo kaulas, daug kraujo, nejaučia pirštų? 112.', t: 'Kraujuoja? Spausk aplink kaulą, ne jį. Kreiva koja – irgi 112.', pies: 'luzis112' },
    { d: 'Nuimk žiedus ir laikrodį.', t: 'Tins, ir paskui nebenusiims.', pies: 'ziedas' },
    { d: 'Neduok valgyti ir gerti.', t: 'Gali reikėti operacijos. Į ligoninę veža kas nors kitas.', pies: 'nevalgyk' },
  ],
  ne: ['Nebandyk „atstatyti“ kaulo ar sąnario.', 'Nekelk ant kojų, jei skauda koją, dubenį ar nugarą.'], s: ['NHS_LUZIS', 'RCUK_FA'],
},
{
  id: 'perkaito', v: 'Perkaito', sritis: 'pagalba', gr: 'zmogus', skambink: true, ik: 'perkaito',
  z: [
    { d: 'Į pavėsį. Nurenk, kas nereikalinga.', t: 'Gali gerti – duok vandens. Vėsink odą. Per pusvalandį turi palengvėti, jei ne – 112.', pies: 'pavesis' },
    { d: 'Painiojasi, blaškosi, traukuliai? 112. Tai šilumos smūgis.', t: 'Nereaguoja – irgi. Čia svarbios minutės.', pies: 'telefonas112' },
    { d: 'Vėsink dabar, nelauk greitosios.', t: 'Geriausia – šaltas vanduo iki kaklo, bet tik jei sąmoningas ir kas nors laiko. Kitaip: šaltas dušas, šlapia paklodė ir vėduoklė.', pies: 'vonia' },
    { d: 'Vėsink 15 minučių. Arba kol galva prašviesės.', t: 'Nepalik vieno. Nereaguoja, bet kvėpuoja – ant šono. Nekvėpuoja – gaivink.', pies: 'minutes15' },
  ],
  ne: ['Nevežk prieš tai neatvėsinus: pirma vėsinam, paskui vežam.', 'Neduok gerti tam, kas nesąmoningas ar painiojasi.'], s: ['RCUK_FA', 'NHS_KARSTIS'],
},
{
  id: 'susalo', v: 'Sušalo', sritis: 'pagalba', gr: 'zmogus', skambink: true, ik: 'susalo',
  z: [
    { d: 'Iš vėjo ir šalčio. Šlapią nuvilk.', t: 'Lauke? Pirma – kas nors tarp žmogaus ir žemės.', pies: 'saltis' },
    { d: 'Susuk sausai. Ir galvą.', t: 'Antklodė, miegmaišis, striukės.', pies: 'susuk' },
    { d: 'Mieguistas, kalba neaiškiai, painiojasi? 112.', t: 'Kalbink, kad neužmigtų. Nekvėpuoja – gaivink.', pies: 'telefonas112' },
    { d: 'Visai žvalus? Šilto ir saldaus.', t: 'Arbata, šokoladas. Kas mieguistas, tam gerti neduok.', pies: 'arbatosPuodelis' },
  ],
  ne: ['Netrink rankų ir kojų.', 'Jokios karštos vonios, pūslės ar alkoholio.'], s: ['NHS_SALTIS', 'RCUK_FA'],
},
{
  id: 'gyvate', v: 'Įkando gyvatė', sritis: 'pagalba', gr: 'zmogus', skambink: true,
  z: [
    { d: 'Atsitrauk nuo gyvatės. 112.', t: 'Jos negaudyk. Užtenka prisiminti, kaip atrodė.', pies: 'gyvate' },
    { d: 'Sėsk ar gulk. Įkąstos vietos nejudink.', t: 'Kuo mažiau judi, tuo lėčiau plinta nuodai.', pies: 'kojaRamiai' },
    { d: 'Nuimk žiedus, laikrodį, batą.', t: 'Tins.', pies: 'ziedas' },
    { d: 'Tinsta veidas, dūsta? Tai alergija.', t: 'Pasakyk 112 žodį „anafilaksija“. Turi švirkštiklį – durk į šlaunies šoną.', pies: 'bite' },
  ],
  ne: ['Nepjauk, nečiulpk, neveržk.', 'Nedėk nei ledo, nei karščio.', 'Neduok aspirino ar ibuprofeno: gali labiau kraujuoti.'], s: ['RCUK_FA', 'NHS_GYVATE'],
},
{
  id: 'skesta', v: 'Skęsta', sritis: 'pagalba', gr: 'zmogus', skambink: true,
  z: [
    { d: 'Šauk pagalbos ir skambink 112. Nešok.', t: 'Lik ant kranto. Nenuleisk akių nuo žmogaus: 112 klaus, kur tiksliai.', pies: 'rodykVieta' },
    { d: 'Mesk ratą ar virvę. Arti – ištiesk lazdą.', t: 'Tinka viskas, kas plūduriuoja. Šauk, kad įsikibtų.', pies: 'meskRata' },
    { d: 'Ištraukėt, o nekvėpuoja? Pirma 5 įpūtimai.', t: 'Paskui 30 paspaudimų ir 2 įpūtimai. Vandens iš plaučių „pilti“ nereikia.', pies: 'ipusk5', i: ['nekvepuoja.2', 'Kaip spausti'] },
    { d: 'Kvėpuoja? Ant šono ir šiltai.', t: 'Nuvilk šlapią, apklok. Net jei „jau gerai“, medikams parodyti būtina.', pies: 'sonas' },
  ],
  ne: ['Neplauk gelbėti be plūduro: skęstantis skandina ir gelbėtoją.', 'Nevežk namo „pailsėti“: pirma medikai.'], s: ['ERC', 'RCUK_SPEC', 'SJA_SKENDIMAS'],
},
{
  id: 'srove', v: 'Trenkė elektra', sritis: 'pagalba', gr: 'zmogus', skambink: true,
  z: [
    { d: 'Neliesk žmogaus. Pirma – srovė.', t: 'Išjunk pagrindinį jungiklį skydinėje arba ištrauk kištuką. Negali? Nesiartink ir skambink 112.', pies: 'jungiklisP' },
    { d: 'Lauke nukritęs laidas? Nesiartink.', t: 'Bent **8 metrai**, ir sulaikyk kitus. Prie medžio, už kurio laidas užkibo, irgi neik.', pies: 'laidas8' },
    { d: 'Srovės nebėra, o žmogus nekvėpuoja? Gaivink.', t: 'Nereaguoja, bet kvėpuoja – ant šono ir 112.', pies: 'gaivinimas', i: ['nekvepuoja.2', 'Kaip spausti'] },
    { d: 'Atrodo, viskas gerai? Vis tiek pas gydytoją.', t: 'Srovė sužaloja viduje, o širdis gali sutrikti vėliau.', pies: 'pulsas' },
  ],
  ne: ['Neliesk, kol neišjungta srovė.', 'Nepilk vandens.'], s: ['BH_ELEKTRA', 'ALKAS_ESO'],
},
{
  id: 'astma', v: 'Astmos priepuolis', sritis: 'pagalba', gr: 'zmogus', skambink: true, ciklas: 1,
  z: [
    { d: 'Pasodink tiesiai. Neguldyk.', t: 'Kalbėk ramiai: „Lėtai. Aš čia.“', pies: 'sediTiesiai' },
    { d: 'Mėlynas inhaliatorius: po vieną įpurškimą.', t: 'Kas 30–60 sekundžių, kol palengvės, **iki 10**. Kaskart papurtyk. Vienas inhaliatorius viskam? Kas 1–3 minutes, iki 6. Turi gydytojo planą – pagal jį.', pies: 'inhaliatorius' },
    { d: 'Blogėja, nepadėjo ar nėra inhaliatoriaus? 112.', t: 'Nelauk dešimto įpurškimo, jei blogėja.', pies: 'telefonas112' },
    { d: 'Po 10 minučių greitosios nėra? Purkšk vėl.', t: 'Vėl iki 10 įpurškimų. Nustojo kvėpuoti – gaivink.', pies: 'laikrodis', i: ['nekvepuoja.2', 'Kaip spausti'] },
  ],
  ne: ['Prie vairo nesėsk: į ligoninę tegul veža kas nors kitas.', 'Palengvėjo – vizito pas gydytoją neatidėk: per dvi dienas.'], s: ['NHS_ASTMA'],
},
{
  id: 'nuodai', v: 'Prarijo ne tai', sritis: 'pagalba', gr: 'zmogus', skambink: true,
  z: [
    { d: 'Pasiimk pakuotę ir skambink 112.', t: 'Kas, kiek, kada, žmogaus svoris. Pakuotę laikyk rankoje.', pies: 'pakuote' },
    { d: 'Nesukelk vėmimo.', t: 'Ypač po valiklių: degina antrą kartą. Burną tegul praskalauja ir išspjauna. Gerti ir valgyti neduok.', pies: 'stikline' },
    { d: 'Nereaguoja, bet kvėpuoja? Ant šono.', t: 'Nekvėpuoja – gaivink.', pies: 'sonas', i: ['nekvepuoja.2', 'Kaip spausti'] },
    { d: 'Jaučiasi gerai, bet neramu? Paklausk.', t: 'Pasakys, ar tai pavojinga. Blogėja – 112.', pies: 'telefonasV', tel: [NUODAI], nepatikrinta: 'Numeris iš viešo sąrašo.' },
  ],
  ne: ['Jokių „priešnuodžių“: nei pieno, nei druskos.', 'Nelauk, kol pablogės.'], s: ['NHS_NUODAI', 'HUS_NUODAI', 'APSINUODIJIMU_NR'],
},
{
  id: 'sunku', v: 'Nebenori gyventi', sritis: 'mastymas', gr: 'zmogus', skambink: true, rimta: true, ik: 'salia',
  // z – spausdinimui ir „Visi žingsniai“, kol nepasirinkta, apie ką kalbam.
  z: [
    { d: 'Paklausk tiesiai: ar galvoji apie savižudybę?', t: 'Klausimas tokios minties neįkiša. Jis parodo, kad apie tai galima kalbėti.', pies: 'salia' },
    { d: 'Klausyk. Nespręsk ir neginčyk.', t: 'Nepalik žmogaus vieno. Atitrauk tai, kuo galėtų susižaloti.', pies: 'salia' },
    { d: 'Pavojus dabar? 112. Kitaip skambinkit kartu.', t: 'Vilties ir Jaunimo linijos – visą parą, Vaikų – 11–23 val. Visos nemokamos.', pies: 'telefonasV', tel: [VILTIS, JAUNIMO, VAIKU] },
    { d: 'Sunku tau? Paskambink dabar.', t: 'Gali pasakyti tik: „Man labai sunku.“ Jei gali sau pakenkti dabar – 112.', pies: 'telefonasV', tel: [VILTIS] },
  ],
  sakos: { k: 'Apie ką kalbam?', tel: [VILTIS], v: [
    { id: 'apie-kita', v: 'Kalbu apie kitą', t: 'Bijau dėl kito žmogaus', z: [
      { d: 'Paklausk tiesiai: ar galvoji apie savižudybę?', t: 'Klausimas tokios minties neįkiša. Jis parodo, kad apie tai galima kalbėti.', pies: 'salia' },
      { d: 'Klausyk. Nespręsk ir neginčyk.', t: 'Užtenka: „Gerai, kad pasakei. Aš čia, esu su tavim.“ Ne „kiti gyvena blogiau“.', pies: 'salia' },
      { d: 'Nepalik žmogaus vieno.', t: 'Pabūk šalia arba lik telefone. Atitrauk tai, kuo galėtų susižaloti.', pies: 'arbatosPuodelis' },
      { d: 'Pavojus dabar? 112. Kitaip skambinkit kartu.', t: 'Vilties ir Jaunimo (16–35 m.) – visą parą. Vaikų – 11–23 val. Nemokamai.', pies: 'telefonasV', tel: [VILTIS, JAUNIMO, VAIKU] },
    ], ne: ['Nežadėk laikyti paslaptyje.', 'Nesakyk „nekalbėk nesąmonių“.'] },
    { id: 'apie-save', v: 'Kalbu apie save', t: 'Man labai sunku', z: [
      { d: 'Gerai, kad čia atėjai. Paskambink dabar.', t: 'Vilties ir Jaunimo linijos – visą parą, Vaikų – 11–23 val. Nemokamai. Gali pasakyti tik: „Man labai sunku.“', pies: 'telefonasV', tel: [VILTIS, JAUNIMO, VAIKU] },
      { d: 'Jei gali sau pakenkti dabar – 112.', t: 'Tai lygiai tokia pat skubi pagalba kaip dėl širdies.', pies: 'telefonasV' },
      { d: 'Nebūk dabar vienumoje.', t: 'Eik ten, kur yra žmonių. Parašyk vienam žmogui: „Man blogai. Gali paskambinti?“', pies: 'salia', tel: [VILTIS] },
      { d: 'Sprendimus atidėk. Šiandien reikia tik žmogaus šalia.', t: 'Krizių centras: I–V 9–19 val., VI 9–15 val. Vilties linija – visą parą.', pies: 'arbatosPuodelis', tel: [VILTIS, KRIZIU] },
    ], ne: ['Nelik vienumoje.', 'Nelauk, kol praeis savaime.'] },
  ] },
  ne: ['Nežadėk laikyti paslaptyje.', 'Nesakyk „nekalbėk nesąmonių“.'], s: ['LINIJOS', 'VU_LINIJOS', 'SAMARITANS'],
},
{
  id: 'sirena', v: 'Oro pavojus', ik: 'sirena', sritis: 'krize', gr: 'aplink', linija: { nr: '1856', v: 'Kur priedanga? Skambink 1856' },
  // Spausdinimui ir „Visi žingsniai“. Ekrane kelias trumpesnis: spalva → vieta → ką daryti.
  z: [
    { d: 'Raudona – slėpkis dabar. Geltona – ruoškis.', t: 'Geltona po raudonos – dar neišeik. **Balta – viskas.** Sirena be žinutės – eik į vidų ir įsijunk LRT.', pies: 'spalvos' },
    { d: 'Namie: rūsys arba vieta be langų.', t: 'Tarp tavęs ir gatvės – **dvi sienos**. Ne prie lango, ne balkone, ne lifte. Viršutinis aukštas netinka.', pies: 'sienos' },
    { d: 'Lauke: priedanga, perėja, tvirtas pastatas.', t: 'Sprogsta – gulk, denk galvą ir kaklą. Griovys geriau nei lygus laukas. Automobilis neapsaugo: sustok, išjunk variklį, išlipk.', pies: 'griovys' },
    { d: 'Vaikas mokykloje? Nevažiuok.', t: 'Mokykla veda jį į saugią vietą. Pasiimsi po baltos, kai mokykla parašys.', pies: 'mokykla' },
  ],
  sakos: {
    k: 'Kokia spalva?', t: 'Pažiūrėk į perspėjimą telefone.', v: [
      { id: 'geltona', v: 'Geltona', t: 'Ruoškis', z: [
        { d: 'Dar ne bėgam. Išsirink vietą be langų.', t: 'Pavojus tikėtinas, bet virš Lietuvos dar nieko nėra. **Telefoną laikyk po ranka**, su garsu.', pies: 'sienos' },
        { d: 'Pasidėk po ranka, ko reikės.', t: 'Telefonas, baterija, dokumentai, vaistai, vanduo. Taps raudona – eik slėptis iškart.', pies: 'kuprine' },
      ], ne: ['Neik laukan be reikalo.', 'Neskambinėk visiems, parašyk žinutę.'] },
      RAUDONA,
      { id: 'geltona2', v: 'Geltona po raudonos', t: 'Dar neišeik', z: [
        { d: 'Dar neišeik. Lauk baltos.', t: 'Dabar virš galvos nieko nėra, bet gali grįžti. Būk ten, kur esi.', pies: 'spalvos' },
      ], ne: ['Neik prie lango žiūrėti.', 'Neik ieškoti, kur nukrito.'] },
      { id: 'balta', v: 'Balta', t: 'Viskas, baigėsi', z: [
        { d: 'Viskas, gali išeiti. Pažiūrėk, kaip kaimynai.', t: 'Radai nuolaužą ar droną? Pasitrauk ir **iš toli** skambink 112.', pies: 'kaimynai' },
      ], ne: ['Neliesk nukritusių daiktų ir neik artyn.'] },
      // Sirena pati nepasako, kas nutiko: gali būti ir cheminis pavojus, o tada į rūsį negalima (KAM, PAGD).
      { id: 'nera', v: 'Žinutės nėra', nerodyk: true, sakos: {
        k: 'Eik į vidų. Įsijunk LRT radiją ar televiziją.', t: 'Sirena dar nepasako, kas nutiko. Pasakys LRT. Ką girdi?', v: [
          { ...RAUDONA, id: 'oro', v: 'Oro pavojus arba sprogimai', t: undefined, pies: 'dronas' },
          { id: 'chem', v: 'Cheminis pavojus', i: 'chemija', pies: 'aukstyn' },
        ] } },
    ],
    be: { v: 'Kaukia sirena, o žinutės nėra', i: 'nera' },
  },
  ne: ['Neik prie lango žiūrėti.', 'Nefilmuok ir nekelk į internetą.', 'Neik prie nukritusio drono ar nuolaužų.', 'Neskambinėk visiems, parašyk žinutę.', 'Neskambink 112 pasiteirauti: priedangos ir evakuacija – **1856**.'], s: ['LT72_ORO', 'LT72_SIGNALAI', 'KAM_ORO'],
},
{
  id: 'chemija', v: 'Cheminis debesis, aitrus kvapas', sritis: 'krize', gr: 'aplink', skambink: true,
  z: [
    { d: 'Į vidų ir aukštyn. NE į rūsį.', t: 'Daug pavojingų dujų renkasi žemai.', pies: 'aukstyn' },
    { d: 'Uždaryk langus, duris, orlaides.', t: 'Išjunk ventiliaciją. Plyšius užsandarink, kuo turi. Liepė išvykti – išvyk.', pies: 'sienos' },
    { d: 'Lauke? Eik skersai vėjo.', t: 'Venk daubų. Burną ir nosį prisidenk drėgnu audiniu.', pies: 'skersaiVejo' },
    { d: 'Pateko ant odos? Drabužius žemyn, daug vandens.', t: 'Akis plauk 15–20 minučių. Paskui radijas ir nurodymai.', pies: 'nusiplauk' },
  ],
  ne: ['Nevažiuok „pažiūrėti, kas ten“.', 'Ten nevalgyk, negerk ir nerūkyk.'], s: ['PAGD_CHEM'],
},
{
  id: 'evakuacija', v: 'Reikia skubiai išvykti', sritis: 'krize', gr: 'aplink',
  z: [
    { d: 'Žmonės. Vaistai. Dokumentai.', t: 'Tada vanduo, telefonas su krovikliu, grynieji, šilti drabužiai. Viskas kita – daiktai.', pies: 'kuprine' },
    { d: 'Išjunk elektrą. Užsuk dujas ir vandenį.', t: 'Uždaryk langus, užrakink duris.', pies: 'uzsuk' },
    { d: 'Pasiimk gyvūną ir pabelsk kaimynui.', t: 'Ypač tam, kas gyvena vienas ar sunkiai vaikšto. Gyvūno pasiimti negali? Nepalik pririšto, skambink savivaldybei.', pies: 'suo', nepatikrinta: 'Apie paliekamą gyvūną – tik VMVT ištrauka paieškoje.' },
    { d: 'Važiuok tik nurodytu keliu.', t: 'Be automobilio – į surinkimo punktą. Parašyk žinutę: kas, kur, su kuo.', pies: 'evakuacija' },
  ],
  ne: ['Negrįžk ko nors pasiimti.', 'Netikėk maršrutu iš persiųstos žinutės: tik oficialūs kanalai.'], s: ['LT72_ATSAKYMAI', 'KAM_LEIDINYS'],
},
{
  id: 'saudo', v: 'Šaudo ar puola', sritis: 'krize', gr: 'aplink', skambink: true, ik: 'bega',
  z: [
    { d: 'Bėk. Daiktus palik.', t: 'Jei kelias saugus. Nefilmuok. Kviesk kitus kartu, bet jų nelauk.', pies: 'bega', palauk: '112 – kai būsi saugiai' },
    { d: 'Negali bėgti? Slėpkis.', t: 'Kad tavęs nematytų. Už tvirtos sienos: stiklas ir plonos durys kulkos nesulaiko. Užsirakink, užstumk, atsitrauk nuo durų.', pies: 'slepiasi', palauk: '112 – kai būsi saugiai' },
    { d: 'Telefoną nutildyk. Ir vibraciją.', t: 'Neskambink tiems, kurie gali būti viduje: garsas juos išduos.', pies: 'nutildyk', palauk: '112 – kai būsi saugiai' },
    { d: 'Saugu? Skambink 112.', t: 'Kur, kas vyksta, kiek jų, kur matei paskutinį kartą. Kalbėti negali – rašyk SMS į 112.', pies: 'telefonas112' },
  ],
  ne: ['Negrįžk daiktų.', 'Neskelbk internete, kur slepiesi.'], s: ['JK_SAUDO', 'BPC_SMS'],
},
{
  id: 'radinys', v: 'Radau sprogmenį ar droną', sritis: 'krize', gr: 'aplink', skambink: true,
  z: [
    { d: 'Sustok. Neliesk.', t: 'Surūdijęs ar sulūžęs vis tiek gali sprogti.', pies: 'dronas', palauk: '112 – kai atsitrauksi' },
    { d: 'Grįžk tuo pačiu keliu, kuriuo atėjai.', t: 'Sustabdyk kitus, ypač vaikus.', pies: 'pedos', palauk: '112 – kai atsitrauksi' },
    { d: 'Saugiai atsitraukei? Skambink 112.', t: 'Kur, kaip atrodo, kas šalia. Lauk pareigūnų saugiu atstumu.', pies: 'telefonas112' },
  ],
  ne: ['Šalia radinio telefonu neskambink. Pirma atsitrauk.', 'Nejudink, neardyk ir nenešk į policiją.', 'Nuotraukų nekelk į internetą.'], s: ['SPROGMENYS', 'LT72_DRONAI'],
},
{
  id: 'elektra', v: 'Dingo elektra ir ryšys', sritis: 'krize', gr: 'aplink',
  z: [
    { d: 'Pažiūrėk pro langą: tik tu ar visi?', t: 'Tik tu – skydinė. Visi – laukiam ir taupom.', pies: 'tamsu' },
    { d: 'Išjunk viryklę, lygintuvą, šildytuvą.', t: 'Kad nieko neužsidegtų, kai elektra grįš tau miegant.', pies: 'skydine' },
    { d: 'Telefonui – taupymo režimas. Artimiesiems – SMS.', t: 'Tavo tinklo nėra? 112 vis tiek bandyk: telefonas ieško kito operatoriaus. Nėra jokio – eik į aukštesnę, atviresnę vietą.', pies: 'baterija' },
    { d: 'Prisipilk vandens. Šaldytuvo neatidarinėk.', t: 'Uždarytas laiko apie 4 valandas, pilnas šaldiklis – apie dvi paras.', pies: 'vanduo' },
    { d: 'Naujienos – radijas su baterijomis.', t: 'Arba automobilyje, bet lauke: garaže variklio nejunk, net atvirais vartais. Pasibelsk vienišam kaimynui.', pies: 'radijas' },
  ],
  ne: ['**Kepsninės ir generatoriaus viduje nenaudok:** smalkės.', 'Nepalik degančios žvakės. Geriau žibintuvėlis.'], s: ['PAGD_ELEKTRA', 'FDA_ELEKTRA', 'CDC_CO', 'LRT_112'],
},
{
  id: 'gaisras', v: 'Dega', sritis: 'igudziai', gr: 'aplink', skambink: true,
  z: [
    { d: 'Visi laukan. Uždaryk duris paskui save.', t: 'Dūmai? Pažemiui. Laiptais, ne liftu.', pies: 'laukan', palauk: '112 – iš lauko. Negali išeiti? Spausk „Toliau“' },
    { d: 'Rankena karšta? Neatidaryk.', t: 'Užkamšyk plyšį šlapiu rankšluosčiu. Eik prie lango, skambink 112 ir šviesk, kad pamatytų.', pies: 'dumai' },
    { d: 'Aliejus keptuvėje? Išjunk ir uždenk.', t: 'Tik jei liepsna maža, o dangtis po ranka. Pusvalandį nekelk. Abejoji – visi laukan, duris uždaryk, 112.', pies: 'keptuve' },
    { d: 'Dega drabužiai? Sustok, krisk, voliokis.', t: 'Kitam – apmesk stora antklode. Paskui vėsink vandeniu.', pies: 'liepsna' },
    { d: '112 jau iš lauko. Ir negrįžk.', t: 'Pasakyk adresą ir ar viduje kas nors liko.', pies: 'telefonas112' },
  ],
  ne: ['**Degančio aliejaus negesink vandeniu.**', 'Negrįžk dėl telefono, katės ar dokumentų. Pasakyk ugniagesiams.'], s: ['LONDONAS', 'USFA_VIRTUVE', 'READY_GAISRAS', 'CAMBS_ALIEJUS'],
},
{
  id: 'dujos', v: 'Dujų kvapas', sritis: 'igudziai', gr: 'aplink', skambink: true,
  z: [
    { d: 'Jokių jungiklių. Jokios ugnies.', t: 'Nei šviesos, nei skambučio, nei degtuko. **Viduje telefonu neskambink.**', pies: 'jungiklis', palauk: '112 – kai būsi lauke' },
    { d: 'Visi laukan. Laiptais, ne liftu.', t: 'Dujų čiaupas ar langas po ranka? Užsuk, atidaryk. Pakeliui belsk kaimynams, durų skambučio nespausk.', pies: 'isejimas', palauk: '112 – kai būsi lauke' },
    { d: '112 – jau iš lauko.', t: 'Toliau nuo namo. Pasakyk adresą ir kad jaučiamas dujų kvapas.', pies: 'telefonas112' },
    { d: 'Vidun – tik kai leis tarnybos.', t: 'Kvapas dingo? Vis tiek lauk. Čiaupą atgal atsuks dujininkai.', pies: 'isejimas' },
  ],
  ne: ['Neieškok, kur leidžia, su degtuku ar žiebtuvėliu.', 'Negrįžk dėl telefono ar katės. Pasakyk ugniagesiams.'], s: ['READY', 'CADENT'],
},
{
  id: 'smalkes', v: 'Smalkės', sritis: 'igudziai', gr: 'aplink', skambink: true,
  z: [
    { d: 'Visi laukan. Dabar.', t: 'Skauda galvą, pykina, svaigsta keliems iškart? Kvapo smalkės **neturi**, tad nosimi netikrink.', pies: 'smalkes', palauk: '112 – kai būsi lauke' },
    { d: '112 – jau iš lauko.', t: 'Pasakyk, kiek žmonių ir ar kas nors be sąmonės. Kas nors liko viduje? Pasakyk ir tai, bet negrįžk.', pies: 'telefonas112' },
    { d: 'Nekvėpuoja? Gaivink gryname ore.', t: 'Visiems, kas buvo viduje, reikia medikų. Net jei jau geriau.', pies: 'gaivinimas', i: ['nekvepuoja.2', 'Kaip spausti'] },
  ],
  ne: ['Negrįžk, kol neleis ugniagesiai.', 'Neužmik viduje: miegant simptomų nepajusi.'], s: ['CDC_CO', 'NHS_CO'],
},
{
  id: 'vanduo', v: 'Trūko vamzdis', sritis: 'igudziai', gr: 'aplink',
  z: [
    { d: 'Užsuk pagrindinį ventilį.', t: 'Bute dažniausiai – prie skaitiklių. Rankenėlė **skersai** vamzdžio – uždaryta.', pies: 'ventilis' },
    { d: 'Vanduo prie lizdų? Išjunk elektrą.', t: 'Skydinėje. Jei ji pati šlapia ar stovi vandenyje – neliesk.', pies: 'skydine' },
    { d: 'Skambink namo avarinei tarnybai.', t: 'Neužsisuka – jie užsuks visą stovą.', pies: 'telefonas' },
    { d: 'Įspėk kaimynus apačioje. Fotografuok.', t: 'Nuotraukų prireiks draudimui.', pies: 'lasa' },
  ],
  ne: ['Užstrigusio ventilio nelaužk replėmis.'], s: ['READY'],
},
{
  id: 'avarija', v: 'Avarija kelyje', sritis: 'igudziai', gr: 'aplink', skambink: true, ik: 'avarija',
  z: [
    { d: 'Sustok. Avarinės šviesos. Liemenė.', t: 'Išlipk ten, kur nevažiuoja. Tada pastatyk trikampį.', pies: 'avariniai', palauk: '112 – kai stovėsi saugiai nuo eismo' },
    { d: 'Visi už atitvaro. Tada 112.', t: 'Kelias, kryptis, kiek sužeistų, ar kas įstrigęs.', pies: 'uzAtvaro' },
    { d: 'Sužeistas? Be reikalo neištrauk.', t: 'Tegul pats nejudina galvos. Trauk tik jei dega, skęsta ar reikia gaivinti.', pies: 'galvosNejudink' },
    { d: 'Visi sveiki ir sutariat, kas kaltas?', t: 'Nufotografuokit, užpildykit deklaraciją. Nesutariat – policija.', pies: 'dviDeklaracija', nepatikrinta: 'Žiūrėta taisyklių kopijoje, ne oficialiame registre.' },
  ],
  ne: ['Neišvažiuok vien palikus raštelį ant stiklo.', 'Jokio alkoholio „nuo streso“, kol viskas neaišku.'], s: ['RCUK_FA', 'KET_IVYKIS'],
},
{
  id: 'dingo', v: 'Dingo vaikas', sritis: 'krize', gr: 'aplink', skambink: true, ik: 'dingo',
  z: [
    { d: 'Pirma – vanduo ir gatvė.', t: 'Prūdas, baseinas, judrus kelias. Tada spintos, po lova, skalbyklė, bagažinė.', pies: 'pirmaVanduo' },
    { d: 'Šauk vardu ir liepk ieškoti kartu.', t: 'Kiekvienam – po kryptį. Vienas lieka ten, kur vaikas buvo.', pies: 'poKrypti' },
    { d: 'Nerandi? 112 dabar.', t: 'Laukti paros nereikia. Amžius, drabužiai, kur ir kada matytas. Paruošk nuotrauką.', pies: 'telefonas112' },
    { d: '116 000 – dingusių vaikų linija.', t: 'Pirma 112. Čia patars, ką daryti toliau.', pies: 'linija116', tel: [nr('Dingusių vaikų linija', '116 000')] },
  ],
  ne: ['Nelauk, kol „pats grįš“.', 'Nepalik namų tuščių: vaikas gali grįžti.'], s: ['AMBER_LT', 'DINGE_116'],
},
{
  id: 'miskas', v: 'Pasiklydau', sritis: 'igudziai', gr: 'aplink', skambink: true,
  z: [
    { d: 'Sustok. Atsisėsk. Iškvėpk.', t: 'Neik greičiau. Dabar svarbiausia – netolti.', pies: 'miskas' },
    { d: 'Kiek baterijos? Skambink 112.', t: 'Net jei ryšio nerodo. Sakyk, ką matai: kelią, liniją, ežerą, kvartalo stulpelį.', pies: 'telefonas112' },
    { d: 'Lik vietoje ir būk matomas.', t: 'Trys švilptelėjimai, pauzė, vėl trys. Ryškus drabužis ant šakos.', pies: 'svilpk' },
    { d: 'Šlapius drabužius pakeisk sausais. Sėsk ant sausų šakų.', t: 'Nuo žemės atsiskirk: šakos, kuprinė, lapai. Uždenk galvą.', pies: 'saltis' },
  ],
  ne: ['Jokio alkoholio „sušilti“.', 'Tamsoje neik: lik iki ryto.', 'Nešvaistyk baterijos: jos reikės 112.'], s: ['DEC_MISKAS', 'BPC', 'NHS_SALTIS'],
},
{
  // id neutralus: jis matosi adrese. Kortelė nelieka nei naršyklės istorijoje, nei spausdinamame lape.
  id: 'namai', v: 'Bijau namuose', sritis: 'krize', gr: 'spaudzia', skambink: true, rimta: true, slapta: true, ik: 'isejimas',
  z: [
    { d: 'Pavojus dabar? Išeik ir skambink 112.', t: 'Pas kaimyną, į laiptinę, į parduotuvę. Daiktai palauks. Negali kalbėti – rašyk SMS į 112: vardas, adresas, kas vyksta.', pies: 'isejimas' },
    { d: 'Paskui išsikelti turi tas, kuris kelia pavojų.', t: 'Policija gali skirti apsaugos nuo smurto orderį: 15 dienų tas žmogus negali gyventi namuose, artintis prie tavęs ir su tavim bendrauti.', pies: 'orderis' },
    { d: 'Gali su kuo nors pasikalbėti. Dabar.', t: 'Moterims – visą parą, nemokamai, anonimiškai. Vilties linija – suaugusiems, visą parą. Vaikams – 11–23 val.', pies: 'telefonasV', tel: [MOTERIMS, VILTIS, VAIKU] },
    { d: 'Pasidėk krepšį pas žmogų, kuriuo pasitiki.', t: 'Dokumentai, raktai, vaistai, pinigai, įkroviklis. Sutark žodį, kurį išgirdus jis kviečia pagalbą.', pies: 'krepsysP' },
  ],
  ne: ['Nesiginčyk, kas kaltas: dabar svarbu tik saugumas.', 'Nesakyk iš anksto, kad išeini.'], s: ['ORDERIS', 'LINIJOS', 'VU_LINIJOS', 'BPC'],
},
{
  id: 'policija', v: 'Sustabdė policija', sritis: 'teises', gr: 'spaudzia',
  z: [
    { d: 'Ramiai. Rankos matomos.', t: 'Tikslas šiandien – ne laimėti ginčą, o ramiai eiti namo.', pies: 'policija' },
    { d: 'Paklausk trijų dalykų.', skelbk: '„Gal galit prisistatyti? Kodėl mane sustabdėt? Ar mane sulaikot, ar galiu eiti?“', pies: 'policija2' },
    { d: 'Vardą pasakyk. Įtaria tave? Gali tylėti.', t: 'Prieš save, šeimą ir artimus giminaičius liudyti neprivalai. Tik liudiji? Apie kitus papasakoti paprastai reikia. Tik nemeluok.', skelbk: '„Noriu advokato. Iki tol parodymų neduosiu.“', pies: 'tyliu' },
    { d: 'Protokolą pirma perskaityk.', t: 'Nesutinki – įrašyk „nesutinku“ ir kodėl. Paprašyk kopijos.', pies: 'pasirasyk' },
    { d: 'Užsirašyk: laikas, vieta, pavardės.', t: 'Manai, kad elgtasi neteisėtai – skundas raštu, ne gatvėje.', pies: 'skundas' },
  ],
  ne: ['Nesipriešink fiziškai, net jei tiesa tavo pusėje.', 'Nesiūlyk pinigų.'], s: ['KONSTITUCIJA', 'POLICIJOS_IST', 'ANK', 'BPK'],
},
{
  id: 'skambutis', v: 'Skambina „bankas“ ar „policija“', sritis: 'pinigai', gr: 'spaudzia',
  z: [
    { d: 'Padėk ragelį.', t: 'Tikras bankas neįsižeis. Skuba tik sukčius.', pies: 'padek' },
    { d: 'Nespausk nieko telefone.', t: 'Smart-ID ar kodo, kurio neprašei, netvirtink. **PIN2 – tai tavo parašas.**', pies: 'pin' },
    { d: 'Surink banko numerį ranka.', t: 'Iš kortelės kitos pusės arba svetainės, ne iš žinutės.', pies: 'bankoNr' },
    { d: 'Jau suvedei ar pervedei? Skambink bankui dabar.', t: 'Blokuok kortelę ir prieigą, prašyk stabdyti mokėjimą. Paskui pranešk policijai. Kaltinti save bus laiko vėliau.', pies: 'laikrodis' },
  ],
  ne: ['Nediek jokios programėlės „saugumui“.', 'Nevežk grynųjų „tyrėjui“.', 'Nemokėk tam, kas siūlo atgauti pinigus: irgi sukčius.'], s: ['SMARTID', 'EBI', 'FTC'],
},
{
  id: 'panika', v: 'Panikos ataka', sritis: 'kunas', gr: 'spaudzia', skambink: 'Skauda krūtinę? 112',
  z: [
    { d: 'Tu nemiršti. Tai praeis.', t: 'Dažniausiai per 5–20 minučių. Pirmą kartą ar skauda krūtinę – geriau 112.', pies: 'panika' },
    { d: 'Kvėpuok lėtai ir tolygiai.', t: 'Įkvėpk, kol suskaičiuosi iki 5. Iškvėpk, kol suskaičiuosi iki 5. Taip penkias minutes.', pies: 'kvepuoja' },
    { d: 'Įvardyk penkis daiktus, kuriuos matai.', t: 'Garsiai arba mintyse. Atsiremk į sieną, pajusk grindis.', pies: 'penkiDaiktai' },
    { d: 'Būk čia, kol banga nusileis.', t: 'Jei gali, nebėk. Paskui kam nors parašyk.', pies: 'kvepuoja' },
  ],
  ne: ['Nekvėpuok greitai: svaigs labiau.', 'Nenumok ranka, jei kartojasi: pasikalbėk su gydytoju. Tai gydoma.'], s: ['NHS_PANIKA', 'NIMH_PANIKA', 'NHS_KVEPAVIMAS'],
},
];
