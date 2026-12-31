import {
  ArrowDown,
  ArrowUp,
  MapPin,
  Trash2,
} from 'lucide-react';
import {
  CURATED_ROUTES,
  LANDMARKS,
  Language,
  UI_TEXT,
} from '../data/landmarks';
import { LandmarkMedallion } from './LandmarkMedallion';

interface RoutePlannerProps {
  lang: Language;
  savedIds: string[];
  onMoveStop: (index: number, direction: -1 | 1) => void;
  onRemoveStop: (id: string) => void;
  onClearAll: () => void;
  onLoadRoute: (stopIds: string[]) => void;
  onViewOnMap: (id: string) => void;
}

export function RoutePlanner({
  lang,
  savedIds,
  onMoveStop,
  onRemoveStop,
  onClearAll,
  onLoadRoute,
  onViewOnMap,
}: RoutePlannerProps) {
  const savedStops = savedIds
    .map((id) => LANDMARKS.find((l) => l.id === id))
    .filter((l): l is (typeof LANDMARKS)[number] => Boolean(l));

  return (
    <section className="space-y-8">
      <div className="border-b border-[#A9C7D1]/50 pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs tracking-widest uppercase text-[#735538] font-semibold tabular-nums">
            {UI_TEXT.route.stopsCount(savedStops.length, lang)}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#165B73] mt-1">
            {UI_TEXT.route.title[lang]}
          </h1>
          <p className="text-sm sm:text-[15px] text-[#3C4446] mt-1.5 max-w-2xl">
            {UI_TEXT.route.subtitle[lang]}
          </p>
        </div>

        {savedStops.length > 0 && (
          <button
            type="button"
            onClick={onClearAll}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-[#9D4323] bg-[#D46A43]/14 hover:bg-[#D46A43]/24 rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start sm:self-auto"
          >
            <Trash2 className="w-3.5 h-3.5" strokeWidth={1.75} />
            {UI_TEXT.route.clearAll[lang]}
          </button>
        )}
      </div>

      {/* Saved stops list */}
      {savedStops.length === 0 ? (
        <div className="bg-[#FFFDF9] rounded-2xl shadow-[0_2px_14px_rgba(44,51,53,0.07)] p-8 sm:p-10 text-center max-w-2xl">
          <h2 className="font-display text-xl font-bold text-[#165B73]">
            {UI_TEXT.route.emptyTitle[lang]}
          </h2>
          <p className="text-sm text-[#3C4446] mt-2 leading-relaxed">
            {UI_TEXT.route.emptyDesc[lang]}
          </p>
        </div>
      ) : (
        <ol className="bg-[#FFFDF9] rounded-2xl shadow-[0_2px_14px_rgba(44,51,53,0.07)] divide-y divide-[#A9C7D1]/35">
          {savedStops.map((stop, idx) => (
            <li
              key={stop.id}
              className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-4 min-w-0">
                <span className="font-display text-2xl font-bold text-[#D9A04B] w-7 text-center tabular-nums shrink-0">
                  {idx + 1}
                </span>
                <LandmarkMedallion
                  src={stop.thumbnail}
                  alt={stop.name[lang]}
                  number={stop.number}
                  className="w-14 h-14"
                />
                <div className="min-w-0">
                  <div className="text-xs text-[#3C4446] tabular-nums flex flex-wrap items-center gap-x-1.5">
                    <span>{UI_TEXT.zones[stop.zone][lang]}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-[#735538]">
                      {UI_TEXT.categories[stop.category][lang]}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{stop.visitDuration[lang]}</span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#165B73] leading-snug truncate">
                    {stop.name[lang]}
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2 self-end sm:self-auto shrink-0">
                <button
                  type="button"
                  onClick={() => onViewOnMap(stop.id)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#165B73] bg-[#A9C7D1]/30 hover:bg-[#A9C7D1]/48 rounded-full transition-colors cursor-pointer whitespace-nowrap"
                >
                  <MapPin className="w-3.5 h-3.5" strokeWidth={1.75} />
                  {UI_TEXT.route.openInMap[lang]}
                </button>
                <button
                  type="button"
                  onClick={() => onMoveStop(idx, -1)}
                  disabled={idx === 0}
                  aria-label={UI_TEXT.route.moveUp[lang]}
                  className="p-2 text-[#3C4446] bg-[#EFE8D9] hover:text-[#2C3335] hover:bg-[#E6DEC9] disabled:opacity-30 rounded-full transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  <ArrowUp className="w-4 h-4" strokeWidth={1.75} />
                </button>
                <button
                  type="button"
                  onClick={() => onMoveStop(idx, 1)}
                  disabled={idx === savedStops.length - 1}
                  aria-label={UI_TEXT.route.moveDown[lang]}
                  className="p-2 text-[#3C4446] bg-[#EFE8D9] hover:text-[#2C3335] hover:bg-[#E6DEC9] disabled:opacity-30 rounded-full transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  <ArrowDown className="w-4 h-4" strokeWidth={1.75} />
                </button>
                <button
                  type="button"
                  onClick={() => onRemoveStop(stop.id)}
                  aria-label={UI_TEXT.route.remove[lang]}
                  className="p-2 text-[#9D4323] bg-[#D46A43]/14 hover:bg-[#D46A43]/24 rounded-full transition-colors cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" strokeWidth={1.75} />
                </button>
              </div>
            </li>
          ))}
        </ol>
      )}

      {/* Curated suggested routes */}
      <div className="space-y-4 pt-2">
        <h2 className="font-display text-2xl font-bold text-[#165B73]">
          {UI_TEXT.route.suggestedTitle[lang]}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {CURATED_ROUTES.map((route) => (
            <div
              key={route.id}
              className="bg-[#FFFDF9] rounded-2xl shadow-[0_2px_14px_rgba(44,51,53,0.07)] hover:shadow-[0_8px_24px_rgba(22,91,115,0.12)] hover:-translate-y-0.5 p-5 flex flex-col justify-between gap-4 transition-all duration-200"
            >
              <div>
                <p className="text-xs text-[#735538] font-medium tabular-nums">
                  {route.duration[lang]} ·{' '}
                  {UI_TEXT.route.stopsCount(route.stopIds.length, lang)}
                </p>
                <h3 className="font-display text-xl font-bold text-[#165B73] mt-1">
                  {route.title[lang]}
                </h3>
                <p className="text-sm text-[#2C3335] leading-relaxed mt-2">
                  {route.subtitle[lang]}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onLoadRoute(route.stopIds)}
                className="self-start px-5 py-2.5 text-xs font-semibold text-[#FFFDF9] bg-[#B8512D] hover:bg-[#9D4323] rounded-full transition-colors cursor-pointer whitespace-nowrap shadow-sm"
              >
                {UI_TEXT.route.loadRoute[lang]}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
