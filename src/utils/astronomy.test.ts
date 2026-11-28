import test from 'node:test';
import assert from 'node:assert/strict';
import {
  eclipticToHorizontal,
  getConstellationFromJ2000Lon,
  getObservatorySnapshot
} from './astronomy';
import {
  getDayOutOfTimeForCycle,
  getDaysInLunarMonth,
  getLunarCalendarDate
} from './lunarCalendar';
import { HISTORICAL_COMPARISONS } from '../data/triviaAndHistory';
import { CONSTELLATION_MAP, ZODIAC_CONSTELLATIONS } from '../data/constellations';

test('calendarul lunar incepe exact la 19.06.1990 (Anul 1, Luna 1, Ziua 1)', () => {
  const start = getLunarCalendarDate('1990-06-19', 'ro');
  assert.equal(start.isValid, true);
  assert.equal(start.cycleYear, 1);
  assert.equal(start.monthIndex, 1);
  assert.equal(start.dayOfMonth, 1);
  assert.equal(start.isDayOutOfTime, false);

  const startEn = getLunarCalendarDate('1990-06-19', 'en');
  assert.equal(startEn.monthName, 'Solstice Moon');
  assert.equal(startEn.weekdayName, 'Day 1 · Sun');

  const before = getLunarCalendarDate('1990-06-18', 'ro');
  assert.equal(before.isValid, false);
});

test('calendarul are 13 luni x 28 zile (364) + Ziua in Afara Timpului (365)', () => {
  const lastLunarDay = getLunarCalendarDate('1991-06-17', 'ro');
  assert.equal(lastLunarDay.cycleYear, 1);
  assert.equal(lastLunarDay.monthIndex, 13);
  assert.equal(lastLunarDay.dayOfMonth, 28);
  assert.equal(lastLunarDay.dayOfCycle, 364);
  assert.equal(lastLunarDay.isDayOutOfTime, false);

  const dayOutOfTime = getLunarCalendarDate('1991-06-18', 'en');
  assert.equal(dayOutOfTime.cycleYear, 1);
  assert.equal(dayOutOfTime.isDayOutOfTime, true);
  assert.equal(dayOutOfTime.dayOfCycle, 365);
  assert.equal(dayOutOfTime.monthName, 'Day Out of Time');

  const nextYearStart = getLunarCalendarDate('1991-06-19', 'ro');
  assert.equal(nextYearStart.cycleYear, 2);
  assert.equal(nextYearStart.monthIndex, 1);
  assert.equal(nextYearStart.dayOfMonth, 1);
});

test('anul bisect pastreaza alinierea solara la 19 Iunie si Ziua in Afara Timpului la 18 Iunie', () => {
  const leapDay = getLunarCalendarDate('2024-02-29', 'ro');
  assert.equal(leapDay.isValid, true);
  assert.equal(leapDay.isLeapDay, true);
  assert.equal(leapDay.cycleYear, 34);

  const dot2024 = getLunarCalendarDate('2024-06-18', 'ro');
  assert.equal(dot2024.cycleYear, 34);
  assert.equal(dot2024.isDayOutOfTime, true);

  const newYear2024 = getLunarCalendarDate('2024-06-19', 'ro');
  assert.equal(newYear2024.cycleYear, 35);
  assert.equal(newYear2024.monthIndex, 1);
  assert.equal(newYear2024.dayOfMonth, 1);
});

test('data 2026-11-27 si listarea celor 28 de zile dintr-o luna sunt consistente', () => {
  const today = getLunarCalendarDate('2026-11-27', 'ro');
  assert.equal(today.isValid, true);
  assert.equal(today.cycleYear, 37);
  assert.equal(today.monthIndex, 6);
  assert.equal(today.dayOfMonth, 22);

  const days = getDaysInLunarMonth(37, 6, 'en');
  assert.equal(days.length, 28);
  assert.equal(days[0].dayOfMonth, 1);
  assert.equal(days[27].dayOfMonth, 28);

  const dot37 = getDayOutOfTimeForCycle(37, 'en');
  assert.equal(dot37.isDayOutOfTime, true);
  assert.equal(dot37.gregorianIso, '2027-06-18');
});

