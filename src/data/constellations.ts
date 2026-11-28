import { ConstellationId, ConstellationInfo, Language } from '../types/astronomy';

export const ZODIAC_CONSTELLATIONS: ConstellationInfo[] = [
  {
    id: 'aries',
    order: 1,
    nameRo: 'Berbec',
    nameEn: 'Aries',
    nameLatin: 'Aries',
    symbol: '♈',
    startLonJ2000: 28.69,
    endLonJ2000: 53.42,
    sunDatesLabelRo: '19 Apr – 13 Mai',
    sunDatesLabelEn: 'Apr 19 – May 13',
    brightestStar: 'Hamal (Alpha Arietis)',
    brightestStarMag: 2.0,
    siderealThemeRo: 'Inițiativă primordială, claritate și impuls solar ascendent.',
    siderealThemeEn: 'Primordial initiative, clarity, and ascending solar momentum.',
    mythologyRo:
      'În mitologia greacă, reprezintă berbecul cu Lâna de Aur (Chrysomallos) care i-a salvat pe Phrixus și Helle, devenind apoi ținta expediției Argonauților.',
    mythologyEn:
      'In Greek myth, Aries represents the winged ram with the Golden Fleece (Chrysomallos) that rescued Phrixus and Helle before becoming the prize of the Argonauts.',
    primaryStars: [
      { name: 'Hamal', bayer: 'α Arietis', mag: 2.0, noteRo: 'Gigantă portocalie K2 · 66 a.l.', noteEn: 'K2 orange giant · 66 ly' },
      { name: 'Sheratan', bayer: 'β Arietis', mag: 2.64, noteRo: 'Stea binară albă · 60 a.l.', noteEn: 'White spectroscopic binary · 60 ly' },
      { name: 'Mesarthim', bayer: 'γ Arietis', mag: 3.88, noteRo: 'Pereche dublă alb-albăstruie', noteEn: 'Classic white double star' }
    ],
    astronomicalNotesRo:
      'Constelație compactă de emisferă nordică; acum aproximativ 2.000 de ani găzduia punctul vernal, care între timp a alunecat prin precesie în Pești.',
    astronomicalNotesEn:
      'A compact northern constellation that hosted the vernal equinox point roughly 2,000 years ago before axial precession shifted it into Pisces.',
    stars: [
      { x: -4.5, y: 1.8, mag: 2.0, label: 'Hamal' },
      { x: -1.8, y: 0.9, mag: 2.6, label: 'Sheratan' },
      { x: 0.4, y: -0.2, mag: 3.9, label: 'Mesarthim' },
      { x: 3.8, y: -1.1, mag: 4.3 }
    ],
    edges: [[0, 1], [1, 2], [2, 3]]
  },
  {
    id: 'taurus',
    order: 2,
    nameRo: 'Taur',
    nameEn: 'Taurus',
    nameLatin: 'Taurus',
    symbol: '♉',
    startLonJ2000: 53.42,
    endLonJ2000: 90.14,
    sunDatesLabelRo: '14 Mai – 21 Iun',
    sunDatesLabelEn: 'May 14 – Jun 21',
    brightestStar: 'Aldebaran (Alpha Tauri)',
    brightestStarMag: 0.86,
    siderealThemeRo: 'Stabilitate materială, memorie stelară și răbdare constructivă.',
    siderealThemeEn: 'Grounded stability, stellar memory, and constructive patience.',
    mythologyRo:
      'Asociat atât cu Taurul Ceresc din epopeea lui Ghilgameș, cât și cu forma luată de Zeus pentru a o purta pe Europa peste mare spre Creta.',
    mythologyEn:
      'Linked to the Bull of Heaven in the Epic of Gilgamesh and to the white bull form Zeus assumed to carry Europa across the sea to Crete.',
    primaryStars: [
      { name: 'Aldebaran', bayer: 'α Tauri', mag: 0.86, noteRo: 'Gigantă roșie „Ochiul Taurului” · 65 a.l.', noteEn: 'Red giant "Eye of the Bull" · 65 ly' },
      { name: 'Elnath', bayer: 'β Tauri', mag: 1.65, noteRo: 'Gigantă albastră B7 · 134 a.l.', noteEn: 'B7 blue giant · 134 ly' },
      { name: 'Alcyone', bayer: 'η Tauri', mag: 2.87, noteRo: 'Cea mai strălucitoare din Pleiade (M45)', noteEn: 'Brightest star of the Pleiades (M45)' }
    ],
    astronomicalNotesRo:
      'Conține roiurile deschise Pleiadele (M45) și Hiadele, precum și Nebuloasa Crabului (M1), vestigiul supernovei din anul 1054.',
    astronomicalNotesEn:
      'Home to the Pleiades (M45) and Hyades open star clusters, as well as the Crab Nebula (M1), remnant of the 1054 AD supernova.',
    stars: [
      { x: -6.0, y: 4.5, mag: 2.9, label: 'Pleiades' },
      { x: -1.2, y: -1.8, mag: 0.86, label: 'Aldebaran' },
      { x: -2.6, y: -2.3, mag: 3.4 },
      { x: -3.2, y: -0.6, mag: 3.6 },
      { x: 5.4, y: 3.1, mag: 1.65, label: 'Elnath' },
      { x: 4.8, y: -1.5, mag: 3.0 }
    ],
    edges: [[1, 2], [2, 3], [1, 4], [2, 5]]
  },
  {
    id: 'gemini',
    order: 3,
    nameRo: 'Gemeni',
    nameEn: 'Gemini',
    nameLatin: 'Gemini',
    symbol: '♊',
    startLonJ2000: 90.14,
    endLonJ2000: 117.99,
    sunDatesLabelRo: '21 Iun – 20 Iul',
    sunDatesLabelEn: 'Jun 21 – Jul 20',
    brightestStar: 'Pollux (Beta Geminorum)',
    brightestStarMag: 1.14,
    siderealThemeRo: 'Dualitate coerentă, schimb intelectual și conexiune între observatori.',
    siderealThemeEn: 'Coherent duality, intellectual exchange, and bridge-building.',
    mythologyRo:
      'Îi celebrează pe frații gemeni Dioscuri — Castor (muritor) și Pollux (nemuritor) — protectori ai navigatorilor, reuniți pe cer prin devotamentul lor frățesc.',
    mythologyEn:
      'Honors the twin Dioscuri brothers, Castor and Pollux, patrons of sailors whom Zeus placed together among the stars in tribute to their brotherhood.',
    primaryStars: [
      { name: 'Pollux', bayer: 'β Geminorum', mag: 1.14, noteRo: 'Gigantă portocalie cu exoplanetă · 34 a.l.', noteEn: 'Orange giant with exoplanet · 34 ly' },
      { name: 'Castor', bayer: 'α Geminorum', mag: 1.58, noteRo: 'Sistem sextuplu celebru · 51 a.l.', noteEn: 'Six-star hierarchical system · 51 ly' },
      { name: 'Alhena', bayer: 'γ Geminorum', mag: 1.93, noteRo: 'Subgigantă albă · 109 a.l.', noteEn: 'White subgiant · 109 ly' }
    ],
    astronomicalNotesRo:
      'Adăpostește radiantul ploii de meteori Geminidele (decembrie) și stelele strălucitoare Castor și Pollux.',
    astronomicalNotesEn:
      'Hosts the radiant of the December Geminid meteor shower and the bright twin stars Castor and Pollux.',
    stars: [
      { x: -3.2, y: 6.2, mag: 1.58, label: 'Castor' },
      { x: 0.8, y: 5.5, mag: 1.14, label: 'Pollux' },
      { x: -4.1, y: 1.4, mag: 3.0 },
      { x: 1.5, y: 1.0, mag: 3.5 },
      { x: -4.8, y: -3.4, mag: 1.9, label: 'Alhena' },
      { x: 2.2, y: -3.8, mag: 2.9 }
    ],
    edges: [[0, 2], [2, 4], [1, 3], [3, 5], [2, 3]]
  },
  {
    id: 'cancer',
    order: 4,
    nameRo: 'Rac',
    nameEn: 'Cancer',
    nameLatin: 'Cancer',
    symbol: '♋',
    startLonJ2000: 117.99,
    endLonJ2000: 138.04,
    sunDatesLabelRo: '20 Iul – 10 Aug',
    sunDatesLabelEn: 'Jul 20 – Aug 10',
    brightestStar: 'Tarf (Beta Cancri)',
    brightestStarMag: 3.52,
    siderealThemeRo: 'Protecție interioară, sensibilitate ciclică și retragere fertilă.',
    siderealThemeEn: 'Inner shelter, cyclical sensitivity, and quiet renewal.',
    mythologyRo:
      'Racul Karkinos, trimis de Hera să-l distragă pe Heracle în lupta cu Hidra din Lerna; pentru devotamentul său modest, a fost așezat printre stele.',
    mythologyEn:
      'Represents Karkinos, the crab sent by Hera to distract Heracles during his battle with the Lernaean Hydra, honored in the sky for its loyalty.',
    primaryStars: [
      { name: 'Tarf', bayer: 'β Cancri', mag: 3.52, noteRo: 'Gigantă portocalie K4 · 290 a.l.', noteEn: 'K4 orange giant · 290 ly' },
      { name: 'Asellus Australis', bayer: 'δ Cancri', mag: 3.94, noteRo: 'Lângă roiul Stupul (M44)', noteEn: 'Flanking the Beehive Cluster (M44)' },
      { name: 'Acubens', bayer: 'α Cancri', mag: 4.25, noteRo: 'Sistem multiplu alb · 174 a.l.', noteEn: 'Multiple star system · 174 ly' }
    ],
    astronomicalNotesRo:
      'Cea mai discretă constelație a zodiacului cu ochiul liber, dar faimoasă pentru roiul deschis Praesepe (M44 / Stupul).',
    astronomicalNotesEn:
      'The faintest zodiacal constellation to the unaided eye, yet famous for the Beehive Cluster (M44 / Praesepe).',
    stars: [
      { x: -1.5, y: 4.2, mag: 4.0 },
      { x: -0.2, y: 1.2, mag: 3.9, label: 'M44' },
      { x: -2.9, y: -2.8, mag: 3.5, label: 'Tarf' },
      { x: 2.5, y: -2.4, mag: 4.2, label: 'Acubens' }
    ],
    edges: [[0, 1], [1, 2], [1, 3]]
  },
  {
    id: 'leo',
    order: 5,
    nameRo: 'Leu',
    nameEn: 'Leo',
    nameLatin: 'Leo',
    symbol: '♌',
    startLonJ2000: 138.04,
    endLonJ2000: 173.85,
    sunDatesLabelRo: '10 Aug – 16 Sep',
    sunDatesLabelEn: 'Aug 10 – Sep 16',
    brightestStar: 'Regulus (Alpha Leonis)',
    brightestStarMag: 1.35,
    siderealThemeRo: 'Radiație regală, suveranitate creativă și claritate solară.',
    siderealThemeEn: 'Radiant authority, creative sovereignty, and solar clarity.',
    mythologyRo:
      'Leul din Nemeea, fiara invulnerabilă învinsă de Heracle în prima sa muncă; pentru mesopotamieni și greci, steaua sa centrală marca puterea regală a verii.',
    mythologyEn:
      'Represents the Nemean Lion defeated by Heracles in his first labor; in Babylonian and Greek lore its heart star signified royal solar sovereignty.',
    primaryStars: [
      { name: 'Regulus', bayer: 'α Leonis', mag: 1.35, noteRo: '„Inima Leului” · la 0,46° de ecliptică', noteEn: '"Heart of the Lion" · 0.46° from ecliptic' },
      { name: 'Algieba', bayer: 'γ Leonis', mag: 2.01, noteRo: 'Stea binară aurie strălucitoare', noteEn: 'Bright golden binary pair' },
      { name: 'Denebola', bayer: 'β Leonis', mag: 2.14, noteRo: 'Stea albă cu disc de praf · 36 a.l.', noteEn: 'White main-sequence star · 36 ly' }
    ],
    astronomicalNotesRo:
      'Steaua Regulus se află la doar 0,46° de ecliptică, fiind frecvent ocultată de Lună și planete; găzduiește radiantul Leonidelor.',
    astronomicalNotesEn:
      'Its brightest star Regulus lies just 0.46° from the ecliptic and is frequently occulted by the Moon; hosts the Leonid meteor radiant.',
    stars: [
      { x: -5.2, y: 5.5, mag: 2.0, label: 'Algieba' },
      { x: -6.4, y: 2.8, mag: 3.4 },
      { x: -3.2, y: 0.4, mag: 1.35, label: 'Regulus' },
      { x: 1.8, y: 1.6, mag: 2.5 },
      { x: 5.8, y: 0.2, mag: 2.14, label: 'Denebola' },
      { x: 1.2, y: -1.8, mag: 3.3 }
    ],
    edges: [[0, 1], [1, 2], [2, 5], [5, 4], [4, 3], [3, 0]]
  },
  {
    id: 'virgo',
    order: 6,
    nameRo: 'Fecioară',
    nameEn: 'Virgo',
    nameLatin: 'Virgo',
    symbol: '♍',
    startLonJ2000: 173.85,
    endLonJ2000: 217.81,
    sunDatesLabelRo: '16 Sep – 30 Oct',
    sunDatesLabelEn: 'Sep 16 – Oct 30',
    brightestStar: 'Spica (Alpha Virginis)',
    brightestStarMag: 0.97,
    siderealThemeRo: 'Analiză fină, ordine cosmică și recoltă empirică.',
    siderealThemeEn: 'Precise discernment, cosmic order, and empirical harvest.',
    mythologyRo:
      'Identificată cu Astraea, zeița justiției și a inocenței care a părăsit Pământul la finalul Epocii de Aur, dar și cu Demetra/Persefona purtând spicul de grâu al recoltei.',
    mythologyEn:
      'Identified with Astraea, goddess of justice who ascended to the sky at the end of the Golden Age, and with Demeter holding the wheat sheaf of harvest.',
    primaryStars: [
      { name: 'Spica', bayer: 'α Virginis', mag: 0.97, noteRo: 'Binară albastră masivă · 250 a.l.', noteEn: 'Massive blue binary · 250 ly' },
      { name: 'Porrima', bayer: 'γ Virginis', mag: 2.74, noteRo: 'Binară galben-albă cu orbită de 169 ani', noteEn: '169-yr yellow-white binary' },
      { name: 'Vindemiatrix', bayer: 'ε Virginis', mag: 2.83, noteRo: '„Culegătoarea de vii” · gigantă galbenă', noteEn: '"Grape Gatherer" · yellow giant' }
    ],
    astronomicalNotesRo:
      'Cea mai întinsă constelație a zodiacului (Soarele o traversează ~44 de zile). Conține super-roiul de galaxii Virgo și quasarul 3C 273.',
    astronomicalNotesEn:
      'The largest zodiacal constellation (the Sun crosses it in ~44 days). Contains the Virgo Galaxy Supercluster and quasar 3C 273.',
    stars: [
      { x: -7.5, y: 4.5, mag: 2.8, label: 'Vindemiatrix' },
      { x: -4.2, y: 1.2, mag: 2.7, label: 'Porrima' },
      { x: -0.4, y: -2.0, mag: 0.97, label: 'Spica' },
      { x: 4.5, y: 0.8, mag: 3.3 },
      { x: 7.4, y: 2.6, mag: 3.6 }
    ],
    edges: [[0, 1], [1, 2], [1, 3], [3, 4]]
  },
  {
    id: 'libra',
    order: 7,
    nameRo: 'Balanță',
    nameEn: 'Libra',
    nameLatin: 'Libra',
    symbol: '♎',
    startLonJ2000: 217.81,
    endLonJ2000: 241.04,
    sunDatesLabelRo: '30 Oct – 23 Nov',
    sunDatesLabelEn: 'Oct 30 – Nov 23',
    brightestStar: 'Zubeneschamali (Beta Librae)',
    brightestStarMag: 2.61,
    siderealThemeRo: 'Echilibru dinamic, măsură etică și armonie relațională.',
    siderealThemeEn: 'Dynamic equilibrium, ethical measure, and relational harmony.',
    mythologyRo:
      'Balanța de aur purtată de Astraea/Themis pentru a cântări faptele sufletelor; inițial, babilonienii și grecii vedeau aici echilibrul echinocțiului de toamnă.',
    mythologyEn:
      'The golden scales held by Astraea and Themis to weigh human deeds; originally tied to the balanced day-and-night measure of the autumn equinox.',
    primaryStars: [
      { name: 'Zubeneschamali', bayer: 'β Librae', mag: 2.61, noteRo: 'Stea B8 albastră cu reflexie verzuie', noteEn: 'B8 blue-white star · 185 ly' },
      { name: 'Zubenelgenubi', bayer: 'α Librae', mag: 2.75, noteRo: 'Pereche binară vizuală largă · 76 a.l.', noteEn: 'Wide visual binary · 76 ly' },
      { name: 'Brachium', bayer: 'σ Librae', mag: 3.29, noteRo: 'Gigantă roșie M3 · 292 a.l.', noteEn: 'M3 red giant · 292 ly' }
    ],
    astronomicalNotesRo:
      'Singura constelație zodiacală ce reprezintă un instrument; în Antichitate stelele sale erau considerate „cleștii Scorpionului”.',
    astronomicalNotesEn:
      'The only zodiacal constellation representing an inanimate instrument; in antiquity its stars formed the claws of Scorpius.',
    stars: [
      { x: -1.8, y: 4.2, mag: 2.61, label: 'Zubeneschamali' },
      { x: 2.6, y: 0.3, mag: 2.75, label: 'Zubenelgenubi' },
      { x: -3.2, y: -3.4, mag: 3.2 },
      { x: 1.4, y: -4.2, mag: 3.9 }
    ],
    edges: [[0, 1], [0, 2], [1, 3], [2, 3]]
  },
  {
    id: 'scorpius',
    order: 8,
    nameRo: 'Scorpion',
    nameEn: 'Scorpius',
    nameLatin: 'Scorpius',
    symbol: '♏',
    startLonJ2000: 241.04,
    endLonJ2000: 247.64,
    sunDatesLabelRo: '23 Nov – 29 Nov',
    sunDatesLabelEn: 'Nov 23 – Nov 29',
    brightestStar: 'Antares (Alpha Scorpii)',
    brightestStarMag: 0.96,
    siderealThemeRo: 'Intensitate transformatoare, profunzime psihică și regenerare.',
    siderealThemeEn: 'Transformative intensity, psychological depth, and regeneration.',
    mythologyRo:
      'Scorpionul uriaș trimis de Gaia sau Artemis să îl răpună pe vânătorul Orion; amândoi au fost așezați la capete opuse ale cerului, ca să nu se întâlnească niciodată.',
    mythologyEn:
      'The giant scorpion sent by Gaia or Artemis to defeat Orion; Zeus placed them on opposite sides of the celestial sphere so one sets as the other rises.',
    primaryStars: [
      { name: 'Antares', bayer: 'α Scorpii', mag: 0.96, noteRo: 'Supergigantă roșie „Rivalul lui Marte”', noteEn: 'Red supergiant "Rival of Mars"' },
      { name: 'Shaula', bayer: 'λ Scorpii', mag: 1.63, noteRo: 'Sistem triplu fierbinte la vârful cozii', noteEn: 'Hot triple star at the stinger' },
      { name: 'Dschubba', bayer: 'δ Scorpii', mag: 2.29, noteRo: 'Stea variabilă Be albastră · 440 a.l.', noteEn: 'Blue Be eruptive binary · 440 ly' }
    ],
    astronomicalNotesRo:
      'Ecliptica taie doar partea nordică a Scorpionului timp de ~6–7 zile, înainte ca Soarele să intre în Ophiuchus. Dominată de supergiganta roșie Antares.',
    astronomicalNotesEn:
      'The ecliptic clips only the northern part of Scorpius for ~6.6 days before the Sun enters Ophiuchus. Anchored by red supergiant Antares.',
    stars: [
      { x: -2.4, y: 1.8, mag: 2.3, label: 'Dschubba' },
      { x: -1.4, y: -4.5, mag: 0.96, label: 'Antares' },
      { x: 0.8, y: -9.5, mag: 2.3 },
      { x: 3.2, y: -12.0, mag: 1.63, label: 'Shaula' }
    ],
    edges: [[0, 1], [1, 2], [2, 3]]
  },
  {
    id: 'ophiuchus',
    order: 9,
    nameRo: 'Ophiuchus',
    nameEn: 'Ophiuchus',
    nameLatin: 'Ophiuchus',
    symbol: '⛎',
    isOphiuchus: true,
    startLonJ2000: 247.64,
    endLonJ2000: 266.24,
    sunDatesLabelRo: '29 Nov – 18 Dec',
    sunDatesLabelEn: 'Nov 29 – Dec 18',
    brightestStar: 'Rasalhague (Alpha Ophiuchi)',
    brightestStarMag: 2.07,
    siderealThemeRo: 'Vindecare, alchimie a cunoașterii și puntea dintre umbre și lumină.',
    siderealThemeEn: 'Healing, alchemical synthesis, and bridging shadow with illumination.',
    mythologyRo:
      'Îl întruchipează pe Asclepios, zeul grec al medicinei, care a învățat taina învierii de la un șarpe; Zeus l-a ridicat între stele cu șarpele în mâini, lăsând emblema caduceului.',
    mythologyEn:
      'Depicts Asclepius, Greek god of medicine and healing, who discovered the herb of renewal by watching a serpent; Zeus placed him in the heavens grasping Serpens.',
    primaryStars: [
      { name: 'Rasalhague', bayer: 'α Ophiuchi', mag: 2.07, noteRo: '„Capul Purtătorului de Șarpe” · 48 a.l.', noteEn: '"Head of the Serpent Bearer" · 48 ly' },
      { name: 'Sabik', bayer: 'η Ophiuchi', mag: 2.43, noteRo: 'Binară albă rapidă · 88 a.l.', noteEn: 'Tight white binary · 88 ly' },
      { name: 'Cebalrai', bayer: 'β Ophiuchi', mag: 2.77, noteRo: 'Gigantă portocalie K2 · 82 a.l.', noteEn: 'K2 orange giant · 82 ly' },
      { name: "Barnard's Star", bayer: 'V2500 Oph', mag: 9.51, noteRo: 'Cea mai rapidă mișcare proprie · 6 a.l.', noteEn: 'Fastest proper-motion star · 6 ly' }
    ],
    astronomicalNotesRo:
      'A 13-a constelație reală a zodiacului astronomic: Soarele petrece aici 18–19 zile anual, aproape de trei ori mai mult decât în Scorpion. Aici a explodat Supernova lui Kepler (1604) și aici se află Steaua lui Barnard.',
    astronomicalNotesEn:
      "The 13th true constellation of the astronomical zodiac: the Sun spends ~19 days here each year, nearly three times longer than in Scorpius. Home to Kepler's Supernova (1604) and Barnard's Star.",
    stars: [
      { x: 0.0, y: 14.5, mag: 2.07, label: 'Rasalhague' },
      { x: -4.6, y: 9.2, mag: 2.77, label: 'Cebalrai' },
      { x: 4.5, y: 8.6, mag: 3.2, label: 'Yed Prior' },
      { x: -3.2, y: 2.4, mag: 2.43, label: 'Sabik' },
      { x: 3.8, y: 1.8, mag: 3.3 },
      { x: 0.4, y: -1.5, mag: 4.2, label: 'Theta Oph' }
    ],
    edges: [[0, 1], [0, 2], [1, 3], [2, 4], [3, 5], [4, 5], [3, 4]]
  },
  {
    id: 'sagittarius',
    order: 10,
    nameRo: 'Săgetător',
    nameEn: 'Sagittarius',
    nameLatin: 'Sagittarius',
    symbol: '♐',
    startLonJ2000: 266.24,
    endLonJ2000: 299.66,
    sunDatesLabelRo: '18 Dec – 20 Ian',
    sunDatesLabelEn: 'Dec 18 – Jan 20',
    brightestStar: 'Kaus Australis (Epsilon Sagittarii)',
    brightestStarMag: 1.85,
    siderealThemeRo: 'Viziune filosofică, orientare spre centrul galactic și aspirație.',
    siderealThemeEn: 'Philosophical vision, galactic-center orientation, and aspiration.',
    mythologyRo:
      'Centaurul înțelept Chiron (sau Crotus, inventatorul arcului), îndreptând săgeata spre inima Scorpionului și spre centrul luminos al Căii Lactee.',
    mythologyEn:
      'Associated with the wise centaur Chiron or the archer Crotus, aiming his bow across the Milky Way toward the heart of Scorpius.',
    primaryStars: [
      { name: 'Kaus Australis', bayer: 'ε Sagittarii', mag: 1.85, noteRo: 'Gigantă albastră · baza „Ceainicului”', noteEn: 'Blue giant · base of the Teapot' },
      { name: 'Nunki', bayer: 'σ Sagittarii', mag: 2.05, noteRo: 'Stea B2 fierbinte · 228 a.l.', noteEn: 'Hot B2 star · 228 ly' },
      { name: 'Ascella', bayer: 'ζ Sagittarii', mag: 2.60, noteRo: 'Sistem binar alb-albăstrui · 88 a.l.', noteEn: 'White-blue binary · 88 ly' }
    ],
    astronomicalNotesRo:
      'Conține direcția către centrul Căii Lactee (Sagittarius A*) și celebrul asterism „Ceainicul”, precum și nebuloasele Lagunei (M8) și Trifida (M20).',
    astronomicalNotesEn:
      'Points directly toward the Milky Way galactic center (Sagittarius A*) and features the Teapot asterism plus the Lagoon (M8) and Trifid (M20) nebulae.',
    stars: [
      { x: -5.2, y: -6.4, mag: 1.85, label: 'Kaus Australis' },
      { x: -2.0, y: -2.8, mag: 2.8, label: 'Kaus Media' },
      { x: 2.5, y: -3.2, mag: 2.05, label: 'Nunki' },
      { x: 4.8, y: -6.5, mag: 2.6, label: 'Ascella' },
      { x: 0.2, y: 0.8, mag: 3.1 }
    ],
    edges: [[0, 1], [1, 4], [4, 2], [2, 3], [3, 0], [1, 2]]
  },
  {
    id: 'capricornus',
    order: 11,
    nameRo: 'Capricorn',
    nameEn: 'Capricornus',
    nameLatin: 'Capricornus',
    symbol: '♑',
    startLonJ2000: 299.66,
    endLonJ2000: 327.49,
    sunDatesLabelRo: '20 Ian – 16 Feb',
    sunDatesLabelEn: 'Jan 20 – Feb 16',
    brightestStar: 'Deneb Algedi (Delta Capricorni)',
    brightestStarMag: 2.85,
    siderealThemeRo: 'Arhitectură durabilă, disciplină și maturizare în timp.',
    siderealThemeEn: 'Enduring architecture, discipline, and mastery through time.',
    mythologyRo:
      'Zeița-capră marină Ea/Enki din Babilon și zeul Pan, care s-a aruncat în Nil luând coadă de pește pentru a-și proteja tovarășii de monstrul Typhon.',
    mythologyEn:
      'Rooted in the Babylonian goat-fish of Enki and the Greek myth of Pan, who leaped into the Nile transforming his lower half into a fish to evade Typhon.',
    primaryStars: [
      { name: 'Deneb Algedi', bayer: 'δ Capricorni', mag: 2.85, noteRo: 'Binară cu eclipse · 39 a.l.', noteEn: 'Eclipsing binary system · 39 ly' },
      { name: 'Dabih', bayer: 'β Capricorni', mag: 3.08, noteRo: 'Sistem multiplu complex · 328 a.l.', noteEn: 'Complex multiple star · 328 ly' },
      { name: 'Algedi', bayer: 'α Capricorni', mag: 3.58, noteRo: 'Stea dublă optică cu ochiul liber', noteEn: 'Naked-eye optical double' }
    ],
    astronomicalNotesRo:
      'Aici a fost descoperită planeta Neptun în 1846. Constelația are forma unui triunghi curbat vizibil spre sud toamna.',
    astronomicalNotesEn:
      'Planet Neptune was discovered within its borders in 1846. Forms a distinctive curved triangle visible low in autumn skies.',
    stars: [
      { x: -6.0, y: 4.0, mag: 3.1, label: 'Algedi' },
      { x: 0.0, y: 1.2, mag: 4.1 },
      { x: 6.2, y: 2.5, mag: 2.85, label: 'Deneb Algedi' },
      { x: 1.2, y: -4.2, mag: 3.7 }
    ],
    edges: [[0, 1], [1, 2], [2, 3], [3, 0]]
  },
  {
    id: 'aquarius',
    order: 12,
    nameRo: 'Vărsător',
    nameEn: 'Aquarius',
    nameLatin: 'Aquarius',
    symbol: '♒',
    startLonJ2000: 327.49,
    endLonJ2000: 351.65,
    sunDatesLabelRo: '16 Feb – 11 Mar',
    sunDatesLabelEn: 'Feb 16 – Mar 11',
    brightestStar: 'Sadalsuud (Beta Aquarii)',
    brightestStarMag: 2.9,
    siderealThemeRo: 'Flux colectiv, inovație lucidă și circulație a ideilor.',
    siderealThemeEn: 'Collective flow, lucid innovation, and circulation of ideas.',
    mythologyRo:
      'Ganymede, tânărul paharnic al zeilor olimpieni, vărsând nectarul nemuririi din amfora cerească asupra pământului însetat.',
    mythologyEn:
      'Represents Ganymede, cupbearer to the Olympian gods, pouring the life-giving waters of wisdom and renewal from his celestial amphora.',
    primaryStars: [
      { name: 'Sadalsuud', bayer: 'β Aquarii', mag: 2.90, noteRo: 'Supergigantă galbenă „Norocul Norocurilor”', noteEn: 'Yellow supergiant "Luck of Lucks"' },
      { name: 'Sadalmelik', bayer: 'α Aquarii', mag: 2.95, noteRo: 'Supergigantă G2 · 520 a.l.', noteEn: 'G2 yellow supergiant · 520 ly' },
      { name: 'Skat', bayer: 'δ Aquarii', mag: 3.27, noteRo: 'Stea albă A3 · 160 a.l.', noteEn: 'A3 white star · 160 ly' }
    ],
    astronomicalNotesRo:
      'Găzduiește sistemul exoplanetar TRAPPIST-1 și Nebuloasa Helix (NGC 7293), una dintre cele mai apropiate nebuloase planetare.',
    astronomicalNotesEn:
      'Contains the TRAPPIST-1 exoplanet system and the Helix Nebula (NGC 7293), one of the closest planetary nebulae to Earth.',
    stars: [
      { x: -4.8, y: 4.5, mag: 2.9, label: 'Sadalsuud' },
      { x: 0.2, y: 6.2, mag: 2.95, label: 'Sadalmelik' },
      { x: 3.8, y: 1.5, mag: 3.7 },
      { x: 4.8, y: -3.8, mag: 3.3, label: 'Skat' }
    ],
    edges: [[0, 1], [1, 2], [2, 3]]
  },
  {
    id: 'pisces',
    order: 13,
    nameRo: 'Pești',
    nameEn: 'Pisces',
    nameLatin: 'Pisces',
    symbol: '♓',
    startLonJ2000: 351.65,
    endLonJ2000: 28.69,
    sunDatesLabelRo: '11 Mar – 19 Apr',
    sunDatesLabelEn: 'Mar 11 – Apr 19',
    brightestStar: 'Alpherg (Eta Piscium)',
    brightestStarMag: 3.62,
    siderealThemeRo: 'Sinteză intuitivă, tranziție între cicluri și memorie oceanică.',
    siderealThemeEn: 'Intuitive synthesis, cycle transitions, and oceanic memory.',
    mythologyRo:
      'Afrodita și Eros transformați în doi pești legați printr-un fir de stele pentru a scăpa de furia lui Typhon în apele Eufratului.',
    mythologyEn:
      'Aphrodite and her son Eros transformed into two fish bound together by a luminous cord to escape the monster Typhon in the waters of the Euphrates.',
    primaryStars: [
      { name: 'Alpherg', bayer: 'η Piscium', mag: 3.62, noteRo: 'Gigantă galbenă G7 · 350 a.l.', noteEn: 'G7 yellow giant · 350 ly' },
      { name: 'Gamma Piscium', bayer: 'γ Piscium', mag: 3.70, noteRo: 'Gigantă galbenă din „Cercul” vestic', noteEn: 'Yellow giant in the Western Circlet' },
      { name: 'Alrescha', bayer: 'α Piscium', mag: 3.82, noteRo: '„Nodul” care leagă cei doi pești', noteEn: '"The Cord" binding the two fish' }
    ],
    astronomicalNotesRo:
      'Găzduiește în prezent punctul echinocțiului de primăvară (punctul vernal). Se întinde pe aproape 37° de ecliptică.',
    astronomicalNotesEn:
      'Currently hosts the vernal equinox point (First Point of Aries). Spans nearly 37° along the ecliptic plane.',
    stars: [
      { x: -6.5, y: 3.5, mag: 4.0 },
      { x: -1.5, y: 0.4, mag: 3.8, label: 'Alrescha' },
      { x: 5.5, y: 4.8, mag: 3.62, label: 'Alpherg' },
      { x: -9.5, y: 6.2, mag: 4.1 }
    ],
    edges: [[3, 0], [0, 1], [1, 2]]
  }
];

export const CONSTELLATION_MAP: Record<ConstellationId, ConstellationInfo> =
  ZODIAC_CONSTELLATIONS.reduce((acc, item) => {
    acc[item.id] = item;
    return acc;
  }, {} as Record<ConstellationId, ConstellationInfo>);

export function getConstellationName(c: ConstellationInfo, lang: Language): string {
  return lang === 'en' ? c.nameEn : c.nameRo;
}
