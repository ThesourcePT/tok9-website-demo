import { DocHero } from "@/components/DocHero";
import { buildLocalizedPageMetadata, type LocalizedMetadataProps } from "@/lib/seo";
import HowToInvestTopics from "./HowToInvestTopics";

export const generateMetadata = (props: LocalizedMetadataProps) =>
  buildLocalizedPageMetadata(
    props,
    "/participation",
    "Participation",
    "Institutional participation framework covering investor access, onboarding and asset issuance.",
  );

export default function HowToInvestPage() {
  return (
    <div className="flex flex-col gap-0">
      <DocHero titleKey="pages.participation.hero.title" paragraphKeys={["pages.participation.hero.body1"]} />
      <HowToInvestTopics />
    </div>
  );
}



