# Nicky integration

Per the requester’s explicit instruction on 2026-11-29, the public production deployment may temporarily enable the San Pedro recipient `NS66C` for developer testing. Any completed payment goes to San Pedro. Do not distribute the link as an active Anjos do Bem campaign while this recipient is configured. No transaction was completed during testing.

In Vercel Production set `NEXT_PUBLIC_NICKY_RECIPIENT_ID=NS66C`, `NEXT_PUBLIC_DONATIONS_ENABLED=true`, and `NEXT_PUBLIC_ALLOW_REFERENCE_TEST=true`. Once the authorized recipient has been verified, replace `NEXT_PUBLIC_NICKY_RECIPIENT_ID` and redeploy. The explicit reference override may then be set to false. Preview and local builds remain disabled by default. Checkout follows the observed URL shape documented in reverse-engineering.md. The USD amount is paid via crypto on Nicky; a redirect is not proof of payment. These are public identifiers, never secrets.
