export const pamokos = [
{
  id: 'pinigai-1', v: 'Pagalvė, ant kurios miegama ramiai', min: 5, pies: 'pagalve',
  kabliukas: 'Kas nors visada sugenda tada, kai sąskaitoje 60 eurų.',
  zingsniai: [
    { tipas: 'scena', t: 'Sudužo telefonas. Taisyti – 180 eurų. Kortelėje 60, kiti pinigai tik po dviejų savaičių. Dar 200 atidėta juodai dienai.', v: [
      { t: 'Imu iš atidėtų juodai dienai', g: 2, p: 'Taip. Su atsargomis tai tik nemalonus antradienis. Be atsargų – finansinė krizė.' },
      { t: 'Greitasis kreditas, juk tik trys mygtukai', g: 0, p: 'Trys mygtukai šiandien, vienuolika įmokų paskui. Telefonas kainuos gerokai brangiau.' },
      { t: 'Skolinuosi iš draugo ir sutariam datą', g: 1, p: 'Geriau nei kreditas, jei data tikra. Bet draugystė irgi turi limitą.' }] },
    { tipas: 'aiskink', a: 'Pirmas tikslas: 500 eurų', t: 'Ne „pusės metų išlaidos“ – nuo tokio skaičiaus visi iškart pasiduoda.\n**500 eurų** uždengia dantį, padangą arba skalbyklę. Pinigų mažai? Pradėk nuo 100. Paskui – vieno mėnesio išlaidos. Paskui – trijų. Po truputį.' },
    { tipas: 'mitas', t: 'Atidėti reikia tai, kas lieka mėnesio gale', tiesa: false, p: 'Mėnesio gale nelieka niekada, niekam. Atidėk **iškart, kai gauni**: algą, stipendiją ar kišenpinigius. Kad ir 5 eurus.' },
    { tipas: 'scena', pies: 'stalcius', t: 'Pagalvę jau turi.', k: 'Kur ją laikai?', v: [
      { t: 'Atskiroje taupomojoje sąskaitoje', g: 2, p: 'Pasiekiama per dieną, bet ne kiekvieną kartą, kai atsidarai banko programėlę. Viename banke apdrausta iki 100 000 eurų vienam žmogui.' },
      { t: 'Akcijose, tegul auga, kol bėdos nėra', g: 0, p: 'Akcijos mėgsta kristi tą pačią savaitę, kai kas nors sugenda. Pagalvė turi būti nuobodi.' },
      { t: 'Kojinėje', g: 1, p: 'Šiek tiek grynųjų namie – gerai. Visus – ne: vagis, gaisras ir infliacija jos adresą žino.' }] },
    { tipas: 'daryk', pies: 'pagalve', a: 'Padaryk dabar, trys minutės', t: 'Jei dabar patogu, atsidaryk banką. Jei ne – „Toliau“, pagalvė palauks.', kas: 'sarasas', v: ['Atidariau atskirą taupomąją sąskaitą', 'Pavadinau ją „Neliesk“', 'Įjungiau automatinį pavedimą arba atidėjau ranka', 'Suma tokia maža, kad net juokinga'] },
  ],
  siandien: 'Pervesk į atskirą sąskaitą bent 5 eurus. Pinigų dabar nėra? Tada iškart, kai ateis.',
  issinesk: ['**Pirma 500 eurų**, tik tada visa kita.', '**Iškart, kai gauni.** Ne „kas liks“.', '**Atskira taupomoji sąskaita**, ne akcijos. Banke apdrausta iki 100 000 eurų.'],
  klausimai: [
    { k: 'Kada geriausia atidėti pinigus?', v: ['Iškart, kai tik gauni', 'Mėnesio gale, kas liks nuo išlaidų', 'Kai pajamos bus didesnės', 'Prieš atostogas'], kodel: 'Ko nematai sąskaitoje, to neišleidi.' },
    { k: 'Kur laikyti pinigus juodai dienai?', v: ['Atskiroje taupomojoje sąskaitoje', 'Kortelėje, kartu su kasdieniais pinigais', 'Akcijose, kad bent augtų', 'Namuose, tarp patalynės'], kodel: 'Jų vertė neturi svyruoti tą dieną, kai prireikia.' },
    { k: 'Iki kokios sumos apdrausti indėliai vienam žmogui viename banke?', v: ['100 000 eurų', '10 000 eurų', '1 000 000 eurų', 'Neapdrausti'], kodel: 'Tokia riba galioja vienam žmogui vienoje įstaigoje.' }],
  s: ['INDELIAI'],
},
{
  id: 'pinigai-2', v: 'Kiek kainuoja „tik trys mygtukai“', min: 6, pies: 'kreditas',
  kabliukas: 'Greitasis kreditas greitas tik į vieną pusę.',
  zingsniai: [
    { tipas: 'spek', k: 'Pasiskolini 1000 € metams su 40 % palūkanų. Kiek palūkanų sumokėsi, jei grąžini lygiomis dalimis?', min: 0, max: 800, zing: 10, ats: 230, vnt: '€', paklaida: 60, p: 'Ne 400, nes skola kas mėnesį mažėja. Bet prie palūkanų dar gali prisidėti mokesčiai, ir bendra kaina paauga iki maždaug 370 €.' },
    { tipas: 'aiskink', pies: 'lupa', a: 'Žiūrėk į vieną skaičių', t: 'Reklama rašo „tik 29 € per mėnesį“. Ieškok **bendros grąžinamos sumos**: kiek eurų atiduosi iš viso.\nPalūkanos virš **40 %**, o dar ir mokesčiai? Nuo 2026 m. lapkričio įstatymas tokią kainą laiko neprotinga. Tai lubos, o ne gera kaina.' },
    { tipas: 'scena', t: 'Pasirašei kreditą vakar vakare. Šiandien ryte supranti: nesąmonė.', v: [
      { t: 'Rašau atsisakymą: turiu 14 dienų', g: 2, p: 'Vartojimo kredito gali atsisakyti per 14 dienų be jokios priežasties. Per mėnesį grąžini pinigus ir palūkanas už tas dienas, kai jie buvo pas tave. Ir viskas.' },
      { t: 'Per vėlu: parašas yra parašas, moku metus', g: 0, p: 'Dauguma taip ir galvoja. O durys dar dvi savaites atviros.' },
      { t: 'Imu kitą kreditą šitam padengti', g: 0, p: 'Taip gimsta skolų karuselė. Įlipti lengva, muzika niekada nesustoja.' }] },
    { tipas: 'mitas', t: 'Jei pavėluosi sumokėti įmoką, delspinigiai gali augti be galo', tiesa: false, p: 'Yra riba: ne daugiau kaip 0,05 % pavėluotos sumos per dieną ir ne ilgiau kaip 180 dienų. Bet pavėlavimas gadina kredito istoriją, o ją matys bankas, kai norėsi būsto.' },
    { tipas: 'aiskink', pies: 'kalnas', a: 'Jau turi kelias skolas?', t: 'Surašyk visas: suma, palūkanos, įmoka. Pirma mušk tą, kurios **palūkanos didžiausios**. Kitoms mokėk minimumą.\nIr paskambink kreditoriui **prieš** pavėluojant: atidėti ar perskaičiuoti sutinka dažniau, nei atrodo.' },
  ],
  siandien: 'Rask vieną savo įmoką ir paskaičiuok: mėnesio suma kart likę mėnesiai. Užsirašyk skaičių.',
  issinesk: ['**Klausk „kiek iš viso grąžinsiu?“**, ne „kiek per mėnesį?“.', '**14 dienų gali persigalvoti** be paaiškinimų.', '**Kredito kreditui neimk.** Skambink prieš pavėluojant.'],
  klausimai: [
    { k: 'Į kurį skaičių žiūrėti imant kreditą?', v: ['Į visą sumą, kurią grąžinsi', 'Į mėnesio įmoką', 'Į reklamos nuolaidą', 'Į sutarties puslapių skaičių'], kodel: 'Maža įmoka dažnai reiškia tik ilgesnį mokėjimą.' },
    { k: 'Per kiek dienų gali atsisakyti vartojimo kredito be priežasties?', v: ['Per 14', 'Per 1', 'Per 90', 'Negali'], kodel: 'Grąžini sumą ir palūkanas už tas dienas, kai pinigai buvo pas tave.' },
    { k: 'Turi tris skolas. Kurią gesinti pirma, kad iš viso sumokėtum mažiausiai?', v: ['Tą, kurios palūkanos didžiausios', 'Tą, kuri seniausia ir labiausiai įkyrėjo', 'Tą, kurios likutis didžiausias', 'Visas po lygiai'], kodel: 'Brangiausia skola kasdien suvalgo daugiausia.' }],
  s: ['LB_KREDITAS', 'VKI_IST'],
},
{
  id: 'pinigai-3', v: 'Pinigai, kurie dirba naktimis', min: 5, pies: 'sniegas',
  kabliukas: 'Laikas čia svarbesnis už sumą. Deja, jis baigiasi.',
  zingsniai: [
    { tipas: 'spek', k: 'Kas mėnesį atidedi 50 € ir gauni 5 % per metus. Kiek turėsi po 30 metų? Iš savo kišenės įdėjai 18 000 €.', min: 18000, max: 80000, zing: 1000, ats: 42000, vnt: '€', paklaida: 6000, atsT: 'apie 41 600 €', p: 'Daugiau nei pusė – ne tavo įnašai, o palūkanos nuo palūkanų. 5 % čia pavyzdys, o ne pažadas.' },
    { tipas: 'aiskink', a: 'Sniego gniūžtė', t: 'Pirmais metais uždirba tavo pinigai. Vėliau uždirba ir tai, ką jie uždirbo.\nPradžioje atrodo, kad nevyksta **nieko**. Čia dauguma ir meta. O įdomiausia dalis – pabaigoje.' },
    { tipas: 'scena', pies: 'du', t: 'Rūta taupo nuo 20 iki 30 metų ir sustoja. Tomas pradeda 30-ies ir taupo iki 60-ies. Suma ta pati, grąža ta pati. Kas 60-ies turės daugiau?', k: 'Kaip manai?', v: [
      { t: 'Gali būti, kad Rūta, nors įdėjo tris kartus mažiau', g: 2, p: 'Taip. Jei grąža apie 7–8 %, Rūta aplenkia. Jei apie 5 % – laimi Tomas, bet tik truputį. Dešimt ankstyvų metų sveria kaip trisdešimt vėlyvų.' },
      { t: 'Tomas, ir labai daug', g: 1, p: 'Logiška: jis įdėjo tris kartus daugiau. Bet Rūtos pinigai pradėjo dirbti dešimčia metų anksčiau.' },
      { t: 'Abu po lygiai, juk grąža ta pati', g: 1, p: 'Grąža ta pati, bet laikas ne. Rūtos pinigai pradėjo dirbti dešimčia metų anksčiau, o Tomas įdėjo daugiau. Lygiai išeitų tik atsitiktinai.' }] },
    { tipas: 'aiskink', pies: 'tavi72', a: 'Triukas: 72', t: 'Padalyk **72 iš palūkanų** – gausi, per kiek metų suma padvigubės.\n6 % → 12 metų. 9 % → 8 metai.\nTas pats veikia ir prieš tave: skola su 40 %, jei nieko nemoki, o palūkanos dedasi prie skolos, padvigubėja maždaug per dvejus metus.' },
    { tipas: 'mitas', pies: 'sniegas', t: 'Pradėti investuoti verta ir nuo 20 eurų', tiesa: true, p: 'Verta dėl dviejų dalykų: laikas pradeda skaičiuotis ir atsiranda įprotis. Padidinti nuo 20 iki 200 lengviau nei nuo nulio iki 20.' },
  ],
  siandien: 'Paimk savo metines palūkanas ir padalyk 72 iš jų. Tiek metų reikia, kad suma padvigubėtų.',
  issinesk: ['**Anksčiau svarbiau nei daugiau.**', '**72 ÷ palūkanos** = metai iki padvigubėjimo.', '**Skoloms galioja tas pats dėsnis**, tik prieš tave.'],
  klausimai: [
    { k: 'Per kiek metų padvigubėja suma su 6 % per metus?', v: ['Per 12', 'Per 6', 'Per 20', 'Per 72'], kodel: '72 ÷ 6 = 12.' },
    { k: 'Kas svarbiausia sudėtinėms palūkanoms?', v: ['Laikas', 'Banko pavadinimas', 'Didelė pirma suma', 'Savaitės diena'], kodel: 'Įdomiausia dalis visada pabaigoje, tad reikia ilgos pradžios.' },
    { k: 'Kodėl sudėtinės palūkanos pavojingos skolininkui?', v: ['Nemokant skola auga pati nuo savęs', 'Bankas neprivalo jų parodyti sutartyje', 'Jas skaičiuoja tik už dideles skolas', 'Nepavojingos, jos tik taupantiems'], kodel: 'Tas pats sniego gniūžtės efektas, tik rieda į tave.' }],
  s: ['TAISYKLE72'],
},
{
  id: 'pinigai-4', v: 'Kodėl ta pati alga tampa mažesnė', min: 5, pies: 'infliacija',
  kabliukas: 'Pinigų tiek pat, o krepšelis lengvesnis.',
  zingsniai: [
    { tipas: 'scena', t: 'Sausį gavai 5 % didesnę algą. Kainos per metus pakilo 6,6 %. Kaip tau sekasi?', k: 'Kaip?', v: [
      { t: 'Truputį blogiau nei pernai', g: 2, p: 'Skaičius didesnis, bet perka mažiau. Tai ir yra tylus algos sumažinimas be jokio pokalbio su vadovu.' },
      { t: 'Geriau: 5 % juk daugiau nei nulis', g: 0, p: 'Eurų daugiau, pieno – mažiau. Skaičiuoti reikia pienu.' },
      { t: 'Lygiai taip pat', g: 1, p: 'Beveik. Trūksta pusantro procento, o per kelerius metus jie susideda.' }] },
    { tipas: 'spek', k: 'Kojinėje guli 1000 €. Po metų su 6,6 % infliacija jie pirks tiek, kiek šiandien…', min: 700, max: 1100, zing: 5, ats: 940, vnt: '€', paklaida: 25, atsT: 'apie 938 €', p: 'Niekas nepavogė, o šešiasdešimties eurų nebėra. 6,6 % – Lietuvos metinė infliacija 2026 m. lapkritį.' },
    { tipas: 'aiskink', pies: 'derybos', a: 'Pokalbis dėl algos', t: 'Neik su „man brangu gyventi“. Eik su trim dalykais:\n**Ką padariau** – du konkretūs darbai.\n**Kiek pakilo kainos** – vienas skaičius.\n**Kiek noriu** – konkreti suma. Ir tada tylėk. Kas pirmas prabyla po sumos, tas nusileidžia.' },
    { tipas: 'mitas', pies: 'infliacija', t: 'Tavo infliacija gali būti visai kitokia nei oficiali', tiesa: true, p: 'Vidurkis – kaip vidutinė ligonių temperatūra ligoninėje. Jei pusė tavo išlaidų yra nuoma ir maistas, tavo infliacija kitokia nei to, kuris kasmet keičia automobilį.' },
  ],
  siandien: 'Rask vieną pernykštį čekį ar užsakymą ir palygink kainą su šiandienine.',
  issinesk: ['**Skaičiuok ne eurais, o krepšeliu.**', '**Alga kilo mažiau nei kainos?** Tau ją sumažino.', '**Derybos:** darbai, skaičius, suma. Ir tyla.'],
  klausimai: [
    { k: 'Alga pakilo 3 %, kainos 6 %. Kas nutiko?', v: ['Gali nusipirkti mažiau nei pernai', 'Gali nusipirkti tiek pat, kiek pernai', 'Gali nusipirkti 3 % daugiau', 'Reikia mokėti daugiau mokesčių'], kodel: 'Svarbu ne skaičius, o kiek jis perka.' },
    { k: 'Kas nutinka pinigams kojinėje, kai yra infliacija?', v: ['Kasmet perka vis mažiau', 'Nieko, suma ta pati', 'Juos nurašo bankas', 'Perka vis daugiau'], kodel: 'Todėl kojinėje laikyk truputį grynųjų, o ne santaupas.' },
    { k: 'Su kuo eiti prašyti didesnės algos?', v: ['Su konkrečiais darbais ir konkrečia suma', 'Su sąskaitomis, kad brangu gyventi', 'Su grasinimu išeiti kitą dieną', 'Su kolegos algalapiu'], kodel: 'Vadovui reikia argumento, kurį jis galėtų perpasakoti savo vadovui.' }],
  s: ['INFLIACIJA'],
},
{
  id: 'pinigai-5', v: '„Skambinu iš banko saugumo“', min: 6, pies: 'skambutis',
  kabliukas: 'Mandagus balsas, kuris labai skuba tave gelbėti.',
  zingsniai: [
    { tipas: 'scena', t: 'Skambutis: „Jūsų sąskaita atakuojama! Tuoj iššoks „Smart-ID“ langas, patvirtinkit, kad sustabdytume.“', v: [
      { t: 'Padedu ragelį ir skambinu bankui numeriu iš kortelės', g: 2, p: 'Taip. Ragelio padėjimas – ne nemandagumas, o apsauga. Tikras bankas nesupyks.' },
      { t: 'Suvedu PIN2, kad sustabdytų', g: 0, p: 'PIN2 – tai parašas ant pavedimo. Nieko nesustabdei – ką tik sumokėjai.' },
      { t: 'Klausinėju, kad įsitikinčiau, jog tikri', g: 1, p: 'Jie pasiruošę: žino vardą, banką, adresą. Kuo ilgiau kalbi, tuo labiau tiki.' }] },
    { tipas: 'aiskink', pies: 'pin', a: 'PIN1 – durys, PIN2 – parašas', t: '**PIN1**: įleidžia į banką.\n**PIN2**: patvirtina pavedimą ar sutartį.\nNeprašei? **Nevesk ir spausk „Atšaukti“.** Bankas PIN kodo neklausia niekada, kad ir kaip gražiai kas nors prašytų.' },
    { tipas: 'mitas', pies: 'skambutis', t: 'Ekrane gali šviesti tikras banko numeris, nors skambina sukčius', tiesa: true, p: 'Numerį galima suklastoti. Todėl taisyklė viena: padedi ir **perskambini**.' },
    { tipas: 'eile', k: 'Suvedei. Supratai po minutės. Ką darai?', v: ['Nutrauki pokalbį', 'Skambini savo bankui oficialiu numeriu', 'Prašai sustabdyti pavedimus ir kortelę', 'Praneši policijai'], p: 'Greitis čia viskas: pirmomis minutėmis pavedimą kartais dar galima sustabdyti. Gėda palauks, taip pakliūva ir labai protingi žmonės.' },
    { tipas: 'scena', pies: 'antra', t: 'Po savaitės skambina „teisininkas“: „Atgausim jūsų pinigus. Reikia tik 200 € mokesčio.“', v: [
      { t: 'Padedu ragelį', g: 2, p: 'Tai antra banga: tie patys žmonės arba tie, kuriems jie pardavė tavo numerį.' },
      { t: 'Moku, gal pavyks', g: 0, p: 'Tikri tyrėjai pinigų telefonu neprašo. Dabar pralošei du kartus.' },
      { t: 'Prašau atsiųsti dokumentus ir tada spręsiu', g: 1, p: 'Atsiųs. Gražius, su antspaudu ir adresu Vilniuje. Kas prašo pinigų už pavogtus pinigus, tas ir yra kitas vagis.' }] },
    { tipas: 'daryk', pies: 'pin', a: 'Dvi minutės apsaugos', t: 'Kol ramu.', kas: 'sarasas', v: ['Banko numeris iš kortelės nugarėlės įrašytas į telefoną', 'Su tėvais sutarta: dėl pinigų telefonu niekada neskubam', 'Pavedimų dienos limitas sumažintas iki protingo'] },
  ],
  siandien: 'Įrašyk savo banko numerį į telefoną iš kortelės kitos pusės. Pavadink „Bankas, tikras“.',
  issinesk: ['**Padėk ragelį ir perskambink.**', '**PIN2 – tai parašas.** Neprašei – atšauk.', '**Pakliuvai? Pirma bankas, tuoj pat.** Gėda vėliau.'],
  klausimai: [
    { k: 'Ką daro „Smart-ID“ PIN2?', v: ['Patvirtina pavedimą ar sutartį', 'Tik prijungia prie banko sąskaitos', 'Atšaukia įtartiną operaciją', 'Patikrina, ar skambina tikras bankas'], kodel: 'Tai tavo parašas. Prisijungti skirtas PIN1.' },
    { k: 'Skambina „bankas“ dėl skubaus pavojaus. Ką darai?', v: ['Padedu ragelį ir perskambinu bankui', 'Tikrinu, ar numeris ekrane tikrai banko', 'Pasakau tik PIN1, jis juk nepavojingas', 'Prašau pervesti į viršininką'], kodel: 'Numerį ekrane galima suklastoti, o tavo surinkto – ne.' },
    { k: 'Kas skambina siūlydamas už mokestį atgauti pavogtus pinigus?', v: ['Greičiausiai kiti sukčiai', 'Policijos sukčiavimo skyrius', 'Banko saugumo tarnyba', 'Nemokamas valstybės teisininkas'], kodel: 'Nukentėjusiųjų sąrašai perparduodami.' }],
  s: ['SMARTID', 'EBI', 'FTC'],
},
{
  id: 'pinigai-6', v: 'Kur dingsta alga pakeliui į sąskaitą', min: 5, pies: 'lapelis2',
  kabliukas: 'Sutartyje viena, kortelėje kita. Kur skirtumas?',
  zingsniai: [
    { tipas: 'spek', k: '2027 m. minimali alga „ant popieriaus“ – 1245 €. Kiek į rankas?', min: 600, max: 1245, zing: 5, ats: 900, vnt: '€', paklaida: 40, atsT: '902 €', p: 'Skaičius be antros pensijų pakopos. Su ja į rankas truputį mažiau, nes dalis keliauja tavo pensijai.' },
    { tipas: 'aiskink', a: 'Du kąsniai', t: '**„Sodra“, 19,5 %** (2026 m.): ligoninė, pensija, nedarbingumas, motinystė. Tavo asmeninis draudimas.\n**Pajamų mokestis, 20 %**: mokyklos, keliai, kariuomenė. Tik nuo dalies algos, nes yra neapmokestinama suma – didžiausia 747 € per mėnesį.' },
    { tipas: 'scena', pies: 'vokelis', t: 'Darbdavys siūlo: „Oficialiai minimumas, likusius – vokelyje. Tau daugiau į rankas.“', v: [
      { t: 'Ne, noriu visos algos oficialiai', g: 2, p: 'Susirgsi, neteksi darbo, eisi vaiko priežiūros atostogų ar į banką dėl paskolos – visur skaičiuos tik oficialią dalį.' },
      { t: 'Sutinku, daugiau pinigų', g: 0, p: 'Kol sveikata laiko ir darbo yra – taip. O jei vokelio negausi, neturėsi kaip įrodyti, kad jį žadėjo.' },
      { t: 'Sutinku, bet trumpam, kol susitvarkysiu su skolomis', g: 1, p: 'Trumpam dažnai tampa trejais metais. Ir vokelis dingsta pirmas, kai įmonei sunku.' }] },
    { tipas: 'mitas', pies: 'lapelis2', t: 'Jei uždirbsi daugiau ir tau pritaikys didesnį tarifą, į rankas gausi mažiau', tiesa: false, p: 'Populiariausias mokesčių mitas. Didesnis tarifas taikomas tik tai daliai, kuri viršija ribą. Dėl priedo ar pakėlimo nenuskursi.' },
    { tipas: 'daryk', pies: 'lapelis2', a: 'Atsiversk savo algalapį', t: 'Tikrą, šio mėnesio. Rask šituos keturis dalykus.', kas: 'sarasas', v: ['Suma „ant popieriaus“', '„Sodros“ dalis', 'Pajamų mokestis', 'Kiek liko atostogų dienų'] },
  ],
  siandien: 'Atsiversk paskutinį algalapį ir rask du skaičius: „ant popieriaus“ ir į rankas.',
  issinesk: ['**Per derybas žinok abi sumas:** „ant popieriaus“ ir į rankas.', '**Vokelis = nulis**, kai susergi, netenki darbo ar prašai paskolos.', '**Didesnis tarifas – tik daliai virš ribos.**'],
  klausimai: [
    { k: 'Kodėl alga vokelyje pavojinga tau?', v: ['Išmokos ir pensija – tik nuo oficialios', 'Grynieji išleidžiami greičiau nei pervesti', 'Bankas tokių pinigų nepriims', 'Nepavojinga, rizikuoja tik darbdavys'], kodel: 'Ir jei jos nesumokės, įrodyti beveik neturėsi kuo.' },
    { k: 'Pakėlė algą, daliai jos dabar didesnis tarifas. Ar į rankas gausi mažiau?', v: ['Ne, didesnis tarifas tik daliai virš ribos', 'Taip, todėl tokio priedo geriau atsisakyti', 'Taip, bet skirtumą grąžina valstybė', 'Priklauso nuo banko'], kodel: 'Visa kita dalis apmokestinama kaip anksčiau.' },
    { k: 'Kam skirta „Sodros“ dalis?', v: ['Gydymui, pensijai, ligos ir nedarbo išmokoms', 'Keliams, mokykloms ir kariuomenei', 'Tik būsimai pensijai, daugiau niekam', 'Asmeninei tavo taupomajai sąskaitai'], kodel: 'Iš esmės tai tavo draudimas nuo gyvenimo.' }],
  s: ['LRT_2027', 'KPMG_2026'],
},
{
  id: 'pinigai-7', v: 'Investuoti ar lošti?', min: 6, pies: 'kreive',
  kabliukas: 'Kaip atskirti nuobodų augimą nuo įdomaus bankroto.',
  zingsniai: [
    { tipas: 'scena', t: 'Pusbrolis per Kalėdas: „Įdėjau 500 į vieną naują monetą, per mėnesį – 1500! Dėk ir tu, kol nevėlu.“', v: [
      { t: 'Džiaugiuosi už jį, bet savo pinigų nededu', g: 2, p: 'Taip. Apie laimėjimus prie stalo pasakoja visi. Apie nuostolius – niekas. Todėl atrodo, kad laimi visi.' },
      { t: 'Dedu visas santaupas: antros tokios progos nebus', g: 0, p: '„Kol nevėlu“ – sakinys, nuo kurio reikia bėgti. Pinigai, kuriems reikia skubėti, dažniausiai skuba nuo tavęs.' },
      { t: 'Imu paskolą ir dedu', g: 0, p: 'Moneta gali nukristi iki nulio, paskola – ne.' }] },
    { tipas: 'spek', k: 'Kiek procentų nuo viršūnės nukrito 500 didžiausių JAV įmonių akcijos per 2007–2009 m. krizę?', min: 5, max: 95, zing: 1, ats: 57, vnt: '%', paklaida: 8, p: 'Tūkstantis virto 430. Paskui atsigavo, bet tik tiems, kas nepardavė iš baimės. Jei tie pinigai būtų reikėję būstui 2009-aisiais – liūdna istorija.' },
    { tipas: 'aiskink', a: 'Trys klausimai prieš dedant eurą', t: '**Kada prireiks?** Per trejus–penkerius metus – ne akcijoms.\n**Ar suprantu, iš ko uždirbama?** Jei negali paaiškinti močiutei – nedėk.\n**Kas bus, jei kris perpus?** Jei nemiegosi – suma per didelė.' },
    { tipas: 'mitas', pies: 'kreive', t: 'Nukrito 50 %, paskui pakilo 50 %, o pinigų vis tiek mažiau, nei buvo', tiesa: true, p: '1000 → 500 → 750. Kad grįžtum po kritimo perpus, reikia **dvigubai**. Todėl didelis nuostolis skauda daugiau, nei džiugina toks pat pelnas.' },
    { tipas: 'aiskink', pies: 'krepsys', a: 'Nuobodu yra gerai', t: 'Vienos įmonės akcija gali dingti. Šimtų įmonių krepšelis – vargiai visas iškart. Todėl žmonės perka plačius fondus ir žiūri **mokesčius**: vienas procentas per metus per 30 metų suvalgo didelį kąsnį.\nČia ne patarimas, ką pirkti. Čia patarimas, ko klausti.' },
  ],
  siandien: 'Paklausk žmogaus, kuris gyrėsi uždirbęs: „O kiek kartų praradai?“ Tik klausyk.',
  issinesk: ['**„Kol nevėlu“ = vėlu.** Neskubėk niekada.', '**Pagalvė pirma**, investicijos paskui.', '**Kris perpus – ar miegosi?** Tiek ir dėk. Laimėtojai rėkia, pralaimėję tyli.'],
  klausimai: [
    { k: 'Suma krito 50 %. Kiek turi pakilti, kad grįžtum į pradžią?', v: ['100 %', '50 %', '75 %', '150 %'], kodel: 'Iš 500 vėl padaryti 1000 – tai dvigubinti.' },
    { k: 'Kokių pinigų nedėti į akcijas?', v: ['Kurių prireiks po metų ar dvejų', 'Kurių neprireiks dar dvidešimt metų', 'Kurie lieka atidėjus juodai dienai', 'Gautų gimtadienio proga'], kodel: 'Kritimas gali užtrukti ilgiau nei tavo planai.' },
    { k: 'Kodėl atrodo, kad visi aplink uždirba iš monetų?', v: ['Apie nuostolius žmonės tyli', 'Dauguma tikrai uždirba', 'Monetų kaina visada tik kyla', 'Pelnas pirmais metais garantuotas'], kodel: 'Girdi tik laimėtojus. Tai atrankos apgaulė.' }],
  s: ['FED_2008', 'SP500'],
},
{
  id: 'pinigai-8', v: 'Pirkau internetu, gailiuosi', min: 5, pies: 'deze',
  kabliukas: '14 dienų, 2 metai ir vienas mygtukas, kurį verta uždelsti.',
  zingsniai: [
    { tipas: 'scena', t: 'Vienuoliktą vakaro nusipirkai batus už 120 €. Atėjo. Gražūs, bet spaudžia. Pardavėjas: „Prekė kokybiška, negrąžinam.“', v: [
      { t: 'Rašau: „Turiu 14 dienų persigalvoti“', g: 2, p: 'Priežasties aiškinti nereikia. Grąžinimo siuntą dažniausiai apmoki tu, tad pažiūrėk, kiek kainuoja.' },
      { t: 'Atiduodu pusseserei, jai kaip tik tokių reikėjo', g: 1, p: 'Pusseserė laiminga. Bet pinigus dar buvo galima atgauti.' },
      { t: 'Nešioju ir kenčiu', g: 0, p: 'Nuospauda už 120 €. Prabangu.' }] },
    { tipas: 'mitas', t: 'Batai iš parduotuvės per maži. Per 14 dienų juos privalo pakeisti į kitą dydį', tiesa: true, p: 'Bet tik nenešiotus, ir čekį pasilik. Neturi tinkamo dydžio – grąžina pinigus. O „tiesiog persigalvojau“ galioja tik **nuotoliniams** pirkiniams: ten daikto nematei. Kai kurių prekių nekeičia, sąrašas – prekybos taisyklėse.' },
    { tipas: 'scena', pies: 'telefonasG', t: 'Telefonas sugedo po 14 mėnesių. Pardavėjas: „Mūsų garantija – 12 mėnesių.“', v: [
      { t: '„Pagal įstatymą – ne mažiau kaip dveji metai“', g: 2, p: 'Taip. ES galioja bent dvejų metų garantija, ir pardavėjo lapelis jos nesutrumpina. Tik pirmais metais įrodinėti nieko nereikia, o vėliau gali paprašyti parodyti, kad telefonas sugedo ne dėl tavęs.' },
      { t: 'Perku naują', g: 0, p: 'Būtent to jis ir tikėjosi.' },
      { t: 'Vežu taisyti pas pažįstamą, bus ir pigiau, ir greičiau', g: 1, p: 'Tada pardavėjas pasakys, kad sugadinai tu. Pirma garantija, paskui pažįstamas.' }] },
    { tipas: 'aiskink', pies: 'miegas24', a: 'Vienos nakties taisyklė', t: 'Įdėk į krepšelį. **Neperk iki ryto.**\nVakare perka pavargusi galva, ryte sprendžia tu. Jei po pusryčių vis dar nori – pirk ramia sąžine. Pusė dalykų iki pusryčių neišgyvena.' },
    { tipas: 'mitas', pies: 'deze', t: '„Liko 2 vienetai, žiūri dar 14 žmonių“ – tai tau naudinga informacija', tiesa: false, p: 'Tai skubos mygtukas tavo galvoje. Gal tiesa, gal ne, bet parašyta ne tam, kad tau padėtų.' },
  ],
  siandien: 'Įsidėk į krepšelį tai, ko nori, ir užverk langą iki ryto. Ryte pažiūrėsi, ar dar nori.',
  issinesk: ['**Internetu – 14 dienų** persigalvoti be priežasties.', '**Garantija – bent 2 metai**, kad ir ką sako lapelis.', '**Pirk ryte.** Krepšelis palauks.'],
  klausimai: [
    { k: 'Kiek laiko gali grąžinti internetu pirktą prekę be priežasties?', v: ['14 dienų nuo gavimo', '3 dienas', '2 metus', 'Negali, jei ji kokybiška'], kodel: 'Išimtys: bilietai konkrečiai datai, greitai gendantis maistas, daiktai pagal užsakymą.' },
    { k: 'Kiek mažiausiai trunka garantija ES?', v: ['2 metus', '6 mėnesius', '1 metus', 'Kiek parašė pardavėjas'], kodel: 'Pardavėjas gali duoti daugiau, bet ne mažiau.' },
    { k: 'Kam skirta vienos nakties taisyklė?', v: ['Atskirti norą nuo nuovargio', 'Sulaukti, kol prekė atpigs', 'Kad bankas spėtų patvirtinti pirkimą', 'Kad krepšelis išsivalytų pats'], kodel: 'Vakare impulsai stipresni, o ryte daiktas dažnai nebeįdomus.' }],
  s: ['ES_GRAZINIMAS', 'ES_GARANTIJA', 'CK_PREKES'],
},
];

