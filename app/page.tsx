"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";

import { MarketInsights } from "@/components/market-insights";
import { PropertyCard } from "@/components/property-card";
import {
  PropertySearch,
  useSearchProperties,
  type SearchInput,
} from "@/components/property-search";
import { Reveal } from "@/components/reveal";
import { Testimonials } from "@/components/testimonials";
import { TrustElements } from "@/components/trust-elements";
import { properties } from "@/data/properties";

export default function Home() {
  const t = useTranslations("home");
  const tCommon = useTranslations("common");
  const [search, setSearch] = useState<SearchInput>({
    location: "",
    maxPrice: null,
    type: "all",
  });

  const filtered = useSearchProperties(properties, search);
  const featured = useMemo(() => (filtered.length ? filtered : properties).slice(0, 3), [filtered]);

  return (
    <div className="space-y-16 pb-10 lg:space-y-20">
      <Reveal>
        <section className="rounded-3xl border border-black/10 bg-white p-7 sm:p-10 lg:p-14">
          <p className="text-xs uppercase tracking-[0.24em] text-[#1F3A5F]">{t("eyebrow")}</p>
          <h1 className="mt-3 max-w-4xl font-serif text-5xl leading-[0.92] text-[#111111] sm:text-6xl lg:text-7xl">
            {t("title")}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#6B7280] sm:text-lg">{t("subtitle")}</p>

          <div className="mt-10">
            <PropertySearch onSearch={setSearch} />
          </div>
        </section>
      </Reveal>

      <TrustElements />

      <section className="space-y-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-serif text-4xl leading-tight text-[#111111]">{t("featured")}</h2>
            <p className="mt-2 text-[#6B7280]">{t("featuredSubtitle")}</p>
          </div>
          <Link href="/listings" className="text-sm font-semibold text-[#1F3A5F] transition hover:text-[#172A45]">
            {tCommon("exploreListings")}
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {featured.map((property, index) => (
            <Reveal key={property.id} delay={index * 0.06}>
              <PropertyCard property={property} />
            </Reveal>
          ))}
        </div>
      </section>

      <MarketInsights />
      <Testimonials />

      <section className="rounded-3xl bg-[#1B2430] p-7 text-white sm:p-10 lg:p-14">
        <h3 className="font-serif text-4xl leading-tight">{t("ctaTitle")}</h3>
        <p className="mt-4 max-w-2xl text-[#D5DBE4]">{t("ctaText")}</p>
        <Link
          href="/contact"
          className="mt-7 inline-flex rounded-full bg-[#C9B8A6] px-6 py-3 font-semibold text-[#1B2430] transition hover:bg-[#D4C4B4]"
        >
          {t("ctaButton")}
        </Link>
      </section>
    </div>
  );
}
