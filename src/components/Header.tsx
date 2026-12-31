import { ActiveTab, Language, UI_TEXT } from '../data/landmarks';
import { TivatLogo } from './TivatLogo';

interface HeaderProps {
  lang: Language;
  activeTab: ActiveTab;
  savedCount: number;
  onSelectTab: (tab: ActiveTab) => void;
  onSelectLang: (lang: Language) => void;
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
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-[#FAF9F6] border-b border-[#E4E0D8]">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-4 sm:gap-8">
        <button
          type="button"
          onClick={() => onSelectTab('map')}
          aria-label={UI_TEXT.brand}
          className="flex items-center whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 rounded-sm py-1"
        >
          <TivatLogo className="h-7 sm:h-8 md:h-9 w-auto" color="#0E4D7C" />
        </button>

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
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 tabular-nums focus-visible:outline-2 focus-visible:outline-offset-4 rounded-sm ${
                  isActive
                    ? 'text-[#0E4D7C]'
                    : 'text-[#5F6368] hover:text-[#2F3236]'
                }`}
              >
                {label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-[#0E4D7C]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div
          role="group"
          aria-label={
            lang === 'ru'
              ? 'Выбор языка'
              : lang === 'cg'
                ? 'Izbor jezika'
                : 'Language selector'
          }
          className="inline-flex items-center p-1 bg-[#EFECE5] rounded-full shrink-0"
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
                className={`px-3 py-1.5 text-xs font-semibold tracking-wider rounded-full transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 ${
                  active
                    ? 'bg-[#0E4D7C] text-white shadow-sm'
                    : 'text-[#5F6368] hover:text-[#2F3236]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
