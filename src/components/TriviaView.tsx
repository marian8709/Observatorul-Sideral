import React, { useMemo, useState } from 'react';
import { CONSTELLATION_MAP, getConstellationName } from '../data/constellations';
import { HISTORICAL_COMPARISONS, TRIVIA_FACTS } from '../data/triviaAndHistory';
import { UI_TRANSLATIONS } from '../i18n/translations';
import { Language, ObservatorySnapshot, TriviaFact } from '../types/astronomy';
import { ConstellationIcon } from './ConstellationIcon';

interface TriviaViewProps {
  snapshot: ObservatorySnapshot;
  lang: Language;
}

type TriviaFilter = 'all' | TriviaFact['category'];

export const TriviaView: React.FC<TriviaViewProps> = ({ snapshot, lang }) => {
  const t = UI_TRANSLATIONS[lang];
  const [filter, setFilter] = useState<TriviaFilter>('all');
  const [expandedFactId, setExpandedFactId] = useState<string>(TRIVIA_FACTS[0].id);
  const [selectedHistoryId, setSelectedHistoryId] = useState<string>(HISTORICAL_COMPARISONS[0].id);

  const filteredFacts = useMemo(() => {
    if (filter === 'all') return TRIVIA_FACTS;
    return TRIVIA_FACTS.filter((f) => f.category === filter);
  }, [filter]);

  const activeHistory = useMemo(
    () =>
      HISTORICAL_COMPARISONS.find((h) => h.id === selectedHistoryId) ??
      HISTORICAL_COMPARISONS[0],
    [selectedHistoryId]
  );

  const sunBody = snapshot.bodies.find((b) => b.id === 'sun')!;
  const moonBody = snapshot.bodies.find((b) => b.id === 'moon')!;
  const histConst = CONSTELLATION_MAP[activeHistory.constellationId];
  const sunConst = CONSTELLATION_MAP[sunBody.constellationId];
  const moonConst = CONSTELLATION_MAP[moonBody.constellationId];

  return (
    <div className="space-y-10">
      {/* Header */}
      <section className="pb-6 border-b border-[#1A2336]">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#94A3B8] mb-2">
          <span className="text-[#D4AF37] font-medium">{t.trivia.eyebrow1}</span>
          <span aria-hidden="true">·</span>
          <span>{t.trivia.eyebrow2}</span>
          <span aria-hidden="true">·</span>
          <span>{t.trivia.eyebrow3}</span>
        </div>
        <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#F8FAFC] text-balance">
          {t.trivia.title}
        </h1>
        <p className="mt-2.5 max-w-2xl text-sm sm:text-base text-[#94A3B8] leading-relaxed">
          {t.trivia.subtitle}
        </p>
      </section>

      {/* Trivia Section */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F8FAFC]">
            {t.trivia.factsHeading}
          </h2>

          <div
            role="tablist"
            aria-label={t.trivia.factsHeading}
            className="flex items-center gap-1 p-1 rounded-lg bg-[#0D1320] border border-[#1A2336] overflow-x-auto"
          >
            {(
              [
                { id: 'all', label: t.trivia.filterAll },
                { id: 'ophiuchus', label: t.trivia.filterOph },
                { id: 'stele', label: t.trivia.filterStars },
                { id: 'constelatii', label: t.trivia.filterConst },
                { id: 'mecanica', label: t.trivia.filterMechanics }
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredFacts.map((fact) => {
            const isExpanded = expandedFactId === fact.id;
            const c = fact.constellationId ? CONSTELLATION_MAP[fact.constellationId] : null;
            return (
              <article
                key={fact.id}
                className={`rounded-lg border p-5 transition-colors ${
                  fact.category === 'ophiuchus'
                    ? 'border-[#38BDF8]/40 bg-[#0C1526]'
                    : 'border-[#1A2336] bg-[#0B101B]'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#94A3B8] mb-2">
                  <span className="inline-flex items-center gap-1.5">
                    <span>{lang === 'en' ? fact.subjectEn : fact.subjectRo}</span>
                    {c && (
                      <>
                        <span aria-hidden="true">·</span>
                        <ConstellationIcon id={c.id} className="w-3.5 h-3.5 text-[#38BDF8]" />
                        <span>{getConstellationName(c, lang)}</span>
                      </>
                    )}
                  </span>
                  <span className="font-mono tabular-nums text-[#D4AF37]">
                    {lang === 'en' ? fact.metricLabelEn : fact.metricLabelRo}
                  </span>
                </div>

                <h3 className="font-display text-xl font-semibold text-[#F8FAFC] leading-snug">
                  {lang === 'en' ? fact.titleEn : fact.titleRo}
                </h3>

                <p className="mt-2 text-sm text-[#CBD5E1] leading-relaxed">
                  {lang === 'en' ? fact.summaryEn : fact.summaryRo}
                </p>

                {isExpanded && (
                  <p className="mt-3 pt-3 border-t border-[#1A2336] text-sm text-[#94A3B8] leading-relaxed">
                    {lang === 'en' ? fact.detailEn : fact.detailRo}
                  </p>
                )}

                <div className="mt-3">
                  <button
                    type="button"
                    onClick={() => setExpandedFactId(isExpanded ? '' : fact.id)}
                    className="text-xs font-semibold text-[#F3E5AB] hover:text-[#D4AF37] cursor-pointer"
                  >
                    {isExpanded ? t.trivia.collapse : t.trivia.expand}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Historical Astronomical Comparisons */}
      <section className="rounded-lg border border-[#1A2336] bg-[#0B101B] p-5 sm:p-6 space-y-6">
        <div className="pb-4 border-b border-[#1A2336]">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F8FAFC]">
            {t.trivia.historyTitle}
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-[#94A3B8]">{t.trivia.historySubtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 flex flex-col gap-2">
            {HISTORICAL_COMPARISONS.map((item) => {
              const active = item.id === activeHistory.id;
              const c = CONSTELLATION_MAP[item.constellationId];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedHistoryId(item.id)}
                  className={`p-3.5 rounded-md border text-left transition-colors cursor-pointer ${
                    active
                      ? 'border-[#D4AF37] bg-[#151F33]'
                      : 'border-[#1A2336] bg-[#0D1320] hover:border-[#334155]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-[#94A3B8]">
                    <span>{lang === 'en' ? item.typeEn : item.typeRo}</span>
                    <span className="font-mono tabular-nums text-[#D4AF37]">
                      {lang === 'en' ? item.dateEn : item.dateRo}
                    </span>
                  </div>
                  <div className="mt-1 text-sm font-semibold text-[#F8FAFC]">
                    {lang === 'en' ? item.titleEn : item.titleRo}
                  </div>
                  <div className="mt-1 text-xs text-[#94A3B8] inline-flex items-center gap-1.5">
                    <span>{t.trivia.constellationLabel}</span>
                    <ConstellationIcon id={c.id} className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>{getConstellationName(c, lang)}</span>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 rounded-lg border border-[#1E293B] bg-[#0D1320] p-5 space-y-5">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#94A3B8]">
                <span className="text-[#38BDF8] font-medium">
                  {lang === 'en' ? activeHistory.typeEn : activeHistory.typeRo}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">
                  {lang === 'en' ? activeHistory.dateEn : activeHistory.dateRo}
                </span>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <ConstellationIcon id={histConst.id} className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>{getConstellationName(histConst, lang)}</span>
                </span>
              </div>
              <h3 className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#F3E5AB]">
                {lang === 'en' ? activeHistory.titleEn : activeHistory.titleRo}
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-[#1A2336]">
              <div>
                <div className="text-xs font-semibold text-[#D4AF37] mb-1">
                  {t.trivia.historicalEventLabel} ({activeHistory.year})
                </div>
                <p className="text-sm text-[#CBD5E1] leading-relaxed">
                  {lang === 'en' ? activeHistory.historicalFactEn : activeHistory.historicalFactRo}
                </p>
              </div>
              <div>
                <div className="text-xs font-semibold text-[#38BDF8] mb-1">
                  {t.trivia.todayCorrelationLabel} ({getConstellationName(sunConst, lang)})
                </div>
                <p className="text-sm text-[#CBD5E1] leading-relaxed">
                  {lang === 'en' ? activeHistory.modernAnalogEn : activeHistory.modernAnalogRo}{' '}
                  {t.trivia.todayPrefix} {getConstellationName(sunConst, lang)} (
                  {sunBody.lonJ2000.toFixed(1)}°){lang === 'en' ? ', and the Moon is in ' : ', iar Luna în '}
                  {getConstellationName(moonConst, lang)}.
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-[#1A2336]">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="border-b border-[#1A2336] text-[#94A3B8]">
                    <th className="py-2 pr-3 font-medium">{t.trivia.paramCol}</th>
                    <th className="py-2 pr-3 font-medium">
                      {t.trivia.eventCol} {activeHistory.year}
                    </th>
                    <th className="py-2 font-medium">{t.trivia.todayRefCol}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#141C2B]">
                  {activeHistory.comparisonMetrics.map((m) => (
                    <tr key={m.labelEn}>
                      <td className="py-2 pr-3 text-[#94A3B8]">
                        {lang === 'en' ? m.labelEn : m.labelRo}
                      </td>
                      <td className="py-2 pr-3 font-mono tabular-nums text-[#F3E5AB]">
                        {lang === 'en' ? m.historicalValueEn : m.historicalValueRo}
                      </td>
                      <td className="py-2 font-mono tabular-nums text-[#E2E8F0]">
                        {lang === 'en' ? m.modernValueEn : m.modernValueRo}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
