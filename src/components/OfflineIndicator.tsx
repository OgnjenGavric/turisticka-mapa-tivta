import { WifiOff } from 'lucide-react';
import { Language } from '../data/landmarks';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

interface OfflineIndicatorProps {
  lang: Language;
}

const OFFLINE_TEXT = {
  cg: 'Offline režim — prikazuje se sačuvana mapa',
  en: 'Offline mode — showing cached map',
  ru: 'Офлайн-режим — показана сохранённая карта',
};

export function OfflineIndicator({ lang }: OfflineIndicatorProps) {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 md:bottom-5 left-1/2 -translate-x-1/2 z-[55] inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#D9A04B] text-[#2C3335] text-xs font-semibold shadow-lg whitespace-nowrap"
    >
      <WifiOff className="w-3.5 h-3.5 shrink-0" strokeWidth={2.2} />
      <span>{OFFLINE_TEXT[lang]}</span>
    </div>
  );
}
