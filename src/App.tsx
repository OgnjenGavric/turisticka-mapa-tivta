import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Anchor,
  Building2,
  Landmark as LandmarkIcon,
  LayoutGrid,
  MapPin,
  Sailboat,
  Trees,
  Waves,
} from 'lucide-react';
import {
  ActiveTab,
  CategoryKey,
  LANDMARKS,
  Language,
  MapZone,
  UI_TEXT,
} from './data/landmarks';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { InteractiveMap } from './components/InteractiveMap';
import { LandmarkDetail } from './components/LandmarkDetail';
import { LandmarkMedallion } from './components/LandmarkMedallion';
import { PlacesDirectory } from './components/PlacesDirectory';
import { VirtualTour } from './components/VirtualTour';
import { RoutePlanner } from './components/RoutePlanner';
import { OfflineIndicator } from './components/OfflineIndicator';
import { parseInitialDeepLink, syncUrlWithState } from './hooks/useDeepLink';
import { syncDocumentSeo } from './utils/seo';

const STORAGE_SAVED_KEY = 'tivat-map-saved-v1';
const STORAGE_LANG_KEY = 'tivat-map-lang-v1';

const CATEGORY_ITEMS: { key: CategoryKey; Icon: typeof LayoutGrid }[] = [
  { key: 'all', Icon: LayoutGrid },
  { key: 'heritage', Icon: LandmarkIcon },
  { key: 'marina', Icon: Anchor },
  { key: 'nature', Icon: Trees },
  { key: 'beach', Icon: Waves },
  { key: 'island', Icon: Sailboat },
];

