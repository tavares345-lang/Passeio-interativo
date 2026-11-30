import type {
  AppLanguage,
  OpeningPeriodSummary,
  RouteSegmentInfo,
  TourCategory,
  TourCategoryId,
  TourPlace,
  TravelTips,
} from '../types/tour';

export function getGoogleLanguageCode(lang: AppLanguage): string {
  return lang === 'pt' ? 'pt-BR' : 'en';
}

export const TOUR_CATEGORIES: TourCategory[] = [
  {
    id: 'highlights',
    label: 'Destaques',
    query:
      'principais pontos turísticos e cartões postais de Belo Horizonte Minas Gerais',
  },
  {
    id: 'architecture',
    label: 'Cultura',
    query:
      'museus arquitetura Oscar Niemeyer Circuito Liberdade Pampulha Belo Horizonte',
  },
  {
    id: 'nature',
    label: 'Natureza',
    query: 'parques mirantes lagoas serra natureza Belo Horizonte Minas Gerais',
  },
  {
    id: 'gastronomy',
    label: 'Sabores',
    query:
      'Mercado Central Mercado Novo gastronomia mineira Belo Horizonte Minas Gerais',
  },
  {
    id: 'gastronomia',
    label: 'Gastronomia',
    query:
      'restaurantes icônicos comida mineira e cafeterias famosas Belo Horizonte Minas Gerais',
  },
  {
    id: 'historic_cities',
    label: 'Cidades Históricas',
    query: 'cidades históricas mais visitadas de Minas Gerais',
  },
];

const HISTORIC_CITIES_QUERIES = [
  'Ouro Preto Minas Gerais turismo centro histórico',
  'Tiradentes Minas Gerais turismo centro histórico',
  'Mariana Minas Gerais turismo centro histórico',
  'Diamantina Minas Gerais turismo centro histórico',
  'São João del Rei Minas Gerais turismo centro histórico',
  'Congonhas Minas Gerais turismo santuário centro histórico',
  'Sabará Minas Gerais turismo centro histórico',
  'Serro Minas Gerais turismo centro histórico',
];

export const BH_AERIAL_FALLBACK_IMAGE =
  '/src/assets/images/bh_aerial_backdrop_1794831956263.jpg';

const ATTRIBUTION_ID = 'gmp_mcp_codeassist_v1_aistudio';

export function checkQuotaError(err: unknown): boolean {
  if (!err) return false;
  const anyErr = err as {
    status?: number | string;
    code?: string;
    message?: string;
  };
  const msg = String(anyErr?.message ?? err).toLowerCase();
  const status = anyErr?.status;
  const code = String(anyErr?.code ?? '').toUpperCase();

  if (
    status === 429 ||
    status === 'RESOURCE_EXHAUSTED' ||
    status === 'OVER_QUERY_LIMIT' ||
    code === 'RESOURCE_EXHAUSTED' ||
    code === 'OVER_QUERY_LIMIT' ||
    msg.includes('quota') ||
    msg.includes('resource_exhausted') ||
    msg.includes('over_query_limit') ||
    msg.includes('overquotamaperror')
  ) {
    window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
    return true;
  }
  return false;
}

export function mapGooglePlaceToTourPlace(
  place: google.maps.places.Place,
  detailsLoaded = false,
  lang: AppLanguage = 'pt'
): TourPlace | null {
  if (!place.location) return null;
  const loc = place.location.toJSON();
  const photoUrl = place.photos?.[0]
    ? place.photos[0].getURI({maxWidth: 720, maxHeight: 450})
    : null;

  const openingPeriods: OpeningPeriodSummary[] = (
    place.regularOpeningHours?.periods ?? []
  ).map((period) => ({
    openDay: period.open.day,
    openHour: period.open.hour,
    openMinute: period.open.minute,
    closeDay: period.close ? period.close.day : null,
    closeHour: period.close ? period.close.hour : null,
    closeMinute: period.close ? period.close.minute : null,
  }));

  return {
    id: place.id,
    displayName:
      place.displayName ||
      (lang === 'pt' ? 'Local em Minas Gerais' : 'Place in Minas Gerais'),
    formattedAddress:
      place.formattedAddress ||
      (lang === 'pt' ? 'Minas Gerais, Brasil' : 'Minas Gerais, Brazil'),
    location: {
      lat: loc.lat,
      lng: loc.lng,
    },
    rating: place.rating ?? null,
    userRatingCount: place.userRatingCount ?? null,
    primaryType: place.primaryType ?? null,
    primaryTypeDisplayName: place.primaryTypeDisplayName ?? null,
    types: place.types ?? [],
    editorialSummary: place.editorialSummary ?? null,
    photoUrl,
    googleMapsURI: place.googleMapsURI ?? null,
    isOpenNow: null,
    weekdayDescriptions: place.regularOpeningHours?.weekdayDescriptions ?? [],
    openingPeriods,
    detailsLoaded,
    rawPlace: place,
  };
}

