import { DocHero } from "@/components/DocHero";
import { buildLocalizedPageMetadata, type LocalizedMetadataProps } from "@/lib/seo";
import RegulatoryTopics from "./RegulatoryTopics";

export const generateMetadata = (props: LocalizedMetadataProps) =>
  buildLocalizedPageMetadata(
    props,
    "/regulatory",
    "Regulatory",
    "Operational regulatory alignment for institutional-grade digital market infrastructure.",
  );

export default function RegulatoryPage() {
  return (
    <div className="flex flex-col gap-0">
      <DocHero
        titleKey="pages.regulatory.hero.title"
        paragraphKeys={["pages.regulatory.hero.body1", "pages.regulatory.hero.body2"]}
      />
      <RegulatoryTopics />
    </div>
  );
}
