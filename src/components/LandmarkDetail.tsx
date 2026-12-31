import {
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Compass,
  ExternalLink,
  X,
} from 'lucide-react';
import {
  formatCoord,
  Landmark,
  Language,
  UI_TEXT,
} from '../data/landmarks';
import { LandmarkMedallion } from './LandmarkMedallion';

interface LandmarkDetailProps {
  landmark: Landmark;
  lang: Language;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onPrev: () => void;
  onNext: () => void;
  onOpenTour: () => void;
  onClose?: () => void;
  showClose?: boolean;
  isModal?: boolean;
}

export function LandmarkDetail({
  landmark,
  lang,
  isSaved,
  onToggleSave,
  onPrev,
  onNext,
  onOpenTour,
  onClose,
  showClose = false,
  isModal = false,
}: LandmarkDetailProps) {
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${landmark.coords.lat},${landmark.coords.lng}`;

  return (
    <article
      className={`bg-[#FFFFFF] overflow-hidden flex flex-col ${
        isModal
          ? 'max-h-[86dvh] rounded-3xl'
          : 'rounded-2xl shadow-[0_2px_14px_rgba(14,77,124,0.07)]'
      }`}
    >
      {/* Header block with medallion + title */}
      <div className="p-4 sm:p-6 border-b border-[#E4E0D8]/80 shrink-0 bg-[#FFFFFF]">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-4 min-w-0">
            <LandmarkMedallion
              src={landmark.thumbnail}
              alt={landmark.name[lang]}
              number={landmark.number}
              className="w-20 h-20 sm:w-22 sm:h-22"
            />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#5F6368] tabular-nums">
                <span>
                  {String(landmark.number).padStart(2, '0')}
                </span>
                <span aria-hidden="true">·</span>
                <span>{UI_TEXT.zones[landmark.zone][lang]}</span>
                <span aria-hidden="true">·</span>
                <span>{UI_TEXT.categories[landmark.category][lang]}</span>
              </div>
              <h2 className="font-display text-2xl sm:text-[28px] font-semibold leading-tight text-[#2F3236] mt-1">
                {landmark.name[lang]}
              </h2>
            </div>
          </div>
          {showClose && onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label={UI_TEXT.detail.close[lang]}
              className="p-2 -mr-1 -mt-1 text-[#5F6368] hover:text-[#2F3236] bg-[#F1EFEA] hover:bg-[#E4E0D8] rounded-full transition-colors cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" strokeWidth={1.75} />
            </button>
          )}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => onToggleSave(landmark.id)}
            className={`inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer shadow-sm ${
              isSaved
                ? 'bg-[#9A6B3B] text-white hover:bg-[#7F562E]'
                : 'bg-[#0E4D7C] text-white hover:bg-[#0A3B5F]'
            }`}
          >
            <Bookmark
              className="w-3.5 h-3.5"
              strokeWidth={2}
              fill={isSaved ? 'currentColor' : 'none'}
            />
            {isSaved ? UI_TEXT.detail.saved[lang] : UI_TEXT.detail.save[lang]}
          </button>

          <a
            href={mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-[#1F7F91] bg-[#1F7F91]/8 hover:bg-[#1F7F91]/14 rounded-full transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.75} />
            {UI_TEXT.detail.directions[lang]}
          </a>

          <button
            type="button"
            onClick={onOpenTour}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-[#3D4146] bg-[#F1EFEA] hover:bg-[#E4E0D8] rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Compass className="w-3.5 h-3.5" strokeWidth={1.75} />
            360°
          </button>
        </div>
      </div>

      {/* Editorial body */}
      <div
        className={`p-4 sm:p-6 space-y-5 ${
          isModal ? 'flex-1 overflow-y-auto overscroll-contain' : ''
        }`}
      >
        <p className="text-[15px] leading-relaxed text-[#383B40]">
          {landmark.description[lang]}
        </p>

        {/* Highlights */}
        <div>
          <h3 className="font-sans text-xs font-semibold tracking-wider text-[#5F6368] uppercase mb-2.5">
            {UI_TEXT.detail.highlights[lang]}
          </h3>
          <ul className="space-y-2 text-sm text-[#383B40]">
            {landmark.highlights[lang].map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 leading-snug"
              >
                <span className="text-[#9A6B3B] font-serif font-semibold tabular-nums shrink-0">
                  {idx + 1}.
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Hairline definition list metadata */}
        <dl className="divide-y divide-[#E4E0D8]/80 border-t border-b border-[#E4E0D8]/80 text-sm">
          <div className="py-2.5 flex items-baseline justify-between gap-4">
            <dt className="text-[#5F6368] shrink-0">
              {UI_TEXT.detail.duration[lang]}
            </dt>
            <dd className="text-[#2F3236] font-medium text-right tabular-nums">
              {landmark.visitDuration[lang]}
            </dd>
          </div>
          <div className="py-2.5 flex items-baseline justify-between gap-4">
            <dt className="text-[#5F6368] shrink-0">
              {UI_TEXT.detail.bestTime[lang]}
            </dt>
            <dd className="text-[#2F3236] font-medium text-right">
              {landmark.bestTime[lang]}
            </dd>
          </div>
          <div className="py-2.5 flex items-baseline justify-between gap-4">
            <dt className="text-[#5F6368] shrink-0">
              {UI_TEXT.detail.access[lang]}
            </dt>
            <dd className="text-[#2F3236] text-right">
              {landmark.access[lang]}
            </dd>
          </div>
          <div className="py-2.5 flex items-baseline justify-between gap-4">
            <dt className="text-[#5F6368] shrink-0">
              {UI_TEXT.detail.coordinates[lang]}
            </dt>
            <dd className="text-[#2F3236] text-xs tabular-nums text-right">
              {formatCoord(landmark.coords.lat, 'N', 'S')},{' '}
              {formatCoord(landmark.coords.lng, 'E', 'W')}
            </dd>
          </div>
        </dl>

        {/* Quiet visitor tip without thick left borders */}
        <div className="bg-[#F3F1EC] rounded-2xl px-4 py-3.5 text-sm text-[#3D4146]">
          <span className="font-semibold text-[#9A6B3B]">
            {UI_TEXT.detail.tip[lang]}:{' '}
          </span>
          {landmark.tip[lang]}
        </div>
      </div>

      {/* Previous / Next footer */}
      <div className="px-4 sm:px-6 py-3 border-t border-[#E4E0D8]/70 bg-[#FAF9F6] shrink-0 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onPrev}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#2F3236] bg-[#FFFFFF] shadow-[0_1px_4px_rgba(14,77,124,0.08)] hover:bg-[#EFECE5] rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <ChevronLeft className="w-4 h-4" strokeWidth={1.75} />
          {UI_TEXT.detail.prev[lang]}
        </button>
        <button
          type="button"
          onClick={onNext}
          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#2F3236] bg-[#FFFFFF] shadow-[0_1px_4px_rgba(14,77,124,0.08)] hover:bg-[#EFECE5] rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          {UI_TEXT.detail.next[lang]}
          <ChevronRight className="w-4 h-4" strokeWidth={1.75} />
        </button>
      </div>
    </article>
  );
}