const categoryCache: Record<
  AppLanguage,
  Partial<Record<TourCategoryId, TourPlace[]>>
> = {
  pt: {},
  en: {},
};
const featuredFeiraHippieCache: Record<AppLanguage, TourPlace | null> = {
  pt: null,
  en: null,
};

async function fetchFeiraHippiePlace(
  placesLib: google.maps.PlacesLibrary,
  lang: AppLanguage
): Promise<TourPlace | null> {
  if (featuredFeiraHippieCache[lang]) {
    return featuredFeiraHippieCache[lang];
  }

  try {
    const request: google.maps.places.SearchByTextRequest & {
      internalUsageAttributionIds?: string[];
    } = {
      textQuery: 'Feira Hippie Avenida Afonso Pena Belo Horizonte Minas Gerais',
      fields: [
        'id',
        'displayName',
        'location',
        'formattedAddress',
        'rating',
        'userRatingCount',
        'primaryType',
        'primaryTypeDisplayName',
        'types',
        'editorialSummary',
        'photos',
        'googleMapsURI',
      ],
      language: getGoogleLanguageCode(lang),
      region: 'br',
      maxResultCount: 1,
      internalUsageAttributionIds: [ATTRIBUTION_ID],
    };

    const {places} = await placesLib.Place.searchByText(request);
    const first = places?.[0];
    if (!first) return null;

    const mapped = mapGooglePlaceToTourPlace(first, false, lang);
    if (mapped) {
      featuredFeiraHippieCache[lang] = mapped;
    }
    return mapped;
  } catch (err) {
    checkQuotaError(err);
    return null;
  }
}

async function fetchHistoricCitiesPlaces(
  placesLib: google.maps.PlacesLibrary,
  lang: AppLanguage
): Promise<TourPlace[]> {
  const fields = [
    'id',
    'displayName',
    'location',
    'formattedAddress',
    'rating',
    'userRatingCount',
    'primaryType',
    'primaryTypeDisplayName',
    'types',
    'editorialSummary',
    'photos',
    'googleMapsURI',
  ];

  const collected: TourPlace[] = [];
  let lastError: unknown = null;

  for (let i = 0; i < HISTORIC_CITIES_QUERIES.length; i += 2) {
    const batch = HISTORIC_CITIES_QUERIES.slice(i, i + 2);
    const batchResults = await Promise.all(
      batch.map(async (textQuery) => {
        try {
          const request: google.maps.places.SearchByTextRequest & {
            internalUsageAttributionIds?: string[];
          } = {
            textQuery,
            fields,
            language: getGoogleLanguageCode(lang),
            region: 'br',
            maxResultCount: 1,
            internalUsageAttributionIds: [ATTRIBUTION_ID],
          };
          const {places} = await placesLib.Place.searchByText(request);
          const first = places?.[0];
          return first ? mapGooglePlaceToTourPlace(first, false, lang) : null;
        } catch (err) {
          if (checkQuotaError(err)) {
            throw err;
          }
          lastError = err;
          return null;
        }
      })
    );

    for (const item of batchResults) {
      if (item) collected.push(item);
    }
  }

  if (collected.length === 0) {
    const fallbackRequest: google.maps.places.SearchByTextRequest & {
      internalUsageAttributionIds?: string[];
    } = {
      textQuery:
        'pontos turísticos cidades históricas Minas Gerais Ouro Preto Tiradentes Mariana',
      fields,
      language: getGoogleLanguageCode(lang),
      region: 'br',
      maxResultCount: 10,
      internalUsageAttributionIds: [ATTRIBUTION_ID],
    };

    try {
      const {places} = await placesLib.Place.searchByText(fallbackRequest);
      for (const p of places ?? []) {
        const mapped = mapGooglePlaceToTourPlace(p, false, lang);
        if (mapped) collected.push(mapped);
      }
    } catch (err) {
      checkQuotaError(err);
      throw err;
    }
  }

  if (collected.length === 0 && lastError) {
    throw lastError;
  }

  const seen = new Set<string>();
  return collected.filter((p) => {
    if (seen.has(p.id)) return false;
    seen.add(p.id);
    return true;
  });
}

