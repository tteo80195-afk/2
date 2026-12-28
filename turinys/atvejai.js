// Sudurtiniai atvejai: vienas vakaras, kelios sritys iš karto. Po vieną per savaitę.
// Faktai – tik iš pamokų ir krizių kortelių, išvardytų „is“. Naujų teiginių čia nėra.
export const ATVEJAI = [
{
  id: 'atvejis-1', v: 'Tamsa, kaimynas ir „bankas“', sritis: 'krize', pies: 'tamsu', is: ['pagalba-6', 'pinigai-5', 'krize-5'],
  kabliukas: 'Dingo elektra, kaimynas nebepaeina, skambina „bankas“. Baterijos – 40 %.',
  mazgai: {
    pradzia: { t: '20:15. Tamsus visas kvartalas. Telefone 40 %. Kaimynas Algis stovi tarpduryje, laikosi staktos ir kažką sako, bet žodžiai pinasi. Tuo metu skambina „banko saugumas“.', k: 'Kas pirma?', v: [
      { t: 'Atmetu skambutį ir einu prie Algio', i: 'algis' },
      { t: 'Atsiliepiu, juk pinigai. Algis tegul minutę prisėda', i: 'bankas' },
      { t: 'Einu žiūrėti skydinės, Algis tikriausiai pervargo', i: 'skydine' }] },
    algis: { pies: 'insultas', t: 'Šypsosi viena puse. Dešinė ranka krenta. „Man nieko, tik nutirpo“, – taria lyg pro košę. Baterijos 39 %.', v: [
      { t: '112 iškart. Pasakau, kada prasidėjo', i: 'laukiam' },
      { t: 'Tausoju bateriją: vežu į ligoninę savo mašina', i: 'vezu' },
      { t: 'Gal praeis. Duodu vandens ir palaukiam', i: 'palaukiam' }] },
    laukiam: { pies: 'laikrodis', t: 'Greitoji važiuoja. Algis sėdi, tu šalia. Vėl skambutis: „Iš jūsų sąskaitos dingsta 2 400 €! Patvirtinkit Smart-ID, dabar!“ Dispečerė sakė neužimti linijos.', v: [
      { t: 'Padedu ragelį. Bankui paskambinsiu vėliau', i: 'gera' },
      { t: 'Greitai patvirtinu, kad atstotų, ir grįžtu prie Algio', i: 'pin' }] },
    bankas: { pies: 'skambutis', t: 'Balsas malonus, bet skubina: „Dabar gausit Smart-ID užklausą.“ Už nugaros kažkas dunksteli. Algis nuslydo ant grindų.', v: [
      { t: 'Metu ragelį. Prie Algio', i: 'velai' },
      { t: 'Dar sekundę: patvirtinu ir tada', i: 'viskas' }] },
    skydine: { pies: 'skydine', t: 'Skydinė tvarkinga: šviesos nėra visam kvartale. Penkios minutės. Grįžus Algio kairė ranka laiko dešinę, nes ta pati nebesilaiko.', v: [
      { t: '112. Sakau, kada pamačiau pirmus ženklus', i: 'velai' },
      { t: 'Guldau pamiegoti, ryte bus šviesiau visais atžvilgiais', i: 'bloga' }] },
    vezu: { pies: 'automobilisR', t: 'Garažo vartai elektriniai. Neatsidaro. Algis automobilyje nebekalba.', v: [
      { t: 'Skambinu 112 iš čia', i: 'velai' },
      { t: 'Laužiu vartus, jau tiek mažai liko', i: 'bloga' }] },
    palaukiam: { t: 'Vandens jis nepraryja: kosti, laša per smakrą. Praėjo ketvirtis valandos.', v: [
      { t: 'Gana laukti. 112', i: 'velai' },
      { t: 'Įjungiu radiją, gal pasakys, kada bus šviesa', i: 'bloga' }] },
    gera: { pabaiga: 'gera', t: 'Greitoji spėja. Algis po savaitės skambina iš reabilitacijos ir pirmą kartą per dešimt metų atsiprašo dėl grąžto. Sąskaitoje viskas vietoje. Baterijos – 31 %.', kodel: 'Eilė buvo tokia: žmogus, pinigai, šviesa. Insultas nelaukia nė minutės, o „bankas“ gali palaukti amžinai, nes tai ne bankas.' },
    pin: { pabaiga: 'vidutine', t: 'Algį išveža laiku. O iš sąskaitos dingsta 900 €. Skambini bankui numeriu iš kortelės, prieigą užblokuoja, dalį pavedimų sustabdo.', kodel: 'Žmogų išgelbėjai. Bet Smart-ID patvirtinimas – tavo parašas. Sukčiui tavo skuba – geriausia dovana.' },
    velai: { pabaiga: 'vidutine', t: 'Greitoji atvažiuoja, Algis gyvas. Ranka taisysis ilgai: gydytoja klausia, kada prasidėjo, ir tyliai suskaičiuoja minutes.', kodel: 'Vienas ženklas – kreiva šypsena, silpna ranka ar neaiški kalba – jau 112. Visa kita, ir šviesa, ir bankas, – po to.' },
    viskas: { pabaiga: 'bloga', t: 'Pinigų nebėra. Prie Algio prieini po šešių minučių. Jis gyvas, bet kalbėti mokosi iš naujo.', kodel: 'Du dalykai skubino vienu metu, ir laimėjo garsesnis. Tikra bėda dažniausiai tyli ir laikosi staktos.' },
    bloga: { pabaiga: 'bloga', t: 'Kai pagaliau atvažiuoja medikai, gydymui, kuris veikia tik pirmosiomis valandomis, jau vėlu.', kodel: 'Insultas neskauda, todėl atrodo, kad galima palaukti. Negalima. Net jei po minutės praėjo – vis tiek 112.' },
  },
  s: ['NHS_INSULTAS', 'SMARTID', 'LRT_112'],
},
{
  id: 'atvejis-2', v: 'Rūsys, krūtinė ir „jau viskas“', sritis: 'krize', pies: 'rusyje', is: ['krize-1', 'krize-6', 'kunas-6'],
  kabliukas: 'Raudona žinutė. Rūsyje moteris laikosi už krūtinės, o grupėje rašo, kad viskas melas.',
  mazgai: {
    pradzia: { t: '02:40. Telefone raudona žinutė, lauke sirena. Laiptinės grupėje kažkas rašo: „Čia bandymas, miegokit. Persiųskit visiems.“', v: [
      { t: 'Pirma slėptis, paskui aiškintis', i: 'rusys' },
      { t: 'Persiunčiu mamai, kad be reikalo nesijaudintų', i: 'persiunte' },
      { t: 'Einu į balkoną pažiūrėti, ar tikrai', i: 'balkonas' }] },
    rusys: { pies: 'rusyje', t: 'Rūsyje dvylika žmonių ir vienas papūgų narvas. Ponia Danutė, 63-ejų, išblyškusi, prakaituoja: „Spaudžia čia. Man taip dar nebuvo.“ Kažkas sako: „Nuo streso, tegul pakvėpuoja.“', v: [
      { t: '112, ir sodinu prie sienos', i: 'sodinu' },
      { t: 'Kvėpuojam kartu iki penkių, juk panika', i: 'kvepuojam' },
      { t: 'Vedu laukan į gryną orą', i: 'laukan' }] },
    sodinu: { pies: 'pasodink', t: 'Dispečerė klausinėja, medikai bus, kai galės. Telefonai vieni po kitų pypsi: žinutė pasikeitė į geltoną. Pusė rūsio kyla: „Viskas, namo!“', v: [
      { t: 'Lieku su Danute. Geltona dar ne balta', i: 'gera' },
      { t: 'Kylu su visais, Danutei paliekam papūgą', i: 'pakilo' }] },
    kvepuojam: { pies: 'kvepuoja', t: 'Penkios minutės ramaus kvėpavimo. Nepalengvėjo. Skausmas eina į žandikaulį.', v: [
      { t: '112. Ir nepaleidžiu iš akių', i: 'vidutine' },
      { t: 'Dar kvėpuojam, panika kartais ilga', i: 'bloga' }] },
    persiunte: { pies: 'melagiena', t: 'Mama atrašo: „Ačiū, tada neinu į rūsį.“ Sirena tebekaukia. Raudona vis dar raudona.', v: [
      { t: '„Mama, slėpkis!“ Ir slepiuosi', i: 'vidutine2' },
      { t: 'Na, tiek žmonių grupėje negali klysti. Miegam', i: 'bloga2' }] },
    balkonas: { t: 'Danguje kažkas žiba ir artėja. Stiklas už nugaros – nuo grindų iki lubų.', v: [
      { t: 'Vidun, į koridorių, už dviejų sienų', i: 'vidutine2' },
      { t: 'Filmuoju, toks kadras vieną kartą gyvenime', i: 'bloga2' }] },
    laukan: { t: 'Ant laiptų Danutė sustoja kas antrą pakopą. Lauke – sirena ir nė vienos sienos.', v: [
      { t: 'Sodinu čia pat ir skambinu 112', i: 'vidutine' },
      { t: 'Dar truputį, lauke jai tikrai bus lengviau', i: 'bloga' }] },
    gera: { pabaiga: 'gera', t: 'Po pusvalandžio balta. Medikai Danutę išneša tiesiai į mašiną: infarktas, bet spėta. Papūga nuo tos nakties moka žodį „ramiai“.', kodel: 'Tau pavyko nesupainioti trijų dalykų: gandas – ne žinutė, geltona – ne pabaiga, o pirmą kartą spaudžianti krūtinė – ne „nuo streso“.' },
    pakilo: { pabaiga: 'vidutine', t: 'Danutė lieka viena su papūga. Medikai ją randa sąmoningą, bet penkias minutes ji buvo viena, o tu – laiptinėje, prie langų.', kodel: 'Geltona po raudonos reiškia „dar neišeik“. O spaudžiančios krūtinės niekada nepaliekam be žmogaus šalia.' },
    vidutine: { pabaiga: 'vidutine', t: 'Greitoji spėja, bet širdis nukentėjo labiau, nei galėjo. Danutė gyva ir atsiunčia pyrago.', kodel: 'Skauda krūtinę pirmą kartą – visada pirma 112, paskui kvėpavimas. Iš šalies panikos nuo infarkto neatskirsi.' },
    vidutine2: { pabaiga: 'vidutine', t: 'Šįkart nieko nenutiko. Grupė dar tris dienas ginčijasi, ar čia buvo bandymas.', kodel: 'Persigalvoti laiku – šaunu, ir tai reta. Bet pirma vieta be langų, tada klausimai. „Persiųskit visiems“ – pats geriausias melagienos ženklas.' },
    bloga: { pabaiga: 'bloga', t: 'Danutė sukniumba ir nebekvėpuoja. Reikia spausti krūtinę, o 112 dar neskambinta.', kodel: 'Spaudimas krūtinėje, šaltas prakaitas, skausmas į žandikaulį – tai ne kvėpavimo pratimas. Vaikščioti ir laukti čia pavojingiausia.' },
    bloga2: { pabaiga: 'bloga', t: 'Banga išneša stiklus. Tau pjauna ranką ir veidą, o rūsys buvo už keturiasdešimties laiptelių.', kodel: 'Net jei sprogsta toli, langas lekia į tave. Todėl pirma sienos, paskui smalsumas.' },
  },
  s: ['ERC', 'NHS_SIRDIS', 'NHS_PANIKA', 'LT72_ORO', 'KAM_2024'],
},
{
  id: 'atvejis-3', v: 'Generatorius laiptinėje', sritis: 'igudziai', pies: 'laiptai', is: ['igudziai-4', 'pagalba-7', 'mastymas-8'],
  kabliukas: 'Antra diena be elektros. Visiems šilta, šviesu ir kažkodėl skauda galvą.',
  mazgai: {
    pradzia: { t: 'Antras vakaras be elektros. Pirmo aukšto kaimynas pasistatė generatorių laiptinėje, „kad nepavogtų“, ir visiems nutiesė laidą. Tau skauda galvą. Dukrai irgi. Viršuje gyvena ponas Jonas, 80 metų.', v: [
      { t: 'Žadinu dukrą, einam laukan, skambinu 112', i: 'lauke' },
      { t: 'Praveriu langą ir geriu tabletę nuo galvos', i: 'langas' },
      { t: 'Rašau į grupę: „Gal ir jums skauda galvą?“', i: 'grupe' }] },
    lauke: { pies: 'laukan', t: 'Lauke abiem lengviau. Dispečerė siunčia ugniagesius. Kaimynas pro langą: „Nesąmonė, aš nieko neužuodžiu! Visi džiaugiasi, tik tu čia panikuoji.“ Ponas Jonas durų neatidarė.', v: [
      { t: 'Grupei: „Visi laukan!“ Ugniagesiams – kur Jonas', i: 'gera' },
      { t: 'Bėgu į ketvirtą aukštą: ponas Jonas juk ten vienas', i: 'begu' },
      { t: 'Gal jis teisus. Grįžtam, šalta', i: 'bloga' }] },
    langas: { pies: 'langas', t: 'Po pusvalandžio dukra vangi: „Pykina.“ Tabletė nepadėjo niekam.', v: [
      { t: 'Laukan ir 112', i: 'vidutine' },
      { t: 'Tegul pamiega, rytoj praeis', i: 'bloga2' }] },
    grupe: { pies: 'telefonasG', t: 'Atsako septyni: „Ir man.“ „Ir mums.“ „Oro permainos.“ Ponas Jonas žinutės neperskaitė.', v: [
      { t: 'Rašau: „VISI LAUKAN.“ Ir skambinu 112', i: 'vidutine' },
      { t: 'Oro permainos skamba logiškai, slėgis juk krinta', i: 'bloga2' }] },
    begu: { t: 'Trečiame aukšte kojos lyg vatinės. Belsti nebeturi jėgų.', v: [
      { t: 'Apsisuku. Laukan', i: 'vidutine2' },
      { t: 'Dar vienas aukštas, jau beveik', i: 'bloga' }] },
    gera: { pabaiga: 'gera', t: 'Ugniagesiai su kaukėmis išneša poną Joną. Jis be sąmonės, bet kvėpuoja: lauke jį verti ant šono ir tikrini kvėpavimą, kol perima medikai. Generatorius nuo šiol gyvena lauke, toli nuo langų.', kodel: 'Skauda keliems iškart, o lauke palengvėja – smalkės. Kvapo jos neturi, tad „nieko neužuodžiu“ nieko nereiškia. Net jei taip sako visa laiptinė.' },
    vidutine: { pabaiga: 'vidutine', t: 'Spėjot. Ligoninėje visiems duoda deguonies, dukra po paros jau namie. Ponas Jonas joje užtrunka ilgiau.', kodel: 'Susivokei, tik ne iš karto. Kitą kartą pirmas klausimas: „Ar skauda tik man?“ Jei ne tik – laukan, tabletė palauks.' },
    vidutine2: { pabaiga: 'vidutine', t: 'Išsvirduliuoji. Ugniagesiai po dešimties minučių išneša poną Joną. Vieta greitojoje dabar reikalinga ir tau.', kodel: 'Norėjai gero. Bet į smalkes grįžta tik ugniagesiai. Tau reikėjo pasakyti, kuriame aukšte jis yra.' },
    bloga: { pabaiga: 'bloga', t: 'Ugniagesiai laiptinėje randa ne vieną žmogų be sąmonės, o daugiau.', kodel: 'Smalkės pirmiausia atima jėgas ir nuovoką, tad pajusti „jau gana“ nebespėji. Išėjai – negrįžk.' },
    bloga2: { pabaiga: 'bloga', t: 'Ryte jus prikelia ne žadintuvas, o ugniagesiai, išlaužę duris. Paskutinę akimirką.', kodel: 'Miegant smalkių nepajunti. Tabletė, langas ir oro permainos – trys patogūs paaiškinimai, už kurių slepiasi vienas tikras.' },
  },
  s: ['CDC_CO', 'NHS_CO', 'RCUK_FA'],
},
{
  id: 'atvejis-4', v: 'Penktadienis be algos', sritis: 'pinigai', pies: 'alga', is: ['teises-2', 'pinigai-2', 'kunas-4'],
  kabliukas: 'Alga vėluoja, vadovas kiša popierių, o telefonas siūlo 800 € per tris minutes.',
  mazgai: {
    pradzia: { t: 'Alga vėluoja trečią savaitę, nuoma – poryt. Vadovas: „Pasirašyk, kad išeini savo noru, ir viską sumokėsim gražiai.“ Pernakt miegota tris valandas. Telefone reklama: „800 € per 3 minutes.“', v: [
      { t: '„Atsakysiu raštu.“ Popierių imu namo', i: 'namo' },
      { t: 'Pasirašau, svarbu, kad sumokėtų', i: 'pasirase' },
      { t: 'Imu kreditą, su vadovu aiškinsiuosi vėliau', i: 'kreditas' }] },
    namo: { pies: 'laiskas', t: 'Vakaras. Galva kaip vata, norisi arba parašyti vadovui viską, ką galvoji, arba paspausti „800 €“.', v: [
      { t: 'Trumpas laiškas: suma, data. Ir miegoti', i: 'gera' },
      { t: 'Rašau vadovui viską. VISKĄ. Dabar, 01:40', i: 'pyktis' },
      { t: 'Nuo pirmadienio nebeinu į darbą', i: 'neina' }] },
    pasirase: { pies: 'parasai', t: 'Pirmadienis. Pinigų nėra. „Buhalterė atostogauja.“ Prašymas pasirašytas penktadienį, paskutinė diena – po dviejų savaičių.', v: [
      { t: 'Šiandien raštu atšaukiu', i: 'atsauke' },
      { t: 'Parašas yra parašas, nieko nepadarysi', i: 'bloga' }] },
    kreditas: { pies: 'kreditas', t: 'Pinigai sąskaitoje. Ryte, išsimiegojus, perskaitai: grąžinti teks maždaug trečdaliu daugiau.', v: [
      { t: 'Atsisakau per 14 dienų ir rašau dėl algos', i: 'atsisake' },
      { t: 'Kai ateis alga, uždengsiu. Gal imsiu dar vieną, mažą', i: 'bloga2' }] },
    gera: { pabaiga: 'gera', t: 'Šeimininkas sutinka palaukti savaitę. Po laiško su skaičiais vadovas sumoka pusę, o dėl kitos pusės – Darbo ginčų komisija. Ji nemokama. Ir dar: aštuonios valandos miego.', kodel: 'Raštas, terminas, miegas. Dėl algos į komisiją kreipiesi per tris mėnesius, tad šiąnakt tikrai niekas nedega. Neišsimiegojus visi mygtukai atrodo geri.' },
    pyktis: { pabaiga: 'vidutine', t: 'Laiškas teisingas, tik ilgas ir su trimis žodžiais, kurių dabar gaila. Vadovas atsako į tuos tris žodžius, o ne į sumą.', kodel: 'Raštu – gerai. Tik antrą nakties rašo ne tu, o tavo nuovargis. Suma, data, taškas. Siųsk ryte.' },
    neina: { pabaiga: 'vidutine', t: 'Trečiadienį gauni raštą dėl pravaikštos. Dabar ginčijatės jau dėl dviejų dalykų.', kodel: 'Teisybė buvo tavo pusėje, o neatėjimas padovanojo ją kitam. Pirma raštas ir komisija.' },
    atsauke: { pabaiga: 'vidutine', t: 'Spėjai: prašymą savo noru dar galima atšaukti per tris darbo dienas. Darbas liko, alga vis dar vėluoja, bet kortos vėl tavo rankose.', kodel: 'Popierius „savo noru“ skaitomas namie. O pažadas sumokėti, jei pasirašysi, – ne pažadas, o kabliukas: algą ir taip privalo sumokėti.' },
    atsisake: { pabaiga: 'vidutine', t: 'Kreditorius gauna atsisakymą, tu grąžini 800 € ir kelių dienų palūkanas. Nuoma vis dar neapmokėta, bet duobė negilėja.', kodel: 'Keturiolika dienų persigalvoti – tavo teisė. Tik pinigus grąžinti reikia, tad jų neišleisk.' },
    bloga: { pabaiga: 'bloga', t: 'Po mėnesio nėra nei darbo, nei išeitinės, o algos tebelauki.', kodel: 'Algą privalo sumokėti ir be tavo parašo. Vadovas pardavė tau tai, kas ir taip tavo.' },
    bloga2: { pabaiga: 'bloga', t: 'Po pusmečio mokėjimų trys, alga viena. Miego – vis dar trys valandos.', kodel: 'Kreditas uždengė ne skylę, o vaizdą į ją. Skylė buvo nesumokėta alga, o dėl jos niekas taip ir neparašė.' },
  },
  s: ['DK', 'DK_228', 'VDI_DGK', 'VKI_IST', 'LB_KREDITAS'],
},
{
  id: 'atvejis-5', v: 'Vanduo, rozetė ir šeimininkas', sritis: 'teises', pies: 'ventilis', is: ['igudziai-2', 'teises-3', 'mastymas-6'],
  kabliukas: 'Nuomojamas butas, vanduo ant grindų ir žinutė: „Iki rytojaus išsikraustai.“',
  mazgai: {
    pradzia: { t: 'Grįžti į nuomojamą butą. Iš po kriauklės trykšta, vanduo jau prie prailgintuvo ant grindų. Skydinė sausa, koridoriuje.', v: [
      { t: 'Išjungiu elektrą, tada – ventilis', i: 'isjungta' },
      { t: 'Bėgu greitai ištraukti prailgintuvo iš balos', i: 'bala' },
      { t: 'Filmuoju ir skambinu šeimininkui', i: 'filmuoja' }] },
    isjungta: { pies: 'telefonasS', t: 'Vanduo sustojo. Tamsu. Šeimininkas rašo: „Čia tu sugadinai. Po visko, ką dėl tavęs padariau! Iki rytojaus išsikraustai, spyną keičiu.“', v: [
      { t: 'Atrašau: „Iškeldinti gali tik teismas“', i: 'gera' },
      { t: 'Man taip gėda… Pakuojuosi, kol dar nepyksta labiau', i: 'pakuoja' },
      { t: 'Gerai, tada nuomos nebemoku', i: 'nemoka' }] },
    filmuoja: { pies: 'lasa', t: 'Šeimininkas neatsiliepia. Filmukas puikus. Pro lubas apačioje jau laša pas ponią su nauju remontu.', v: [
      { t: 'Elektra, ventilis, ponia', i: 'vidutine' },
      { t: 'Skambinu jam dar kartą, butas gi jo', i: 'bloga2' }] },
    bala: { t: 'Jau tiesi ranką. Ausyse – tylus zyzimas.', v: [
      { t: 'Stop. Prie skydinės', i: 'vidutine' },
      { t: 'Greitai ištraukiu, ir viskas, viena sekundė', i: 'bloga' }] },
    gera: { pabaiga: 'gera', t: 'Santechnikas parašo: žarna sena, nutrūko pati. Nuotraukos, raštas, tyla. Po savaitės šeimininkas siunčia naują žarną ir katinuką šypsenėlę.', kodel: 'Pirma elektra ir vanduo, tada kaltės jausmas. „Po visko, ką padariau“ – spaudimas, o ne argumentas. O iškelia tik teismas ir antstolis.' },
    pakuoja: { pabaiga: 'vidutine', t: 'Naktį praleidi pas draugą. Ryte draugas klausia: „O sutartį turi?“ Turi. Grįžti ir rašai laišką, kurį galima buvo parašyti vakar.', kodel: 'Butas jo, bet sutartis – abiejų. Kol teismas nenusprendė kitaip, čia tavo namai.' },
    nemoka: { pabaiga: 'vidutine', t: 'Po kelių mėnesių teisme kalba nebe apie žarną, o apie tavo skolą.', kodel: 'Nemokėti atrodo teisinga, bet būtent tai ir duoda pagrindą nutraukti sutartį. Mokėk pavedimu, o ginčykis raštu.' },
    vidutine: { pabaiga: 'vidutine', t: 'Vanduo sustabdytas, visi gyvi. Ponia apačioje gauna didelę dėmę, o tu – jos numerį draudimui.', kodel: 'Vanduo prie lizdo – pirma elektra, jei iki skydinės eini sausomis kojomis. Tada ventilis. Kamera gali luktelėti.' },
    bloga: { pabaiga: 'bloga', t: 'Trenkia. Ranka nebeatsileidžia, kol kaimynas neišjungia skydinės. Ligoninė, širdies stebėjimas, nudegę pirštai.', kodel: 'Į balą su laidu nelipam ir rankos nekišam. Srovė neklausia, ar spėsi.' },
    bloga2: { pabaiga: 'bloga', t: 'Šeimininkas atsiliepia po keturiasdešimties minučių. Tada jau dvi šlapios lubos ir vienas labai ilgas ginčas, kas kaltas.', kodel: 'Vandeniui nerūpi, kieno butas. Elektrą ir ventilį išjungia tas, kas arčiausiai.' },
  },
  s: ['READY', 'CK_NUOMA'],
},
{
  id: 'atvejis-6', v: 'Grybai, cukrus ir 18 %', sritis: 'pagalba', pies: 'miskas', is: ['igudziai-8', 'pagalba-8', 'krize-5'],
  kabliukas: 'Miškas, temsta, dėdė serga diabetu ir staiga pyksta ant beržo.',
  mazgai: {
    pradzia: { t: 'Spalis, 17:30. Tako nebėra. Telefone 18 % ir jokio ryšio. Dėdė Rimas serga diabetu, nuo ryto nevalgė. Dabar jis prakaituoja, dreba ir barasi su beržu.', v: [
      { t: 'Sodinu, duodu saldžių sulčių: budrus, ryja', i: 'sultys' },
      { t: 'Greičiau einam, kol šviesu, pavalgys namie', i: 'einam' },
      { t: 'Ieškau vietos, kur pagautų internetą', i: 'ieskau' }] },
    sultys: { pies: 'cukrus', t: 'Po ketvirčio valandos beržas atleistas. Dėdė: „Kelias tikrai ten!“ Rodo į ten, iš kur atėjot. Šalta, megztinis šlapias, 16 %.', v: [
      { t: 'Liekam čia. Renku 112', i: 'skambina' },
      { t: 'Dėdė grybauja 40 metų, einam paskui jį', i: 'einam' }] },
    skambina: { pies: 'telefonas112', t: 'Telefonas ryšio nerodo, o vis tiek sujungia: per kito operatoriaus tinklą. Papasakoji apie elektros liniją ir kvartalo stulpelį. „Likit vietoje.“ 14 %. Dėdė ištraukia gertuvę: „Sušilsim.“', v: [
      { t: 'Ne. Sausas megztinis, šakos po savim', i: 'gera' },
      { t: 'Po gurkšnelį, juk šalta ir niekas nemato', i: 'gurksnis' },
      { t: 'Įsijungiu žibintuvėlį ir vaizdo įrašą šeimai', i: 'baterija' }] },
    einam: { pies: 'tamsu', t: 'Po dvidešimties minučių dėdė atsisėda ir nebeatsako į klausimus. Purtai – tik suurzgia. Ryti nebegali.', v: [
      { t: 'Verčiu ant šono ir skambinu 112', i: 'vidutine' },
      { t: 'Pilu sultis į burną, juk cukrus padeda', i: 'bloga' }] },
    ieskau: { t: 'Atsitolinai per šimtą metrų. Interneto nėra. Kai grįžti, dėdės prie beržo nebėra, girdi tik šlamesį.', v: [
      { t: 'Šaukiu, randu, sodinu, duodu sulčių. Tada 112', i: 'vidutine2' },
      { t: 'Einu dar toliau: kai bus ryšys, bus ir pagalba', i: 'bloga2' }] },
    gera: { pabaiga: 'gera', t: 'Po dviejų valandų – žiburiai ir šuo. Dėdė žvalus, 9 % baterijos dar likę. Grybai, deja, liko pas beržą.', kodel: 'Keistas elgesys sergant diabetu – pirmiausia cukrus, kol žmogus ryja. Tada vietoje, 112 be padalų ir šilta sėdynė. Alkoholis šilumą tik išleidžia.' },
    gurksnis: { pabaiga: 'vidutine', t: 'Randa jus sušalusius labiau, nei turėtų. Dėdė juokiasi, medikė – ne.', kodel: 'Nuo gurkšnio oda kaista, o vidus šąla. Šildo sausas megztinis ir šakos po savim.' },
    baterija: { pabaiga: 'vidutine', t: 'Telefonas užgęsta po dvidešimties minučių. Patikslinti, kur esat, nebėra kuo. Randa, bet tik po vidurnakčio.', kodel: 'Baterija dabar priklauso 112. Švilpukui baterijos nereikia.' },
    vidutine: { pabaiga: 'vidutine', t: 'Dispečerė lieka ant laido, kol dėdę randa. Ligoninėje jis pirmiausia klausia apie grybus.', kodel: 'Be sąmonės – nieko į burną, ant šono ir 112. Po mažo cukraus žygių nebūna: sėdim ir laukiam.' },
    vidutine2: { pabaiga: 'vidutine', t: 'Viskas gerai, tik labai nedaug trūko. Dėdė buvo per tris metrus nuo pelkės.', kodel: 'Sutrikusio žmogaus vieno nepaliekam. O 112 nereikia nei interneto, nei tavo operatoriaus.' },
    bloga: { pabaiga: 'bloga', t: 'Dėdė užspringsta sultimis. Dabar tamsu, 11 % ir dvi bėdos vietoj vienos.', kodel: 'Cukrus padeda tik tam, kas pats ryja. Be sąmonės sultys teka ne į skrandį, o į plaučius.' },
    bloga2: { pabaiga: 'bloga', t: 'Dabar miške pasiklydę du žmonės atskirai. Dėdę randa tik ryte.', kodel: 'Dvi klaidos iš karto: palikti sutrikusį žmogų ir ieškoti interneto, kai reikėjo tiesiog surinkti 112.' },
  },
  s: ['RCUK_FA', 'DEC_MISKAS', 'NHS_SALTIS', 'LRT_112'],
},
];
