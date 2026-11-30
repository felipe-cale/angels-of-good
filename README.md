# Angels of Good

A multilingual Christmas 2026 toy campaign for Anjos do Bem, a community action group in Rio de Janeiro. Built with Next.js App Router, TypeScript and React. English is the default; Portuguese and Spanish are available in the language selector.

## Development

Use Node 22.13+ or 24 and npm. Run `npm ci`, `npm run dev`. Checks: `npm run lint`, `npm run typecheck`, `npm test`, `npm run build`, `npm run test:e2e` (install Playwright browsers first).

## Payment configuration

**Temporary testing configuration:** at the requester's explicit direction, production may temporarily point to San Pedro recipient `NS66C`. A completed payment goes to San Pedro, not Anjos do Bem. Do not promote the campaign until the correct recipient is configured and verified. Set `NEXT_PUBLIC_NICKY_RECIPIENT_ID`, `NEXT_PUBLIC_DONATIONS_ENABLED`, and the explicit `NEXT_PUBLIC_ALLOW_REFERENCE_TEST` in the production environment. Replace the recipient and redeploy after verifying it. See [payment integration](docs/payment-integration.md) and [reverse engineering](docs/reverse-engineering.md).

## Content and rights

Photographs from the provided previous Children's Day event were authorized for publication by the requester. They are not photos of Christmas 2026. Original files and videos are excluded; see [content sources](docs/content-sources.md). The code is made available under MIT; this license does not grant rights to photographs or names.

## Deployment

Connect this repository to Vercel, configure environment variables for production, and deploy `main`. Environment changes require a new deployment because public Next.js variables are embedded at build time. Keep preview values disabled. No server-side secrets are required.