export async function fetchTourPlacesByCategory(
  placesLib: google.maps.PlacesLibrary,
  categoryId: TourCategoryId,
  lang: AppLanguage = 'pt'
): Promise<TourPlace[]> {
  const cached = categoryCache[lang][categoryId];
  if (cached && cached.length > 0) {
    return cached;
  }

  const category =
    TOUR_CATEGORIES.find((c) => c.id === categoryId) ?? TOUR_CATEGORIES[0];

  try {
    if (categoryId === 'historic_cities') {
      const cities = await fetchHistoricCitiesPlaces(placesLib, lang);
      if (cities.length > 0) {
        categoryCache[lang][categoryId] = cities;
      }
      return cities;
    }

    const request: google.maps.places.SearchByTextRequest & {
      internalUsageAttributionIds?: string[];
    } = {
      textQuery: category.query,
      fields: [
        'id',
        'displayName',
        'location',
        'formattedAddress',
        'rating',
        'userRatingCount',
        'primaryType',
        'primaryTypeDisplayName',
        'types',
        'editorialSummary',
        'photos',
        'googleMapsURI',
      ],
      language: getGoogleLanguageCode(lang),
      region: 'br',
      maxResultCount: 10,
      internalUsageAttributionIds: [ATTRIBUTION_ID],
    };

    const [{places}, feiraHippie] = await Promise.all([
      placesLib.Place.searchByText(request),
      categoryId === 'highlights'
        ? fetchFeiraHippiePlace(placesLib, lang)
        : Promise.resolve(null),
    ]);

    const mapped = (places ?? [])
      .map((p) => mapGooglePlaceToTourPlace(p, false, lang))
      .filter((p): p is TourPlace => p !== null);

    if (feiraHippie) {
      const existingIndex = mapped.findIndex((p) => p.id === feiraHippie.id);
      if (existingIndex === -1) {
        const insertIndex = Math.min(1, mapped.length);
        mapped.splice(insertIndex, 0, feiraHippie);
      }
    }

    if (mapped.length > 0) {
      categoryCache[lang][categoryId] = mapped;
    }
    return mapped;
  } catch (err) {
    checkQuotaError(err);
    throw err;
  }
}

export async function enrichPlaceDetails(
  tourPlace: TourPlace,
  lang: AppLanguage = 'pt'
): Promise<TourPlace> {
  if (tourPlace.detailsLoaded) return tourPlace;

  try {
    tourPlace.rawPlace.requestedLanguage = getGoogleLanguageCode(lang);
    tourPlace.rawPlace.requestedRegion = 'br';
    await tourPlace.rawPlace.fetchFields({
      fields: [
        'formattedAddress',
        'rating',
        'userRatingCount',
        'primaryType',
        'primaryTypeDisplayName',
        'types',
        'editorialSummary',
        'regularOpeningHours',
        'photos',
        'googleMapsURI',
      ],
    });

    const isOpen = await tourPlace.rawPlace
      .isOpen()
      .catch(() => null as boolean | null);

    const updated = mapGooglePlaceToTourPlace(tourPlace.rawPlace, true, lang);
    if (!updated) return tourPlace;

    return {
      ...updated,
      isOpenNow: isOpen ?? null,
    };
  } catch (err) {
    checkQuotaError(err);
    return {
      ...tourPlace,
      detailsLoaded: true,
    };
  }
}

