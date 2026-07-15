export const dynamic = "force-static";

import type { MetadataRoute } from "next";
import { SUPPORTED_LOCALES, withLocalePrefix } from "@/lib/i18n/config";
import { getSiteUrl } from "@/lib/seo";

const staticRoutes = [
  "/",
  "/overview",
  "/about",
  "/architecture",
  "/integration",
  "/regulatory",
  "/participation",
  "/docs",
  "/faq",
  "/privacy",
  "/terms",
  "/risk",
  "/security-model",
  "/contact",
  "/transparency",
  "/getting-started",
  "/learn/how-it-works",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const lastModified = new Date();

  return staticRoutes.map((path) => ({
    url: `${siteUrl}${withLocalePrefix(path, "en")}`,
    lastModified,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path === "/overview" ? 0.9 : 0.7,
    alternates: {
      languages: Object.fromEntries(
        SUPPORTED_LOCALES.map((locale) => [locale, `${siteUrl}${withLocalePrefix(path, locale)}`]),
      ),
    },
  }));
}
