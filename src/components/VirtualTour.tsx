import { useEffect, useState } from 'react';
import { ExternalLink, Maximize2, Minimize2 } from 'lucide-react';
import { Language, UI_TEXT, VIRTUAL_TOUR_URL } from '../data/landmarks';

interface VirtualTourProps {
  lang: Language;
}

export function VirtualTour({ lang }: VirtualTourProps) {
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    if (!expanded) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setExpanded(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [expanded]);

  return (
    <section className="space-y-6">
      <div className="border-b border-[#A9C7D1]/50 pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#165B73]">
            {UI_TEXT.tour.title[lang]}
          </h1>
          <p className="text-sm sm:text-[15px] text-[#3C4446] mt-1.5 max-w-2xl">
            {UI_TEXT.tour.subtitle[lang]}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-[#2C3335] bg-[#FFFDF9] shadow-[0_1px_5px_rgba(44,51,53,0.09)] hover:bg-[#EFE8D9] rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {expanded ? (
              <>
                <Minimize2 className="w-3.5 h-3.5" strokeWidth={1.75} />
                {UI_TEXT.tour.exitFullscreen[lang]}
              </>
            ) : (
              <>
                <Maximize2 className="w-3.5 h-3.5" strokeWidth={1.75} />
                {UI_TEXT.tour.fullscreen[lang]}
              </>
            )}
          </button>

          <a
            href={VIRTUAL_TOUR_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-semibold text-[#FFFDF9] bg-[#B8512D] hover:bg-[#9D4323] rounded-full transition-colors whitespace-nowrap shrink-0 shadow-sm"
          >
            <ExternalLink className="w-3.5 h-3.5" strokeWidth={2} />
            {UI_TEXT.tour.openExternal[lang]}
          </a>
        </div>
      </div>

      <div
        className={`bg-[#FFFDF9] rounded-2xl overflow-hidden shadow-[0_3px_18px_rgba(44,51,53,0.09)] ${
          expanded
            ? 'fixed inset-3 sm:inset-6 z-[60] flex flex-col shadow-2xl rounded-3xl'
            : ''
        }`}
      >
        {expanded && (
          <div className="px-5 py-3 bg-[#F8F3E8] border-b border-[#A9C7D1]/45 flex items-center justify-between gap-4">
            <span className="font-display text-lg font-semibold text-[#165B73]">
              {UI_TEXT.tour.title[lang]}
            </span>
            <button
              type="button"
              onClick={() => setExpanded(false)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#2C3335] bg-[#EFE8D9] hover:bg-[#E6DEC9] rounded-full cursor-pointer"
            >
              <Minimize2 className="w-3.5 h-3.5" strokeWidth={1.75} />
              {UI_TEXT.tour.exitFullscreen[lang]}
            </button>
          </div>
        )}

        <div className={expanded ? 'flex-1 w-full bg-[#2C3335]' : 'w-full h-[640px] sm:h-[680px] bg-[#2C3335]'}>
          <iframe
            src={VIRTUAL_TOUR_URL}
            title={UI_TEXT.tour.title[lang]}
            width="100%"
            height="100%"
            allow="fullscreen; accelerometer; gyroscope; magnetometer; vr"
            allowFullScreen
            loading="eager"
            className="w-full h-full border-0 block"
          />
        </div>
      </div>

      <p className="text-xs text-[#3C4446] max-w-3xl leading-relaxed">
        {UI_TEXT.tour.fallbackNote[lang]}{' '}
        <a
          href={VIRTUAL_TOUR_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#165B73] font-semibold underline underline-offset-2 hover:text-[#104558]"
        >
          {VIRTUAL_TOUR_URL}
        </a>
      </p>
    </section>
  );
}
