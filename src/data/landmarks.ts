export type Language = 'cg' | 'en' | 'ru';
export type MapZone = 'town' | 'bay';
export type CategoryKey = 'all' | 'heritage' | 'marina' | 'nature' | 'beach' | 'island';
export type ActiveTab = 'map' | 'places' | 'tour' | 'route';

export interface LocalizedText {
  cg: string;
  en: string;
  ru: string;
}

export interface Landmark {
  id: string;
  zone: MapZone;
  number: number;
  category: Exclude<CategoryKey, 'all'>;
  name: LocalizedText;
  shortDesc: LocalizedText;
  description: LocalizedText;
  highlights: {
    cg: string[];
    en: string[];
    ru: string[];
  };
  visitDuration: LocalizedText;
  bestTime: LocalizedText;
  access: LocalizedText;
  tip: LocalizedText;
  coords: {
    lat: number;
    lng: number;
  };
  hotspot: {
    x: number; // percent from left of image
    y: number; // percent from top of image
    diameter: number; // percent of image width
  };
  thumbnail: string;
}

export interface CuratedRoute {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  duration: LocalizedText;
  stopIds: string[];
}

export const MAP_ASSETS = {
  town: {
    src: '/assets/tivat-map-town.jpg',
    width: 893,
    height: 1262,
  },
  bay: {
    src: '/assets/tivat-map-bay.jpg',
    width: 1268,
    height: 893,
  },
} as const;

export const VIRTUAL_TOUR_URL = 'https://virtualtours.virtualno360.hr/F1t0zpXdbl';

export const UI_TEXT = {
  brand: 'Tivat',
  nav: {
    map: { cg: 'Mapa', en: 'Map', ru: 'Карта' },
    places: { cg: 'Lokacije', en: 'Places', ru: 'Места' },
    tour: { cg: '360° Tura', en: '360° Tour', ru: '360° Тур' },
    route: { cg: 'Moj plan', en: 'My Route', ru: 'Маршрут' },
  },
  zones: {
    all: { cg: 'Obje mape', en: 'Both maps', ru: 'Обе карты' },
    town: { cg: 'Centar grada', en: 'Town Center', ru: 'Центр города' },
    bay: { cg: 'Zaliv i ostrva', en: 'Bay & Islands', ru: 'Залив и острова' },
  },
  categories: {
    all: { cg: 'Sve', en: 'All', ru: 'Все' },
    heritage: { cg: 'Kultura', en: 'Heritage', ru: 'Культура' },
    marina: { cg: 'Marine', en: 'Marinas', ru: 'Марины' },
    nature: { cg: 'Priroda', en: 'Nature', ru: 'Природа' },
    beach: { cg: 'Plaže', en: 'Beaches', ru: 'Пляжи' },
    island: { cg: 'Ostrva', en: 'Islands', ru: 'Острова' },
  } as Record<CategoryKey, LocalizedText>,
  hero: {
    kicker: {
      cg: 'Boka Kotorska · Turistički vodič',
      en: 'Bay of Kotor · Visitor Guide',
      ru: 'Бока-Которская бухта · Путеводитель',
    },
    title: {
      cg: 'Turistička mapa Tivta',
      en: 'Tourist Map of Tivat',
      ru: 'Туристическая карта Тивата',
    },
    subtitle: {
      cg: 'Lako pronađi znamenitosti, plaže, parkove, marine i ostrva koja Tivat nudi na jednom mjestu. Istraži mapu i isplaniraj svoju rutu obilaska.',
      en: 'Easily find the landmarks, beaches, parks, marinas, and islands Tivat offers in one place. Explore the map and plan your visit.',
      ru: 'Легко находите достопримечательности, пляжи, парки, марины и острова Тивата в одном месте. Изучайте карту и планируйте свой маршрут.',
    },
  },
  map: {
    zoomIn: { cg: 'Uvećaj', en: 'Zoom in', ru: 'Увеличить' },
    zoomOut: { cg: 'Umanji', en: 'Zoom out', ru: 'Уменьшить' },
    resetView: { cg: 'Prikaži cijelu mapu', en: 'Reset view', ru: 'Сбросить масштаб' },
    labels: { cg: 'Nazivi', en: 'Labels', ru: 'Подписи' },
    showRoute: { cg: 'Linija rute', en: 'Route line', ru: 'Линия маршрута' },
    hint: {
      cg: 'Prevucite mapu za pomjeranje · Kliknite na broj za detalje',
      en: 'Drag to pan · Select any marker for details',
      ru: 'Перетаскивайте карту · Нажмите на отметку для подробностей',
    },
    emptySelectTitle: {
      cg: 'Odaberite lokaciju sa mape',
      en: 'Select a landmark on the map',
      ru: 'Выберите место на карте',
    },
    emptySelectDesc: {
      cg: 'Kliknite na bilo koji od označenih krugova na mapi da biste vidjeli priču, fotografiju i savjete za posjetu.',
      en: 'Click any of the numbered brass portholes on the map to read its story, view details, and plan your stop.',
      ru: 'Нажмите на любой латунный медальон на карте, чтобы прочитать историю, посмотреть фото и спланировать остановку.',
    },
    legendTitle: {
      cg: 'Indeks lokacija',
      en: 'Landmark index',
      ru: 'Список мест',
    },
  },
  detail: {
    save: { cg: 'Dodaj u plan', en: 'Save to route', ru: 'В маршрут' },
    saved: { cg: 'U planu', en: 'Saved', ru: 'В плане' },
    duration: { cg: 'Preporučeno vrijeme', en: 'Suggested time', ru: 'Время осмотра' },
    bestTime: { cg: 'Najbolje doba', en: 'Best time', ru: 'Лучшее время' },
    access: { cg: 'Pristup', en: 'Access', ru: 'Как добраться' },
    coordinates: { cg: 'Koordinate', en: 'Coordinates', ru: 'Координаты' },
    highlights: { cg: 'Šta ne propustiti', en: 'Highlights', ru: 'Что посмотреть' },
    tip: { cg: 'Savjet za posjetioce', en: 'Visitor tip', ru: 'Совет туристам' },
    directions: { cg: 'Otvori u Google Mapama', en: 'Open in Google Maps', ru: 'Открыть в Google Картах' },
    openTour: { cg: 'Pokreni 360° turu', en: 'Open 360° tour', ru: 'Открыть 360° тур' },
    prev: { cg: 'Prethodna', en: 'Previous', ru: 'Назад' },
    next: { cg: 'Sljedeća', en: 'Next', ru: 'Далее' },
    close: { cg: 'Zatvori', en: 'Close', ru: 'Закрыть' },
  },
  places: {
    title: { cg: 'Sve znamenitosti Tivta', en: 'All Tivat Landmarks', ru: 'Все достопримечательности Тивата' },
    subtitle: {
      cg: 'Pregled svih 18 tačaka sa obje strane ilustrovane mape.',
      en: 'Browse all 18 featured destinations from both sides of the illustrated map.',
      ru: 'Обзор всех 18 точек с обеих сторон иллюстрированной карты.',
    },
    searchPlaceholder: {
      cg: 'Pretraži lokacije...',
      en: 'Search landmarks...',
      ru: 'Поиск мест...',
    },
    viewOnMap: { cg: 'Prikaži na mapi', en: 'View on map', ru: 'На карте' },
    noResults: {
      cg: 'Nijedna lokacija ne odgovara pretrazi.',
      en: 'No landmarks match your search.',
      ru: 'По вашему запросу ничего не найдено.',
    },
    clearFilters: { cg: 'Poništi filtere', en: 'Reset filters', ru: 'Сбросить фильтры' },
    countLabel: (n: number, lang: Language) => {
      if (lang === 'en') return `${n} ${n === 1 ? 'place' : 'places'}`;
      if (lang === 'ru') {
        const mod10 = n % 10;
        const mod100 = n % 100;
        if (mod10 === 1 && mod100 !== 11) return `${n} место`;
        if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${n} места`;
        return `${n} мест`;
      }
      return `${n} lokacija`;
    },
  },
  tour: {
    title: { cg: 'Virtuelna 360° tura Tivta', en: 'Tivat 360° Virtual Tour', ru: 'Виртуальный 360° тур по Тивату' },
    subtitle: {
      cg: 'Panoramski obilazak grada, obale i znamenitosti direktno iz pregledača.',
      en: 'Explore panoramic scenes of the town, waterfront, and landmarks right in your browser.',
      ru: 'Панорамная прогулка по городу, набережной и достопримечательностям прямо в браузере.',
    },
    fullscreen: { cg: 'Cijeli ekran', en: 'Fullscreen', ru: 'На весь экран' },
    exitFullscreen: { cg: 'Zatvori cijeli ekran', en: 'Exit fullscreen', ru: 'Свернуть' },
    openExternal: { cg: 'Otvori u novom tabu', en: 'Open in new tab', ru: 'Открыть в новой вкладке' },
    fallbackNote: {
      cg: 'Ako se panorama ne učita unutar prozora zbog bezbjednosnih podešavanja pregledača, upotrijebite dugme „Otvori u novom tabu“.',
      en: 'If the panorama does not load inside this frame due to browser security restrictions, use “Open in new tab”.',
      ru: 'Если панорама не загружается внутри окна из-за настроек безопасности браузера, нажмите «Открыть в новой вкладке».',
    },
  },
  route: {
    title: { cg: 'Moj plan obilaska', en: 'My Tivat Route', ru: 'Мой маршрут по Тивату' },
    subtitle: {
      cg: 'Sačuvane lokacije se čuvaju u vašem pregledaču za brzi povratak tokom putovanja.',
      en: 'Your saved stops are stored locally in this browser for easy access during your visit.',
      ru: 'Сохранённые точки хранятся в этом браузере, чтобы к ним было удобно вернуться в поездке.',
    },
    emptyTitle: {
      cg: 'Vaš plan je trenutno prazan',
      en: 'Your route is currently empty',
      ru: 'Ваш маршрут пока пуст',
    },
    emptyDesc: {
      cg: 'Dodajte lokacije sa mape ili iz kataloga, ili izaberite jednu od predloženih ruta ispod.',
      en: 'Save places from the map or catalog, or load one of the suggested itineraries below.',
      ru: 'Добавьте места с карты или из каталога, либо выберите один из готовых маршрутов ниже.',
    },
    suggestedTitle: { cg: 'Predložene rute', en: 'Suggested routes', ru: 'Готовые маршруты' },
    loadRoute: { cg: 'Učitaj rutu', en: 'Load route', ru: 'Загрузить' },
    clearAll: { cg: 'Ukloni sve', en: 'Clear all', ru: 'Очистить всё' },
    moveUp: { cg: 'Pomjeri gore', en: 'Move up', ru: 'Выше' },
    moveDown: { cg: 'Pomjeri dolje', en: 'Move down', ru: 'Ниже' },
    remove: { cg: 'Ukloni', en: 'Remove', ru: 'Удалить' },
    openInMap: { cg: 'Mapa', en: 'Map', ru: 'Карта' },
    stopsCount: (n: number, lang: Language) => {
      if (lang === 'en') return `${n} ${n === 1 ? 'stop' : 'stops'}`;
      if (lang === 'ru') {
        const mod10 = n % 10;
        const mod100 = n % 100;
        if (mod10 === 1 && mod100 !== 11) return `${n} остановка`;
        if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${n} остановки`;
        return `${n} остановок`;
      }
      return `${n} stanica`;
    },
  },
  footer: {
    source: {
      cg: 'Zasnovano na ilustrovanoj Turističkoj mapi Tivta.',
      en: 'Based on the illustrated Tourist Map of Tivat.',
      ru: 'На основе иллюстрированной туристической карты Тивата.',
    },
  },
};

