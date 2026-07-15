import HomeClient from "./HomeClient";
import { buildLocalizedPageMetadata, type LocalizedMetadataProps } from "@/lib/seo";

export const generateMetadata = (props: LocalizedMetadataProps) =>
  buildLocalizedPageMetadata(
    props,
    "/",
    "Digital Infrastructure for Regulated Asset Markets",
    "TOK9 is a digital infrastructure framework for regulated asset markets, structured coordination and tokenized asset operations.",
  );

export default function HomePage() {
  return <HomeClient />;
}


