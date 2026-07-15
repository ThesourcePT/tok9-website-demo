"use client";

import { useI18n } from "@/components/i18n/I18nProvider";

export default function OverviewContent() {
  const { t } = useI18n();

  return (
    <div className="flex flex-col gap-0">
      <section className="full-bleed -mt-8 border-b border-secondary/15 bg-gray002 py-16 md:py-20">
        <div className="layout-shell">
          <div className="layout-grid-12">
            <div className="col-span-12 flex flex-col gap-5 lg:col-span-8 lg:col-start-3">
              <h1 className="typo-hero-title text-ink">{t("pages.overview.title")}</h1>
            </div>
          </div>
        </div>
      </section>

      <section className="layout-grid-12 py-10 md:py-12">
        <div className="layout-content-8">
          <section className="flex flex-col gap-5">
            <p className="typo-body text-secondary/75">{t("pages.overview.p1")}</p>
            <p className="typo-body text-secondary/75">{t("pages.overview.p2")}</p>
            <p className="typo-body text-secondary/75">{t("pages.overview.p3")}</p>
            <p className="typo-body text-secondary/75">{t("pages.overview.p4")}</p>
            <p className="typo-body text-secondary/75">{t("pages.overview.p5")}</p>
            <p className="typo-body text-secondary/75">{t("pages.overview.p6")}</p>
          </section>
        </div>
      </section>
    </div>
  );
}