export const situacijos = [
{
  id: 'pinigai-s1', v: 'Skambutis 17:20', pamoka: 'pinigai-5', pies: 'skambutis', kabliukas: 'Malonus vyriškis žino tavo vardą, banką ir kad skubi.',
  mazgai: {
    pradzia: { t: '„Laba diena, čia banko saugumo skyrius. Iš jūsų sąskaitos dabar pervedama 1900 € į Ispaniją. Ar tai jūs?“ Širdis ima daužytis.', v: [
      { t: '„Ne! Ką daryti?“', i: 'iklimpo' }, { t: '„Perskambinsiu į banką“, ir padedu ragelį', i: 'padejo' }, { t: '„O kaip įrodysit, kad jūs – bankas?“', i: 'iklimpo' }] },
    padejo: { t: 'Po sekundės skambina vėl, jau griežčiau: „Jei padėsit, už pinigus atsakysit jūs!“', v: [{ t: 'Blokuoju, skambinu numeriu nuo kortelės', i: 'gera' }, { t: 'Gerai, klausau', i: 'iklimpo' }] },
    iklimpo: { t: '„Atsiųsiu atšaukimą. Įveskit PIN2.“ Ekrane „Smart-ID“ langas: „Mokėjimas 1900 EUR“.', v: [
      { t: 'Perskaitau ekraną. Spaudžiu „Atšaukti“', i: 'atsauke' }, { t: 'Vedu PIN2', i: 'suvede' }] },
    atsauke: { t: 'Balsas pasikeičia: „Ką jūs darot?!“', v: [{ t: 'Padedu ir skambinu bankui', i: 'gera' }, { t: 'Atsiprašau ir bandau dar kartą', i: 'suvede' }] },
    suvede: { t: '„Ačiū, viskas sutvarkyta.“ Tyla. Sąskaitoje 41 euras.', v: [{ t: 'Iškart skambinu bankui, paskui policijai', i: 'vidutine' }, { t: 'Gėda. Niekam nesakau', i: 'bloga' }] },
    gera: { pabaiga: 'gera', t: 'Tikras banko darbuotojas: „Jokio pavedimo nebuvo. Gerai padarėt.“ Rankos dar dreba, pinigai vietoje.', kodel: 'Nepatikėjai balsu ir perskambinai į banką. Daugiau nieko nereikia.' },
    vidutine: { pabaiga: 'vidutine', t: 'Bankas spėja sulaikyti dalį sumos. 700 eurų dingo, 1200 grįžo.', kodel: 'Greitis. Pirmos minutės po klaidos vertingesnės nei visos vėlesnės dienos.' },
    bloga: { pabaiga: 'bloga', t: 'Po trijų dienų paaiškėja, kad tavo vardu paimtas ir kreditas.', kodel: 'Gėda – geriausia sukčiaus draugė. Skambink iškart, bankas tokių istorijų girdi kasdien.' },
  },
},
{
  id: 'pinigai-s2', v: 'Naujas telefonas „tik už 39 € per mėnesį“', pamoka: 'pinigai-2', pies: 'vitrina39', kabliukas: 'Senas veikia. Bet naujas toks lygus.',
  mazgai: {
    pradzia: { t: 'Telefonas už 890 €. „Arba tik 39 € per mėnesį, 36 mėnesius!“ Pardavėjas jau laiko dėžutę.', v: [
      { t: '„Kiek iš viso sumokėsiu?“', i: 'viso' }, { t: '„39 – nieko tokio, imu“', i: 'ima' }, { t: '„Dar pagalvosiu iki rytojaus“', i: 'miega' }] },
    viso: { t: 'Skaičiuojat: 1404 €. Daugiau nei pusantro telefono. „Plius draudimas už 9 € per mėnesį, visi ima.“', v: [
      { t: 'Einu namo permiegoti', i: 'miega' }, { t: 'Be draudimo – gerai', i: 'ima2' }] },
    ima: { t: 'Vakare namie skaitai sutartį. 36 mėnesiai, draudimas, dar „administravimas“. Iš viso 1750 €.', v: [{ t: 'Kredito galiu atsisakyti per 14 dienų. Rašau šiandien', i: 'vidutine' }, { t: 'Na, jau pasirašiau', i: 'bloga' }] },
    ima2: { t: 'Po metų ekranas skyla. Įmokų liko 24.', v: [{ t: 'Moku iki galo ir pasimokau', i: 'vidutine2' }, { t: 'Imu naują, prijungia seną skolą', i: 'bloga' }] },
    miega: { t: 'Ryte senas telefonas vis dar veikia. Radai naudotą tokį patį už 480 €.', v: [{ t: 'Taupau po 80 € šešis mėnesius ir perku be skolos', i: 'gera' }, { t: 'Lieku su senu', i: 'gera2' }] },
    gera: { pabaiga: 'gera', t: 'Telefonas tas pats, sutaupyta 924 €. Už juos dar ir atostogos.', kodel: 'Klausimas „kiek iš viso“ ir viena naktis.' },
    gera2: { pabaiga: 'gera', t: 'Po mėnesio nebeprisimeni, kad jo norėjai.', kodel: 'Dauguma norų turi galiojimo laiką. Tau tereikėjo palaukti.' },
    vidutine: { pabaiga: 'vidutine', t: 'Kredito atsisakei, bet dėl dėžutės, kurią atplėšei, teko derėtis atskirai.', kodel: '14 dienų gelbsti nuo kredito. Bet parduotuvėje pirktas daiktas – atskira istorija.' },
    vidutine2: { pabaiga: 'vidutine', t: 'Dvejus metus moki už telefoną, kuris guli stalčiuje.', kodel: 'Skola gyvena ilgiau nei daiktas – blogas ženklas. Pasitikrink prieš pirkinį.' },
    bloga: { pabaiga: 'bloga', t: 'Metai bėga, įmoka lieka. Už telefoną sumoki gerokai daugiau, nei jis kainavo, o pardavėjas jau siūlo kitą.', kodel: 'Maža mėnesio įmoka slepia didelę sumą. Visada klausk, kiek iš viso.' },
  },
},
{
  id: 'pinigai-s3', v: 'Draugas prašo 300 eurų', pamoka: 'pinigai-1', pies: 'draugas', s: [], kabliukas: '„Iki penktadienio, prisiekiu.“',
  mazgai: {
    pradzia: { t: 'Mantas: „Gelbėk, 300 iki penktadienio, kredito įmoka dega.“ Praeitą kartą „penktadienis“ užtruko keturis mėnesius. Turi 420 €, nuoma už savaitės.', v: [
      { t: '„300 negaliu. Galiu 50, ir jų negrąžink“', i: 'penk' }, { t: 'Skolinu 300, nepatogu atsakyti', i: 'skolina' }, { t: 'Neatrašau', i: 'tyli' }] },
    penk: { t: '„Tik 50? Ir čia vadinasi draugystė?“', v: [{ t: '„Ji ir yra tada, kai pasako tiesą. Padėsiu paskambinti kreditoriui, jei nori“', i: 'gera' }, { t: 'Gerai jau, imk 300', i: 'skolina' }] },
    skolina: { t: 'Penktadienis praėjo. Nuoma rytoj. Mantas nekelia.', v: [{ t: 'Rašau: „Man reikia dėl nuomos. Kada tiksliai?“', i: 'vidutine' }, { t: 'Imu greitąjį kreditą nuomai', i: 'bloga' }] },
    tyli: { t: 'Po dviejų dienų susitinkat laiptinėje.', v: [{ t: '„Mačiau. Neturiu tiek, atsiprašau, kad nutylėjau“', i: 'vidutine2' }, { t: 'Apsimetu, kad nemačiau žinutės', i: 'bloga2' }] },
    gera: { pabaiga: 'gera', t: 'Pyko dvi dienas. Paskui kartu paskambinot, įmoką atidėjo. Dabar jis tau pasakoja daugiau, nes tu nemeluoji.', kodel: 'Skolink tik tiek, kiek gali padovanoti. Tada nei pinigai, nei draugas nedingsta.' },
    vidutine: { pabaiga: 'vidutine', t: 'Grąžina po dalį. Nuomą sumoki savaite vėliau. Tarp jūsų – šaltukas.', kodel: 'Skolinai pinigus, kurių reikėjo tau. „Nepatogu atsakyti“ kainavo savaitę nervų.' },
    vidutine2: { pabaiga: 'vidutine', t: 'Nepatogu, bet išsikalbėjot. Jis jau buvo išsisukęs pats.', kodel: 'Aiškus „ne“ po penkių minučių švelnesnis nei tyla dvi dienas.' },
    bloga: { pabaiga: 'bloga', t: 'Jo skola tapo tavo skola, tik su palūkanomis.', kodel: 'Kai skolini paskutinius, imi kreditą už kitą žmogų. Tik niekas tau to taip nepavadina.' },
    bloga2: { pabaiga: 'bloga', t: 'Jis matė dvi mėlynas varneles. Draugystė baigėsi tyliai.', kodel: 'Tyla skaudina labiau nei atsakymas „negaliu“.' },
  },
},
{
  id: 'pinigai-s4', v: '„Garantuota 3 % per savaitę“', pamoka: 'pinigai-7', pies: 'kreive', kabliukas: 'Grafikas kyla, komanda šypsosi, laikrodis tiksi.',
  mazgai: {
    pradzia: { t: 'Buvusi klasiokė rašo: „Investuoju platformoje, garantuota 3 % per savaitę. Pradėk nuo 250 €, tau padės mano vadybininkas.“', v: [
      { t: '„Garantuota? Tada ne“', i: 'atsisako' }, { t: 'Įdedu 250, maža suma', i: 'idejo' }, { t: '„O kiek tu pati uždirbai?“', i: 'balansas' }] },
    atsisako: { t: '„Na, tavo nuostolis. Va, mano balansas!“ Ir ekrano nuotrauka.', v: [{ t: 'Pažiūriu Lietuvos banko puslapyje, ar turi leidimą', i: 'gera' }, { t: 'Na, nuotrauka gi tikra… dedu', i: 'idejo' }] },
    idejo: { t: 'Ekrane jau 310 €! Vadybininkas skambina kasdien: „Dabar geriausias metas, įdėk 2000.“', v: [
      { t: 'Bandau išsiimti savo 250', i: 'isima' }, { t: 'Dedu 2000', i: 'du' }] },
    isima: { t: '„Išėmimui reikia sumokėti 15 % mokestį.“', v: [{ t: 'Nieko nebemoku. Bankas, policija, ekrano nuotraukos', i: 'vidutine' }, { t: 'Moku mokestį', i: 'bloga' }] },
    du: { t: 'Ekrane – 2900 €. Klasiokė neatsako. Pasirodo, jos paskyra nulaužta prieš mėnesį.', v: [{ t: 'Skambinu bankui dabar pat', i: 'vidutine' }, { t: 'Vadybininkas sako palaukti…', i: 'bloga' }] },
    balansas: { t: '„Va, mano balansas!“ Ekrano nuotraukoje – 4120 €. „Tik paskubėk, vietų mažėja.“', v: [{ t: 'Pažiūriu Lietuvos banko puslapyje, ar turi leidimą', i: 'gera' }, { t: 'Na, nuotrauka gi tikra… dedu', i: 'idejo' }] },
    gera: { pabaiga: 'gera', t: 'Leidimo nėra. Parašai klasiokei kitu kanalu, ir paaiškėja, kad jos paskyra nulaužta.', kodel: 'Žodis „garantuota“ šalia didelio pelno. Tikrose investicijose tokio žodžio nebūna.' },
    vidutine: { pabaiga: 'vidutine', t: 'Dalis pinigų dingo, bet sustojai. Daugelis nesustoja.', kodel: 'Kai tave ragina mokėti vis daugiau, tai jau ne investicija. Tokiu atveju nebemokėk ir iškart skambink bankui.' },
    bloga: { pabaiga: 'bloga', t: 'Platforma neatsidaro. Vadybininko numeris nebeegzistuoja.', kodel: 'Skaičiai ekrane buvo piešinys. Tikras testas vienas: ar gali išsiimti be jokio mokesčio.' },
  },
},
];
