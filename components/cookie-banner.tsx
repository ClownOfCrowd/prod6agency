"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

import { COOKIES_STORAGE_KEY } from "@/lib/i18n";

export function CookieBanner() {
  const t = useTranslations("cookies");
  const [visible, setVisible] = useState(() => {
    if (typeof window === "undefined") {
      return false;
    }

    const accepted = localStorage.getItem(COOKIES_STORAGE_KEY);
    return !accepted;
  });

  const onAccept = () => {
    localStorage.setItem(COOKIES_STORAGE_KEY, "true");
    setVisible(false);
  };

  if (!visible) {
    return null;
  }

  return (
    <div className="fixed inset-x-4 bottom-4 z-50 rounded-2xl border border-black/10 bg-white p-5 shadow-xl sm:inset-x-auto sm:right-6 sm:w-[440px]">
      <p className="text-sm leading-relaxed text-[#4B5563]">{t("text")}</p>
      <button
        type="button"
        onClick={onAccept}
        className="mt-4 rounded-full bg-[#1F3A5F] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#172A45]"
      >
        {t("accept")}
      </button>
    </div>
  );
}
