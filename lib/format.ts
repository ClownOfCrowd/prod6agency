import type { Locale } from "@/lib/i18n";

const localeMap: Record<Locale, string> = {
  en: "en-US",
  es: "es-ES",
  ru: "ru-RU",
};

export const formatCurrency = (value: number, locale: Locale) =>
  new Intl.NumberFormat(localeMap[locale], {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);

export const formatNumber = (value: number, locale: Locale) =>
  new Intl.NumberFormat(localeMap[locale]).format(value);

export const formatArea = (value: number, locale: Locale) =>
  `${formatNumber(value, locale)} m2`;
