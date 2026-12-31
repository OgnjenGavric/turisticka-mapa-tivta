import { Bookmark, Compass, LayoutGrid, Map as MapIcon } from 'lucide-react';
import { ActiveTab, Language, UI_TEXT } from '../data/landmarks';

interface BottomNavProps {
  lang: Language;
  activeTab: ActiveTab;
  savedCount: number;
  onSelectTab: (tab: ActiveTab) => void;
}

const ITEMS: {
  key: ActiveTab;
  Icon: typeof MapIcon;
  shortLabel?: { cg: string; en: string; ru: string };
}[] = [
  { key: 'map', Icon: MapIcon },
  { key: 'places', Icon: LayoutGrid },
  {
    key: 'tour',
    Icon: Compass,
    shortLabel: { cg: '360°', en: '360°', ru: '360°' },
  },
  { key: 'route', Icon: Bookmark },
];

export function BottomNav({
  lang,
  activeTab,
  savedCount,
  onSelectTab,
}: BottomNavProps) {
  return (
    <nav
      aria-label={
        lang === 'ru'
          ? 'Нижняя навигация'
          : lang === 'cg'
            ? 'Donja navigacija'
            : 'Bottom navigation'
      }
      style={{
        WebkitTransform: 'translateZ(0)',
        transform: 'translateZ(0)',
      }}
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#FFFDF9] border-t border-[#A9C7D1]/55 pb-[env(safe-area-inset-bottom)] shadow-[0_-4px_16px_rgba(44,51,53,0.08)]"
    >
      <div className="grid grid-cols-4 h-16 px-1">
        {ITEMS.map(({ key, Icon, shortLabel }) => {
          const isActive = activeTab === key;
          const label = shortLabel ? shortLabel[lang] : UI_TEXT.nav[key][lang];
          return (
            <button
              key={key}
              type="button"
              onClick={() => onSelectTab(key)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center gap-0.5 cursor-pointer transition-colors duration-150 focus-visible:outline-none ${
                isActive ? 'text-[#165B73]' : 'text-[#3C4446] active:text-[#2C3335]'
              }`}
            >
              <span
                className={`relative inline-flex items-center justify-center w-14 h-7 rounded-full transition-colors duration-150 ${
                  isActive ? 'bg-[#A9C7D1]/35' : 'bg-transparent'
                }`}
              >
                <Icon
                  className="w-[19px] h-[19px]"
                  strokeWidth={isActive ? 2.2 : 1.75}
                />
                {key === 'route' && savedCount > 0 && (
                  <span className="absolute -top-0.5 right-2 min-w-[16px] h-4 px-1 rounded-full bg-[#B8512D] text-[#FFFDF9] text-[10px] font-bold tabular-nums flex items-center justify-center leading-none">
                    {savedCount}
                  </span>
                )}
              </span>
              <span
                className={`text-[11px] leading-tight whitespace-nowrap truncate max-w-full px-1 ${
                  isActive ? 'font-semibold' : 'font-medium'
                }`}
              >
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
