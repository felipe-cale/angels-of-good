# San Pedro reverse engineering

Observed 2026-11-29 from the public HTML at https://lwc-sanpedro.vercel.app/. The page is a static HTML/CSS/JavaScript document, with native dialog for donations; no public application framework or backend is required for its checkout generation.

- Recipient: `NS66C`; profile fallback `https://pay.nicky.me/s/NS66C`.
- Payment order: `https://pay.nicky.me/payment-order/NS66C?amount=10&settlementAsset=USD&reference=Christmas%20Toy%20Campaign%202026`. Constructed in the browser with encodeURIComponent; amount, settlementAsset and reference are used by this site, but their provider-level mandatory/optional status is not established by this observation.
- Presets 10, 20, 50, 100 USD. Custom input strips whitespace, dollar signs and commas; accepts digits and optionally a decimal point with one or two digits, numeric range 1–1,000,000. This means commas are treated as grouping, not decimal separators. Here locale-aware decimal handling is intentionally stricter to prevent a Brazilian `37,50` becoming `3750`.
- The dialog says payment is in cryptocurrency, with the USD equivalent and asset choice on Nicky. The site opens a new tab using links and noopener, closes the dialog, and does not implement a callback or verify payment. A profile fallback is used for browsers without dialog support. No payment was completed. The actual provider checkout and full list of assets were not verified.
- `NS66C` is a third-party recipient. At the requester’s explicit instruction, a temporary production environment override permits testing that recipient; payments completed during this time go to San Pedro. Replace it with the authorized recipient and redeploy before promoting the campaign.