export const LANDMARKS: Landmark[] = [
  // TOWN CENTER (10)
  {
    id: 'town-1',
    zone: 'town',
    number: 1,
    category: 'heritage',
    name: {
      cg: 'Ruralno naselje Gornja Lastva',
      en: 'Gornja Lastva Village',
      ru: 'Этносело Горня Ластва',
    },
    shortDesc: {
      cg: 'Autentično kameno selo na padinama Vrmca sa panoramom zaliva.',
      en: 'Historic hillside stone village on Mount Vrmac overlooking the bay.',
      ru: 'Старинная каменная деревня на склоне холма Врмац с видом на залив.',
    },
    description: {
      cg: 'Smještena na oko 300 metara nadmorske visine na osunčanim padinama brda Vrmac, Gornja Lastva je očuvani primjer tradicionalne bokeljske arhitekture. Kamene kuće, stari mlin za masline i crkva Svete Marije okruženi su maslinjacima i nude jedan od najljepših pogleda na Tivatski zaliv i poluostrvo Luštica.',
      en: 'Perched around 300 meters above sea level on the sunlit slopes of Mount Vrmac, Gornja Lastva preserves traditional Bay of Kotor rural heritage. Dry-stone houses, an old olive mill, and the Church of St. Mary sit among terraced olive groves with sweeping views over Tivat Bay and the Luštica peninsula.',
      ru: 'Расположенная на высоте около 300 метров над уровнем моря на солнечных склонах Врмаца, Горня Ластва сохраняет традиционную архитектуру Бока-Которской бухты. Каменные дома, старинная маслобойня и церковь Святой Марии окружены оливковыми рощами и открывают панорамный вид на Тиватский залив и полуостров Луштица.',
    },
    highlights: {
      cg: ['Crkva Rođenja Blažene Djevice Marije', 'Stari kameni mlin za masline', 'Vidikovac nad Tivatskim zalivom'],
      en: ['Church of the Nativity of St. Mary', 'Historic stone olive mill', 'Panoramic lookout over Tivat Bay'],
      ru: ['Церковь Рождества Пресвятой Богородицы', 'Старинная каменная оливковая мельница', 'Смотровая площадка с видом на залив'],
    },
    visitDuration: { cg: '1 – 2 sata', en: '1 – 2 hours', ru: '1 – 2 часа' },
    bestTime: { cg: 'Kasno popodne i zalazak sunca', en: 'Late afternoon & sunset', ru: 'Ближе к вечеру и на закате' },
    access: {
      cg: 'Automobilom ili pješačkom stazom iz Donje Lastve',
      en: 'By car or hiking trail from Donja Lastva',
      ru: 'На автомобиле или пешком по тропе из Донья Ластва',
    },
    tip: {
      cg: 'Ponesite udobnu obuću ako planirate šetnju označenim stazama po Vrmcu.',
      en: 'Bring sturdy walking shoes if you want to continue along the marked Vrmac trails.',
      ru: 'Возьмите удобную обувь, если планируете пройтись по маркированным тропам Врмаца.',
    },
    coords: { lat: 42.4534, lng: 18.7073 },
    hotspot: { x: 76.0, y: 14.1, diameter: 14.8 },
    thumbnail: '/assets/spots/town-1.jpg',
  },
  {
    id: 'town-2',
    zone: 'town',
    number: 2,
    category: 'heritage',
    name: {
      cg: 'Pomorski muzej Tivat',
      en: 'Naval Heritage Collection',
      ru: 'Морской музей Тивата',
    },
    shortDesc: {
      cg: 'Zbirka pomorskog nasljeđa sa autentičnim podmornicama u kompleksu Porto Montenegro.',
      en: 'Maritime museum featuring historic submarines inside Porto Montenegro.',
      ru: 'Музей морского наследия с настоящими подводными лодками в Порто Монтенегро.',
    },
    description: {
      cg: 'Smješten u obnovljenoj zgradi nekadašnje pilane arsenala, ovaj muzej čuva više od vijeka pomorske istorije Boke. Pored bogatog arhiva, fotografija i opreme, najveću pažnju posjetilaca privlače dvije autentične podmornice izložene na platou ispred zgrade.',
      en: 'Housed in a restored former shipyard sawmill, the Naval Heritage Collection showcases over a century of local maritime history. Alongside rare archival photographs, instruments, and ship models, its centerpiece is the pair of historic submarines displayed right outside the building.',
      ru: 'Расположенный в отреставрированном здании старой лесопилки верфи, музей хранит более ста лет морской истории Боки. Помимо архивных фотографий, приборов и моделей кораблей, главное внимание привлекают две настоящие подводные лодки, установленные рядом со входом.',
    },
    highlights: {
      cg: ['Podmornica P-821 „Heroj“ sa mogućnošću ulaska', 'Džepna podmornica P-912 „Una“', 'Izložba istorije bivšeg Arsenala'],
      en: ['Walk-through submarine P-821 Heroj', 'Midget submarine P-912 Una', 'Former Arsenal shipyard exhibition'],
      ru: ['Подводная лодка P-821 «Херой» с входом внутрь', 'Сверхмалая подлодка P-912 «Уна»', 'Экспозиция об истории верфи Арсенал'],
    },
    visitDuration: { cg: '45 – 75 min', en: '45 – 75 min', ru: '45 – 75 мин' },
    bestTime: { cg: 'Tokom cijelog dana', en: 'Anytime during opening hours', ru: 'В любое время работы музея' },
    access: {
      cg: 'Pješke kroz Porto Montenegro (sjeverni dio)',
      en: 'On foot at the north end of Porto Montenegro',
      ru: 'Пешком через северную часть Порто Монтенегро',
    },
    tip: {
      cg: 'Obilazak unutrašnjosti podmornice posebno je zanimljiv porodicama i ljubiteljima tehnike.',
      en: 'Stepping inside the submarine is a favorite highlight for families and maritime enthusiasts.',
      ru: 'Экскурсия внутрь подлодки особенно нравится семьям с детьми и любителям техники.',
    },
    coords: { lat: 42.4376, lng: 18.6937 },
    hotspot: { x: 37.3, y: 25.8, diameter: 15.0 },
    thumbnail: '/assets/spots/town-2.jpg',
  },
  {
    id: 'town-3',
    zone: 'town',
    number: 3,
    category: 'nature',
    name: {
      cg: 'Veliki gradski park',
      en: 'Large City Park',
      ru: 'Большой городской парк',
    },
    shortDesc: {
      cg: 'Jedan od najstarijih i najbogatijih botaničkih parkova u Boki Kotorskoj.',
      en: 'One of the oldest and richest botanical parks on the Adriatic coast.',
      ru: 'Один из старейших и богатейших ботанических парков Адриатики.',
    },
    description: {
      cg: 'Osnovan krajem 19. vijeka za vrijeme austrougarske mornarice, Veliki gradski park prostire se u samom srcu Tivta. Pomorci su decenijama donosili egzotične sadnice sa dalekih putovanja, pa park danas predstavlja mirnu zelenu oazu prepunu čileanskih jela, magnolija, libanskih kedrova i borova.',
      en: 'Established in the late 19th century by the Austro-Hungarian navy, the Large City Park sits at the green heart of Tivat. Sailors brought back exotic seeds and saplings from distant voyages, creating a shaded botanical sanctuary filled with Chilean pines, magnolias, cedars, and towering cypresses.',
      ru: 'Заложенный в конце XIX века во времена австро-венгерского флота, Большой городской парк расположен в самом сердце Тивата. Моряки десятилетиями привозили сюда редкие саженцы из дальних плаваний, создав тенистый оазис с чилийскими елями, магнолиями, кедрами и кипарисами.',
    },
    highlights: {
      cg: ['Rijetke egzotične vrste drveća sa svih kontinenata', 'Šetališta u hladu i klupe za odmor', 'Spomenik narodnim herojima'],
      en: ['Exotic trees gathered from distant continents', 'Shaded gravel paths for quiet walks', 'Historic park monument and clearings'],
      ru: ['Редкие экзотические деревья со всех континентов', 'Тенистые аллеи для спокойных прогулок', 'Памятник и зелёные лужайки'],
    },
    visitDuration: { cg: '30 – 45 min', en: '30 – 45 min', ru: '30 – 45 мин' },
    bestTime: { cg: 'Jutro ili podnevni hlad ljeti', en: 'Morning or midday shade in summer', ru: 'Утро или дневная прохлада летом' },
    access: {
      cg: 'Neposredno uz Porto Montenegro i centar grada',
      en: 'Steps from Porto Montenegro and town center',
      ru: 'В двух шагах от Порто Монтенегро и центра',
    },
    tip: {
      cg: 'Idealan predah u hladu dok šetate između Zbirke pomorskog nasljeđa i promenade Pine.',
      en: 'A calm shaded shortcut linking the Naval Heritage Collection and the Pine waterfront.',
      ru: 'Отличное место для отдыха в тени по дороге от Морского музея к набережной Пине.',
    },
    coords: { lat: 42.4338, lng: 18.6962 },
    hotspot: { x: 45.9, y: 36.1, diameter: 13.6 },
    thumbnail: '/assets/spots/town-3.jpg',
  },
  {
    id: 'town-4',
    zone: 'town',
    number: 4,
    category: 'marina',
    name: {
      cg: 'Porto Montenegro',
      en: 'Porto Montenegro',
      ru: 'Порто Монтенегро',
    },
    shortDesc: {
      cg: 'Savremena marina za superjahte sa šetalištem, restoranima i galerijama.',
      en: 'Contemporary superyacht marina with waterfront dining, boutiques, and galleries.',
      ru: 'Современная марина для суперъяхт с набережной, ресторанами и галереями.',
    },
    description: {
      cg: 'Izgrađen na mjestu nekadašnjeg mornaričkog brodogradilišta, Porto Montenegro spojio je mediteransku estetiku kamenih trgova sa modernom nautičkom infrastrukturom. Šetnja gatovima pruža pogled na impresivne jahte, dok su okolni trgovi puni kafića, restorana i kulturnih dešavanja tokom cijele godine.',
      en: 'Built on the grounds of a historic naval yard, Porto Montenegro blends Mediterranean stone piazzas with world-class yachting infrastructure. Strolling the wide piers reveals sleek superyachts moored beside open-air cafés, design galleries, boutiques, and seasonal cultural events.',
      ru: 'Построенный на месте бывшей военно-морской верфи, Порто Монтенегро соединил эстетику средиземноморских каменных площадей с современной яхтенной инфраструктурой. Вдоль широких пирсов пришвартованы суперъяхты, а рядом работают кафе, бутики, галереи и проходят фестивали.',
    },
    highlights: {
      cg: ['Glavni gat (Jetty 1) za večernju šetnju', 'Trgovi sa restoranima i kafićima uz more', 'Ljetnji festivali i umjetničke izložbe'],
      en: ['Jetty 1 evening promenade', 'Waterfront piazzas and dining', 'Summer concerts and art exhibitions'],
      ru: ['Главный пирс (Jetty 1) для вечерних прогулок', 'Площади с ресторанами и кафе у воды', 'Летние фестивали и художественные выставки'],
    },
    visitDuration: { cg: '1,5 – 3 sata', en: '1.5 – 3 hours', ru: '1,5 – 3 часа' },
    bestTime: { cg: 'Sumrak i veče', en: 'Golden hour & evening', ru: 'Закат и вечер' },
    access: {
      cg: 'Direktno iz centra Tivta uz obalu',
      en: 'Direct waterfront walk from town center',
      ru: 'Прямо из центра Тивата вдоль набережной',
    },
    tip: {
      cg: 'Prošetajte do samog kraja gata u zalazak sunca za najbolji pogled na masiv Lovćena i zaliv.',
      en: 'Walk out to the end of the main jetty at sunset for unobstructed views of Mount Lovćen and the bay.',
      ru: 'Дойдите до конца главного пирса на закате — оттуда открывается лучший вид на гору Ловчен и залив.',
    },
    coords: { lat: 42.4344, lng: 18.6925 },
    hotspot: { x: 19.6, y: 44.9, diameter: 18.5 },
    thumbnail: '/assets/spots/town-4.jpg',
  },
  {
    id: 'town-5',
    zone: 'town',
    number: 5,
    category: 'heritage',
    name: {
      cg: 'Crkva Svetog Antuna',
      en: 'Church of St. Anthony',
      ru: 'Церковь Святого Антония',
    },
    shortDesc: {
      cg: 'Jedna od najstarijih crkava u centru Tivta sa bogatom tradicijom.',
      en: 'One of the oldest historic churches in the town of Tivat.',
      ru: 'Одна из старейших исторических церквей Тивата.',
    },
    description: {
      cg: 'Kamena crkva Svetog Antuna Padovanskog podignuta je 1373. godine u tadašnjem plemićkom posjedu iznad današnjeg centra. Kroz vjekove je više puta obnavljana, a njena jednostavna mediteranska fasada, zvonik i mirno dvorište svjedoče o dugoj istoriji Tivta.',
      en: 'Built in 1373 on the grounds of a noble estate above the town center, the stone Church of St. Anthony of Padua is one of Tivat’s oldest sacred landmarks. Restored across the centuries, its clean Mediterranean facade, bell-gable, and quiet courtyard offer a glimpse of old Tivat.',
      ru: 'Каменная церковь Святого Антония Падуанского была возведена в 1373 году на землях знатного поместья над современным центром города. За столетия она неоднократно обновлялась, сохранив лаконичный средиземноморский фасад, колокольню и тихий дворик.',
    },
    highlights: {
      cg: ['Istorijsko jezgro iz 14. vijeka', 'Tradicionalni zvonik na preslicu', 'Očuvani natpisi i grbovi plemićkih porodica'],
      en: ['14th-century architectural roots', 'Traditional Adriatic bell-gable', 'Carved stone inscriptions and crests'],
      ru: ['Историческое основание XIV века', 'Традиционная адриатическая звонница', 'Каменные надписи и гербы знатных семей'],
    },
    visitDuration: { cg: '15 – 25 min', en: '15 – 25 min', ru: '15 – 25 мин' },
    bestTime: { cg: 'Jutarnji sati', en: 'Morning', ru: 'Утренние часы' },
    access: {
      cg: 'Kratka šetnja iz centra ka Tripovićima',
      en: 'Short uphill walk east from central Tivat',
      ru: 'Небольшой подъём пешком от центра на восток',
    },
    tip: {
      cg: 'Kombinujte posjetu sa obližnjom Crkvom Svetog Save i Palatom Buća Luković.',
      en: 'Pair this stop easily with nearby St. Sava Church and Buća Luković Palace.',
      ru: 'Удобно объединить прогулку с соседней церковью Святого Саввы и дворцом Буча-Лукович.',
    },
    coords: { lat: 42.4322, lng: 18.7073 },
    hotspot: { x: 82.1, y: 42.2, diameter: 13.6 },
    thumbnail: '/assets/spots/town-5.jpg',
  },
  {
    id: 'town-6',
    zone: 'town',
    number: 6,
    category: 'heritage',
    name: {
      cg: 'Crkva Svetog Save',
      en: 'Church of St. Sava',
      ru: 'Церковь Святого Саввы',
    },
    shortDesc: {
      cg: 'Prepoznatljiva pravoslavna crkva sa kupolom u središtu Tivta.',
      en: 'Distinctive domed Orthodox church anchoring central Tivat.',
      ru: 'Выразительный православный храм с куполом в центре Тивата.',
    },
    description: {
      cg: 'Smještena nedaleko od gradskog centra i Palate Buća Luković, Crkva Svetog Save predstavlja značajno duhovno i arhitektonsko obilježje Tivta. Njena prepoznatljiva kupola, kameni detalji i uređeno dvorište dominiraju vizurom starog dijela grada.',
      en: 'Standing close to the town center and Buća Luković Palace, the Church of St. Sava is a prominent spiritual and architectural landmark in Tivat. Its elevated stone dome, warm masonry, and manicured grounds shape the skyline of the central quarter.',
      ru: 'Расположенная неподалёку от центра и дворца Буча-Лукович, церковь Святого Саввы является важным духовным и архитектурным символом Тивата. Её высокий каменный купол и ухоженный двор заметны издалека.',
    },
    highlights: {
      cg: ['Impresivna centralna kupola i zvonik', 'Ikonostas i unutrašnje zidne slike', 'Mirna porta u centru grada'],
      en: ['Prominent central dome and belfry', 'Detailed iconostasis and interior frescoes', 'Peaceful central churchyard'],
      ru: ['Величественный центральный купол и колокольня', 'Иконостас и внутренние росписи', 'Тихий церковный двор в центре города'],
    },
    visitDuration: { cg: '20 – 30 min', en: '20 – 30 min', ru: '20 – 30 мин' },
    bestTime: { cg: 'Prijepodne', en: 'Late morning', ru: 'Первая половина дня' },
    access: {
      cg: 'U centru Tivta, par minuta hoda od Pine',
      en: 'Central Tivat, a short walk from Pine promenade',
      ru: 'В центре Тивата, в паре минут ходьбы от Пине',
    },
    tip: {
      cg: 'Preporučuje se prikladna odjeća prilikom ulaska u crkvu.',
      en: 'Modest attire is appreciated when entering the church interior.',
      ru: 'При входе в храм рекомендуется сдержанная одежда.',
    },
    coords: { lat: 42.4327, lng: 18.6984 },
    hotspot: { x: 64.8, y: 45.5, diameter: 13.7 },
    thumbnail: '/assets/spots/town-6.jpg',
  },
  {
    id: 'town-7',
    zone: 'town',
    number: 7,
    category: 'heritage',
    name: {
      cg: 'Palata Buća Luković',
      en: 'Buća Luković Palace',
      ru: 'Дворец Буча-Лукович',
    },
    shortDesc: {
      cg: 'Renesansni ljetnjikovac sa kulom i atrijumom koji danas ugošćava muzej i galeriju.',
      en: 'Renaissance fortified summer estate housing Tivat’s museum and gallery.',
      ru: 'Ренессансная усадьба с башней и атриумом, где сегодня работают музей и галерея.',
    },
    description: {
      cg: 'Ovaj jedinstveni kompleks iz 16. vijeka sastoji se od kule, stambene zgrade, kapelice Svetog Mihovila i kamenog atrijuma. Nekadašnji ljetnjikovac kotorskih plemića danas je kulturno srce Tivta — Muzej i galerija sa izložbama, koncertima i ljetnjom pozornicom.',
      en: 'This fortified 16th-century estate brings together a stone tower, residential wing, Chapel of St. Michael, and enclosed courtyard. Once a summer residence of Kotor nobility, it now serves as Tivat’s Museum and Gallery, hosting exhibitions and open-air cultural performances.',
      ru: 'Этот укреплённый комплекс XVI века объединяет каменную башню, жилой корпус, часовню Святого Михаила и закрытый двор. Бывшая летняя резиденция которской знати сегодня служит культурным центром Тивата — здесь проходят выставки, концерты и спектакли под открытым небом.',
    },
    highlights: {
      cg: ['Renesansna kula sa vidikovcem', 'Etnografska i istorijska stalna postavka', 'Ljetnja pozornica u kamenom atrijumu'],
      en: ['Fortified Renaissance stone tower', 'Permanent ethnographic and local history displays', 'Open-air courtyard stage for concerts'],
      ru: ['Ренессансная каменная башня', 'Этнографическая и историческая экспозиция', 'Летняя сцена в каменном атриуме'],
    },
    visitDuration: { cg: '45 – 60 min', en: '45 – 60 min', ru: '45 – 60 мин' },
    bestTime: { cg: 'Prijepodne za izložbe, veče za predstave', en: 'Daytime for exhibits, evening for performances', ru: 'Днём — выставки, вечером — спектакли' },
    access: {
      cg: 'Pješke iz centra, 3 min od obale',
      en: 'On foot in central Tivat, 3 min from the waterfront',
      ru: 'Пешком из центра, в 3 минутах от моря',
    },
    tip: {
      cg: 'Provjerite program festivala „Purgatorije“ ako boravite u Tivtu tokom ljeta.',
      en: 'Check the Purgatorije summer festival schedule for concerts and theater in the atrium.',
      ru: 'Если отдыхаете летом, загляните в афишу фестиваля «Пургаторие».',
    },
    coords: { lat: 42.4313, lng: 18.6964 },
    hotspot: { x: 52.5, y: 51.4, diameter: 15.1 },
    thumbnail: '/assets/spots/town-7.jpg',
  },
  {
    id: 'town-8',
    zone: 'town',
    number: 8,
    category: 'marina',
    name: {
      cg: 'Školski brod „Jadran“',
      en: 'Training Ship “Jadran”',
      ru: 'Учебный парусник «Ядран»',
    },
    shortDesc: {
      cg: 'Čuveni jedrenjak iz 1933. godine vezan uz glavnu gradsku rivu Pine.',
      en: 'Historic three-masted tall ship launched in 1933, moored at Pine waterfront.',
      ru: 'Легендарный трёхмачтовый парусник 1933 года у главной набережной Пине.',
    },
    description: {
      cg: 'Veličanstveni barkantin „Jadran“, izgrađen 1933. godine u Hamburgu, jedan je od najprepoznatljivijih simbola Tivta. Kada nije na plovidbi, ovaj elegantni jedrenjak sa tri jarbola vezan je direktno uz rivu Pine i oduševljava šetače i fotografe.',
      en: 'The graceful three-masted barkentine “Jadran”, built in Hamburg in 1933, is one of Tivat’s most photographed icons. Between training voyages, the historic tall ship rests directly alongside the Pine promenade, creating a dramatic silhouette against the bay and mountains.',
      ru: 'Изящная трёхмачтовая баркентина «Ядран», построенная в Гамбурге в 1933 году, — один из самых узнаваемых символов Тивата. В перерывах между учебными походами парусник стоит прямо у набережной Пине на фоне гор и залива.',
    },
    highlights: {
      cg: ['Tri jarbola visoka preko 39 metara', 'Autentični čelični trup i jedra iz 1930-ih', 'Najpoznatiji foto-motiv gradske obale'],
      en: ['Three tall masts rising over 39 meters', 'Classic 1930s riveted hull and rigging', 'Signature waterfront photography landmark'],
      ru: ['Три мачты высотой более 39 метров', 'Исторический корпус и такелаж 1930-х годов', 'Самый фотогеничный силуэт городской набережной'],
    },
    visitDuration: { cg: '15 – 30 min', en: '15 – 30 min', ru: '15 – 30 мин' },
    bestTime: { cg: 'Zlatni sat i večernja rasvjeta', en: 'Golden hour & evening lights', ru: 'Золотой час и вечерняя подсветка' },
    access: {
      cg: 'Vezan uz sjeverni kraj rive Pine',
      en: 'Moored along the north pier of Pine promenade',
      ru: 'Пришвартован у северного края набережной Пине',
    },
    tip: {
      cg: 'Odlično mjesto za fotografisanje je ugao rive gdje se jarboli ogledaju u mirnoj vodi zaliva.',
      en: 'Frame the reflection of the masts in the calm morning water right from the edge of the pier.',
      ru: 'Красивые кадры получаются утром, когда мачты отражаются в спокойной воде залива.',
    },
    coords: { lat: 42.4293, lng: 18.6958 },
    hotspot: { x: 33.6, y: 58.1, diameter: 14.8 },
    thumbnail: '/assets/spots/town-8.jpg',
  },
  {
    id: 'town-9',
    zone: 'town',
    number: 9,
    category: 'marina',
    name: {
      cg: 'Gradska promenada Pine',
      en: 'Pine Waterfront Promenade',
      ru: 'Городская набережная Пине',
    },
    shortDesc: {
      cg: 'Glavno tivatsko šetalište i trg uz more sa palmama i terasama kafića.',
      en: 'Tivat’s lively palm-lined waterfront square and seaside promenade.',
      ru: 'Главная приморская площадь и променад Тивата с пальмами и террасами кафе.',
    },
    description: {
      cg: 'Pine su omiljeno sastajalište lokalnog stanovništva i posjetilaca. Prostrani kameni trg okružen palmama proteže se duž mora, povezujući marinu Kalimanj sa Porto Montenegrom. Ovdje se održavaju koncerti, regate i gradske manifestacije, a ugodan povjetarac čini terase kafića savršenim mjestom za pauzu.',
      en: 'Pine is the sunlit social heart of Tivat, where locals and visitors gather from morning coffee through evening strolls. Framed by palms and open-air terraces, the broad stone quay connects Kalimanj Marina with Porto Montenegro and hosts concerts, regattas, and waterfront markets.',
      ru: 'Пине — любимое место встреч горожан и гостей Тивата. Просторная каменная набережная с пальмами тянется вдоль моря, соединяя марину Калимань и Порто Монтенегро. Здесь проходят концерты, регаты и ярмарки, а уютные террасы идеально подходят для утреннего кофе или вечернего отдыха.',
    },
    highlights: {
      cg: ['Kafići i poslastičarnice direktno uz obalu', 'Pogled na zaliv, Ostrvo Cvijeća i Lovćen', 'Centralni prostor gradskih događaja'],
      en: ['Seaside cafés and bakeries', 'Views across the bay toward Mount Lovćen', 'Main venue for festivals and concerts'],
      ru: ['Кафе и кондитерские прямо у воды', 'Вид на залив, Остров Цветов и гору Ловчен', 'Главная площадка городских праздников'],
    },
    visitDuration: { cg: '45 – 90 min', en: '45 – 90 min', ru: '45 – 90 мин' },
    bestTime: { cg: 'Jutarnja kafa ili večernja šetnja', en: 'Morning coffee or evening stroll', ru: 'Утренний кофе или вечерняя прогулка' },
    access: {
      cg: 'Centar grada, duž obale',
      en: 'Central seafront, easily reached on foot',
      ru: 'Центр города, вдоль береговой линии',
    },
    tip: {
      cg: 'Počnite ili završite šetnju gradom upravo na Pinama, naročito u sumrak kada se pale svjetla zaliva.',
      en: 'Start or end your town walk here at dusk as the bay lights come alive.',
      ru: 'Начните или завершите прогулку по городу именно здесь на закате, когда зажигаются огни залива.',
    },
    coords: { lat: 42.4294, lng: 18.6964 },
    hotspot: { x: 46.2, y: 66.1, diameter: 17.1 },
    thumbnail: '/assets/spots/town-9.jpg',
  },
  {
    id: 'town-10',
    zone: 'town',
    number: 10,
    category: 'marina',
    name: {
      cg: 'Kalimanj Marina',
      en: 'Kalimanj Marina',
      ru: 'Марина Калимань',
    },
    shortDesc: {
      cg: 'Tradicionalna gradska lučica sa drvenim barkama i primorskim duhom.',
      en: 'Charming local harbor lined with wooden fishing boats and waterfront taverns.',
      ru: 'Традиционная городская гавань с деревянными лодками и приморскими тавернами.',
    },
    description: {
      cg: 'Za razliku od glamura superjahti, Kalimanj čuva autentični duh starog primorskog Tivta. U zaklonjenoj lučici njišu se stotine malih ribarskih barki i jedrilica, a obala uz marinu poznata je po porodičnim konobama, mirnom šetalištu i pogledu na zaliv.',
      en: 'In contrast to gleaming superyacht docks, Kalimanj preserves the authentic rhythm of everyday coastal life in Tivat. Hundreds of local wooden boats and small sailboats bob inside the sheltered basin, bordered by traditional taverns and a relaxed neighborhood promenade.',
      ru: 'В отличие от блестящих причалов суперъяхт, Калимань сохраняет подлинный дух старого приморского Тивата. В защищённой гавани покачиваются сотни рыбацких лодок и небольших яхт, а вдоль берега тянутся уютные семейные конобы.',
    },
    highlights: {
      cg: ['Tradicionalne drvene barke i ribari', 'Lokalne konobe sa svježom ribom', 'Mirnija večernja šetnja južnim dijelom obale'],
      en: ['Traditional wooden boats and local fishermen', 'Relaxed seafood taverns along the quay', 'Quiet stroll along the southern waterfront'],
      ru: ['Традиционные деревянные лодки и рыбаки', 'Семейные таверны со свежей рыбой', 'Спокойная прогулка по южной набережной'],
    },
    visitDuration: { cg: '30 – 60 min', en: '30 – 60 min', ru: '30 – 60 мин' },
    bestTime: { cg: 'Jutro kad se vraćaju barke ili veče', en: 'Early morning or relaxed evening', ru: 'Раннее утро или спокойный вечер' },
    access: {
      cg: '5 min hoda južno od promenade Pine',
      en: '5-minute walk south from Pine promenade',
      ru: '5 минут пешком на юг от набережной Пине',
    },
    tip: {
      cg: 'Idealno mjesto za autentičan ručak ili večeru van glavne gužve.',
      en: 'A great spot for a laid-back meal away from the busiest tourist strip.',
      ru: 'Отличное место для неспешного ужина вдали от главной туристической суеты.',
    },
    coords: { lat: 42.4281, lng: 18.7018 },
    hotspot: { x: 72.4, y: 66.1, diameter: 15.0 },
    thumbnail: '/assets/spots/town-10.jpg',
  },

  // BAY, ISLANDS & LUŠTICA (8)
  {
    id: 'bay-1',
    zone: 'bay',
    number: 1,
    category: 'heritage',
    name: {
      cg: 'Bjelila',
      en: 'Bjelila Village',
      ru: 'Бьелила',
    },
    shortDesc: {
      cg: 'Slikovito ribarsko selo sa kamenim puntama i kristalno čistom vodom.',
      en: 'Picturesque stone fishing hamlet known for crystal-clear coves and piers.',
      ru: 'Живописная рыбацкая деревушка с каменными пирсами и прозрачной водой.',
    },
    description: {
      cg: 'Na sjevernoj obali poluostrva Luštica, Bjelila su zadržala bezvremenski šarm bokeljskog ribarskog mjesta. Uske kamene uličice spuštaju se direktno do malih kamenih ponta, izvora svježe vode i prozirnog mora idealnog za mirno kupanje.',
      en: 'Along the northern shore of the Luštica peninsula, Bjelila retains the unhurried charm of an old fishing village. Narrow stone alleys lead directly down to flat stone jetties, fresh coastal springs, and remarkably clear water ideal for swimming.',
      ru: 'На северном берегу полуострова Луштица деревушка Бьелила сохранила неподвластное времени очарование старого рыбацкого поселка. Узкие каменные улочки спускаются прямо к плоским пирсам, родникам и кристально чистому морю.',
    },
    highlights: {
      cg: ['Autentične kamene ponte za sunčanje i kupanje', 'Bistra voda i pogled na zaliv', 'Mirna atmosfera bez masovnog turizma'],
      en: ['Flat stone jetties right over clear water', 'Views north across the Bay of Tivat', 'Quiet, unhurried coastal atmosphere'],
      ru: ['Каменные пирсы для отдыха и купания', 'Прозрачная вода и вид на залив', 'Тихая атмосфера вдали от массового туризма'],
    },
    visitDuration: { cg: '1 – 3 sata', en: '1 – 3 hours', ru: '1 – 3 часа' },
    bestTime: { cg: 'Prijepodne i kasno popodne', en: 'Morning & late afternoon', ru: 'Утро и вторая половина дня' },
    access: {
      cg: 'Automobilom putem ka Luštici ili čamcem',
      en: 'By car via the Luštica road or by boat',
      ru: 'На автомобиле по дороге на Луштицу или на лодке',
    },
    tip: {
      cg: 'Prošetajte obalnim puteljkom koji spaja Bjelila sa obližnjim Kakrcem.',
      en: 'Walk the short waterfront path linking Bjelila to neighboring Kakrc.',
      ru: 'Прогуляйтесь по короткой прибрежной тропе, соединяющей Бьелилу с соседним Какрцем.',
    },
    coords: { lat: 42.4053, lng: 18.6650 },
    hotspot: { x: 19.5, y: 16.2, diameter: 10.6 },
    thumbnail: '/assets/spots/bay-1.jpg',
  },
  {
    id: 'bay-2',
    zone: 'bay',
    number: 2,
    category: 'island',
    name: {
      cg: 'Ostrvo Gospa od Milosti',
      en: 'Our Lady of Mercy Island',
      ru: 'Остров Богородицы Милосердия',
    },
    shortDesc: {
      cg: 'Malo duhovno ostrvo u Tivatskom zalivu sa manastirom iz 15. vijeka.',
      en: 'Serene islet in Tivat Bay crowned by a 15th-century monastery.',
      ru: 'Тихий островок в Тиватском заливе с монастырём XV века.',
    },
    description: {
      cg: 'Najmanje od tri ostrva Tivatskog zaliva, Gospa od Milosti poznato je po franjevačkom manastiru i crkvi okruženoj vrtom i visokim čempresima. Vjekovima je bilo mjesto hodočašća, molitve i tišine, sa bogatom bibliotekom i umjetničkom zbirkom.',
      en: 'The smallest of Tivat Bay’s three islands, Our Lady of Mercy is home to a 15th-century monastery and church sheltered by stone walls and slender cypresses. For centuries it has been a quiet sanctuary of pilgrimage, surrounded by calm turquoise shallows.',
      ru: 'Самый маленький из трёх островов Тиватского залива известен своим монастырём XV века и церковью, скрытыми за каменной стеной среди кипарисов. На протяжении веков остров остаётся местом тишины и паломничества посреди бирюзового мелководья.',
    },
    highlights: {
      cg: ['Crkva i samostanski vrt iz 15. vijeka', 'Okruženo mirnom, providnom vodom zaliva', 'Jedinstvena vizura sa mora'],
      en: ['15th-century church and walled garden', 'Encircled by calm bay shallows', 'Iconic silhouette viewed from the water'],
      ru: ['Церковь и монастырский сад XV века', 'Спокойная прозрачная вода вокруг острова', 'Живописный силуэт с моря'],
    },
    visitDuration: { cg: '30 – 45 min', en: '30 – 45 min', ru: '30 – 45 мин' },
    bestTime: { cg: 'Mirno jutro na moru', en: 'Calm morning crossings', ru: 'Спокойное утро на море' },
    access: {
      cg: 'Isključivo čamcem ili kajakom iz Tivta / Krašića',
      en: 'By boat tour, water taxi, or kayak',
      ru: 'Только на лодке, катере или каяке',
    },
    tip: {
      cg: 'Ostrvo je duhovni kompleks — poštujte mir i tišinu prilikom pristajanja i obilaska.',
      en: 'Because it is an active sacred site, keep visits quiet and respectful.',
      ru: 'Это действующая обитель — сохраняйте тишину и уважительную атмосферу при посещении.',
    },
    coords: { lat: 42.4107, lng: 18.6784 },
    hotspot: { x: 31.5, y: 9.7, diameter: 7.8 },
    thumbnail: '/assets/spots/bay-2.jpg',
  },
  {
    id: 'bay-3',
    zone: 'bay',
    number: 3,
    category: 'island',
    name: {
      cg: 'Ostrvo Sveti Marko',
      en: 'St. Mark Island',
      ru: 'Остров Святого Марка',
    },
    shortDesc: {
      cg: 'Najveće ostrvo u zalivu prekriveno bujnom mediteranskom makijom i maslinama.',
      en: 'The largest island in the bay, draped in lush pine, cypress, and olive trees.',
      ru: 'Крупнейший остров залива, покрытый соснами, кипарисами и оливами.',
    },
    description: {
      cg: 'Ostrvo Sveti Marko, u narodu poznato i kao Stradioti, dominira središtem Tivatskog zaliva svojom gustom zimzelenom vegetacijom. Nekadašnje čuveno odmaralište danas je mirna prirodna kulisa za jedrenje, vožnju kajakom i kupanje u okolnim uvalama.',
      en: 'Also known traditionally as Stradioti, St. Mark Island is the largest island in the Bay of Tivat. Draped in wild pines, olives, and Mediterranean scrub, its quiet shores and surrounding shallows make it a favorite backdrop for boat trips, sailing, and kayaking.',
      ru: 'Остров Святого Марка, также известный как Страдиоти, — самый большой остров Тиватского залива. Его густая средиземноморская зелень и тихие бухты создают прекрасный маршрут для морских прогулок, парусного спорта и каякинга.',
    },
    highlights: {
      cg: ['Gusta zimzelena priroda okružena morem', 'Plitki pješčani sprudovi ka Ostrvu Cvijeća', 'Popularna ruta za kajak i izletničke brodove'],
      en: ['Lush evergreen hills surrounded by sea', 'Shallow turquoise channel near Island of Flowers', 'Scenic kayaking and sailing circuit'],
      ru: ['Густая вечнозелёная растительность среди моря', 'Мелкие бирюзовые проливы у Острова Цветов', 'Популярный маршрут для каяков и катеров'],
    },
    visitDuration: { cg: '1 – 2 sata (sa mora)', en: '1 – 2 hours (by boat)', ru: '1 – 2 часа (с моря)' },
    bestTime: { cg: 'Prijepodne ili popodnevni izlet brodom', en: 'Morning or afternoon boat excursion', ru: 'Утренняя или дневная морская прогулка' },
    access: {
      cg: 'Čamcem, brodićem ili kajakom',
      en: 'By boat, excursion vessel, or kayak',
      ru: 'На катере, экскурсионном судне или каяке',
    },
    tip: {
      cg: 'Najslikovitiji pogled pruža se sa brodića koji kruži između sva tri tivatska ostrva.',
      en: 'Best experienced on a half-day boat loop linking all three islands of Tivat Bay.',
      ru: 'Лучше всего осмотреть остров во время морской прогулки вокруг всех трёх островов залива.',
    },
    coords: { lat: 42.4111, lng: 18.6917 },
    hotspot: { x: 48.3, y: 18.4, diameter: 8.8 },
    thumbnail: '/assets/spots/bay-3.jpg',
  },
  {
    id: 'bay-4',
    zone: 'bay',
    number: 4,
    category: 'island',
    name: {
      cg: 'Ostrvo Cvijeća – Miholjska Prevlaka',
      en: 'Island of Flowers – Miholjska Prevlaka',
      ru: 'Остров Цветов — Михольска Превлака',
    },
    shortDesc: {
      cg: 'Zeleno ostrvo povezano mostom sa kopnom, čuveno po manastiru i plažama.',
      en: 'Bridge-linked island prized for its ancient monastery ruins and pine groves.',
      ru: 'Зелёный остров с мостом на материк, известный древним монастырём и пляжами.',
    },
    description: {
      cg: 'Povezano malim kamenim mostom sa obalom, Ostrvo Cvijeća (Miholjska Prevlaka) bogato je istorijom, palmama i borovim šumama. Na njemu se nalazi manastir Svetog Arhangela Mihaila i arheološki ostaci nekadašnjeg sjedišta Zetske episkopije, uz mirne plaže za kupanje.',
      en: 'Connected to the mainland by a short causeway bridge, the Island of Flowers (Miholjska Prevlaka) combines deep history with tranquil pines and coves. It houses the Monastery of the Holy Archangel Michael and preserved medieval ruins alongside sheltered beaches.',
      ru: 'Соединённый с берегом небольшим мостом, Остров Цветов (Михольска Превлака) сочетает богатую историю с тихими сосновыми рощами и пляжами. Здесь находится монастырь Святого Архангела Михаила и археологические руины средневековой обители.',
    },
    highlights: {
      cg: ['Manastir Svetog Arhangela Mihaila i arheološko nalazište', 'Šetalište kroz borove i palme', 'Lako dostupno pješke i autom preko mosta'],
      en: ['Monastery of Archangel Michael & medieval ruins', 'Fragrant paths through pines and palms', 'Direct road and pedestrian bridge access'],
      ru: ['Монастырь Архангела Михаила и древние руины', 'Прогулки среди сосен и пальм', 'Удобный доступ пешком и на авто по мосту'],
    },
    visitDuration: { cg: '1 – 2 sata', en: '1 – 2 hours', ru: '1 – 2 часа' },
    bestTime: { cg: 'Tokom cijele godine', en: 'Year-round', ru: 'Круглый год' },
    access: {
      cg: 'Automobilom, biciklom ili brodom iz Tivta',
      en: 'By car, bike, or boat from Tivat',
      ru: 'На авто, велосипеде или лодке из Тивата',
    },
    tip: {
      cg: 'Na sjevernoj strani ostrva nalazi se lijep pogled na druga dva ostrva u zalivu.',
      en: 'Walk to the western tip for framed views of St. Mark Island and Our Lady of Mercy.',
      ru: 'С западной части острова открывается красивый вид на два соседних острова залива.',
    },
    coords: { lat: 42.4060, lng: 18.7038 },
    hotspot: { x: 63.2, y: 13.5, diameter: 10.0 },
    thumbnail: '/assets/spots/bay-4.jpg',
  },
  {
    id: 'bay-5',
    zone: 'bay',
    number: 5,
    category: 'nature',
    name: {
      cg: 'Solila',
      en: 'Solila Nature Reserve',
      ru: 'Заповедник Солила',
    },
    shortDesc: {
      cg: 'Zaštićeni rezervat prirode na mjestu nekadašnje solane, raj za ptice.',
      en: 'Protected wetland reserve on historic salt pans, famous for birdwatching.',
      ru: 'Охраняемый заповедник на месте старинных солеварен, рай для наблюдения за птицами.',
    },
    description: {
      cg: 'Tivatska Solila su specijalni rezervat prirode i jedna od najznačajnijih močvara na istočnom Jadranu. Na mjestu drevnih srednjovjekovnih bazena za proizvodnju soli uređene su drvene staze i osmatračnice za posmatranje više od sto vrsta ptica, uključujući flamingose i kormorane.',
      en: 'Tivat Solila is a protected coastal wetland resting on the remains of centuries-old salt pans. Timber boardwalks and birdwatching towers invite visitors to observe over a hundred migratory and resident bird species—including flamingos—against the backdrop of Mount Lovćen.',
      ru: 'Тиватская Солила — особый природный заповедник и одно из важнейших водно-болотных угодий Адриатики. Среди старинных солеварных бассейнов проложены деревянные настилы и смотровые вышки, откуда можно наблюдать более сотни видов птиц, включая фламинго и бакланов.',
    },
    highlights: {
      cg: ['Drvene osmatračnice i uređene staze', 'Posmatranje ptica (flamingosi, čaplje, kormorani)', 'Ostaci istorijske solane'],
      en: ['Boardwalk trails and viewing towers', 'Birdwatching including seasonal flamingos', 'Remnants of medieval salt-harvesting basins'],
      ru: ['Деревянные настилы и смотровые вышки', 'Наблюдение за птицами (фламинго, цапли, бакланы)', 'Остатки средневековых солеварен'],
    },
    visitDuration: { cg: '45 – 90 min', en: '45 – 90 min', ru: '45 – 90 мин' },
    bestTime: { cg: 'Rano jutro ili pred zalazak sunca', en: 'Early morning or late afternoon', ru: 'Раннее утро или предзакатные часы' },
    access: {
      cg: 'Automobilom ili biciklom putem ka Krtolima',
      en: 'By car or bicycle along the Krtoli road',
      ru: 'На автомобиле или велосипеде по дороге в Кртоли',
    },
    tip: {
      cg: 'Ponesite dvogled ako želite da detaljno posmatrate ptice u dalekim bazenima.',
      en: 'Bring binoculars to spot distant wading birds across the reflective salt flats.',
      ru: 'Возьмите бинокль, чтобы лучше рассмотреть птиц на дальних зеркальных бассейнах.',
    },
    coords: { lat: 42.3908, lng: 18.7117 },
    hotspot: { x: 81.4, y: 37.4, diameter: 11.2 },
    thumbnail: '/assets/spots/bay-5.jpg',
  },
  {
    id: 'bay-6',
    zone: 'bay',
    number: 6,
    category: 'beach',
    name: {
      cg: 'Kakrc',
      en: 'Kakrc Cove',
      ru: 'Бухта Какрц',
    },
    shortDesc: {
      cg: 'Skrovita kamenita uvala i malo primorsko naselje sa tirkiznom vodom.',
      en: 'Secluded rocky hamlet on Luštica with emerald water and stone docks.',
      ru: 'Уединённая каменная бухта и тихий посёлок с бирюзовой водой.',
    },
    description: {
      cg: 'Tik uz Bjelila, Kakrc je jedno od najmirnijih i najautentičnijih mjesta u tivatskom dijelu Boke. Nekoliko redova starih kamenih kuća spušta se ka prozirnoj uvali zaštićenoj od vjetra, pa je kupanje ovdje posebno ugodno i u ranim jutarnjim i u večernjim satima.',
      en: 'Tucked immediately beside Bjelila, Kakrc is one of the quietest corners along the Tivat shore of the bay. Rows of weathered stone houses step down toward a sheltered cove where emerald water stays calm and clear throughout the day.',
      ru: 'Расположенный рядом с Бьелилой, Какрц — один из самых спокойных и аутентичных уголков тиватского берега Боки. Несколько рядов старых каменных домов спускаются к защищённой от ветра бухте с изумрудной, удивительно прозрачной водой.',
    },
    highlights: {
      cg: ['Izuzetno čista i mirna voda za plivanje', 'Tradicionalne bokeljske kamene kuće uz more', 'Pješačka veza sa Bjelilima'],
      en: ['Calm, clear water ideal for swimming', 'Traditional stone houses hugging the cove', 'Coastal footpath connecting to Bjelila'],
      ru: ['Чистая и спокойная вода для плавания', 'Традиционные каменные дома у самой кромки моря', 'Пешеходная дорожка в Бьелилу'],
    },
    visitDuration: { cg: '1 – 2,5 sata', en: '1 – 2.5 hours', ru: '1 – 2,5 часа' },
    bestTime: { cg: 'Rano jutro ili kasno popodne', en: 'Morning or late afternoon', ru: 'Утро или конец дня' },
    access: {
      cg: 'Automobilom (uz lokalni parking) ili pješke iz Bjelila',
      en: 'By car or short seaside walk from Bjelila',
      ru: 'На авто или короткой прогулкой пешком из Бьелилы',
    },
    tip: {
      cg: 'U sezoni je lakše parkirati malo iznad mjesta i spustiti se kratkom stazom.',
      en: 'In peak summer, park above the cove and enjoy the brief walk down to the water.',
      ru: 'В высокий сезон удобнее оставить машину чуть выше и спуститься к воде пешком.',
    },
    coords: { lat: 42.4052, lng: 18.6696 },
    hotspot: { x: 31.5, y: 25.3, diameter: 11.2 },
    thumbnail: '/assets/spots/bay-6.jpg',
  },
  {
    id: 'bay-7',
    zone: 'bay',
    number: 7,
    category: 'marina',
    name: {
      cg: 'Luštica Bay',
      en: 'Luštica Bay',
      ru: 'Луштица Бэй',
    },
    shortDesc: {
      cg: 'Savremeni primorski grad i marina na otvorenom moru poluostrva Luštica.',
      en: 'Modern hillside coastal village and marina overlooking the open Adriatic.',
      ru: 'Современный приморский городок и марина на берегу открытой Адриатики.',
    },
    description: {
      cg: 'Smještena na južnoj strani poluostrva Luštica s pogledom na otvoreni Jadran, Luštica Bay spaja tradicionalni crnogorski kamen i terakota krovove sa modernom marinom, šetalištem, amfiteatrom i uređenim plažama. Atmosfera je posebno prijatna uz zalazak sunca nad morem.',
      en: 'Set on the southern coast of the Luštica peninsula facing the open Adriatic Sea, Luštica Bay pairs traditional stone walls and terracotta roofs with a contemporary marina, promenade, amphitheater, and sheltered coves. Sunset views over the horizon are unforgettable.',
      ru: 'Расположенный на южной стороне полуострова Луштица лицом к открытой Адриатике, Луштица Бэй сочетает традиционный черногорский камень и черепичные крыши с современной мариной, променадом, амфитеатром и ухоженными пляжами.',
    },
    highlights: {
      cg: ['Šetalište uz marinu i svjetionik na lukobranu', 'Tradicionalna primorska arhitektura u kamenu', 'Plaže, restorani i kulturni događaji'],
      en: ['Marina promenade and breakwater lighthouse', 'Contemporary Montenegrin stone architecture', 'Open-sea beaches, dining, and events'],
      ru: ['Променад вдоль марины и маяк на волнорезе', 'Современная архитектура в стиле старых приморских городов', 'Пляжи, рестораны и вечерние мероприятия'],
    },
    visitDuration: { cg: '2 – 4 sata', en: '2 – 4 hours', ru: '2 – 4 часа' },
    bestTime: { cg: 'Popodne i zalazak sunca', en: 'Afternoon through sunset', ru: 'Вторая половина дня и закат' },
    access: {
      cg: 'Automobilom ili shuttle prevozom iz Tivta (~20 min)',
      en: 'By car or local transfer from Tivat (~20 min)',
      ru: 'На авто или трансфером из Тивата (~20 мин)',
    },
    tip: {
      cg: 'Prošetajte do svjetionika na kraju lukobrana za širok pogled na otvoreni Jadran.',
      en: 'Stroll out to the breakwater lighthouse for sweeping views of the open Adriatic.',
      ru: 'Дойдите до маяка в конце волнореза — оттуда открывается бескрайний вид на открытое море.',
    },
    coords: { lat: 42.3855, lng: 18.6649 },
    hotspot: { x: 28.8, y: 54.0, diameter: 11.2 },
    thumbnail: '/assets/spots/bay-7.jpg',
  },
  {
    id: 'bay-8',
    zone: 'bay',
    number: 8,
    category: 'beach',
    name: {
      cg: 'Uvala Pržna',
      en: 'Pržna Cove (Plavi Horizonti)',
      ru: 'Бухта Пржна (Плави Хоризонти)',
    },
    shortDesc: {
      cg: 'Čuvena pješčana uvala Plavi Horizonti uokvirena borovom šumom i maslinjacima.',
      en: 'Renowned sandy crescent bay framed by pine forests and turquoise shallows.',
      ru: 'Знаменитая песчаная бухта Плави Хоризонти в окружении соснового леса.',
    },
    description: {
      cg: 'Uvala Pržna, široko poznata po plaži Plavi Horizonti, jedna je od najljepših pješčanih uvala u Crnoj Gori. Plitki tirkizni ulaz, sitan pijesak i gusta borova šuma čine je idealnom za porodice, dok stjenovite strane uvale privlače ljubitelje ronjenja i šetnji uz more.',
      en: 'Pržna Cove—widely known for Plavi Horizonti beach—is one of Montenegro’s finest sandy bays. Gentle turquoise shallows, fine golden sand, and fragrant pine woods make it ideal for families, while rocky coastal trails wrap around both headlands for swimming and sunset walks.',
      ru: 'Бухта Пржна, широко известная благодаря пляжу Плави Хоризонти, — одна из самых красивых песчаных бухт Черногории. Пологий бирюзовый заход, мелкий песок и сосновая роща делают её идеальной для семей, а скалистые берега по краям любят ценители снорклинга и прогулок.',
    },
    highlights: {
      cg: ['Plitka pješčana plaža idealna za porodice', 'Gusta borova šuma i prirodni hlad', 'Pješačka staza preko stijena sa obje strane uvale'],
      en: ['Gentle sandy shore ideal for families', 'Fragrant pine forest backdrop', 'Scenic rocky headland walking trails'],
      ru: ['Пологий песчаный пляж для отдыха с детьми', 'Ароматный сосновый лес и тень', 'Живописные тропы по скалистым мысам'],
    },
    visitDuration: { cg: '2 – 5 sati', en: '2 – 5 hours', ru: '2 – 5 часов' },
    bestTime: { cg: 'Rano jutro ili kasno popodne', en: 'Early morning or late afternoon', ru: 'Раннее утро или ближе к вечеру' },
    access: {
      cg: 'Automobilom ili lokalnim autobusom (~20 min iz Tivta)',
      en: 'By car or local bus (~20 min from Tivat)',
      ru: 'На авто или местном автобусе (~20 мин из Тивата)',
    },
    tip: {
      cg: 'Pratite obalnu stazu na lijevom ili desnom kraju uvale za mirnija mjesta na stijenama.',
      en: 'Follow the rocky trail on either side of the bay to discover quieter swimming ledges.',
      ru: 'Пройдитесь по тропе вдоль левого или правого края бухты, чтобы найти более тихие места у воды.',
    },
    coords: { lat: 42.3857, lng: 18.6830 },
    hotspot: { x: 44.8, y: 55.6, diameter: 10.0 },
    thumbnail: '/assets/spots/bay-8.jpg',
  },
];

