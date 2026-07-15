import OverviewContent from "./OverviewContent";
import { buildLocalizedPageMetadata, type LocalizedMetadataProps } from "@/lib/seo";

export const generateMetadata = (props: LocalizedMetadataProps) =>
  buildLocalizedPageMetadata(props, "/overview", "Overview", "Operational infrastructure overview for regulated digital asset coordination.");

export default function OverviewPage() {
  return <OverviewContent />;
}
