"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { LOCALE_COOKIE_KEY, type Locale } from "@/lib/i18n/config";
import { useI18n } from "./I18nProvider";

const languageLabels: Record<Locale, { short: string; long: string }> = {
  en: { short: "EN", long: "English" },
  pt: { short: "PT", long: "Português" },
  fr: { short: "FR", long: "Français" },
  es: { short: "ES", long: "Español" },
  de: { short: "DE", long: "Deutsch" },
  ru: { short: "RU", long: "Русский" },
  zh: { short: "ZH", long: "中文" }
};

export function LanguageSelector() {
  const { locale, locales, localizePath } = useI18n();
  const router = useRouter();
  const pathname = usePathname() ?? "/";
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  const currentLabel = languageLabels[locale].short;

  const options = useMemo(() => locales.map((item) => ({ locale: item, ...languageLabels[item] })), [locales]);

  const handleSelect = (nextLocale: Locale) => {
    if (nextLocale === locale) {
      setIsOpen(false);
      return;
    }

    const nextPathname = localizePath(pathname, nextLocale);
    const query = typeof window !== "undefined" ? window.location.search : "";
    const hash = typeof window !== "undefined" ? window.location.hash : "";
    const nextPath = `${nextPathname}${query}${hash}`;
    document.cookie = `${LOCALE_COOKIE_KEY}=${nextLocale}; path=/; max-age=31536000`;
    localStorage.setItem(LOCALE_COOKIE_KEY, nextLocale);
    router.push(nextPath);
    setIsOpen(false);
  };

  useEffect(() => {
    const onClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", onClickOutside);
    document.addEventListener("keydown", onEscape);

    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      document.removeEventListener("keydown", onEscape);
    };
  }, []);

  return (
    <div ref={wrapperRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((value) => !value)}
        className="rounded-md border border-white/25 px-3 py-1 text-sm font-semibold text-white transition-colors duration-200 hover:border-white/50"
        aria-haspopup="menu"
        aria-expanded={isOpen}
      >
        {currentLabel}
      </button>

      {isOpen ? (
        <div
          className="absolute right-0 z-50 mt-2 w-20 rounded-md border border-white/15 bg-secondary p-1 shadow-lg"
          role="menu"
        >
          {options.map((option) => (
            <button
              key={option.locale}
              type="button"
              onClick={() => handleSelect(option.locale)}
              className={`w-full rounded px-3 py-2 text-left text-sm transition-colors duration-200 ${
                option.locale === locale ? "bg-white/10 text-white" : "text-white/80 hover:bg-white/10 hover:text-white"
              }`}
              role="menuitem"
            >
              {option.short}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