test('zodiacul sideral include constelatia Ophiuchus si pozitioneaza corect Soarele', () => {
  const ophCheck = getConstellationFromJ2000Lon(255.0);
  assert.equal(ophCheck.constellationId, 'ophiuchus');

  const nov27 = getObservatorySnapshot(new Date('2026-11-27T12:00:00Z'), 'ro');
  const sunNov27 = nov27.bodies.find((b) => b.id === 'sun')!;
  assert.equal(sunNov27.constellationId, 'scorpius');

  const dec05 = getObservatorySnapshot(new Date('2026-12-05T12:00:00Z'), 'en');
  const sunDec05 = dec05.bodies.find((b) => b.id === 'sun')!;
  assert.equal(sunDec05.constellationId, 'ophiuchus');
  assert.equal(sunDec05.nameEn, 'Sun');
  assert.ok(dec05.events.some((e) => e.title.includes('Ophiuchus')));
});

test('coordonatele orizontale Alt/Az si punctele pe cer pentru Ophiuchus sunt valide', () => {
  const hor = eclipticToHorizontal(0, 0, 0, 45);
  // Vernal equinox on meridian at lat 45N -> altitude 45 deg, azimuth 180 deg (South)
  assert.ok(Math.abs(hor.altitudeDeg - 45) < 0.1);
  assert.ok(Math.abs(hor.azimuthDeg - 180) < 0.1);

  const snap = getObservatorySnapshot(new Date('2026-06-21T21:00:00Z'), 'en', 44.4268, 26.1025);
  assert.equal(snap.constellationSkyPoints.length, 13);
  const ophSky = snap.constellationSkyPoints.find((c) => c.id === 'ophiuchus')!;
  assert.ok(ophSky);
  assert.ok(ophSky.starsAltAz.length >= 6);
  assert.ok(ophSky.altitudeDeg >= -90 && ophSky.altitudeDeg <= 90);
  assert.ok(ophSky.azimuthDeg >= 0 && ophSky.azimuthDeg < 360);
});

test('evenimentele generate au constelatii si comparatii istorice valide', () => {
  const snapshot = getObservatorySnapshot(new Date('2026-12-05T18:00:00Z'), 'en');
  assert.equal(snapshot.bodies.length, 7);
  assert.ok(snapshot.events.length >= 2);
  const historyIds = new Set(HISTORICAL_COMPARISONS.map((h) => h.id));
  for (const ev of snapshot.events) {
    assert.ok(CONSTELLATION_MAP[ev.constellationId], `Constelatie invalida: ${ev.constellationId}`);
    assert.ok(historyIds.has(ev.historicalComparisonId), `Istorie invalida: ${ev.historicalComparisonId}`);
  }
});

test('toate cele 13 constelatii au mitologie bilingva si stele principale valide', () => {
  assert.equal(ZODIAC_CONSTELLATIONS.length, 13);
  for (const c of ZODIAC_CONSTELLATIONS) {
    assert.ok(c.mythologyRo.length > 30, `Lipsa mitologie RO: ${c.id}`);
    assert.ok(c.mythologyEn.length > 30, `Lipsa mitologie EN: ${c.id}`);
    assert.ok(c.primaryStars.length >= 3, `Prea putine stele principale: ${c.id}`);
    for (const s of c.primaryStars) {
      assert.ok(s.name.length > 0 && s.bayer.length > 0);
      assert.ok(typeof s.mag === 'number');
      assert.ok(s.noteRo.length > 3 && s.noteEn.length > 3);
    }
  }
});

test('eclipticOverlay contine toate cele 13 granite inclusiv Ophiuchus', () => {
  const snap = getObservatorySnapshot(new Date('2026-12-05T19:00:00Z'), 'en', 44.4268, 26.1025);
  assert.equal(snap.eclipticOverlay.boundaries.length, 13);
  assert.ok(snap.eclipticOverlay.samples.length >= 130);

  const ophBoundary = snap.eclipticOverlay.boundaries.find((b) => b.constellationId === 'ophiuchus')!;
  const sagBoundary = snap.eclipticOverlay.boundaries.find((b) => b.constellationId === 'sagittarius')!;
  assert.equal(ophBoundary.boundaryLonJ2000, 247.64);
  assert.equal(sagBoundary.boundaryLonJ2000, 266.24);
  assert.ok(snap.eclipticOverlay.samples.some((s) => s.constellationId === 'ophiuchus'));
});
