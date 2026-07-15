"use client";

import { useI18n } from "@/components/i18n/I18nProvider";
import { explorerUrl, statsEnabled, statsUrl } from "@/lib/public-links";

export default function TransparencyContent() {
  const { t, tm } = useI18n();
  const items = tm<Array<{ title: string; body: string }>>("pages.transparency.items") ?? [];

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-8">
      <section className="space-y-3">
        <h1 className="text-4xl font-semibold text-ink">{t("pages.transparency.title")}</h1>
        <p className="text-secondary/70">{t("pages.transparency.intro")}</p>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        {items.map((item) => (
          <div key={item.title} className="card flex flex-col gap-3 p-6">
            <h2 className="text-xl font-semibold text-ink">{item.title}</h2>
            <p className="text-secondary/70">{item.body}</p>
          </div>
        ))}
      </section>

      <div className="card flex flex-col gap-4 p-6">
        {statsEnabled && statsUrl ? (
          <a href={statsUrl} target="_blank" rel="noreferrer" className="button-primary w-fit">
            {t("pages.transparency.stats")}
          </a>
        ) : null}
        {explorerUrl ? (
          <a href={explorerUrl} target="_blank" rel="noreferrer" className="w-fit text-sm text-secondary/60 underline">
            {t("pages.transparency.explorer")}
          </a>
        ) : null}
      </div>
    </div>
  );
}
