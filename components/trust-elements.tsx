"use client";

import { useTranslations } from "next-intl";

import { Reveal } from "@/components/reveal";

const trustConfig = [
  { value: "18+", key: "years" },
  { value: "1,250+", key: "sold" },
  { value: "970+", key: "clients" },
] as const;

export function TrustElements() {
  const t = useTranslations("trust");

  return (
    <section className="grid gap-4 sm:grid-cols-3">
      {trustConfig.map((item, index) => (
        <Reveal key={item.key} delay={index * 0.05}>
          <article className="rounded-2xl border border-black/10 bg-white p-6">
            <p className="font-serif text-4xl leading-none text-[#111111]">{item.value}</p>
            <p className="mt-2 text-sm text-[#6B7280]">{t(item.key)}</p>
          </article>
        </Reveal>
      ))}
    </section>
  );
}
