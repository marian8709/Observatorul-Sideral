import { ZODIAC_CONSTELLATIONS, CONSTELLATION_MAP } from '../data/constellations';
import {
  AstroEvent,
  CelestialBodyId,
  CelestialBodyPosition,
  ConstellationId,
  ConstellationSkyPoint,
  EclipticBoundaryMarker,
  EclipticOverlayData,
  EclipticSample,
  HorizontalCoords,
  Language,
  MoonStatus,
  ObservatorySnapshot
} from '../types/astronomy';

const DEG2RAD = Math.PI / 180;
const RAD2DEG = 180 / Math.PI;

export function norm360(deg: number): number {
  const r = deg % 360;
  return r < 0 ? r + 360 : r;
}

export function angularDiffDeg(a: number, b: number): number {
  const d = Math.abs(norm360(a) - norm360(b));
  return d > 180 ? 360 - d : d;
}

export function getJulianDate(date: Date): number {
  return date.getTime() / 86400000 + 2440587.5;
}

export function getLahiriAyanamsa(jd: number): number {
  const daysSinceJ2000 = jd - 2451545.0;
  const yearsSinceJ2000 = daysSinceJ2000 / 365.25;
  return 23.85708 + yearsSinceJ2000 * (50.290966 / 3600);
}

const LAHIRI_SIGNS_RO = [
  'Berbec (Mesha)',
  'Taur (Vrishabha)',
  'Gemeni (Mithuna)',
  'Rac (Karka)',
  'Leu (Simha)',
  'Fecioară (Kanya)',
  'Balanță (Tula)',
  'Scorpion (Vrishchika)',
  'Săgetător (Dhanu)',
  'Capricorn (Makara)',
  'Vărsător (Kumbha)',
  'Pești (Meena)'
];

const LAHIRI_SIGNS_EN = [
  'Aries (Mesha)',
  'Taurus (Vrishabha)',
  'Gemini (Mithuna)',
  'Cancer (Karka)',
  'Leo (Simha)',
  'Virgo (Kanya)',
  'Libra (Tula)',
  'Scorpius (Vrishchika)',
  'Sagittarius (Dhanu)',
  'Capricornus (Makara)',
  'Aquarius (Kumbha)',
  'Pisces (Meena)'
];

export function getLahiriSignName(siderealLon: number, lang: Language = 'ro'): string {
  const idx = Math.floor(norm360(siderealLon) / 30) % 12;
  return lang === 'en' ? LAHIRI_SIGNS_EN[idx] : LAHIRI_SIGNS_RO[idx];
}

/**
 * Convertește coordonate ecliptice (lambda, beta) în coordonate ecuatoriale (RA, Dec)
 * și orizontale locale (Altitudine, Azimut 0°=N, 90°=E, 180°=S, 270°=V).
 */
export function eclipticToHorizontal(
  eclipticLonDeg: number,
  eclipticLatDeg: number,
  lstDeg: number,
  observerLatDeg: number
): HorizontalCoords {
  const eps = 23.4392911 * DEG2RAD;
  const lam = norm360(eclipticLonDeg) * DEG2RAD;
  const bet = eclipticLatDeg * DEG2RAD;

  const sinDec =
    Math.sin(bet) * Math.cos(eps) + Math.cos(bet) * Math.sin(eps) * Math.sin(lam);
  const decRad = Math.asin(Math.max(-1, Math.min(1, sinDec)));

  const yRa = Math.sin(lam) * Math.cos(eps) - Math.tan(bet) * Math.sin(eps);
  const xRa = Math.cos(lam);
  const raDeg = norm360(Math.atan2(yRa, xRa) * RAD2DEG);

  // Local Hour Angle (HA)
  const haRad = norm360(lstDeg - raDeg) * DEG2RAD;
  const latRad = observerLatDeg * DEG2RAD;

  const sinAlt =
    Math.sin(decRad) * Math.sin(latRad) +
    Math.cos(decRad) * Math.cos(latRad) * Math.cos(haRad);
  const altRad = Math.asin(Math.max(-1, Math.min(1, sinAlt)));

  // Azimuth measured North -> East (0° = N, 90° = E, 180° = S, 270° = W)
  const yAz = -Math.sin(haRad);
  const xAz =
    Math.tan(decRad) * Math.cos(latRad) - Math.sin(latRad) * Math.cos(haRad);
  const azimuthDeg = norm360(Math.atan2(yAz, xAz) * RAD2DEG);
  const altitudeDeg = altRad * RAD2DEG;

  return {
    raDeg,
    decDeg: decRad * RAD2DEG,
    altitudeDeg,
    azimuthDeg,
    isAboveHorizon: altitudeDeg >= 0
  };
}

export function getConstellationFromJ2000Lon(lonJ2000: number): {
  constellationId: ConstellationId;
  degreeInConstellation: number;
} {
  const lon = norm360(lonJ2000);
  for (const c of ZODIAC_CONSTELLATIONS) {
    if (c.startLonJ2000 > c.endLonJ2000) {
      if (lon >= c.startLonJ2000 || lon < c.endLonJ2000) {
        const deg = lon >= c.startLonJ2000 ? lon - c.startLonJ2000 : 360 - c.startLonJ2000 + lon;
        return { constellationId: c.id, degreeInConstellation: deg };
      }
    } else if (lon >= c.startLonJ2000 && lon < c.endLonJ2000) {
      return { constellationId: c.id, degreeInConstellation: lon - c.startLonJ2000 };
    }
  }
  return { constellationId: 'pisces', degreeInConstellation: 0 };
}

interface OrbitalElements {
  N0: number;
  N1: number;
  i0: number;
  i1: number;
  w0: number;
  w1: number;
  a: number;
  e0: number;
  e1: number;
  M0: number;
  M1: number;
}

