"use client";

import type { ReactNode } from "react";
import { Container } from "@/components/Container";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CookieConsentBanner } from "@/components/CookieConsentBanner";

export function MainContent({ children }: { children: ReactNode }) {
  return (
    <main className="flex-1 pb-16" style={{ paddingTop: "var(--app-header-height)" }}>
      <Container className="flex flex-col">
        <Breadcrumbs />
        {children}
      </Container>
      <CookieConsentBanner />
    </main>
  );
}
