"use client";

import { useState } from "react";
import { useI18n } from "@/components/i18n/I18nProvider";

type TopicId = "platform" | "compliance" | "fees" | "operations" | "risk" | "access";

type FaqItem = {
  q: string;
  a: string;
};

export default function FaqTopics() {
  const { tm } = useI18n();
  const topics = tm<Array<{ id: TopicId; label: string }>>("pages.faq.topics") ?? [];
  const groupedFaqs = tm<Record<TopicId, FaqItem[]>>("pages.faq.items") ?? ({} as Record<TopicId, FaqItem[]>);
  const [activeTopic, setActiveTopic] = useState<TopicId>("platform");
  const [isTopicMenuOpen, setIsTopicMenuOpen] = useState(false);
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
            <span className="truncate pr-3">{topics.find((topic) => topic.id === activeTopic)?.label}</span>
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
              {topics.map((topic) => {
                const isActive = topic.id === activeTopic;
                return (
                  <button
                    key={topic.id}
                    type="button"
                  aria-pressed={isActive}
                    onClick={() => {
                      setActiveTopic(topic.id);
                      setIsTopicMenuOpen(false);
                    }}
                    className={`typo-topic-nav ${
                      isActive ? "bg-secondary/5 font-semibold text-ink" : "text-secondary/60 hover:bg-secondary/5 hover:text-ink"
                    }`}
                  >
                    {topic.label}
                  </button>
                );
              })}
            </div>
          ) : null}
        </div>

        <div className="hidden gap-2 border-b border-secondary/15 pb-2 lg:flex lg:flex-col lg:border-b-0 lg:border-r lg:pb-0 lg:pr-8">
          {topics.map((topic) => {
            const isActive = topic.id === activeTopic;
            return (
              <button
                key={topic.id}
                type="button"
                  aria-pressed={isActive}
                onClick={() => setActiveTopic(topic.id)}
                className={`typo-topic-nav ${
                  isActive ? "bg-secondary/5 font-semibold text-ink" : "text-secondary/60 hover:bg-secondary/5 hover:text-ink"
                }`}
              >
                {topic.label}
                {isActive && <span className="absolute -right-8 top-0 hidden h-full w-1 bg-brand lg:block" />}
              </button>
            );
          })}
        </div>
      </aside>

      <div className="col-span-12 lg:col-span-8 lg:pl-8">
        {topics.map((topic) => (
        <section key={topic.id} hidden={topic.id !== activeTopic} className="content-fade-in flex max-w-4xl flex-col gap-6 lg:max-w-none">
          <h2 className="typo-section-title text-ink">{topic.label}</h2>
          <div className="flex flex-col gap-6">
            {(groupedFaqs[topic.id] ?? []).map((item) => (
              <article key={item.q} className="flex flex-col gap-2">
                <h3 className="typo-subsection-title text-ink">{item.q}</h3>
                <p className="text-lg leading-[1.7] text-secondary/75">{item.a}</p>
              </article>
            ))}
          </div>
        </section>
        ))}
      </div>
    </section>
  );
}
