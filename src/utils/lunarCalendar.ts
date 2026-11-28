import { LUNAR_MONTHS_13 } from '../data/triviaAndHistory';
import { Language, LunarCalendarDate } from '../types/astronomy';

const EPOCH_YEAR = 1990;
const EPOCH_MONTH = 6; // June (1-based)
const EPOCH_DAY = 19;

const WEEKDAYS_RO = [
  'Ziua 1 · Soare',
  'Ziua 2 · Lună',
  'Ziua 3 · Marte',
  'Ziua 4 · Mercur',
  'Ziua 5 · Jupiter',
  'Ziua 6 · Venus',
  'Ziua 7 · Saturn'
];

const WEEKDAYS_EN = [
  'Day 1 · Sun',
  'Day 2 · Moon',
  'Day 3 · Mars',
  'Day 4 · Mercury',
  'Day 5 · Jupiter',
  'Day 6 · Venus',
  'Day 7 · Saturn'
];

const MONTHS_RO_LONG = [
  'Ianuarie',
  'Februarie',
  'Martie',
  'Aprilie',
  'Mai',
  'Iunie',
  'Iulie',
  'August',
  'Septembrie',
  'Octombrie',
  'Noiembrie',
  'Decembrie'
];

const MONTHS_EN_LONG = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December'
];

function toUtcNoonMs(year: number, month1: number, day: number): number {
  return Date.UTC(year, month1 - 1, day, 12, 0, 0, 0);
}

function daysBetweenUtcDates(
  y1: number,
  m1: number,
  d1: number,
  y2: number,
  m2: number,
  d2: number
): number {
  const ms1 = toUtcNoonMs(y1, m1, d1);
  const ms2 = toUtcNoonMs(y2, m2, d2);
  return Math.round((ms2 - ms1) / 86400000);
}

export function isGregorianLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

export function formatGregorianDate(
  year: number,
  month1: number,
  day: number,
  lang: Language = 'ro'
): string {
  if (lang === 'en') {
    return `${MONTHS_EN_LONG[month1 - 1]} ${day}, ${year}`;
  }
  return `${day} ${MONTHS_RO_LONG[month1 - 1]} ${year}`;
}

