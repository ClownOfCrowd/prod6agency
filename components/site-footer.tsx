"use client";

import { useTranslations } from "next-intl";

export function SiteFooter() {
  const tBrand = useTranslations("brand");
  const tFooter = useTranslations("footer");

  return (
    <footer className="mt-20 border-t border-black/5 bg-white/90">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 py-10 text-sm text-[#6B7280] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p>
          {new Date().getFullYear()} {tBrand("name")} · {tFooter("rights")}
        </p>
        <div className="flex items-center gap-6">
          <span>{tFooter("privacy")}</span>
          <span>{tFooter("terms")}</span>
        </div>
      </div>
    </footer>
  );
}
