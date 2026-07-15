import { DocHero } from "@/components/DocHero";
import { buildLocalizedPageMetadata, type LocalizedMetadataProps } from "@/lib/seo";
import SecurityModelTopics from "./SecurityModelTopics";

export const generateMetadata = (props: LocalizedMetadataProps) =>
  buildLocalizedPageMetadata(
    props,
    "/security-model",
    "Security Model",
    "Overview of TOK9 protocol security architecture and operational security model.",
  );

export default function SecurityModelPage() {
  return (
    <div className="flex flex-col gap-0">
      <DocHero titleKey="pages.securityModel.hero.title" paragraphKeys={["pages.securityModel.hero.body1"]} />
      <SecurityModelTopics />
    </div>
  );
}
