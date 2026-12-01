# Nicky integration

Production points to the authorized Anjos do Bem Nicky recipient `0GFV1`. Any completed crypto payment goes to the configured Anjos do Bem recipient profile.

In Vercel Production set `NEXT_PUBLIC_NICKY_RECIPIENT_ID=0GFV1`, `NEXT_PUBLIC_DONATIONS_ENABLED=true`, and `NEXT_PUBLIC_ALLOW_REFERENCE_TEST=false`. The temporary San Pedro test recipient `NS66C` remains blocked by default in `src/lib/donation.ts` unless `NEXT_PUBLIC_ALLOW_REFERENCE_TEST=true`. Preview and local builds remain disabled by default. Checkout follows the observed URL shape documented in `reverse-engineering.md`. Amounts are paid via crypto on Nicky (`USD` for `en`/`es`, `BRL.BRL` for `pt-BR`); a redirect is not proof of payment. These are public identifiers, never secrets.
