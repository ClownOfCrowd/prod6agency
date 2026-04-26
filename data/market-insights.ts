import type { LocalizedString } from "@/data/properties";

export type Insight = {
  id: string;
  metric: LocalizedString;
  value: string;
  change: LocalizedString;
};

export const marketInsights: Insight[] = [
  {
    id: "prime-growth",
    metric: {
      en: "Prime segment YoY",
      es: "Segmento prime interanual",
      ru: "Премиум-сегмент год к году",
    },
    value: "+8.4%",
    change: {
      en: "Strong demand in waterfront and low-density assets",
      es: "Demanda sólida en activos waterfront y de baja densidad",
      ru: "Сильный спрос на waterfront-объекты и низкоплотную застройку",
    },
  },
  {
    id: "avg-time",
    metric: {
      en: "Average time to close",
      es: "Tiempo medio de cierre",
      ru: "Средний срок закрытия сделки",
    },
    value: "31 days",
    change: {
      en: "-12 days versus previous year with pre-qualified buyers",
      es: "-12 días frente al año anterior con compradores pre-calificados",
      ru: "-12 дней к прошлому году при pre-qualified покупателях",
    },
  },
  {
    id: "investor-share",
    metric: {
      en: "International buyer share",
      es: "Cuota de comprador internacional",
      ru: "Доля международных покупателей",
    },
    value: "44%",
    change: {
      en: "Rising allocations from family offices and tech founders",
      es: "Crecen las asignaciones de family offices y fundadores tech",
      ru: "Растут аллокации со стороны family office и tech-основателей",
    },
  },
];
