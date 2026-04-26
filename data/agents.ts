export type LocalizedString = {
  en: string;
  es: string;
  ru: string;
};

export type Agent = {
  id: string;
  name: string;
  role: LocalizedString;
  specialization: LocalizedString;
  experienceYears: number;
  phone: string;
  email: string;
  image: string;
  bio: LocalizedString;
  areas: LocalizedString[];
};

export const agents: Agent[] = [
  {
    id: "clara-vega",
    name: "Clara Vega",
    role: {
      en: "Head of Private Advisory",
      es: "Directora de Asesoría Privada",
      ru: "Руководитель приватного консалтинга",
    },
    specialization: {
      en: "Cross-border prime acquisitions",
      es: "Adquisiciones prime internacionales",
      ru: "Кросс-бордер сделки в премиум-сегменте",
    },
    experienceYears: 14,
    phone: "+1 212 555 0183",
    email: "clara@lumina-estates.com",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=900&q=80",
    bio: {
      en: "Clara structures discreet transactions for international families and founders relocating to global capital cities.",
      es: "Clara estructura transacciones discretas para familias internacionales y fundadores que se trasladan a capitales globales.",
      ru: "Клара структурирует конфиденциальные сделки для международных семей и основателей, переезжающих в мировые столицы.",
    },
    areas: [
      {
        en: "Prime Waterfront",
        es: "Frente al mar premium",
        ru: "Премиальная прибрежная недвижимость",
      },
      {
        en: "Architectural Villas",
        es: "Villas de autor",
        ru: "Архитектурные виллы",
      },
    ],
  },
  {
    id: "daniel-ross",
    name: "Daniel Ross",
    role: {
      en: "Director of Urban Investments",
      es: "Director de Inversiones Urbanas",
      ru: "Директор по городским инвестициям",
    },
    specialization: {
      en: "Income-focused urban assets",
      es: "Activos urbanos con enfoque en rentabilidad",
      ru: "Доходные городские активы",
    },
    experienceYears: 12,
    phone: "+1 646 555 0148",
    email: "daniel@lumina-estates.com",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=900&q=80",
    bio: {
      en: "Daniel advises institutional and private clients on high-yield mixed-use assets and off-market opportunities.",
      es: "Daniel asesora a clientes institucionales y privados en activos mixtos de alto rendimiento y oportunidades off-market.",
      ru: "Дэниел консультирует институциональных и частных клиентов по высокодоходным активам смешанного назначения и off-market возможностям.",
    },
    areas: [
      {
        en: "Design District",
        es: "Distrito de diseño",
        ru: "Дизайн-кварталы",
      },
      {
        en: "City Penthouses",
        es: "Áticos urbanos",
        ru: "Городские пентхаусы",
      },
    ],
  },
  {
    id: "sofia-ivanova",
    name: "Sofia Ivanova",
    role: {
      en: "Senior Residential Specialist",
      es: "Especialista Residencial Senior",
      ru: "Старший специалист по резиденциям",
    },
    specialization: {
      en: "Turnkey family residences",
      es: "Residencias familiares llave en mano",
      ru: "Семейные резиденции под ключ",
    },
    experienceYears: 10,
    phone: "+34 91 555 0192",
    email: "sofia@lumina-estates.com",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=900&q=80",
    bio: {
      en: "Sofia leads family office mandates for turnkey residences with curated interiors and concierge-grade services.",
      es: "Sofía lidera mandatos para family offices enfocados en residencias llave en mano con interiores curados y servicios de conserjería premium.",
      ru: "София ведет мандаты family office по резиденциям под ключ с кураторскими интерьерами и сервисом уровня concierge.",
    },
    areas: [
      {
        en: "Garden Residences",
        es: "Residencias con jardín",
        ru: "Резиденции с садом",
      },
      {
        en: "Historic Core",
        es: "Centro histórico",
        ru: "Исторический центр",
      },
    ],
  },
];
