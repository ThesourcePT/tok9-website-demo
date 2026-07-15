export const dynamic = "force-static";

import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "TOK9",
    short_name: "TOK9",
    description: "Digital infrastructure for regulated digital asset markets.",
    start_url: "/en",
    display: "standalone",
    background_color: "#07111C",
    theme_color: "#07111C",
    icons: [
      {
        src: "/images/logos/logo.png",
        sizes: "500x500",
        type: "image/png",
      },
    ],
  };
}