const PLANET_ELEMENTS: Record<Exclude<CelestialBodyId, 'sun' | 'moon'>, OrbitalElements> = {
  mercury: {
    N0: 48.3313,
    N1: 3.24587e-5,
    i0: 7.0047,
    i1: 5.0e-8,
    w0: 29.1241,
    w1: 1.01444e-5,
    a: 0.387098,
    e0: 0.205635,
    e1: 5.59e-10,
    M0: 168.6562,
    M1: 4.0923344368
  },
  venus: {
    N0: 76.6799,
    N1: 2.4659e-5,
    i0: 3.3946,
    i1: 2.75e-8,
    w0: 54.891,
    w1: 1.38374e-5,
    a: 0.72333,
    e0: 0.006773,
    e1: -1.302e-9,
    M0: 48.0052,
    M1: 1.6021302244
  },
  mars: {
    N0: 49.5574,
    N1: 2.11081e-5,
    i0: 1.8497,
    i1: -1.78e-8,
    w0: 286.5016,
    w1: 2.92961e-5,
    a: 1.523688,
    e0: 0.093405,
    e1: 2.516e-9,
    M0: 18.6021,
    M1: 0.5240207766
  },
  jupiter: {
    N0: 100.4542,
    N1: 2.76854e-5,
    i0: 1.303,
    i1: -1.557e-7,
    w0: 273.8777,
    w1: 1.64505e-5,
    a: 5.20256,
    e0: 0.048498,
    e1: 4.469e-9,
    M0: 19.895,
    M1: 0.0830853001
  },
  saturn: {
    N0: 113.6634,
    N1: 2.3898e-5,
    i0: 2.4886,
    i1: -1.081e-7,
    w0: 339.3939,
    w1: 2.97661e-5,
    a: 9.55475,
    e0: 0.055546,
    e1: -9.499e-9,
    M0: 316.967,
    M1: 0.0334442282
  }
};

