import { HistoricalComparison, LunarMonthDefinition, TriviaFact } from '../types/astronomy';

export const LUNAR_MONTHS_13: LunarMonthDefinition[] = [
  {
    index: 1,
    nameRo: 'Luna Solstițiului',
    nameEn: 'Solstice Moon',
    anchorThemeRo: 'Începutul ciclului solar (19 Iunie)',
    anchorThemeEn: 'Start of the solar cycle (June 19)',
    constellationFocus: 'taurus'
  },
  {
    index: 2,
    nameRo: 'Luna lui Sirius',
    nameEn: 'Sirius Moon',
    anchorThemeRo: 'Răsăritul heliacal al stelei Sirius',
    anchorThemeEn: 'Heliacal rising window of Sirius',
    constellationFocus: 'gemini'
  },
  {
    index: 3,
    nameRo: 'Luna Perseidelor',
    nameEn: 'Perseid Moon',
    anchorThemeRo: 'Vârful curentului de meteori din august',
    anchorThemeEn: 'Peak of the August Perseid meteor stream',
    constellationFocus: 'cancer'
  },
  {
    index: 4,
    nameRo: 'Luna Echinocțiului',
    nameEn: 'Equinox Moon',
    anchorThemeRo: 'Echilibrul luminii și al umbrei',
    anchorThemeEn: 'Seasonal balance of light and shadow',
    constellationFocus: 'leo'
  },
  {
    index: 5,
    nameRo: 'Luna lui Spica',
    nameEn: 'Spica Moon',
    anchorThemeRo: 'Tranzitul solar prin Fecioară',
    anchorThemeEn: 'Solar transit through Virgo',
    constellationFocus: 'virgo'
  },
  {
    index: 6,
    nameRo: 'Luna Leonidelor',
    nameEn: 'Leonid Moon',
    anchorThemeRo: 'Pragul spre Scorpion și Ophiuchus',
    anchorThemeEn: 'Threshold toward Scorpius and Ophiuchus',
    constellationFocus: 'scorpius'
  },
  {
    index: 7,
    nameRo: 'Luna lui Ophiuchus',
    nameEn: 'Ophiuchus Moon',
    anchorThemeRo: 'A 13-a poartă siderală & solstițiul de iarnă',
    anchorThemeEn: 'The 13th sidereal gate & winter solstice',
    constellationFocus: 'ophiuchus'
  },
  {
    index: 8,
    nameRo: 'Luna Nucleului Galactic',
    nameEn: 'Galactic Core Moon',
    anchorThemeRo: 'Aliniere spre Sagittarius A*',
    anchorThemeEn: 'Alignment toward Sagittarius A*',
    constellationFocus: 'sagittarius'
  },
  {
    index: 9,
    nameRo: 'Luna Acvilei',
    nameEn: 'Aquila Moon',
    anchorThemeRo: 'Nopțile limpezi de iarnă',
    anchorThemeEn: 'Crisp mid-winter observing nights',
    constellationFocus: 'capricornus'
  },
  {
    index: 10,
    nameRo: 'Luna Zăpezilor',
    nameEn: 'Snow Moon',
    anchorThemeRo: 'Echilibrul ascendent al luminii',
    anchorThemeEn: 'Rising arc of daylight',
    constellationFocus: 'aquarius'
  },
  {
    index: 11,
    nameRo: 'Luna Vernală',
    nameEn: 'Vernal Moon',
    anchorThemeRo: 'Punctul echinocțiului de primăvară în Pești',
    anchorThemeEn: 'Spring equinox point in Pisces',
    constellationFocus: 'pisces'
  },
  {
    index: 12,
    nameRo: 'Luna Lirei',
    nameEn: 'Lyra Moon',
    anchorThemeRo: 'Deschiderea cerului de primăvară și Liridele',
    anchorThemeEn: 'Spring sky opening & Lyrid meteors',
    constellationFocus: 'aries'
  },
  {
    index: 13,
    nameRo: 'Luna Pleiadelor',
    nameEn: 'Pleiades Moon',
    anchorThemeRo: 'Închiderea celor 364 de zile înainte de Ziua în Afara Timpului',
    anchorThemeEn: 'Closing the 364-day cycle before Day Out of Time',
    constellationFocus: 'taurus'
  }
];

