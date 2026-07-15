import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import "../globals.css";
import { Navbar } from "@/components/Navbar";
import { MainContent } from "@/components/MainContent";
import { SiteFooter } from "@/components/SiteFooter";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import { I18nProvider } from "@/components/i18n/I18nProvider";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getSiteUrl } from "@/lib/seo";
import { isSupportedLocale, SUPPORTED_LOCALES } from "@/lib/i18n/config";

export const dynamicParams = false;

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: { default: "TOK9", template: "%s | TOK9" },
  description: "TOK9 is a digital infrastructure framework for regulated digital asset coordination.",
  applicationName: "TOK9",
  authors: [{ name: "RSD TEC LDA" }],
  creator: "RSD TEC LDA",
  publisher: "RSD TEC LDA",
  icons: {
    icon: "/images/logos/logo.png",
    shortcut: "/images/logos/logo.png",
    apple: "/images/logos/logo.png",
  },
  manifest: "/manifest.webmanifest",
};

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }));
}

export default async function LocaleRootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isSupportedLocale(locale)) notFound();

  const dictionary = await getDictionary(locale);
  const siteUrl = getSiteUrl();
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "TOK9",
    url: siteUrl,
    logo: `${siteUrl}/images/logos/logo.png`,
  };
  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "TOK9",
    url: siteUrl,
    inLanguage: locale,
  };

  return (
    <html lang={locale}>
      <body className="min-h-screen">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }} />
        <I18nProvider dictionary={dictionary} locale={locale}>
          <div className="flex min-h-screen flex-col">
            <Suspense fallback={null}>
              <GoogleAnalytics />
            </Suspense>
            <Navbar />
            <MainContent>{children}</MainContent>
            <SiteFooter />
          </div>
        </I18nProvider>
      </body>
    </html>
  );
}