export async function compute3DRouteSegment(
  routesLib: google.maps.RoutesLibrary,
  origin: TourPlace,
  destination: TourPlace,
  lang: AppLanguage = 'pt'
): Promise<RouteSegmentInfo | null> {
  try {
    const response = await routesLib.Route.computeRoutes({
      origin: origin.location,
      destination: destination.location,
      travelMode: 'DRIVING',
      fields: ['path', 'distanceMeters', 'durationMillis', 'localizedValues'],
      language: getGoogleLanguageCode(lang),
      region: 'br',
    });

    const route = response.routes?.[0];
    if (!route || !route.path || route.path.length === 0) return null;

    const path: google.maps.LatLngLiteral[] = route.path.map((pt) => ({
      lat: pt.lat,
      lng: pt.lng,
    }));

    const distMeters = route.distanceMeters ?? 0;
    const durMillis = route.durationMillis ?? 0;
    const distanceText =
      route.localizedValues?.distance ||
      (distMeters >= 1000
        ? `${
            lang === 'pt'
              ? (distMeters / 1000).toFixed(1).replace('.', ',')
              : (distMeters / 1000).toFixed(1)
          } km`
        : `${Math.round(distMeters)} m`);
    const durationMin = Math.max(1, Math.round(durMillis / 60000));
    const durationText =
      route.localizedValues?.duration || `${durationMin} min`;

    return {
      fromName: origin.displayName,
      toName: destination.displayName,
      distanceText,
      durationText,
      path,
    };
  } catch (err) {
    checkQuotaError(err);
    throw err;
  }
}

const DAY_NAMES_PLURAL_PT = [
  'Aos domingos',
  'Às segundas-feiras',
  'Às terças-feiras',
  'Às quartas-feiras',
  'Às quintas-feiras',
  'Às sextas-feiras',
  'Aos sábados',
];

const DAY_NAMES_PLURAL_EN = [
  'On Sundays',
  'On Mondays',
  'On Tuesdays',
  'On Wednesdays',
  'On Thursdays',
  'On Fridays',
  'On Saturdays',
];

function formatMinutesLocalized(totalMinutes: number, lang: AppLanguage): string {
  const normalized = ((totalMinutes % 1440) + 1440) % 1440;
  const h = Math.floor(normalized / 60);
  const m = normalized % 60;
  const hh = String(h).padStart(2, '0');
  if (lang === 'en') {
    return `${hh}:${String(m).padStart(2, '0')}`;
  }
  return m > 0 ? `${hh}h${String(m).padStart(2, '0')}` : `${hh}h`;
}

function clampWindow(
  startMin: number,
  endMin: number,
  openMin: number,
  closeMin: number
): [number, number] | null {
  const s = Math.max(startMin, openMin);
  const e = Math.min(endMin, closeMin);
  if (e - s < 45) return null;
  return [s, e];
}

