"use client";

import { useTranslations } from "next-intl";

import { MarketInsights } from "@/components/market-insights";
import { TrustElements } from "@/components/trust-elements";

const stats = [
  { value: "$2.1B+", key: "stats1" },
  { value: "7.6%", key: "stats2" },
  { value: "91%", key: "stats3" },
] as const;

export default function AboutPage() {
  const t = useTranslations("about");

  return (
    <section className="space-y-14">
      <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
        <div className="space-y-5">
          <h1 className="font-serif text-5xl leading-[0.95] text-[#111111] md:text-6xl">{t("title")}</h1>
          <p className="text-lg text-[#6B7280]">{t("subtitle")}</p>
          <p className="leading-relaxed text-[#4B5563]">{t("p1")}</p>
          <p className="leading-relaxed text-[#4B5563]">{t("p2")}</p>
          <p className="leading-relaxed text-[#4B5563]">{t("p3")}</p>
          <p className="leading-relaxed text-[#4B5563]">{t("p4")}</p>
          <p className="leading-relaxed text-[#4B5563]">{t("p5")}</p>
        </div>
        <div className="grid gap-3">
          {stats.map((item, index) => (
            <article key={item.key} className={`rounded-2xl border border-black/10 p-5 ${index === 1 ? "bg-[#1F3A5F] text-white" : "bg-white"}`}>
              <p className="font-serif text-3xl">{item.value}</p>
              <p className={`mt-1 text-sm ${index === 1 ? "text-[#D5DBE4]" : "text-[#6B7280]"}`}>{t(item.key)}</p>
            </article>
          ))}
        </div>
      </div>

      <TrustElements />
      <MarketInsights />
    </section>
  );
}
