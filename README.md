# TOK9 — Demonstração do Website Institucional

[Português](#português) · [English](#english)

## Português

Edição pública, autónoma e sanitizada da camada de apresentação institucional TOK9.

> **Demonstração proprietária**
>
> O repositório é publicamente visível para avaliação, mas não é open source. A visibilidade não concede autorização para copiar, utilizar, modificar, redistribuir ou incorporar o código ou a documentação noutro projeto.

## Finalidade

Esta edição demonstra:

- arquitetura frontend com Next.js, React e TypeScript;
- apresentação institucional multilingue;
- geração estática e metadados;
- navegação responsiva e acessível;
- consentimento e ligações externas condicionais;
- testes de qualidade e regressão;
- configuração segura para demonstração.

Pode conter simplificações, integrações incompletas ou limitações próprias de uma demonstração. Não deve ser tratada como representação do estado produtivo.

## Fronteira

O repositório contém apenas a camada pública de apresentação. Não contém:

- Book of Truth completo;
- Marketplace;
- TOK9 Core Services;
- Smart Contracts ou ABIs;
- integração real de wallet;
- RPC ou infraestrutura blockchain;
- configuração, histórico ou runbooks de produção;
- credenciais, dados pessoais ou informação institucional confidencial.

## Posição arquitetural

O website é uma `Application` de apresentação. Não define comportamento do protocolo e não é autoridade de Governance, Identity, Compliance, Rights, Settlement ou Evidence.

```text
Website de demonstração
    ↓ conteúdo sanitizado
Utilizador
```

Qualquer descrição do protocolo é informativa e deve permanecer compatível com a edição pública aprovada do TOK9 Protocol.

## Stack

- Next.js;
- React;
- TypeScript;
- Tailwind CSS;
- geração estática;
- Playwright;
- CI de qualidade.

As versões suportadas encontram-se em `.nvmrc`, `package.json` e `package-lock.json`.

## Preparação local

```bash
nvm use
npm ci
cp .env.example .env.local
npm run dev
```

O ambiente deve usar exclusivamente valores sintéticos. A configuração de exemplo mantém integrações externas e analytics desativados por omissão.

## Validação

```bash
npm run lint
npm run typecheck
npm run build
npm run test:ui
npm audit
```

Os testes de browser pressupõem uma construção concluída. Um resultado positivo não constitui aprovação de segurança ou autorização de produção.

## Privacy by Design

Esta edição não deve conter:

- endereços de wallets, contratos ou autoridades;
- endpoints, IPs, topologia ou caminhos operacionais;
- nomes, emails ou outros dados pessoais reais;
- chaves, credenciais ou identificadores privados;
- documentos jurídicos, KYC/KYB ou informação bancária;
- capturas de ecrã ou metadados de ambientes internos;
- workflows proprietários não aprovados para demonstração.

Problemas de segurança devem ser comunicados pelo mecanismo privado de reporte do GitHub, sem incluir dados reais.

Consulte [SECURITY.md](SECURITY.md) e [DEMO_NOTICE.md](DEMO_NOTICE.md).

## Estado

| Dimensão | Estado |
|---|---|
| Demonstração pública sanitizada | Presente |
| Website operacional privado | Fora do âmbito |
| Integrações produtivas | Ausentes |
| Autoridade protocolar | Não |
| Garantia de completude | Não |

## Licenciamento

O código e a documentação originais TOK9 são proprietários e `UNLICENSED`. Não podem ser copiados nem utilizados sem licença prévia, expressa e escrita.

Consulte [LICENSE.md](LICENSE.md). Dependências de terceiros mantêm as licenças dos respetivos titulares.

Se uma versão anterior tiver sido disponibilizada sob licença MIT, os direitos validamente concedidos sobre essa versão histórica não são retroativamente revogados por esta alteração.

---

## English

Public, standalone and sanitised edition of the TOK9 institutional presentation layer.

> **Proprietary demonstration**
>
> This repository is publicly visible for evaluation purposes, but it is not open source. Visibility does not grant permission to copy, use, modify, redistribute or incorporate the code or documentation into another project.

### Purpose

This edition demonstrates:

- a frontend architecture based on Next.js, React and TypeScript;
- multilingual institutional presentation;
- static generation and metadata;
- responsive and accessible navigation;
- consent management and conditional external links;
- quality and regression tests;
- secure demonstration configuration.

It may contain simplifications, incomplete integrations or limitations inherent to a demonstration. It must not be treated as a representation of production status.

### Boundary

This repository contains only the public presentation layer. It does not contain:

- the complete Book of Truth;
- the Marketplace;
- TOK9 Core Services;
- Smart Contracts or ABIs;
- real wallet integration;
- RPC or blockchain infrastructure;
- production configuration, history or runbooks;
- credentials, personal data or confidential institutional information.

### Architectural position

The website is a presentation `Application`. It does not define protocol behaviour and is not an authority for Governance, Identity, Compliance, Rights, Settlement or Evidence.

```text
Demonstration website
    ↓ sanitised content
User
```

Any protocol description is informative and must remain compatible with the approved public edition of the TOK9 Protocol.

### Stack

- Next.js;
- React;
- TypeScript;
- Tailwind CSS;
- static generation;
- Playwright;
- quality CI.

Supported versions are defined in `.nvmrc`, `package.json` and `package-lock.json`.

### Local setup

```bash
nvm use
npm ci
cp .env.example .env.local
npm run dev
```

The environment must use synthetic values exclusively. The example configuration keeps external integrations and analytics disabled by default.

### Validation

```bash
npm run lint
npm run typecheck
npm run build
npm run test:ui
npm audit
```

Browser tests assume that a build has already been completed. A successful result does not constitute security approval or production authorisation.

### Privacy by Design

This edition must not contain:

- wallet, contract or authority addresses;
- endpoints, IP addresses, topology or operational paths;
- real names, email addresses or other personal data;
- keys, credentials or private identifiers;
- legal documents, KYC/KYB records or banking information;
- screenshots or metadata from internal environments;
- proprietary workflows not approved for demonstration.

Security issues must be reported through GitHub's private vulnerability-reporting mechanism without including real data.

See [SECURITY.md](SECURITY.md) and [DEMO_NOTICE.md](DEMO_NOTICE.md).

### Status

| Dimension | Status |
|---|---|
| Sanitised public demonstration | Present |
| Private operational website | Out of scope |
| Production integrations | Absent |
| Protocol authority | No |
| Completeness guarantee | No |

### Licensing

Original TOK9 code and documentation are proprietary and `UNLICENSED`. They may not be copied or used without a prior, express and written licence.

See [LICENSE.md](LICENSE.md). Third-party dependencies remain subject to their respective owners' licences.

If a previous version was made available under the MIT licence, rights validly granted for that historical version are not retroactively revoked by this change.
