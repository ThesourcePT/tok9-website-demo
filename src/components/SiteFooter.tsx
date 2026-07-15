"use client";

import { useI18n } from "@/components/i18n/I18nProvider";
import { LocalizedLink } from "@/components/i18n/LocalizedLink";
import { Container } from "@/components/Container";
import { explorerUrl, marketplaceEnabled, marketplaceUrl } from "@/lib/public-links";

export function SiteFooter() {
  const { t } = useI18n();

  return (
    <footer className="border-t border-white/15 bg-secondary">
      <Container className="py-10 text-[15px] text-white/80">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-3">
            <p className="text-[13px] font-semibold uppercase tracking-wide text-white/60">{t("footer.platform")}</p>
            <LocalizedLink className="hover:text-white" href="/about">
              {t("footer.about")}
            </LocalizedLink>
            <LocalizedLink className="hover:text-white" href="/architecture">
              {t("header.architecture")}
            </LocalizedLink>
            <LocalizedLink className="hover:text-white" href="/integration">
              {t("header.integration")}
            </LocalizedLink>
            {marketplaceEnabled && marketplaceUrl ? (
              <a className="hover:text-white" href={marketplaceUrl}>
                {t("header.marketLayer")}
              </a>
            ) : null}
            {explorerUrl ? (
              <a className="hover:text-white" href={explorerUrl} target="_blank" rel="noreferrer">
                {t("footer.explorer")}
              </a>
            ) : null}
          </div>
          <div className="flex flex-col gap-3">
            <p className="text-[13px] font-semibold uppercase tracking-wide text-white/60">{t("footer.ecosystem")}</p>
            <LocalizedLink className="hover:text-white" href="/participation">
              {t("header.participation")}
            </LocalizedLink>
            <LocalizedLink className="hover:text-white" href="/faq">
              FAQ
            </LocalizedLink>
          </div>
          <div className="flex flex-col gap-3">
            <p className="text-[13px] font-semibold uppercase tracking-wide text-white/60">{t("footer.legal")}</p>
            <LocalizedLink className="hover:text-white" href="/terms">
              {t("footer.terms")}
            </LocalizedLink>
            <LocalizedLink className="hover:text-white" href="/privacy">
              {t("footer.privacy")}
            </LocalizedLink>
            <LocalizedLink className="hover:text-white" href="/risk">
              {t("footer.risk")}
            </LocalizedLink>
            <LocalizedLink className="hover:text-white" href="/security-model">
              {t("footer.securityModel")}
            </LocalizedLink>
            <LocalizedLink className="hover:text-white" href="/regulatory">
              {t("header.regulatory")}
            </LocalizedLink>
          </div>
          <div className="flex flex-col gap-3">
            <p className="text-[13px] font-semibold uppercase tracking-wide text-white/60">{t("footer.contact")}</p>
            <a className="hover:text-white" href="mailto:support@toknine.com">
              support@toknine.com
            </a>
            <a className="hover:text-white" href="mailto:invest@toknine.com">
              invest@toknine.com
            </a>
            <a className="hover:text-white" href="mailto:security@toknine.com">
              security@toknine.com
            </a>
          </div>
        </div>
        <div className="mt-10 text-[13px] text-white/50">{t("footer.copyright")}</div>
      </Container>
    </footer>
  );
}