export default function App() {
  const [initialLink] = useState(() => parseInitialDeepLink());

  const [lang, setLang] = useState<Language>(() => {
    if (initialLink.lang) return initialLink.lang;
    try {
      const saved = window.localStorage.getItem(STORAGE_LANG_KEY);
      return saved === 'en' || saved === 'cg' || saved === 'ru' ? saved : 'cg';
    } catch {
      return 'cg';
    }
  });

  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_SAVED_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed)
        ? parsed.filter((id): id is string => typeof id === 'string')
        : [];
    } catch {
      return [];
    }
  });

  const [activeTab, setActiveTab] = useState<ActiveTab>(
    initialLink.tab ?? 'map',
  );
  const [activeZone, setActiveZone] = useState<MapZone>(
    initialLink.zone ?? 'town',
  );
  const [activeCategory, setActiveCategory] = useState<CategoryKey>('all');
  const [selectedId, setSelectedId] = useState<string>(
    initialLink.landmarkId ?? (initialLink.zone === 'bay' ? 'bay-7' : 'town-4'),
  );
  const [mobileSheetOpen, setMobileSheetOpen] = useState<boolean>(
    () =>
      initialLink.hasExplicitPlace &&
      typeof window !== 'undefined' &&
      window.innerWidth < 1024,
  );
  const [markerHighlightActive, setMarkerHighlightActive] = useState<boolean>(
    initialLink.hasExplicitPlace,
  );
  const [hasExplicitSelection, setHasExplicitSelection] = useState<boolean>(
    initialLink.hasExplicitPlace,
  );
  const mainRef = useRef<HTMLElement>(null);
  const openTimerRef = useRef<number | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const modalHeadingRef = useRef<HTMLHeadingElement | null>(null);
  const detailHeadingRef = useRef<HTMLHeadingElement | null>(null);
  const wasModalOpenRef = useRef<boolean>(false);

  const clearOpenTimer = () => {
    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearOpenTimer();
  }, []);

  const scrollToTop = () => {
    mainRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    document.documentElement.lang = lang === 'cg' ? 'sr' : lang;
    try {
      window.localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_SAVED_KEY, JSON.stringify(savedIds));
    } catch {
      // ignore storage errors
    }
  }, [savedIds]);

  useEffect(() => {
    if (mobileSheetOpen) {
      wasModalOpenRef.current = true;
      const frame = window.requestAnimationFrame(() => {
        modalHeadingRef.current?.focus({ preventScroll: true });
      });
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';

      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          setMobileSheetOpen(false);
          setMarkerHighlightActive(false);
          setHasExplicitSelection(false);
        }
      };
      const onResize = () => {
        if (window.innerWidth >= 1024) setMobileSheetOpen(false);
      };

      window.addEventListener('keydown', onKeyDown);
      window.addEventListener('resize', onResize);
      return () => {
        window.cancelAnimationFrame(frame);
        document.body.style.overflow = prevOverflow;
        window.removeEventListener('keydown', onKeyDown);
        window.removeEventListener('resize', onResize);
      };
    }

    if (wasModalOpenRef.current) {
      wasModalOpenRef.current = false;
      const trigger = lastTriggerRef.current;
      if (trigger && document.body.contains(trigger)) {
        window.requestAnimationFrame(() => {
          trigger.focus({ preventScroll: true });
        });
      }
      lastTriggerRef.current = null;
    }
  }, [mobileSheetOpen]);

  useEffect(() => {
    if (
      initialLink.hasExplicitPlace &&
      typeof window !== 'undefined' &&
      window.innerWidth >= 1024
    ) {
      const frame = window.requestAnimationFrame(() => {
        detailHeadingRef.current?.focus({ preventScroll: true });
      });
      return () => window.cancelAnimationFrame(frame);
    }
  }, [initialLink.hasExplicitPlace]);

  useEffect(() => {
    const onPopState = () => {
      const next = parseInitialDeepLink();
      if (next.lang) setLang(next.lang);
      if (next.tab) setActiveTab(next.tab);
      if (next.zone) setActiveZone(next.zone);
      if (next.landmarkId) setSelectedId(next.landmarkId);
      setHasExplicitSelection(next.hasExplicitPlace);
      setMarkerHighlightActive(next.hasExplicitPlace);
      setActiveCategory('all');
      if (next.hasExplicitPlace && window.innerWidth < 1024) {
        setMobileSheetOpen(true);
      } else {
        setMobileSheetOpen(false);
      }
    };

    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const zoneLandmarks = useMemo(
    () =>
      LANDMARKS.filter((l) => l.zone === activeZone).sort(
        (a, b) => a.number - b.number,
      ),
    [activeZone],
  );

  const selectedLandmark = useMemo(
    () =>
      LANDMARKS.find((l) => l.id === selectedId) ??
      zoneLandmarks[0] ??
      LANDMARKS[0],
    [selectedId, zoneLandmarks],
  );

  const { prevLandmark, nextLandmark } = useMemo(() => {
    if (zoneLandmarks.length === 0) {
      return { prevLandmark: undefined, nextLandmark: undefined };
    }
    const idx = zoneLandmarks.findIndex((l) => l.id === selectedLandmark.id);
    const currentIdx = idx === -1 ? 0 : idx;
    return {
      prevLandmark:
        zoneLandmarks[
          (currentIdx - 1 + zoneLandmarks.length) % zoneLandmarks.length
        ],
      nextLandmark: zoneLandmarks[(currentIdx + 1) % zoneLandmarks.length],
    };
  }, [zoneLandmarks, selectedLandmark.id]);

  useEffect(() => {
    const activePlaceId =
      activeTab === 'map' && hasExplicitSelection && markerHighlightActive
        ? selectedLandmark.id
        : null;
    syncUrlWithState(activeTab, activeZone, activePlaceId, lang);
    syncDocumentSeo(
      activePlaceId ? selectedLandmark : null,
      lang,
      activeTab,
    );
  }, [
    activeTab,
    activeZone,
    selectedLandmark,
    hasExplicitSelection,
    markerHighlightActive,
    lang,
  ]);

  const closeMobileSheet = () => {
    setMobileSheetOpen(false);
    setMarkerHighlightActive(false);
    setHasExplicitSelection(false);
  };

  const handleResetHome = () => {
    clearOpenTimer();
    setActiveTab('map');
    setActiveZone('town');
    setActiveCategory('all');
    setSelectedId('town-4');
    setMarkerHighlightActive(false);
    setHasExplicitSelection(false);
    setMobileSheetOpen(false);
    scrollToTop();
  };

  const handleSelectZone = (zone: MapZone) => {
    clearOpenTimer();
    setActiveZone(zone);
    setActiveCategory('all');
    setMarkerHighlightActive(false);
    setHasExplicitSelection(false);
    const first = LANDMARKS.find((l) => l.zone === zone && l.number === (zone === 'town' ? 4 : 7));
    if (first) setSelectedId(first.id);
    setMobileSheetOpen(false);
  };

  const handleSelectLandmark = (id: string) => {
    clearOpenTimer();
    if (document.activeElement instanceof HTMLElement) {
      lastTriggerRef.current = document.activeElement;
    }
    setSelectedId(id);
    setMarkerHighlightActive(true);
    setHasExplicitSelection(true);
    if (window.innerWidth < 1024) {
      openTimerRef.current = window.setTimeout(() => {
        openTimerRef.current = null;
        setMobileSheetOpen(true);
      }, 380);
    }
  };

  const handleToggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleCycleLandmark = (direction: -1 | 1) => {
    const idx = zoneLandmarks.findIndex((l) => l.id === selectedLandmark.id);
    const nextIdx =
      idx === -1
        ? 0
        : (idx + direction + zoneLandmarks.length) % zoneLandmarks.length;
    setSelectedId(zoneLandmarks[nextIdx].id);
    setMarkerHighlightActive(true);
    setHasExplicitSelection(true);
  };

  const handleViewOnMap = (id: string) => {
    const target = LANDMARKS.find((l) => l.id === id);
    if (!target) return;
    lastTriggerRef.current = null;
    setActiveZone(target.zone);
    setActiveCategory('all');
    setSelectedId(target.id);
    setMarkerHighlightActive(true);
    setHasExplicitSelection(true);
    setActiveTab('map');
    setMobileSheetOpen(window.innerWidth < 1024);
    scrollToTop();
  };

  const handleMoveStop = (index: number, direction: -1 | 1) => {
    setSavedIds((prev) => {
      const next = [...prev];
      const target = index + direction;
      if (target < 0 || target >= next.length) return prev;
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  };

  const handleLoadRoute = (stopIds: string[]) => {
    setSavedIds(stopIds);
    const first = LANDMARKS.find((l) => l.id === stopIds[0]);
    if (first) {
      setActiveZone(first.zone);
      setSelectedId(first.id);
      setMarkerHighlightActive(true);
      setHasExplicitSelection(true);
    }
    setActiveTab('map');
    scrollToTop();
  };

  // Only show categories that exist in the current zone (plus 'all')
  const availableCategories = useMemo(() => {
    const present = new Set(zoneLandmarks.map((l) => l.category));
    return CATEGORY_ITEMS.filter((c) => c.key === 'all' || present.has(c.key));
  }, [zoneLandmarks]);

  const browseLandmarks = useMemo(() => {
    if (activeCategory === 'all') return zoneLandmarks;
    return zoneLandmarks.filter((l) => l.category === activeCategory);
  }, [zoneLandmarks, activeCategory]);

  return (
    <div className="min-h-screen flex flex-col text-[#2C3335]">
      <Header
        lang={lang}
        activeTab={activeTab}
        savedCount={savedIds.length}
        onSelectTab={(tab) => {
          clearOpenTimer();
          setActiveTab(tab);
          setMobileSheetOpen(false);
          scrollToTop();
        }}
        onSelectLang={setLang}
        onResetHome={handleResetHome}
      />

      <main
        ref={mainRef}
        className="flex-1 max-w-[1380px] w-full mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6 lg:pt-8 pb-6 md:pb-8"
      >
        {activeTab === 'map' && (
          <div className="space-y-4 sm:space-y-5">
            {/* Clean, compact title + map switcher */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#A9C7D1]/50 pb-4">
              <div>
                <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight leading-tight text-[#165B73]">
                  {UI_TEXT.hero.title[lang]}
                </h1>
                <p className="text-sm text-[#3C4446] mt-1 max-w-2xl">
                  {UI_TEXT.hero.subtitle[lang]}
                </p>
              </div>

              <div
                role="tablist"
                aria-label={
                  lang === 'ru'
                    ? 'Выбор части карты'
                    : lang === 'cg'
                      ? 'Izbor dijela mape'
                      : 'Map panel selector'
                }
                className="inline-flex items-center p-1 bg-[#EFE8D9] ring-1 ring-[#A9C7D1]/55 rounded-full self-start lg:self-auto shrink-0"
              >
                {(['town', 'bay'] as const).map((zone) => {
                  const isActive = activeZone === zone;
                  const count = LANDMARKS.filter((l) => l.zone === zone).length;
                  const ZoneIcon = zone === 'town' ? Building2 : Sailboat;
                  return (
                    <button
                      key={zone}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleSelectZone(zone)}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-full transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer tabular-nums ${
                        isActive
                          ? 'bg-[#FFFDF9] text-[#165B73] shadow-sm'
                          : 'text-[#3C4446] hover:text-[#165B73] hover:bg-[#FFFDF9]/65'
                      }`}
                    >
                      <ZoneIcon className="w-3.5 h-3.5 shrink-0" strokeWidth={1.8} />
                      {UI_TEXT.zones[zone][lang]} ({count})
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Play-Store-inspired horizontal swipeable pill category chips */}
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-2 scroll-px-4 -mx-4 px-4 sm:mx-0 sm:px-0">
              {availableCategories.map(({ key: cat, Icon }) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveCategory(cat)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium rounded-full transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#4D6A4D] text-[#FFFDF9] shadow-sm hover:bg-[#435E43]'
                        : 'bg-[#FFFDF9] text-[#2C3335] shadow-[0_1px_4px_rgba(44,51,53,0.08)] hover:bg-[#EFE8D9] hover:text-[#165B73] hover:shadow-[0_3px_10px_rgba(22,91,115,0.1)]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" strokeWidth={1.8} />
                    {UI_TEXT.categories[cat][lang]}
                  </button>
                );
              })}
            </div>

            {/* Primary split layout: Interactive Map + Editorial Detail Panel */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7 xl:col-span-8 min-w-0">
                <InteractiveMap
                  zone={activeZone}
                  allZoneLandmarks={zoneLandmarks}
                  selectedId={markerHighlightActive ? selectedLandmark.id : null}
                  activeCategory={activeCategory}
                  savedIds={savedIds}
                  lang={lang}
                  onSelectLandmark={handleSelectLandmark}
                />
              </div>

              {/* Sticky detail column on desktop */}
              <div className="hidden lg:block lg:col-span-5 xl:col-span-4 lg:sticky lg:top-24 min-w-0">
                {hasExplicitSelection && markerHighlightActive ? (
                  <LandmarkDetail
                    landmark={selectedLandmark}
                    lang={lang}
                    isSaved={savedIds.includes(selectedLandmark.id)}
                    onToggleSave={handleToggleSave}
                    onPrev={() => handleCycleLandmark(-1)}
                    onNext={() => handleCycleLandmark(1)}
                    prevLandmark={prevLandmark}
                    nextLandmark={nextLandmark}
                    onOpenTour={() => setActiveTab('tour')}
                    headingRef={detailHeadingRef}
                  />
                ) : (
                  <div className="bg-[#FFFDF9] rounded-2xl shadow-[0_3px_18px_rgba(44,51,53,0.08)] p-6 overflow-hidden popup-ambient">
                    <div className="relative z-[1] space-y-5">
                      <div className="w-11 h-11 rounded-full bg-[#A9C7D1]/30 text-[#165B73] flex items-center justify-center">
                        <MapPin className="w-5 h-5" strokeWidth={1.85} />
                      </div>
                      <div>
                        <h2 className="font-display text-xl font-bold text-[#165B73] leading-snug">
                          {UI_TEXT.map.emptySelectTitle[lang]}
                        </h2>
                        <p className="text-sm text-[#3C4446] leading-relaxed mt-2">
                          {UI_TEXT.map.emptySelectDesc[lang]}
                        </p>
                      </div>
                      <div className="pt-2 border-t border-[#A9C7D1]/35 flex flex-wrap gap-2">
                        {zoneLandmarks.slice(0, 4).map((spot) => (
                          <button
                            key={spot.id}
                            type="button"
                            onClick={() => handleSelectLandmark(spot.id)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#2C3335] bg-[#EFE8D9] hover:bg-[#A9C7D1]/35 hover:text-[#165B73] rounded-full transition-colors cursor-pointer"
                          >
                            <span className="font-semibold text-[#735538] tabular-nums">
                              {spot.number}.
                            </span>
                            <span>{spot.name[lang]}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Quick horizontal browse strip on mobile/tablet (Play-Store-inspired) */}
            <div className="lg:hidden space-y-2.5 pt-1">
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="text-sm font-semibold text-[#2C3335]">
                  {lang === 'ru'
                    ? 'Быстрый обзор'
                    : lang === 'cg'
                      ? 'Brzi pregled'
                      : 'Quick browse'}
                </h2>
                <button
                  type="button"
                  onClick={() => setActiveTab('places')}
                  className="text-xs font-semibold text-[#165B73] hover:text-[#104558] cursor-pointer"
                >
                  {lang === 'ru' ? 'Все места' : lang === 'cg' ? 'Sve lokacije' : 'See all'}
                </button>
              </div>
              <div className="flex items-stretch gap-3 overflow-x-auto no-scrollbar -mx-4 px-4 py-1.5 scroll-px-4 snap-x">
                {browseLandmarks.map((spot) => {
                  const active =
                    markerHighlightActive && selectedLandmark.id === spot.id;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      aria-current={active ? 'true' : undefined}
                      onClick={() => handleSelectLandmark(spot.id)}
                      className={`group snap-start shrink-0 w-[236px] text-left bg-[#FFFDF9] rounded-2xl p-3 flex items-center gap-3 cursor-pointer transition-all duration-200 shadow-[0_2px_10px_rgba(44,51,53,0.07)] ${
                        active
                          ? 'ring-2 ring-inset ring-[#D46A43] bg-[#FFFDF9]'
                          : 'hover:bg-[#EFE8D9]/55 hover:shadow-[0_6px_18px_rgba(22,91,115,0.12)] hover:-translate-y-0.5 hover:ring-1 hover:ring-inset hover:ring-[#A9C7D1]/70'
                      }`}
                    >
                      <LandmarkMedallion
                        src={spot.thumbnail}
                        alt={spot.name[lang]}
                        number={spot.number}
                        className="w-12 h-12"
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[#2C3335] group-hover:text-[#165B73] transition-colors duration-200 leading-snug line-clamp-2">
                          <span className="text-[#735538] font-bold tabular-nums mr-1">
                            {spot.number}.
                          </span>
                          {spot.name[lang]}
                        </p>
                        <p className="text-[11px] text-[#3C4446] tabular-nums truncate mt-1">
                          {spot.visitDuration[lang]}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Mobile slide-over modal triggered when tapping a map marker */}
            {mobileSheetOpen && (
              <div
                role="dialog"
                aria-modal="true"
                aria-label={selectedLandmark.name[lang]}
                className="sheet-backdrop lg:hidden fixed inset-0 z-[60] bg-[#2C3335]/55 flex items-end justify-center p-2 sm:p-4"
                onClick={closeMobileSheet}
              >
                <div
                  className="sheet-panel w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden"
                  onClick={(e) => e.stopPropagation()}
                >
                  <LandmarkDetail
                    landmark={selectedLandmark}
                    lang={lang}
                    isSaved={savedIds.includes(selectedLandmark.id)}
                    onToggleSave={handleToggleSave}
                    onPrev={() => handleCycleLandmark(-1)}
                    onNext={() => handleCycleLandmark(1)}
                    prevLandmark={prevLandmark}
                    nextLandmark={nextLandmark}
                    onOpenTour={() => {
                      setMobileSheetOpen(false);
                      setActiveTab('tour');
                    }}
                    onClose={closeMobileSheet}
                    showClose
                    isModal
                    headingRef={modalHeadingRef}
                  />
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'places' && (
          <PlacesDirectory
            lang={lang}
            savedIds={savedIds}
            onToggleSave={handleToggleSave}
            onViewOnMap={handleViewOnMap}
          />
        )}

        {activeTab === 'tour' && <VirtualTour lang={lang} />}

        {activeTab === 'route' && (
          <RoutePlanner
            lang={lang}
            savedIds={savedIds}
            onMoveStop={handleMoveStop}
            onRemoveStop={(id) =>
              setSavedIds((prev) => prev.filter((item) => item !== id))
            }
            onClearAll={() => setSavedIds([])}
            onLoadRoute={handleLoadRoute}
            onViewOnMap={handleViewOnMap}
          />
        )}
      </main>

      <footer className="border-t border-[#A9C7D1]/50 mt-6 md:mt-10">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-[calc(5.5rem+env(safe-area-inset-bottom))] md:py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-[#3C4446]">
          <p className="text-center md:text-left leading-relaxed">
            {UI_TEXT.footer.source[lang]}{' '}
            <span aria-hidden="true" className="mx-1 text-[#735538]">
              ·
            </span>
            <a
              href="https://ognjen.starprofiles.eu/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#165B73] hover:text-[#B8512D] underline underline-offset-4 decoration-[#A9C7D1] hover:decoration-[#B8512D] transition-colors"
            >
              Ognjen
            </a>
          </p>
          <div className="hidden md:flex items-center gap-5">
            <button
              type="button"
              onClick={() => setActiveTab('map')}
              className="hover:text-[#165B73] transition-colors cursor-pointer"
            >
              {UI_TEXT.nav.map[lang]}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('places')}
              className="hover:text-[#165B73] transition-colors cursor-pointer"
            >
              {UI_TEXT.nav.places[lang]}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('tour')}
              className="hover:text-[#165B73] transition-colors cursor-pointer"
            >
              {UI_TEXT.nav.tour[lang]}
            </button>
          </div>
        </div>
      </footer>

      <BottomNav
        lang={lang}
        activeTab={activeTab}
        savedCount={savedIds.length}
        onSelectTab={(tab) => {
          clearOpenTimer();
          setActiveTab(tab);
          setMobileSheetOpen(false);
          scrollToTop();
        }}
      />

      <OfflineIndicator lang={lang} />
    </div>
  );
}
