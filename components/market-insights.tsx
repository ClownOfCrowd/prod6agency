"use client";

import { useTranslations } from "next-intl";

import { Reveal } from "@/components/reveal";
import { useLocaleContext } from "@/components/locale-provider";
import { marketInsights } from "@/data/market-insights";
import { pickLocalized } from "@/lib/localized";

export function MarketInsights() {
  const t = useTranslations("home");
  const { locale } = useLocaleContext();

  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <h2 className="font-serif text-4xl text-[#111111]">{t("insights")}</h2>
        <p className="max-w-2xl text-[#6B7280]">{t("insightsSubtitle")}</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {marketInsights.map((insight, index) => (
          <Reveal key={insight.id} delay={0.05 * index}>
            <article className="rounded-2xl border border-black/10 bg-white p-5">
              <p className="text-sm text-[#6B7280]">{pickLocalized(insight.metric, locale)}</p>
              <p className="mt-3 font-serif text-4xl text-[#111111]">{insight.value}</p>
              <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">{pickLocalized(insight.change, locale)}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
