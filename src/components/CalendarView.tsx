import React, { useEffect, useMemo, useState } from 'react';
import { CONSTELLATION_MAP, getConstellationName } from '../data/constellations';
import { LUNAR_MONTHS_13 } from '../data/triviaAndHistory';
import { UI_TRANSLATIONS } from '../i18n/translations';
import { Language, LunarCalendarDate } from '../types/astronomy';
import { getObservatorySnapshot } from '../utils/astronomy';
import {
  getCycleYearLabel,
  getDayOutOfTimeForCycle,
  getDaysInLunarMonth,
  getLunarCalendarDate
} from '../utils/lunarCalendar';
import { ConstellationIcon } from './ConstellationIcon';

interface CalendarViewProps {
  todayDate: Date;
  lang: Language;
  onInspectInObservatory: (date: Date) => void;
}

export const CalendarView: React.FC<CalendarViewProps> = ({
  todayDate,
  lang,
  onInspectInObservatory
}) => {
  const t = UI_TRANSLATIONS[lang];
  const todayLunar = useMemo(() => getLunarCalendarDate(todayDate, lang), [todayDate, lang]);
  const defaultCycleYear = todayLunar.isValid ? todayLunar.cycleYear : 37;
  const defaultMonth = todayLunar.monthIndex ?? 13;

  const [cycleYear, setCycleYear] = useState<number>(defaultCycleYear);
  const [selectedMonth, setSelectedMonth] = useState<number>(defaultMonth);
  const [selectedDayIso, setSelectedDayIso] = useState<string>(
    todayLunar.isValid ? todayLunar.gregorianIso : '1990-06-19'
  );

  const selectedDay: LunarCalendarDate = useMemo(
    () => getLunarCalendarDate(selectedDayIso, lang),
    [selectedDayIso, lang]
  );

  // Keep selectedDayIso synced if todayDate changes via presets
  useEffect(() => {
    if (todayLunar.isValid && !selectedDayIso) {
      setSelectedDayIso(todayLunar.gregorianIso);
    }
  }, [todayLunar, selectedDayIso]);

  const monthDays = useMemo(
    () => getDaysInLunarMonth(cycleYear, selectedMonth, lang),
    [cycleYear, selectedMonth, lang]
  );
  const dayOutOfTime = useMemo(() => getDayOutOfTimeForCycle(cycleYear, lang), [cycleYear, lang]);
  const monthDef = LUNAR_MONTHS_13[selectedMonth - 1];

  const selectedDaySky = useMemo(() => {
    const [y, m, d] = selectedDay.gregorianIso.split('-').map(Number);
    return getObservatorySnapshot(new Date(y, m - 1, d, 20, 0, 0), lang);
  }, [selectedDay.gregorianIso, lang]);

  const sunBody = selectedDaySky.bodies.find((b) => b.id === 'sun')!;
  const moonBody = selectedDaySky.bodies.find((b) => b.id === 'moon')!;
  const sunConst = CONSTELLATION_MAP[sunBody.constellationId];
  const moonConst = CONSTELLATION_MAP[moonBody.constellationId];

  const jumpToToday = () => {
    if (!todayLunar.isValid) return;
    setCycleYear(todayLunar.cycleYear);
    setSelectedMonth(todayLunar.monthIndex ?? 13);
    setSelectedDayIso(todayLunar.gregorianIso);
  };

  const jumpToEpochStart = () => {
    setCycleYear(1);
    setSelectedMonth(1);
    setSelectedDayIso('1990-06-19');
  };

  const jumpToDayOutOfTime = () => {
    setSelectedDayIso(dayOutOfTime.gregorianIso);
  };

  const isCurrentCycle = todayLunar.isValid && todayLunar.cycleYear === cycleYear;

  return (
    <div className="space-y-8">
      {/* Header & Controls */}
      <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-[#1A2336]">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#94A3B8] mb-2">
            <span className="text-[#D4AF37] font-medium">{t.calendar.eyebrow1}</span>
            <span aria-hidden="true">·</span>
            <span>{t.calendar.eyebrow2}</span>
            <span aria-hidden="true">·</span>
            <span>{t.calendar.eyebrow3}</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#F8FAFC] text-balance">
            {t.calendar.title}
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-[#94A3B8] leading-relaxed">
            {t.calendar.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={jumpToToday}
            className="px-3.5 py-2 text-xs font-semibold rounded-md bg-[#D4AF37] text-[#07090E] hover:bg-[#E5C158] transition-colors cursor-pointer whitespace-nowrap"
          >
            {t.calendar.btnToday}
          </button>
          <button
            type="button"
            onClick={jumpToDayOutOfTime}
            className="px-3.5 py-2 text-xs font-semibold rounded-md border border-[#38BDF8]/50 bg-[#0C1526] text-[#7DD3FC] hover:border-[#38BDF8] transition-colors cursor-pointer whitespace-nowrap"
          >
            {t.calendar.btnDayOutOfTime}
          </button>
          <button
            type="button"
            onClick={jumpToEpochStart}
            className="px-3.5 py-2 text-xs font-medium rounded-md border border-[#1E293B] bg-[#0B101B] text-[#CBD5E1] hover:border-[#475569] transition-colors cursor-pointer whitespace-nowrap"
          >
            {t.calendar.btnEpoch}
          </button>
        </div>
      </section>

      {/* Current Highlight Ribbon */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="rounded-lg border border-[#D4AF37]/40 bg-[#101624] p-4">
          <div className="text-xs text-[#D4AF37] font-medium">{t.calendar.currentMonthCard}</div>
          <div className="mt-1 font-display text-2xl font-semibold text-[#F8FAFC]">
            {todayLunar.isDayOutOfTime
              ? t.calendar.dayOutOfTimeCard
              : `${t.calendar.monthLabel} ${todayLunar.monthIndex} · ${todayLunar.monthName}`}
          </div>
          <div className="mt-1 text-xs text-[#94A3B8]">
            {getCycleYearLabel(todayLunar.cycleYear, lang)}
          </div>
        </div>

        <div className="rounded-lg border border-[#D4AF37]/40 bg-[#101624] p-4">
          <div className="text-xs text-[#D4AF37] font-medium">{t.calendar.currentDayCard}</div>
          <div className="mt-1 font-display text-2xl font-semibold text-[#F3E5AB]">
            {todayLunar.isDayOutOfTime
              ? `${t.calendar.day365Tag} · ${t.calendar.dayOutOfTimeCard}`
              : todayLunar.isLeapDay
              ? t.home.leapDayLabel
              : `${t.calendar.dayLabel} ${todayLunar.dayOfMonth} ${t.calendar.dayOf28}`}
          </div>
          <div className="mt-1 font-mono tabular-nums text-xs text-[#94A3B8]">
            {todayLunar.gregorianFormatted} · {t.calendar.dayLabel} {todayLunar.dayOfCycle}/365
          </div>
        </div>

        <div className="rounded-lg border border-[#38BDF8]/40 bg-[#0B1322] p-4">
          <div className="text-xs text-[#38BDF8] font-medium">
            {t.calendar.dayOutOfTimeCard} ({t.calendar.yearPrefix} {cycleYear})
          </div>
          <div className="mt-1 font-display text-2xl font-semibold text-[#F8FAFC]">
            {dayOutOfTime.gregorianFormatted}
          </div>
          <div className="mt-1 text-xs text-[#94A3B8]">{t.calendar.dayOutOfTimeSub}</div>
        </div>
      </section>

      {/* Cycle Year Selector + 13 Month Strip */}
      <section className="rounded-lg border border-[#1A2336] bg-[#0B101B] p-5 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#1A2336]">
          <div>
            <h2 className="font-display text-2xl font-semibold text-[#F8FAFC]">
              {getCycleYearLabel(cycleYear, lang)}
            </h2>
            <p className="text-xs text-[#94A3B8]">{t.calendar.selectHint}</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={cycleYear <= 1}
              onClick={() => setCycleYear((y) => Math.max(1, y - 1))}
              className="px-3 py-1.5 text-xs font-medium rounded border border-[#1E293B] bg-[#0D1320] text-[#CBD5E1] disabled:opacity-40 hover:border-[#475569] cursor-pointer"
            >
              {t.calendar.prevYear}
            </button>
            <select
              aria-label={t.calendar.yearPrefix}
              value={cycleYear}
              onChange={(e) => setCycleYear(Number(e.target.value))}
              className="rounded border border-[#24324B] bg-[#0D1320] px-3 py-1.5 text-xs font-mono tabular-nums text-[#F8FAFC]"
            >
              {Array.from({ length: 50 }, (_, idx) => idx + 1).map((yr) => (
                <option key={yr} value={yr}>
                  {t.calendar.yearPrefix} {yr} ({1989 + yr}–{1990 + yr})
                </option>
              ))}
            </select>
            <button
              type="button"
              disabled={cycleYear >= 50}
              onClick={() => setCycleYear((y) => Math.min(50, y + 1))}
              className="px-3 py-1.5 text-xs font-medium rounded border border-[#1E293B] bg-[#0D1320] text-[#CBD5E1] disabled:opacity-40 hover:border-[#475569] cursor-pointer"
            >
              {t.calendar.nextYear}
            </button>
          </div>
        </div>

        {/* 13 Months + Day Out of Time Selector */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
          {LUNAR_MONTHS_13.map((m) => {
            const isSelected = !selectedDay.isDayOutOfTime && selectedMonth === m.index;
            const isTodayMonth = isCurrentCycle && todayLunar.monthIndex === m.index;
            return (
              <button
                key={m.index}
                type="button"
                onClick={() => {
                  setSelectedMonth(m.index);
                  const days = getDaysInLunarMonth(cycleYear, m.index, lang);
                  setSelectedDayIso(days[0].gregorianIso);
                }}
                className={`p-2.5 text-left rounded-md border transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-[#D4AF37] bg-[#182135] text-[#F3E5AB]'
                    : isTodayMonth
                    ? 'border-[#D4AF37]/50 bg-[#12192A] text-[#F8FAFC]'
                    : 'border-[#1A2336] bg-[#0D1320] text-[#CBD5E1] hover:border-[#334155]'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-mono tabular-nums text-[#94A3B8]">
                  <span>
                    {t.calendar.monthLabel} {m.index}
                  </span>
                  {isTodayMonth && <span className="text-[#D4AF37]">{t.calendar.currentTag}</span>}
                </div>
                <div className="mt-0.5 text-xs font-semibold truncate">
                  {lang === 'en' ? m.nameEn : m.nameRo}
                </div>
              </button>
            );
          })}

          <button
            type="button"
            onClick={jumpToDayOutOfTime}
            className={`p-2.5 text-left rounded-md border transition-colors cursor-pointer ${
              selectedDay.isDayOutOfTime
                ? 'border-[#38BDF8] bg-[#0E223A] text-[#BAE6FD]'
                : 'border-[#38BDF8]/40 bg-[#0B1628] text-[#7DD3FC] hover:border-[#38BDF8]'
            }`}
          >
            <div className="flex items-center justify-between text-[11px] font-mono tabular-nums">
              <span>{t.calendar.day365Tag}</span>
              {isCurrentCycle && todayLunar.isDayOutOfTime && <span>{t.calendar.todayTag}</span>}
            </div>
            <div className="mt-0.5 text-xs font-semibold truncate">{t.calendar.dayOutOfTimeCard}</div>
          </button>
        </div>

        {/* Main 28-day grid + Day Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
          <div className="lg:col-span-8">
            {selectedDay.isDayOutOfTime ? (
              <div className="rounded-lg border border-[#38BDF8]/50 bg-[#0A172B] p-6 sm:p-8 space-y-4">
                <div className="text-xs font-mono text-[#38BDF8]">
                  {t.calendar.day365Tag.toUpperCase()} / 365
                </div>
                <h3 className="font-display text-3xl font-semibold text-[#F8FAFC]">
                  {t.calendar.dayOutOfTimeCard} — {dayOutOfTime.gregorianFormatted}
                </h3>
                <p className="text-sm text-[#CBD5E1] leading-relaxed max-w-2xl">
                  {t.calendar.dayOutOfTimeFullDesc}
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedMonth(13);
                      const days = getDaysInLunarMonth(cycleYear, 13, lang);
                      setSelectedDayIso(days[27].gregorianIso);
                    }}
                    className="px-4 py-2 text-xs font-semibold rounded-md border border-[#24324B] bg-[#11192B] text-[#F8FAFC] hover:border-[#D4AF37] cursor-pointer"
                  >
                    {t.calendar.viewMonth13Day28}
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-[#F3E5AB]">
                      {t.calendar.monthLabel} {selectedMonth} ·{' '}
                      {lang === 'en' ? monthDef.nameEn : monthDef.nameRo}
                    </h3>
                    <p className="text-xs text-[#94A3B8]">
                      {lang === 'en' ? monthDef.anchorThemeEn : monthDef.anchorThemeRo}
                    </p>
                  </div>
                  <span className="font-mono tabular-nums text-xs text-[#94A3B8]">
                    {monthDays[0]?.gregorianFormatted} – {monthDays[27]?.gregorianFormatted}
                  </span>
                </div>

                <div className="grid grid-cols-7 gap-1.5 mb-1.5">
                  {t.calendar.weekdays.map((wh) => (
                    <div
                      key={wh}
                      className="py-1.5 text-center text-[11px] font-medium text-[#94A3B8] truncate"
                    >
                      {wh}
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-7 gap-1.5">
                  {monthDays.map((d) => {
                    const isSelected = selectedDay.gregorianIso === d.gregorianIso;
                    const isToday = todayLunar.gregorianIso === d.gregorianIso;
                    return (
                      <button
                        key={d.gregorianIso}
                        type="button"
                        onClick={() => setSelectedDayIso(d.gregorianIso)}
                        className={`min-h-[68px] p-2 rounded-md border text-left flex flex-col justify-between transition-colors cursor-pointer ${
                          isSelected
                            ? 'border-[#D4AF37] bg-[#1B253B] text-[#F8FAFC]'
                            : isToday
                            ? 'border-[#D4AF37]/70 bg-[#141D30] text-[#F3E5AB]'
                            : 'border-[#1A2336] bg-[#0D1320] text-[#CBD5E1] hover:border-[#334155]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1 w-full">
                          <span className="font-mono tabular-nums text-sm font-semibold">
                            {d.dayOfMonth}
                          </span>
                          {isToday && (
                            <span className="text-[10px] font-semibold text-[#D4AF37]">
                              {t.calendar.todayTag}
                            </span>
                          )}
                        </div>
                        <span className="font-mono tabular-nums text-[10px] text-[#94A3B8] truncate">
                          {d.gregorianIso.slice(8, 10)}.{d.gregorianIso.slice(5, 7)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Day Detail Inspector */}
          <aside className="lg:col-span-4 rounded-lg border border-[#1A2336] bg-[#0D1320] p-5 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="pb-3 border-b border-[#1A2336]">
                <div className="text-xs text-[#94A3B8]">{t.calendar.inspectorTitle}</div>
                <h4 className="mt-1 font-display text-2xl font-semibold text-[#F3E5AB]">
                  {selectedDay.isDayOutOfTime
                    ? t.calendar.dayOutOfTimeCard
                    : `${t.calendar.monthLabel} ${selectedDay.monthIndex} · ${t.calendar.dayLabel} ${selectedDay.dayOfMonth}`}
                </h4>
                <div className="mt-1 font-mono tabular-nums text-xs text-[#94A3B8]">
                  {selectedDay.gregorianFormatted} · {t.calendar.dayLabel} {selectedDay.dayOfCycle}/365
                </div>
              </div>

              <div className="space-y-2.5 text-sm">
                <div className="flex justify-between gap-2">
                  <span className="text-[#94A3B8]">{t.calendar.moonPhase}</span>
                  <span className="font-medium text-[#E2E8F0] text-right">
                    {selectedDaySky.moonStatus.phaseName} ({selectedDaySky.moonStatus.illuminationPct}%)
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#94A3B8]">{t.calendar.moonConst}</span>
                  <span
                    className={`font-medium text-right inline-flex items-center gap-1.5 ${
                      moonConst.isOphiuchus ? 'text-[#38BDF8]' : 'text-[#E2E8F0]'
                    }`}
                  >
                    <ConstellationIcon id={moonConst.id} className="w-3.5 h-3.5" />
                    <span>{getConstellationName(moonConst, lang)}</span>
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-[#94A3B8]">{t.calendar.sunConst}</span>
                  <span
                    className={`font-medium text-right inline-flex items-center gap-1.5 ${
                      sunConst.isOphiuchus ? 'text-[#38BDF8]' : 'text-[#F3E5AB]'
                    }`}
                  >
                    <ConstellationIcon id={sunConst.id} className="w-3.5 h-3.5" />
                    <span>{getConstellationName(sunConst, lang)}</span>
                  </span>
                </div>
                {selectedDay.weekdayName && (
                  <div className="flex justify-between gap-2">
                    <span className="text-[#94A3B8]">{t.calendar.lunarWeekday}</span>
                    <span className="text-[#CBD5E1]">{selectedDay.weekdayName}</span>
                  </div>
                )}
              </div>

              <p className="pt-3 border-t border-[#1A2336] text-xs text-[#94A3B8] leading-relaxed">
                {selectedDay.note}
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                const [y, m, d] = selectedDay.gregorianIso.split('-').map(Number);
                onInspectInObservatory(new Date(y, m - 1, d, 21, 0, 0));
              }}
              className="w-full px-4 py-2.5 text-xs font-semibold rounded-md bg-[#162138] text-[#F3E5AB] border border-[#24324B] hover:border-[#D4AF37] transition-colors cursor-pointer"
            >
              {t.calendar.openInObservatory}
            </button>
          </aside>
        </div>
      </section>
    </div>
  );
};
