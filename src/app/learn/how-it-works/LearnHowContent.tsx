"use client";

import { useI18n } from "@/components/i18n/I18nProvider";
import { marketplaceEnabled, marketplaceUrl } from "@/lib/public-links";

export default function LearnHowContent() {
  const { t, tm } = useI18n();
  const sections = tm<Array<{ title: string; body: string }>>("pages.learnHow.sections") ?? [];

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-8">
      <section className="flex flex-col gap-3">
        <h1 className="text-4xl font-semibold text-ink">{t("pages.learnHow.title")}</h1>
        <p className="text-secondary/70">{t("pages.learnHow.intro")}</p>
      </section>

      {sections.map((section) => (
        <section key={section.title} className="card flex flex-col gap-3 p-6">
          <h2 className="text-xl font-semibold text-ink">{section.title}</h2>
          <p className="text-secondary/70">{section.body}</p>
        </section>
      ))}

      {marketplaceEnabled && marketplaceUrl ? (
        <a href={marketplaceUrl} className="button-ghost w-fit">
          {t("pages.learnHow.cta")}
        </a>
      ) : null}
    </div>
  );
}
