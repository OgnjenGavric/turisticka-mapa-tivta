import {
  ActiveTab,
  LANDMARKS,
  Landmark,
  Language,
  UI_TEXT,
} from '../data/landmarks';

export const SITE_URL = 'https://turisticka-mapa-tivta.vercel.app';
export const OG_IMAGE_URL = `${SITE_URL}/og-image.jpg`;

export const LANDMARK_SLUGS: Record<string, string> = {
  'town-1': 'gornja-lastva',
  'town-2': 'pomorski-muzej-tivat',
  'town-3': 'veliki-gradski-park',
  'town-4': 'porto-montenegro',
  'town-5': 'crkva-svetog-antuna',
  'town-6': 'crkva-svetog-save',
  'town-7': 'palata-buca-lukovic',
  'town-8': 'skolski-brod-jadran',
  'town-9': 'gradska-promenada-pine',
  'town-10': 'kalimanj-marina',
  'bay-1': 'bjelila',
  'bay-2': 'gospa-od-milosti',
  'bay-3': 'sveti-marko',
  'bay-4': 'ostrvo-cvijeca',
  'bay-5': 'solila',
  'bay-6': 'kakrc',
  'bay-7': 'lustica-bay',
  'bay-8': 'uvala-przna',
};

const SLUG_TO_ID: Record<string, string> = Object.entries(
  LANDMARK_SLUGS,
).reduce<Record<string, string>>((acc, [id, slug]) => {
  acc[slug] = id;
  return acc;
}, {});

export function getLandmarkSlug(id: string): string {
  return LANDMARK_SLUGS[id] ?? id;
}

export function findLandmarkBySlugOrId(value: string | null): Landmark | null {
  if (!value) return null;
  const normalized = value.trim().toLowerCase().replace(/^#/, '');
  const id = SLUG_TO_ID[normalized] ?? normalized;
  return LANDMARKS.find((l) => l.id === id) ?? null;
}

export function buildCanonicalLandmarkUrl(
  landmark: Landmark,
  lang?: Language,
  baseOrigin: string = SITE_URL,
): string {
  const params = new URLSearchParams();
  params.set('zone', landmark.zone);
  params.set('place', getLandmarkSlug(landmark.id));
  if (lang && lang !== 'cg') {
    params.set('lang', lang);
  }
  return `${baseOrigin}/?${params.toString()}`;
}

export function buildLandmarkShareUrl(
  landmark: Landmark,
  lang: Language,
): string {
  const origin =
    typeof window !== 'undefined' ? window.location.origin : SITE_URL;
  return buildCanonicalLandmarkUrl(landmark, lang, origin);
}

export function buildLandmarkJsonLd(landmark: Landmark, lang: Language = 'cg') {
  return {
    '@context': 'https://schema.org',
    '@type': 'TouristAttraction',
    '@id': `${SITE_URL}/#${getLandmarkSlug(landmark.id)}`,
    name: landmark.name[lang],
    alternateName:
      lang === 'cg' ? landmark.name.en : landmark.name.cg,
    description: landmark.description[lang],
    url: buildCanonicalLandmarkUrl(landmark, lang, SITE_URL),
    image: `${SITE_URL}${landmark.thumbnail}`,
    geo: {
      '@type': 'GeoCoordinates',
      latitude: landmark.coords.lat,
      longitude: landmark.coords.lng,
    },
    isPartOf: {
      '@type': 'Place',
      name: 'Tivat, Boka Kotorska, Crna Gora',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Tivat',
        addressRegion: 'Boka Kotorska',
        addressCountry: 'ME',
      },
    },
    touristType: UI_TEXT.categories[landmark.category][lang],
    isAccessibleForFree: true,
    sameAs: `https://www.google.com/maps/search/?api=1&query=${landmark.coords.lat},${landmark.coords.lng}`,
  };
}

export function buildDynamicJsonLd(
  selectedLandmark: Landmark | null,
  lang: Language,
  activeTab: ActiveTab,
) {
  if (activeTab === 'map' && selectedLandmark) {
    return buildLandmarkJsonLd(selectedLandmark, lang);
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Tivat — Interaktivna turistička mapa',
    url: SITE_URL,
    applicationCategory: 'TravelApplication',
    operatingSystem: 'All',
    inLanguage: ['sr', 'en', 'ru'],
    description: UI_TEXT.hero.subtitle[lang],
    image: OG_IMAGE_URL,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'EUR',
    },
    about: {
      '@type': 'ItemList',
      name: UI_TEXT.places.title[lang],
      numberOfItems: LANDMARKS.length,
      itemListElement: LANDMARKS.map((spot, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        item: {
          '@type': 'TouristAttraction',
          name: spot.name[lang],
          description: spot.shortDesc[lang],
          url: buildCanonicalLandmarkUrl(spot, lang, SITE_URL),
          image: `${SITE_URL}${spot.thumbnail}`,
          geo: {
            '@type': 'GeoCoordinates',
            latitude: spot.coords.lat,
            longitude: spot.coords.lng,
          },
        },
      })),
    },
  };
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function syncDocumentSeo(
  selectedLandmark: Landmark | null,
  lang: Language,
  activeTab: ActiveTab,
) {
  if (typeof document === 'undefined') return;

  const baseTitle = 'Tivat — Interaktivna turistička mapa';
  let title = baseTitle;
  let description = UI_TEXT.hero.subtitle[lang];
  let canonicalUrl = `${SITE_URL}/`;

  if (activeTab === 'map' && selectedLandmark) {
    title = `${selectedLandmark.name[lang]} · Tivat Mapa`;
    description = selectedLandmark.shortDesc[lang];
    canonicalUrl = buildCanonicalLandmarkUrl(selectedLandmark, lang, SITE_URL);
  } else if (activeTab === 'places') {
    title = `${UI_TEXT.places.title[lang]} · Tivat`;
    description = UI_TEXT.places.subtitle[lang];
  } else if (activeTab === 'tour') {
    title = `${UI_TEXT.tour.title[lang]} · Tivat`;
    description = UI_TEXT.tour.subtitle[lang];
  } else if (activeTab === 'route') {
    title = `${UI_TEXT.route.title[lang]} · Tivat`;
    description = UI_TEXT.route.subtitle[lang];
  }

  document.title = title;
  setCanonical(canonicalUrl);
  setMetaTag('name', 'description', description);
  setMetaTag('property', 'og:title', title);
  setMetaTag('property', 'og:description', description);
  setMetaTag('property', 'og:url', canonicalUrl);
  setMetaTag('name', 'twitter:title', title);
  setMetaTag('name', 'twitter:description', description);

  const scriptId = 'ld-json-dynamic';
  let script = document.getElementById(scriptId) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(
    buildDynamicJsonLd(selectedLandmark, lang, activeTab),
  );
}