export const TRIVIA_FACTS: TriviaFact[] = [
  {
    id: 'trivia-ophiuchus-13',
    category: 'ophiuchus',
    titleRo: 'De ce Soarele petrece mai mult timp în Ophiuchus decât în Scorpion',
    titleEn: 'Why the Sun spends longer in Ophiuchus than in Scorpius',
    subjectRo: 'Ophiuchus · A 13-a constelație a eclipticii',
    subjectEn: 'Ophiuchus · 13th Ecliptic Constellation',
    constellationId: 'ophiuchus',
    metricLabelRo: '18,6 zile vs. 6,6 zile',
    metricLabelEn: '18.6 days vs. 6.6 days',
    summaryRo:
      'Din punct de vedere astronomic, ecliptica traversează 13 constelații oficiale IAU, nu 12. Soarele stă ~18–19 zile în Ophiuchus și doar ~7 zile în Scorpion.',
    summaryEn:
      'Astronomically, the ecliptic passes through 13 official IAU constellations, not 12. The Sun spends ~18–19 days in Ophiuchus compared to only ~7 days in Scorpius.',
    detailRo:
      'În 1930, Uniunea Astronomică Internațională (IAU) a trasat granițele exacte ale celor 88 de constelații. Piciorul sudic al lui Ophiuchus (Purtătorul de Șarpe) intersectează direct planul ecliptic între 247,64° și 266,24° longitudine J2000 (aprox. 29 noiembrie – 18 decembrie). Astrologia babiloniană a exclus Ophiuchus acum 2.500 de ani pentru a păstra 12 semne egale de câte 30°, potrivite cu cele 12 luni ale anului.',
    detailEn:
      'In 1930, the International Astronomical Union (IAU) defined exact boundaries for all 88 constellations. The southern foot of Ophiuchus directly intersects the ecliptic between 247.64° and 266.24° J2000 longitude (roughly Nov 29 – Dec 18). Ancient Babylonian astrology omitted Ophiuchus to keep 12 uniform 30° signs matching a 12-month calendar.'
  },
  {
    id: 'trivia-ophiuchus-barnard',
    category: 'ophiuchus',
    titleRo: 'Steaua lui Barnard și Supernova lui Kepler se află în Ophiuchus',
    titleEn: "Barnard's Star and Kepler's Supernova reside in Ophiuchus",
    subjectRo: 'Ophiuchus · Obiecte stelare celebre',
    subjectEn: 'Ophiuchus · Notable Deep-Sky Landmarks',
    constellationId: 'ophiuchus',
    metricLabelRo: '5,96 ani-lumină',
    metricLabelEn: '5.96 light-years',
    summaryRo:
      'Cea mai rapidă stea după mișcarea proprie de pe cerul Pământului, Steaua lui Barnard, se găsește în Ophiuchus la doar 5,96 ani-lumină distanță.',
    summaryEn:
      "The fastest-moving star across Earth's sky by proper motion, Barnard's Star, lies in Ophiuchus just 5.96 light-years away.",
    detailRo:
      'Pe lângă Steaua lui Barnard (care se deplasează cu 10,3 secunde de arc pe an pe bolta cerească), în Ophiuchus a apărut în 1604 ultima supernovă observată cu ochiul liber în Galaxia noastră — Supernova lui Kepler (SN 1604), mai strălucitoare decât Jupiter timp de săptămâni întregi.',
    detailEn:
      "Alongside Barnard's Star (moving 10.3 arcseconds per year across the sky), Ophiuchus hosted the last naked-eye supernova observed in the Milky Way — Kepler's Supernova (SN 1604), outshining Jupiter for weeks."
  },
  {
    id: 'trivia-sirius',
    category: 'stele',
    titleRo: 'Sirius: farul alb-albastru care a calibrat calendarele antice',
    titleEn: 'Sirius: the blue-white beacon that calibrated ancient calendars',
    subjectRo: 'Sirius (Alpha Canis Majoris)',
    subjectEn: 'Sirius (Alpha Canis Majoris)',
    metricLabelRo: 'Magnitudine -1,46',
    metricLabelEn: 'Magnitude -1.46',
    summaryRo:
      'La 8,6 ani-lumină de Pământ, Sirius este cea mai strălucitoare stea de pe cerul nopții și are un companion pitic alb, Sirius B.',
    summaryEn:
      'At 8.6 light-years from Earth, Sirius is the brightest star in the night sky and orbits with a dense white-dwarf companion, Sirius B.',
    detailRo:
      'Răsăritul heliacal al stelei Sirius marca în Egiptul antic revărsarea anuală a Nilului și definea anul sothic de 365,25 zile. Deși o vedem ca un singur punct scânteietor, Sirius B are aproape masa Soarelui comprimată într-un volum comparabil cu al Pământului.',
    detailEn:
      'The heliacal rising of Sirius heralded the annual flooding of the Nile in ancient Egypt and anchored the 365.25-day Sothic year. Though seen as one point of light, Sirius B packs roughly a solar mass into an Earth-sized sphere.'
  },
  {
    id: 'trivia-precesia',
    category: 'mecanica',
    titleRo: 'Precesia echinocțiilor: diferența de ~24° dintre zodiacul tropical și cel sideral',
    titleEn: 'Precession of the equinoxes: the ~24° gap between tropical and sidereal zodiacs',
    subjectRo: 'Precesia axială a Pământului',
    subjectEn: 'Axial Precession of Earth',
    metricLabelRo: '25.772 ani / ciclu',
    metricLabelEn: '25,772 yrs / cycle',
    summaryRo:
      'Axa Pământului descrie un con lent în 25.772 de ani, deplasând constelațiile reale față de anotimpuri cu circa 1° la fiecare 71,6 ani.',
    summaryEn:
      "Earth's rotational axis traces a slow cone every 25,772 years, shifting the backdrop constellations relative to the seasons by ~1° every 71.6 years.",
    detailRo:
      'Când a fost codificat zodiacul greco-babilonian, punctul vernal se afla în Berbec. Astăzi, din cauza precesiei, Soarele la echinocțiul de primăvară se află în Pești, iar Ayanamsa Lahiri măsoară această decalare la aproximativ 24°14′ în anul 2026.',
    detailEn:
      'When Greco-Babylonian astrology was codified, the vernal equinox lay in Aries. Today precession has moved the spring equinox into Pisces, with the Lahiri Ayanamsa measuring ~24°14′ offset in 2026.'
  },
  {
    id: 'trivia-antares',
    category: 'stele',
    titleRo: 'Antares, „rivala lui Marte”, în inima Scorpionului',
    titleEn: 'Antares, the "Rival of Mars", at the heart of Scorpius',
    subjectRo: 'Antares (Alpha Scorpii)',
    subjectEn: 'Antares (Alpha Scorpii)',
    constellationId: 'scorpius',
    metricLabelRo: '~680 raze solare',
    metricLabelEn: '~680 solar radii',
    summaryRo:
      'Supergiganta roșie Antares are o rază de sute de ori mai mare decât a Soarelui; plasată în centrul sistemului nostru solar, ar înghiți orbita lui Marte.',
    summaryEn:
      'Red supergiant Antares has a radius hundreds of times larger than the Sun; placed at the center of our solar system, it would engulf Mars.',
    detailRo:
      'Numele „Anti-Ares” (Rivala lui Marte) provine din faptul că Marte trece periodic pe lângă ea de-a lungul eclipticii, iar cele două corpuri au o nuanță roșiatică și o luminozitate comparabilă când Marte este departe de opoziție.',
    detailEn:
      'Its Greek name "Anti-Ares" (Rival of Mars) comes from Mars periodically passing near it along the ecliptic with a remarkably similar reddish hue and brightness.'
  },
  {
    id: 'trivia-regulus',
    category: 'constelatii',
    titleRo: 'Regulus: steaua care aproape atinge ecliptica',
    titleEn: 'Regulus: the royal star grazing the ecliptic plane',
    subjectRo: 'Leul · Alpha Leonis',
    subjectEn: 'Leo · Alpha Leonis',
    constellationId: 'leo',
    metricLabelRo: '0,46° față de ecliptică',
    metricLabelEn: '0.46° from ecliptic',
    summaryRo:
      'Regulus se află la mai puțin de jumătate de grad de planul ecliptic, fiind cea mai strălucitoare stea ocultată frecvent de Lună.',
    summaryEn:
      'Regulus sits less than half a degree from the ecliptic plane, making it the brightest star regularly occulted by the Moon.',
    detailRo:
      'În plus, Regulus se rotește atât de rapid (o rotație la fiecare 15,9 ore) încât are forma unui sferoid turtit; dacă s-ar roti cu 16% mai repede, forța centrifugă ar destrăma steaua.',
    detailEn:
      'Regulus also spins so fast (once every 15.9 hours) that it is noticeably oblate; rotating just 16% faster would tear the star apart.'
  },
  {
    id: 'trivia-13-luni',
    category: 'mecanica',
    titleRo: 'De ce 13 luni × 28 de zile + 1 zi în afara timpului egalează anul solar',
    titleEn: 'Why 13 moons × 28 days + 1 Day Out of Time harmonizes with the solar year',
    subjectRo: 'Armonia lunisolară (364 + 1 = 365)',
    subjectEn: 'Lunisolar Symmetry (364 + 1 = 365)',
    metricLabelRo: '28 zile × 13 = 364 + 1',
    metricLabelEn: '28 days × 13 = 364 + 1',
    summaryRo:
      'Un an solar are 365 de zile: exact 52 de săptămâni (13 luni identice de câte 4 săptămâni) plus o zi singulară de echilibru numită „Ziua în Afara Timpului”.',
    summaryEn:
      'A 365-day solar year equals exactly 52 seven-day weeks (13 identical 4-week moons = 364 days) plus one singular equilibrium day outside the week.',
    detailRo:
      'Spre deosebire de lunile gregoriene inegale (28, 30, 31 zile), calendarul de 13 luni păstrează o simetrie matematică perfectă: fiecare lună are exact 4 săptămâni de 7 zile, iar fiecare dată lunară cade în aceeași zi a săptămânii pe parcursul întregului ciclu.',
    detailEn:
      'Unlike irregular Gregorian months (28, 30, 31 days), the 13-moon calendar maintains exact perennial symmetry: every month has 4 weeks of 7 days, and every calendar date falls on the same lunar weekday.'
  },
  {
    id: 'trivia-sgr-a',
    category: 'constelatii',
    titleRo: 'Săgetătorul privește direct spre gaura neagră supermasivă a Galaxiei',
    titleEn: 'Sagittarius looks directly toward the Milky Way supermassive black hole',
    subjectRo: 'Sagittarius A* · Centrul Căii Lactee',
    subjectEn: 'Sagittarius A* · Galactic Center',
    constellationId: 'sagittarius',
    metricLabelRo: '4,15 milioane mase solare',
    metricLabelEn: '4.15 million solar masses',
    summaryRo:
      'Când observi constelația Săgetătorului (la est de Ophiuchus), privești spre nucleul Căii Lactee, aflat la ~26.670 de ani-lumină.',
    summaryEn:
      'Looking toward Sagittarius (just east of Ophiuchus), you gaze directly toward the Milky Way core ~26,670 light-years away.',
    detailRo:
      'Această zonă este extrem de bogată în nebuloase de emisie, roiuri globulare și nori moleculari denși care ascund centrul galactic în lumină vizibilă, dar strălucesc intens în infraroșu și unde radio.',
    detailEn:
      'This region teems with emission nebulae, globular clusters, and dense dust lanes that obscure the core in visible light while glowing brightly in infrared and radio.'
  }
];