export function deriveTravelTips(
  place: TourPlace,
  lang: AppLanguage = 'pt'
): TravelTips {
  const isEn = lang === 'en';
  const fmt = (mins: number) => formatMinutesLocalized(mins, lang);

  const allTypes = new Set(
    [place.primaryType, ...(place.types ?? [])]
      .filter((t): t is string => Boolean(t))
      .map((t) => t.toLowerCase())
  );

  const isCafe =
    allTypes.has('cafe') ||
    allTypes.has('coffee_shop') ||
    allTypes.has('bakery') ||
    allTypes.has('tea_house');
  const isBar =
    allTypes.has('bar') ||
    allTypes.has('pub') ||
    allTypes.has('night_club') ||
    allTypes.has('wine_bar') ||
    allTypes.has('brewery');
  const isRestaurant =
    allTypes.has('restaurant') ||
    allTypes.has('brazilian_restaurant') ||
    allTypes.has('steak_house') ||
    allTypes.has('food_court') ||
    allTypes.has('bistro') ||
    allTypes.has('meal_takeaway');
  const isMarket =
    allTypes.has('market') ||
    allTypes.has('flea_market') ||
    allTypes.has('farmers_market') ||
    allTypes.has('shopping_mall') ||
    allTypes.has('department_store');
  const isCulture =
    allTypes.has('museum') ||
    allTypes.has('art_gallery') ||
    allTypes.has('cultural_center') ||
    allTypes.has('theater') ||
    allTypes.has('performing_arts_theater') ||
    allTypes.has('church') ||
    allTypes.has('place_of_worship') ||
    allTypes.has('historical_landmark') ||
    allTypes.has('library');
  const isHistoricCity =
    allTypes.has('locality') ||
    allTypes.has('administrative_area_level_2') ||
    allTypes.has('administrative_area_level_3');
  const isOutdoor =
    allTypes.has('park') ||
    allTypes.has('national_park') ||
    allTypes.has('natural_feature') ||
    allTypes.has('scenic_spot') ||
    allTypes.has('plaza') ||
    allTypes.has('botanical_garden') ||
    allTypes.has('zoo') ||
    allTypes.has('stadium') ||
    allTypes.has('sports_complex') ||
    allTypes.has('amusement_park') ||
    (!isCafe &&
      !isBar &&
      !isRestaurant &&
      !isMarket &&
      !isCulture &&
      !isHistoricCity &&
      allTypes.has('tourist_attraction'));

  const periods = place.openingPeriods ?? [];
  const isAlwaysOpen =
    periods.length === 1 && periods[0].closeHour === null;
  const openDays = Array.from(new Set(periods.map((p) => p.openDay)));

  let peakHours: string;
  let quietWindow: string;

  if (periods.length > 0 && !isAlwaysOpen) {
    const weekendPeriod =
      periods.find((p) => p.openDay === 0 || p.openDay === 6) ?? periods[0];
    const openMin = weekendPeriod.openHour * 60 + weekendPeriod.openMinute;
    const rawCloseMin =
      weekendPeriod.closeHour !== null
        ? weekendPeriod.closeHour * 60 + (weekendPeriod.closeMinute ?? 0)
        : openMin + 480;
    const closeMin =
      rawCloseMin <= openMin ? rawCloseMin + 1440 : rawCloseMin;

    if (openDays.length === 1) {
      const dayLabel = isEn
        ? DAY_NAMES_PLURAL_EN[openDays[0]] || 'On open days'
        : DAY_NAMES_PLURAL_PT[openDays[0]] || 'Nos dias de funcionamento';
      const rushStart = Math.min(openMin + 90, Math.max(openMin, closeMin - 90));
      const rushEnd = Math.min(closeMin - 30, rushStart + 180);
      peakHours = isEn
        ? `${dayLabel}, between ${fmt(rushStart)} and ${fmt(rushEnd)} (open ${fmt(openMin)}–${fmt(closeMin)})`
        : `${dayLabel}, entre ${fmt(rushStart)} e ${fmt(rushEnd)} (funcionamento de ${fmt(openMin)} às ${fmt(closeMin)})`;
      quietWindow = isEn
        ? `Right at opening (${fmt(openMin)}) for a calmer visit`
        : `Logo na abertura, a partir das ${fmt(openMin)}, para circular com mais tranquilidade`;
    } else {
      const hasWeekend = openDays.some((d) => d === 0 || d === 6);
      const dayPrefix = isEn
        ? hasWeekend
          ? 'Saturdays & Sundays'
          : 'Busiest open days'
        : hasWeekend
          ? 'Sábados e domingos'
          : 'Dias de maior movimento';

      if (isCafe) {
        const morning = clampWindow(9 * 60, 11 * 60, openMin, closeMin);
        const afternoon = clampWindow(16 * 60, 18 * 60 + 30, openMin, closeMin);
        const windows = [morning, afternoon]
          .filter((w): w is [number, number] => w !== null)
          .map((w) => `${fmt(w[0])}–${fmt(w[1])}`);
        peakHours =
          windows.length > 0
            ? isEn
              ? `${dayPrefix}, ${windows.join(' and ')}`
              : `${dayPrefix}, das ${windows.join(' e ')}`
            : isEn
              ? `${dayPrefix}, mid-hours (${fmt(openMin)}–${fmt(closeMin)})`
              : `${dayPrefix}, no meio do expediente (${fmt(openMin)}–${fmt(closeMin)})`;
        quietWindow = isEn
          ? `Right after opening (${fmt(openMin)}) or early weekday afternoons`
          : `Logo após abrir (${fmt(openMin)}) ou início da tarde em dias úteis`;
      } else if (isBar) {
        const night = clampWindow(19 * 60, 22 * 60 + 30, openMin, closeMin);
        peakHours = night
          ? isEn
            ? `Fridays & Saturdays, ${fmt(night[0])}–${fmt(night[1])}`
            : `Sextas e sábados, ${fmt(night[0])}–${fmt(night[1])}`
          : isEn
            ? `Weekends, ${fmt(Math.max(openMin, closeMin - 240))}–${fmt(closeMin - 30)}`
            : `Fins de semana, entre ${fmt(Math.max(openMin, closeMin - 240))} e ${fmt(closeMin - 30)}`;
        quietWindow = isEn
          ? `At opening (${fmt(openMin)}) or Tuesday to Thursday`
          : `Na abertura (${fmt(openMin)}) ou de terça a quinta`;
      } else if (isRestaurant) {
        const lunch = clampWindow(12 * 60, 14 * 60 + 15, openMin, closeMin);
        const dinner = clampWindow(19 * 60 + 30, 21 * 60 + 45, openMin, closeMin);
        const windows = [lunch, dinner]
          .filter((w): w is [number, number] => w !== null)
          .map((w) => `${fmt(w[0])}–${fmt(w[1])}`);
        peakHours =
          windows.length > 0
            ? isEn
              ? `${dayPrefix}, ${windows.join(' and ')}`
              : `${dayPrefix}, ${windows.join(' e ')}`
            : isEn
              ? `${dayPrefix}, within ${fmt(openMin)}–${fmt(closeMin)}`
              : `${dayPrefix}, dentro do horário de ${fmt(openMin)} às ${fmt(closeMin)}`;
        quietWindow =
          lunch && openMin < 12 * 60
            ? isEn
              ? 'Before 12:00 or after 14:30 on weekdays'
              : 'Antes das 12h ou após as 14h30 em dias úteis'
            : isEn
              ? `Right at opening (${fmt(openMin)})`
              : `Logo na abertura (${fmt(openMin)})`;
      } else if (isMarket) {
        const rush = clampWindow(9 * 60 + 30, 13 * 60, openMin, closeMin);
        peakHours = rush
          ? isEn
            ? `Saturdays & Sundays, ${fmt(rush[0])}–${fmt(rush[1])}`
            : `Sábados e domingos, ${fmt(rush[0])}–${fmt(rush[1])}`
          : isEn
            ? `${dayPrefix}, morning hours`
            : `${dayPrefix}, período da manhã`;
        quietWindow = isEn
          ? `Weekdays between ${fmt(openMin)} and ${fmt(Math.min(closeMin, openMin + 150))}`
          : `Dias úteis entre ${fmt(openMin)} e ${fmt(Math.min(closeMin, openMin + 150))}`;
      } else if (isCulture) {
        const rush = clampWindow(14 * 60, 17 * 60, openMin, closeMin);
        peakHours = rush
          ? isEn
            ? `${dayPrefix}, ${fmt(rush[0])}–${fmt(rush[1])}`
            : `${dayPrefix}, ${fmt(rush[0])}–${fmt(rush[1])}`
          : isEn
            ? `${dayPrefix}, afternoon hours`
            : `${dayPrefix}, período da tarde`;
        quietWindow = isEn
          ? `Weekday mornings (Tue–Fri) from ${fmt(openMin)}`
          : `Manhãs de terça a sexta-feira, a partir das ${fmt(openMin)}`;
      } else {
        const morning = clampWindow(9 * 60 + 30, 12 * 60, openMin, closeMin);
        const sunset = clampWindow(16 * 60, 18 * 60 + 30, openMin, closeMin);
        const windows = [morning, sunset]
          .filter((w): w is [number, number] => w !== null)
          .map((w) => `${fmt(w[0])}–${fmt(w[1])}`);
        peakHours =
          windows.length > 0
            ? isEn
              ? `${dayPrefix}, ${windows.join(' and ')}`
              : `${dayPrefix}, ${windows.join(' e ')}`
            : isEn
              ? `${dayPrefix}, ${fmt(openMin)}–${fmt(closeMin)}`
              : `${dayPrefix}, das ${fmt(openMin)} às ${fmt(closeMin)}`;
        quietWindow = isEn
          ? `Early weekday mornings (${fmt(openMin)})`
          : `Início da manhã (${fmt(openMin)}) em dias úteis`;
      }
    }
  } else if (isCafe) {
    peakHours = isEn
      ? 'Weekends, 09:30–11:30 and 16:00–18:30'
      : 'Fins de semana, 09h30–11h30 e 16h–18h30';
    quietWindow = isEn
      ? 'Early morning or early weekday afternoons'
      : 'Início da manhã ou começo da tarde em dias úteis';
  } else if (isBar) {
    peakHours = isEn
      ? 'Thursday to Saturday, 19:00–22:30'
      : 'Quinta a sábado, 19h–22h30';
    quietWindow = isEn
      ? 'Early evening (18:00–19:00) or Tue–Wed'
      : 'Início da noite (18h–19h) ou terça e quarta-feira';
  } else if (isRestaurant) {
    peakHours = isEn
      ? 'Weekends for lunch (12:00–14:30) and dinner (19:30–21:30)'
      : 'Sábados e domingos no almoço (12h–14h30) e jantar (19h30–21h30)';
    quietWindow = isEn
      ? 'Weekdays before 12:00 or between 14:30 and 18:00'
      : 'Dias úteis antes das 12h ou entre 14h30 e 18h';
  } else if (isMarket) {
    peakHours = isEn
      ? 'Saturday & Sunday mornings (09:30–13:00)'
      : 'Sábados e domingos pela manhã (09h30–13h)';
    quietWindow = isEn
      ? 'Tuesday to Friday mornings'
      : 'Manhãs de terça a sexta-feira';
  } else if (isCulture) {
    peakHours = isEn
      ? 'Weekends & holidays in the afternoon (14:00–17:00)'
      : 'Sábados, domingos e feriados à tarde (14h–17h)';
    quietWindow = isEn
      ? 'Weekday mornings right after opening'
      : 'Dias úteis pela manhã logo após a abertura';
  } else if (isHistoricCity) {
    peakHours = isEn
      ? 'Long weekends, national holidays & school breaks (Fri–Sun)'
      : 'Fins de semana prolongados, feriados nacionais e férias escolares (sexta a domingo)';
    quietWindow = isEn
      ? 'Tuesday to Thursday in low season for peaceful walks through historic streets'
      : 'De terça a quinta-feira em baixa temporada, ideal para caminhar pelas ruas históricas com calma';
  } else {
    peakHours = isAlwaysOpen
      ? isEn
        ? '24h access; busiest on weekends (09:00–12:00 and 16:30–19:00)'
        : 'Acesso 24h; maior movimento aos fins de semana (09h–12h e 16h30–19h)'
      : isEn
        ? 'Weekends & late afternoon (09:30–12:00 and 16:30–18:30)'
        : 'Fins de semana e fim de tarde (09h30–12h e 16h30–18h30)';
    quietWindow = isEn
      ? 'Monday to Friday mornings (07:30–10:30)'
      : 'Manhãs de segunda a sexta-feira (07h30–10h30)';
  }

  let bestSeason: string;
  if (isHistoricCity) {
    bestSeason = isEn
      ? 'May to September (dry season in Minas Gerais): clear skies, mild weather, and drier cobblestone streets for exploring churches and viewpoints.'
      : 'Maio a setembro (estação seca em Minas Gerais): céu aberto, clima ameno e ruas mais secas para explorar ladeiras, igrejas e mirantes históricos.';
  } else if (isOutdoor) {
    bestSeason = isEn
      ? 'May to September (dry season in BH): clear skies, mild temperatures, and wide visibility. From October to March, morning visits are best.'
      : 'Maio a setembro (estação seca em BH): céu limpo, clima ameno e melhor visibilidade. Entre outubro e março, dê preferência ao período da manhã.';
  } else if (isMarket || isCafe || isRestaurant || isBar || isCulture) {
    bestSeason = isEn
      ? 'Year-round: great in the dry season (May–Sep) and an ideal indoor stop during warm or rainy summer afternoons (Oct–Mar).'
      : 'O ano inteiro: ideal na estação seca (mai–set) e excelente refúgio nos dias quentes ou com chuvas de verão (out–mar).';
  } else {
    bestSeason = isEn
      ? 'May to September (dry, mild season) offers the most reliable weather for touring the city.'
      : 'Maio a setembro (estação seca e temperaturas amenas) garante dias mais estáveis para passeios pela cidade.';
  }

  const count = place.userRatingCount ?? 0;
  const locale = isEn ? 'en-US' : 'pt-BR';
  const popularityNote =
    count >= 15000
      ? isEn
        ? `High-demand landmark (${count.toLocaleString(locale)} reviews)`
        : `Atração de alta procura (${count.toLocaleString(locale)} avaliações)`
      : count >= 2500
        ? isEn
          ? `Popular on weekends (${count.toLocaleString(locale)} reviews)`
          : `Bastante visitado aos fins de semana (${count.toLocaleString(locale)} avaliações)`
        : null;

  return {
    peakHours,
    quietWindow,
    bestSeason,
    popularityNote,
  };
}
