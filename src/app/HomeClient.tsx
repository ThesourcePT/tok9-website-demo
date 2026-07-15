"use client";

import Image from "next/image";
import { LocalizedLink } from "@/components/i18n/LocalizedLink";
import { useI18n } from "@/components/i18n/I18nProvider";

const HERO_SIDE_IMAGE = "/images/hero/Background.png";
const SECONDARY_SECTION_IMAGE = "/images/home/bg03.png";
const CAPABILITIES_DEVICE_IMAGE = "/images/icons/core-capabilities-device.png";

const capabilityItems = [
  {
    key: "interoperability",
    icon: "/images/icons/Frame-62.svg"
  },
  {
    key: "audit",
    icon: "/images/icons/Frame-61.svg"
  },
  {
    key: "deterministic",
    icon: "/images/icons/Frame-67.svg"
  },
  {
    key: "regulatory",
    icon: "/images/icons/Frame-60.svg"
  }
] as const;

export default function HomeClient() {
  const { t } = useI18n();

  return (
    <div className="full-bleed -mb-16 flex flex-col gap-0 bg-gray002">
      <section className="bg-white py-24 md:py-32">
        <div className="layout-shell">
          <div className="layout-grid-12 items-center gap-y-10">
            <div className="col-span-12 flex flex-col gap-8 lg:col-span-6 lg:col-start-2">
              <h1 className="typo-hero-title text-ink">
                {t("home.hero.title")}
              </h1>
              <p className="typo-body text-secondary/85">
                {t("home.hero.description")}
              </p>
              <div className="flex flex-wrap gap-3">
                <LocalizedLink href="/architecture" className="button-primary">
                  {t("header.architecture")}
                </LocalizedLink>
                <LocalizedLink href="/integration" className="button-ghost">
                  {t("header.integration")}
                </LocalizedLink>
              </div>
            </div>
            <div className="col-span-12 lg:col-span-4">
              <div className="media-surface h-[280px] w-full md:h-[360px] lg:h-[420px]">
                <Image
                  src={HERO_SIDE_IMAGE}
                  alt="Digital infrastructure visual"
                  fill
                  className="object-cover object-center"
                  sizes="(min-width: 1024px) 38vw, 100vw"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray002 py-24 md:py-32">
        <div className="layout-shell">
          <div className="layout-grid-12">
            <div className="col-span-12 flex flex-col gap-6 lg:col-span-10 lg:col-start-2">
              <h2 className="typo-hero-title text-ink">
                {t("home.operations.title")}
              </h2>
              <p className="typo-body text-secondary/80">
                {t("home.operations.p1")}
              </p>
              <p className="typo-body text-secondary/80">
                {t("home.operations.p2")}
              </p>
              <p className="typo-body text-secondary/80">
                {t("home.operations.p3")}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-24 md:py-32">
        <div className="layout-shell">
          <div className="layout-grid-12 items-center gap-y-10">
            <div className="col-span-12 lg:col-span-5 lg:col-start-2">
              <div className="media-surface">
                <div className="relative aspect-[4/3] w-full">
                  <Image src={SECONDARY_SECTION_IMAGE} alt="Institutional workflow" fill className="object-cover" sizes="50vw" />
                </div>
              </div>
            </div>
            <div className="col-span-12 flex flex-col gap-5 lg:col-span-5">
              <h3 className="typo-section-title text-ink">{t("home.model.title")}</h3>
              <p className="typo-body-sm text-secondary/75">
                {t("home.model.p1")}
              </p>
              <p className="typo-body-sm text-secondary/75">
                {t("home.model.p2")}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray002 py-24 md:py-32">
        <div className="layout-shell">
          <div className="layout-grid-12">
            <div className="col-span-12 flex flex-col items-center gap-8 text-center">
              <div className="flex flex-col gap-4">
                <h3 className="text-4xl font-semibold tracking-[-0.03em] text-ink">
                  {t("home.capabilities.title")}
                </h3>
              </div>

              <div className="relative mt-8 w-full max-w-4xl">
                <div className="relative mx-auto my-8 aspect-[1546/775] w-full max-w-[860px]">
                  <Image
                    src={CAPABILITIES_DEVICE_IMAGE}
                    alt="Core capabilities visual"
                    fill
                    className="object-contain"
                    sizes="(min-width: 1024px) 760px, 100vw"
                  />
                </div>
              </div>

              <div className="grid w-full gap-8 pt-2 md:grid-cols-2 md:gap-x-14 md:gap-y-10">
                {capabilityItems.map((item) => (
                  <article key={item.key} className="mx-auto flex max-w-sm flex-col items-center gap-4 text-center">
                    <div className="inline-flex h-12 w-12 items-center justify-center">
                      <Image src={item.icon} alt="" width={48} height={48} className="h-12 w-12 object-contain" />
                    </div>
                    <div className="space-y-3">
                      <h4 className="text-lg font-semibold text-ink">
                        {t(`home.capabilities.items.${item.key}.title`)}
                      </h4>
                      <p className="text-base leading-7 text-secondary/72">
                        {t(`home.capabilities.items.${item.key}.text`)}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
