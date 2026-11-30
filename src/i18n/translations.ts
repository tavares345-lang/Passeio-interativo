import type {AppLanguage, TourCategoryId, TransportHostProfile} from '../types/tour';

export const DEFAULT_TRANSPORT_HOST_BY_LANG: Record<
  AppLanguage,
  TransportHostProfile
> = {
  pt: {
    organizationName: 'Minas Transfer & Receptivo Executivo',
    driverName: 'Motorista Particular Credenciado',
    serviceTagline:
      'Traslados privativos, city tour e rotas históricas por Minas Gerais',
    shortBio:
      'Olá! Conduzimos seu passeio por Belo Horizonte e pelas cidades históricas de Minas Gerais com conforto, pontualidade e roteiro personalizado.',
    tourPrompt:
      'Aproveite o trajeto para usar este passeio interativo: explore os pontos turísticos no mapa e em 360°, confira dicas de viagem e escolha suas próximas paradas.',
  },
  en: {
    organizationName: 'Minas Transfer & Executive Tours',
    driverName: 'Licensed Private Chauffeur',
    serviceTagline:
      'Private transfers, city tours & historic routes across Minas Gerais',
    shortBio:
      'Welcome! We provide comfortable, punctual private transportation through Belo Horizonte and the historic towns of Minas Gerais with tailored itineraries.',
    tourPrompt:
      'Make the most of your ride with this interactive tour: explore landmarks on the map and in 360°, check travel tips, and pick your next stops.',
  },
};

export interface UiCopy {
  appTitle: string;
  sidebarSubtitle: string;
  categoryLabels: Record<TourCategoryId, string>;
  searchPlaceholder: string;
  searchAriaLabel: string;
  clearSearchAria: string;
  loadingPlaces: string;
  loadError: string;
  retry: string;
  emptyCategory: string;
  collapseSidebar: string;
  showGuide: string;
  aboutTransport: string;
  stopLabel: string;
  closeDetailsAria: string;
  openNow: string;
  closedNow: string;
  openingHours: string;
  travelTipsTitle: string;
  reviewsShort: string;
  peakHoursLabel: string;
  quietWindowLabel: string;
  bestSeasonLabel: string;
  routeTitle: string;
  byCar: string;
  routeUnavailable: string;
  routeError: string;
  orbit360: string;
  streetView360: string;
  backToMap: string;
  computeRoute: string;
  prevStopAria: string;
  nextStopAria: string;
  guidedTour: string;
  pauseTour: string;
  presets: {
    aerial: string;
    cinematic: string;
    close: string;
  };
  hybrid: string;
  satellite: string;
  aerialMap: string;
  view360: string;
  view2D: string;
  view3D: string;
  cinemaMode: string;
  telemetryHeading: string;
  telemetryTilt: string;
  telemetryRange: string;
  preparingFlight: string;
  preparingSubtext: string;
  reloadLandmarks: string;
  webglNotice: string;
  close: string;
  missingKeyTitle: string;
  missingKeyIntro: string;
  missingKeyStep1: string;
  missingKeyStep2: string;
  missingKeyStep3: string;
  streetViewUnavailableTitle: string;
  streetViewUnavailableBody: (name: string) => string;
  backToAerialMap: string;
  hostDialogAria: string;
  hostEyebrow: string;
  hostEditTitle: string;
  hostCloseAria: string;
  hostFieldOrg: string;
  hostFieldDriver: string;
  hostFieldTagline: string;
  hostFieldBio: string;
  hostFieldPrompt: string;
  hostResetDefault: string;
  cancel: string;
  save: string;
  exploreTourCta: string;
  defaultPlaceName: string;
  defaultAddress: string;
  languageToggleAria: string;
}

