export const LOCALES = ["en", "es", "ru"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";
export const LOCALE_STORAGE_KEY = "lumina.locale";
export const FAVORITES_STORAGE_KEY = "lumina.favorites";
export const COOKIES_STORAGE_KEY = "lumina.cookiesAccepted";

export const isLocale = (value: string): value is Locale =>
  LOCALES.includes(value as Locale);
