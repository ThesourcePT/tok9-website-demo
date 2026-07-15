import { DocHero } from "@/components/DocHero";
import { buildLocalizedPageMetadata, type LocalizedMetadataProps } from "@/lib/seo";
import FaqTopics from "./FaqTopics";

export const generateMetadata = (props: LocalizedMetadataProps) =>
  buildLocalizedPageMetadata(
    props,
    "/faq",
    "FAQ",
    "Institutional FAQ covering TOK9 operations, fees, compliance readiness and risk considerations.",
  );

export default function FaqPage() {
  return (
    <div className="flex flex-col gap-0">
      <DocHero titleKey="pages.faq.hero.title" paragraphKeys={["pages.faq.hero.body1"]} />
      <FaqTopics />
    </div>
  );
}
