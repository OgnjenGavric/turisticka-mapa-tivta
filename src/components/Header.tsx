import { ActiveTab, Language, UI_TEXT } from '../data/landmarks';
import { TivatLogo } from './TivatLogo';
import { PWAInstallButton } from './PWAInstallButton';

interface HeaderProps {
  lang: Language;
  activeTab: ActiveTab;
  savedCount: number;
  onSelectTab: (tab: ActiveTab) => void;
  onSelectLang: (lang: Language) => void;
  onResetHome?: () => void;
}

const NAV_ITEMS: { key: ActiveTab }[] = [
  { key: 'map' },
  { key: 'places' },
  { key: 'tour' },
  { key: 'route' },
];

const LANG_OPTIONS: { code: Language; label: string; aria: string }[] = [
  { code: 'cg', label: 'CG', aria: 'Crnogorski / Srpski' },
  { code: 'en', label: 'EN', aria: 'English' },
  { code: 'ru', label: 'RU', aria: 'Русский' },
];

export function Header({
  lang,
  activeTab,
  savedCount,
  onSelectTab,
  onSelectLang,
  onResetHome,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-[#F8F3E8] border-b border-[#A9C7D1]/55">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-4 sm:gap-8">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            if (onResetHome) {
              onResetHome();
            } else {
              onSelectTab('map');
            }
          }}
          aria-label={UI_TEXT.brand}
          className="flex items-center whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 rounded-sm py-1"
        >
          <TivatLogo className="h-7 sm:h-8 md:h-9 w-auto" color="#165B73" />
        </a>

        <nav
          aria-label={
            lang === 'ru'
              ? 'Основная навигация'
              : lang === 'cg'
                ? 'Glavna navigacija'
                : 'Primary navigation'
          }
          className="hidden md:flex items-center gap-7"
        >
          {NAV_ITEMS.map(({ key }) => {
            const isActive = activeTab === key;
            const label =
              key === 'route' && savedCount > 0
                ? `${UI_TEXT.nav[key][lang]} (${savedCount})`
                : UI_TEXT.nav[key][lang];
            return (
              <button
                key={key}
                type="button"
                onClick={() => onSelectTab(key)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-4 rounded-sm ${
                  isActive
                    ? 'text-[#165B73] font-semibold'
                    : 'text-[#3C4446] hover:text-[#165B73]'
                }`}
              >
                {label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[1px] h-[2.5px] rounded-full bg-[#D46A43]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <PWAInstallButton lang={lang} />

          <div
            role="group"
            aria-label={
              lang === 'ru'
                ? 'Выбор языка'
                : lang === 'cg'
                  ? 'Izbor jezika'
                  : 'Language selector'
            }
            className="inline-flex items-center p-1 bg-[#EFE8D9] rounded-full shrink-0"
          >
            {LANG_OPTIONS.map((opt) => {
              const active = lang === opt.code;
              return (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => onSelectLang(opt.code)}
                  aria-label={opt.aria}
                  aria-pressed={active}
                  className={`px-3 py-1.5 text-xs font-semibold tracking-wider rounded-full transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 ${
                    active
                      ? 'bg-[#165B73] text-[#FFFDF9] shadow-sm'
                      : 'text-[#3C4446] hover:text-[#165B73] hover:bg-[#FFFDF9]/65'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
}
