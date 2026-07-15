import { DocHero } from "@/components/DocHero";
import { buildLocalizedPageMetadata, type LocalizedMetadataProps } from "@/lib/seo";
import IntegrationTopics from "./IntegrationTopics";

export const generateMetadata = (props: LocalizedMetadataProps) =>
  buildLocalizedPageMetadata(
    props,
    "/integration",
    "Integration",
    "Institutional role segregation across investors, regulated institutions and TOK9 infrastructure.",
  );

export default function HowItWorksPage() {
  return (
    <div className="flex flex-col gap-0">
      <DocHero
        titleKey="pages.integration.hero.title"
        paragraphKeys={["pages.integration.hero.body1", "pages.integration.hero.body2"]}
      />
      <IntegrationTopics />
    </div>
  );
}