export const CURATED_ROUTES: CuratedRoute[] = [
  {
    id: 'classic-town',
    title: {
      cg: 'Klasična šetnja Tivtom',
      en: 'Classic Town Walk',
      ru: 'Классическая прогулка по Тивату',
    },
    subtitle: {
      cg: 'Od Pomorskog muzeja i parka, preko Porto Montenegra, Palate Buća i broda „Jadran“ do Kalimanja.',
      en: 'From the Naval Heritage Collection and City Park through Porto Montenegro, Buća Palace, and Kalimanj.',
      ru: 'От Морского музея и парка через Порто Монтенегро, дворец Буча и парусник «Ядран» до Калимани.',
    },
    duration: { cg: '3 – 4 sata', en: '3 – 4 hours', ru: '3 – 4 часа' },
    stopIds: ['town-2', 'town-3', 'town-4', 'town-7', 'town-8', 'town-9', 'town-10'],
  },
  {
    id: 'bay-islands',
    title: {
      cg: 'Biseri zaliva i Solila',
      en: 'Bay Islands & Solila',
      ru: 'Острова залива и Солила',
    },
    subtitle: {
      cg: 'Kombinacija prirodnog rezervata Solila, mosta ka Ostrvu Cvijeća i pogleda na dva zalivska ostrva.',
      en: 'Combine Solila wetland reserve, the Island of Flowers causeway, and scenic boat views of the bay islands.',
      ru: 'Заповедник Солила, прогулка по мосту на Остров Цветов и морской обзор двух островов залива.',
    },
    duration: { cg: 'Pola dana', en: 'Half day', ru: 'Полдня' },
    stopIds: ['bay-5', 'bay-4', 'bay-3', 'bay-2'],
  },
  {
    id: 'lustica-coast',
    title: {
      cg: 'Obala Luštice i kupanje',
      en: 'Luštica Coast & Swim Day',
      ru: 'Побережье Луштицы и пляжи',
    },
    subtitle: {
      cg: 'Dan za mirne kamene uvale Bjelila i Kakrc, pijesak uvale Pržna i zalazak sunca u Luštica Bay-u.',
      en: 'A relaxed coastal route linking stone coves in Bjelila and Kakrc, sandy Pržna bay, and sunset at Luštica Bay.',
      ru: 'День у моря: каменные бухты Бьелила и Какрц, песок Пржны и закат в Луштица Бэй.',
    },
    duration: { cg: 'Cijeli dan', en: 'Full day', ru: 'Весь день' },
    stopIds: ['bay-1', 'bay-6', 'bay-8', 'bay-7'],
  },
];

export function formatCoord(val: number, pos: string, neg: string): string {
  const dir = val >= 0 ? pos : neg;
  return `${Math.abs(val).toFixed(4)}° ${dir}`;
}
