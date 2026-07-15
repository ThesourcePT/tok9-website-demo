"use client";

import { useI18n } from "@/components/i18n/I18nProvider";
import { LocalizedLink } from "@/components/i18n/LocalizedLink";
import { marketplaceEnabled, marketplaceUrl } from "@/lib/public-links";

export default function GettingStartedContent() {
  const { t, tm } = useI18n();
  const steps = tm<Array<{ title: string; body: string; primary?: string; secondary?: string }>>("pages.gettingStarted.steps") ?? [];

  return (
    <div className="flex flex-col gap-10">
      <section className="flex flex-col gap-3">
        <LocalizedLink href="/" className="text-sm font-semibold text-secondary/60 hover:text-secondary">
          {t("pages.gettingStarted.back")}
        </LocalizedLink>
        <h1 className="text-4xl font-semibold text-ink">{t("pages.gettingStarted.title")}</h1>
        <p className="max-w-2xl text-secondary/60">{t("pages.gettingStarted.intro")}</p>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        {steps.map((step, index) => (
          <div key={`${step.title}-${index}`} className="card p-6">
            <h2 className="text-xl font-semibold text-ink">{step.title}</h2>
            <p className="mt-2 text-sm text-secondary/60">{step.body}</p>
            {marketplaceEnabled && marketplaceUrl && (step.primary || step.secondary) ? (
              <div className="mt-4 flex gap-3">
                {step.primary ? (
                  <a href={index === 3 ? marketplaceUrl : `${marketplaceUrl}/my-assets`} className={index === 3 ? "button-accent" : "button-ghost"}>
                    {step.primary}
                  </a>
                ) : null}
                {step.secondary ? (
                  <a href={`${marketplaceUrl}/connect`} className="button-ghost">
                    {step.secondary}
                  </a>
                ) : null}
              </div>
            ) : null}
          </div>
        ))}
      </section>
    </div>
  );
}
