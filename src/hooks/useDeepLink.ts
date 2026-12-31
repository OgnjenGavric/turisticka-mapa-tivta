import { ActiveTab, Language, MapZone } from '../data/landmarks';
import { findLandmarkBySlugOrId, getLandmarkSlug } from '../utils/seo';

export interface DeepLinkState {
  tab?: ActiveTab;
  zone?: MapZone;
  landmarkId?: string;
  lang?: Language;
  hasExplicitPlace: boolean;
}

export function parseInitialDeepLink(): DeepLinkState {
  if (typeof window === 'undefined') {
    return { hasExplicitPlace: false };
  }

  const params = new URLSearchParams(window.location.search);
  const rawTab = params.get('tab');
  const rawZone = params.get('zone');
  const rawPlace = params.get('place');
  const rawLang = params.get('lang');
  const rawHash = window.location.hash ? window.location.hash.slice(1) : '';

  const lang: Language | undefined =
    rawLang === 'cg' || rawLang === 'en' || rawLang === 'ru'
      ? rawLang
      : undefined;

  const tab: ActiveTab | undefined =
    rawTab === 'map' ||
    rawTab === 'places' ||
    rawTab === 'tour' ||
    rawTab === 'route'
      ? rawTab
      : undefined;

  const placeMatch = findLandmarkBySlugOrId(rawPlace || rawHash || null);
  if (placeMatch) {
    return {
      tab: 'map',
      zone: placeMatch.zone,
      landmarkId: placeMatch.id,
      lang,
      hasExplicitPlace: true,
    };
  }

  const zone: MapZone | undefined =
    rawZone === 'town' || rawZone === 'bay' ? rawZone : undefined;

  return {
    tab,
    zone,
    lang,
    hasExplicitPlace: false,
  };
}

export function syncUrlWithState(
  activeTab: ActiveTab,
  activeZone: MapZone,
  selectedId: string,
  lang: Language,
) {
  if (typeof window === 'undefined') return;

  const params = new URLSearchParams();
  if (activeTab === 'map') {
    params.set('zone', activeZone);
    params.set('place', getLandmarkSlug(selectedId));
  } else {
    params.set('tab', activeTab);
  }
  if (lang !== 'cg') {
    params.set('lang', lang);
  }

  const nextQuery = `?${params.toString()}`;
  const current = `${window.location.search}${window.location.hash}`;
  if (current !== nextQuery) {
    const nextUrl = `${window.location.pathname}${nextQuery}`;
    window.history.replaceState(null, '', nextUrl);
  }
}
