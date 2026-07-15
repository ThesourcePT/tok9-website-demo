"use client";

import { useI18n } from "@/components/i18n/I18nProvider";

export default function ContactContent() {
  const { t } = useI18n();

  return (
    <div className="flex max-w-3xl flex-col gap-8">
      <h1 className="text-3xl font-semibold text-ink">{t("pages.contact.title")}</h1>

      <section className="card flex flex-col gap-3 p-6">
        <h2 className="text-xl font-semibold text-ink">{t("pages.contact.channels")}</h2>
        <p className="text-secondary/70">
          {t("pages.contact.general")}: <a className="underline" href="mailto:support@toknine.com">support@toknine.com</a>
        </p>
        <p className="text-secondary/70">
          {t("pages.contact.institutional")}: <a className="underline" href="mailto:invest@toknine.com">invest@toknine.com</a>
        </p>
        <p className="text-secondary/70">
          {t("pages.contact.security")}: <a className="underline" href="mailto:security@toknine.com">security@toknine.com</a>
        </p>
        <p className="text-secondary/60">{t("pages.contact.response")}</p>
      </section>
    </div>
  );
}
