"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";

import { propertyTypes, type Property, type PropertyType } from "@/data/properties";

export type SearchInput = {
  location: string;
  maxPrice: number | null;
  type: PropertyType | "all";
};

const defaultSearch: SearchInput = {
  location: "",
  maxPrice: null,
  type: "all",
};

export function useSearchProperties(properties: Property[], filters: SearchInput) {
  return useMemo(() => {
    return properties.filter((property) => {
      const byLocation = filters.location
        ? property.location.toLowerCase().includes(filters.location.toLowerCase())
        : true;
      const byPrice = filters.maxPrice ? property.priceUsd <= filters.maxPrice : true;
      const byType = filters.type === "all" ? true : property.type === filters.type;

      return byLocation && byPrice && byType;
    });
  }, [filters, properties]);
}

export function PropertySearch({
  onSearch,
}: {
  onSearch: (value: SearchInput) => void;
}) {
  const t = useTranslations("common");
  const tHome = useTranslations("home");
  const tTypes = useTranslations("types");
  const [form, setForm] = useState<SearchInput>(defaultSearch);

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSearch(form);
  };

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-3xl border border-black/10 bg-[#FCFCFD] p-5 sm:p-7">
      <div>
        <h2 className="font-serif text-3xl text-[#111111]">{tHome("searchTitle")}</h2>
        <p className="mt-1 text-sm text-[#6B7280]">{tHome("searchHint")}</p>
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        <input
          value={form.location}
          onChange={(event) =>
            setForm((prev) => ({ ...prev, location: event.target.value }))
          }
          placeholder={t("location")}
          className="rounded-xl border border-black/10 bg-white px-3 py-2.5 text-sm outline-none ring-[#1F3A5F] focus:ring-2"
        />
        <input
          type="number"
          min={100000}
          step={50000}
          value={form.maxPrice ?? ""}
          onChange={(event) =>
            setForm((prev) => ({
              ...prev,
              maxPrice: event.target.value ? Number(event.target.value) : null,
            }))
          }
          placeholder={`${t("price")} (USD)`}
          className="rounded-xl border border-black/10 bg-white px-3 py-2.5 text-sm outline-none ring-[#1F3A5F] focus:ring-2"
        />
        <select
          value={form.type}
          onChange={(event) =>
            setForm((prev) => ({
              ...prev,
              type: event.target.value as SearchInput["type"],
            }))
          }
          className="rounded-xl border border-black/10 bg-white px-3 py-2.5 text-sm outline-none ring-[#1F3A5F] focus:ring-2"
        >
          <option value="all">{t("all")}</option>
          {propertyTypes.map((type) => (
            <option key={type} value={type}>
              {tTypes(type)}
            </option>
          ))}
        </select>
      </div>

      <button
        type="submit"
        className="rounded-full bg-[#1F3A5F] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#172A45]"
      >
        {t("search")}
      </button>
    </form>
  );
}
