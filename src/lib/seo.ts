import type { Metadata } from "next";
import { DEFAULT_LOCALE, SUPPORTED_LOCALES, type Locale, withLocalePrefix } from "@/lib/i18n/config";
import { getDictionary, type Dictionary } from "@/lib/i18n/dictionaries";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://demo.example.com").replace(/\/+$/, "");
const localeMap: Record<Locale, string> = {
  en: "en_US",
  pt: "pt_PT",
  fr: "fr_FR",
  es: "es_ES",
  de: "de_DE",
  ru: "ru_RU",
  zh: "zh_CN",
};

type MetadataOptions = {
  index?: boolean;
};

export type LocalizedMetadataProps = {
  params: Promise<{ locale?: string }>;
};

const localizedMetadataKeys: Record<string, { title: string; description: string }> = {
  "/": { title: "home.hero.title", description: "home.hero.description" },
  "/about": { title: "pages.about.hero.title", description: "pages.about.hero.body1" },
  "/architecture": { title: "pages.architecture.hero.title", description: "pages.architecture.hero.body1" },
  "/docs": { title: "pages.docs.hero.title", description: "pages.docs.hero.body1" },
  "/faq": { title: "pages.faq.hero.title", description: "pages.faq.hero.body1" },
  "/getting-started": { title: "pages.gettingStarted.title", description: "pages.gettingStarted.intro" },
  "/integration": { title: "pages.integration.hero.title", description: "pages.integration.hero.body1" },
  "/learn/how-it-works": { title: "pages.learnHow.title", description: "pages.learnHow.intro" },
  "/overview": { title: "pages.overview.title", description: "pages.overview.p1" },
  "/participation": { title: "pages.participation.hero.title", description: "pages.participation.hero.body1" },
  "/privacy": { title: "pages.privacy.hero.title", description: "pages.privacy.hero.body1" },
  "/regulatory": { title: "pages.regulatory.hero.title", description: "pages.regulatory.hero.body1" },
  "/risk": { title: "pages.risk.hero.title", description: "pages.risk.hero.body1" },
  "/security-model": { title: "pages.securityModel.hero.title", description: "pages.securityModel.hero.body1" },
  "/terms": { title: "pages.terms.hero.title", description: "pages.terms.hero.body1" },
  "/transparency": { title: "pages.transparency.title", description: "pages.transparency.intro" },
};

const getString = (dictionary: Dictionary, path: string): string | null => {
  const value = path.split(".").reduce<unknown>((current, segment) => {
    if (!current || typeof current !== "object" || Array.isArray(current)) return undefined;
    return (current as Dictionary)[segment];
  }, dictionary);
  return typeof value === "string" ? value : null;
};

export function getSiteUrl() {
  return siteUrl;
}

export function buildPageMetadata(
  path: string,
  title: string,
  description: string,
  locale: Locale = DEFAULT_LOCALE,
  options: MetadataOptions = {},
): Metadata {
  const localizedPath = withLocalePrefix(path, locale);
  const canonical = `${siteUrl}${localizedPath}`;
  const index = options.index ?? true;

  const languages = Object.fromEntries(
    SUPPORTED_LOCALES.map((item) => [item, `${siteUrl}${withLocalePrefix(path, item)}`]),
  );

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        ...languages,
        "x-default": `${siteUrl}${withLocalePrefix(path, DEFAULT_LOCALE)}`,
      },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: "TOK9",
      type: "website",
      locale: localeMap[locale],
      alternateLocale: SUPPORTED_LOCALES.filter((item) => item !== locale).map((item) => localeMap[item]),
      images: [{
        url: `/${locale}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "TOK9 — Digital infrastructure for regulated asset markets",
      }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`/${locale}/opengraph-image`],
    },
    robots: {
      index,
      follow: index,
      googleBot: {
        index,
        follow: index,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

export async function buildLocalizedPageMetadata(
  { params }: LocalizedMetadataProps,
  path: string,
  title: string,
  description: string,
  options: MetadataOptions = {},
): Promise<Metadata> {
  const candidate = (await params).locale;
  const locale = SUPPORTED_LOCALES.includes(candidate as Locale) ? (candidate as Locale) : DEFAULT_LOCALE;
  const keys = localizedMetadataKeys[path];
  if (!keys) return buildPageMetadata(path, title, description, locale, options);

  const dictionary = await getDictionary(locale);
  return buildPageMetadata(
    path,
    getString(dictionary, keys.title) ?? title,
    getString(dictionary, keys.description) ?? description,
    locale,
    options,
  );
}
