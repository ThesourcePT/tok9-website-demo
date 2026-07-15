"use client";

import { useEffect, useState } from "react";
import { LocalizedLink } from "@/components/i18n/LocalizedLink";
import { useI18n } from "@/components/i18n/I18nProvider";
import { persistConsent, readStoredConsent, type ConsentState } from "@/lib/privacy/consent";

export function CookieConsentBanner() {
  const { t } = useI18n();
  const [consent, setConsent] = useState<ConsentState>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setConsent(readStoredConsent());
    setHydrated(true);
  }, []);

  if (!hydrated || consent) return null;

  const handleConsent = (value: Exclude<ConsentState, null>) => {
    persistConsent(value);
    setConsent(value);
  };

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-[90] px-4">
      <div className="pointer-events-auto mx-auto flex w-full max-w-6xl flex-col gap-4 rounded-2xl border border-black/10 bg-white/95 p-4 shadow-[0_18px_50px_rgba(0,0,0,0.14)] backdrop-blur md:flex-row md:items-end md:justify-between md:gap-6">
        <div className="max-w-4xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-secondary/45">
            {t("ui.cookies.title")}
          </p>
          <p className="mt-2 text-sm leading-6 text-secondary/70">
            {t("ui.cookies.body")}{" "}
            <LocalizedLink href="/privacy" className="font-semibold text-secondary underline">
              {t("ui.cookies.policy")}
            </LocalizedLink>
            .
          </p>
        </div>
        <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
          <button type="button" className="button-ghost whitespace-nowrap" onClick={() => handleConsent("rejected")}>
            {t("ui.cookies.reject")}
          </button>
          <button type="button" className="button-primary whitespace-nowrap" onClick={() => handleConsent("accepted")}>
            {t("ui.cookies.accept")}
          </button>
        </div>
      </div>
    </div>
  );
}
