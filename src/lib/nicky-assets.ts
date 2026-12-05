export interface NickyConnectedAsset {
  id: string;
  name: string;
  icon: string;
}

export const NICKY_ASSET_ICONS: Record<string, string> = {
  BTC: '/images/crypto/btc.svg',
  ETH: '/images/crypto/eth.svg',
  BNB: '/images/crypto/bnb.svg',
  POL: '/images/crypto/pol.svg',
  MATIC: '/images/crypto/pol.svg',
  SOL: '/images/crypto/sol.svg',
  USDT: '/images/crypto/usdt.svg',
  USDC: '/images/crypto/usdc.svg',
  TRX: '/images/crypto/trx.svg',
};

function asObject(value: unknown): Record<string, unknown> | undefined {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return undefined;
  return value as Record<string, unknown>;
}

function readNickBundles(result: unknown): unknown[] {
  const row = asObject(result);
  const bundles = row?.nickBundles ?? row?.NickBundles;
  return Array.isArray(bundles) ? bundles : [];
}

function readNick(bundle: unknown): { id: string; type: string } {
  const row = asObject(bundle);
  const nick = asObject(row?.nick ?? row?.Nick);
  const id = nick?.id ?? nick?.Id;
  const type = nick?.type ?? nick?.Type;

  return {
    id: typeof id === 'string' ? id.trim() : '',
    type: typeof type === 'string' ? type.toLowerCase() : '',
  };
}

export async function resolveReceiverShortId(
  nick: string,
  signal?: AbortSignal
): Promise<string> {
  if (!nick.includes('@') && !nick.includes('.')) return nick;

  const query = new URLSearchParams({ q: nick });
  const response = await fetch(
    `https://api-public.pay.nicky.me/api/public/Nick/search?${query.toString()}`,
    { signal }
  );
  if (!response.ok) throw new Error('Receiver Nick lookup failed');

  const results: unknown = await response.json();
  if (!Array.isArray(results)) throw new Error('Invalid receiver Nick response');

  const normalizedNick = nick.toLowerCase();
  for (const result of results) {
    const nicks = readNickBundles(result).map(readNick);
    if (!nicks.some(({ id }) => id.toLowerCase() === normalizedNick)) continue;

    const shortId = nicks.find(({ type }) => type === 'shortid');
    if (shortId?.id) return shortId.id;
    break;
  }

  throw new Error('Receiver Nick was not found');
}

export function parseReceiverAssets(payload: unknown): NickyConnectedAsset[] {
  const data = asObject(payload);
  if (!Array.isArray(data?.userAssetConnections)) return [];

  const assets = new Map<string, NickyConnectedAsset>();
  for (const item of data.userAssetConnections) {
    const asset = asObject(item);
    if (typeof asset?.id !== 'string') continue;

    const id = asset.id.trim().toUpperCase();
    const assetTicker = typeof asset.assetTicker === 'string' ? asset.assetTicker.trim() : '';
    const parsedTicker = (assetTicker || id.split('.').pop() || '').trim().toUpperCase();
    const ticker = parsedTicker === 'MATIC' ? 'POL' : parsedTicker;
    if (!Object.hasOwn(NICKY_ASSET_ICONS, ticker) || assets.has(ticker)) continue;

    const name =
      typeof asset.assetName === 'string' && asset.assetName ? asset.assetName : ticker;
    assets.set(ticker, { id: ticker, name, icon: NICKY_ASSET_ICONS[ticker] });
  }

  return [...assets.values()];
}

export async function fetchReceiverAssets(
  nick: string,
  signal?: AbortSignal
): Promise<NickyConnectedAsset[]> {
  const shortId = await resolveReceiverShortId(nick, signal);
  const query = new URLSearchParams({ userShortId: shortId });
  const response = await fetch(
    `https://api-public.pay.nicky.me/api/public/Payment/get-payment-data?${query.toString()}`,
    { signal }
  );
  if (!response.ok) throw new Error('Receiver asset lookup failed');

  const data: unknown = await response.json();
  return parseReceiverAssets(data);
}

export function stepAssetCycle(
  index: number,
  returning: boolean,
  assetCount: number
): { nextIndex: number; returning: boolean; quickReturn: boolean } {
  if (returning) {
    const nextIndex = Math.max(index - 1, 0);
    return { nextIndex, returning: nextIndex > 0, quickReturn: true };
  }

  if (index === assetCount && assetCount > 1) {
    return { nextIndex: index - 1, returning: true, quickReturn: true };
  }

  return {
    nextIndex: index === assetCount ? 0 : index + 1,
    returning: false,
    quickReturn: false,
  };
}
