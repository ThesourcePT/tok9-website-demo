"use client";

import { useEffect, useMemo, useState } from "react";
import Script from "next/script";
import { usePathname, useSearchParams } from "next/navigation";
import { readStoredConsent, type ConsentState } from "@/lib/privacy/consent";

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || null;

export function GoogleAnalytics() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [consent, setConsent] = useState<ConsentState>(null);

  useEffect(() => {
    setConsent(readStoredConsent());

    const handleConsent = (event: Event) => {
      const detail = (event as CustomEvent<ConsentState>).detail;
      if (detail === "accepted" || detail === "rejected") setConsent(detail);
    };

    window.addEventListener("tok9:cookie-consent", handleConsent as EventListener);
    return () => window.removeEventListener("tok9:cookie-consent", handleConsent as EventListener);
  }, []);

  const currentPath = useMemo(() => {
    const query = searchParams?.toString();
    return query ? `${pathname}?${query}` : pathname;
  }, [pathname, searchParams]);

  useEffect(() => {
    if (consent !== "accepted" || !measurementId || !window.gtag || !currentPath) return;
    window.gtag("config", measurementId, {
      page_path: currentPath,
      anonymize_ip: true
    });
  }, [consent, currentPath]);

  if (consent !== "accepted" || !measurementId) return null;

  return (
    <>
      <Script
        id="google-analytics"
        src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics-config" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${measurementId}', {
            anonymize_ip: true,
            send_page_view: false
          });
        `}
      </Script>
    </>
  );
}
