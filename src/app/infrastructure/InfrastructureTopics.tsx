"use client";

import { useState } from "react";
import { useI18n } from "@/components/i18n/I18nProvider";

type TopicId = "core" | "nodes" | "asset" | "governance" | "settlement" | "docs" | "resilience";

type TopicNav = {
  id: TopicId;
  label: string;
};

type TopicSection = {
  title: string;
  paragraphs: string[];
  intro?: string;
  bullets?: string[];
  closing?: string;
};

const BulletList = ({ items }: { items: string[] }) => (
  <ul className="list-disc space-y-2 pl-5 typo-body text-secondary/75">
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);

export default function InfrastructureTopics() {
  const { tm } = useI18n();
  const topics = tm<TopicNav[]>("pages.architecture.topics") ?? [];
  const sections = tm<Record<TopicId, TopicSection>>("pages.architecture.sections") ?? ({} as Record<TopicId, TopicSection>);
  const [activeTopic, setActiveTopic] = useState<TopicId>("core");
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
        {topics.map((topic) => {
          const section = sections[topic.id];
          return section ? (
          <section key={topic.id} hidden={topic.id !== activeTopic} className="content-fade-in flex max-w-4xl flex-col gap-5 lg:max-w-none">
            <h2 className="typo-section-title text-ink">{section.title}</h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="typo-body text-secondary/75">
                {paragraph}
              </p>
            ))}
            {section.intro ? <p className="typo-body text-secondary/75">{section.intro}</p> : null}
            {section.bullets ? <BulletList items={section.bullets} /> : null}
            {section.closing ? <p className="typo-body text-secondary/75">{section.closing}</p> : null}
          </section>
          ) : null;
        })}
      </div>
    </section>
  );
}
