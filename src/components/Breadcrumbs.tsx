"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useI18n } from "./i18n/I18nProvider";
import { LocalizedLink } from "./i18n/LocalizedLink";
import { stripLocalePrefix } from "@/lib/i18n/config";

const toTitleCase = (value: string) =>
  value
    .replace(/-/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());

export function Breadcrumbs() {
  const { t } = useI18n();
  const pathname = usePathname() ?? "/";
  const cleanPathname = stripLocalePrefix(pathname);
  if (cleanPathname === "/") return null;

  const rawSegments = cleanPathname.split("/").filter(Boolean);
  const segments = rawSegments.filter((segment, index) => {
    const next = rawSegments[index + 1];
    // "/learn/docs" should appear as "Documentation" directly in breadcrumb.
    if (segment === "learn" && next === "docs") return false;
    return true;
  });
  const rootHref = "/";
  const rootLabel = t("ui.common.home");
  const hasGrayHeader =
    cleanPathname.startsWith("/architecture") ||
    cleanPathname.startsWith("/infrastructure") ||
    cleanPathname.startsWith("/integration") ||
    cleanPathname.startsWith("/how-it-works") ||
    cleanPathname.startsWith("/Regulatory") ||
    cleanPathname.startsWith("/regulatory") ||
    cleanPathname.startsWith("/docs") ||
    cleanPathname.startsWith("/learn/docs");
  const isOverviewHeader = cleanPathname.startsWith("/overview");
  const hasHeaderBand = hasGrayHeader || isOverviewHeader;
  const hasTightHeaderSpacing = hasHeaderBand;
  const spacingClass = hasTightHeaderSpacing ? "mt-0" : "mt-3 md:mt-4";
  const bottomSpacingClass = hasTightHeaderSpacing ? "mb-0" : "mb-8";
  const navToneClass = hasHeaderBand ? "full-bleed bg-gray002 py-3" : "";
  const innerClass = hasHeaderBand ? "layout-shell" : "";

  const segmentLabels: Record<string, string> = {
    overview: t("header.overview"),
    integration: t("header.integration"),
    architecture: t("header.architecture"),
    "how-it-works": t("header.integration"),
    infrastructure: t("header.architecture"),
    Regulatory: t("header.regulatory"),
    regulatory: t("header.regulatory"),
    docs: t("header.documentation"),
    learn: t("ui.breadcrumb.learn"),
    about: t("footer.about"),
    participation: t("header.participation"),
    privacy: t("footer.privacy"),
    terms: t("footer.terms")
  };

  return (
    <nav
      aria-label="Breadcrumb"
      className={`${spacingClass} ${bottomSpacingClass} ${navToneClass} relative z-30`}
    >
      <div className={`${innerClass} flex flex-wrap items-center gap-2 text-sm text-secondary/60`}>
        <Image src="/images/icons/arrow-leftback.svg" alt="" width={16} height={16} className="h-4 w-4 object-contain" />
        <LocalizedLink href={rootHref} className="underline transition hover:text-secondary">
          {rootLabel}
        </LocalizedLink>

        {segments.map((segment, index) => {
          const href = `/${segments.slice(0, index + 1).join("/")}`;
          const isLast = index === segments.length - 1;
          const decoded = decodeURIComponent(segment);
          const label = (() => {
            return segmentLabels[decoded] ?? toTitleCase(decoded);
          })();

          return (
            <span key={href} className="inline-flex items-center gap-2">
              <span aria-hidden="true">&#8249;</span>
              {isLast ? (
                <span className="text-secondary">{label}</span>
              ) : (
                <LocalizedLink href={href} className="underline transition hover:text-secondary">
                  {label}
                </LocalizedLink>
              )}
            </span>
          );
        })}
      </div>
    </nav>
  );
}
