import GettingStartedContent from "./GettingStartedContent";
import { buildLocalizedPageMetadata, type LocalizedMetadataProps } from "@/lib/seo";

export const generateMetadata = (props: LocalizedMetadataProps) =>
  buildLocalizedPageMetadata(
    props,
    "/getting-started",
    "Getting Started",
    "Step-by-step guidance for connecting, reviewing disclosures and navigating TOK9.",
  );

export default function GettingStartedPage() {
  return <GettingStartedContent />;
}



