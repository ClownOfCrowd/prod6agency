"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";

import { LanguageSwitcher } from "@/components/language-switcher";

const navigation = [
  { href: "/", key: "home" },
  { href: "/listings", key: "listings" },
  { href: "/agents", key: "agents" },
  { href: "/about", key: "about" },
  { href: "/contact", key: "contact" },
] as const;

export function SiteHeader() {
  const tNav = useTranslations("nav");
  const tBrand = useTranslations("brand");
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-[#F8F8F9]/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-5 sm:px-6 lg:px-8">
        <Link href="/" className="space-y-0.5">
          <p className="font-serif text-2xl leading-none tracking-tight text-[#111111]">
            {tBrand("name")}
          </p>
          <p className="text-xs tracking-wide text-[#6B7280]">{tBrand("tagline")}</p>
        </Link>

        <nav className="hidden items-center gap-6 text-sm md:flex">
          {navigation.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative rounded-full px-2 py-1 transition ${
                  active
                    ? "text-[#1F3A5F]"
                    : "text-[#6B7280] hover:text-[#111111]"
                }`}
              >
                {tNav(item.key)}
                {active && <span className="absolute -bottom-1 left-2 right-2 h-[2px] rounded bg-[#1F3A5F]" />}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <LanguageSwitcher />
        </div>
      </div>
      <nav className="mx-auto flex w-full max-w-7xl items-center gap-4 overflow-x-auto px-4 pb-4 text-sm md:hidden sm:px-6 lg:px-8">
        {navigation.map((item) => {
          const active =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`whitespace-nowrap rounded-full px-3 py-1 transition ${
                active
                  ? "bg-[#1F3A5F]/10 text-[#1F3A5F]"
                  : "text-[#6B7280] hover:bg-black/5"
              }`}
            >
              {tNav(item.key)}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
