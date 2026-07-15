import ContactContent from "./ContactContent";
import { buildLocalizedPageMetadata, type LocalizedMetadataProps } from "@/lib/seo";

export const generateMetadata = (props: LocalizedMetadataProps) =>
  buildLocalizedPageMetadata(props, "/contact", "Contact", "Contact TOK9 for support, institutional enquiries or security disclosure.");

export default function ContactPage() {
  return <ContactContent />;
}



