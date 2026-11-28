import { Language } from '../types/astronomy';

export interface UiDictionary {
  brandName: string;
  nav: {
    observatory: string;
    calendar: string;
    trivia: string;
    constellations: string;
  };
  liveCtaActive: string;
  liveCtaReturn: string;
  footerSummary: string;
  home: {
    liveBadge: string;
    simBadge: string;
    zodiacTag: string;
    ophTag: string;
    heroTitle: string;
    heroSubtitle: string;
    dateLabel: string;
    resetLive: string;
    presetOphiuchus: string;
    presetDayOutOfTime: string;
    presetEpoch: string;
    telemetryTime: string;
    telemetrySun: string;
    telemetryMoon: string;
    telemetryCalendar: string;
    dayOutOfTimeLabel: string;
    leapDayLabel: string;
    dayOf365: string;
    beforeEpoch: string;
    eventsTitle: string;
    eventsSubtitleOph: string;
    eventsSubtitleDefault: string;
    filterAll: string;
    filterSidereal: string;
    filterAstronomy: string;
    filterOphiuchus: string;
    eventDetailsBtn: string;
    noEvents: string;
    showAllEvents: string;
    ephemerisTitle: string;
    colBody: string;
    colConstellation: string;
    colLahiri: string;
    colLon: string;
    colAltAz: string;
    colSpeed: string;
    colDist: string;
    aboveHorizon: string;
    belowHorizon: string;
  };
  sky: {
    titleEcliptic: string;
    titleHorizon: string;
    subtitleEcliptic: string;
    subtitleHorizon: string;
    modeEcliptic: string;
    modeHorizon: string;
    focusOphiuchus: string;
    observerLocation: string;
    zenithLabel: string;
    horizonRingLabel: string;
    constellationOrder: string;
    ophiuchusTag: string;
    sunTransit: string;
    brightestStar: string;
    activeBodiesTitle: string;
    noActiveBodies: string;
    quickSelect: string;
    altLabel: string;
    azLabel: string;
    aboveSky: string;
    belowSky: string;
    clickHint: string;
    openModalBtn: string;
    toggleEclipticPath: string;
    eclipticGuideLabel: string;
    ophiuchusSpanLabel: string;
  };
  constellationModal: {
    observationContext: string;
    liveClock: string;
    simulatedClock: string;
    mythologyTitle: string;
    primaryStarsTitle: string;
    magnitudeLabel: string;
    transitingNow: string;
    noBodiesNow: string;
    solarTransitWindow: string;
    closeBtn: string;
  };
  calendar: {
    eyebrow1: string;
    eyebrow2: string;
    eyebrow3: string;
    title: string;
    subtitle: string;
    btnToday: string;
    btnDayOutOfTime: string;
    btnEpoch: string;
    currentMonthCard: string;
    currentDayCard: string;
    dayOutOfTimeCard: string;
    dayOutOfTimeSub: string;
    selectHint: string;
    prevYear: string;
    nextYear: string;
    monthLabel: string;
    currentTag: string;
    todayTag: string;
    day365Tag: string;
    dayOutOfTimeFullDesc: string;
    viewMonth13Day28: string;
    inspectorTitle: string;
    moonPhase: string;
    moonConst: string;
    sunConst: string;
    lunarWeekday: string;
    openInObservatory: string;
    dayOf28: string;
    yearPrefix: string;
    dayLabel: string;
    weekdays: string[];
  };
  trivia: {
    eyebrow1: string;
    eyebrow2: string;
    eyebrow3: string;
    title: string;
    subtitle: string;
    factsHeading: string;
    filterAll: string;
    filterOph: string;
    filterStars: string;
    filterConst: string;
    filterMechanics: string;
    collapse: string;
    expand: string;
    historyTitle: string;
    historySubtitle: string;
    constellationLabel: string;
    historicalEventLabel: string;
    todayCorrelationLabel: string;
    paramCol: string;
    todayRefCol: string;
    eventCol: string;
    todayPrefix: string;
  };
  constellations: {
    eyebrow1: string;
    eyebrow2: string;
    title: string;
    subtitle: string;
    simOphBtn: string;
    ophBannerTag: string;
    ophBannerTitle: string;
    ophBannerDesc: string;
    ophTransitDuration: string;
    brightestStar: string;
    j2000Span: string;
    activeBodiesToday: string;
    none: string;
  };
  detail: {
    backBtn: string;
    siderealCat: string;
    astroCat: string;
    activeConst: string;
    ophIncluded: string;
    coordsPrecision: string;
    visibilityLabel: string;
    astroContext: string;
    siderealMeaning: string;
    siderealNote: string;
    starRef: string;
    spanJ2000: string;
    involvedBodies: string;
    retrograde: string;
    direct: string;
    iauConst: string;
    historyTag: string;
    viewAllHistory: string;
    todayPrefix: string;
  };
}

