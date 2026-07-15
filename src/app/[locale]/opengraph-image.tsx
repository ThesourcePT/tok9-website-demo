export const dynamic = "force-static";

import { ImageResponse } from "next/og";
import { SUPPORTED_LOCALES } from "@/lib/i18n/config";

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }));
}

export const alt = "TOK9 — Digital infrastructure for regulated asset markets";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          alignItems: "center",
          background: "linear-gradient(135deg, #101428 0%, #192448 65%, #00a86b 100%)",
          color: "white",
          display: "flex",
          height: "100%",
          justifyContent: "center",
          width: "100%",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 24, width: 960 }}>
          <div style={{ color: "#00ffa0", fontSize: 84, fontWeight: 700, letterSpacing: -4 }}>TOK9</div>
          <div style={{ fontSize: 46, fontWeight: 600, lineHeight: 1.15 }}>
            Digital infrastructure for regulated asset markets
          </div>
        </div>
      </div>
    ),
    size,
  );
}
