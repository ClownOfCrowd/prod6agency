"use client";

import { useTranslations } from "next-intl";

import { Reveal } from "@/components/reveal";

const testimonialKeys = ["t1", "t2", "t3"] as const;

export function Testimonials() {
  const t = useTranslations("testimonials");

  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <h2 className="font-serif text-4xl text-[#111111]">{t("title")}</h2>
        <p className="max-w-3xl text-[#6B7280]">{t("subtitle")}</p>
      </div>
      <div className="grid gap-5 lg:grid-cols-3">
        {testimonialKeys.map((key, index) => (
          <Reveal key={key} delay={index * 0.06}>
            <article className="h-full rounded-2xl border border-black/10 bg-white p-6">
              <p className="text-base leading-relaxed text-[#374151]">“{t(`${key}.quote`)}”</p>
              <div className="mt-5 border-t border-black/10 pt-4">
                <p className="font-semibold text-[#111111]">{t(`${key}.name`)}</p>
                <p className="text-sm text-[#6B7280]">{t(`${key}.meta`)}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
