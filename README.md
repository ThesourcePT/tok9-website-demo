# TOK9 Website Demo

> [!IMPORTANT]
> **DEMO REPOSITORY:** This repository is provided for portfolio and technical
> demonstration purposes. It may contain limitations, incomplete integrations,
> or errors and is not guaranteed to be 100% functional in every environment.
> This is a separately maintained, sanitized public edition; the complete
> operational repositories and their histories are private. To request access for a
> legitimate technical or commercial evaluation, contact
> [xavidsilva@gmail.com](mailto:xavidsilva@gmail.com).

Complete, self-contained demonstration edition of a multilingual institutional
website for an EVM ecosystem. It showcases production-oriented frontend
engineering without containing the private TOK9 website repository,
infrastructure, deployment credentials, marketplace logic, or smart contracts.

> This demonstration project showcases engineering and architectural
> capabilities. It may share refactored presentation components with private
> work, but contains no customer data, credentials, private operational history,
> proprietary workflows, or private infrastructure.

## What this demonstrates

- Next.js 16 App Router, React 19, TypeScript and Tailwind CSS.
- Seven locales with canonical URLs and language alternates.
- Static generation, metadata, Open Graph images, sitemap and robots rules.
- Responsive navigation and accessible institutional content.
- Feature-gated links to optional ecosystem applications.
- ESLint, strict type checking, production builds and Playwright regression tests.
- GitHub Actions quality checks with no production dependencies.

## Run locally

Requirements: Node.js `22.23.1` and npm 10.

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000/en`.

## Quality checks

```bash
npm run lint
npm run typecheck
npm run build
npm run test:ui
npm audit
```

The browser tests expect a successful production build and start the generated
site on port 3100.

## Safe demo configuration

Only `NEXT_PUBLIC_*` settings are supported. The checked-in example disables
external applications and analytics. The repository does not require RPC URLs,
wallet configuration, contract addresses, server credentials, or deployment
keys.

## Repository boundary

This demo contains only the public institutional presentation layer. Protocol
implementations, marketplace operations, private infrastructure, production
runbooks, and disaster-recovery material are deliberately out of scope.

## Licence

MIT. See [LICENSE](LICENSE).

See [DEMO_NOTICE.md](DEMO_NOTICE.md) for the demonstration and access terms.
