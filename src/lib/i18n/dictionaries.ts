import type { Locale } from "./config";

export type Dictionary = Record<string, unknown>;

const loaders: Record<Locale, () => Promise<Dictionary>> = {
  en: () => import("../../../messages/en.json").then((module) => module.default),
  pt: () => import("../../../messages/pt.json").then((module) => module.default),
  fr: () => import("../../../messages/fr.json").then((module) => module.default),
  es: () => import("../../../messages/es.json").then((module) => module.default),
  de: () => import("../../../messages/de.json").then((module) => module.default),
  ru: () => import("../../../messages/ru.json").then((module) => module.default),
  zh: () => import("../../../messages/zh.json").then((module) => module.default),
};

const mergeWithFallback = (fallback: unknown, localized: unknown): unknown => {
  if (localized === undefined) return fallback;
  if (Array.isArray(fallback) && Array.isArray(localized)) {
    return fallback.map((value, index) => mergeWithFallback(value, localized[index]));
  }
  if (
    fallback && localized &&
    typeof fallback === "object" && typeof localized === "object" &&
    !Array.isArray(fallback) && !Array.isArray(localized)
  ) {
    const base = fallback as Dictionary;
    const translation = localized as Dictionary;
    return Object.fromEntries(
      Object.keys(base).map((key) => [key, mergeWithFallback(base[key], translation[key])]),
    );
  }
  return localized;
};

export const getDictionary = async (locale: Locale): Promise<Dictionary> => {
  const fallback = await loaders.en();
  if (locale === "en") return fallback;
  return mergeWithFallback(fallback, await loaders[locale]()) as Dictionary;
};
