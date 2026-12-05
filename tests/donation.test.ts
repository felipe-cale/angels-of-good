import { describe, it, expect } from 'vitest';
import { parseAmount, checkoutUrl, presets } from '../src/lib/donation';
import { PIX_CONFIG, buildPixPayload, crc16CcittFalse } from '../src/lib/pix';

describe('donation safety', () => {
  it('handles localized amounts and rejects malformed input', () => {
    expect(parseAmount('37,50', 'pt-BR')).toBe(3750);
    expect(parseAmount('37.50', 'en')).toBe(3750);
    for (const v of ['0.99', '-1', '', '1e2', '1.001', 'text']) {
      expect(parseAmount(v, 'en')).toBeNull();
    }
  });

  it('blocks disabled and third party recipient', () => {
    expect(checkoutUrl(1000, 'NS66C', true)).toBeNull();
    expect(checkoutUrl(1000, 'authorized', false)).toBeNull();
    expect(checkoutUrl(1000, 'evil.com/path', true)).toBeNull();
  });

  it('builds observed URL for each preset and supports BRL settlement asset', () => {
    for (const p of presets) {
      const u = new URL(checkoutUrl(p * 100, '0GFV1', true)!);
      expect(u.hostname).toBe('pay.nicky.me');
      expect(u.pathname).toBe('/payment-order/0GFV1');
      expect(u.searchParams.get('amount')).toBe(String(p));
      expect(u.searchParams.get('settlementAsset')).toBe('USD');
      expect(u.searchParams.get('reference')).toBe('Christmas Toy Campaign 2026');
    }
    const brl = new URL(checkoutUrl(1000, '0GFV1', true, false, 'BRL')!);
    expect(brl.pathname).toBe('/payment-order/0GFV1');
    expect(brl.searchParams.get('settlementAsset')).toBe('BRL');
    expect(brl.searchParams.get('amount')).toBe('10');
  });
});

describe('Pix BR Code generation', () => {
  it('builds valid Bacen EMVCo static payload with CRC16-CCITT-FALSE', () => {
    const p20 = buildPixPayload(2000);
    expect(p20).toContain(`0014br.gov.bcb.pix0136${PIX_CONFIG.key}`);
    expect(p20).toContain(`0223${PIX_CONFIG.message}`);
    expect(p20).toContain('2685');
    expect(p20).toContain('5303986');
    expect(p20).toContain('540520.00');
    expect(p20).toContain('5802BR');
    expect(p20).toContain('5912ANJOS DO BEM');
    expect(p20).toContain('6014RIO DE JANEIRO');
    expect(p20).toContain('62230519ANJOSDOBEMNATAL2026');

    const body = p20.slice(0, -4);
    const crc = p20.slice(-4);
    expect(crc).toBe(crc16CcittFalse(body));

    const p3750 = buildPixPayload(3750);
    expect(p3750).toContain('540537.50');
    expect(p3750.slice(-4)).toBe(crc16CcittFalse(p3750.slice(0, -4)));
  });

  it('rejects out-of-range Pix amounts', () => {
    expect(() => buildPixPayload(99)).toThrow();
    expect(() => buildPixPayload(100000001)).toThrow();
  });
});
