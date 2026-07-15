"use client";

import { useState } from "react";
import { useI18n } from "@/components/i18n/I18nProvider";

type DocItem = {
  label: string;
  description: string;
  sections?: Array<{
    title: string;
    paragraphs: string[];
  }>;
};

export default function DocumentationTopics() {
  const { tm } = useI18n();
  const docs = tm<DocItem[]>("pages.docs.topics") ?? [];
  const [activeIndex, setActiveIndex] = useState(0);
  const [isTopicMenuOpen, setIsTopicMenuOpen] = useState(false);
  const activeDoc = docs[activeIndex];

  if (!activeDoc) return null;

  return (
    <section className="layout-grid-12 py-10 md:py-12">
      <aside className="col-span-12 lg:col-span-4 lg:pr-10">
        <div className="lg:hidden border-b border-secondary/15 pb-3">
          <button
            type="button"
            aria-expanded={isTopicMenuOpen}
            onClick={() => setIsTopicMenuOpen((value) => !value)}
            className="flex w-full items-center justify-between rounded-md border border-secondary/20 bg-white px-4 py-3 text-left text-sm font-semibold text-ink transition hover:bg-secondary/5"
          >
            <span className="truncate pr-3">{activeDoc.label}</span>
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-secondary/20 text-secondary/80">
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4">
                {isTopicMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 12l5-5 5 5" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 8l5 5 5-5" />
                )}
              </svg>
            </span>
          </button>
          {isTopicMenuOpen ? (
            <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {docs.map((item, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={`${item.label}-${index}-mobile`}
                    type="button"
                  aria-pressed={isActive}
                    onClick={() => {
                      setActiveIndex(index);
                      setIsTopicMenuOpen(false);
                    }}
                    className={`typo-topic-nav ${
                      isActive ? "bg-secondary/5 font-semibold text-ink" : "text-secondary/60 hover:bg-secondary/5 hover:text-ink"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          ) : null}
        </div>

        <div className="hidden gap-2 border-b border-secondary/15 pb-2 lg:flex lg:flex-col lg:border-b-0 lg:border-r lg:pb-0 lg:pr-8">
          {docs.map((item, index) => {
            const isActive = index === activeIndex;

            return (
              <button
                key={`${item.label}-${index}`}
                type="button"
                  aria-pressed={isActive}
                onClick={() => setActiveIndex(index)}
                className={`typo-topic-nav ${
                  isActive ? "bg-secondary/5 font-semibold text-ink" : "text-secondary/60 hover:bg-secondary/5 hover:text-ink"
                }`}
              >
                {item.label}
                {isActive && <span className="absolute -right-8 top-0 hidden h-full w-1 bg-brand lg:block" />}
              </button>
            );
          })}
        </div>
      </aside>

      <div className="col-span-12 lg:col-span-8 lg:pl-8">
        {docs.map((doc, index) => (
        <section key={doc.label} hidden={index !== activeIndex} className="content-fade-in flex max-w-4xl flex-col gap-5 lg:max-w-none">
          <h2 className="typo-section-title text-ink">{doc.label}</h2>
          <p className="typo-body text-secondary/75">{doc.description}</p>
          {doc.sections ? (
            <div className="flex flex-col gap-8">
              {doc.sections.map((section) => (
                <article key={section.title} className="flex flex-col gap-3">
                  {section.title !== doc.label ? (
                    <h3 className="text-2xl font-semibold text-ink md:text-3xl">{section.title}</h3>
                  ) : null}
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="typo-body-sm text-secondary/75">
                      {paragraph}
                    </p>
                  ))}
                </article>
              ))}
            </div>
          ) : null}
        </section>
        ))}
      </div>
    </section>
  );
}
