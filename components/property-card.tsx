"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";

import { useFavorites } from "@/components/favorites-provider";
import { LuxuryImage } from "@/components/luxury-image";
import { useLocaleContext } from "@/components/locale-provider";
import type { Property } from "@/data/properties";
import { formatArea, formatCurrency } from "@/lib/format";
import { pickLocalized } from "@/lib/localized";

export function PropertyCard({ property }: { property: Property }) {
  const t = useTranslations("common");
  const tTypes = useTranslations("types");
  const { locale } = useLocaleContext();
  const { isFavorite, toggleFavorite } = useFavorites();

  const favorited = isFavorite(property.id);
  const description = pickLocalized(property.description, locale);
  const highlight = pickLocalized(property.highlights[0], locale);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-black/10 bg-white transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_44px_-26px_rgba(17,17,17,0.45)]">
      <div className="relative h-64">
        <LuxuryImage
          src={property.imageCover}
          alt={pickLocalized(property.title, locale)}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute left-4 top-4 rounded-full border border-white/40 bg-black/30 px-3 py-1 text-xs font-medium text-white backdrop-blur">
          {highlight}
        </div>
      </div>
      <div className="flex flex-1 flex-col space-y-4 p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-serif text-2xl leading-tight text-[#111111]">
              {pickLocalized(property.title, locale)}
            </h3>
            <p className="mt-1 text-sm text-[#6B7280]">{property.location}</p>
            <p className="mt-2 text-sm text-[#4B5563]">{description}</p>
          </div>
          <button
            type="button"
            onClick={() => toggleFavorite(property.id)}
            className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
              favorited
                ? "bg-[#1F3A5F] text-white"
                : "bg-[#F2F3F5] text-[#4B5563] hover:bg-[#E8EAEE]"
            }`}
          >
            {favorited ? t("favorited") : t("favorite")}
          </button>
        </div>

        <p className="text-xl font-semibold text-[#111111]">
          {formatCurrency(property.priceUsd, locale)}
        </p>

        <div className="grid grid-cols-2 gap-2 text-sm text-[#6B7280]">
          <p>
            {property.bedrooms} {t("bedrooms")}
          </p>
          <p>
            {formatArea(property.sizeSqm, locale)}
          </p>
          <p>{tTypes(property.type)}</p>
          <p>{property.year}</p>
        </div>

        <Link
          href={`/listings/${property.id}`}
          className="mt-auto inline-flex rounded-full bg-[#1F3A5F] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#172A45]"
        >
          {t("viewDetails")}
        </Link>
      </div>
    </article>
  );
}
