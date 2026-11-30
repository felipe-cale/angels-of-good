export const presets = [10, 20, 50, 100] as const;

export type SettlementAsset = 'USD' | 'BRL.BRL';

export function parseAmount(raw: string, locale: string): number | null {
  const value = raw.trim();
  const separator = locale === 'en' ? '.' : ',';
  const pattern = separator === '.' ? /^\d+(?:\.\d{1,2})?$/ : /^\d+(?:,\d{1,2})?$/;
  if (!pattern.test(value)) return null;
  const cents = Math.round(Number(value.replace(',', '.')) * 100);
  return Number.isSafeInteger(cents) && cents >= 100 && cents <= 100000000 ? cents : null;
}

export function checkoutUrl(
  cents: number,
  recipient: string,
  enabled: boolean,
  allowReference = false,
  settlementAsset: SettlementAsset = 'USD'
): string | null {
  if (
    !enabled ||
    !/^[A-Za-z0-9_-]+$/.test(recipient) ||
    (recipient.toUpperCase() === 'NS66C' && !allowReference) ||
    !Number.isSafeInteger(cents) ||
    cents < 100 ||
    cents > 100000000
  ) {
    return null;
  }
  const url = new URL(`https://pay.nicky.me/payment-order/${recipient}`);
  url.searchParams.set('amount', String(cents / 100));
  url.searchParams.set('settlementAsset', settlementAsset);
  url.searchParams.set('reference', 'Christmas Toy Campaign 2026');
  return url.toString();
}