export const HISTORICAL_COMPARISONS: HistoricalComparison[] = [
  {
    id: 'hist-eclipse-1999',
    titleRo: 'Eclipsa Totală de Soare din 11 August 1999 (România)',
    titleEn: 'Total Solar Eclipse of August 11, 1999 (Romania)',
    dateRo: '11 August 1999',
    dateEn: 'August 11, 1999',
    year: 1999,
    typeRo: 'Eclipsă Totală de Soare',
    typeEn: 'Total Solar Eclipse',
    constellationId: 'cancer',
    modernAnalogRo:
      'Orice lună nouă sau eclipsă nodală din ciclul Saros 145 oferă un termen de comparație direct pentru geometria exactă Soare–Lună–Nod Lunar.',
    modernAnalogEn:
      'Every New Moon or nodal alignment in Saros cycle 145 provides a direct geometric benchmark for Sun–Moon–Lunar Node alignment.',
    historicalFactRo:
      'A fost ultima eclipsă totală de Soare a secolului XX și a avut punctul de maximă durată (2m 23s) chiar deasupra României (Râmnicu Vâlcea), cu Soarele și Luna situate sideral în Rac.',
    historicalFactEn:
      'The final total solar eclipse of the 20th century reached maximum totality (2m 23s) directly over Romania (Râmnicu Vâlcea), with both Sun and Moon sidereally in Cancer.',
    comparisonMetrics: [
      {
        labelRo: 'Constelație Siderală',
        labelEn: 'Sidereal Constellation',
        historicalValueRo: 'Rac (118° J2000)',
        historicalValueEn: 'Cancer (118° J2000)',
        modernValueRo: 'Ecliptica nodală curentă',
        modernValueEn: 'Live nodal ecliptic'
      },
      {
        labelRo: 'Durată Totalitate',
        labelEn: 'Totality Duration',
        historicalValueRo: '2 min 23 sec (Maxim global)',
        historicalValueEn: '2m 23s (Global peak)',
        modernValueRo: 'Fază / aliniere zilnică',
        modernValueEn: 'Daily lunar phase'
      },
      {
        labelRo: 'Ciclu Saros',
        labelEn: 'Saros Cycle',
        historicalValueRo: 'Saros 145',
        historicalValueEn: 'Saros 145',
        modernValueRo: 'Ciclu 18 ani 11 zile',
        modernValueEn: '18 yr 11 day cycle'
      }
    ]
  },
  {
    id: 'hist-conjunction-2020',
    titleRo: 'Marea Conjuncție Jupiter–Saturn din 21 Decembrie 2020',
    titleEn: 'Great Jupiter–Saturn Conjunction of December 21, 2020',
    dateRo: '21 Decembrie 2020',
    dateEn: 'December 21, 2020',
    year: 2020,
    typeRo: 'Conjuncție Planetară Rară',
    typeEn: 'Rare Planetary Conjunction',
    constellationId: 'capricornus',
    modernAnalogRo:
      'Conjuncțiile și aspectele exterioare actuale dintre Jupiter, Saturn și planetele interioare preiau ștafeta acestui ciclu sinodic de 19,86 ani.',
    modernAnalogEn:
      'Current outer and inner planetary aspects continue the 19.86-year Jupiter–Saturn synodic rhythm tracked on the live chart.',
    historicalFactRo:
      'Jupiter și Saturn s-au apropiat la doar 6,1 minute de arc (0,1°) în constelația Capricorn — cea mai strânsă conjuncție vizibilă de pe Pământ din 1623 încoace.',
    historicalFactEn:
      'Jupiter and Saturn closed to just 6.1 arcminutes (0.1°) in Capricornus — the closest visible conjunction from Earth since 1623.',
    comparisonMetrics: [
      {
        labelRo: 'Separație Unghiulară',
        labelEn: 'Angular Separation',
        historicalValueRo: '0,10° (6,1′)',
        historicalValueEn: '0.10° (6.1′)',
        modernValueRo: 'Aspecte curente (±4°)',
        modernValueEn: 'Live aspects (±4°)'
      },
      {
        labelRo: 'Constelație IAU',
        labelEn: 'IAU Constellation',
        historicalValueRo: 'Capricorn',
        historicalValueEn: 'Capricornus',
        modernValueRo: 'Poziție live pe ecliptică',
        modernValueEn: 'Live ecliptic sector'
      },
      {
        labelRo: 'Periodicitate',
        labelEn: 'Periodicity',
        historicalValueRo: '19,86 ani (rară la <0,2°)',
        historicalValueEn: '19.86 yrs (rare <0.2°)',
        modernValueRo: 'Monitorizată zilnic',
        modernValueEn: 'Tracked daily'
      }
    ]
  },
  {
    id: 'hist-leonids-1833',
    titleRo: 'Furtuna de Meteori a Leonidelor din 12–13 Noiembrie 1833',
    titleEn: 'Great Leonid Meteor Storm of November 12–13, 1833',
    dateRo: '12–13 Noiembrie 1833',
    dateEn: 'November 12–13, 1833',
    year: 1833,
    typeRo: 'Furtună de Meteori',
    typeEn: 'Meteor Storm',
    constellationId: 'leo',
    modernAnalogRo:
      'Ploile anuale de meteori (Leonidele în noiembrie, Geminidele în decembrie, Perseidele în august) marchează aceleași intersecții cu resturile cometare.',
    modernAnalogEn:
      'Annual showers (November Leonids, December Geminids, August Perseids) mark Earth crossing those same cometary debris streams.',
    historicalFactRo:
      'Peste 100.000 de meteori pe oră au luminat cerul Americii de Nord radiind din constelația Leu, eveniment care a fondat astronomia modernă a meteorilor.',
    historicalFactEn:
      'Over 100,000 meteors per hour rained across North American skies radiating from Leo, giving birth to modern meteor astronomy.',
    comparisonMetrics: [
      {
        labelRo: 'Rată Orară (ZHR)',
        labelEn: 'Hourly Rate (ZHR)',
        historicalValueRo: '> 100.000 / oră',
        historicalValueEn: '> 100,000 / hr',
        modernValueRo: '15 – 150 / oră (anual)',
        modernValueEn: '15 – 150 / hr (annual)'
      },
      {
        labelRo: 'Radiant',
        labelEn: 'Radiant',
        historicalValueRo: 'Constelația Leu',
        historicalValueEn: 'Leo Constellation',
        modernValueRo: 'Aceeași regiune stelară',
        modernValueEn: 'Same stellar region'
      },
      {
        labelRo: 'Cometa Părinte',
        labelEn: 'Parent Comet',
        historicalValueRo: '55P/Tempel-Tuttle',
        historicalValueEn: '55P/Tempel-Tuttle',
        modernValueRo: 'Ciclu de 33 ani',
        modernValueEn: '33-year orbital cycle'
      }
    ]
  },
  {
    id: 'hist-kepler-1604',
    titleRo: 'Supernova lui Kepler (SN 1604) în Ophiuchus',
    titleEn: "Kepler's Supernova (SN 1604) in Ophiuchus",
    dateRo: '9 Octombrie 1604',
    dateEn: 'October 9, 1604',
    year: 1604,
    typeRo: 'Supernovă Galactică',
    typeEn: 'Galactic Supernova',
    constellationId: 'ophiuchus',
    modernAnalogRo:
      'Tranzitele actuale ale Soarelui, Lunii și planetelor prin Ophiuchus traversează exact regiunea istorică a acestei explozii stelare.',
    modernAnalogEn:
      'Modern Sun, Moon, and planetary transits through Ophiuchus cross the exact stellar neighborhood of this historic explosion.',
    historicalFactRo:
      'Observată și studiată minuțios de Johannes Kepler în piciorul lui Ophiuchus, SN 1604 a atins magnitudinea -2,5 și a rămas vizibilă ziua timp de peste 3 săptămâni.',
    historicalFactEn:
      'Meticulously studied by Johannes Kepler in the foot of Ophiuchus, SN 1604 reached magnitude -2.5 and remained visible in daylight for over three weeks.',
    comparisonMetrics: [
      {
        labelRo: 'Constelație',
        labelEn: 'Constellation',
        historicalValueRo: 'Ophiuchus (a 13-a)',
        historicalValueEn: 'Ophiuchus (13th)',
        modernValueRo: 'Ophiuchus (247°–266°)',
        modernValueEn: 'Ophiuchus (247°–266°)'
      },
      {
        labelRo: 'Magnitudine Maximă',
        labelEn: 'Peak Magnitude',
        historicalValueRo: '-2,5 (vizibilă ziua)',
        historicalValueEn: '-2.5 (daylight visible)',
        modernValueRo: 'Rămășiță în raze X',
        modernValueEn: 'X-ray supernova remnant'
      },
      {
        labelRo: 'Distanță',
        labelEn: 'Distance',
        historicalValueRo: '~20.000 ani-lumină',
        historicalValueEn: '~20,000 light-years',
        modernValueRo: 'Reper ecliptic fix',
        modernValueEn: 'Fixed ecliptic landmark'
      }
    ]
  },
  {
    id: 'hist-crab-1054',
    titleRo: 'Supernova din 1054 (Nebuloasa Crabului, Taur)',
    titleEn: 'Supernova of 1054 AD (Crab Nebula, Taurus)',
    dateRo: '4 Iulie 1054',
    dateEn: 'July 4, 1054',
    year: 1054,
    typeRo: 'Supernovă Istorică',
    typeEn: 'Historical Supernova',
    constellationId: 'taurus',
    modernAnalogRo:
      'Tranzitele lunare și planetare prin Taur trec periodic chiar prin apropierea Nebuloasei Crabului (M1), lângă cornul sudic al constelației.',
    modernAnalogEn:
      'Lunar and planetary transits through Taurus pass near the Crab Nebula (M1) beside the southern horn of Taurus.',
    historicalFactRo:
      'Astronomii chinezi din dinastia Song au consemnat „steaua oaspete” lângă Zeta Tauri: a strălucit la magnitudinea -6 timp de 23 de zile în plină zi.',
    historicalFactEn:
      'Song Dynasty astronomers recorded a brilliant "guest star" near Zeta Tauri shining at magnitude -6 for 23 days in broad daylight.',
    comparisonMetrics: [
      {
        labelRo: 'Constelație',
        labelEn: 'Constellation',
        historicalValueRo: 'Taur',
        historicalValueEn: 'Taurus',
        modernValueRo: 'Taur (53°–90° J2000)',
        modernValueEn: 'Taurus (53°–90° J2000)'
      },
      {
        labelRo: 'Strălucire',
        labelEn: 'Brightness',
        historicalValueRo: 'Magnitudine -6 (ziua)',
        historicalValueEn: 'Magnitude -6 (daytime)',
        modernValueRo: 'Pulsar M1 (mag +8,4)',
        modernValueEn: 'M1 Pulsar (mag +8.4)'
      },
      {
        labelRo: 'Vârstă Rămășiță',
        labelEn: 'Remnant Age',
        historicalValueRo: 'Explozie inițială',
        historicalValueEn: 'Initial explosion',
        modernValueRo: '972 ani de expansiune',
        modernValueEn: '972 years of expansion'
      }
    ]
  },
  {
    id: 'hist-eclipse-1919',
    titleRo: 'Eclipsa din 29 Mai 1919 — Confirmarea Relativității Generale',
    titleEn: 'May 29, 1919 Eclipse — Proof of General Relativity',
    dateRo: '29 Mai 1919',
    dateEn: 'May 29, 1919',
    year: 1919,
    typeRo: 'Eclipsă Totală & Test Relativist',
    typeEn: 'Total Eclipse & Relativity Test',
    constellationId: 'taurus',
    modernAnalogRo:
      'Când Soarele traversează Hiadele din Taur în fiecare mai, câmpul gravitațional solar continuă să devieze subtil lumina acelor stele.',
    modernAnalogEn:
      'Each May when the Sun crosses the Hyades in Taurus, solar gravity still bends the light of those background stars.',
    historicalFactRo:
      'Arthur Eddington a fotografiat roiul Hiadelor din Taur în timpul totalității din Insula Príncipe, măsurând curbura luminii stelare prezisă de Einstein.',
    historicalFactEn:
      'Arthur Eddington photographed the Hyades cluster in Taurus during totality from Príncipe Island, confirming Einstein’s predicted light deflection.',
    comparisonMetrics: [
      {
        labelRo: 'Fundal Stelar',
        labelEn: 'Star Field',
        historicalValueRo: 'Hiadele (Taur)',
        historicalValueEn: 'Hyades (Taurus)',
        modernValueRo: 'Același câmp stelar',
        modernValueEn: 'Same stellar backdrop'
      },
      {
        labelRo: 'Deviație Măsurată',
        labelEn: 'Measured Deflection',
        historicalValueRo: '1,75 secunde de arc',
        historicalValueEn: '1.75 arcseconds',
        modernValueRo: 'Confirmată la 0,01%',
        modernValueEn: 'Confirmed to 0.01%'
      },
      {
        labelRo: 'Impact Științific',
        labelEn: 'Scientific Impact',
        historicalValueRo: 'Validare Relativitate',
        historicalValueEn: 'Relativity Validated',
        modernValueRo: 'Baza astrofizicii moderne',
        modernValueEn: 'Modern astrophysics pillar'
      }
    ]
  }
];
