"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useTranslations } from "next-intl";

import { useLocaleContext } from "@/components/locale-provider";
import { LuxuryImage } from "@/components/luxury-image";
import { properties } from "@/data/properties";
import { agents } from "@/data/agents";
import { formatArea, formatCurrency } from "@/lib/format";
import { pickLocalized } from "@/lib/localized";

export default function PropertyDetailPage() {
  const t = useTranslations("property");
  const tCommon = useTranslations("common");
  const { locale } = useLocaleContext();
  const params = useParams<{ id: string }>();

  const property = properties.find((item) => item.id === params.id);

  if (!property) {
    return (
      <section className="rounded-2xl border border-black/10 bg-white p-8">
        <p className="text-neutral-700">Property not found.</p>
        <Link href="/listings" className="mt-4 inline-flex text-[#1F3A5F]">
          {tCommon("backToListings")}
        </Link>
      </section>
    );
  }

  const assignedAgent = agents.find((agent) => agent.id === property.agentId);

  return (
    <section className="space-y-10">
      <Link href="/listings" className="inline-flex text-sm text-[#1F3A5F] transition hover:text-[#172A45]">
        {tCommon("backToListings")}
      </Link>

      <div className="space-y-3">
        <h1 className="font-serif text-5xl leading-[0.95] text-[#111111] md:text-6xl">
          {pickLocalized(property.title, locale)}
        </h1>
        <p className="text-[#6B7280]">{property.location}</p>
        <p className="text-3xl font-semibold text-[#111111]">
          {formatCurrency(property.priceUsd, locale)}
        </p>
      </div>

      <section className="grid gap-4 md:grid-cols-[2fr_1fr]">
        <div className="relative h-[320px] overflow-hidden rounded-2xl md:h-[520px]">
          <LuxuryImage
            src={property.gallery[0]}
            alt={pickLocalized(property.title, locale)}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 66vw"
            priority
          />
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-1">
          {property.gallery.slice(1).map((photo) => (
            <div key={photo} className="relative h-36 overflow-hidden rounded-2xl md:h-[164px]">
              <LuxuryImage
                src={photo}
                alt={pickLocalized(property.title, locale)}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 50vw, 33vw"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
        <div className="space-y-7">
          <div>
            <h2 className="font-serif text-3xl text-[#111111]">{t("overview")}</h2>
            <p className="mt-3 leading-relaxed text-[#4B5563]">
              {pickLocalized(property.description, locale)}
            </p>
          </div>

          <div>
            <h3 className="font-serif text-3xl text-[#111111]">{t("highlights")}</h3>
            <ul className="mt-3 space-y-2 text-[#4B5563]">
              {property.highlights.map((highlight) => (
                <li key={highlight.en}>• {pickLocalized(highlight, locale)}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-3xl text-[#111111]">
              {t("locationDescription")}
            </h3>
            <p className="mt-3 leading-relaxed text-[#4B5563]">
              {pickLocalized(property.locationDescription, locale)}
            </p>
          </div>
        </div>

        <aside className="h-fit space-y-5 rounded-2xl border border-black/10 bg-white p-6">
          <h3 className="font-serif text-2xl text-[#111111]">{t("gallery")}</h3>
          <div className="grid grid-cols-2 gap-2 text-sm text-[#6B7280]">
            <p>
              {tCommon("size")}: {formatArea(property.sizeSqm, locale)}
            </p>
            <p>
              {tCommon("rooms")}: {property.rooms}
            </p>
            <p>
              {tCommon("bedrooms")}: {property.bedrooms}
            </p>
            <p>
              {tCommon("year")}: {property.year}
            </p>
          </div>

          {assignedAgent && (
            <div className="rounded-xl bg-[#F8F8F9] p-4">
              <p className="text-sm text-[#6B7280]">{t("agentTitle")}</p>
              <p className="mt-1 font-semibold text-[#111111]">{assignedAgent.name}</p>
              <p className="text-sm text-[#4B5563]">
                {pickLocalized(assignedAgent.role, locale)}
              </p>
              <a href={`tel:${assignedAgent.phone}`} className="mt-2 block text-sm text-[#1F3A5F]">
                {assignedAgent.phone}
              </a>
              <a
                href={`mailto:${assignedAgent.email}`}
                className="block text-sm text-[#1F3A5F]"
              >
                {assignedAgent.email}
              </a>
            </div>
          )}

          <div className="rounded-xl bg-[#1F3A5F]/10 p-4">
            <p className="font-semibold text-[#111111]">{t("ctaTitle")}</p>
            <p className="mt-2 text-sm text-[#374151]">{t("ctaText")}</p>
            <Link
              href="/contact"
              className="mt-4 inline-flex rounded-full bg-[#1F3A5F] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#172A45]"
            >
              {t("ctaButton")}
            </Link>
          </div>
        </aside>
      </section>
    </section>
  );
}
