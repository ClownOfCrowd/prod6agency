import { getRequestConfig } from "next-intl/server";

import { DEFAULT_LOCALE } from "@/lib/i18n";
import { messagesByLocale } from "@/lib/messages";

export default getRequestConfig(async () => ({
  locale: DEFAULT_LOCALE,
  messages: messagesByLocale[DEFAULT_LOCALE],
}));
