import { DocHero } from "@/components/DocHero";
import { buildLocalizedPageMetadata, type LocalizedMetadataProps } from "@/lib/seo";
import DocumentationTopics from "./DocumentationTopics";

export const generateMetadata = (props: LocalizedMetadataProps) =>
  buildLocalizedPageMetadata(props, "/docs", "Documentation", "Technical documentation for the TOK9 network and market layer.");

export default function LearnDocsPage() {
  return (
    <div className="flex flex-col gap-0">
      <DocHero titleKey="pages.docs.hero.title" paragraphKeys={["pages.docs.hero.body1"]} />
      <DocumentationTopics />
    </div>
  );
}
