import { memo } from 'react';
import { Check } from 'lucide-react';
import {
  CategoryKey,
  Landmark,
  Language,
  MapZone,
  UI_TEXT,
} from '../data/landmarks';

interface MapIndexProps {
  zone: MapZone;
  landmarks: Landmark[];
  selectedId: string | null;
  activeCategory: CategoryKey;
  savedSet: Set<string>;
  lang: Language;
  onSelectLandmark: (id: string) => void;
}

export const MapIndex = memo(function MapIndex({
  zone,
  landmarks,
  selectedId,
  activeCategory,
  savedSet,
  lang,
  onSelectLandmark,
}: MapIndexProps) {
  return (
    <div className="px-4 sm:px-5 py-4 border-t border-[#A9C7D1]/45 bg-[#FFFDF9] popup-ambient overflow-hidden">
      <div className="relative z-[1] flex items-center justify-between gap-2 mb-2.5">
        <h3 className="text-xs font-semibold tracking-wider uppercase text-[#3C4446]">
          {UI_TEXT.map.legendTitle[lang]} · {UI_TEXT.zones[zone][lang]}
        </h3>
        <span className="text-xs text-[#3C4446] tabular-nums">
          {landmarks.length}
        </span>
      </div>
      <div className="relative z-[1] grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1">
        {landmarks.map((spot) => {
          const isSelected = selectedId === spot.id;
          const isFilteredMatch =
            activeCategory !== 'all' && spot.category === activeCategory;
          const isSaved = savedSet.has(spot.id);
          return (
            <button
              key={spot.id}
              type="button"
              onClick={() => onSelectLandmark(spot.id)}
              className={`flex items-center gap-2.5 text-left py-2 px-3 -mx-2 rounded-full transition-colors duration-200 cursor-pointer text-sm ${
                isSelected
                  ? 'bg-[#A9C7D1]/30 text-[#165B73] font-semibold'
                  : isFilteredMatch
                    ? 'bg-[#4D6A4D]/14 text-[#2C3335] font-semibold ring-1 ring-inset ring-[#4D6A4D]/35 hover:bg-[#4D6A4D]/22'
                    : 'text-[#2C3335] hover:bg-[#A9C7D1]/20 hover:text-[#165B73]'
              }`}
            >
              <span
                className={`tabular-nums font-semibold w-5 shrink-0 ${
                  isFilteredMatch && !isSelected
                    ? 'text-[#4D6A4D]'
                    : 'text-[#735538]'
                }`}
              >
                {spot.number}.
              </span>
              <span className="truncate">{spot.name[lang]}</span>
              {isSaved && (
                <span className="ml-auto inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#4D6A4D] text-[#FFFDF9] text-[10px] font-semibold shrink-0 shadow-xs">
                  <Check className="w-3 h-3 shrink-0" strokeWidth={2.4} />
                  {UI_TEXT.detail.saved[lang]}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
});
