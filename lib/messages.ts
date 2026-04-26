import type { AbstractIntlMessages } from "next-intl";

import en from "@/messages/en.json";
import es from "@/messages/es.json";
import ru from "@/messages/ru.json";
import type { Locale } from "@/lib/i18n";

export const messagesByLocale: Record<Locale, AbstractIntlMessages> = {
  en,
  es,
  ru,
};
