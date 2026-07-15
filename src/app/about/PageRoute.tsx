import { DocHero } from "@/components/DocHero";
import { buildLocalizedPageMetadata, type LocalizedMetadataProps } from "@/lib/seo";
import AboutTopics from "./AboutTopics";

export const generateMetadata = (props: LocalizedMetadataProps) =>
  buildLocalizedPageMetadata(
    props,
    "/about",
    "About Tok9",
    "Learn about TOK9, its operating company RSD TEC LDA, mission, governance model and regulatory posture.",
  );

export default function AboutPage() {
  return (
    <div className="flex flex-col gap-0">
      <DocHero
        titleKey="pages.about.hero.title"
        paragraphKeys={["pages.about.hero.body1", "pages.about.hero.body2"]}
      />
      <AboutTopics />
    </div>
  );
}



