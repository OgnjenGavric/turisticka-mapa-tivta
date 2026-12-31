import { useMemo, useState } from 'react';
import {
  Anchor,
  Bookmark,
  Check,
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
      <div className="border-b border-[#A9C7D1]/50 pb-5">
        <p className="text-xs tracking-widest uppercase text-[#735538] font-semibold">
          {UI_TEXT.places.countLabel(filtered.length, lang)}
        </p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#165B73] mt-1">
          {UI_TEXT.places.title[lang]}
        </h1>
        <p className="text-sm sm:text-[15px] text-[#3C4446] mt-1.5 max-w-2xl">
          {UI_TEXT.places.subtitle[lang]}
        </p>
      </div>

      {/* Filter & search controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          {/* Zone segmented switcher */}
          <div className="inline-flex items-center p-1 bg-[#EFE8D9] rounded-full">
            {(['all', 'town', 'bay'] as const).map((z) => (
              <button
                key={z}
                type="button"
                aria-pressed={zoneFilter === z}
                onClick={() => setZoneFilter(z)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-full transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                  zoneFilter === z
                    ? 'bg-[#FFFDF9] text-[#165B73] shadow-sm'
                    : 'text-[#3C4446] hover:text-[#165B73] hover:bg-[#FFFDF9]/65'
                }`}
              >
                {UI_TEXT.zones[z][lang]}
              </button>
            ))}
          </div>

          {/* Scrollable icon category chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1.5 px-1 -mx-1 max-w-full">
            {CATEGORIES.map(({ key: cat, Icon }) => (
              <button
                key={cat}
                type="button"
                aria-pressed={categoryFilter === cat}
                onClick={() => setCategoryFilter(cat)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-full transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                  categoryFilter === cat
                    ? 'bg-[#4D6A4D] text-[#FFFDF9] shadow-sm hover:bg-[#435E43]'
                    : 'bg-[#FFFDF9] text-[#2C3335] shadow-[0_1px_4px_rgba(44,51,53,0.08)] hover:bg-[#EFE8D9] hover:text-[#165B73] hover:shadow-[0_3px_10px_rgba(22,91,115,0.1)]'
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
            className="w-4 h-4 text-[#3C4446] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
            strokeWidth={1.75}
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={UI_TEXT.places.searchPlaceholder[lang]}
            className="w-full pl-10 pr-9 py-2.5 text-sm bg-[#FFFDF9] rounded-full text-[#2C3335] placeholder:text-[#596164] shadow-[0_1px_6px_rgba(44,51,53,0.08)] focus:outline-none focus:ring-2 focus:ring-[#165B73]/35"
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
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#3C4446] hover:text-[#2C3335] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Results grid */}
      {filtered.length === 0 ? (
        <div className="bg-[#FFFDF9] rounded-2xl shadow-[0_2px_12px_rgba(44,51,53,0.07)] p-10 text-center">
          <p className="text-sm text-[#3C4446]">{UI_TEXT.places.noResults[lang]}</p>
          <button
            type="button"
            onClick={clearAll}
            className="mt-4 px-5 py-2.5 text-xs font-semibold text-[#FFFDF9] bg-[#B8512D] hover:bg-[#9D4323] rounded-full transition-colors cursor-pointer shadow-sm"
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
                className="bg-[#FFFDF9] rounded-2xl shadow-[0_2px_14px_rgba(44,51,53,0.07)] hover:shadow-[0_8px_24px_rgba(22,91,115,0.12)] hover:-translate-y-0.5 p-5 flex flex-col justify-between gap-4 transition-all duration-200"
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
                      <div className="text-xs text-[#3C4446] tabular-nums flex flex-wrap items-center gap-x-1.5">
                        <span>{String(spot.number).padStart(2, '0')}</span>
                        <span aria-hidden="true">·</span>
                        <span>{UI_TEXT.zones[spot.zone][lang]}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-medium text-[#735538]">
                          {UI_TEXT.categories[spot.category][lang]}
                        </span>
                      </div>
                      <h2 className="font-display text-lg font-bold text-[#165B73] leading-snug mt-0.5">
                        {spot.name[lang]}
                      </h2>
                    </div>
                  </div>
                  <p className="text-sm text-[#2C3335] leading-relaxed">
                    {spot.shortDesc[lang]}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#A9C7D1]/35 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onViewOnMap(spot.id)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#165B73] bg-[#A9C7D1]/30 hover:bg-[#A9C7D1]/48 rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <MapPin className="w-3.5 h-3.5" strokeWidth={2} />
                    {UI_TEXT.places.viewOnMap[lang]}
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleSave(spot.id)}
                    aria-pressed={isSaved}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      isSaved
                        ? 'text-[#FFFDF9] bg-[#4D6A4D] hover:bg-[#3F593F] shadow-sm'
                        : 'text-[#2C3335] bg-[#EFE8D9] hover:bg-[#E6DEC9]'
                    }`}
                  >
                    {isSaved ? (
                      <Check className="w-3.5 h-3.5" strokeWidth={2.4} />
                    ) : (
                      <Bookmark className="w-3.5 h-3.5" strokeWidth={1.75} />
                    )}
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
