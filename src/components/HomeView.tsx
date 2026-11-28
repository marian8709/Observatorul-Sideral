import React, { useMemo, useState } from 'react';
import { CONSTELLATION_MAP, getConstellationName } from '../data/constellations';
import { UI_TRANSLATIONS } from '../i18n/translations';
import {
  AstroEvent,
  CelestialBodyPosition,
  ConstellationId,
  Language,
  LunarCalendarDate,
  ObservatorySnapshot
} from '../types/astronomy';
import { ConstellationIcon } from './ConstellationIcon';
import { SkyObservatoryCanvas } from './SkyObservatoryCanvas';

interface HomeViewProps {
  snapshot: ObservatorySnapshot;
  lunarToday: LunarCalendarDate;
  observedDate: Date;
  isLiveMode: boolean;
  lang: Language;
  observerPresetId: string;
  onChangeObserverPreset: (id: string) => void;
  onSelectDate: (date: Date) => void;
  onActivateLive: () => void;
  onOpenEvent: (event: AstroEvent) => void;
  onOpenCalendar: () => void;
}

type EventFilter = 'all' | 'astrologic-sideral' | 'astronomic' | 'ophiuchus';

export const HomeView: React.FC<HomeViewProps> = ({
  snapshot,
  lunarToday,
  observedDate,
  isLiveMode,
  lang,
  observerPresetId,
  onChangeObserverPreset,
  onSelectDate,
  onActivateLive,
  onOpenEvent,
  onOpenCalendar
}) => {
  const t = UI_TRANSLATIONS[lang];
  const sunBody = snapshot.bodies.find((b) => b.id === 'sun')!;
  const moonBody = snapshot.bodies.find((b) => b.id === 'moon')!;

  const [selectedConstellationId, setSelectedConstellationId] = useState<ConstellationId>(
    sunBody.constellationId
  );
  const [filter, setFilter] = useState<EventFilter>('all');

  const filteredEvents = useMemo(() => {
    return snapshot.events.filter((ev) => {
      if (filter === 'all') return true;
      if (filter === 'ophiuchus') {
        return (
          ev.constellationId === 'ophiuchus' ||
          ev.secondaryConstellationId === 'ophiuchus' ||
          Boolean(ev.highlightOphiuchus)
        );
      }
      return ev.category === filter;
    });
  }, [snapshot.events, filter]);

  const dateInputVal = `${observedDate.getFullYear()}-${String(
    observedDate.getMonth() + 1
  ).padStart(2, '0')}-${String(observedDate.getDate()).padStart(2, '0')}`;

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.value) return;
    const [y, m, d] = e.target.value.split('-').map(Number);
    const next = new Date(observedDate);
    next.setFullYear(y, m - 1, d);
    onSelectDate(next);
  };

  const applyPreset = (isoDate: string, focusConst?: ConstellationId) => {
    const [y, m, d] = isoDate.split('-').map(Number);
    const next = new Date(y, m - 1, d, 21, 0, 0);
    onSelectDate(next);
    if (focusConst) {
      setSelectedConstellationId(focusConst);
    }
  };

  const handleSelectBodyFromCanvas = (body: CelestialBodyPosition) => {
    const matching = snapshot.events.find((ev) => ev.involvedBodies.includes(body.id));
    if (matching) {
      onOpenEvent(matching);
    }
  };

  const sunConst = CONSTELLATION_MAP[sunBody.constellationId];
  const moonConst = CONSTELLATION_MAP[moonBody.constellationId];
  const anyBodyInOphiuchus = snapshot.bodies.some((b) => b.constellationId === 'ophiuchus');
  const locale = lang === 'en' ? 'en-US' : 'ro-RO';

  return (
    <div className="space-y-8">
      {/* Hero Title + Observatory Temporal Controls */}
      <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-[#1A2336]">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#94A3B8] mb-2">
            {isLiveMode ? (
              <span className="inline-flex items-center gap-1.5 text-[#38BDF8] font-medium">
                <span aria-hidden="true">●</span> {t.home.liveBadge}
              </span>
            ) : (
              <span className="text-[#D4AF37] font-medium">{t.home.simBadge}</span>
            )}
            <span aria-hidden="true">·</span>
            <span>{t.home.zodiacTag}</span>
            <span aria-hidden="true">·</span>
            <span>{t.home.ophTag}</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[#F8FAFC] text-balance">
            {t.home.heroTitle}
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-[#94A3B8] leading-relaxed">
            {t.home.heroSubtitle}
          </p>
        </div>

        {/* Temporal Simulator Toolbar */}
        <div className="flex flex-col gap-2.5 lg:items-end">
          <div className="flex flex-wrap items-center gap-2">
            <label htmlFor="obs-date-input" className="text-xs text-[#94A3B8] whitespace-nowrap">
              {t.home.dateLabel}
            </label>
            <input
              id="obs-date-input"
              type="date"
              value={dateInputVal}
              onChange={handleDateChange}
              className="rounded-md border border-[#24324B] bg-[#0D1320] px-3 py-1.5 text-xs font-mono tabular-nums text-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-[#D4AF37]"
            />
            {!isLiveMode && (
              <button
                type="button"
                onClick={() => {
                  onActivateLive();
                  setSelectedConstellationId(sunBody.constellationId);
                }}
                className="px-3 py-1.5 text-xs font-medium rounded-md border border-[#D4AF37]/50 bg-[#151D2F] text-[#F3E5AB] hover:bg-[#1E2840] transition-colors cursor-pointer whitespace-nowrap"
              >
                {t.home.resetLive}
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => applyPreset('2026-12-05', 'ophiuchus')}
              className="px-2.5 py-1.5 text-xs rounded border border-[#38BDF8]/35 bg-[#0C1526] text-[#7DD3FC] hover:border-[#38BDF8] transition-colors cursor-pointer whitespace-nowrap"
            >
              {t.home.presetOphiuchus}
            </button>
            <button
              type="button"
              onClick={() => applyPreset('2027-06-18', 'taurus')}
              className="px-2.5 py-1.5 text-xs rounded border border-[#D4AF37]/35 bg-[#121622] text-[#F3E5AB] hover:border-[#D4AF37] transition-colors cursor-pointer whitespace-nowrap"
            >
              {t.home.presetDayOutOfTime}
            </button>
            <button
              type="button"
              onClick={() => applyPreset('1990-06-19', 'taurus')}
              className="px-2.5 py-1.5 text-xs rounded border border-[#1E293B] bg-[#0C111C] text-[#CBD5E1] hover:border-[#475569] transition-colors cursor-pointer whitespace-nowrap"
            >
              {t.home.presetEpoch}
            </button>
          </div>
        </div>
      </section>

      {/* 4-Column Live Telemetry Strip */}
      <section
        aria-label={t.home.telemetryTime}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <div className="rounded-lg border border-[#1A2336] bg-[#0B101B] p-4">
          <div className="text-xs text-[#94A3B8]">{t.home.telemetryTime}</div>
          <div className="mt-1 font-mono tabular-nums text-xl font-semibold text-[#F8FAFC]">
            {observedDate.toLocaleTimeString(locale, {
              hour: '2-digit',
              minute: '2-digit',
              second: '2-digit',
              hour12: false
            })}
          </div>
          <div className="mt-1 font-mono tabular-nums text-xs text-[#94A3B8]">
            {observedDate.toLocaleDateString(locale, {
              day: '2-digit',
              month: 'short',
              year: 'numeric'
            })}{' '}
            · LST {snapshot.localSiderealTimeLabel}
          </div>
        </div>

        <div className="rounded-lg border border-[#1A2336] bg-[#0B101B] p-4">
          <div className="text-xs text-[#94A3B8]">{t.home.telemetrySun}</div>
          <div className="mt-1 font-display text-2xl font-semibold text-[#F3E5AB] flex items-center gap-2">
            <ConstellationIcon id={sunConst.id} className="w-5 h-5 text-[#D4AF37]" />
            <span>{getConstellationName(sunConst, lang)}</span>
          </div>
          <div className="mt-1 font-mono tabular-nums text-xs text-[#94A3B8]">
            {sunBody.lonJ2000.toFixed(2)}° J2000 · {sunBody.lahiriSignName}
          </div>
        </div>

        <div className="rounded-lg border border-[#1A2336] bg-[#0B101B] p-4">
          <div className="text-xs text-[#94A3B8]">{t.home.telemetryMoon}</div>
          <div className="mt-1 font-display text-2xl font-semibold text-[#E2E8F0] flex items-center gap-2">
            <ConstellationIcon id={moonConst.id} className="w-5 h-5 text-[#38BDF8]" />
            <span>{getConstellationName(moonConst, lang)}</span>
          </div>
          <div className="mt-1 font-mono tabular-nums text-xs text-[#38BDF8]">
            {snapshot.moonStatus.phaseName} · {snapshot.moonStatus.illuminationPct}%
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenCalendar}
          className="text-left rounded-lg border border-[#1A2336] bg-[#0B101B] p-4 hover:border-[#D4AF37]/60 transition-colors cursor-pointer"
        >
          <div className="text-xs text-[#94A3B8]">{t.home.telemetryCalendar}</div>
          {lunarToday.isValid ? (
            <>
              <div className="mt-1 font-display text-2xl font-semibold text-[#F3E5AB]">
                {lunarToday.isDayOutOfTime
                  ? t.home.dayOutOfTimeLabel
                  : lunarToday.isLeapDay
                  ? t.home.leapDayLabel
                  : `${t.calendar.monthLabel} ${lunarToday.monthIndex} · ${t.calendar.dayLabel} ${lunarToday.dayOfMonth}`}
              </div>
              <div className="mt-1 text-xs text-[#94A3B8]">
                {lunarToday.isDayOutOfTime
                  ? `${t.calendar.yearPrefix} ${lunarToday.cycleYear} · ${t.home.dayOf365}`
                  : `${t.calendar.yearPrefix} ${lunarToday.cycleYear} · ${lunarToday.monthName ?? ''}`}
              </div>
            </>
          ) : (
            <div className="mt-1 text-sm text-[#CBD5E1]">{t.home.beforeEpoch}</div>
          )}
        </button>
      </section>

      {/* Interactive Live Sky Canvas (Horizon Alt/Az & 360° Ecliptic) */}
      <SkyObservatoryCanvas
        snapshot={snapshot}
        observedDate={observedDate}
        isLiveMode={isLiveMode}
        lang={lang}
        selectedConstellationId={selectedConstellationId}
        observerPresetId={observerPresetId}
        onChangeObserverPreset={onChangeObserverPreset}
        onSelectConstellation={setSelectedConstellationId}
        onSelectBody={handleSelectBodyFromCanvas}
      />

      {/* Today's Events */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#1A2336] pb-3">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F8FAFC]">
              {t.home.eventsTitle}
            </h2>
            <p className="text-xs text-[#94A3B8]">
              {anyBodyInOphiuchus ? t.home.eventsSubtitleOph : t.home.eventsSubtitleDefault}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={t.home.eventsTitle}
            className="flex items-center gap-1 p-1 rounded-lg bg-[#0D1320] border border-[#1A2336] overflow-x-auto"
          >
            {(
              [
                { id: 'all', label: t.home.filterAll },
                { id: 'astrologic-sideral', label: t.home.filterSidereal },
                { id: 'astronomic', label: t.home.filterAstronomy },
                { id: 'ophiuchus', label: t.home.filterOphiuchus }
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#182238] text-[#F3E5AB]'
                      : 'text-[#94A3B8] hover:text-[#E6ECF5]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {filteredEvents.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredEvents.map((ev) => {
              const cInfo = CONSTELLATION_MAP[ev.constellationId];
              const cSec = ev.secondaryConstellationId
                ? CONSTELLATION_MAP[ev.secondaryConstellationId]
                : null;
              return (
                <article
                  key={ev.id}
                  className={`flex flex-col justify-between rounded-lg border p-5 transition-colors ${
                    ev.highlightOphiuchus
                      ? 'border-[#38BDF8]/50 bg-[#0C1526]'
                      : 'border-[#1A2336] bg-[#0B101B]'
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#94A3B8] mb-2">
                      <span
                        className={
                          ev.category === 'astrologic-sideral' ? 'text-[#D4AF37]' : 'text-[#38BDF8]'
                        }
                      >
                        {ev.category === 'astrologic-sideral'
                          ? t.home.filterSidereal
                          : t.home.filterAstronomy}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#E2E8F0] font-medium inline-flex items-center gap-1.5">
                        <ConstellationIcon id={cInfo.id} className="w-3.5 h-3.5 text-[#D4AF37]" />
                        <span>
                          {getConstellationName(cInfo, lang)}
                          {cSec ? ` / ${getConstellationName(cSec, lang)}` : ''}
                        </span>
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{ev.statusLabel}</span>
                    </div>

                    <h3 className="font-display text-xl font-semibold text-[#F8FAFC] leading-snug">
                      {ev.title}
                    </h3>

                    <p className="mt-2 text-sm text-[#94A3B8] leading-relaxed">{ev.summary}</p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#1A2336] flex items-center justify-between gap-3">
                    <span className="font-mono tabular-nums text-xs text-[#64748B] truncate">
                      {ev.exactDegreeLabel}
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenEvent(ev)}
                      className="text-xs font-semibold text-[#F3E5AB] hover:text-[#D4AF37] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {t.home.eventDetailsBtn}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="rounded-lg border border-[#1A2336] bg-[#0B101B] p-6 text-center">
            <p className="text-sm text-[#94A3B8]">{t.home.noEvents}</p>
            <button
              type="button"
              onClick={() => setFilter('all')}
              className="mt-3 px-4 py-2 text-xs font-semibold rounded-md bg-[#162138] text-[#F3E5AB] hover:bg-[#1E2C4A] cursor-pointer"
            >
              {t.home.showAllEvents}
            </button>
          </div>
        )}
      </section>

      {/* Live Ephemeris Table */}
      <section className="rounded-lg border border-[#1A2336] bg-[#0B101B] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#1A2336]">
          <h2 className="font-display text-2xl font-semibold text-[#F8FAFC]">
            {t.home.ephemerisTitle}
          </h2>
          <span className="font-mono tabular-nums text-xs text-[#94A3B8]">
            JD {snapshot.julianDate.toFixed(4)} · Ayanamsa {snapshot.ayanamsaLahiriDeg.toFixed(3)}°
          </span>
        </div>

        <div className="overflow-x-auto mt-3">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-[#1A2336] text-xs text-[#94A3B8]">
                <th className="py-2.5 pr-4 font-medium">{t.home.colBody}</th>
                <th className="py-2.5 pr-4 font-medium">{t.home.colConstellation}</th>
                <th className="py-2.5 pr-4 font-medium">{t.home.colLahiri}</th>
                <th className="py-2.5 pr-4 font-medium text-right">{t.home.colLon}</th>
                <th className="py-2.5 pr-4 font-medium text-right">{t.home.colAltAz}</th>
                <th className="py-2.5 pr-4 font-medium text-right">{t.home.colSpeed}</th>
                <th className="py-2.5 font-medium text-right">{t.home.colDist}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#141C2B]">
              {snapshot.bodies.map((b) => {
                const c = CONSTELLATION_MAP[b.constellationId];
                return (
                  <tr key={b.id} className="hover:bg-[#101829] transition-colors">
                    <td className="py-2.5 pr-4 font-medium text-[#F8FAFC] whitespace-nowrap">
                      <span className="mr-2" style={{ color: b.color }}>
                        {b.symbol}
                      </span>
                      {lang === 'en' ? b.nameEn : b.nameRo}
                    </td>
                    <td className="py-2.5 pr-4 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => setSelectedConstellationId(c.id)}
                        className={`inline-flex items-center gap-1.5 text-left hover:underline cursor-pointer ${
                          c.isOphiuchus ? 'text-[#38BDF8] font-semibold' : 'text-[#F3E5AB]'
                        }`}
                      >
                        <ConstellationIcon id={c.id} className="w-3.5 h-3.5" />
                        <span>
                          {getConstellationName(c, lang)}
                          {c.isOphiuchus ? (lang === 'en' ? ' (13th)' : ' (a 13-a)') : ''}
                        </span>
                      </button>
                    </td>
                    <td className="py-2.5 pr-4 text-[#CBD5E1] whitespace-nowrap">
                      {b.lahiriSignName}
                    </td>
                    <td className="py-2.5 pr-4 text-right font-mono tabular-nums text-[#E2E8F0]">
                      {b.lonJ2000.toFixed(2)}°
                    </td>
                    <td
                      className={`py-2.5 pr-4 text-right font-mono tabular-nums whitespace-nowrap ${
                        b.isAboveHorizon ? 'text-[#38BDF8]' : 'text-[#64748B]'
                      }`}
                      title={b.isAboveHorizon ? t.home.aboveHorizon : t.home.belowHorizon}
                    >
                      {b.altitudeDeg.toFixed(0)}° / {b.azimuthDeg.toFixed(0)}°
                    </td>
                    <td
                      className={`py-2.5 pr-4 text-right font-mono tabular-nums ${
                        b.isRetrograde ? 'text-[#F59E0B]' : 'text-[#94A3B8]'
                      }`}
                    >
                      {b.speedDegPerDay >= 0 ? '+' : ''}
                      {b.speedDegPerDay.toFixed(2)}°{b.isRetrograde ? ' Rx' : ''}
                    </td>
                    <td className="py-2.5 text-right font-mono tabular-nums text-[#94A3B8]">
                      {b.distanceAU.toFixed(3)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
