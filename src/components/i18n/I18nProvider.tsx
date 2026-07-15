"use client";

import { createContext, useContext, useEffect, useMemo } from "react";
import {
  LOCALE_COOKIE_KEY,
  SUPPORTED_LOCALES,
  stripLocalePrefix,
  type Locale,
} from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";

type I18nContextValue = {
  locale: Locale;
  locales: readonly Locale[];
  t: (key: string) => string;
  tm: <T = unknown>(key: string) => T | undefined;
  localizePath: (path: string, targetLocale?: Locale) => string;
};

const I18nContext = createContext<I18nContextValue | null>(null);

const isExternal = (href: string): boolean => /^https?:\/\//i.test(href) || href.startsWith("mailto:");
const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const getByPath = (dictionary: Dictionary, path: string): unknown =>
  path.split(".").reduce<unknown>((current, segment) => {
    return isObject(current) ? current[segment] : undefined;
  }, dictionary);

export function I18nProvider({
  children,
  dictionary,
  locale,
}: {
  children: React.ReactNode;
  dictionary: Dictionary;
  locale: Locale;
}) {
  useEffect(() => {
    document.cookie = `${LOCALE_COOKIE_KEY}=${locale}; path=/; max-age=31536000; SameSite=Lax; Secure`;
    localStorage.setItem(LOCALE_COOKIE_KEY, locale);
    document.documentElement.lang = locale;
  }, [locale]);

  const value = useMemo<I18nContextValue>(() => ({
    locale,
    locales: SUPPORTED_LOCALES,
    t: (key: string) => {
      const message = getByPath(dictionary, key);
      return typeof message === "string" ? message : key;
    },
    tm: <T = unknown>(key: string) => getByPath(dictionary, key) as T | undefined,
    localizePath: (path: string, targetLocale = locale) => {
      if (!path || isExternal(path)) return path;

      const normalized = path.startsWith("/") ? path : `/${path}`;
      const cleanPath = stripLocalePrefix(normalized);
      return cleanPath === "/" ? `/${targetLocale}` : `/${targetLocale}${cleanPath}`;
    },
  }), [dictionary, locale]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) throw new Error("useI18n must be used within I18nProvider");
  return context;
}
