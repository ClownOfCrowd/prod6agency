import type { Locale } from "@/lib/i18n";

type MaybeLocalized = {
  en: string;
  es: string;
  ru: string;
};

export const pickLocalized = (value: MaybeLocalized, locale: Locale) => value[locale];
