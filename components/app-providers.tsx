"use client";

import type { ReactNode } from "react";

import { FavoritesProvider } from "@/components/favorites-provider";
import { LocaleProvider } from "@/components/locale-provider";

export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <LocaleProvider>
      <FavoritesProvider>{children}</FavoritesProvider>
    </LocaleProvider>
  );
}
