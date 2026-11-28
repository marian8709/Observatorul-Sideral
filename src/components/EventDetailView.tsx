import React from 'react';
import { CONSTELLATION_MAP, getConstellationName } from '../data/constellations';
import { HISTORICAL_COMPARISONS } from '../data/triviaAndHistory';
import { UI_TRANSLATIONS } from '../i18n/translations';
import { AstroEvent, Language, ObservatorySnapshot } from '../types/astronomy';
import { ConstellationIcon } from './ConstellationIcon';

interface EventDetailViewProps {
  event: AstroEvent;
  snapshot: ObservatorySnapshot;
  lang: Language;
  onBack: () => void;
  onOpenTriviaHistory: () => void;
}

export const EventDetailView: React.FC<EventDetailViewProps> = ({
  event,
  snapshot,
  lang,
  onBack,
  onOpenTriviaHistory
}) => {
  const t = UI_TRANSLATIONS[lang];
  const primaryConst = CONSTELLATION_MAP[event.constellationId];
  const secondaryConst = event.secondaryConstellationId
    ? CONSTELLATION_MAP[event.secondaryConstellationId]
    : null;
  const comparison =
    HISTORICAL_COMPARISONS.find((h) => h.id === event.historicalComparisonId) ??
    HISTORICAL_COMPARISONS[0];
  const involvedBodies = snapshot.bodies.filter((b) => event.involvedBodies.includes(b.id));

  return (
    <div className="space-y-8">
      <div>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#F3E5AB] hover:text-[#D4AF37] cursor-pointer"
        >
          {t.detail.backBtn}
        </button>
      </div>

      {/* Main Header Card */}
      <section
        className={`rounded-lg border p-6 sm:p-8 space-y-5 ${
          event.highlightOphiuchus || primaryConst.isOphiuchus
            ? 'border-[#38BDF8]/50 bg-[#0B1527]'
            : 'border-[#1A2336] bg-[#0B101B]'
        }`}
      >
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#94A3B8]">
          <span
            className={
              event.category === 'astrologic-sideral'
                ? 'text-[#D4AF37] font-medium'
                : 'text-[#38BDF8] font-medium'
            }
          >
            {event.category === 'astrologic-sideral' ? t.detail.siderealCat : t.detail.astroCat}
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">{event.dateIso}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">{event.displayTime}</span>
          <span aria-hidden="true">·</span>
          <span className="text-[#E2E8F0]">{event.statusLabel}</span>
        </div>

        <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#F8FAFC] text-balance">
          {event.title}
        </h1>

        <p className="text-base text-[#CBD5E1] leading-relaxed max-w-3xl">{event.summary}</p>

        {/* Key Coordinate Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#1A2336]">
          <div>
            <div className="text-xs text-[#94A3B8]">{t.detail.activeConst}</div>
            <div
              className={`mt-1 font-display text-2xl font-semibold flex items-center gap-2 ${
                primaryConst.isOphiuchus ? 'text-[#38BDF8]' : 'text-[#F3E5AB]'
              }`}
            >
              <ConstellationIcon id={primaryConst.id} className="w-5 h-5" />
              <span>
                {getConstellationName(primaryConst, lang)}
                {secondaryConst ? ` / ${getConstellationName(secondaryConst, lang)}` : ''}
              </span>
            </div>
            {primaryConst.isOphiuchus && (
              <div className="text-xs text-[#7DD3FC]">{t.detail.ophIncluded}</div>
            )}
          </div>

          <div>
            <div className="text-xs text-[#94A3B8]">{t.detail.coordsPrecision}</div>
            <div className="mt-1 font-mono tabular-nums text-sm font-semibold text-[#F8FAFC]">
              {event.exactDegreeLabel}
            </div>
            <div className="text-xs text-[#94A3B8]">
              Ayanamsa Lahiri {snapshot.ayanamsaLahiriDeg.toFixed(2)}°
            </div>
          </div>

          <div>
            <div className="text-xs text-[#94A3B8]">{t.detail.visibilityLabel}</div>
            <div className="mt-1 text-sm text-[#E2E8F0] leading-snug">{event.visibility}</div>
          </div>
        </div>
      </section>

      {/* Scientific Context & Sidereal Interpretation */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-lg border border-[#1A2336] bg-[#0B101B] p-6 space-y-3">
          <h2 className="font-display text-2xl font-semibold text-[#38BDF8]">
            {t.detail.astroContext}
          </h2>
          <p className="text-sm text-[#CBD5E1] leading-relaxed">{event.scientificContext}</p>
          <div className="pt-3 border-t border-[#1A2336] text-xs text-[#94A3B8] space-y-1">
            <div>
              {t.detail.starRef} {primaryConst.brightestStar} (mag {primaryConst.brightestStarMag})
            </div>
            <div>
              {t.detail.spanJ2000} {primaryConst.startLonJ2000.toFixed(2)}° –{' '}
              {primaryConst.endLonJ2000.toFixed(2)}°
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-[#1A2336] bg-[#0B101B] p-6 space-y-3">
          <h2 className="font-display text-2xl font-semibold text-[#F3E5AB]">
            {t.detail.siderealMeaning}
          </h2>
          <p className="text-sm text-[#CBD5E1] leading-relaxed">{event.siderealInterpretation}</p>
          <div className="pt-3 border-t border-[#1A2336] text-xs text-[#94A3B8]">
            {t.detail.siderealNote}
          </div>
        </div>
      </section>

      {/* Involved Bodies Telemetry */}
      {involvedBodies.length > 0 && (
        <section className="rounded-lg border border-[#1A2336] bg-[#0B101B] p-6 space-y-4">
          <h2 className="font-display text-2xl font-semibold text-[#F8FAFC]">
            {t.detail.involvedBodies}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 pt-2 border-t border-[#1A2336]">
            {involvedBodies.map((b) => {
              const c = CONSTELLATION_MAP[b.constellationId];
              return (
                <div key={b.id} className="pt-2 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-[#F8FAFC]">
                      <span style={{ color: b.color }} className="mr-1.5">
                        {b.symbol}
                      </span>
                      {lang === 'en' ? b.nameEn : b.nameRo}
                    </span>
                    <span className="font-mono tabular-nums text-xs text-[#94A3B8]">
                      {b.isRetrograde ? t.detail.retrograde : t.detail.direct}
                    </span>
                  </div>
                  <div className="text-xs text-[#CBD5E1] flex items-center gap-1.5">
                    <span>{t.detail.iauConst}</span>
                    <ConstellationIcon id={c.id} className="w-3.5 h-3.5 text-[#38BDF8]" />
                    <span>
                      {getConstellationName(c, lang)} ({b.degreeInConstellation.toFixed(1)}°)
                    </span>
                  </div>
                  <div className="text-xs text-[#94A3B8]">
                    Lahiri: {b.lahiriSignName} · {b.lonJ2000.toFixed(2)}° J2000 · Alt{' '}
                    {b.altitudeDeg.toFixed(1)}°
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Linked Historical Comparison */}
      <section className="rounded-lg border border-[#1A2336] bg-[#0B101B] p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#1A2336]">
          <div>
            <div className="text-xs text-[#D4AF37] font-medium">{t.detail.historyTag}</div>
            <h2 className="font-display text-2xl font-semibold text-[#F8FAFC]">
              {lang === 'en' ? comparison.titleEn : comparison.titleRo}
            </h2>
          </div>
          <button
            type="button"
            onClick={onOpenTriviaHistory}
            className="text-xs font-semibold text-[#38BDF8] hover:underline cursor-pointer"
          >
            {t.detail.viewAllHistory}
          </button>
        </div>

        <p className="text-sm text-[#CBD5E1] leading-relaxed">
          {lang === 'en' ? comparison.historicalFactEn : comparison.historicalFactRo}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-4 border-t border-[#1A2336]">
          {comparison.comparisonMetrics.map((m) => (
            <div key={m.labelEn} className="space-y-1">
              <div className="text-xs text-[#94A3B8]">{lang === 'en' ? m.labelEn : m.labelRo}</div>
              <div className="font-mono tabular-nums text-sm font-semibold text-[#F3E5AB]">
                {lang === 'en' ? m.historicalValueEn : m.historicalValueRo}
              </div>
              <div className="font-mono tabular-nums text-xs text-[#94A3B8]">
                {t.detail.todayPrefix} {lang === 'en' ? m.modernValueEn : m.modernValueRo}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
