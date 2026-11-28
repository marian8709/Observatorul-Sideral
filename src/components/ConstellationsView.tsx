import React from 'react';
import { ZODIAC_CONSTELLATIONS, getConstellationName } from '../data/constellations';
import { UI_TRANSLATIONS } from '../i18n/translations';
import { Language, ObservatorySnapshot } from '../types/astronomy';
import { ConstellationIcon } from './ConstellationIcon';

interface ConstellationsViewProps {
  snapshot: ObservatorySnapshot;
  lang: Language;
  onSimulateDate: (date: Date) => void;
}

export const ConstellationsView: React.FC<ConstellationsViewProps> = ({
  snapshot,
  lang,
  onSimulateDate
}) => {
  const t = UI_TRANSLATIONS[lang];

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="pb-6 border-b border-[#1A2336] flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#94A3B8] mb-2">
            <span className="text-[#38BDF8] font-medium">{t.constellations.eyebrow1}</span>
            <span aria-hidden="true">·</span>
            <span>{t.constellations.eyebrow2}</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold text-[#F8FAFC] text-balance">
            {t.constellations.title}
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-[#94A3B8] leading-relaxed">
            {t.constellations.subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onSimulateDate(new Date(2026, 11, 5, 21, 0, 0))}
          className="px-4 py-2 text-xs font-semibold rounded-md border border-[#38BDF8]/50 bg-[#0C1526] text-[#7DD3FC] hover:border-[#38BDF8] transition-colors cursor-pointer whitespace-nowrap self-start lg:self-auto"
        >
          {t.constellations.simOphBtn}
        </button>
      </section>

      {/* Ophiuchus Spotlight Banner */}
      <section className="rounded-lg border border-[#38BDF8]/50 bg-[#0B1527] p-5 sm:p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-3xl">
            <div className="text-xs font-medium text-[#38BDF8]">{t.constellations.ophBannerTag}</div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#F8FAFC] flex items-center gap-2.5">
              <ConstellationIcon id="ophiuchus" className="w-6 h-6 text-[#38BDF8]" />
              <span>{t.constellations.ophBannerTitle}</span>
            </h2>
            <p className="text-sm text-[#CBD5E1] leading-relaxed">
              {t.constellations.ophBannerDesc}
            </p>
          </div>
          <div className="font-mono tabular-nums text-xs text-[#94A3B8] shrink-0 space-y-1">
            <div>Alpha: Rasalhague (mag 2.07)</div>
            <div>{t.constellations.ophTransitDuration}</div>
          </div>
        </div>
      </section>

      {/* 13 Constellation Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {ZODIAC_CONSTELLATIONS.map((c) => {
          const activeBodies = snapshot.bodies.filter((b) => b.constellationId === c.id);
          return (
            <article
              key={c.id}
              className={`rounded-lg border p-5 flex flex-col justify-between ${
                c.isOphiuchus
                  ? 'border-[#38BDF8]/60 bg-[#0C1629]'
                  : 'border-[#1A2336] bg-[#0B101B]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs text-[#94A3B8] mb-1.5">
                  <span>
                    #{c.order} · {c.nameLatin}
                  </span>
                  <span className="font-mono tabular-nums text-[#D4AF37]">
                    {lang === 'en' ? c.sunDatesLabelEn : c.sunDatesLabelRo}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-semibold text-[#F8FAFC] flex items-center gap-2">
                  <ConstellationIcon
                    id={c.id}
                    className={`w-5 h-5 ${c.isOphiuchus ? 'text-[#38BDF8]' : 'text-[#F3E5AB]'}`}
                  />
                  <span>{getConstellationName(c, lang)}</span>
                </h3>

                <p className="mt-2 text-sm text-[#CBD5E1] leading-relaxed">
                  {lang === 'en' ? c.astronomicalNotesEn : c.astronomicalNotesRo}
                </p>

                <p className="mt-2 text-xs text-[#94A3B8] italic">
                  {lang === 'en' ? c.siderealThemeEn : c.siderealThemeRo}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#1A2336] space-y-2">
                <div className="flex items-center justify-between text-xs text-[#94A3B8]">
                  <span>{t.constellations.brightestStar}</span>
                  <span className="text-[#E2E8F0]">{c.brightestStar}</span>
                </div>
                <div className="flex items-center justify-between text-xs text-[#94A3B8]">
                  <span>{t.constellations.j2000Span}</span>
                  <span className="font-mono tabular-nums text-[#E2E8F0]">
                    {c.startLonJ2000.toFixed(1)}° – {c.endLonJ2000.toFixed(1)}°
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#94A3B8]">{t.constellations.activeBodiesToday}</span>
                  <span className="font-medium text-[#F3E5AB]">
                    {activeBodies.length > 0
                      ? activeBodies
                          .map((b) => `${b.symbol} ${lang === 'en' ? b.nameEn : b.nameRo}`)
                          .join(', ')
                      : t.constellations.none}
                  </span>
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
};
