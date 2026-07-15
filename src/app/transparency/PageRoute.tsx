import TransparencyContent from "./TransparencyContent";
import { buildLocalizedPageMetadata, type LocalizedMetadataProps } from "@/lib/seo";

export const generateMetadata = (props: LocalizedMetadataProps) =>
  buildLocalizedPageMetadata(
    props,
    "/transparency",
    "Transparency",
    "Learn about TOK9 transparency, disclosures and governance visibility in digital asset markets.",
  );

export default function TransparencyPage() {
  return <TransparencyContent />;
}



