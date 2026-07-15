"use client";

import { useI18n } from "./i18n/I18nProvider";

type DocHeroProps = {
  titleKey: string;
  paragraphKeys?: string[];
  metaKey?: string;
  bodyClassName?: string;
};

export function DocHero({ titleKey, paragraphKeys = [], metaKey, bodyClassName = "max-w-3xl typo-hero-lead text-secondary/85" }: DocHeroProps) {
  const { t } = useI18n();
  const title = t(titleKey);
  const meta = metaKey ? t(metaKey) : null;
  const paragraphs = paragraphKeys
    .map((key) => t(key))
    .filter((value, index) => value !== paragraphKeys[index]);

  return (
    <section className="full-bleed -mt-8 border-b border-secondary/15 bg-gray002 py-16 md:py-20">
      <div className="layout-shell">
        <div className="layout-grid-12">
          <div className="col-span-12 flex flex-col gap-5 lg:col-span-8 lg:col-start-3">
            <h1 className="typo-hero-title text-ink">{title}</h1>
            {meta && metaKey && meta !== metaKey ? <p className="text-base text-secondary/65 md:text-lg">{meta}</p> : null}
            {paragraphs.map((paragraph, index) => (
              <p key={`${titleKey}-${index}`} className={bodyClassName}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
