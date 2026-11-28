import React from 'react';
import { UI_TRANSLATIONS } from '../i18n/translations';
import { Language } from '../types/astronomy';

export type AppView = 'observatory' | 'calendar' | 'trivia' | 'constellations' | 'event-detail';

interface HeaderProps {
  activeView: AppView;
  isLiveMode: boolean;
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onNavigate: (view: AppView) => void;
  onActivateLive: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeView,
  isLiveMode,
  lang,
  onChangeLang,
  onNavigate,
  onActivateLive
}) => {
  const t = UI_TRANSLATIONS[lang];
  const effectiveNav = activeView === 'event-detail' ? 'observatory' : activeView;

  const navItems: { id: Exclude<AppView, 'event-detail'>; label: string; mobileLabel: string }[] = [
    { id: 'observatory', label: t.nav.observatory, mobileLabel: t.nav.observatory },
    {
      id: 'calendar',
      label: t.nav.calendar,
      mobileLabel: lang === 'en' ? '13 Moons' : '13 Luni'
    },
    { id: 'trivia', label: t.nav.trivia, mobileLabel: t.nav.trivia },
    { id: 'constellations', label: t.nav.constellations, mobileLabel: t.nav.constellations }
  ];

  return (
    <header className="border-b border-[#1A2336] bg-[#07090E]/95">
      <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-4 md:gap-8 px-4 py-3.5 sm:px-6">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('observatory')}
          className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#F3E5AB] whitespace-nowrap shrink-0 hover:text-[#D4AF37] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
        >
          {t.brandName}
        </button>

        {/* Zone 2: 4 single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {navItems.map((item) => {
            const isActive = effectiveNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37] ${
                  isActive
                    ? 'text-[#F3E5AB]'
                    : 'text-[#94A3B8] hover:text-[#E6ECF5]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[15px] h-[2px] bg-[#D4AF37]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Language Switch + Primary Live Action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div
            role="group"
            aria-label="Language"
            className="flex items-center rounded-md border border-[#1A2336] bg-[#0D1320] p-0.5"
          >
            <button
              type="button"
              onClick={() => onChangeLang('ro')}
              aria-pressed={lang === 'ro'}
              className={`px-2 py-1 text-[11px] font-semibold rounded whitespace-nowrap cursor-pointer transition-colors ${
                lang === 'ro'
                  ? 'bg-[#182238] text-[#F3E5AB]'
                  : 'text-[#94A3B8] hover:text-[#E6ECF5]'
              }`}
            >
              RO
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              aria-pressed={lang === 'en'}
              className={`px-2 py-1 text-[11px] font-semibold rounded whitespace-nowrap cursor-pointer transition-colors ${
                lang === 'en'
                  ? 'bg-[#182238] text-[#F3E5AB]'
                  : 'text-[#94A3B8] hover:text-[#E6ECF5]'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={onActivateLive}
            className={`px-3 sm:px-4 py-2 text-xs font-semibold rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] ${
              isLiveMode
                ? 'bg-[#11192B] text-[#F3E5AB] border border-[#D4AF37]/50 hover:bg-[#162138]'
                : 'bg-[#D4AF37] text-[#07090E] hover:bg-[#E5C158]'
            }`}
          >
            {isLiveMode ? t.liveCtaActive : t.liveCtaReturn}
          </button>
        </div>
      </div>

      {/* Mobile navigation strip */}
      <nav
        aria-label="Mobile navigation"
        className="grid grid-cols-4 gap-1 border-t border-[#1A2336] px-2 py-1.5 md:hidden"
      >
        {navItems.map((item) => {
          const isActive = effectiveNav === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`px-1 py-2 text-[11px] font-medium text-center whitespace-nowrap rounded transition-colors cursor-pointer ${
                isActive
                  ? 'text-[#F3E5AB] bg-[#121A2C]'
                  : 'text-[#94A3B8] hover:text-[#E6ECF5]'
              }`}
            >
              {item.mobileLabel}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
