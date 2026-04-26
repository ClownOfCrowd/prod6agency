"use client";

import { useTranslations } from "next-intl";

import { useLocaleContext } from "@/components/locale-provider";
import { LOCALES, type Locale } from "@/lib/i18n";

const localeLabel: Record<Locale, string> = {
  en: "EN",
  es: "ES",
  ru: "RU",
};

export function LanguageSwitcher() {
  const t = useTranslations("common");
  const { locale, setLocale } = useLocaleContext();

  return (
    <div className="flex items-center gap-1 rounded-full border border-black/10 bg-white p-1.5">
      <span className="sr-only">{t("language")}</span>
      {LOCALES.map((entry) => (
        <button
          key={entry}
          type="button"
          onClick={() => setLocale(entry)}
          className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
            locale === entry
              ? "bg-[#1F3A5F] text-white"
              : "text-[#6B7280] hover:bg-[#F2F3F5]"
          }`}
          aria-pressed={locale === entry}
        >
          {localeLabel[entry]}
        </button>
      ))}
    </div>
  );
}
