import { DocHero } from "@/components/DocHero";
import { buildLocalizedPageMetadata, type LocalizedMetadataProps } from "@/lib/seo";
import TermsTopics from "./TermsTopics";

export const generateMetadata = (props: LocalizedMetadataProps) =>
  buildLocalizedPageMetadata(
    props,
    "/terms",
    "Terms & Conditions",
    "Terms and conditions governing the use of the TOK9 platform operated by RSD TEC LDA.",
  );

export default function TermsPage() {
  return (
    <div className="flex flex-col gap-0">
      <DocHero
        titleKey="pages.terms.hero.title"
        metaKey="pages.terms.hero.updated"
        paragraphKeys={["pages.terms.hero.body1", "pages.terms.hero.body2"]}
        bodyClassName="max-w-3xl typo-body-sm text-secondary/75"
      />
      <TermsTopics />
    </div>
  );
}
