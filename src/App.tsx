import { useEffect, useMemo, useState } from 'react';
import { CalendarView } from './components/CalendarView';
import { ConstellationsView } from './components/ConstellationsView';
import { EventDetailView } from './components/EventDetailView';
import { AppView, Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { OBSERVER_PRESETS } from './components/SkyObservatoryCanvas';
import { TriviaView } from './components/TriviaView';
import { UI_TRANSLATIONS } from './i18n/translations';
import { AstroEvent, Language } from './types/astronomy';
import { getObservatorySnapshot } from './utils/astronomy';
import { getLunarCalendarDate } from './utils/lunarCalendar';

export default function App() {
  const [lang, setLang] = useState<Language>('ro');
  const [activeView, setActiveView] = useState<AppView>('observatory');
  const [isLiveMode, setIsLiveMode] = useState<boolean>(true);
  const [observedDate, setObservedDate] = useState<Date>(() => new Date());
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);
  const [observerPresetId, setObserverPresetId] = useState<string>('bucharest');

  const t = UI_TRANSLATIONS[lang];

  // Live 1Hz clock tick when Live Mode is active
  useEffect(() => {
    if (!isLiveMode) return;
    const timer = window.setInterval(() => {
      setObservedDate(new Date());
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isLiveMode]);

  const observerPreset = useMemo(
    () => OBSERVER_PRESETS.find((p) => p.id === observerPresetId) ?? OBSERVER_PRESETS[0],
    [observerPresetId]
  );

  const snapshot = useMemo(
    () => getObservatorySnapshot(observedDate, lang, observerPreset.lat, observerPreset.lon),
    [observedDate, lang, observerPreset.lat, observerPreset.lon]
  );
  const lunarToday = useMemo(() => getLunarCalendarDate(observedDate, lang), [observedDate, lang]);

  const selectedEvent: AstroEvent | null = useMemo(() => {
    if (!selectedEventId) return null;
    return snapshot.events.find((ev) => ev.id === selectedEventId) ?? snapshot.events[0] ?? null;
  }, [selectedEventId, snapshot.events]);

  const handleActivateLive = () => {
    setIsLiveMode(true);
    setObservedDate(new Date());
    if (activeView === 'event-detail') {
      setActiveView('observatory');
    }
  };

  const handleSelectDate = (date: Date) => {
    setIsLiveMode(false);
    setObservedDate(date);
  };

  const handleOpenEvent = (ev: AstroEvent) => {
    setSelectedEventId(ev.id);
    setActiveView('event-detail');
    window.scrollTo(0, 0);
  };

  const handleNavigate = (view: AppView) => {
    setActiveView(view);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#07090E] text-[#E6ECF5]">
      <Header
        activeView={activeView}
        isLiveMode={isLiveMode}
        lang={lang}
        onChangeLang={setLang}
        onNavigate={handleNavigate}
        onActivateLive={handleActivateLive}
      />

      <main className="flex-1 mx-auto w-full max-w-[1360px] px-4 py-6 sm:px-6 sm:py-8">
        {activeView === 'observatory' && (
          <HomeView
            snapshot={snapshot}
            lunarToday={lunarToday}
            observedDate={observedDate}
            isLiveMode={isLiveMode}
            lang={lang}
            observerPresetId={observerPresetId}
            onChangeObserverPreset={setObserverPresetId}
            onSelectDate={handleSelectDate}
            onActivateLive={handleActivateLive}
            onOpenEvent={handleOpenEvent}
            onOpenCalendar={() => handleNavigate('calendar')}
          />
        )}

        {activeView === 'calendar' && (
          <CalendarView
            todayDate={observedDate}
            lang={lang}
            onInspectInObservatory={(date) => {
              handleSelectDate(date);
              handleNavigate('observatory');
            }}
          />
        )}

        {activeView === 'trivia' && <TriviaView snapshot={snapshot} lang={lang} />}

        {activeView === 'constellations' && (
          <ConstellationsView
            snapshot={snapshot}
            lang={lang}
            onSimulateDate={(date) => {
              handleSelectDate(date);
              handleNavigate('observatory');
            }}
          />
        )}

        {activeView === 'event-detail' && selectedEvent && (
          <EventDetailView
            event={selectedEvent}
            snapshot={snapshot}
            lang={lang}
            onBack={() => handleNavigate('observatory')}
            onOpenTriviaHistory={() => handleNavigate('trivia')}
          />
        )}
      </main>

      <footer className="border-t border-[#1A2336] bg-[#07090E] mt-12">
        <div className="mx-auto max-w-[1360px] px-4 py-5 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#64748B]">
          <div>{t.footerSummary}</div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => handleNavigate('observatory')}
              className="hover:text-[#CBD5E1] cursor-pointer"
            >
              {t.nav.observatory}
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('calendar')}
              className="hover:text-[#CBD5E1] cursor-pointer"
            >
              {t.nav.calendar}
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('trivia')}
              className="hover:text-[#CBD5E1] cursor-pointer"
            >
              {t.nav.trivia}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
