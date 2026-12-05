export const PIX_CONFIG = {
  key: 'c365d425-8dc2-45a1-9acf-e5b0c63b6e37',
  bank: 'C6 Bank',
  accountHolder: 'Danuza de Souza Cardoso',
  merchantName: 'ANJOS DO BEM',
  merchantCity: 'RIO DE JANEIRO',
  message: 'Natal Anjos do Bem 2026',
  txid: 'ANJOSDOBEMNATAL2026',
} as const;

export function tlv(id: string, value: string): string {
  const len = String(value.length).padStart(2, '0');
  return `${id}${len}${value}`;
}

export function crc16CcittFalse(payload: string): string {
  let crc = 0xffff;
  for (let i = 0; i < payload.length; i++) {
    crc ^= payload.charCodeAt(i) << 8;
    for (let bit = 0; bit < 8; bit++) {
      if ((crc & 0x8000) !== 0) {
        crc = ((crc << 1) ^ 0x1021) & 0xffff;
      } else {
        crc = (crc << 1) & 0xffff;
      }
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}

export function buildPixPayload(cents: number): string {
  if (!Number.isSafeInteger(cents) || cents < 100 || cents > 100000000) {
    throw new RangeError('Pix amount must be an integer between 100 and 100000000 cents.');
  }

  const merchantAccount =
    tlv('00', 'br.gov.bcb.pix') +
    tlv('01', PIX_CONFIG.key) +
    tlv('02', PIX_CONFIG.message);

  if (merchantAccount.length > 99) {
    throw new RangeError('EMVCo Field 26 exceeds 99 characters.');
  }

  const amountStr = (cents / 100).toFixed(2);

  const withoutCrc =
    tlv('00', '01') +
    tlv('26', merchantAccount) +
    tlv('52', '0000') +
    tlv('53', '986') +
    tlv('54', amountStr) +
    tlv('58', 'BR') +
    tlv('59', PIX_CONFIG.merchantName) +
    tlv('60', PIX_CONFIG.merchantCity) +
    tlv('62', tlv('05', PIX_CONFIG.txid)) +
    '6304';

  return `${withoutCrc}${crc16CcittFalse(withoutCrc)}`;
}

export function formatBrl(cents: number): string {
  return (cents / 100).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}
