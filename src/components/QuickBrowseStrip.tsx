import { memo } from 'react';
import { ActiveTab, Landmark, Language } from '../data/landmarks';
import { LandmarkMedallion } from './LandmarkMedallion';

interface QuickBrowseStripProps {
  lang: Language;
  landmarks: Landmark[];
  selectedId: string;
  markerHighlightActive: boolean;
  onSelectLandmark: (id: string) => void;
  onSeeAll: (tab: ActiveTab) => void;
}

export const QuickBrowseStrip = memo(function QuickBrowseStrip({
  lang,
  landmarks,
  selectedId,
  markerHighlightActive,
  onSelectLandmark,
  onSeeAll,
}: QuickBrowseStripProps) {
  return (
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
          onClick={() => onSeeAll('places')}
          className="text-xs font-semibold text-[#165B73] hover:text-[#104558] cursor-pointer"
        >
          {lang === 'ru' ? 'Все места' : lang === 'cg' ? 'Sve lokacije' : 'See all'}
        </button>
      </div>
      <div className="flex items-stretch gap-3 overflow-x-auto no-scrollbar -mx-4 px-4 py-1.5 scroll-px-4 snap-x">
        {landmarks.map((spot) => {
          const active = markerHighlightActive && selectedId === spot.id;
          return (
            <button
              key={spot.id}
              type="button"
              aria-current={active ? 'true' : undefined}
              onClick={() => onSelectLandmark(spot.id)}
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
  );
});
