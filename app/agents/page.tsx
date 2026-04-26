"use client";

import { useTranslations } from "next-intl";

import { LuxuryImage } from "@/components/luxury-image";
import { Reveal } from "@/components/reveal";
import { useLocaleContext } from "@/components/locale-provider";
import { agents } from "@/data/agents";
import { pickLocalized } from "@/lib/localized";

export default function AgentsPage() {
  const t = useTranslations("agents");
  const { locale } = useLocaleContext();

  return (
    <section className="space-y-12">
      <div className="space-y-3">
        <h1 className="font-serif text-5xl leading-[0.95] text-[#111111] md:text-6xl">{t("title")}</h1>
        <p className="max-w-3xl text-[#6B7280]">{t("subtitle")}</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {agents.map((agent, index) => (
          <Reveal key={agent.id} delay={index * 0.06}>
            <article className="group h-full overflow-hidden rounded-2xl border border-black/10 bg-white transition duration-300 hover:shadow-[0_14px_44px_-26px_rgba(17,17,17,0.45)]">
              <div className="relative h-72">
                <LuxuryImage
                  src={agent.image}
                  alt={agent.name}
                  fill
                  className="object-cover transition duration-500 group-hover:scale-[1.02]"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <div className="space-y-3 p-6">
                <h2 className="font-serif text-2xl text-[#111111]">{agent.name}</h2>
                <p className="text-sm text-[#6B7280]">{pickLocalized(agent.role, locale)}</p>
                <p className="text-sm text-[#4B5563]">{pickLocalized(agent.bio, locale)}</p>
                <div className="rounded-xl bg-[#F8F8F9] p-3">
                  <p className="text-xs uppercase tracking-wide text-[#6B7280]">{t("specialization")}</p>
                  <p className="mt-1 text-sm text-[#111111]">{pickLocalized(agent.specialization, locale)}</p>
                  <p className="mt-2 text-sm text-[#6B7280]">
                    {t("experience")}: <span className="font-semibold text-[#111111]">{agent.experienceYears}+ {t("years")}</span>
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide text-[#6B7280]">{t("areas")}</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {agent.areas.map((area) => (
                      <span
                        key={area.en}
                        className="rounded-full bg-[#ECEFF3] px-3 py-1 text-xs text-[#374151]"
                      >
                        {pickLocalized(area, locale)}
                      </span>
                    ))}
                  </div>
                </div>
                <a href={`tel:${agent.phone}`} className="block text-sm text-[#1F3A5F] transition hover:text-[#172A45]">
                  {agent.phone}
                </a>
                <a href={`mailto:${agent.email}`} className="block text-sm text-[#1F3A5F] transition hover:text-[#172A45]">
                  {agent.email}
                </a>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
