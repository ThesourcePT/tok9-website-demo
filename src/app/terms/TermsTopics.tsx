"use client";

import { useState } from "react";
import { useI18n } from "@/components/i18n/I18nProvider";

type TopicId =
  | "corporate-information"
  | "general-provisions"
  | "definitions"
  | "eligibility"
  | "account-and-wallet"
  | "platform-services"
  | "user-obligations"
  | "fees"
  | "compliance-and-aml"
  | "suspension-and-termination"
  | "limitation-of-liability"
  | "intellectual-property"
  | "data-protection"
  | "force-majeure"
  | "dispute-resolution"
  | "amendments";

type ContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "list"; intro?: string; items: string[] };

type Topic = {
  id: TopicId;
  label: string;
  title: string;
  blocks: ContentBlock[];
};

export default function TermsTopics() {
  const { tm } = useI18n();
  const topics = tm<Topic[]>("pages.terms.topics") ?? [];
  const [activeTopic, setActiveTopic] = useState<TopicId>("corporate-information");
  const [isTopicMenuOpen, setIsTopicMenuOpen] = useState(false);
  const topic = topics.find((item) => item.id === activeTopic) ?? topics[0];

  if (!topic) return null;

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
            <span className="truncate pr-3">{topic.label}</span>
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
              {topics.map((item) => {
                const isActive = item.id === activeTopic;
                return (
                  <button
                    key={item.id}
                    type="button"
                  aria-pressed={isActive}
                    onClick={() => {
                      setActiveTopic(item.id);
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
          {topics.map((item) => {
            const isActive = item.id === activeTopic;

            return (
              <button
                key={item.id}
                type="button"
                  aria-pressed={isActive}
                onClick={() => setActiveTopic(item.id)}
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
        {topics.map((item) => (
        <section key={item.id} hidden={item.id !== activeTopic} className="content-fade-in flex max-w-4xl flex-col gap-5 lg:max-w-none">
          <h2 className="typo-section-title text-ink">{item.title}</h2>
          {item.blocks.map((block, index) => {
            if (block.type === "paragraph") {
              const isEmailLine = block.text.startsWith("Email:");
              if (isEmailLine) {
                return (
                  <p key={`${item.id}-${index}`} className="typo-body text-secondary/75">
                    Email:{" "}
                    <a className="underline" href="mailto:support@toknine.com">
                      support@toknine.com
                    </a>
                  </p>
                );
              }

              return (
                <p key={`${item.id}-${index}`} className="typo-body text-secondary/75">
                  {block.text}
                </p>
              );
            }

            return (
              <div key={`${item.id}-${index}`} className="flex flex-col gap-3">
                {block.intro ? (
                  <p className="typo-body text-secondary/75">{block.intro}</p>
                ) : null}
                <ul className="list-disc space-y-2 pl-5 typo-body text-secondary/75">
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            );
          })}
        </section>
        ))}
      </div>
    </section>
  );
}
