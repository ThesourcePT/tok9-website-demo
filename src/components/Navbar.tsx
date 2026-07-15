"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LocalizedLink } from "./i18n/LocalizedLink";
import { useI18n } from "./i18n/I18nProvider";
import { LanguageSelector } from "./i18n/LanguageSelector";
import { stripLocalePrefix } from "@/lib/i18n/config";
import { marketplaceEnabled, marketplaceUrl } from "@/lib/public-links";

export const Navbar = () => {
  const pathname = usePathname() ?? "";
  const cleanPathname = stripLocalePrefix(pathname);
  const headerRef = useRef<HTMLElement | null>(null);
  const { t } = useI18n();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isOverviewActive = cleanPathname === "/overview";
  const isArchitectureActive = cleanPathname.startsWith("/architecture") || cleanPathname.startsWith("/infrastructure");
  const isIntegrationActive = cleanPathname.startsWith("/integration") || cleanPathname.startsWith("/how-it-works");
  const isRegulatoryActive = cleanPathname.startsWith("/regulatory") || cleanPathname.startsWith("/Regulatory");
  const isParticipationActive = cleanPathname.startsWith("/participation") || cleanPathname.startsWith("/how-to-invest");
  const isDocumentationActive = cleanPathname.startsWith("/docs") || cleanPathname.startsWith("/learn/docs");

  const navLinkClass = (isActive: boolean) =>
    `relative inline-flex items-center pb-1 transition-colors duration-200 ${
      isActive ? "text-brand" : "text-white hover:text-white/80"
    }`;

  const navItems = [
    { href: "/overview", label: t("header.overview"), active: isOverviewActive },
    { href: "/architecture", label: t("header.architecture"), active: isArchitectureActive },
    { href: "/integration", label: t("header.integration"), active: isIntegrationActive },
    { href: "/regulatory", label: t("header.regulatory"), active: isRegulatoryActive },
    { href: "/participation", label: t("header.participation"), active: isParticipationActive },
    { href: "/docs", label: t("header.documentation"), active: isDocumentationActive }
  ];

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const setHeaderHeight = () => {
      const height = header.offsetHeight;
      document.documentElement.style.setProperty("--app-header-height", `${height}px`);
    };

    setHeaderHeight();
    const observer = new ResizeObserver(() => setHeaderHeight());
    observer.observe(header);
    window.addEventListener("resize", setHeaderHeight);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", setHeaderHeight);
    };
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header ref={headerRef} className="fixed top-0 z-50 w-full bg-secondary/95 backdrop-blur">
      <div className="layout-shell border-b border-white/20">
        <div className="flex h-[72px] items-center lg:h-[84px]">
          <LocalizedLink href="/" className="inline-flex items-center" aria-label="Tok9 home">
            <Image
              src="/images/logos/icon3.png"
              alt="TOK9 logo"
              width={280}
              height={120}
              className="h-[32px] w-auto object-contain sm:h-[38px] lg:h-[44px]"
              priority
            />
          </LocalizedLink>

          <nav className="ml-auto hidden items-center justify-end gap-6 text-right text-base font-medium text-white xl:flex">
            {navItems.map((item) => (
              <LocalizedLink key={item.href} href={item.href} className={navLinkClass(item.active)}>
                <span>{item.label}</span>
                <span
                  className={`absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-brand transition-opacity duration-200 ${
                    item.active ? "opacity-100" : "opacity-0"
                  }`}
                />
              </LocalizedLink>
            ))}
            {marketplaceEnabled && marketplaceUrl ? (
              <a href={marketplaceUrl} className={navLinkClass(false)}>
                <span>{t("header.marketLayer")}</span>
              </a>
            ) : null}
            <LanguageSelector />
          </nav>

          <div className="ml-auto flex items-center gap-3 xl:hidden">
            <LanguageSelector />
            <button
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((value) => !value)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/25 text-white transition-colors duration-200 hover:border-white/60"
            >
              <span className="sr-only">{t("ui.nav.menu")}</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
                {mobileOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6l-12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {mobileOpen ? (
          <nav className="xl:hidden border-t border-white/15 py-4">
            <div className="flex flex-col gap-1 text-white">
              {navItems.map((item) => (
                <LocalizedLink
                  key={item.href}
                  href={item.href}
                  className={`relative overflow-hidden rounded-md px-3 py-2 text-sm font-medium transition-all duration-200 ${
                    item.active ? "bg-brand/10 text-brand" : "text-white hover:bg-white/10"
                  }`}
                >
                  <span
                    className={`absolute left-0 top-2 h-[calc(100%-1rem)] w-1 rounded-r bg-brand transition-opacity duration-200 ${
                      item.active ? "opacity-100" : "opacity-0"
                    }`}
                  />
                  {item.label}
                </LocalizedLink>
              ))}
              {marketplaceEnabled && marketplaceUrl ? (
                <a
                  href={marketplaceUrl}
                  className="relative overflow-hidden rounded-md px-3 py-2 text-sm font-medium text-white transition-all duration-200 hover:bg-white/10"
                >
                  {t("header.marketLayer")}
                </a>
              ) : null}
            </div>
          </nav>
        ) : null}
      </div>
    </header>
  );
};
