export const pamokos = [
{
  id: 'krize-1', v: 'Kaukia sirena. Kas dabar?', min: 6, pies: 'sirena',
  kabliukas: 'Trys spalvos, vienas radijas ir jokio bėgimo prie lango.',
  zingsniai: [
    { tipas: 'scena', t: 'Antradienis, 14:20. Lauke pradeda kaukti: garsas kyla, nutyla, vėl kyla.', v: [
      { t: 'Skaitau perspėjimą ir įsijungiu LRT', g: 2, p: 'Sirena sako tik „dėmesio“. O **ką** daryti, pasako žinutė telefone ir nacionalinis transliuotojas.' },
      { t: 'Einu prie lango pasižiūrėti', g: 0, p: 'Langas – pati blogiausia vieta bute. Per sprogimą dažnai sužeidžia ne jis pats, o langas.' },
      { t: 'Skambinu visiems giminaičiams, ar girdi ir jie', g: 0, p: 'Kai skambina visi, neprisiskambina niekas. Net į 112. Pirma tu, paskui trumpa žinutė.' }] },
    { tipas: 'aiskink', pies: 'signalas', a: '„Dėmesio visiems“', t: 'Pulsuojantis signalas, trunka **3 minutes**. Reiškia: įsijunk radiją ar televizorių ir klausyk.\nKartais tai tik patikrinimas, dažniausiai du kartus per metus. Apie jį praneša iš anksto.' },
    { tipas: 'aiskink', pies: 'spalvos', a: 'Trys oro pavojaus spalvos', t: '**Geltona** – pavojus tikėtinas. Nusimatyk, kur eisi.\n**Raudona** – pavojus čia. Slėpkis dabar.\n**Balta** – viskas, galima išeiti.\nGeltona po raudonos? Dar neišeik. Lauk baltos.\nKur priedanga, kaip evakuotis? **1856**, visą parą. O 112 – kai yra sužeistų arba tikras pavojus.' },
    { tipas: 'spek', pies: 'telefonasP', k: 'Kiek iš šimto Lietuvos gyventojų išgirstų sireną?', min: 0, max: 100, zing: 1, ats: 69, vnt: 'iš 100', paklaida: 8, p: 'Maždaug kas trečias neišgirs. Todėl perspėjimas telefone – ne papildymas, o pagrindinis planas.' },
    { tipas: 'mitas', t: 'Sirena nutilo – vadinasi, galima lauk', tiesa: false, p: 'Tyla nėra atšaukimas. Apie pabaigą praneša atskirai. Kol nepranešė – sėdi, kur sėdi.' },
    { tipas: 'daryk', pies: 'telefonasP', a: 'Ar tavo telefonas perspės?', t: 'Tai ne SMS, o atskira telefono funkcija. Patikrink dabar, užtruks minutę. Nerandi? lt72.lt turi atskirą puslapį tavo telefono markei.', kas: 'sarasas', v: ['iPhone: Nustatymai → Pranešimai → pačioje apačioje įjunk visus perspėjimus', 'Android: nustatymų paieškoje įrašyk „įspėjimai“ ir įjunk nepaprastuosius', 'Telefonas atnaujintas', 'Dvi SIM? Lietuviška turi būti pirmoji'] },
  ],
  siandien: 'Telefono nustatymuose rask „Įspėjimai apie pavojų“ ir pažiūrėk, ar įjungta.',
  issinesk: ['**Sirena = įsijunk žinias**, ne eik prie lango.', '**Raudona – slėpkis. Balta – išeik.** Tyla dar nieko nereiškia.', '**Artimiesiems – žinutė**, ne skambutis. Tinklą palik tiems, kam reikia pagalbos.'],
  klausimai: [
    { k: 'Išgirdai „Dėmesio visiems“. Ką darai pirmiausia?', v: ['Skaitau perspėjimą ir įsijungiu LRT', 'Skambinu 112 paklausti, kas čia vyksta', 'Einu prie lango pažiūrėti, ar kas matyti', 'Sėdu į automobilį ir važiuoju iš miesto'], kodel: 'Sirena tik pažadina. Nurodymai ateina per žinias ir telefoną.' },
    { k: 'Po raudonos paskelbė geltoną. Ar jau galima išeiti?', v: ['Dar ne, laukiu baltos', 'Taip, pavojus baigėsi', 'Taip, bet tik bėgte', 'Tik su šalmu'], kodel: 'Geltona reiškia, kad pavojus vis dar tikėtinas.' },
    { k: 'Kodėl per pavojų nereikia visiems skambinti?', v: ['Perkrautame tinkle stringa pagalbos skambučiai', 'Pagal telefoną gali nusitaikyti dronas', 'Per pavojų operatoriai išjungia balso ryšį', 'Reikia, ir kuo daugiau'], kodel: 'Trumpa žinutė „man viskas gerai“ pasiekia greičiau ir neužima linijos.' }],
  s: ['LT72_SIGNALAI', 'LT72_ORO', 'SIRENU_TYRIMAS', 'KAM_ORO', 'LT72_ZINUTES'],
},
{
  id: 'krize-2', v: 'Kur slėptis, jei neturi bunkerio', min: 6, pies: 'sienos',
  kabliukas: 'Dvi sienos, jokių langų. Dažniausiai tai tavo koridorius.',
  zingsniai: [
    { tipas: 'scena', t: 'Telefonas rėkia: oro pavojus, raudona. Tu ketvirtame aukšte. Priedanga už dešimties minučių kelio.', v: [
      { t: 'Einu į koridorių ar vonią, kur tarp manęs ir lauko dvi sienos', g: 2, p: 'Pirma siena sustabdo smūgį, antra – tai, kas pralėkė pro pirmą. Priedanga geriau, bet tik jei spėji. O jei tavo aukštas paskutinis – pirma nulipk laiptais žemiau.' },
      { t: 'Bėgu dešimt minučių iki priedangos', g: 1, p: 'Geriausia vieta, bet blogiausias laikas. Kelyje tavęs nesaugo niekas. Kitąkart eik jau per geltoną.' },
      { t: 'Lipu į liftą ir leidžiuosi', g: 0, p: 'Dings elektra – ir sėdėsi metalinėje dėžėje tarp aukštų.' }] },
    { tipas: 'aiskink', a: 'Dviejų sienų taisyklė', t: 'Nuo lauko tave turi skirti **bent dvi sienos**. Koridorius, vonia, sandėliukas. Be langų.\nGyveni **paskutiniame aukšte**? Jis netinka. Nulipk laiptais žemiau.\nAtsistok dabar ir parodyk pirštu: kuri vieta tavo namuose tokia? Štai ir viskas, planą jau turi.' },
    { tipas: 'aiskink', pies: 'zenklai', a: 'Du ženklai, dvi reikšmės', t: '**Geltonas „Priedanga“** – trumpam, kelioms valandoms. Rūsys, požeminė aikštelė.\n**Oranžinis su mėlynu trikampiu** – kolektyvinės apsaugos statinys. Čia ilgiau: mokykla ar sporto salė, kur duos maisto ir vandens.\n„Slėptuvės“ skirtos tarnyboms, tad jų neieškok.' },
    { tipas: 'scena', pies: 'automobilis', t: 'Važiuoji užmiestyje. Raudona. Aplink laukai.', v: [
      { t: 'Sustoju, guluosi griovyje, dengiu galvą', g: 2, p: 'Taip. Skeveldros lekia į šonus ir aukštyn. Griovys saugo geriau nei skarda.' },
      { t: 'Lieku automobilyje: čia bent stogas ir galiu nuvažiuoti', g: 0, p: 'Automobilis skeveldrų nestabdo ir dar gali užsidegti. Tai ne priedanga.' },
      { t: 'Stoju po estakada', g: 0, p: 'LT72 siūlo nestoti nei ant tiltų, nei po estakadomis, nei prie degalinių.' }] },
    { tipas: 'mitas', pies: 'rusys', t: 'Rūsys tinka nuo bet kokio pavojaus', tiesa: false, p: 'Svarbiausia šios pamokos išimtis. Nuo oro pavojaus – tinka. O jei pasklido **chemikalai**, daug jų kaupiasi žemai, tad eini **aukštyn**, uždarai langus ir išjungi ventiliaciją.' },
    { tipas: 'scena', pies: 'dronas', t: 'Pievoje guli nukritęs dronas. Draugas jau traukia telefoną.', v: [
      { t: 'Traukiuosi, atitraukiu draugą, skambinu 112', g: 2, p: 'Jis gali sprogti. O nuotraukos internete padeda tam, kas jį paleido.' },
      { t: 'Prieinu pažiūrėti, ar tikras', g: 0, p: 'Tikrinti – išminuotojų darbas. Jie turi robotą, tu – smalsumą.' },
      { t: 'Saugom kitus už kelių metrų ir laukiam', g: 1, p: 'Saugoti kitus – gera mintis, bet keli metrai yra per arti. Pasitraukit toliau ir 112 skambinkit iš ten.' }] },
  ],
  siandien: 'Apeik namus ir rask vietą be langų, kur tarp tavęs ir gatvės dvi sienos. Pavadink ją šeimai vardu.',
  issinesk: ['**Dvi sienos, jokių langų.** Koridorius ar vonia.', '**Automobilis – ne priedanga.** Griovys geriau.', '**Chemikalai? Aukštyn, ne į rūsį.** Oro pavojui rūsys tinka.'],
  klausimai: [
    { k: 'Ką reiškia dviejų sienų taisyklė?', v: ['Nuo lauko tave skiria bent dvi sienos', 'Sėdi kampe, kur susieina dvi lauko sienos', 'Namas turi būti bent dviejų aukštų', 'Stovi lauke tarp dviejų namų'], kodel: 'Pirma sulaiko smūgį, antra – skeveldras.' },
    { k: 'Pasklido pavojingi chemikalai. Kur eini?', v: ['Į viršutinius aukštus, langai uždaryti', 'Į rūsį, nes ten storiausios sienos', 'Į griovį toliau nuo pastatų', 'Į automobilį ir tolyn iš miesto'], kodel: 'Daug pavojingų dujų kaupiasi žemai, tad šįkart rūsys – bloga vieta.' },
    { k: 'Geltonas ženklas „Priedanga“ skirtas…', v: ['trumpam pasislėpti, iki kelių valandų', 'gyventi kelias savaites su maistu ir vandeniu', 'tik tarnyboms ir savivaldybės darbuotojams', 'automobiliams statyti per pavojų'], kodel: 'Ilgesniam laikui – kolektyvinės apsaugos statiniai, oranžinis ženklas.' },
    { k: 'Radai nukritusį droną. Ką darai?', v: ['Traukiuosi ir skambinu 112', 'Nufotografuoju ir keliu į internetą', 'Pakeliu ir nešu policijai', 'Uždengiu striuke'], kodel: 'Nežinai, kas jo viduje. Ir niekam jo nerodyk internete.' }],
  s: ['LT72_ORO', 'LT72_PRIEDANGOS', 'LT72_DRONAI', 'PAGD_CHEM'],
},
{
  id: 'krize-3', v: 'Trys dienos be parduotuvės', min: 6, pies: 'atsargos',
  kabliukas: 'Užteks vienos lentynos ir vienos kuprinės.',
  zingsniai: [
    { tipas: 'scena', t: 'Dingo elektra visame mieste. Kortelės neveikia, parduotuvės uždarytos, iš krano – nieko.', k: 'Ko pasigesi pirmiausia?', v: [
      { t: 'Vandens', g: 2, p: 'Be maisto iškęsi ilgai, be vandens – ne. Todėl atsargos prasideda nuo butelių.' },
      { t: 'Maisto', g: 1, p: 'Antroje vietoje. Dauguma namų trims dienoms jo turi, tik keisto: makaronai, agurkai ir trys rūšys garstyčių.' },
      { t: 'Interneto', g: 1, p: 'Psichologiškai – taip. Todėl į sąrašą įeina radijas su baterijomis.' }] },
    { tipas: 'spek', pies: 'vanduo', k: 'Kiek litrų vandens vienam žmogui trims dienoms namuose?', min: 1, max: 24, zing: 1, ats: 12, vnt: 'l', paklaida: 2, p: 'Taip rašoma LT72 ir KAM leidiniuose: gerti, virti, praustis. Kituose oficialiuose tekstuose rasi ir mažiau, nuo 3 iki 6 litrų. Namie laikyk 12, o kuprinėje – kiek paneši.' },
    { tipas: 'daryk', pies: 'atsargos', a: 'Namų lentyna', t: 'Pažymėk, ką jau turi. Likusį pirk po vieną daiktą per savaitę, kai ir taip būni parduotuvėje.', kas: 'sarasas', v: ['Vanduo: 12 litrų žmogui', 'Maistas, kurio nereikia virti, ir **rankinis** atidarytuvas', 'Vaistai, kuriuos geri nuolat, – savaitei', 'Žibintuvėlis, radijas ir baterijos', 'Grynieji smulkiais', 'Išorinė baterija telefonui', 'Pirmosios pagalbos rinkinys', 'Šiukšlių maišai, tualetinis popierius, drėgnos servetėlės'] },
    { tipas: 'aiskink', pies: 'kuprine', a: 'Kuprinė prie durų', t: 'Jei tektų išeiti per dešimt minučių. **Dokumentai ir jų kopijos**, vaistai, vanduo, užkandžiai, šilti drabužiai, radijas, baterija.\nIr popierinis lapelis su artimųjų numeriais. Prisipažink: kiek jų moki mintinai?' },
    { tipas: 'mitas', pies: 'vanduo', t: 'Susikrovei vieną kartą – ramu dešimčiai metų', tiesa: false, p: 'LT72 pataria peržiūrėti du kartus per metus, prieš žiemą ir prieš vasarą. Paprastas triukas: kai suki laikrodį ar keiti padangas, patikrink ir kuprinę.' },
  ],
  siandien: 'Prileisk vieną švarų butelį vandens, užrašyk datą ir padėk į spintą. Pradžia yra.',
  issinesk: ['**12 litrų vandens žmogui** namie. Nuo jo ir pradėk.', '**Rankinis atidarytuvas, radijas, grynieji** – trys dažniausiai pamirštami.', '**Peržiūra du kartus per metus**, kartu su padangomis.'],
  klausimai: [
    { k: 'Kiek vandens žmogui trims dienoms laikyti namuose?', v: ['Apie 12 litrų', 'Apie 1 litrą', 'Apie 4 litrus', 'Apie 50 litrų'], kodel: 'Gerti, virti ir minimaliai apsiprausti.' },
    { k: 'Kiek laiko turi išsiversti be jokios pagalbos?', v: ['72 valandas', '12 valandų', 'Dvi savaites', 'Visą mėnesį'], kodel: 'Tiek laiko pagalba gali tavęs dar nepasiekti.' },
    { k: 'Kodėl verta turėti grynųjų?', v: ['Be elektros neveikia kortelės ir bankomatai', 'Grynieji per krizę nepraranda vertės', 'Per krizę bankai sąskaitas uždaro', 'Be jų neįleis į priedangą'], kodel: 'Ir geriau smulkiais: grąžos irgi niekas neturės.' },
    { k: 'Kiek kartų per metus peržiūrėti atsargas?', v: ['Du kartus', 'Kas savaitę', 'Kartą per penkerius metus', 'Nereikia'], kodel: 'Prieš šaltąjį ir prieš šiltąjį sezoną.' }],
  s: ['LT72_ATSARGOS', 'LT72_KREPSYS', 'KAM_LEIDINYS'],
},
{
  id: 'krize-4', v: 'Reikia išvykti. Per valandą', min: 5, pies: 'evakuacija',
  kabliukas: 'Ką imi, ką išjungi ir kur susitinkat, jei telefonai tyli.',
  zingsniai: [
    { tipas: 'scena', t: 'Pranešimas: tavo rajonas evakuojamas. Turi valandą. Automobilis yra, kuro – ketvirtis bako.', v: [
      { t: 'Imu dokumentus, vaistus ir važiuoju nurodytu keliu', g: 2, p: 'Nurodytas maršrutas parinktas ne šiaip: kitas gali būti užtvertas arba pavojingas.' },
      { t: 'Važiuoju keleliu, kurį žinau tik aš', g: 0, p: 'Jį žino visi. Ir niekas nežinos, kur tavęs ieškoti.' },
      { t: 'Kraunu televizorių ir servizą', g: 0, p: 'Daiktus dar nusipirksi, o valanda baigsis. Servizo ir taip niekas nenaudoja.' }] },
    { tipas: 'eile', k: 'Išeini iš namų. Kokia tvarka?', v: ['Žmonės, gyvūnai ir kuprinė prie durų', 'Išjungti elektrą', 'Užsukti dujas ir vandenį', 'Uždaryti langus', 'Užrakinti duris'], p: 'Elektra, dujos, vanduo, langai, durys. Užsirašyk ir priklijuok prie skydinės: tą dieną galva dirbs prasčiau.' },
    { tipas: 'mitas', t: 'Neturi automobilio – lauk namie, kol kas nors atvažiuos', tiesa: false, p: 'Eini į savivaldybės nurodytą surinkimo punktą. Ten registruoja ir veža. Kur jis tavo rajone – LT72 žemėlapyje. Pasižiūrėk šiandien.' },
    { tipas: 'aiskink', pies: 'susitikimas', a: 'Dvi susitikimo vietos', t: 'Viena **šalia namų** – prie to didelio ąžuolo, ne „kažkur kieme“.\nKita **toliau** – pas tetą kitame mieste. Jei telefonai tyli, visi ten ir važiuoja. Susitarti užtenka vienos vakarienės, ir jokios programėlės nereikia.' },
    { tipas: 'scena', pies: 'suo', t: 'O šuo?', v: [
      { t: 'Važiuoja kartu: pavadėlis, narvas, ėdalas, vanduo', g: 2, p: 'Taip ir rekomenduojama. Ant antkaklio – vardas ir du telefono numeriai.' },
      { t: 'Palieku pririštą kieme su dubeniu', g: 0, p: 'Niekada. Pririštas gyvūnas neturi kaip pabėgti. Tikrai negali pasiimti – skambink savivaldybei.' },
      { t: 'Palieku kaimynui, kuris sako niekur nevažiuosiantis', g: 1, p: 'Geriau nei kieme. Bet jei evakuoja visą rajoną, išvažiuos ir kaimynas, o šuo liks. Vežkis kartu.' }] },
  ],
  siandien: 'Susitark su savais dėl dviejų vietų: viena prie namų, kita toliau. Užteks vienos žinutės.',
  issinesk: ['**Elektra, dujos, vanduo, langai, durys.** Tokia tvarka.', '**Tik nurodytu maršrutu.** Be automobilio – į surinkimo punktą.', '**Dvi susitikimo vietos**: arti ir toli. Sutark šįvakar.'],
  klausimai: [
    { k: 'Ką išjungi ir užsuki prieš išvykstant iš namų?', v: ['Elektrą, dujas ir vandenį', 'Nieko, svarbiausia greitis', 'Tik viryklę ir lygintuvą', 'Tik šaldytuvą'], kodel: 'Kad sugrįžus lauktų namai, o ne baseinas ar gaisravietė.' },
    { k: 'Kiek susitikimo vietų sutarti šeimoje?', v: ['Dvi: prie namų ir toliau', 'Vieną, kad niekas nesupainiotų', 'Penkias, kad būtų iš ko rinktis', 'Nė vienos, juk yra telefonai'], kodel: 'Telefonai gali tylėti, o ąžuolas niekur nepabėgs.' },
    { k: 'Kuriuo keliu važiuoti evakuojantis?', v: ['Tik nurodytu', 'Trumpiausiu pagal navigaciją', 'Miško keliuku', 'Tuo, kur mažiausiai mašinų'], kodel: 'Kiti keliai gali būti užimti kariuomenės arba nesaugūs.' }],
  s: ['LT72_ATSAKYMAI', 'KAM_LEIDINYS'],
},
{
  id: 'krize-5', v: 'Kai dingsta internetas', min: 5, pies: 'radijas',
  kabliukas: 'Radijas už dvidešimt eurų gali pranokti telefoną už tūkstantį.',
  zingsniai: [
    { tipas: 'scena', t: 'Interneto nėra. Ryšio – viena padala, dingsta ir grįžta. Mama kitame mieste nerimauja.', v: [
      { t: 'SMS: „Man viskas gerai, namie. Parašysiu 18 val.“', g: 2, p: 'Žinutei reikia akimirkos ryšio, o skambučiui – viso pokalbio. Sutartas laikas ramina abu ir taupo bateriją.' },
      { t: 'Skambinu tol, kol prisiskambinsiu: jai svarbu išgirsti balsą', g: 0, p: 'Išsikrausi per valandą ir kartu su visais kitais užkimši tinklą.' },
      { t: 'Laukiu, kol grįš internetas', g: 1, p: 'Gali grįžti po valandos arba po trijų dienų. SMS eina ir be jo.' }] },
    { tipas: 'mitas', pies: 'telefonas112', t: 'Į 112 galima parašyti SMS', tiesa: true, p: 'Galima, bet SMS skirta tiems, kurie negali kalbėti. Žinutė lėtesnė. Gali kalbėti – skambink. Rašai? Tada vardas, tikslus adresas, kas nutiko, ko reikia. Veikia tik su **lietuviška SIM** kortele.' },
    { tipas: 'aiskink', a: 'Radijas su baterijomis', t: 'Per krizę nurodymus skelbia **LRT radijas**. Jam nereikia nei interneto, nei mobiliojo ryšio.\nSusirask savo miesto LRT dažnį ir užrašyk **ant paties radijo**. Neturi radijo? Jis yra automobilyje. Tik garaže variklio nejunk, net atvirais vartais.' },
    { tipas: 'daryk', pies: 'lapelis', a: 'Numeriai ant popieriaus', t: 'Telefonas išsikraus, o su juo – ir visa tavo atmintis. Padaryk lapelį į piniginę.', kas: 'sarasas', v: ['Trijų artimų žmonių numeriai', 'Vienas žmogus kitame mieste', 'Darbo ar vaiko mokyklos numeris', 'Šeimos susitikimo vieta', 'LRT radijo dažnis tavo mieste'] },
    { tipas: 'aiskink', pies: 'baterija', a: 'Kad telefonas gyventų tris dienas', t: 'Skrydžio režimas – tik jei šalia veikia radijas: perspėjimų tada telefonas negauna. Ekranas tamsus. Vaizdo įrašai – kai grįš elektra.\nTikrini **sutartu laiku**, pavyzdžiui, kas tris valandas. Čia ne oficialus nurodymas, o paprasta fizika: daugiausia ryja ekranas ir ryšio paieška.' },
  ],
  siandien: 'Ant popieriaus užrašyk penkis svarbiausius numerius ir įsidėk į piniginę.',
  issinesk: ['**SMS vietoj skambučio** ir sutartas kitas laikas.', '**Radijas + užrašytas LRT dažnis.**', '**Numeriai ant popieriaus** piniginėje.'],
  klausimai: [
    { k: 'Ryšys silpnas. Kaip pranešti artimiesiems, kad viskas gerai?', v: ['Trumpa SMS su laiku, kada vėl parašysi', 'Skambučiu, nes balsas ramina', 'Įrašu socialiniame tinkle', 'Vaizdo skambučiu, kad matytų tave'], kodel: 'Žinutei užtenka akimirkos ryšio.' },
    { k: 'Kam pirmiausia skirta SMS į 112?', v: ['Žmonėms, kurie negali kalbėti', 'Visiems, nes atsako greičiau nei balsu', 'Užsieniečiams, kurie nemoka lietuviškai', 'Tokios Lietuvoje nėra'], kodel: 'Jei gali kalbėti – skambink, taip pagalba atvyks greičiau.' },
    { k: 'Kas per krizę veikia be interneto ir elektros lizdo?', v: ['Radijas su baterijomis', 'Namų maršrutizatorius', 'Išmanusis televizorius', 'Kortelių skaitytuvas'], kodel: 'O jei radijo nėra – pasiklausyk automobilyje.' }],
  s: ['BPC_SMS', 'BEREC', 'LT72_NEGALIA', 'PAGD_ELEKTRA', 'LRT_DAZNIAI'],
},
{
  id: 'krize-6', v: '„Skubiai! Persiųsk visiems!“', min: 5, pies: 'melagiena',
  kabliukas: 'Kaip per 30 sekundžių suprasti, kad tave ką tik panaudojo.',
  zingsniai: [
    { tipas: 'scena', t: 'Šeimos grupėje: „SKUBIAI!!! Pusbrolio žmona dirba ministerijoje – vanduo užnuodytas, valdžia slepia. PERSIŲSK VISIEMS!“', v: [
      { t: 'Nepersiunčiu. Tikrinu oficialiuose puslapiuose', g: 2, p: 'Jei vanduo tikrai užnuodytas, tai skelbs visi: savivaldybė, LRT, perspėjimas telefone. Ne pusbrolio žmona.' },
      { t: 'Persiunčiu su prierašu „gal netiesa, bet dėl viso pikto“', g: 0, p: 'Prierašą perskaitys vienas iš dešimties, o išsigąs visi dešimt. KAM pataria nesidalyti net su prierašu.' },
      { t: 'Bėgu pirkti vandens', g: 0, p: 'Dabar parduotuvėje eilė ir tuščios lentynos. Melagiena ką tik tapo tikrove.' }] },
    { tipas: 'aiskink', pies: 'pozymiai', a: 'Keturi pavojaus signalai', t: '**Skuba:** „kol neištrynė“.\n**Pyktis ar siaubas** jau pirmame sakinyje.\n**Šaltinis – pažįstamo pažįstamas.**\n**Prašymas persiųsti.** Tikroms žinioms tavo pagalbos nereikia.' },
    { tipas: 'mitas', pies: 'melagiena', t: 'Nuotrauka – jau įrodymas', tiesa: false, p: 'Nuotrauka gali būti iš kitos šalies, kitų metų arba nupiešta kompiuterio. Klausk ne „ar tikra?“, o „kur ir kada daryta?“.' },
    { tipas: 'eile', k: 'Gavai baisią žinią. Kokia eilė?', v: ['Sustoti ir pastebėti, ką jauti', 'Pažiūrėti, kas ir kada paskelbė', 'Surasti tą patį dar keliuose šaltiniuose', 'Tik tada spręsti, ar dalintis'], p: 'Pirmas žingsnis atrodo kvailiausias, bet jis svarbiausias: melagienos taiko į širdies plakimą, ne į galvą.' },
    { tipas: 'scena', pies: 'mociuteT', t: 'Močiutė įsitikinusi, kad žinia tikra. Kaip kalbi?', v: [
      { t: '„Išsigandai? Pažiūrėkim kartu, ką rašo LRT“', g: 2, p: 'Taip. Pirma jausmas, tada faktas, ir kartu. Niekas nekeičia nuomonės pažemintas.' },
      { t: '„Močiute, na kaip galima tikėti nesąmonėmis!“', g: 0, p: 'Dabar ji gina ne žinią, o save. Kitą kartą tau nebeparodys.' },
      { t: 'Nieko nesakau, tik tyliai ištrinu žinutę iš jos telefono', g: 1, p: 'Šitos žinutės nebeliks, bet rytoj ateis kita. Atpažinti ji išmoks tik tada, kai patikrinsit kartu.' }] },
  ],
  siandien: 'Paimk paskutinę žinią, kuri tave supykdė, ir rask, kas pirmas ją paskelbė.',
  issinesk: ['**Skuba + siaubas + „persiųsk“** = palygink bent tris skirtingus šaltinius.', '**Nesidalyk net su prierašu** „gal netiesa“.', '**Pirma jausmas, tada faktai.** Ypač su artimais.'],
  klausimai: [
    { k: 'Abejoji žinute, bet bijai, kad tiesa. Ar persiųsti su prierašu „gal netiesa“?', v: ['Ne, nesidalyti visai', 'Taip, dėl viso pikto', 'Taip, bet tik šeimai', 'Taip, jei daug šauktukų'], kodel: 'Prierašas pasimeta, o baimė lieka.' },
    { k: 'Kiek šaltinių verta palyginti?', v: ['Bent tris skirtingus', 'Vieną, jei jis patinka', 'Dešimt komentarų', 'Nė vieno, užtenka nuojautos'], kodel: 'KAM prašo daugiau nei vieno, trys – mūsų atsarga. Ir skirtingų: trys puslapiai, nurašę vienas nuo kito, yra vienas šaltinis.' },
    { k: 'Koks ženklas dažniausiai išduoda melagieną?', v: ['Prašymas skubiai persiųsti visiems', 'Nurodytas autorius, data ir šaltinis', 'Nėra rašybos klaidų', 'Ilgas tekstas be nuotraukų'], kodel: 'Tikra žinia nesirūpina, ar ją persiųsi.' }],
  s: ['KAM_DEZ', 'KAM_LEIDINYS'],
},
{
  id: 'krize-7', v: 'Kaip apie tai kalbėti su vaiku', min: 5, pies: 'vaikasK',
  kabliukas: '„Nebijok“ neveikia. Štai kas veikia.',
  zingsniai: [
    { tipas: 'scena', t: 'Šešiametė prieš miegą: „O jei ateis karas, mes mirsim?“', v: [
      { t: '„Kas tau baisiausia?“ Ir klausausi', g: 2, p: 'Taip. Dažnai baisiausia ne karas, o kad liks viena arba neras meškiuko. Į tai atsakyti gali.' },
      { t: '„Nebijok, nieko tokio niekada nebus“', g: 0, p: 'Vaikas girdi: apie tai kalbėti negalima. Ir bijo toliau, tik jau tyliai.' },
      { t: 'Papasakoju viską, kaip yra, dar ir žemėlapį parodau', g: 0, p: 'Jai šešeri. Atsakyk į tai, ko klausė, ir sustok. Baisių detalių nereikia.' }] },
    { tipas: 'aiskink', a: 'Sakinys, kuris ramina', t: '„**Mes tai aptarėme ir žinome, ką daryti.**“\nVaikui nereikia garantijų. Jam reikia matyti, kad suaugęs turi planą ir nekelia balso.\nIr išjunk foninį televizorių: tą patį sprogimą vaikas palaiko dešimčia skirtingų.' },
    { tipas: 'scena', pies: 'mokykla', t: 'Oro pavojus. Vaikas mokykloje, tu darbe, už penkių kilometrų.', v: [
      { t: 'Lieku saugioje vietoje ir laukiu pranešimo', g: 2, p: 'Sunkiausias teisingas atsakymas visoje programėlėje. Mokykla veda vaikus į priedangą, o tu kelyje liktum be jos.' },
      { t: 'Lekiu pasiimti: su manimi jam bus saugiau nei ten', g: 0, p: 'Suprantu. Bet gatvėje pavojinga tau, o prie mokyklos susidaro kamštis, ir mokytojams tenka rūpintis dar ir tavimi.' },
      { t: 'Skambinu mokytojai, kol galų gale atsiliepia', g: 1, p: 'Ji tuo metu veda trisdešimt vaikų į rūsį ir ragelio nepakels. Parašyk vieną žinutę, atsakys, kai galės.' }] },
    { tipas: 'aiskink', pies: 'kortele', a: 'Vaiko kortelė', t: 'Ant jos **vaiko vardas ir pavardė, tėvų vardai ir telefonai**. Laminuota, kuprinėje ar kišenėje.\nPasimetęs vaikas dažnai pamiršta net savo pavardę. Kortelė – ne.' },
    { tipas: 'daryk', pies: 'vaikasK', a: 'Pratybos kaip žaidimas', t: 'Vieną kartą, šeštadienį, be rimtų veidų.', kas: 'sarasas', v: ['Kas greičiau ras vietą namuose be langų?', 'Vaikas pats susideda savo kuprinėlę (taip, su meškiuku)', 'Išmoksta tavo telefono numerį kaip dainelę', 'Žino, prie kokio medžio susitinkat'] },
  ],
  siandien: 'Paklausk vaiko: „Ką apie tai girdėjai?“ Neturi vaikų – pasiūlyk šį klausimą tiems, kurie turi.',
  issinesk: ['**„Kas tau baisiausia?“** vietoj „nebijok“.', '**Per pavojų vaiko iš mokyklos nevežk.** Ten jį nuves į priedangą.', '**Kortelė su vardais ir numeriais** kuprinėje.'],
  klausimai: [
    { k: 'Vaikas klausia apie karą. Su kuo pradėti?', v: ['Paklausti, kas jam baisiausia, ir išklausyti', 'Pasakyti „nebijok“ ir pakeisti temą', 'Išaiškinti, kas su kuo kariauja ir kodėl', 'Kartu pažiūrėti vakaro žinias'], kodel: 'Atsakai į jo baimę, o ne į savo.' },
    { k: 'Oro pavojus, vaikas mokykloje. Ką darai?', v: ['Lieku saugiai ir laukiu pavojaus pabaigos', 'Važiuoju pasiimti, kol keliai dar tušti', 'Skambinu mokytojai, kol kas nors atsilieps', 'Rašau vaikui, kad bėgtų namo'], kodel: 'Taip pataria LT72: mokykla veda vaikus į saugią vietą, o tu nerizikuoji kelyje.' },
    { k: 'Kas turi būti vaiko kortelėje?', v: ['Vaiko ir tėvų vardai, pavardės, telefonai', 'Vaiko vardas ir klasė, daugiau nieko', 'Namų adresas ir laiptinės kodas', 'Vaiko asmens kodas ir gimimo data'], kodel: 'Kad pareigūnas galėtų paskambinti tau iškart.' }],
  s: ['VAIKAI', 'LT72_KREPSYS', 'LT72_ATSAKYMAI'],
},
{
  id: 'krize-8', v: 'Seneliai, kaimynai ir tu', min: 5, pies: 'kaimynai',
  kabliukas: 'Pirmas pagalbą dažniausiai suteikia ne gelbėtojas, o kaimynas.',
  zingsniai: [
    { tipas: 'scena', t: 'Dingo elektra ir šildymas. Virš tavęs vienas gyvena 82 metų ponas Antanas. Liftas neveikia.', v: [
      { t: 'Užlipu ir pasibeldžiu: „Kaip laikotės?“', g: 2, p: 'Penktas aukštas be lifto jam – tas pats, kas sala. Tau – dvi minutės.' },
      { t: 'Turbūt juo kas nors rūpinasi', g: 0, p: 'Taip galvoja visa laiptinė. Todėl jau antra diena niekas nepasibeldė.' },
      { t: 'Parašau į namo grupę: „Gal kas aplankytų Antaną?“', g: 1, p: 'Pradžia gera, bet Antano toje grupėje nėra. Užlipk.' }] },
    { tipas: 'aiskink', a: 'Pagalbos ratas', t: 'Kiekvienam vyresniam ar sunkiau judančiam žmogui reikia **kelių** padėjėjų, ne vieno. Vienas gali būti išvykęs.\nSutarkit iš anksto: kas užlipa, kas neša vandenį, kas turi raktą.' },
    { tipas: 'daryk', pies: 'vaistai', a: 'Močiutės stalčius', t: 'Kitą kartą, kai lankysiesi, patikrinkit kartu. Prie arbatos ir be revizoriaus veido.', kas: 'sarasas', v: ['Vaistų atsarga savaitei', 'Vaistų sąrašas su dozėmis piniginėje', 'Atsarginės baterijos klausos aparatui', 'Tavo numeris **dideliais skaitmenimis** prie telefono', 'Žibintuvėlis prie lovos, ne spintoje', 'Vandens, kurį ji pati pakelia: mažuose buteliuose'] },
    { tipas: 'mitas', pies: 'zvake', t: 'Dingus elektrai geriausia – žvakės', tiesa: false, p: 'Žvakė, vyresnis žmogus ir užuolaida – prastas derinys. Žibintuvėlis pigesnis už naują butą. Ir jokių kepsninių ar generatorių viduje: smalkės žudo tyliai.' },
    { tipas: 'scena', pies: 'kaimynai', t: 'Reikia eiti į priedangą, o močiutė sako: „Aš niekur neisiu, savo atgyvenau.“', v: [
      { t: '„Man bus ramiau, kai būsi šalia. Padėk su vaikais“', g: 2, p: 'Veikia dažniau nei argumentai. Žmogus, kuris yra reikalingas, pakyla. Nespėjat? Tada kartu į koridorių.' },
      { t: 'Ginčijuosi, kol pagaliau sutiks', g: 0, p: 'Laikas baigsis greičiau nei jos užsispyrimas.' },
      { t: 'Palieku ją', g: 0, p: 'LT72 sako aiškiai: vyresnių žmonių ir vaikų nepalikti vienų.' }] },
  ],
  siandien: 'Sužinok vieno vyresnio kaimyno vardą ir ar jis turi, kam paskambinti. Užteks „laba diena“ laiptinėje.',
  issinesk: ['**Pasibelsk.** Tau tai dvi minutės, jiems – visa pagalba.', '**Keli padėjėjai**, ne vienas. Sutarta iš anksto.', '**Vaistai savaitei ir numeris dideliais skaitmenimis.**'],
  klausimai: [
    { k: 'Kodėl vyresniam žmogui reikia kelių padėjėjų?', v: ['Vienas gali būti nepasiekiamas', 'Įstatymas reikalauja bent dviejų', 'Vienas nepaneš močiutės laiptais', 'Kad niekas nesijaustų skolingas'], kodel: 'Jei tas vienintelis išvykęs, pagalbos nebėra.' },
    { k: 'Kuriam laikui turėti vaistų atsargą namuose?', v: ['Savaitei', 'Vienai dienai', 'Metams', 'Atsargos nereikia'], kodel: 'Vaistinė gali neveikti taip pat kaip ir parduotuvė.' },
    { k: 'Kuo šviesti dingus elektrai?', v: ['Žibintuvėliu', 'Žvakėmis', 'Kepsnine', 'Dujine virykle'], kodel: 'Žvakės sukelia gaisrus, o liepsna viduje – dar ir smalkes.' }],
  s: ['LT72_NEGALIA', 'PAGD_ELEKTRA', 'LT72_ORO'],
},
];

