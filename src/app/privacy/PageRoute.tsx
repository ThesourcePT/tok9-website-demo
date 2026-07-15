import { DocHero } from "@/components/DocHero";
import { buildLocalizedPageMetadata, type LocalizedMetadataProps } from "@/lib/seo";
import PrivacyTopics from "./PrivacyTopics";

export const generateMetadata = (props: LocalizedMetadataProps) =>
  buildLocalizedPageMetadata(
    props,
    "/privacy",
    "Privacy Policy",
    "How personal data may be processed when interacting with TOK9 infrastructure and services.",
  );

export default function PrivacyPage() {
  return (
    <div className="flex flex-col gap-0">
      <DocHero
        titleKey="pages.privacy.hero.title"
        metaKey="pages.privacy.hero.updated"
        paragraphKeys={["pages.privacy.hero.body1"]}
      />
      <PrivacyTopics />
    </div>
  );
}



