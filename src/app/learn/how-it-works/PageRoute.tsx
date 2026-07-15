import LearnHowContent from "./LearnHowContent";
import { buildLocalizedPageMetadata, type LocalizedMetadataProps } from "@/lib/seo";

export const generateMetadata = (props: LocalizedMetadataProps) =>
  buildLocalizedPageMetadata(
    props,
    "/learn/how-it-works",
    "How TOK9 Works",
    "Detailed explanations of TOK9 blockchain execution, asset lifecycle and governance mechanisms.",
  );

export default function LearnHowItWorksPage() {
  return <LearnHowContent />;
}