export function toIsoDateString(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function parseLocalIsoDate(iso: string): { year: number; month1: number; day: number } {
  const [yStr, mStr, dStr] = iso.split('-');
  return {
    year: Number(yStr),
    month1: Number(mStr),
    day: Number(dStr)
  };
}

/**
 * Convertește o dată gregoriană (de la 19.06.1990 încolo) în calendarul lunar
 * de 13 luni × 28 de zile + „Ziua în Afara Timpului” (18 Iunie).
 */
export function getLunarCalendarDate(
  input: Date | string,
  lang: Language = 'ro'
): LunarCalendarDate {
  let year: number;
  let month1: number;
  let day: number;

  if (typeof input === 'string') {
    const parsed = parseLocalIsoDate(input);
    year = parsed.year;
    month1 = parsed.month1;
    day = parsed.day;
  } else {
    year = input.getFullYear();
    month1 = input.getMonth() + 1;
    day = input.getDate();
  }

  const gregorianIso = `${year}-${String(month1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  const gregorianFormatted = formatGregorianDate(year, month1, day, lang);
  const daysSinceEpoch = daysBetweenUtcDates(EPOCH_YEAR, EPOCH_MONTH, EPOCH_DAY, year, month1, day);

  if (daysSinceEpoch < 0) {
    return {
      isValid: false,
      gregorianIso,
      gregorianFormatted,
      cycleYear: 0,
      daysSinceEpoch,
      dayOfCycle: 0,
      monthIndex: null,
      monthName: null,
      dayOfMonth: null,
      weekOfMonth: null,
      weekdayIndex: null,
      weekdayName: null,
      isDayOutOfTime: false,
      isLeapDay: false,
      note:
        lang === 'en'
          ? 'Date precedes the calendar epoch (19.06.1990).'
          : 'Dată anterioară epocii calendarului (19.06.1990).'
    };
  }

  const isBeforeJune19 = month1 < 6 || (month1 === 6 && day < 19);
  const cycleStartGregorianYear = isBeforeJune19 ? year - 1 : year;
  const cycleYear = cycleStartGregorianYear - EPOCH_YEAR + 1;

  const dayIndex0 = daysBetweenUtcDates(
    cycleStartGregorianYear,
    6,
    19,
    year,
    month1,
    day
  );

  const endGregorianYear = cycleStartGregorianYear + 1;
  const cycleHasLeapDay = isGregorianLeapYear(endGregorianYear);

  if (cycleHasLeapDay && month1 === 2 && day === 29) {
    return {
      isValid: true,
      gregorianIso,
      gregorianFormatted,
      cycleYear,
      daysSinceEpoch,
      dayOfCycle: dayIndex0 + 1,
      monthIndex: null,
      monthName: null,
      dayOfMonth: null,
      weekOfMonth: null,
      weekdayIndex: null,
      weekdayName: null,
      isDayOutOfTime: false,
      isLeapDay: true,
      note:
        lang === 'en'
          ? 'Solar Leap Day (Feb 29) — intercalary adjustment keeping permanent alignment with the solar year.'
          : 'Zi Solară Bisectă (29 Februarie) — ajustare intercalară pentru păstrarea armoniei cu anul solar.'
    };
  }

  let lunarDay0 = dayIndex0;
  if (cycleHasLeapDay) {
    const leapDayIndex0 = daysBetweenUtcDates(
      cycleStartGregorianYear,
      6,
      19,
      endGregorianYear,
      2,
      29
    );
    if (dayIndex0 > leapDayIndex0) {
      lunarDay0 = dayIndex0 - 1;
    }
  }

  if (lunarDay0 === 364) {
    return {
      isValid: true,
      gregorianIso,
      gregorianFormatted,
      cycleYear,
      daysSinceEpoch,
      dayOfCycle: 365,
      monthIndex: null,
      monthName: lang === 'en' ? 'Day Out of Time' : 'Ziua în Afara Timpului',
      dayOfMonth: null,
      weekOfMonth: null,
      weekdayIndex: null,
      weekdayName: null,
      isDayOutOfTime: true,
      isLeapDay: false,
      note:
        lang === 'en'
          ? '365th day of the cycle — a timeless bridge between the 13 moons (364 days) and the new solar year on June 19.'
          : 'Ziua a 365-a a anului — prag de contemplare între cele 13 luni (364 zile) și noul an solar de la 19 Iunie.'
    };
  }

  const monthIndex = Math.floor(lunarDay0 / 28) + 1;
  const dayOfMonth = (lunarDay0 % 28) + 1;
  const weekOfMonth = Math.floor((dayOfMonth - 1) / 7) + 1;
  const weekdayIndex = ((dayOfMonth - 1) % 7) + 1;
  const monthDef = LUNAR_MONTHS_13[monthIndex - 1];

  return {
    isValid: true,
    gregorianIso,
    gregorianFormatted,
    cycleYear,
    daysSinceEpoch,
    dayOfCycle: lunarDay0 + 1,
    monthIndex,
    monthName: lang === 'en' ? monthDef.nameEn : monthDef.nameRo,
    dayOfMonth,
    weekOfMonth,
    weekdayIndex,
    weekdayName: lang === 'en' ? WEEKDAYS_EN[weekdayIndex - 1] : WEEKDAYS_RO[weekdayIndex - 1],
    isDayOutOfTime: false,
    isLeapDay: false,
    note: lang === 'en' ? monthDef.anchorThemeEn : monthDef.anchorThemeRo
  };
}

export function getDaysInLunarMonth(
  cycleYear: number,
  monthIndex: number,
  lang: Language = 'ro'
): LunarCalendarDate[] {
  const startGregYear = EPOCH_YEAR + cycleYear - 1;
  const endGregYear = startGregYear + 1;
  const hasLeap = isGregorianLeapYear(endGregYear);
  const leapDayOffset = hasLeap
    ? daysBetweenUtcDates(startGregYear, 6, 19, endGregYear, 2, 29)
    : 999;

  const targetLunarStart = (monthIndex - 1) * 28;
  const results: LunarCalendarDate[] = [];

  for (let offset = 0; offset < 28; offset++) {
    const lunarIdx = targetLunarStart + offset;
    const utcOffset = lunarIdx >= leapDayOffset ? lunarIdx + 1 : lunarIdx;
    const d = new Date(Date.UTC(startGregYear, 5, 19 + utcOffset, 12, 0, 0));
    const iso = `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}-${String(
      d.getUTCDate()
    ).padStart(2, '0')}`;
    results.push(getLunarCalendarDate(iso, lang));
  }

  return results;
}

export function getDayOutOfTimeForCycle(cycleYear: number, lang: Language = 'ro'): LunarCalendarDate {
  const endGregYear = EPOCH_YEAR + cycleYear;
  return getLunarCalendarDate(`${endGregYear}-06-18`, lang);
}

export function getCycleYearLabel(cycleYear: number, lang: Language = 'ro'): string {
  const startYear = EPOCH_YEAR + cycleYear - 1;
  const endYear = startYear + 1;
  return lang === 'en'
    ? `Year ${cycleYear} (19.06.${startYear} – 18.06.${endYear})`
    : `Anul ${cycleYear} (19.06.${startYear} – 18.06.${endYear})`;
}
