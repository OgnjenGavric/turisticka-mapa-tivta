import { useEffect, useState } from 'react';
import { Download, Share, X } from 'lucide-react';
import { Language } from '../data/landmarks';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  lang: Language;
}

const COPY = {
  install: { cg: 'Instaliraj', en: 'Install', ru: 'Установить' },
  installAria: {
    cg: 'Instaliraj aplikaciju',
    en: 'Install app',
    ru: 'Установить приложение',
  },
  iosTitle: {
    cg: 'Instaliraj na iPhone / iPad',
    en: 'Install on iPhone / iPad',
    ru: 'Установка на iPhone / iPad',
  },
  iosStep1: {
    cg: 'Dodirnite dugme Share (Dijeli) u traci pregledača Safari.',
    en: 'Tap the Share button in the Safari toolbar.',
    ru: 'Нажмите кнопку «Поделиться» на панели Safari.',
  },
  iosStep2: {
    cg: 'Skrolujte nadolje i izaberite „Add to Home Screen“ (Dodaj na početni ekran).',
    en: 'Scroll down and tap “Add to Home Screen”.',
    ru: 'Прокрутите вниз и выберите «На экран “Домой”».',
  },
  iosNote: {
    cg: 'Mapa, lokacije i vaš plan posjete radiće i bez interneta.',
    en: 'The map, landmarks, and your saved plan will work offline.',
    ru: 'Карта, места и ваш маршрут будут работать и без интернета.',
  },
  close: { cg: 'Zatvori', en: 'Close', ru: 'Закрыть' },
};

export function PWAInstallButton({ lang }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  useEffect(() => {
    if (!showIOSGuide) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowIOSGuide(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showIOSGuide]);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        aria-label={COPY.installAria[lang]}
        title={COPY.installAria[lang]}
        className="inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 text-xs font-semibold rounded-full bg-[#B8512D] text-[#FFFDF9] hover:bg-[#9D4323] transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-sm"
      >
        <Download className="w-3.5 h-3.5 shrink-0" strokeWidth={2.2} />
        <span className="hidden sm:inline">{COPY.install[lang]}</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          aria-label={COPY.installAria[lang]}
          title={COPY.installAria[lang]}
          className="inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 text-xs font-semibold rounded-full bg-[#A9C7D1]/35 text-[#165B73] hover:bg-[#A9C7D1]/55 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Download className="w-3.5 h-3.5 shrink-0" strokeWidth={2.2} />
          <span className="hidden sm:inline">{COPY.install[lang]}</span>
        </button>

        {showIOSGuide && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={COPY.iosTitle[lang]}
            className="sheet-backdrop fixed inset-0 z-[70] bg-[#2C3335]/55 flex items-end sm:items-center justify-center p-3 sm:p-4"
            onClick={() => setShowIOSGuide(false)}
          >
            <div
              className="sheet-panel w-full max-w-sm rounded-3xl bg-[#FFFDF9] p-6 shadow-2xl space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-lg font-bold text-[#165B73]">
                  {COPY.iosTitle[lang]}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label={COPY.close[lang]}
                  className="p-1.5 rounded-full bg-[#EFE8D9] text-[#596164] hover:text-[#2C3335] cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" strokeWidth={2} />
                </button>
              </div>

              <ol className="space-y-3 text-sm text-[#2C3335] leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-[#A9C7D1]/35 text-[#165B73] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    1
                  </span>
                  <span>
                    {COPY.iosStep1[lang]}{' '}
                    <Share
                      className="inline w-3.5 h-3.5 text-[#165B73] -mt-0.5"
                      strokeWidth={2}
                    />
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-[#A9C7D1]/35 text-[#165B73] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    2
                  </span>
                  <span>{COPY.iosStep2[lang]}</span>
                </li>
              </ol>

              <p className="text-xs text-[#596164] bg-[#F8F3E8] rounded-2xl px-3.5 py-2.5 border border-[#D9A04B]/30">
                {COPY.iosNote[lang]}
              </p>

              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="w-full py-2.5 rounded-full bg-[#165B73] hover:bg-[#104558] text-[#FFFDF9] text-xs font-semibold transition-colors cursor-pointer"
              >
                {COPY.close[lang]}
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}
