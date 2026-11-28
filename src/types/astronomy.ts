export type Language = 'ro' | 'en';

export type ConstellationId =
  | 'aries'
  | 'taurus'
  | 'gemini'
  | 'cancer'
  | 'leo'
  | 'virgo'
  | 'libra'
  | 'scorpius'
  | 'ophiuchus'
  | 'sagittarius'
  | 'capricornus'
  | 'aquarius'
  | 'pisces';

export type CelestialBodyId =
  | 'sun'
  | 'moon'
  | 'mercury'
  | 'venus'
  | 'mars'
  | 'jupiter'
  | 'saturn';

export interface AsterismNode {
  x: number; // relative offset in degrees along ecliptic (-12..12)
  y: number; // ecliptic latitude in degrees (-18..18)
  mag: number;
  label?: string;
}

export interface PrimaryStarInfo {
  name: string;
  bayer: string;
  mag: number;
  noteRo: string;
  noteEn: string;
}

export interface ConstellationInfo {
  id: ConstellationId;
  order: number;
  nameRo: string;
  nameEn: string;
  nameLatin: string;
  symbol: string;
  isOphiuchus?: boolean;
  startLonJ2000: number;
  endLonJ2000: number;
  sunDatesLabelRo: string;
  sunDatesLabelEn: string;
  brightestStar: string;
  brightestStarMag: number;
  siderealThemeRo: string;
  siderealThemeEn: string;
  mythologyRo: string;
  mythologyEn: string;
  primaryStars: PrimaryStarInfo[];
  astronomicalNotesRo: string;
  astronomicalNotesEn: string;
  stars: AsterismNode[];
  edges: [number, number][];
}

export interface HorizontalCoords {
  raDeg: number;
  decDeg: number;
  altitudeDeg: number;
  azimuthDeg: number;
  isAboveHorizon: boolean;
}

export interface CelestialBodyPosition extends HorizontalCoords {
  id: CelestialBodyId;
  nameRo: string;
  nameEn: string;
  symbol: string;
  color: string;
  tropicalLon: number;
  siderealLonLahiri: number;
  lonJ2000: number;
  latitudeDeg: number;
  distanceAU: number;
  isRetrograde: boolean;
  constellationId: ConstellationId;
  lahiriSignName: string;
  degreeInConstellation: number;
  speedDegPerDay: number;
}

export type EventCategory = 'astrologic-sideral' | 'astronomic';

export interface AstroEvent {
  id: string;
  title: string;
  category: EventCategory;
  statusLabel: string;
  dateIso: string;
  displayTime: string;
  constellationId: ConstellationId;
  secondaryConstellationId?: ConstellationId;
  involvedBodies: CelestialBodyId[];
  exactDegreeLabel: string;
  orbDeg?: number;
  visibility: string;
  summary: string;
  scientificContext: string;
  siderealInterpretation: string;
  historicalComparisonId: string;
  highlightOphiuchus?: boolean;
}

export interface MoonStatus {
  phaseAngleDeg: number;
  illuminationPct: number;
  ageDays: number;
  phaseName: string;
  nextFullMoonDays: number;
  nextNewMoonDays: number;
}

export interface ConstellationSkyPoint extends HorizontalCoords {
  id: ConstellationId;
  lonJ2000: number;
  starsAltAz: {
    altitudeDeg: number;
    azimuthDeg: number;
    mag: number;
    label?: string;
  }[];
}

export interface EclipticSample {
  lonJ2000: number;
  constellationId: ConstellationId;
  altitudeDeg: number;
  azimuthDeg: number;
  isAboveHorizon: boolean;
}

export interface EclipticBoundaryMarker {
  constellationId: ConstellationId;
  boundaryLonJ2000: number;
  altitudeDeg: number;
  azimuthDeg: number;
  isAboveHorizon: boolean;
  tickStartAlt: number;
  tickStartAz: number;
  tickEndAlt: number;
  tickEndAz: number;
}

export interface EclipticOverlayData {
  samples: EclipticSample[];
  boundaries: EclipticBoundaryMarker[];
}

export interface ObservatorySnapshot {
  timestampIso: string;
  julianDate: number;
  ayanamsaLahiriDeg: number;
  localSiderealTimeLabel: string;
  observerLat: number;
  observerLon: number;
  bodies: CelestialBodyPosition[];
  constellationSkyPoints: ConstellationSkyPoint[];
  eclipticOverlay: EclipticOverlayData;
  moonStatus: MoonStatus;
  events: AstroEvent[];
}

export interface LunarCalendarDate {
  isValid: boolean;
  gregorianIso: string;
  gregorianFormatted: string;
  cycleYear: number;
  daysSinceEpoch: number;
  dayOfCycle: number; // 1..365 (or 366 with leap day)
  monthIndex: number | null; // 1..13 or null on Day Out of Time / Leap Day
  monthName: string | null;
  dayOfMonth: number | null; // 1..28 or null
  weekOfMonth: number | null; // 1..4
  weekdayIndex: number | null; // 1..7
  weekdayName: string | null;
  isDayOutOfTime: boolean;
  isLeapDay: boolean;
  note: string;
}

export interface LunarMonthDefinition {
  index: number;
  nameRo: string;
  nameEn: string;
  anchorThemeRo: string;
  anchorThemeEn: string;
  constellationFocus: ConstellationId;
}

export interface TriviaFact {
  id: string;
  category: 'stele' | 'constelatii' | 'ophiuchus' | 'mecanica';
  titleRo: string;
  titleEn: string;
  subjectRo: string;
  subjectEn: string;
  constellationId?: ConstellationId;
  metricLabelRo: string;
  metricLabelEn: string;
  summaryRo: string;
  summaryEn: string;
  detailRo: string;
  detailEn: string;
}

export interface HistoricalComparison {
  id: string;
  titleRo: string;
  titleEn: string;
  dateRo: string;
  dateEn: string;
  year: number;
  typeRo: string;
  typeEn: string;
  constellationId: ConstellationId;
  modernAnalogRo: string;
  modernAnalogEn: string;
  historicalFactRo: string;
  historicalFactEn: string;
  comparisonMetrics: {
    labelRo: string;
    labelEn: string;
    historicalValueRo: string;
    historicalValueEn: string;
    modernValueRo: string;
    modernValueEn: string;
  }[];
}
