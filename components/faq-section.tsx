"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

const faqKeys = ["q1", "q2", "q3"] as const;

export function FaqSection() {
  const t = useTranslations("faq");
  const [opened, setOpened] = useState<string | null>(faqKeys[0]);

  return (
    <section className="space-y-4 rounded-2xl border border-black/10 bg-white p-6">
      <h2 className="font-serif text-3xl text-[#111111]">{t("title")}</h2>
      <div className="space-y-3">
        {faqKeys.map((key) => {
          const isOpen = opened === key;

          return (
            <article key={key} className="rounded-xl border border-black/10 bg-[#F8F8F9]">
              <button
                type="button"
                onClick={() => setOpened(isOpen ? null : key)}
                className="flex w-full items-center justify-between gap-4 px-4 py-3 text-left"
              >
                <span className="font-medium text-[#111111]">{t(`${key}.question`)}</span>
                <span className="text-[#6B7280]">{isOpen ? "−" : "+"}</span>
              </button>
              {isOpen && <p className="px-4 pb-4 text-sm text-[#4B5563]">{t(`${key}.answer`)}</p>}
            </article>
          );
        })}
      </div>
    </section>
  );
}
