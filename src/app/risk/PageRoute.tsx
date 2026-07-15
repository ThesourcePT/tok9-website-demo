import { DocHero } from "@/components/DocHero";
import { buildLocalizedPageMetadata, type LocalizedMetadataProps } from "@/lib/seo";
import RiskTopics from "./RiskTopics";

export const generateMetadata = (props: LocalizedMetadataProps) =>
  buildLocalizedPageMetadata(
    props,
    "/risk",
    "Risk Disclosure",
    "Overview of key risks associated with digital asset ecosystems and TOK9 infrastructure participation.",
  );

export default function RiskPage() {
  return (
    <div className="flex flex-col gap-0">
      <DocHero titleKey="pages.risk.hero.title" paragraphKeys={["pages.risk.hero.body1"]} />
      <RiskTopics />
    </div>
  );
}



