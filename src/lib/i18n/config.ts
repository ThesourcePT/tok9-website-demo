export const SUPPORTED_LOCALES = ["en", "pt", "fr", "es", "de", "ru", "zh"] as const;

export type Locale = (typeof SUPPORTED_LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";
export const LOCALE_COOKIE_KEY = "tok9_locale";

export const isSupportedLocale = (value: string | undefined | null): value is Locale =>
  !!value && SUPPORTED_LOCALES.includes(value as Locale);

export const extractLocaleFromPath = (pathname: string): Locale | null => {
  const [, firstSegment] = pathname.split("/");
  return isSupportedLocale(firstSegment) ? firstSegment : null;
};

export const stripLocalePrefix = (pathname: string): string => {
  const locale = extractLocaleFromPath(pathname);
  if (!locale) return pathname || "/";

  const stripped = pathname.replace(new RegExp(`^/${locale}(?=/|$)`), "") || "/";
  return stripped.startsWith("/") ? stripped : `/${stripped}`;
};

export const withLocalePrefix = (pathname: string, locale: Locale): string => {
  const cleanPath = stripLocalePrefix(pathname || "/");
  return cleanPath === "/" ? `/${locale}` : `/${locale}${cleanPath}`;
};
