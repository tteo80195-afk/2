// „Paaiškink draugui“: po vientiso kelio. Draugas klausia, žmogus atsako savo žodžiais, tada lygina su pavyzdžiu.
// `t` – pavyzdys tik iš to, ko kelias mokė; `m` – ką verta paminėti: [mintis, kelinta pamoka].
export const PAAISKINK = {
  lastele: [
    { k: 'Suvalgiau bandelę ir užlipau į penktą aukštą. Kaip bandelė virto žingsniais?',
      t: 'Bandelėje yra cukraus, ir jis patenka į kraują. **Insulinas** duoda ženklą, ir ląstelės cukrų įsileidžia. Deguonį atveža **eritrocitai**. Raumens **mitochondrijos** iš cukraus ir deguonies pagamina **ATP** – monetas, kuriomis raumuo moka už darbą. O kada trauktis, jam pasako nervas.',
      m: [['Mitochondrijos iš cukraus ir deguonies gamina ATP', 2], ['Nervas pasako raumeniui, kada trauktis', 5], ['Deguonį atveža eritrocitai', 6], ['Insulinas įleidžia cukrų į ląsteles', 8]] },
    { k: 'Sako, kartais užtenka vienos kitos raidės DNR. Ką raidė gali pakeisti?',
      t: 'DNR – knyga iš keturių raidžių, o **genas** joje – vienas receptas. Nuo recepto nurašoma kopija, **RNR**. Ribosoma ją skaito po tris raides ir veria karoliukus. Kita raidė – kartais kitas karoliukas, tada kita baltymo **forma**, ir savo darbo jis gali nebedirbti. Bet dažniausiai nepasikeičia nieko.',
      m: [['Genas – receptas DNR knygoje', 3], ['Pirma nurašoma RNR kopija', 4], ['Trys raidės – vienas karoliukas', 4], ['Baltymo forma lemia jo darbą', 4], ['Dažniausiai mutacija nieko nekeičia', 11]] },
    { k: 'Nuo gripo skiepija, o antibiotikų nuo slogos gydytoja nedavė. Kodėl?',
      t: '**Skiepas** parodo imunitetui ligos ženklą be tikros ligos. Lieka **atminties ląstelių**, ir kitą kartą jos puola iškart. Antibiotikas nieko nemoko: jis veikia bakterijas. Sloga – **viruso** darbas, tad čia jis bejėgis. O gersi be reikalo – išgyvens **atspariausios** bakterijos, ir jų padaugės.',
      m: [['Skiepas parodo ženklą be tikros ligos', 7], ['Lieka atminties ląstelių', 7], ['Antibiotikai virusų neveikia', 11], ['Be reikalo geriant daugėja atsparių bakterijų', 11]] },
  ],
  valstybe: [
    { k: 'Priėmė įstatymą, kuris man nepatinka. Ką aš galiu, juk mažas žmogus?',
      t: 'Valstybė priklauso **Tautai**, taigi ir tau. Įstatymus priima **Seimas**, o Prezidentas turi dešimt dienų pasirašyti arba grąžinti. Tau niekas nedraudžia kritikuoti, rašyti savo Seimo nariui ar teikti peticiją. Susirinkus **50 tūkstančių** parašų, jūsų projektą Seimas privalo svarstyti. O kas ketverius metus – balsuoji.',
      m: [['Valstybė priklauso Tautai (2 str.)', 1], ['Kritikuoti ir teikti peticiją galima bet kada (33 str.)', 1], ['Įstatymus priima Seimas, renkamas ketveriems metams', 3], ['50 tūkstančių parašų – ir Seimas privalo svarstyti (68 str.)', 4], ['Prezidentas per 10 dienų pasirašo arba grąžina (71 str.)', 5]] },
    { k: 'Žibintas nedega, įstaiga mėnesį tyli, o šeimininkas negrąžina užstato. Viską rašyti Prezidentui?',
      t: 'Ne, jis daro tik tai, kas jam **pavesta**. Žibintas – **savivaldybės** reikalas. Kai valdininkas vilkina ir tyli, yra **Seimo kontrolieriai**. O ginčą dėl pinigų, jei gražiuoju nepavyksta, sprendžia **teismas**. Trys bėdos, trys adresai.',
      m: [['Prezidentas daro tik tai, kas pavesta (77 str.)', 5], ['Įstaiga tyli – Seimo kontrolieriai (73 str.)', 6], ['Žibintai – savivaldybė', 7], ['Teisingumą vykdo tik teismai (109 str.)', 8]] },
    { k: 'O kas prižiūri valdžią, jei ji pati rašo taisykles?',
      t: 'Pirma, galia padalyta: Seimas nusprendžia, **Vyriausybė** vykdo, teismai sprendžia ginčus. Antra, virš visų – **Konstitucija**. Įstatymas, kuris jai prieštarauja, negalioja, o tikrina tai **Konstitucinis Teismas**. Suabejojo teisėjas – stabdo bylą ir klausia jo. O pačią Konstituciją pakeisti sunku tyčia: du balsavimai, tarp jų bent trys mėnesiai, ir abu kartus – du trečdaliai.',
      m: [['Seimas nusprendžia, Vyriausybė vykdo (94 str.)', 6], ['Konstitucijai prieštaraujantis įstatymas negalioja (7 str.)', 2], ['Konstituciją pakeisti sunku tyčia', 2], ['Tai tikrina Konstitucinis Teismas (102 str.)', 8], ['Teisėjas gali sustabdyti bylą ir paklausti (110 str.)', 8]] },
  ],
};
