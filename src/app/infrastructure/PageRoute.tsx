import { DocHero } from "@/components/DocHero";
import { buildLocalizedPageMetadata, type LocalizedMetadataProps } from "@/lib/seo";
import InfrastructureTopics from "./InfrastructureTopics";

export const generateMetadata = (props: LocalizedMetadataProps) =>
  buildLocalizedPageMetadata(
    props,
    "/architecture",
    "Architecture",
    "Permissioned DLT architecture with deterministic execution logic and institutional governance.",
  );

export default function InfrastructurePage() {
  return (
    <div className="flex flex-col gap-0">
      <DocHero titleKey="pages.architecture.hero.title" paragraphKeys={["pages.architecture.hero.body1"]} />
      <InfrastructureTopics />
    </div>
  );
}
