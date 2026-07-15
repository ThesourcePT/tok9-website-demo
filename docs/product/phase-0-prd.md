# TOK9 Institutional Website — Phase 0 PRD

Status: implemented and hardened
Owner: RSD TEC LDA (accountable individual to be assigned)
Source: repository boundary defined during the 2026-07-11 separation
Baseline verified: 2026-07-13

## Objective

Provide a public, multilingual institutional website for TOK9 without embedding Marketplace operations, wallet flows, contract clients or deployment credentials.

## In scope

- Institutional overview and company information.
- Reference architecture, integration and security explanations.
- Regulatory posture, privacy, terms and risk disclosures.
- Public documentation and contact information.
- Feature-gated links to external TOK9 applications only while those services are production-ready and available over valid HTTPS.
- English, Portuguese, French, Spanish, German, Russian and Chinese routes.

## Out of scope

- Wallet connection or transaction signing.
- Buy, sell, listing, portfolio and activity flows.
- Marketplace ABI, RPC and contract-address configuration.
- TOK9 Core, the canonical TOK9 Protocol and future protocol smart contracts.
- A dated public roadmap until ownership and milestones are approved.

## Acceptance Criteria

- [x] Every public route builds and returns a successful response.
- [x] Locale, canonical URL, alternate links, and document language agree.
- [x] Missing localized fields fall back safely without blank sections.
- [x] Legacy localized routes permanently redirect to one canonical route.
- [x] Unavailable external services are not linked.
- [x] Analytics loads only after explicit consent and only when configured.
- [x] Operational Marketplace localization and unused Marketplace assets are absent.
- [x] Lint, strict TypeScript, production build, and Playwright tests run in CI.
- [x] Production runs on the declared Node version behind a loopback-only application port.
- [x] Production exposes a health endpoint and security headers through Nginx.

## Operational Baseline

- Demonstration origin: configured through `NEXT_PUBLIC_SITE_URL`; CI uses
  `https://demo.example.com` and does not contact production services.
- Locales: English, Portuguese, French, Spanish, German, Russian, and Chinese.
- Runtime: Node.js 22.23.1, Next.js 16.2.10, and React 19.2.7.
- Marketplace: external and enabled through a public feature flag after HTTPS verification.
- Stats: external and disabled until its TLS certificate is renewed and verified.
- Application listener: `127.0.0.1:3000`, proxied by Nginx.

## Content governance

Architecture and protocol statements describe a target reference architecture unless backed by a deployed, verified implementation. Regulatory, legal and security claims require review by their accountable owners before publication.