function solveEccentricAnomaly(Mdeg: number, e: number): number {
  const M = norm360(Mdeg) * DEG2RAD;
  let E = M + e * Math.sin(M) * (1 + e * Math.cos(M));
  for (let i = 0; i < 6; i++) {
    const dE = (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
    E -= dE;
    if (Math.abs(dE) < 1e-7) break;
  }
  return E;
}

function getSunHeliocentricEarth(d: number): { xs: number; ys: number; lonSun: number; dist: number } {
  const w = 282.9404 + 4.70935e-5 * d;
  const e = 0.016709 - 1.151e-9 * d;
  const M = norm360(356.047 + 0.9856002585 * d);
  const E = solveEccentricAnomaly(M, e);
  const xv = Math.cos(E) - e;
  const yv = Math.sqrt(1 - e * e) * Math.sin(E);
  const v = Math.atan2(yv, xv) * RAD2DEG;
  const r = Math.sqrt(xv * xv + yv * yv);
  const lonSun = norm360(v + w);
  const xs = r * Math.cos(lonSun * DEG2RAD);
  const ys = r * Math.sin(lonSun * DEG2RAD);
  return { xs, ys, lonSun, dist: r };
}

function getMoonGeocentric(d: number, sunMeanLon: number, sunMeanAnom: number): {
  lon: number;
  lat: number;
  distAU: number;
} {
  const N = norm360(125.1228 - 0.0529538083 * d);
  const i = 5.1454;
  const w = norm360(318.0634 + 0.1643573223 * d);
  const a = 60.2666;
  const e = 0.0549;
  const M = norm360(115.3654 + 13.0649929509 * d);

  const E = solveEccentricAnomaly(M, e);
  const xv = a * (Math.cos(E) - e);
  const yv = a * Math.sqrt(1 - e * e) * Math.sin(E);
  const v = Math.atan2(yv, xv) * RAD2DEG;
  const r = Math.sqrt(xv * xv + yv * yv);

  const vw = (v + w) * DEG2RAD;
  const Nrad = N * DEG2RAD;
  const irad = i * DEG2RAD;

  const xh = r * (Math.cos(Nrad) * Math.cos(vw) - Math.sin(Nrad) * Math.sin(vw) * Math.cos(irad));
  const yh = r * (Math.sin(Nrad) * Math.cos(vw) + Math.cos(Nrad) * Math.sin(vw) * Math.cos(irad));
  const zh = r * (Math.sin(vw) * Math.sin(irad));

  let lon = Math.atan2(yh, xh) * RAD2DEG;
  let lat = Math.atan2(zh, Math.sqrt(xh * xh + yh * yh)) * RAD2DEG;

  const Mm = M;
  const Ms = sunMeanAnom;
  const Lm = norm360(N + w + M);
  const D = Lm - sunMeanLon;
  const F = Lm - N;

  lon +=
    -1.274 * Math.sin((Mm - 2 * D) * DEG2RAD) +
    0.658 * Math.sin(2 * D * DEG2RAD) -
    0.186 * Math.sin(Ms * DEG2RAD) -
    0.059 * Math.sin((2 * Mm - 2 * D) * DEG2RAD) -
    0.057 * Math.sin((Mm - 2 * D + Ms) * DEG2RAD) +
    0.053 * Math.sin((Mm + 2 * D) * DEG2RAD) +
    0.046 * Math.sin((2 * D - Ms) * DEG2RAD) +
    0.041 * Math.sin((Mm - Ms) * DEG2RAD) -
    0.035 * Math.sin(D * DEG2RAD) -
    0.031 * Math.sin((Mm + Ms) * DEG2RAD);

  lat +=
    -0.173 * Math.sin((F - 2 * D) * DEG2RAD) -
    0.055 * Math.sin((Mm - F - 2 * D) * DEG2RAD) -
    0.046 * Math.sin((Mm + F - 2 * D) * DEG2RAD) +
    0.033 * Math.sin((F + 2 * D) * DEG2RAD);

  return {
    lon: norm360(lon),
    lat,
    distAU: (r * 6378.137) / 149597870.7
  };
}

function getPlanetGeocentric(
  planet: Exclude<CelestialBodyId, 'sun' | 'moon'>,
  d: number,
  xs: number,
  ys: number
): { lon: number; lat: number; distAU: number } {
  const el = PLANET_ELEMENTS[planet];
  const N = (el.N0 + el.N1 * d) * DEG2RAD;
  const i = (el.i0 + el.i1 * d) * DEG2RAD;
  const w = (el.w0 + el.w1 * d) * DEG2RAD;
  const e = el.e0 + el.e1 * d;
  const M = norm360(el.M0 + el.M1 * d);
  const E = solveEccentricAnomaly(M, e);

  const xv = el.a * (Math.cos(E) - e);
  const yv = el.a * Math.sqrt(1 - e * e) * Math.sin(E);
  const v = Math.atan2(yv, xv);
  const r = Math.sqrt(xv * xv + yv * yv);

  const vw = v + w;
  const xh = r * (Math.cos(N) * Math.cos(vw) - Math.sin(N) * Math.sin(vw) * Math.cos(i));
  const yh = r * (Math.sin(N) * Math.cos(vw) + Math.cos(N) * Math.sin(vw) * Math.cos(i));
  const zh = r * (Math.sin(vw) * Math.sin(i));

  const xg = xh + xs;
  const yg = yh + ys;
  const zg = zh;

  const lon = norm360(Math.atan2(yg, xg) * RAD2DEG);
  const lat = Math.atan2(zg, Math.sqrt(xg * xg + yg * yg)) * RAD2DEG;
  const distAU = Math.sqrt(xg * xg + yg * yg + zg * zg);

  return { lon, lat, distAU };
}

function computeRawPositions(date: Date): Record<CelestialBodyId, { lon: number; lat: number; distAU: number }> {
  const jd = getJulianDate(date);
  const d = jd - 2451543.5;

  const sun = getSunHeliocentricEarth(d);
  const sunMeanAnom = norm360(356.047 + 0.9856002585 * d);
  const sunMeanLon = norm360(282.9404 + 4.70935e-5 * d + sunMeanAnom);
  const moon = getMoonGeocentric(d, sunMeanLon, sunMeanAnom);

  return {
    sun: { lon: sun.lonSun, lat: 0, distAU: sun.dist },
    moon,
    mercury: getPlanetGeocentric('mercury', d, sun.xs, sun.ys),
    venus: getPlanetGeocentric('venus', d, sun.xs, sun.ys),
    mars: getPlanetGeocentric('mars', d, sun.xs, sun.ys),
    jupiter: getPlanetGeocentric('jupiter', d, sun.xs, sun.ys),
    saturn: getPlanetGeocentric('saturn', d, sun.xs, sun.ys)
  };
}

const BODY_META: Record<CelestialBodyId, { nameRo: string; nameEn: string; symbol: string; color: string }> = {
  sun: { nameRo: 'Soarele', nameEn: 'Sun', symbol: '☉', color: '#F59E0B' },
  moon: { nameRo: 'Luna', nameEn: 'Moon', symbol: '☽', color: '#E2E8F0' },
  mercury: { nameRo: 'Mercur', nameEn: 'Mercury', symbol: '☿', color: '#94A3B8' },
  venus: { nameRo: 'Venus', nameEn: 'Venus', symbol: '♀', color: '#FBBF24' },
  mars: { nameRo: 'Marte', nameEn: 'Mars', symbol: '♂', color: '#F87171' },
  jupiter: { nameRo: 'Jupiter', nameEn: 'Jupiter', symbol: '♃', color: '#38BDF8' },
  saturn: { nameRo: 'Saturn', nameEn: 'Saturn', symbol: '♄', color: '#C084FC' }
};

export function getMoonStatus(sunLon: number, moonLon: number, lang: Language = 'ro'): MoonStatus {
  const phaseAngleDeg = norm360(moonLon - sunLon);
  const illuminationPct = Math.round(((1 - Math.cos(phaseAngleDeg * DEG2RAD)) / 2) * 100);
  const synodicMonth = 29.53058867;
  const ageDays = Number(((phaseAngleDeg / 360) * synodicMonth).toFixed(1));

  let phaseNameRo = 'Lună Nouă';
  let phaseNameEn = 'New Moon';
  if (phaseAngleDeg < 22.5 || phaseAngleDeg >= 337.5) {
    phaseNameRo = 'Lună Nouă';
    phaseNameEn = 'New Moon';
  } else if (phaseAngleDeg < 67.5) {
    phaseNameRo = 'Semilună în Creștere';
    phaseNameEn = 'Waxing Crescent';
  } else if (phaseAngleDeg < 112.5) {
    phaseNameRo = 'Primul Pătrar';
    phaseNameEn = 'First Quarter';
  } else if (phaseAngleDeg < 157.5) {
    phaseNameRo = 'Lună Giboasă în Creștere';
    phaseNameEn = 'Waxing Gibbous';
  } else if (phaseAngleDeg < 202.5) {
    phaseNameRo = 'Lună Plină';
    phaseNameEn = 'Full Moon';
  } else if (phaseAngleDeg < 247.5) {
    phaseNameRo = 'Lună Giboasă în Descreștere';
    phaseNameEn = 'Waning Gibbous';
  } else if (phaseAngleDeg < 292.5) {
    phaseNameRo = 'Ultimul Pătrar';
    phaseNameEn = 'Last Quarter';
  } else {
    phaseNameRo = 'Semilună în Descreștere';
    phaseNameEn = 'Waning Crescent';
  }

  const degToFull = norm360(180 - phaseAngleDeg);
  const degToNew = norm360(360 - phaseAngleDeg);

  return {
    phaseAngleDeg,
    illuminationPct,
    ageDays,
    phaseName: lang === 'en' ? phaseNameEn : phaseNameRo,
    nextFullMoonDays: Number(((degToFull / 360) * synodicMonth).toFixed(1)),
    nextNewMoonDays: Number(((degToNew / 360) * synodicMonth).toFixed(1))
  };
}

interface MeteorShowerWindow {
  id: string;
  nameRo: string;
  nameEn: string;
  startMonthDay: [number, number];
  endMonthDay: [number, number];
  peakMonthDay: [number, number];
  constellationId: ConstellationId;
  zhr: number;
  parentBodyRo: string;
  parentBodyEn: string;
  historyId: string;
}

const METEOR_SHOWERS: MeteorShowerWindow[] = [
  {
    id: 'quadrantids',
    nameRo: 'Ploaia de Meteori Quadrantidele',
    nameEn: 'Quadrantid Meteor Shower',
    startMonthDay: [1, 1],
    endMonthDay: [1, 6],
    peakMonthDay: [1, 3],
    constellationId: 'sagittarius',
    zhr: 110,
    parentBodyRo: 'Asteroidul 2003 EH1',
    parentBodyEn: 'Asteroid 2003 EH1',
    historyId: 'hist-leonids-1833'
  },
  {
    id: 'lyrids',
    nameRo: 'Ploaia de Meteori Liridele',
    nameEn: 'Lyrid Meteor Shower',
    startMonthDay: [4, 16],
    endMonthDay: [4, 25],
    peakMonthDay: [4, 22],
    constellationId: 'sagittarius',
    zhr: 18,
    parentBodyRo: 'Cometa C/1861 G1 Thatcher',
    parentBodyEn: 'Comet C/1861 G1 Thatcher',
    historyId: 'hist-leonids-1833'
  },
  {
    id: 'perseids',
    nameRo: 'Ploaia de Meteori Perseidele',
    nameEn: 'Perseid Meteor Shower',
    startMonthDay: [7, 17],
    endMonthDay: [8, 24],
    peakMonthDay: [8, 12],
    constellationId: 'taurus',
    zhr: 100,
    parentBodyRo: 'Cometa 109P/Swift-Tuttle',
    parentBodyEn: 'Comet 109P/Swift-Tuttle',
    historyId: 'hist-leonids-1833'
  },
  {
    id: 'orionids',
    nameRo: 'Ploaia de Meteori Orionidele',
    nameEn: 'Orionid Meteor Shower',
    startMonthDay: [10, 15],
    endMonthDay: [11, 7],
    peakMonthDay: [10, 21],
    constellationId: 'gemini',
    zhr: 20,
    parentBodyRo: 'Cometa 1P/Halley',
    parentBodyEn: 'Comet 1P/Halley',
    historyId: 'hist-leonids-1833'
  },
  {
    id: 'leonids',
    nameRo: 'Ploaia de Meteori Leonidele',
    nameEn: 'Leonid Meteor Shower',
    startMonthDay: [11, 10],
    endMonthDay: [11, 30],
    peakMonthDay: [11, 17],
    constellationId: 'leo',
    zhr: 15,
    parentBodyRo: 'Cometa 55P/Tempel-Tuttle',
    parentBodyEn: 'Comet 55P/Tempel-Tuttle',
    historyId: 'hist-leonids-1833'
  },
  {
    id: 'geminids',
    nameRo: 'Ploaia de Meteori Geminidele',
    nameEn: 'Geminid Meteor Shower',
    startMonthDay: [12, 4],
    endMonthDay: [12, 17],
    peakMonthDay: [12, 14],
    constellationId: 'gemini',
    zhr: 120,
    parentBodyRo: 'Asteroidul 3200 Phaethon',
    parentBodyEn: 'Asteroid 3200 Phaethon',
    historyId: 'hist-leonids-1833'
  }
];

function isDateInMonthDayRange(date: Date, start: [number, number], end: [number, number]): boolean {
  const m = date.getMonth() + 1;
  const d = date.getDate();
  const val = m * 100 + d;
  const s = start[0] * 100 + start[1];
  const e = end[0] * 100 + end[1];
  return val >= s && val <= e;
}

export function getLocalSiderealTimeDeg(date: Date, lonDeg = 26.1025): number {
  const jd = getJulianDate(date);
  const T = (jd - 2451545.0) / 36525.0;
  const gmst = norm360(
    280.46061837 + 360.98564736629 * (jd - 2451545.0) + 0.000387933 * T * T - (T * T * T) / 38710000
  );
  return norm360(gmst + lonDeg);
}

function formatSiderealTime(lstDeg: number): string {
  const hoursFloat = lstDeg / 15;
  const hh = Math.floor(hoursFloat);
  const mm = Math.floor((hoursFloat - hh) * 60);
  const ss = Math.floor(((hoursFloat - hh) * 60 - mm) * 60);
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`;
}

function getConstellationMidLon(start: number, end: number): number {
  if (start > end) {
    const span = 360 - start + end;
    return norm360(start + span / 2);
  }
  return (start + end) / 2;
}

export function getObservatorySnapshot(
  date: Date,
  lang: Language = 'ro',
  observerLat = 44.4268,
  observerLon = 26.1025
): ObservatorySnapshot {
  const jd = getJulianDate(date);
  const ayanamsaLahiriDeg = getLahiriAyanamsa(jd);
  const yearsSince2000 = (jd - 2451545.0) / 365.25;
  const precessionSince2000 = yearsSince2000 * (50.290966 / 3600);
  const lstDeg = getLocalSiderealTimeDeg(date, observerLon);

  const rawNow = computeRawPositions(date);
  const prevDate = new Date(date.getTime() - 86400000);
  const rawPrev = computeRawPositions(prevDate);

  const bodyOrder: CelestialBodyId[] = ['sun', 'moon', 'mercury', 'venus', 'mars', 'jupiter', 'saturn'];
  const bodies: CelestialBodyPosition[] = bodyOrder.map((id) => {
    const now = rawNow[id];
    const prev = rawPrev[id];
    let delta = now.lon - prev.lon;
    if (delta > 180) delta -= 360;
    if (delta < -180) delta += 360;

    const siderealLonLahiri = norm360(now.lon - ayanamsaLahiriDeg);
    const lonJ2000 = norm360(now.lon - precessionSince2000);
    const { constellationId, degreeInConstellation } = getConstellationFromJ2000Lon(lonJ2000);
    const hor = eclipticToHorizontal(now.lon, now.lat, lstDeg, observerLat);

    return {
      id,
      nameRo: BODY_META[id].nameRo,
      nameEn: BODY_META[id].nameEn,
      symbol: BODY_META[id].symbol,
      color: BODY_META[id].color,
      tropicalLon: now.lon,
      siderealLonLahiri,
      lonJ2000,
      latitudeDeg: now.lat,
      distanceAU: now.distAU,
      isRetrograde: delta < 0,
      constellationId,
      lahiriSignName: getLahiriSignName(siderealLonLahiri, lang),
      degreeInConstellation,
      speedDegPerDay: delta,
      ...hor
    };
  });

  // Calculează poziția real-time Alt/Az a celor 13 constelații (și stelelor lor) pe bolta observată
  const constellationSkyPoints: ConstellationSkyPoint[] = ZODIAC_CONSTELLATIONS.map((c) => {
    const midLonJ2000 = getConstellationMidLon(c.startLonJ2000, c.endLonJ2000);
    const midTropical = norm360(midLonJ2000 + precessionSince2000);
    const centerLat = c.id === 'ophiuchus' ? 7.5 : 0;
    const centerHor = eclipticToHorizontal(midTropical, centerLat, lstDeg, observerLat);

    const starsAltAz = c.stars.map((st) => {
      const starLon = norm360(midTropical + st.x);
      const starHor = eclipticToHorizontal(starLon, st.y, lstDeg, observerLat);
      return {
        altitudeDeg: starHor.altitudeDeg,
        azimuthDeg: starHor.azimuthDeg,
        mag: st.mag,
        label: st.label
      };
    });

    return {
      id: c.id,
      lonJ2000: midLonJ2000,
      ...centerHor,
      starsAltAz
    };
  });

  // Traseul eclipticii (β = 0°) și granițele oficiale IAU ale celor 13 constelații
  const eclipticSamples: EclipticSample[] = [];
  const eclipticBoundaries: EclipticBoundaryMarker[] = [];

  for (const c of ZODIAC_CONSTELLATIONS) {
    const span =
      c.endLonJ2000 > c.startLonJ2000
        ? c.endLonJ2000 - c.startLonJ2000
        : 360 - c.startLonJ2000 + c.endLonJ2000;
    const steps = Math.max(4, Math.ceil(span / 2.5));

    for (let k = 0; k < steps; k++) {
      const lonJ2000 = norm360(c.startLonJ2000 + (span * k) / steps);
      const tropLon = norm360(lonJ2000 + precessionSince2000);
      const hor = eclipticToHorizontal(tropLon, 0, lstDeg, observerLat);
      eclipticSamples.push({
        lonJ2000,
        constellationId: c.id,
        altitudeDeg: hor.altitudeDeg,
        azimuthDeg: hor.azimuthDeg,
        isAboveHorizon: hor.isAboveHorizon
      });
    }

    const boundaryTrop = norm360(c.startLonJ2000 + precessionSince2000);
    const bCenter = eclipticToHorizontal(boundaryTrop, 0, lstDeg, observerLat);
    const tickLat = c.id === 'ophiuchus' || c.id === 'sagittarius' ? 5.2 : 3.6;
    const bStart = eclipticToHorizontal(boundaryTrop, -tickLat, lstDeg, observerLat);
    const bEnd = eclipticToHorizontal(boundaryTrop, tickLat, lstDeg, observerLat);
    eclipticBoundaries.push({
      constellationId: c.id,
      boundaryLonJ2000: c.startLonJ2000,
      altitudeDeg: bCenter.altitudeDeg,
      azimuthDeg: bCenter.azimuthDeg,
      isAboveHorizon: bCenter.isAboveHorizon,
      tickStartAlt: bStart.altitudeDeg,
      tickStartAz: bStart.azimuthDeg,
      tickEndAlt: bEnd.altitudeDeg,
      tickEndAz: bEnd.azimuthDeg
    });
  }

  const eclipticOverlay: EclipticOverlayData = {
    samples: eclipticSamples,
    boundaries: eclipticBoundaries
  };

  const sunBody = bodies.find((b) => b.id === 'sun')!;
  const moonBody = bodies.find((b) => b.id === 'moon')!;
  const moonStatus = getMoonStatus(sunBody.tropicalLon, moonBody.tropicalLon, lang);

  const events: AstroEvent[] = [];
  const isoDay = date.toISOString().slice(0, 10);
  const timeStr = `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;

  const cName = (c: typeof CONSTELLATION_MAP['ophiuchus']) => (lang === 'en' ? c.nameEn : c.nameRo);
  const bName = (b: CelestialBodyPosition) => (lang === 'en' ? b.nameEn : b.nameRo);
  const cNotes = (c: typeof CONSTELLATION_MAP['ophiuchus']) =>
    lang === 'en' ? c.astronomicalNotesEn : c.astronomicalNotesRo;
  const cTheme = (c: typeof CONSTELLATION_MAP['ophiuchus']) =>
    lang === 'en' ? c.siderealThemeEn : c.siderealThemeRo;

  // 1. Tranzit Solar Sideral (inclusiv evidențiere Ophiuchus)
  const sunConst = CONSTELLATION_MAP[sunBody.constellationId];
  events.push({
    id: `sun-transit-${sunConst.id}`,
    title:
      sunConst.id === 'ophiuchus'
        ? lang === 'en'
          ? 'Sun Transiting Ophiuchus (13th Constellation)'
          : 'Soarele traversează Ophiuchus (a 13-a constelație)'
        : lang === 'en'
        ? `Sidereal Solar Transit in ${cName(sunConst)}`
        : `Tranzitul Solar Sideral în ${cName(sunConst)}`,
    category: 'astrologic-sideral',
    statusLabel:
      sunConst.id === 'ophiuchus'
        ? lang === 'en'
          ? 'Ophiuchus active'
          : 'Ophiuchus activ'
        : lang === 'en'
        ? 'Active transit'
        : 'Tranzit activ',
    dateIso: isoDay,
    displayTime: timeStr,
    constellationId: sunConst.id,
    involvedBodies: ['sun'],
    exactDegreeLabel:
      lang === 'en'
        ? `${sunBody.lonJ2000.toFixed(2)}° J2000 · ${sunBody.degreeInConstellation.toFixed(1)}° in ${cName(sunConst)}`
        : `${sunBody.lonJ2000.toFixed(2)}° J2000 · ${sunBody.degreeInConstellation.toFixed(1)}° în ${cName(sunConst)}`,
    visibility:
      lang === 'en'
        ? `Altitude ${sunBody.altitudeDeg.toFixed(1)}° · Azimuth ${sunBody.azimuthDeg.toFixed(1)}° (opposite constellation rises at midnight).`
        : `Altitudine ${sunBody.altitudeDeg.toFixed(1)}° · Azimut ${sunBody.azimuthDeg.toFixed(1)}° (constelația opusă culminează la miezul nopții).`,
    summary:
      lang === 'en'
        ? `The Sun sits today at ${sunBody.degreeInConstellation.toFixed(1)}° inside the true IAU constellation ${cName(sunConst)} (${sunConst.nameLatin}), corresponding to Lahiri sign ${sunBody.lahiriSignName}.`
        : `Soarele se află astăzi la ${sunBody.degreeInConstellation.toFixed(1)}° în constelația reală ${cName(sunConst)} (${sunConst.nameLatin}), corespunzător semnului sideral Lahiri ${sunBody.lahiriSignName}.`,
    scientificContext: cNotes(sunConst),
    siderealInterpretation: cTheme(sunConst),
    historicalComparisonId: sunConst.id === 'ophiuchus' ? 'hist-kepler-1604' : 'hist-eclipse-1919',
    highlightOphiuchus: sunConst.id === 'ophiuchus'
  });

  // 2. Faza și constelația Lunii
  const moonConst = CONSTELLATION_MAP[moonBody.constellationId];
  events.push({
    id: `moon-phase-${moonConst.id}`,
    title:
      lang === 'en'
        ? `${moonStatus.phaseName} in ${cName(moonConst)}`
        : `${moonStatus.phaseName} în ${cName(moonConst)}`,
    category: 'astronomic',
    statusLabel:
      lang === 'en'
        ? `${moonStatus.illuminationPct}% illuminated`
        : `${moonStatus.illuminationPct}% iluminare`,
    dateIso: isoDay,
    displayTime: timeStr,
    constellationId: moonConst.id,
    involvedBodies: ['moon'],
    exactDegreeLabel:
      lang === 'en'
        ? `${moonBody.lonJ2000.toFixed(2)}° J2000 · Age ${moonStatus.ageDays}d`
        : `${moonBody.lonJ2000.toFixed(2)}° J2000 · Vârstă ${moonStatus.ageDays} zile`,
    visibility:
      lang === 'en'
        ? `${moonBody.isAboveHorizon ? 'Currently above horizon' : 'Below horizon'} (Alt ${moonBody.altitudeDeg.toFixed(1)}°) against ${cName(moonConst)}.`
        : `${moonBody.isAboveHorizon ? 'Vizibilă deasupra orizontului' : 'Sub orizont'} (Alt ${moonBody.altitudeDeg.toFixed(1)}°) pe fundalul din ${cName(moonConst)}.`,
    summary:
      lang === 'en'
        ? `The Moon travels across ${cName(moonConst)} (${moonConst.nameLatin}) in its ${moonStatus.phaseName} phase.`
        : `Luna parcurge astăzi constelația ${cName(moonConst)} (${moonConst.nameLatin}) în faza de ${moonStatus.phaseName}.`,
    scientificContext:
      lang === 'en'
        ? `Solar elongation is ${moonStatus.phaseAngleDeg.toFixed(1)}°. The next Full Moon arrives in ${moonStatus.nextFullMoonDays} days.`
        : `Unghiul de elongație față de Soare este de ${moonStatus.phaseAngleDeg.toFixed(1)}°. Următoarea Lună Plină are loc peste ${moonStatus.nextFullMoonDays} zile.`,
    siderealInterpretation:
      lang === 'en'
        ? `Sidereally, the Moon in ${cName(moonConst)} amplifies emotional resonance with: ${cTheme(moonConst).toLowerCase()}`
        : `În astrologia siderală, Luna în ${cName(moonConst)} amplifică rezonanța emoțională cu tema constelației: ${cTheme(moonConst).toLowerCase()}`,
    historicalComparisonId: 'hist-eclipse-1999',
    highlightOphiuchus: moonConst.id === 'ophiuchus'
  });

  // 3. Planete în Ophiuchus sau retrograde
  for (const body of bodies) {
    if (body.id === 'sun' || body.id === 'moon') continue;
    const bConst = CONSTELLATION_MAP[body.constellationId];
    if (body.constellationId === 'ophiuchus') {
      events.push({
        id: `planet-ophiuchus-${body.id}`,
        title:
          lang === 'en'
            ? `${bName(body)} Transiting Ophiuchus`
            : `${bName(body)} tranzitează constelația Ophiuchus`,
        category: 'astrologic-sideral',
        statusLabel: lang === 'en' ? 'Ophiuchus active' : 'Ophiuchus activ',
        dateIso: isoDay,
        displayTime: timeStr,
        constellationId: 'ophiuchus',
        involvedBodies: [body.id],
        exactDegreeLabel:
          lang === 'en'
            ? `${body.lonJ2000.toFixed(2)}° J2000 · ${body.degreeInConstellation.toFixed(1)}° in Ophiuchus`
            : `${body.lonJ2000.toFixed(2)}° J2000 · ${body.degreeInConstellation.toFixed(1)}° în Ophiuchus`,
        visibility:
          lang === 'en'
            ? `Alt ${body.altitudeDeg.toFixed(1)}°, Az ${body.azimuthDeg.toFixed(1)}° · Distance ${body.distanceAU.toFixed(2)} AU.`
            : `Alt ${body.altitudeDeg.toFixed(1)}°, Az ${body.azimuthDeg.toFixed(1)}° · Distanță ${body.distanceAU.toFixed(2)} UA.`,
        summary:
          lang === 'en'
            ? `${bName(body)} is inside Ophiuchus today — the 13th ecliptic constellation omitted by the classic 12-sign wheel.`
            : `${bName(body)} se află astăzi în cea de-a 13-a constelație a zodiacului, Ophiuchus, regiune ignorată de zodiacul clasic cu 12 semne.`,
        scientificContext: cNotes(bConst),
        siderealInterpretation:
          lang === 'en'
            ? `${bName(body)} in Ophiuchus merges planetary momentum with the archetype of healing and deep inquiry.`
            : `${bName(body)} în Ophiuchus îmbină dinamica planetară cu arhetipul vindecării și al cunoașterii profunde.`,
        historicalComparisonId: 'hist-kepler-1604',
        highlightOphiuchus: true
      });
    } else if (body.isRetrograde) {
      events.push({
        id: `retrograde-${body.id}`,
        title:
          lang === 'en'
            ? `${bName(body)} Retrograde in ${cName(bConst)}`
            : `${bName(body)} în mișcare retrogradă în ${cName(bConst)}`,
        category: 'astrologic-sideral',
        statusLabel: lang === 'en' ? 'Retrograde motion' : 'Mișcare retrogradă',
        dateIso: isoDay,
        displayTime: timeStr,
        constellationId: bConst.id,
        involvedBodies: [body.id],
        exactDegreeLabel:
          lang === 'en'
            ? `${body.lonJ2000.toFixed(2)}° J2000 · ${body.speedDegPerDay.toFixed(3)}°/day`
            : `${body.lonJ2000.toFixed(2)}° J2000 · ${body.speedDegPerDay.toFixed(3)}°/zi`,
        visibility:
          lang === 'en'
            ? `Distance ${body.distanceAU.toFixed(2)} AU · Alt ${body.altitudeDeg.toFixed(1)}° in ${cName(bConst)}.`
            : `Distanță ${body.distanceAU.toFixed(2)} UA · Alt ${body.altitudeDeg.toFixed(1)}° în ${cName(bConst)}.`,
        summary:
          lang === 'en'
            ? `${bName(body)} moves in apparent retrograde motion across ${cName(bConst)} due to orbital parallax.`
            : `${bName(body)} pare să se deplaseze înapoi pe bolta cerească în constelația ${cName(bConst)}, un efect geometric de perspectivă orbitală.`,
        scientificContext:
          lang === 'en'
            ? 'Retrograde outer planets sit near opposition and are brightest in the midnight sky, while inner retrograde planets pass inferior conjunction.'
            : 'Planetele retrogradate se află aproape de opoziție (planetele exterioare) sau de conjuncția inferioară (planetele interioare), oferind condiții speciale de observație.',
        siderealInterpretation:
          lang === 'en'
            ? `Retrograde motion in ${cName(bConst)} calls for reviewing themes of ${cTheme(bConst).toLowerCase()}`
            : `Retrogradarea în ${cName(bConst)} invită la reevaluarea temelor legate de ${cTheme(bConst).toLowerCase()}`,
        historicalComparisonId: 'hist-conjunction-2020'
      });
    }
  }

  // 4. Aspecte planetare reale
  const ASPECTS = [
    { angle: 0, nameRo: 'Conjuncție', nameEn: 'Conjunction', maxOrb: 5.5, cat: 'astronomic' as const },
    { angle: 180, nameRo: 'Opoziție', nameEn: 'Opposition', maxOrb: 5.0, cat: 'astronomic' as const },
    { angle: 120, nameRo: 'Trigon Sideral', nameEn: 'Sidereal Trine', maxOrb: 4.0, cat: 'astrologic-sideral' as const },
    { angle: 90, nameRo: 'Cuadratură Siderală', nameEn: 'Sidereal Square', maxOrb: 3.5, cat: 'astrologic-sideral' as const }
  ];

  for (let i = 0; i < bodies.length; i++) {
    for (let j = i + 1; j < bodies.length; j++) {
      const b1 = bodies[i];
      const b2 = bodies[j];
      const diff = angularDiffDeg(b1.lonJ2000, b2.lonJ2000);
      for (const asp of ASPECTS) {
        const orb = Math.abs(diff - asp.angle);
        if (orb <= asp.maxOrb) {
          const c1 = CONSTELLATION_MAP[b1.constellationId];
          const c2 = CONSTELLATION_MAP[b2.constellationId];
          const involvesOph = c1.id === 'ophiuchus' || c2.id === 'ophiuchus';
          const aspName = lang === 'en' ? asp.nameEn : asp.nameRo;
          events.push({
            id: `aspect-${b1.id}-${b2.id}-${asp.angle}`,
            title: `${aspName} ${bName(b1)} – ${bName(b2)}`,
            category: asp.cat,
            statusLabel: `Orb ${orb.toFixed(1)}°`,
            dateIso: isoDay,
            displayTime: timeStr,
            constellationId: c1.id,
            secondaryConstellationId: c1.id !== c2.id ? c2.id : undefined,
            involvedBodies: [b1.id, b2.id],
            exactDegreeLabel: `${bName(b1)} (${cName(c1)}) · ${bName(b2)} (${cName(c2)})`,
            orbDeg: Number(orb.toFixed(2)),
            visibility:
              lang === 'en'
                ? `Angular separation of ${diff.toFixed(1)}° between ${cName(c1)} and ${cName(c2)}.`
                : `Separație unghiulară de ${diff.toFixed(1)}° între ${cName(c1)} și ${cName(c2)}.`,
            summary:
              lang === 'en'
                ? `${bName(b1)} in ${cName(c1)} forms a ${aspName.toLowerCase()} with ${bName(b2)} in ${cName(c2)} (orb ${orb.toFixed(1)}°).`
                : `${bName(b1)} în ${cName(c1)} formează un aspect de ${aspName.toLowerCase()} cu ${bName(b2)} în ${cName(c2)} (orb de ${orb.toFixed(1)}°).`,
            scientificContext:
              lang === 'en'
                ? 'Calculated directly from live geocentric J2000 ecliptic longitudes aligned to official IAU constellation borders.'
                : 'Aspectul geometric este calculat din longitudinile geocentrice reale J2000, cu raportare directă la granițele constelațiilor IAU.',
            siderealInterpretation:
              lang === 'en'
                ? `The alignment links the sidereal character of ${cName(c1)} with ${cName(c2)}.`
                : `Interacțiunea dintre ${bName(b1)} și ${bName(b2)} leagă energiile siderale ale constelațiilor ${cName(c1)} și ${cName(c2)}.`,
            historicalComparisonId: asp.angle === 0 ? 'hist-conjunction-2020' : 'hist-eclipse-1919',
            highlightOphiuchus: involvesOph
          });
        }
      }
    }
  }

  // 5. Ploi de meteori active
  for (const shower of METEOR_SHOWERS) {
    if (isDateInMonthDayRange(date, shower.startMonthDay, shower.endMonthDay)) {
      const sConst = CONSTELLATION_MAP[shower.constellationId];
      const isNearPeak =
        date.getMonth() + 1 === shower.peakMonthDay[0] &&
        Math.abs(date.getDate() - shower.peakMonthDay[1]) <= 2;
      events.push({
        id: `shower-${shower.id}`,
        title: lang === 'en' ? shower.nameEn : shower.nameRo,
        category: 'astronomic',
        statusLabel: isNearPeak
          ? lang === 'en'
            ? 'Peak active'
            : 'Maxim activ'
          : lang === 'en'
          ? 'Active stream'
          : 'Curent activ',
        dateIso: isoDay,
        displayTime: '22:00 – 05:00',
        constellationId: shower.constellationId,
        involvedBodies: [],
        exactDegreeLabel:
          lang === 'en'
            ? `ZHR max ${shower.zhr}/hr · Radiant in ${cName(sConst)}`
            : `ZHR max ${shower.zhr}/oră · Radiant în ${cName(sConst)}`,
        visibility:
          lang === 'en'
            ? `Best viewed under dark skies after midnight; statistical peak on ${String(shower.peakMonthDay[0]).padStart(2, '0')}/${String(shower.peakMonthDay[1]).padStart(2, '0')}.`
            : `Observabilă din zone cu cer întunecat după miezul nopții; vârful statistic este pe ${shower.peakMonthDay[1]}.${String(shower.peakMonthDay[0]).padStart(2, '0')}.`,
        summary:
          lang === 'en'
            ? `Earth is crossing the debris stream left by ${shower.parentBodyEn}, producing fast streaks across the night sky.`
            : `Pământul traversează curentul de particule lăsat de ${shower.parentBodyRo}, generând meteori rapizi pe bolta cerească.`,
        scientificContext:
          lang === 'en'
            ? 'Cometary or asteroidal dust grains enter the upper atmosphere at 35–71 km/s, ionizing air molecules 80–110 km up.'
            : 'Particulele de praf cometar sau asteroidian intră în atmosferă cu viteze de 35–71 km/s, ionizând aerul la 80–110 km altitudine.',
        siderealInterpretation:
          lang === 'en'
            ? `Meteors appear to radiate from the sidereal sector of ${cName(sConst)}.`
            : `Meteoriții par să iradieze din zona siderală a constelației ${cName(sConst)}, marcând o reîmprospătare simbolică a ciclului sezonier.`,
        historicalComparisonId: shower.historyId
      });
    }
  }

  // 6. Proximitate Ophiuchus
  if (sunBody.constellationId === 'scorpius') {
    const degToOph = 247.64 - sunBody.lonJ2000;
    if (degToOph > 0 && degToOph < 6.6) {
      events.push({
        id: 'upcoming-ophiuchus-ingress',
        title:
          lang === 'en'
            ? 'Next Threshold: Sun Entering Ophiuchus'
            : 'Următorul prag: Intrarea Soarelui în Ophiuchus',
        category: 'astronomic',
        statusLabel:
          lang === 'en' ? `In ~${Math.ceil(degToOph)} days` : `În ~${Math.ceil(degToOph)} zile`,
        dateIso: isoDay,
        displayTime: lang === 'en' ? 'Nov 29' : '29 Nov',
        constellationId: 'ophiuchus',
        involvedBodies: ['sun'],
        exactDegreeLabel:
          lang === 'en'
            ? `Border 247.64° J2000 · ${degToOph.toFixed(1)}° remaining`
            : `Prag 247,64° J2000 · mai sunt ${degToOph.toFixed(1)}°`,
        visibility:
          lang === 'en'
            ? 'The Sun exits Scorpius after only ~6.6 days and enters the 13th ecliptic constellation.'
            : 'Soarele părăsește Scorpionul după doar ~6,6 zile și intră în cea de-a 13-a constelație a eclipticii.',
        summary:
          lang === 'en'
            ? `The Sun is now in late Scorpius (${sunBody.lonJ2000.toFixed(1)}°) and crosses into Ophiuchus at 247.64° J2000.`
            : `Soarele se află acum la finalul Scorpionului (${sunBody.lonJ2000.toFixed(1)}°) și va intra în constelația Ophiuchus la 247,64° longitudine J2000.`,
        scientificContext: cNotes(CONSTELLATION_MAP.ophiuchus),
        siderealInterpretation: cTheme(CONSTELLATION_MAP.ophiuchus),
        historicalComparisonId: 'hist-kepler-1604',
        highlightOphiuchus: true
      });
    }
  }

  return {
    timestampIso: date.toISOString(),
    julianDate: jd,
    ayanamsaLahiriDeg,
    localSiderealTimeLabel: formatSiderealTime(lstDeg),
    observerLat,
    observerLon,
    bodies,
    constellationSkyPoints,
    eclipticOverlay,
    moonStatus,
    events
  };
}