export const UI_COPY: Record<AppLanguage, UiCopy> = {
  pt: {
    appTitle: 'Belo Horizonte 3D',
    sidebarSubtitle: 'Passeio aéreo interativo · Minas Gerais',
    categoryLabels: {
      highlights: 'Destaques',
      architecture: 'Cultura',
      nature: 'Natureza',
      gastronomy: 'Sabores',
      gastronomia: 'Gastronomia',
      historic_cities: 'Cidades Históricas',
    },
    searchPlaceholder: 'Buscar lugar em Belo Horizonte...',
    searchAriaLabel: 'Buscar lugar em Belo Horizonte',
    clearSearchAria: 'Limpar busca',
    loadingPlaces: 'Carregando pontos turísticos...',
    loadError:
      'Não foi possível carregar os pontos turísticos agora. Tente novamente.',
    retry: 'Tentar novamente',
    emptyCategory: 'Nenhum local encontrado para esta categoria.',
    collapseSidebar: 'Ocultar guia',
    showGuide: 'Mostrar Guia',
    aboutTransport: 'Apresentação',
    stopLabel: 'Parada',
    closeDetailsAria: 'Fechar detalhes do local',
    openNow: 'Aberto agora',
    closedNow: 'Fechado no momento',
    openingHours: 'Horários de funcionamento',
    travelTipsTitle: 'Dicas de Viagem',
    reviewsShort: 'aval.',
    peakHoursLabel: 'Horários de pico',
    quietWindowLabel: 'Horário mais tranquilo',
    bestSeasonLabel: 'Melhor época para visitar',
    routeTitle: 'Trajeto',
    byCar: 'de carro',
    routeUnavailable: 'Não foi possível calcular o trajeto entre os pontos.',
    routeError: 'Não foi possível calcular a rota. Tente novamente.',
    orbit360: 'Orbitar 360°',
    streetView360: 'Street View 360°',
    backToMap: 'Voltar ao mapa',
    computeRoute: 'Traçar rota',
    prevStopAria: 'Parada anterior',
    nextStopAria: 'Próxima parada',
    guidedTour: 'Passeio guiado',
    pauseTour: 'Pausar passeio',
    presets: {
      aerial: 'Panorâmica',
      cinematic: 'Voo Médio',
      close: 'Aproximada',
    },
    hybrid: 'Híbrido',
    satellite: 'Satélite',
    aerialMap: 'Mapa Aéreo',
    view360: 'Visão 360°',
    view2D: 'Ver 2D',
    view3D: 'Ver 3D',
    cinemaMode: 'Modo Cinema',
    telemetryHeading: 'Rumo',
    telemetryTilt: 'Inclinação',
    telemetryRange: 'Alcance',
    preparingFlight: 'Preparando o passeio por Belo Horizonte',
    preparingSubtext: 'Carregando pontos turísticos e visualização do mapa...',
    reloadLandmarks: 'Recarregar pontos turísticos',
    webglNotice:
      'Relevo 3D requer aceleração WebGL2 por hardware. Exibindo mapa aéreo e Street View 360°.',
    close: 'Fechar',
    missingKeyTitle: 'Chave da Google Maps Platform não configurada',
    missingKeyIntro:
      'Configure a variável de ambiente VITE_GOOGLE_MAPS_API_KEY para carregar o passeio 3D por Belo Horizonte.',
    missingKeyStep1:
      'No painel da hospedagem (ex.: Vercel), abra Settings → Environment Variables.',
    missingKeyStep2:
      'Adicione VITE_GOOGLE_MAPS_API_KEY com a sua chave da Google Cloud.',
    missingKeyStep3:
      'Execute um novo Redeploy para o Vite incluir a variável no build.',
    streetViewUnavailableTitle: 'Street View 360° indisponível neste ponto',
    streetViewUnavailableBody: (name: string) =>
      `Não há imagens panorâmicas de rua exatamente nas coordenadas de ${name}.`,
    backToAerialMap: 'Voltar ao mapa aéreo',
    hostDialogAria: 'Apresentação do transporte turístico',
    hostEyebrow: 'Seu transporte turístico',
    hostEditTitle: 'Personalizar apresentação',
    hostCloseAria: 'Fechar apresentação',
    hostFieldOrg: 'Empresa ou serviço',
    hostFieldDriver: 'Motorista / Responsável',
    hostFieldTagline: 'Especialidade',
    hostFieldBio: 'Apresentação curta',
    hostFieldPrompt: 'Convite para o passeio interativo',
    hostResetDefault: 'Padrão',
    cancel: 'Cancelar',
    save: 'Salvar apresentação',
    exploreTourCta: 'Explorar passeio interativo',
    defaultPlaceName: 'Local em Minas Gerais',
    defaultAddress: 'Minas Gerais, Brasil',
    languageToggleAria: 'Selecionar idioma (Português ou Inglês)',
  },
  en: {
    appTitle: 'Belo Horizonte 3D',
    sidebarSubtitle: 'Interactive aerial tour · Minas Gerais',
    categoryLabels: {
      highlights: 'Highlights',
      architecture: 'Culture',
      nature: 'Nature',
      gastronomy: 'Flavors',
      gastronomia: 'Dining & Cafés',
      historic_cities: 'Historic Cities',
    },
    searchPlaceholder: 'Search places in Belo Horizonte...',
    searchAriaLabel: 'Search places in Belo Horizonte',
    clearSearchAria: 'Clear search',
    loadingPlaces: 'Loading landmarks...',
    loadError: 'Could not load landmarks right now. Please try again.',
    retry: 'Try again',
    emptyCategory: 'No places found for this category.',
    collapseSidebar: 'Hide guide',
    showGuide: 'Show Guide',
    aboutTransport: 'About',
    stopLabel: 'Stop',
    closeDetailsAria: 'Close place details',
    openNow: 'Open now',
    closedNow: 'Closed now',
    openingHours: 'Opening hours',
    travelTipsTitle: 'Travel Tips',
    reviewsShort: 'reviews',
    peakHoursLabel: 'Peak hours',
    quietWindowLabel: 'Quietest time',
    bestSeasonLabel: 'Best season to visit',
    routeTitle: 'Route',
    byCar: 'by car',
    routeUnavailable: 'Could not calculate a route between these stops.',
    routeError: 'Could not compute the route. Please try again.',
    orbit360: '360° Orbit',
    streetView360: '360° Street View',
    backToMap: 'Back to map',
    computeRoute: 'Get route',
    prevStopAria: 'Previous stop',
    nextStopAria: 'Next stop',
    guidedTour: 'Guided tour',
    pauseTour: 'Pause tour',
    presets: {
      aerial: 'Aerial',
      cinematic: 'Medium',
      close: 'Close-up',
    },
    hybrid: 'Hybrid',
    satellite: 'Satellite',
    aerialMap: 'Aerial Map',
    view360: '360° View',
    view2D: '2D View',
    view3D: '3D View',
    cinemaMode: 'Cinema Mode',
    telemetryHeading: 'Heading',
    telemetryTilt: 'Tilt',
    telemetryRange: 'Range',
    preparingFlight: 'Preparing your Belo Horizonte tour',
    preparingSubtext: 'Loading landmarks and interactive map layers...',
    reloadLandmarks: 'Reload landmarks',
    webglNotice:
      'Photorealistic 3D requires hardware WebGL2 acceleration. Showing aerial map & 360° Street View.',
    close: 'Close',
    missingKeyTitle: 'Google Maps Platform API key not configured',
    missingKeyIntro:
      'Set the VITE_GOOGLE_MAPS_API_KEY environment variable to load the interactive Belo Horizonte tour.',
    missingKeyStep1:
      'In your hosting dashboard (e.g. Vercel), open Settings → Environment Variables.',
    missingKeyStep2:
      'Add VITE_GOOGLE_MAPS_API_KEY with your Google Cloud API key.',
    missingKeyStep3:
      'Trigger a new Redeploy so Vite bundles the variable into the build.',
    streetViewUnavailableTitle: '360° Street View unavailable at this spot',
    streetViewUnavailableBody: (name: string) =>
      `No street-level panoramic imagery is available right at ${name}.`,
    backToAerialMap: 'Back to aerial map',
    hostDialogAria: 'Transport provider introduction',
    hostEyebrow: 'Your private transport',
    hostEditTitle: 'Customize introduction',
    hostCloseAria: 'Close introduction',
    hostFieldOrg: 'Company or service',
    hostFieldDriver: 'Driver / Host',
    hostFieldTagline: 'Specialty',
    hostFieldBio: 'Short introduction',
    hostFieldPrompt: 'Interactive tour invitation',
    hostResetDefault: 'Reset',
    cancel: 'Cancel',
    save: 'Save introduction',
    exploreTourCta: 'Start interactive tour',
    defaultPlaceName: 'Place in Minas Gerais',
    defaultAddress: 'Minas Gerais, Brazil',
    languageToggleAria: 'Select language (Portuguese or English)',
  },
};
