import { useMemo, useState } from 'react';
import {
  Anchor,
  Bookmark,
  Landmark as LandmarkIcon,
  LayoutGrid,
  MapPin,
  Sailboat,
  Search,
  Trees,
  Waves,
  X,
} from 'lucide-react';
import {
  CategoryKey,
  LANDMARKS,
  Language,
  MapZone,
  UI_TEXT,
} from '../data/landmarks';
import { LandmarkMedallion } from './LandmarkMedallion';

interface PlacesDirectoryProps {
  lang: Language;
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onViewOnMap: (id: string) => void;
}

const CATEGORIES: { key: CategoryKey; Icon: typeof LayoutGrid }[] = [
  { key: 'all', Icon: LayoutGrid },
  { key: 'heritage', Icon: LandmarkIcon },
  { key: 'marina', Icon: Anchor },
  { key: 'nature', Icon: Trees },
  { key: 'beach', Icon: Waves },
  { key: 'island', Icon: Sailboat },
];

export function PlacesDirectory({
  lang,
  savedIds,
  onToggleSave,
  onViewOnMap,
}: PlacesDirectoryProps) {
  const [zoneFilter, setZoneFilter] = useState<'all' | MapZone>('all');
  const [categoryFilter, setCategoryFilter] = useState<CategoryKey>('all');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LANDMARKS.filter((spot) => {
      if (zoneFilter !== 'all' && spot.zone !== zoneFilter) return false;
      if (categoryFilter !== 'all' && spot.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        spot.name.cg.toLowerCase().includes(q) ||
        spot.name.en.toLowerCase().includes(q) ||
        spot.name.ru.toLowerCase().includes(q) ||
        spot.shortDesc.cg.toLowerCase().includes(q) ||
        spot.shortDesc.en.toLowerCase().includes(q) ||
        spot.shortDesc.ru.toLowerCase().includes(q) ||
        spot.description.cg.toLowerCase().includes(q) ||
        spot.description.en.toLowerCase().includes(q) ||
        spot.description.ru.toLowerCase().includes(q)
      );
    });
  }, [zoneFilter, categoryFilter, query]);

  const clearAll = () => {
    setZoneFilter('all');
    setCategoryFilter('all');
    setQuery('');
  };

  return (
    <section className="space-y-6">
      <div className="border-b border-[#E4E0D8] pb-5">
        <p className="text-xs tracking-widest uppercase text-[#9A6B3B] font-medium">
          {UI_TEXT.places.countLabel(filtered.length, lang)}
        </p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#9A6B3B] mt-1">
          {UI_TEXT.places.title[lang]}
        </h1>
        <p className="text-sm sm:text-[15px] text-[#5F6368] mt-1.5 max-w-2xl">
          {UI_TEXT.places.subtitle[lang]}
        </p>
      </div>

      {/* Filter & search controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          {/* Zone segmented switcher */}
          <div className="inline-flex items-center p-1 bg-[#EFECE5] rounded-lg">
            {(['all', 'town', 'bay'] as const).map((z) => (
              <button
                key={z}
                type="button"
                onClick={() => setZoneFilter(z)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  zoneFilter === z
                    ? 'bg-[#FFFFFF] text-[#0E4D7C] shadow-sm'
                    : 'text-[#5F6368] hover:text-[#2F3236]'
                }`}
              >
                {UI_TEXT.zones[z][lang]}
              </button>
            ))}
          </div>

          {/* Scrollable icon category chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 max-w-full">
            {CATEGORIES.map(({ key: cat, Icon }) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  categoryFilter === cat
                    ? 'bg-[#0E4D7C] border-[#0E4D7C] text-white shadow-sm'
                    : 'bg-[#FFFFFF] border-[#E4E0D8] text-[#4A4E54] hover:border-[#C2D5E3] hover:text-[#0E4D7C]'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" strokeWidth={1.8} />
                {UI_TEXT.categories[cat][lang]}
              </button>
            ))}
          </div>
        </div>

        {/* Search input */}
        <div className="relative w-full lg:w-72 shrink-0">
          <Search
            className="w-4 h-4 text-[#5F6368] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            strokeWidth={1.75}
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={UI_TEXT.places.searchPlaceholder[lang]}
            className="w-full pl-9 pr-8 py-2 text-sm bg-[#FFFFFF] border border-[#E4E0D8] rounded-md text-[#2F3236] placeholder:text-[#7C8187] focus:outline-none focus:border-[#0E4D7C] focus:ring-1 focus:ring-[#0E4D7C]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label={
                lang === 'ru'
                  ? 'Очистить поиск'
                  : lang === 'cg'
                    ? 'Obriši pretragu'
                    : 'Clear search'
              }
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#5F6368] hover:text-[#2F3236] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Results grid */}
      {filtered.length === 0 ? (
        <div className="bg-[#FFFFFF] border border-[#E4E0D8] rounded-xl p-10 text-center">
          <p className="text-sm text-[#5F6368]">{UI_TEXT.places.noResults[lang]}</p>
          <button
            type="button"
            onClick={clearAll}
            className="mt-4 px-4 py-2 text-xs font-semibold text-white bg-[#0E4D7C] hover:bg-[#0A3B5F] rounded-md transition-colors cursor-pointer"
          >
            {UI_TEXT.places.clearFilters[lang]}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map((spot) => {
            const isSaved = savedIds.includes(spot.id);
            return (
              <article
                key={spot.id}
                className="bg-[#FFFFFF] border border-[#E4E0D8] rounded-xl p-5 flex flex-col justify-between gap-4 hover:border-[#C9C2B6] transition-colors"
              >
                <div className="space-y-3.5">
                  <div className="flex items-start gap-4">
                    <LandmarkMedallion
                      src={spot.thumbnail}
                      alt={spot.name[lang]}
                      number={spot.number}
                      className="w-16 h-16"
                    />
                    <div className="min-w-0">
                      <div className="text-xs text-[#5F6368] tabular-nums flex flex-wrap items-center gap-x-1.5">
                        <span>{String(spot.number).padStart(2, '0')}</span>
                        <span aria-hidden="true">·</span>
                        <span>{UI_TEXT.zones[spot.zone][lang]}</span>
                        <span aria-hidden="true">·</span>
                        <span>{UI_TEXT.categories[spot.category][lang]}</span>
                      </div>
                      <h2 className="font-display text-xl font-semibold text-[#2F3236] leading-snug mt-0.5">
                        {spot.name[lang]}
                      </h2>
                    </div>
                  </div>
                  <p className="text-sm text-[#4A4E54] leading-relaxed">
                    {spot.shortDesc[lang]}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#E4E0D8]/70 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onViewOnMap(spot.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1F7F91] hover:text-[#16606E] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <MapPin className="w-3.5 h-3.5" strokeWidth={2} />
                    {UI_TEXT.places.viewOnMap[lang]}
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleSave(spot.id)}
                    aria-pressed={isSaved}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isSaved
                        ? 'text-[#9A6B3B] bg-[#9A6B3B]/10 hover:bg-[#9A6B3B]/15'
                        : 'text-[#5F6368] hover:text-[#2F3236] hover:bg-[#EFECE5]/70'
                    }`}
                  >
                    <Bookmark
                      className="w-3.5 h-3.5"
                      strokeWidth={1.75}
                      fill={isSaved ? 'currentColor' : 'none'}
                    />
                    {isSaved ? UI_TEXT.detail.saved[lang] : UI_TEXT.detail.save[lang]}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
