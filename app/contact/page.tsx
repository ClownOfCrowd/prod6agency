"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

import { FaqSection } from "@/components/faq-section";

export default function ContactPage() {
  const t = useTranslations("contact");
  const tCommon = useTranslations("common");
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    budget: "",
    message: "",
  });

  const validate = () => {
    const nextErrors: { name?: string; email?: string; message?: string } = {};

    if (!formData.name.trim()) {
      nextErrors.name = t("errorRequired");
    }

    if (!formData.email.trim()) {
      nextErrors.email = t("errorRequired");
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      nextErrors.email = t("errorEmail");
    }

    if (!formData.message.trim()) {
      nextErrors.message = t("errorRequired");
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  return (
    <section className="grid gap-10 lg:grid-cols-[1fr_0.8fr]">
      <div className="space-y-6">
        <div className="space-y-3">
          <h1 className="font-serif text-5xl leading-[0.95] text-[#111111] md:text-6xl">{t("title")}</h1>
          <p className="max-w-2xl text-[#6B7280]">{t("subtitle")}</p>
        </div>

        <form
          className="space-y-3 rounded-2xl border border-black/10 bg-white p-6"
          onSubmit={(event) => {
            event.preventDefault();
            if (!validate()) {
              setSubmitted(false);
              return;
            }
            setSubmitted(true);
            setErrors({});
          }}
        >
          <input
            value={formData.name}
            onChange={(event) => setFormData((prev) => ({ ...prev, name: event.target.value }))}
            placeholder={t("name")}
            className="w-full rounded-xl border border-black/10 px-3 py-3 text-sm"
          />
          {errors.name && <p className="text-xs text-red-600">{errors.name}</p>}
          <input
            type="email"
            value={formData.email}
            onChange={(event) => setFormData((prev) => ({ ...prev, email: event.target.value }))}
            placeholder={t("email")}
            className="w-full rounded-xl border border-black/10 px-3 py-3 text-sm"
          />
          {errors.email && <p className="text-xs text-red-600">{errors.email}</p>}
          <input
            value={formData.budget}
            onChange={(event) => setFormData((prev) => ({ ...prev, budget: event.target.value }))}
            placeholder={t("budget")}
            className="w-full rounded-xl border border-black/10 px-3 py-3 text-sm"
          />
          <textarea
            rows={5}
            value={formData.message}
            onChange={(event) => setFormData((prev) => ({ ...prev, message: event.target.value }))}
            placeholder={t("message")}
            className="w-full rounded-xl border border-black/10 px-3 py-3 text-sm"
          />
          {errors.message && <p className="text-xs text-red-600">{errors.message}</p>}
          <button
            type="submit"
            className="rounded-full bg-[#1F3A5F] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#172A45]"
          >
            {t("submit")}
          </button>
          {submitted && (
            <p className="rounded-lg bg-green-50 px-3 py-2 text-sm text-green-700">{t("success")}</p>
          )}
        </form>

        <FaqSection />
      </div>

      <aside className="h-fit space-y-4 rounded-2xl border border-black/10 bg-white p-6">
        <div>
          <p className="text-sm text-[#6B7280]">{t("office")}</p>
          <p className="font-semibold text-[#111111]">
            Lumina Estates
            <br />
            457 Madison Avenue
            <br />
            New York, NY 10022
          </p>
        </div>
        <div>
          <p className="text-sm text-[#6B7280]">{t("phone")}</p>
          <a href="tel:+12125550110" className="text-[#1F3A5F] transition hover:text-[#172A45]">
            +1 212 555 0110
          </a>
        </div>
        <div>
          <p className="text-sm text-[#6B7280]">{t("hours")}</p>
          <p className="text-[#374151]">{t("hoursValue")}</p>
        </div>
        <p className="rounded-xl bg-[#F8F8F9] px-4 py-3 text-sm text-[#4B5563]">{tCommon("contactAgent")}</p>
      </aside>
    </section>
  );
}