export const UI_TRANSLATIONS: Record<Language, UiDictionary> = {
  ro: {
    brandName: 'Observatorul Sideral',
    nav: {
      observatory: 'Observator',
      calendar: 'Calendar 13 Luni',
      trivia: 'Trivia & Istorie',
      constellations: 'Zodiac 13'
    },
    liveCtaActive: 'Cer Live Activ',
    liveCtaReturn: 'Revino la Cer Live',
    footerSummary:
      'Observatorul Sideral · Efemeride kepleriene J2000 & Ayanamsa Lahiri · Calendar 13 Luni (19.06.1990)',
    home: {
      liveBadge: 'Transmisie Efemeride Live',
      simBadge: 'Mod Simulator Dată',
      zodiacTag: 'Zodiac Sideral (13 Constelații IAU)',
      ophTag: 'Include Ophiuchus',
      heroTitle: 'Observatorul Cerului Sideral și al Celor 13 Luni',
      heroSubtitle:
        'Monitorizare astronomică și astrologică siderală în timp real, cu pozițiile exacte pe cerul observat ale Soarelui, Lunii, planetelor și constelației Ophiuchus.',
      dateLabel: 'Dată observare:',
      resetLive: 'Resetează la Live',
      presetOphiuchus: 'Soarele în Ophiuchus (5 Dec)',
      presetDayOutOfTime: 'Ziua în Afara Timpului (18 Iun)',
      presetEpoch: 'Epoca 19.06.1990',
      telemetryTime: 'Timp Observator & Sideral',
      telemetrySun: 'Poziția Soarelui (13 Constelații)',
      telemetryMoon: 'Faza și Constelația Lunii',
      telemetryCalendar: 'Calendarul Lunar 13 Luni (1990)',
      dayOutOfTimeLabel: 'Ziua în Afara Timpului',
      leapDayLabel: 'Zi Solară Bisectă',
      dayOf365: 'Ziua 365/365',
      beforeEpoch: 'Anterior epocii 19.06.1990',
      eventsTitle: 'Evenimentele Zilei',
      eventsSubtitleOph:
        'Atenție siderală: cel puțin un corp ceresc se află în prezent în constelația Ophiuchus.',
      eventsSubtitleDefault:
        'Fiecare eveniment afișează constelația reală IAU și comparația cu un reper istoric.',
      filterAll: 'Toate',
      filterSidereal: 'Astrologie Siderală',
      filterAstronomy: 'Astronomie',
      filterOphiuchus: 'Ophiuchus',
      eventDetailsBtn: 'Detalii eveniment →',
      noEvents: 'Niciun eveniment nu corespunde filtrului curent pentru această dată.',
      showAllEvents: 'Afișează toate evenimentele',
      ephemerisTitle: 'Efemeride Siderale & Orizont Live',
      colBody: 'Corp ceresc',
      colConstellation: 'Constelație IAU (13)',
      colLahiri: 'Semn Sideral (Lahiri)',
      colLon: 'Longitudine J2000',
      colAltAz: 'Alt / Az Orizont',
      colSpeed: 'Viteză / Zi',
      colDist: 'Distanță (UA)',
      aboveHorizon: 'Deasupra orizontului',
      belowHorizon: 'Sub orizont'
    },
    sky: {
      titleEcliptic: 'Hartă Interactivă: Ecliptica Siderală (13 Constelații)',
      titleHorizon: 'Cerul Observat în Timp Real: Orizont & Ophiuchus',
      subtitleEcliptic:
        'Vizualizare completă 360° cu Ophiuchus (247,6° – 266,2° J2000) · Click pe planete sau constelații',
      subtitleHorizon:
        'Proiecție Alt/Az pe bolta cerească a observatorului · N/E/S/V · Planete și Ophiuchus în timp real',
      modeEcliptic: 'Hartă Ecliptică (360°)',
      modeHorizon: 'Cer Observat (Alt/Az)',
      focusOphiuchus: 'Focusează Ophiuchus',
      observerLocation: 'Observator',
      zenithLabel: 'ZENIT',
      horizonRingLabel: 'ORIZONT 0°',
      constellationOrder: 'din 13',
      ophiuchusTag: 'A 13-a constelație',
      sunTransit: 'Tranzit solar:',
      brightestStar: 'Steaua principală:',
      activeBodiesTitle: 'Corpuri cerești în',
      noActiveBodies: 'Niciun corp major din sistemul solar nu tranzitează această constelație acum.',
      quickSelect: 'Selectare rapidă constelație',
      altLabel: 'Altitudine',
      azLabel: 'Azimut',
      aboveSky: 'Vizibil deasupra orizontului',
      belowSky: 'Sub linia orizontului',
      clickHint: 'Click pe o constelație din hartă pentru mitologie și stele',
      openModalBtn: 'Mitologie & Stele',
      toggleEclipticPath: 'Traseu Ecliptic (13)',
      eclipticGuideLabel: 'Linia eclipticii · 13 granițe IAU',
      ophiuchusSpanLabel: 'Segment Ophiuchus (247,6°–266,2°)'
    },
    constellationModal: {
      observationContext: 'Context Timp Observare',
      liveClock: 'Timp Live',
      simulatedClock: 'Dată Simulată',
      mythologyTitle: 'Semnificație Mitologică',
      primaryStarsTitle: 'Stele Principale',
      magnitudeLabel: 'mag',
      transitingNow: 'Corpuri cerești în tranzit la acest moment:',
      noBodiesNow: 'Niciun corp major nu tranzitează această constelație la ora selectată.',
      solarTransitWindow: 'Fereastră tranzit solar:',
      closeBtn: 'Închide'
    },
    calendar: {
      eyebrow1: 'Epoca 19.06.1990',
      eyebrow2: '13 Luni × 28 Zile = 364 Zile',
      eyebrow3: '+ 1 Zi în Afara Timpului (365)',
      title: 'Calendarul Lunar de 13 Luni',
      subtitle:
        'Structurat în 13 luni egale de câte 28 de zile și încheiat cu „Ziua în Afara Timpului” pe 18 iunie, pentru armonie deplină cu anul solar început la 19.06.1990.',
      btnToday: 'Mergi la Ziua Curentă',
      btnDayOutOfTime: 'Ziua în Afara Timpului',
      btnEpoch: 'Început 19.06.1990',
      currentMonthCard: 'Luna Curentă (Live)',
      currentDayCard: 'Ziua Curentă',
      dayOutOfTimeCard: 'Ziua în Afara Timpului',
      dayOutOfTimeSub: 'Ziua a 365-a · Între Luna 13 (Ziua 28) și noul an (19 Iunie)',
      selectHint: 'Selectează anul ciclului (de la 19.06.1990) și una dintre cele 13 luni lunare.',
      prevYear: '← An anterior',
      nextYear: 'An următor →',
      monthLabel: 'Luna',
      currentTag: 'Curentă',
      todayTag: 'Azi',
      day365Tag: 'Ziua 365',
      dayOutOfTimeFullDesc:
        'Această zi nu aparține niciunei luni și niciunei săptămâni. Ea încheie cele 13 luni de 28 de zile (364 de zile) și pregătește intrarea în noul an lunar-solar pe 19 Iunie.',
      viewMonth13Day28: 'Vezi Luna 13 (Ziua 28)',
      inspectorTitle: 'Inspector Zi Selectată',
      moonPhase: 'Faza Lunii',
      moonConst: 'Luna în constelația',
      sunConst: 'Soarele în constelația',
      lunarWeekday: 'Ziua săptămânii lunare',
      openInObservatory: 'Deschide această dată în Observator →',
      dayOf28: 'din 28',
      yearPrefix: 'Anul',
      dayLabel: 'Ziua',
      weekdays: [
        'Z1 · Soare',
        'Z2 · Lună',
        'Z3 · Marte',
        'Z4 · Mercur',
        'Z5 · Jupiter',
        'Z6 · Venus',
        'Z7 · Saturn'
      ]
    },
    trivia: {
      eyebrow1: 'Enciclopedie Stelară',
      eyebrow2: 'Ophiuchus & Constelații',
      eyebrow3: 'Comparații Istorice',
      title: 'Trivia Astronomică și Repere Istorice',
      subtitle:
        'Descoperă fapte verificate despre stelele strălucitoare, precesia eclipticii și cea de-a 13-a constelație (Ophiuchus), alături de comparații cu marile eclipse, conjuncții și ploi de meteori din istorie.',
      factsHeading: 'Fapte despre Stele și Constelații',
      filterAll: 'Toate',
      filterOph: 'Ophiuchus',
      filterStars: 'Stele',
      filterConst: 'Constelații',
      filterMechanics: 'Mecanică',
      collapse: 'Restrânge explicația ↑',
      expand: 'Citește explicația completă ↓',
      historyTitle: 'Comparații cu Evenimente Astronomice din Trecut',
      historySubtitle:
        'Selectează un reper istoric (eclipsă, conjuncție rară, furtună de meteori sau supernovă) pentru a-l compara cu cerul observat astăzi.',
      constellationLabel: 'Constelație:',
      historicalEventLabel: 'Evenimentul Istoric',
      todayCorrelationLabel: 'Corelație cu Cerul de Azi',
      paramCol: 'Parametru',
      todayRefCol: 'Referință Azi',
      eventCol: 'Eveniment',
      todayPrefix: 'Astăzi Soarele se află în'
    },
    constellations: {
      eyebrow1: 'Granițe Oficiale IAU (J2000)',
      eyebrow2: '13 Constelații Ecliptice',
      title: 'Cele 13 Constelații ale Zodiacului Sideral',
      subtitle:
        'Spre deosebire de zodiacul convențional cu 12 segmente egale, planul eclipticii traversează real 13 constelații astronomice, incluzând Ophiuchus între Scorpion și Săgetător.',
      simOphBtn: 'Simulează Soarele în Ophiuchus (5 Dec)',
      ophBannerTag: 'A 13-a Constelație a Eclipticii · 247,64° – 266,24° J2000',
      ophBannerTitle: 'Ophiuchus (Purtătorul de Șarpe)',
      ophBannerDesc:
        'Soarele traversează Ophiuchus între 29 noiembrie și 18 decembrie (~19 zile), aproape de trei ori mai mult decât în Scorpion (~6,6 zile). Orice planetă sau lună situată între 247,64° și 266,24° longitudine ecliptică J2000 este raportată aici ca fiind în Ophiuchus.',
      ophTransitDuration: 'Durată tranzit solar: ~19 zile',
      brightestStar: 'Steaua principală',
      j2000Span: 'Interval J2000',
      activeBodiesToday: 'Corpuri active azi',
      none: 'Niciunul'
    },
    detail: {
      backBtn: '← Înapoi la Observatorul Live',
      siderealCat: 'Astrologie Siderală',
      astroCat: 'Eveniment Astronomic',
      activeConst: 'Constelație IAU Activă',
      ophIncluded: 'Include a 13-a constelație a zodiacului (Ophiuchus)',
      coordsPrecision: 'Coordonate & Precizie',
      visibilityLabel: 'Condiții de Observare',
      astroContext: 'Context Astronomic',
      siderealMeaning: 'Semnificație Astrologică Siderală',
      siderealNote:
        'Sistemul sideral raportează pozițiile la stelele fixe și include toate cele 13 constelații ecliptice reale.',
      starRef: 'Steaua reper:',
      spanJ2000: 'Interval J2000:',
      involvedBodies: 'Corpuri Cerești Implicate',
      retrograde: 'Retrograd',
      direct: 'Direct',
      iauConst: 'Constelație IAU:',
      historyTag: 'Comparație cu Istoria Astronomiei',
      viewAllHistory: 'Vezi toate comparațiile istorice →',
      todayPrefix: 'Azi:'
    }
  },
  en: {
    brandName: 'Sidereal Observatory',
    nav: {
      observatory: 'Observatory',
      calendar: '13-Moon Calendar',
      trivia: 'Trivia & History',
      constellations: '13 Zodiac'
    },
    liveCtaActive: 'Live Sky Active',
    liveCtaReturn: 'Return to Live Sky',
    footerSummary:
      'Sidereal Observatory · J2000 Keplerian Ephemeris & Lahiri Ayanamsa · 13-Moon Calendar (19.06.1990)',
    home: {
      liveBadge: 'Live Ephemeris Stream',
      simBadge: 'Date Simulator Mode',
      zodiacTag: 'Sidereal Zodiac (13 IAU Constellations)',
      ophTag: 'Includes Ophiuchus',
      heroTitle: 'Live Sidereal Sky & 13-Moon Observatory',
      heroSubtitle:
        'Real-time astronomical and sidereal astrological tracking, displaying the live observed positions of the Sun, Moon, planets, and the 13th constellation Ophiuchus.',
      dateLabel: 'Observation date:',
      resetLive: 'Reset to Live',
      presetOphiuchus: 'Sun in Ophiuchus (Dec 5)',
      presetDayOutOfTime: 'Day Out of Time (Jun 18)',
      presetEpoch: 'Epoch 19.06.1990',
      telemetryTime: 'Observatory & Sidereal Time',
      telemetrySun: 'Solar Position (13 Constellations)',
      telemetryMoon: 'Lunar Phase & Constellation',
      telemetryCalendar: '13-Moon Calendar (1990)',
      dayOutOfTimeLabel: 'Day Out of Time',
      leapDayLabel: 'Intercalary Leap Day',
      dayOf365: 'Day 365/365',
      beforeEpoch: 'Before 19.06.1990 epoch',
      eventsTitle: "Today's Events",
      eventsSubtitleOph:
        'Sidereal highlight: at least one celestial body is currently transiting the Ophiuchus constellation.',
      eventsSubtitleDefault:
        'Every event lists its true IAU constellation and a comparison with a landmark historical event.',
      filterAll: 'All',
      filterSidereal: 'Sidereal Astrology',
      filterAstronomy: 'Astronomy',
      filterOphiuchus: 'Ophiuchus',
      eventDetailsBtn: 'Event details →',
      noEvents: 'No events match the current filter for this date.',
      showAllEvents: 'Show all events',
      ephemerisTitle: 'Live Sidereal & Horizon Ephemeris',
      colBody: 'Celestial Body',
      colConstellation: 'IAU Constellation (13)',
      colLahiri: 'Sidereal Sign (Lahiri)',
      colLon: 'J2000 Longitude',
      colAltAz: 'Horizon Alt / Az',
      colSpeed: 'Speed / Day',
      colDist: 'Distance (AU)',
      aboveHorizon: 'Above horizon',
      belowHorizon: 'Below horizon'
    },
    sky: {
      titleEcliptic: 'Interactive Chart: Sidereal Ecliptic (13 Constellations)',
      titleHorizon: 'Live Observed Sky Dome: Horizon & Ophiuchus',
      subtitleEcliptic:
        'Full 360° view featuring Ophiuchus (247.6° – 266.2° J2000) · Click any planet or constellation',
      subtitleHorizon:
        'Real-time Alt/Az local sky dome · N/E/S/W compass · Planets and Ophiuchus relative to the horizon',
      modeEcliptic: 'Ecliptic Wheel (360°)',
      modeHorizon: 'Observed Sky (Alt/Az)',
      focusOphiuchus: 'Focus Ophiuchus',
      observerLocation: 'Observer',
      zenithLabel: 'ZENITH',
      horizonRingLabel: 'HORIZON 0°',
      constellationOrder: 'of 13',
      ophiuchusTag: '13th Constellation',
      sunTransit: 'Solar transit:',
      brightestStar: 'Brightest star:',
      activeBodiesTitle: 'Celestial bodies in',
      noActiveBodies: 'No major solar system body is currently transiting this constellation.',
      quickSelect: 'Quick constellation selector',
      altLabel: 'Altitude',
      azLabel: 'Azimuth',
      aboveSky: 'Visible above the horizon',
      belowSky: 'Below the horizon',
      clickHint: 'Click any constellation on the canvas for mythology & stars',
      openModalBtn: 'Mythology & Stars',
      toggleEclipticPath: 'Ecliptic Path (13)',
      eclipticGuideLabel: 'Ecliptic guide · 13 IAU borders',
      ophiuchusSpanLabel: 'Ophiuchus span (247.6°–266.2°)'
    },
    constellationModal: {
      observationContext: 'Observation Time Context',
      liveClock: 'Live Time',
      simulatedClock: 'Simulated Date',
      mythologyTitle: 'Mythological Significance',
      primaryStarsTitle: 'Primary Stars',
      magnitudeLabel: 'mag',
      transitingNow: 'Bodies transiting at this observation time:',
      noBodiesNow: 'No major solar system body is transiting this constellation at this time.',
      solarTransitWindow: 'Solar transit window:',
      closeBtn: 'Close'
    },
    calendar: {
      eyebrow1: 'Epoch 19.06.1990',
      eyebrow2: '13 Months × 28 Days = 364 Days',
      eyebrow3: '+ 1 Day Out of Time (365)',
      title: '13-Moon Lunar Calendar',
      subtitle:
        'Organized into 13 equal 28-day lunar months plus a 365th "Day Out of Time" on June 18, keeping permanent harmony with the solar year starting 19.06.1990.',
      btnToday: 'Go to Current Day',
      btnDayOutOfTime: 'Day Out of Time',
      btnEpoch: 'Start 19.06.1990',
      currentMonthCard: 'Current Month (Live)',
      currentDayCard: 'Current Day',
      dayOutOfTimeCard: 'Day Out of Time',
      dayOutOfTimeSub: 'Day 365 · Between Moon 13 (Day 28) and the new year (June 19)',
      selectHint: 'Choose a cycle year (since 19.06.1990) and inspect any of the 13 lunar months.',
      prevYear: '← Prev Year',
      nextYear: 'Next Year →',
      monthLabel: 'Moon',
      currentTag: 'Current',
      todayTag: 'Today',
      day365Tag: 'Day 365',
      dayOutOfTimeFullDesc:
        'This 365th day stands outside any month or week. It closes the 13×28-day lunar cycle (364 days) and opens the new solar-lunar year on June 19.',
      viewMonth13Day28: 'View Moon 13 (Day 28)',
      inspectorTitle: 'Selected Day Inspector',
      moonPhase: 'Lunar Phase',
      moonConst: 'Moon in constellation',
      sunConst: 'Sun in constellation',
      lunarWeekday: 'Lunar weekday',
      openInObservatory: 'Inspect this date in Observatory →',
      dayOf28: 'of 28',
      yearPrefix: 'Year',
      dayLabel: 'Day',
      weekdays: [
        'D1 · Sun',
        'D2 · Moon',
        'D3 · Mars',
        'D4 · Mercury',
        'D5 · Jupiter',
        'D6 · Venus',
        'D7 · Saturn'
      ]
    },
    trivia: {
      eyebrow1: 'Stellar Encyclopedia',
      eyebrow2: 'Ophiuchus & Constellations',
      eyebrow3: 'Historical Comparisons',
      title: 'Astronomy Trivia & Historical Benchmarks',
      subtitle:
        'Explore verified facts about bright stars, axial precession, and the 13th zodiac constellation (Ophiuchus), alongside comparisons with famous eclipses, conjunctions, and meteor storms.',
      factsHeading: 'Star & Constellation Facts',
      filterAll: 'All',
      filterOph: 'Ophiuchus',
      filterStars: 'Stars',
      filterConst: 'Constellations',
      filterMechanics: 'Mechanics',
      collapse: 'Hide full explanation ↑',
      expand: 'Read full explanation ↓',
      historyTitle: 'Comparisons with Famous Historical Events',
      historySubtitle:
        'Select a landmark event (eclipse, rare conjunction, meteor storm, or supernova) to compare it with today’s live sky.',
      constellationLabel: 'Constellation:',
      historicalEventLabel: 'Historical Event',
      todayCorrelationLabel: "Correlation with Today's Sky",
      paramCol: 'Parameter',
      todayRefCol: 'Today Reference',
      eventCol: 'Event',
      todayPrefix: 'Today the Sun is in'
    },
    constellations: {
      eyebrow1: 'Official IAU Boundaries (J2000)',
      eyebrow2: '13 Ecliptic Constellations',
      title: 'The 13 Constellations of the Sidereal Zodiac',
      subtitle:
        'Unlike the conventional 12-sign tropical division, the astronomical ecliptic passes through 13 official IAU constellations, including Ophiuchus between Scorpius and Sagittarius.',
      simOphBtn: 'Simulate Sun in Ophiuchus (Dec 5)',
      ophBannerTag: '13th Ecliptic Constellation · 247.64° – 266.24° J2000',
      ophBannerTitle: 'Ophiuchus (The Serpent Bearer)',
      ophBannerDesc:
        'The Sun spends ~19 days in Ophiuchus each year (Nov 29 – Dec 18), nearly three times longer than in Scorpius (~6.6 days). Any planet or Moon between 247.64° and 266.24° J2000 longitude is reported here inside Ophiuchus.',
      ophTransitDuration: 'Solar transit duration: ~19 days',
      brightestStar: 'Brightest star',
      j2000Span: 'J2000 span',
      activeBodiesToday: 'Active bodies today',
      none: 'None'
    },
    detail: {
      backBtn: '← Back to Live Observatory',
      siderealCat: 'Sidereal Astrology',
      astroCat: 'Astronomical Event',
      activeConst: 'Active IAU Constellation',
      ophIncluded: 'Includes the 13th zodiac constellation (Ophiuchus)',
      coordsPrecision: 'Coordinates & Precision',
      visibilityLabel: 'Observing Conditions',
      astroContext: 'Astronomical Context',
      siderealMeaning: 'Sidereal Astrological Meaning',
      siderealNote:
        'Sidereal tracking aligns positions to the fixed stars and includes all 13 true ecliptic constellations.',
      starRef: 'Reference star:',
      spanJ2000: 'J2000 span:',
      involvedBodies: 'Involved Celestial Bodies',
      retrograde: 'Retrograde',
      direct: 'Direct',
      iauConst: 'IAU Constellation:',
      historyTag: 'Comparison with Astronomical History',
      viewAllHistory: 'View all historical comparisons →',
      todayPrefix: 'Today:'
    }
  }
};
