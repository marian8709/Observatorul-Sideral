import React, { useEffect } from 'react';
import { CONSTELLATION_MAP, getConstellationName } from '../data/constellations';
import { UI_TRANSLATIONS } from '../i18n/translations';
import { ConstellationId, Language, ObservatorySnapshot } from '../types/astronomy';
import { ConstellationIcon } from './ConstellationIcon';

interface ConstellationModalProps {
  constellationId: ConstellationId | null;
  snapshot: ObservatorySnapshot;
  observedDate: Date;
  isLiveMode: boolean;
  observerLabel: string;
  lang: Language;
  onClose: () => void;
}

export const ConstellationModal: React.FC<ConstellationModalProps> = ({
  constellationId,
  snapshot,
  observedDate,
  isLiveMode,
  observerLabel,
  lang,
  onClose
}) => {
  useEffect(() => {
    if (!constellationId) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [constellationId, onClose]);

  if (!constellationId) return null;

  const t = UI_TRANSLATIONS[lang];
  const constellation = CONSTELLATION_MAP[constellationId];
  const skyPoint = snapshot.constellationSkyPoints.find((p) => p.id === constellationId);
  const transitingBodies = snapshot.bodies.filter((b) => b.constellationId === constellationId);
  const locale = lang === 'en' ? 'en-US' : 'ro-RO';

  const formattedDate = observedDate.toLocaleDateString(locale, {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });
  const formattedTime = observedDate.toLocaleTimeString(locale, {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  });

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="constellation-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#030509]/80"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-lg border border-[#24324B] bg-[#0B101B] p-5 sm:p-6 shadow-2xl">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#1A2336]">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#94A3B8] mb-1">
              <span>
                #{constellation.order} {t.sky.constellationOrder} · {constellation.nameLatin}
              </span>
              {constellation.isOphiuchus && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#38BDF8] font-medium">{t.sky.ophiuchusTag}</span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums text-[#D4AF37]">
                {constellation.startLonJ2000.toFixed(1)}°–{constellation.endLonJ2000.toFixed(1)}°
              </span>
            </div>
            <h2
              id="constellation-modal-title"
              className="font-display text-2xl sm:text-3xl font-semibold text-[#F3E5AB] flex items-center gap-2.5"
            >
              <ConstellationIcon
                id={constellation.id}
                className={`w-6 h-6 ${constellation.isOphiuchus ? 'text-[#38BDF8]' : 'text-[#D4AF37]'}`}
              />
              <span>{getConstellationName(constellation, lang)}</span>
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.constellationModal.closeBtn}
            className="px-2.5 py-1.5 rounded-md border border-[#1E293B] bg-[#0D1320] text-xs font-medium text-[#94A3B8] hover:text-[#F8FAFC] hover:border-[#334155] transition-colors cursor-pointer shrink-0"
          >
            {t.constellationModal.closeBtn} ✕
          </button>
        </div>

        {/* Live Observation Time Context Strip */}
        <div className="mt-4 rounded-md border border-[#1A2336] bg-[#080C15] p-3.5 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-medium text-[#94A3B8]">
              {t.constellationModal.observationContext} (
              <span className={isLiveMode ? 'text-[#38BDF8]' : 'text-[#D4AF37]'}>
                {isLiveMode ? t.constellationModal.liveClock : t.constellationModal.simulatedClock}
              </span>
              )
            </span>
            <span className="font-mono tabular-nums text-[#F8FAFC]">
              {formattedDate} · {formattedTime} · LST {snapshot.localSiderealTimeLabel}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#CBD5E1] pt-1 border-t border-[#141C2B]">
            <span>{observerLabel}</span>
            {skyPoint && (
              <span
                className={`font-mono tabular-nums ${
                  skyPoint.isAboveHorizon ? 'text-[#38BDF8]' : 'text-[#94A3B8]'
                }`}
              >
                {t.sky.altLabel} {skyPoint.altitudeDeg.toFixed(1)}° · {t.sky.azLabel}{' '}
                {skyPoint.azimuthDeg.toFixed(1)}° ·{' '}
                {skyPoint.isAboveHorizon ? t.sky.aboveSky : t.sky.belowSky}
              </span>
            )}
          </div>

          <div className="pt-1 border-t border-[#141C2B] text-xs">
            {transitingBodies.length > 0 ? (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[#94A3B8]">{t.constellationModal.transitingNow}</span>
                {transitingBodies.map((b) => (
                  <span
                    key={b.id}
                    className="font-medium text-[#F3E5AB] font-mono tabular-nums"
                  >
                    <span style={{ color: b.color }}>{b.symbol}</span>{' '}
                    {lang === 'en' ? b.nameEn : b.nameRo} ({b.degreeInConstellation.toFixed(1)}°)
                  </span>
                ))}
              </div>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-2 text-[#94A3B8]">
                <span>{t.constellationModal.noBodiesNow}</span>
                <span className="font-mono tabular-nums text-[#CBD5E1]">
                  {t.constellationModal.solarTransitWindow}{' '}
                  {lang === 'en' ? constellation.sunDatesLabelEn : constellation.sunDatesLabelRo}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Mythological Significance */}
        <section className="mt-4 pt-4 border-t border-[#1A2336]">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#D4AF37]">
            {t.constellationModal.mythologyTitle}
          </h3>
          <p className="mt-1.5 text-sm text-[#E2E8F0] leading-relaxed">
            {lang === 'en' ? constellation.mythologyEn : constellation.mythologyRo}
          </p>
          <p className="mt-2 text-xs text-[#94A3B8]">
            {lang === 'en' ? constellation.siderealThemeEn : constellation.siderealThemeRo}
          </p>
        </section>

        {/* Primary Stars */}
        <section className="mt-4 pt-4 border-t border-[#1A2336]">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-[#38BDF8] mb-2.5">
            {t.constellationModal.primaryStarsTitle}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {constellation.primaryStars.map((star) => (
              <div
                key={star.name}
                className="rounded-md border border-[#1A2336] bg-[#0D1320] px-3 py-2.5"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-sm font-semibold text-[#F8FAFC]">{star.name}</span>
                  <span className="font-mono tabular-nums text-xs text-[#F3E5AB]">
                    {star.mag.toFixed(2)} {t.constellationModal.magnitudeLabel}
                  </span>
                </div>
                <div className="text-[11px] font-mono text-[#64748B]">{star.bayer}</div>
                <div className="mt-1 text-xs text-[#CBD5E1]">
                  {lang === 'en' ? star.noteEn : star.noteRo}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
