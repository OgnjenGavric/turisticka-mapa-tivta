import { useEffect, useRef, useState, type RefObject } from 'react';
import {
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  ExternalLink,
  Link2,
  X,
} from 'lucide-react';
import {
  formatCoord,
  Landmark,
  Language,
  UI_TEXT,
} from '../data/landmarks';
import { buildLandmarkShareUrl } from '../utils/seo';
import { LandmarkMedallion } from './LandmarkMedallion';

interface LandmarkDetailProps {
  landmark: Landmark;
  lang: Language;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onPrev: () => void;
  onNext: () => void;
  prevLandmark?: Landmark;
  nextLandmark?: Landmark;
  onOpenTour: () => void;
  onClose?: () => void;
  showClose?: boolean;
  isModal?: boolean;
  headingRef?: RefObject<HTMLHeadingElement | null>;
}

const COPY_LABELS: Record<Language, { copy: string; copied: string }> = {
  cg: { copy: 'Kopiraj link', copied: 'Kopirano!' },
  en: { copy: 'Copy link', copied: 'Copied!' },
  ru: { copy: 'Скопировать', copied: 'Скопировано!' },
};

export function LandmarkDetail({
  landmark,
  lang,
  isSaved,
  onToggleSave,
  onPrev,
  onNext,
  prevLandmark,
  nextLandmark,
  onOpenTour,
  onClose,
  showClose = false,
  isModal = false,
  headingRef,
}: LandmarkDetailProps) {
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${landmark.coords.lat},${landmark.coords.lng}`;

  useEffect(() => {
    setCopied(false);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = null;
    }
  }, [landmark.id]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyLink = async () => {
    const shareUrl = buildLandmarkShareUrl(landmark, lang);
    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl);
        ok = true;
      }
    } catch {
      ok = false;
    }

    if (!ok) {
      try {
        const textarea = document.createElement('textarea');
        textarea.value = shareUrl;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        textarea.style.pointerEvents = 'none';
        document.body.appendChild(textarea);
        textarea.select();
        ok = document.execCommand('copy');
        document.body.removeChild(textarea);
      } catch {
        ok = false;
      }
    }

    if (ok) {
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
        copyTimerRef.current = null;
      }, 2000);
    }
  };

  return (
    <article
      className={`bg-[#FFFDF9] overflow-hidden flex flex-col ${
        isModal
          ? 'max-h-[86dvh] rounded-3xl popup-ambient'
          : 'rounded-2xl shadow-[0_3px_18px_rgba(44,51,53,0.08)]'
      }`}
    >
      {/* Header block with medallion + title */}
      <div
        className={`relative z-[1] p-4 sm:p-6 border-b border-[#A9C7D1]/45 shrink-0 ${
          isModal ? 'bg-transparent' : 'bg-[#FFFDF9]'
        }`}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-4 min-w-0">
            <LandmarkMedallion
              src={landmark.thumbnail}
              alt={landmark.name[lang]}
              number={landmark.number}
              className="w-20 h-20 sm:w-22 sm:h-22"
            />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#3C4446] tabular-nums">
                <span>
                  {String(landmark.number).padStart(2, '0')}
                </span>
                <span aria-hidden="true">·</span>
                <span>{UI_TEXT.zones[landmark.zone][lang]}</span>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-[#735538]">
                  {UI_TEXT.categories[landmark.category][lang]}
                </span>
              </div>
              <h2
                ref={headingRef}
                tabIndex={headingRef ? -1 : undefined}
                className="font-display text-2xl sm:text-[26px] font-bold leading-tight text-[#165B73] mt-1 focus:outline-none"
              >
                {landmark.name[lang]}
              </h2>
            </div>
          </div>
          {showClose && onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label={UI_TEXT.detail.close[lang]}
              className="p-2 -mr-1 -mt-1 text-[#3C4446] hover:text-[#2C3335] bg-[#EFE8D9] hover:bg-[#E6DEC9] rounded-full transition-colors cursor-pointer shrink-0"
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
                ? 'bg-[#D9A04B] text-[#2C3335] hover:bg-[#C9903C]'
                : 'bg-[#B8512D] text-[#FFFDF9] hover:bg-[#9D4323]'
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
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-[#165B73] bg-[#A9C7D1]/30 hover:bg-[#A9C7D1]/48 rounded-full transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.75} />
            {UI_TEXT.detail.directions[lang]}
          </a>

          <button
            type="button"
            onClick={onOpenTour}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-[#2C3335] bg-[#EFE8D9] hover:bg-[#E6DEC9] rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Compass className="w-3.5 h-3.5" strokeWidth={1.75} />
            360°
          </button>

          <button
            type="button"
            onClick={handleCopyLink}
            aria-live="polite"
            className={`inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
              copied
                ? 'bg-[#4D6A4D] text-[#FFFDF9] shadow-sm'
                : 'text-[#2C3335] bg-[#EFE8D9] hover:bg-[#E6DEC9]'
            }`}
          >
            {copied ? (
              <Check className="w-3.5 h-3.5" strokeWidth={2} />
            ) : (
              <Link2 className="w-3.5 h-3.5" strokeWidth={1.75} />
            )}
            {copied ? COPY_LABELS[lang].copied : COPY_LABELS[lang].copy}
          </button>
        </div>
      </div>

      {/* Editorial body */}
      <div
        className={`relative z-[1] p-4 sm:p-6 space-y-5 ${
          isModal ? 'flex-1 overflow-y-auto overscroll-contain' : ''
        }`}
      >
        <p className="text-[15px] leading-relaxed text-[#2C3335]">
          {landmark.description[lang]}
        </p>

        {/* Highlights */}
        <div>
          <h3 className="font-sans text-xs font-semibold tracking-wider text-[#3C4446] uppercase mb-2.5">
            {UI_TEXT.detail.highlights[lang]}
          </h3>
          <ul className="space-y-2 text-sm text-[#2C3335]">
            {landmark.highlights[lang].map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 leading-snug"
              >
                <span className="text-[#735538] font-semibold tabular-nums shrink-0">
                  {idx + 1}.
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Hairline definition list metadata */}
        <dl className="divide-y divide-[#A9C7D1]/35 border-t border-b border-[#A9C7D1]/40 text-sm">
          <div className="py-2.5 flex items-baseline justify-between gap-4">
            <dt className="text-[#3C4446] shrink-0">
              {UI_TEXT.detail.duration[lang]}
            </dt>
            <dd className="text-[#2C3335] font-medium text-right tabular-nums">
              {landmark.visitDuration[lang]}
            </dd>
          </div>
          <div className="py-2.5 flex items-baseline justify-between gap-4">
            <dt className="text-[#3C4446] shrink-0">
              {UI_TEXT.detail.bestTime[lang]}
            </dt>
            <dd className="text-[#2C3335] font-medium text-right">
              {landmark.bestTime[lang]}
            </dd>
          </div>
          <div className="py-2.5 flex items-baseline justify-between gap-4">
            <dt className="text-[#3C4446] shrink-0">
              {UI_TEXT.detail.access[lang]}
            </dt>
            <dd className="text-[#2C3335] text-right">
              {landmark.access[lang]}
            </dd>
          </div>
          <div className="py-2.5 flex items-baseline justify-between gap-4">
            <dt className="text-[#3C4446] shrink-0">
              {UI_TEXT.detail.coordinates[lang]}
            </dt>
            <dd className="text-[#2C3335] text-xs tabular-nums text-right">
              {formatCoord(landmark.coords.lat, 'N', 'S')},{' '}
              {formatCoord(landmark.coords.lng, 'E', 'W')}
            </dd>
          </div>
        </dl>

        {/* Quiet warm sand visitor tip */}
        <div className="bg-[#F8F3E8] rounded-2xl px-4 py-3.5 text-sm text-[#2C3335] border border-[#D9A04B]/30">
          <span className="font-semibold text-[#735538]">
            {UI_TEXT.detail.tip[lang]}:{' '}
          </span>
          {landmark.tip[lang]}
        </div>
      </div>

      {/* Previous / Next footer */}
      <div className="relative z-[1] px-4 sm:px-6 py-3 border-t border-[#A9C7D1]/40 bg-[#F8F3E8]/80 shrink-0 flex items-center justify-between gap-2.5">
        <button
          type="button"
          onClick={onPrev}
          title={
            prevLandmark
              ? `${prevLandmark.number}. ${prevLandmark.name[lang]}`
              : UI_TEXT.detail.prev[lang]
          }
          aria-label={
            prevLandmark
              ? `${UI_TEXT.detail.prev[lang]}: ${prevLandmark.number}. ${prevLandmark.name[lang]}`
              : UI_TEXT.detail.prev[lang]
          }
          className="min-w-0 flex-1 inline-flex items-center justify-start gap-1.5 px-3 py-2 text-xs font-semibold text-[#2C3335] bg-[#FFFDF9] shadow-[0_1px_4px_rgba(44,51,53,0.08)] hover:bg-[#EFE8D9] rounded-full transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4 shrink-0 text-[#165B73]" strokeWidth={1.9} />
          {prevLandmark ? (
            <span className="truncate">
              <span className="text-[#735538] tabular-nums mr-1">
                {prevLandmark.number}.
              </span>
              {prevLandmark.name[lang]}
            </span>
          ) : (
            <span className="truncate">{UI_TEXT.detail.prev[lang]}</span>
          )}
        </button>
        <button
          type="button"
          onClick={onNext}
          title={
            nextLandmark
              ? `${nextLandmark.number}. ${nextLandmark.name[lang]}`
              : UI_TEXT.detail.next[lang]
          }
          aria-label={
            nextLandmark
              ? `${UI_TEXT.detail.next[lang]}: ${nextLandmark.number}. ${nextLandmark.name[lang]}`
              : UI_TEXT.detail.next[lang]
          }
          className="min-w-0 flex-1 inline-flex items-center justify-end gap-1.5 px-3 py-2 text-xs font-semibold text-[#2C3335] bg-[#FFFDF9] shadow-[0_1px_4px_rgba(44,51,53,0.08)] hover:bg-[#EFE8D9] rounded-full transition-colors cursor-pointer"
        >
          {nextLandmark ? (
            <span className="truncate">
              <span className="text-[#735538] tabular-nums mr-1">
                {nextLandmark.number}.
              </span>
              {nextLandmark.name[lang]}
            </span>
          ) : (
            <span className="truncate">{UI_TEXT.detail.next[lang]}</span>
          )}
          <ChevronRight className="w-4 h-4 shrink-0 text-[#165B73]" strokeWidth={1.9} />
        </button>
      </div>
    </article>
  );
}
