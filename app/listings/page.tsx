"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";

import { PropertyCard } from "@/components/property-card";
import { useLocaleContext } from "@/components/locale-provider";
import { properties, propertyTypes, type PropertyType } from "@/data/properties";
import { formatCurrency, formatNumber } from "@/lib/format";

type Filters = {
  location: string;
  minPrice: number | null;
  maxPrice: number | null;
  minBedrooms: number | null;
  type: PropertyType | "all";
  minSize: number | null;
};

const defaultFilters: Filters = {
  location: "",
  minPrice: null,
  maxPrice: null,
  minBedrooms: null,
  type: "all",
  minSize: null,
};

export default function ListingsPage() {
  const t = useTranslations("listings");
  const tCommon = useTranslations("common");
  const tTypes = useTranslations("types");
  const { locale } = useLocaleContext();

  const [filters, setFilters] = useState<Filters>(defaultFilters);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const results = useMemo(() => {
    return properties.filter((property) => {
      const byLocation = filters.location
        ? property.location.toLowerCase().includes(filters.location.toLowerCase())
        : true;
      const byMinPrice = filters.minPrice
        ? property.priceUsd >= filters.minPrice
        : true;
      const byMaxPrice = filters.maxPrice
        ? property.priceUsd <= filters.maxPrice
        : true;
      const byBedrooms = filters.minBedrooms
        ? property.bedrooms >= filters.minBedrooms
        : true;
      const byType = filters.type === "all" ? true : property.type === filters.type;
      const bySize = filters.minSize ? property.sizeSqm >= filters.minSize : true;

      return (
        byLocation && byMinPrice && byMaxPrice && byBedrooms && byType && bySize
      );
    });
  }, [filters]);

  return (
    <section className="space-y-10">
      <div className="space-y-3">
        <h1 className="font-serif text-5xl leading-[0.95] text-[#111111] md:text-6xl">{t("title")}</h1>
        <p className="max-w-2xl text-[#6B7280]">{t("subtitle")}</p>
      </div>

      <button
        type="button"
        onClick={() => setDrawerOpen(true)}
        className="rounded-full border border-black/10 bg-white px-5 py-3 text-sm font-semibold text-[#374151] md:hidden"
      >
        {t("openFilters")}
      </button>

      <div className="grid gap-8 md:grid-cols-[300px_1fr]">
        <aside className="hidden h-fit space-y-4 rounded-2xl border border-black/10 bg-white p-6 md:block">
          <FilterFields
            filters={filters}
            setFilters={setFilters}
            locale={locale}
            t={t}
            tCommon={tCommon}
            tTypes={tTypes}
          />
        </aside>

        <div className="space-y-4">
          <p className="text-sm text-[#6B7280]">{t("results", { count: results.length })}</p>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {results.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        </div>
      </div>

      {drawerOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 md:hidden">
          <div className="absolute right-0 top-0 h-full w-[88%] max-w-sm overflow-y-auto bg-[#F8F8F9] p-5 shadow-2xl">
            <div className="mb-4 flex items-center justify-between">
              <p className="font-semibold text-[#111111]">{t("filters")}</p>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="rounded-full bg-white px-3 py-1 text-sm text-[#374151]"
              >
                {tCommon("close")}
              </button>
            </div>
            <FilterFields
              filters={filters}
              setFilters={setFilters}
              locale={locale}
              t={t}
              tCommon={tCommon}
              tTypes={tTypes}
            />
          </div>
        </div>
      )}
    </section>
  );
}

function FilterFields({
  filters,
  setFilters,
  locale,
  t,
  tCommon,
  tTypes,
}: {
  filters: Filters;
  setFilters: React.Dispatch<React.SetStateAction<Filters>>;
  locale: "en" | "es" | "ru";
  t: ReturnType<typeof useTranslations<"listings">>;
  tCommon: ReturnType<typeof useTranslations<"common">>;
  tTypes: ReturnType<typeof useTranslations<"types">>;
}) {
  return (
    <div className="space-y-3">
      <input
        placeholder={tCommon("location")}
        value={filters.location}
        onChange={(event) =>
          setFilters((prev) => ({ ...prev, location: event.target.value }))
        }
        className="w-full rounded-xl border border-black/10 bg-white px-3 py-2.5 text-sm"
      />
      <input
        type="number"
        placeholder={`${t("minPrice")} (${formatCurrency(500000, locale)})`}
        value={filters.minPrice ?? ""}
        onChange={(event) =>
          setFilters((prev) => ({
            ...prev,
            minPrice: event.target.value ? Number(event.target.value) : null,
          }))
        }
        className="w-full rounded-xl border border-black/10 bg-white px-3 py-2.5 text-sm"
      />
      <input
        type="number"
        placeholder={`${t("maxPrice")} (${formatCurrency(5000000, locale)})`}
        value={filters.maxPrice ?? ""}
        onChange={(event) =>
          setFilters((prev) => ({
            ...prev,
            maxPrice: event.target.value ? Number(event.target.value) : null,
          }))
        }
        className="w-full rounded-xl border border-black/10 bg-white px-3 py-2.5 text-sm"
      />
      <input
        type="number"
        placeholder={t("minBedrooms")}
        value={filters.minBedrooms ?? ""}
        onChange={(event) =>
          setFilters((prev) => ({
            ...prev,
            minBedrooms: event.target.value ? Number(event.target.value) : null,
          }))
        }
        className="w-full rounded-xl border border-black/10 bg-white px-3 py-2.5 text-sm"
      />
      <select
        value={filters.type}
        onChange={(event) =>
          setFilters((prev) => ({
            ...prev,
            type: event.target.value as Filters["type"],
          }))
        }
        className="w-full rounded-xl border border-black/10 bg-white px-3 py-2.5 text-sm"
      >
        <option value="all">{tCommon("all")}</option>
        {propertyTypes.map((type) => (
          <option key={type} value={type}>
            {tTypes(type)}
          </option>
        ))}
      </select>
      <input
        type="number"
        placeholder={`${t("minSize")} (${formatNumber(200, locale)})`}
        value={filters.minSize ?? ""}
        onChange={(event) =>
          setFilters((prev) => ({
            ...prev,
            minSize: event.target.value ? Number(event.target.value) : null,
          }))
        }
        className="w-full rounded-xl border border-black/10 bg-white px-3 py-2.5 text-sm"
      />
      <button
        type="button"
        onClick={() => setFilters(defaultFilters)}
        className="w-full rounded-full border border-black/10 px-4 py-2.5 text-sm font-semibold text-[#374151] transition hover:bg-[#F2F3F5]"
      >
        {tCommon("reset")}
      </button>
    </div>
  );
}
