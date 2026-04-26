import { agents } from "@/data/agents";

export type LocalizedString = {
  en: string;
  es: string;
  ru: string;
};

export type PropertyType = "penthouse" | "villa" | "apartment" | "townhouse";

export type Property = {
  id: string;
  title: LocalizedString;
  location: string;
  locationDescription: LocalizedString;
  type: PropertyType;
  priceUsd: number;
  bedrooms: number;
  rooms: number;
  sizeSqm: number;
  year: number;
  description: LocalizedString;
  highlights: LocalizedString[];
  imageCover: string;
  gallery: string[];
  agentId: string;
};

export const propertyTypes: PropertyType[] = [
  "penthouse",
  "villa",
  "apartment",
  "townhouse",
];

export const properties: Property[] = [
  {
    id: "harbor-light-penthouse",
    title: {
      en: "Harbor Light Penthouse",
      es: "Ático Harbor Light",
      ru: "Пентхаус Harbor Light",
    },
    location: "Barcelona, Spain",
    locationDescription: {
      en: "Set above the marina with direct access to private berths, Michelin dining, and a curated arts district.",
      es: "Ubicado sobre la marina con acceso directo a amarres privados, restaurantes Michelin y un distrito artístico curado.",
      ru: "Расположен над мариной с прямым доступом к частным причалам, ресторанам Michelin и арт-кварталу.",
    },
    type: "penthouse",
    priceUsd: 4850000,
    bedrooms: 4,
    rooms: 7,
    sizeSqm: 420,
    year: 2022,
    description: {
      en: "A full-floor residence with panoramic sea views, private elevator arrival, and a hospitality-grade kitchen by Molteni.",
      es: "Residencia de planta completa con vistas panorámicas al mar, llegada privada por ascensor y cocina de nivel hospitality de Molteni.",
      ru: "Резиденция на весь этаж с панорамным видом на море, приватным лифтовым входом и кухней Molteni уровня hospitality.",
    },
    highlights: [
      {
        en: "360-degree skyline and water views",
        es: "Vistas 360° al skyline y al mar",
        ru: "Круговой обзор на море и skyline",
      },
      {
        en: "Private rooftop pool and lounge",
        es: "Piscina y lounge privados en azotea",
        ru: "Приватный rooftop бассейн и lounge",
      },
      {
        en: "Smart climate and lighting automation",
        es: "Automatización inteligente de clima e iluminación",
        ru: "Интеллектуальная автоматизация климата и света",
      },
    ],
    imageCover:
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1400&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1493666438817-866a91353ca9?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=80",
    ],
    agentId: agents[0].id,
  },
  {
    id: "cypress-hills-villa",
    title: {
      en: "Cypress Hills Villa",
      es: "Villa Cypress Hills",
      ru: "Вилла Cypress Hills",
    },
    location: "Marbella, Spain",
    locationDescription: {
      en: "A secure hillside enclave with sea horizon views, championship golf, and effortless airport access.",
      es: "Un enclave seguro en la colina con vistas al horizonte del mar, golf de campeonato y acceso ágil al aeropuerto.",
      ru: "Закрытый холмовой анклав с видом на морской горизонт, чемпионским гольфом и быстрым доступом к аэропорту.",
    },
    type: "villa",
    priceUsd: 6350000,
    bedrooms: 5,
    rooms: 9,
    sizeSqm: 610,
    year: 2021,
    description: {
      en: "A sculpted contemporary villa centered around a travertine courtyard, wellness wing, and sunset terraces.",
      es: "Villa contemporánea esculpida en torno a un patio de travertino, ala wellness y terrazas para el atardecer.",
      ru: "Современная вилла с травертиновым патио, wellness-крылом и террасами для закатных вечеров.",
    },
    highlights: [
      {
        en: "Infinity pool with integrated spa",
        es: "Piscina infinity con spa integrado",
        ru: "Infinity-бассейн со spa-зоной",
      },
      {
        en: "Cinema room and wine gallery",
        es: "Sala de cine y galería de vinos",
        ru: "Кинозал и винная галерея",
      },
      {
        en: "Discreet staff and service access",
        es: "Accesos discretos para personal y servicio",
        ru: "Дискретные сервисные входы для персонала",
      },
    ],
    imageCover:
      "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1400&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600566753051-f0b7ed31be65?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb3?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600210491369-e753d80a41f3?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&w=1600&q=80",
    ],
    agentId: agents[1].id,
  },
  {
    id: "riverline-residence",
    title: {
      en: "Riverline Residence",
      es: "Residencia Riverline",
      ru: "Резиденция Riverline",
    },
    location: "London, UK",
    locationDescription: {
      en: "Overlooking a tranquil river bend, steps from private members clubs and flagship cultural venues.",
      es: "Con vistas a una curva tranquila del río, a pasos de clubs privados y espacios culturales emblemáticos.",
      ru: "С видом на спокойный изгиб реки, в нескольких шагах от private members clubs и ключевых культурных площадок.",
    },
    type: "apartment",
    priceUsd: 3290000,
    bedrooms: 3,
    rooms: 6,
    sizeSqm: 265,
    year: 2020,
    description: {
      en: "A refined apartment with warm oak detailing, integrated home office, and bespoke acoustic treatments.",
      es: "Apartamento refinado con detalles en roble, home office integrado y tratamiento acústico a medida.",
      ru: "Изысканные апартаменты с отделкой из дуба, интегрированным home office и индивидуальной акустикой.",
    },
    highlights: [
      {
        en: "Private concierge and valet",
        es: "Conserjería y valet privados",
        ru: "Приватный concierge и valet",
      },
      {
        en: "River-facing winter garden",
        es: "Jardín de invierno frente al río",
        ru: "Зимний сад с видом на реку",
      },
      {
        en: "Club-grade fitness suite",
        es: "Fitness suite de nivel club",
        ru: "Фитнес-зона клубного уровня",
      },
    ],
    imageCover:
      "https://images.unsplash.com/photo-1502672023488-70e25813eb80?auto=format&fit=crop&w=1400&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1515263487990-61b07816b324?auto=format&fit=crop&w=1600&q=80",
    ],
    agentId: agents[2].id,
  },
  {
    id: "atelier-townhouse",
    title: {
      en: "Atelier Townhouse",
      es: "Townhouse Atelier",
      ru: "Таунхаус Atelier",
    },
    location: "Madrid, Spain",
    locationDescription: {
      en: "Inside an elegant district known for galleries, haute fashion showrooms, and chef-led private dining.",
      es: "En un distrito elegante reconocido por galerías, showrooms de alta moda y dining privado de chefs.",
      ru: "В элегантном районе с галереями, showrooms высокой моды и авторскими приватными dining-концепциями.",
    },
    type: "townhouse",
    priceUsd: 4120000,
    bedrooms: 4,
    rooms: 8,
    sizeSqm: 380,
    year: 2019,
    description: {
      en: "A design-led townhouse blending restored heritage architecture with contemporary materials and art-ready walls.",
      es: "Townhouse de diseño que combina arquitectura patrimonial restaurada con materiales contemporáneos y muros listos para arte.",
      ru: "Дизайнерский таунхаус, сочетающий восстановленную историческую архитектуру с современными материалами и стенами для коллекции искусства.",
    },
    highlights: [
      {
        en: "Double-height salon with skylight",
        es: "Salón de doble altura con lucernario",
        ru: "Двусветный салон с верхним светом",
      },
      {
        en: "Outdoor kitchen and dining courtyard",
        es: "Cocina exterior y patio-comedor",
        ru: "Летняя кухня и патио-столовая",
      },
      {
        en: "Private garage with EV charging",
        es: "Garaje privado con carga EV",
        ru: "Приватный гараж с зарядкой EV",
      },
    ],
    imageCover:
      "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=1400&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1600&q=80",
    ],
    agentId: agents[0].id,
  },
  {
    id: "north-bay-villa",
    title: {
      en: "North Bay Villa",
      es: "Villa North Bay",
      ru: "Вилла North Bay",
    },
    location: "Miami, USA",
    locationDescription: {
      en: "A private waterfront address minutes from design fairs, yacht clubs, and global culinary destinations.",
      es: "Dirección privada frente al agua a minutos de ferias de diseño, clubes náuticos y destinos gastronómicos globales.",
      ru: "Приватный waterfront-адрес в минутах от дизайн-ярмарок, яхт-клубов и гастрономических направлений мирового уровня.",
    },
    type: "villa",
    priceUsd: 7850000,
    bedrooms: 6,
    rooms: 11,
    sizeSqm: 760,
    year: 2023,
    description: {
      en: "A signature home with dock frontage, gallery corridors, and expansive indoor-outdoor entertaining zones.",
      es: "Residencia de firma con frente de muelle, corredores tipo galería y amplias zonas de entretenimiento indoor-outdoor.",
      ru: "Авторская резиденция с причалом, галерейными коридорами и широкими indoor-outdoor зонами для приема гостей.",
    },
    highlights: [
      {
        en: "Private dock for a 70ft yacht",
        es: "Muelle privado para yate de 70ft",
        ru: "Приватный причал для яхты 70ft",
      },
      {
        en: "Chef kitchen + secondary prep kitchen",
        es: "Cocina de chef + cocina de preparación",
        ru: "Кухня chef-уровня + сервисная prep-кухня",
      },
      {
        en: "Resort-grade landscaping",
        es: "Paisajismo de nivel resort",
        ru: "Ландшафт уровня resort",
      },
    ],
    imageCover:
      "https://images.unsplash.com/photo-1600047509782-20d39509f26d?auto=format&fit=crop&w=1400&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80",
    ],
    agentId: agents[1].id,
  },
  {
    id: "glassline-penthouse",
    title: {
      en: "Glassline Penthouse",
      es: "Ático Glassline",
      ru: "Пентхаус Glassline",
    },
    location: "New York, USA",
    locationDescription: {
      en: "In a landmark tower within walking distance to private clubs, galleries, and globally recognized retail.",
      es: "En una torre emblemática a distancia caminable de clubs privados, galerías y retail de reconocimiento global.",
      ru: "В знаковой башне в шаговой доступности от private clubs, галерей и международного премиального retail.",
    },
    type: "penthouse",
    priceUsd: 9150000,
    bedrooms: 4,
    rooms: 8,
    sizeSqm: 510,
    year: 2024,
    description: {
      en: "A sky residence with floor-to-ceiling glazing, custom library, and hospitality-inspired entertaining flow.",
      es: "Residencia en altura con acristalamiento de suelo a techo, biblioteca personalizada y flujo de entretenimiento inspirado en hospitality.",
      ru: "Небесная резиденция с панорамным остеклением, индивидуальной библиотекой и планировкой для приема гостей в духе hospitality.",
    },
    highlights: [
      {
        en: "Private elevator lobby",
        es: "Lobby privado de ascensor",
        ru: "Приватный лифтовой холл",
      },
      {
        en: "Integrated art lighting scenes",
        es: "Escenas de iluminación para arte integradas",
        ru: "Интегрированные световые сцены для искусства",
      },
      {
        en: "Members lounge access",
        es: "Acceso a members lounge",
        ru: "Доступ в members lounge",
      },
    ],
    imageCover:
      "https://images.unsplash.com/photo-1600047509358-9dc75507daeb?auto=format&fit=crop&w=1400&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600047509358-9dc75507daeb?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600047509782-20d39509f26d?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1600047509408-7f99b93e5a1f?auto=format&fit=crop&w=1600&q=80",
    ],
    agentId: agents[2].id,
  },
  {
    id: "eden-square-apartment",
    title: {
      en: "Eden Square Apartment",
      es: "Apartamento Eden Square",
      ru: "Апартаменты Eden Square",
    },
    location: "Lisbon, Portugal",
    locationDescription: {
      en: "A walkable central district with heritage facades, ocean light, and a rapidly growing innovation corridor.",
      es: "Distrito central y caminable con fachadas históricas, luz oceánica y un corredor de innovación en fuerte crecimiento.",
      ru: "Пешеходный центральный район с историческими фасадами, океанским светом и быстро растущим инновационным коридором.",
    },
    type: "apartment",
    priceUsd: 2190000,
    bedrooms: 3,
    rooms: 5,
    sizeSqm: 210,
    year: 2018,
    description: {
      en: "A calm, light-filled home balancing original stonework with contemporary Scandinavian joinery.",
      es: "Hogar sereno y lleno de luz que equilibra piedra original con carpintería escandinava contemporánea.",
      ru: "Спокойный светлый дом, где оригинальная каменная кладка сочетается с современной скандинавской столяркой.",
    },
    highlights: [
      {
        en: "Library nook with built-in shelving",
        es: "Rincón de biblioteca con estanterías integradas",
        ru: "Ниша-библиотека со встроенными стеллажами",
      },
      {
        en: "Quiet courtyard orientation",
        es: "Orientación a patio tranquilo",
        ru: "Ориентация на тихий внутренний двор",
      },
      {
        en: "Integrated air purification",
        es: "Purificación de aire integrada",
        ru: "Интегрированная очистка воздуха",
      },
    ],
    imageCover:
      "https://images.unsplash.com/photo-1505693314120-0d443867891c?auto=format&fit=crop&w=1400&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1505693314120-0d443867891c?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1493666438817-866a91353ca9?auto=format&fit=crop&w=1600&q=80",
    ],
    agentId: agents[0].id,
  },
  {
    id: "ochre-gardens-townhouse",
    title: {
      en: "Ochre Gardens Townhouse",
      es: "Townhouse Ochre Gardens",
      ru: "Таунхаус Ochre Gardens",
    },
    location: "Paris, France",
    locationDescription: {
      en: "A rare low-rise address near embassies and couture houses, balancing privacy with city access.",
      es: "Dirección low-rise poco común cerca de embajadas y casas de alta costura, combinando privacidad con acceso urbano.",
      ru: "Редкий low-rise адрес рядом с посольствами и домами haute couture, сочетающий приватность и доступ к центру.",
    },
    type: "townhouse",
    priceUsd: 5480000,
    bedrooms: 5,
    rooms: 9,
    sizeSqm: 470,
    year: 2017,
    description: {
      en: "A quietly luxurious townhouse with patinated brass details, a winter conservatory, and tailored lighting.",
      es: "Townhouse de lujo discreto con detalles en latón patinado, conservatorio de invierno e iluminación a medida.",
      ru: "Таунхаус с тихой роскошью: патинированная латунь, зимний консерваторий и сценарное освещение.",
    },
    highlights: [
      {
        en: "Private landscaped courtyard",
        es: "Patio privado ajardinado",
        ru: "Приватный озелененный двор",
      },
      {
        en: "Primary suite across full floor",
        es: "Suite principal en planta completa",
        ru: "Основной master-сьют на весь этаж",
      },
      {
        en: "Bespoke millwork throughout",
        es: "Carpintería a medida en todo el inmueble",
        ru: "Индивидуальная столярка по всему дому",
      },
    ],
    imageCover:
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1400&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1502672023488-70e25813eb80?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1515263487990-61b07816b324?auto=format&fit=crop&w=1600&q=80",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1600&q=80",
    ],
    agentId: agents[1].id,
  },
];