export const situacijos = [
{
  id: 'krize-s1', v: 'Sirena prekybos centre', pamoka: 'krize-2', pies: 'prekybos', kabliukas: 'Stiklinis stogas, šimtai žmonių ir tu su ledais rankoje.',
  mazgai: {
    pradzia: { t: 'Visi telefonai suriaumoja vienu metu: oro pavojus, raudona. Virš galvos stiklinis stogas. Žmonės pradeda bėgti prie išėjimo.', v: [
      { t: 'Traukiuosi nuo stiklo ir ieškau geltono ženklo ar darbuotojo', i: 'zenklas' }, { t: 'Bėgu su visais prie durų', i: 'srautas' }, { t: 'Einu gilyn į parduotuvę, toliau nuo langų', i: 'giluma' }] },
    srautas: { t: 'Prie durų spūstis. Kažkas pargriūva. Tave stumia.', v: [{ t: 'Traukiuosi į šoną, prie sienos, ir einu į parduotuvės gilumą', i: 'giluma' }, { t: 'Stumiuosi stipriau', i: 'bloga' }] },
    zenklas: { t: 'Apsaugininkas rodo: „Požeminė aikštelė – priedanga!“ Prie lifto laukia žmonės.', v: [{ t: 'Einu laiptais', i: 'apacia' }, { t: 'Laukiu lifto', i: 'liftas' }] },
    liftas: { t: 'Šviesos sumirksi. Liftas sustoja tarp aukštų.', v: [{ t: 'Spaudžiu pagalbos mygtuką, atsisėdu, taupau telefoną', i: 'vidutine' }] },
    giluma: { t: 'Sandėliukas be langų už drabužių parduotuvės. Pardavėja: „Lįskit čia!“', v: [{ t: 'Lendu ir pasiimu pasimetusį berniuką', i: 'apacia' }, { t: 'Grįžtu pasižiūrėti, kas vyksta', i: 'bloga2' }] },
    apacia: { t: 'Dešimt minučių tylu. Šalia tavęs – pasimetęs berniukas. Telefone: „Geltona.“ Dalis žmonių jau eina lauk.', v: [{ t: 'Lieku, kol bus balta', i: 'gera' }, { t: 'Einu, juk jau geltona', i: 'vidutine2' }] },
    gera: { pabaiga: 'gera', t: 'Po dvidešimties minučių – balta. Berniuko mama ateina verkdama. Ledai, deja, neišgyveno.', kodel: 'Toliau nuo stiklo ir spūsties, be lifto ir laukan tik po baltos.' },
    vidutine: { pabaiga: 'vidutine', t: 'Keturiasdešimt minučių tamsoje su trimis nepažįstamais ir vienu garsiai kvėpuojančiu. Paskui balta, elektra ir labai skubus išlipimas.', kodel: 'Liftas per pavojų gali tapti spąstais. Laiptai – ne.' },
    bloga: { pabaiga: 'bloga', t: 'Tave pargriauna. Ranka lūžo dar prieš bet kokį pavojų iš oro.', kodel: 'Dažnai žaloja ne pats pavojus, o minia ir stiklas. Eik ten, kur mažiau žmonių ir nėra langų.' },
    vidutine2: { pabaiga: 'vidutine', t: 'Pusiaukelėje telefonas suriaumoja vėl: raudona. Leidiesi atgal laiptais, širdis gerklėje. Po pusvalandžio – balta.', kodel: 'Geltona po raudonos reiškia „dar ne viskas“. Lauk baltos.' },
    bloga2: { pabaiga: 'bloga', t: 'Kai grįžti, prie durų jau stiklų šukės ir spūstis. Atgal į sandėliuką nebeprasibrauni.', kodel: 'Saugią vietą turėjai. Smalsumas ją atidavė kitam.' },
  },
},
{
  id: 'krize-s2', v: 'Antra diena be elektros', pamoka: 'krize-3', pies: 'tamsu', kabliukas: 'Sausis, −12 °C, telefone 18 procentų.',
  mazgai: {
    pradzia: { t: 'Elektros nėra jau parą. Namie 13 laipsnių. Telefone 18 %. Šaldytuve mėsa, kieme kepsninė.', v: [
      { t: 'Visi į vieną kambarį, šilti sluoksniai, kiti kambariai uždaryti', i: 'kambarys' }, { t: 'Nešu kepsninę į virtuvę, ir šilta, ir pavalgysim', i: 'kepsnine' }, { t: 'Naršau telefone, kada įjungs elektrą', i: 'issikrove' }] },
    kepsnine: { t: 'Šilta. Po pusvalandžio skauda galvą, vaikui bloga, visi keistai mieguisti.', v: [{ t: 'Visi laukan ir 112', i: 'vidutine' }, { t: 'Praveriu langelį ir prigulu', i: 'bloga' }] },
    kambarys: { t: 'Geriau. Dabar informacija. 18 % baterijos.', v: [{ t: 'Klausau radijo automobilyje, telefoną laikau skrydžio režimu', i: 'radijas' }, { t: 'Naršau naujienas, kol yra ryšio', i: 'issikrove' }] },
    issikrove: { t: 'Po valandos ekranas juodas. Mamos numerio mintinai nemoki.', v: [{ t: 'Einu pas kaimynus: gal turi radiją ir kroviklį', i: 'vidutine3' }, { t: 'Sėdžiu tamsoje', i: 'bloga2' }] },
    radijas: { t: 'Radijas: „Mokykloje įrengtas šildymo punktas. Karštas maistas, galima įsikrauti.“ Virš tavęs gyvena vieniša kaimynė.', v: [
      { t: 'Pakeliui pasibeldžiu ir einam kartu', i: 'gera' }, { t: 'Einu iškart, kol yra vietos', i: 'vidutine2' }] },
    gera: { pabaiga: 'gera', t: 'Kaimynė neturėjo nei radijo, nei šildymo ir apie punktą nežinojo. Dabar ji tau kepa pyragus kiekvieną ketvirtadienį.', kodel: 'Viena šilta patalpa, taupoma baterija, radijas. Ir vienas pasibeldimas.' },
    vidutine: { pabaiga: 'vidutine', t: 'Gydytojas sako, kad dar valanda, ir kalbėtumėt kitaip. Kitą dieną nusiperki smalkių daviklį.', kodel: 'Kepsninė viduje – smalkės. Galvą skauda visiems iškart? Laukan. Tą ir padarei.' },
    vidutine2: { pabaiga: 'vidutine', t: 'Tau šilta. Kaimynę rado gelbėtojai kitą rytą, sušalusią, bet gyvą.', kodel: 'Tau viskas pavyko. Trūko dviejų minučių ir vieno pasibeldimo.' },
    bloga: { pabaiga: 'bloga', t: 'Jus randa kaimynas. Ligoninėje visą šeimą gydo nuo apsinuodijimo smalkėmis.', kodel: 'Kepsninė viduje – niekada, net su pravertu langu. Galvos skausmas visiems iškart reiškia: laukan.' },
    bloga2: { pabaiga: 'bloga', t: 'Trečią dieną sužinai, kad mokykloje už kampo visą laiką buvo šilta.', kodel: 'Be radijo ir be žmonių nieko nežinai. Kaimynas – irgi informacijos šaltinis.' },
    vidutine3: { pabaiga: 'vidutine', t: 'Kaimynas turi radiją ir automobilinį kroviklį. Tu turi arbatos. Neblogi mainai. Mamai paskambini tik po keturių valandų, kai ji jau apskambinusi visas ligonines.', kodel: 'Žmonės – irgi atsargos. Bet numeriai ant popieriaus būtų sutaupę mamai pusę vakaro.' },
  },
},
{
  id: 'krize-s3', v: '„Vanduo užnuodytas!“', pamoka: 'krize-6', pies: 'melagiena', kabliukas: 'Grupėje 47 žinutės, kaimynas jau stovi eilėje prie „Maximos“.',
  mazgai: {
    pradzia: { t: 'Namo grupėje: „Vanduo UŽNUODYTAS, mano draugė ligoninėje dirba!!!“ Prisegta juodo vandens nuotrauka.', v: [
      { t: 'Nieko nepersiunčiu, ieškau savivaldybės ir vandens įmonės pranešimų', i: 'tikrina' }, { t: 'Persiunčiu mamai, tegul nusiperka vandens', i: 'mama' }, { t: 'Parašau grupėje: „Nesąmonė, negąsdinkit žmonių“', i: 'vidutine3' }] },
    mama: { t: 'Mama persiuntė savo klasei, klasė – savo vaikams. Po dešimties minučių žinutė grįžta tau iš viršininko.', v: [{ t: 'Rašau visiems: „Persiunčiau nepatikrinus. Tikrinu“', i: 'tikrina' }, { t: 'Tyliu, gal nepastebės', i: 'bloga' }] },
    tikrina: { t: 'Vandens įmonė: „Gatvėje trūko vamzdis, vanduo gali būti rudas, iki 18 val. negerkite.“ Apie nuodus – nė žodžio.', v: [
      { t: 'Grupėje įdedu oficialią nuorodą ir vieną ramų sakinį', i: 'gera' }, { t: 'Parašau: „Na jūs ir avys“', i: 'vidutine' }, { t: 'Žinau tiesą, man užtenka', i: 'vidutine2' }] },
    gera: { pabaiga: 'gera', t: '„Ačiū, jau buvom bekraunantys vaikus į mašiną“, – parašo kaimynė iš antro aukšto.', kodel: 'Ne tik patikrinai, bet ir ramiai pasidalinai tikru šaltiniu. Tai užgesina greičiau nei ginčas.' },
    vidutine: { pabaiga: 'vidutine', t: 'Tiesa tavo pusėje. Ir niekas nebeskaito, nes visi pyksta ant tavęs.', kodel: 'Faktas su įžeidimu nustoja būti faktu. Žmonės gina ne žinutę, o save.' },
    vidutine2: { pabaiga: 'vidutine', t: 'Tau ramu, o kaimynai pusę nakties stovi eilėje prie degalinės.', kodel: 'Vienas sakinys su nuoroda būtų sutaupęs dešimčiai žmonių vakarą.' },
    bloga: { pabaiga: 'bloga', t: 'Vakare parduotuvėse nebėra vandens. Bendradarbis klausia: „Tai čia tu pradėjai?“', kodel: 'Melagiena plinta per žmones, kurie nori gero. Sustabdyti ją gali paprastas „klydau“.' },
    vidutine3: { pabaiga: 'vidutine', t: 'Grupėje prasideda karas. O vakare vandens įmonė praneša: trūko vamzdis, iki 18 val. vandens negerkit. Trupinys tiesos ten buvo.', kodel: '„Nesąmonė“ nepatikrinus – irgi tik spėjimas. Dvi minutės savivaldybės puslapyje, ir jau turi ką pasakyti.' },
  },
},
{
  id: 'krize-s4', v: 'Viena valanda susikrauti', pamoka: 'krize-4', pies: 'evakuacija', kabliukas: 'Tu, brolis su mašina, katė ir ketvirtis bako.',
  mazgai: {
    pradzia: { t: 'Pranešimas: evakuotis per valandą, vykti nurodytu keliu. Brolis turi mašiną. Katė po lova.', v: [
      { t: 'Kuprinė, dokumentai, vaistai, katė į narvą', i: 'isjungia' }, { t: 'Pirma į degalinę', i: 'degaline' }, { t: 'Griebiu kuprinę, katę ir bėgam: nėra kada gaišti', i: 'nesustabdyta' }] },
    degaline: { t: 'Eilė – keturiasdešimt mašinų. Praėjo pusvalandis.', v: [{ t: 'Išvažiuoju iš eilės, imu tik būtina ir važiuojam', i: 'kelias' }, { t: 'Laukiu, jau tuoj', i: 'bloga' }] },
    isjungia: { t: 'Viskas prie durų. Brolis pypsina.', v: [{ t: 'Elektra, dujos, vanduo, langai, durys', i: 'kelias' }, { t: 'Bėgu, nėra kada', i: 'nesustabdyta' }] },
    nesustabdyta: { t: 'Jau kelyje prisimeni: ant viryklės liko puodas.', v: [{ t: 'Skambinu kaimynui, kuris dar neišvažiavo', i: 'vidutine' }, { t: 'Tikiuosi geriausio', i: 'bloga2' }] },
    kelias: { t: 'Pagrindinis nurodytas kelias juda lėtai. Navigacija siūlo miško keliuką: „22 minutėm greičiau“.', v: [{ t: 'Lieku nurodytame kelyje', i: 'punktas' }, { t: 'Pasuku', i: 'miskas' }] },
    miskas: { t: 'Po dešimties kilometrų – užtvara ir kareivis. Apsisukti nėra kur.', v: [{ t: 'Rankos matomos, ramiai darau, ką sako', i: 'vidutine2' }] },
    punktas: { t: 'Priėmimo punkte prašo dokumentų ir klausia, ar visi čia. Mamos telefonas tyli.', v: [{ t: 'Važiuojam pas tetą, taip buvom sutarę', i: 'gera' }, { t: 'Grįžtu jos ieškoti', i: 'bloga3' }] },
    gera: { pabaiga: 'gera', t: 'Mama jau pas tetą, geria arbatą ir bara, kad ilgai užtrukot. Katė įsižeidusi, bet sveika.', kodel: 'Susitarta vieta sutaupė jums naktį paieškų. Pusė evakuacijos padaroma per vakarienę prieš pusę metų.' },
    vidutine: { pabaiga: 'vidutine', t: 'Kaimynas atsiunčia nuotrauką: puodas juodas, butas sveikas. Atsikvepi pirmą kartą per valandą.', kodel: 'Pasisekė, kad kaimynas dar neišvažiavo. Sąrašas prie durų nuobodus, bet jam sėkmės nereikia.' },
    bloga: { pabaiga: 'bloga', t: 'Kol pasieki pompą, nurodytas kelias jau uždarytas. Bakas pilnas, važiuoti nebėra kur.', kodel: 'Laikas čia brangiausias. Baką laikyk bent pusiau pilną visada, ne tada.' },
    bloga2: { pabaiga: 'bloga', t: 'Jūs saugūs. Butas – nebe.', kodel: 'Penki veiksmai prieš uždarant duris trunka dvi minutes. Priklijuok sąrašą prie skydinės.' },
    vidutine2: { pabaiga: 'vidutine', t: 'Patikrina dokumentus, palydi atgal į pagrindinį kelią. „Dvidešimt dvi minutės greičiau“ kainavo dvi valandas.', kodel: 'Navigacija nežino, kas užminuota, uždaryta ar užimta. Nurodytas kelias – žino.' },
    bloga3: { pabaiga: 'bloga', t: 'Prie namų tuščia. Mama jau dvi valandos pas tetą. Dabar ieško tavęs.', kodel: 'Buvot sutarę vietą. Susitarimas veikia tik tada, kai jo laikosi visi.' },
  },
},
];
