import { describe, it, expect } from 'vitest';
import { parseReceiverAssets, stepAssetCycle } from '../src/lib/nicky-assets';

describe('Nicky connected assets parsing & split-flap cycle', () => {
  it('deduplicates userAssetConnections by ticker, normalizes MATIC to POL, and ignores acceptedAssets', () => {
    const payload = {
      acceptedAssets: [{ id: 'USD', assetTicker: 'USD', assetName: 'US Dollar' }],
      userAssetConnections: [
        { id: 'ETH.USDC', assetTicker: 'USDC', assetName: 'USD Coin' },
        { id: 'MATIC.USDC', assetTicker: 'USDC', assetName: 'USD Coin (Polygon)' },
        { id: 'BSC.USDC', assetTicker: 'USDC', assetName: 'USD Coin (Binance Smart Chain)' },
        { id: 'BASE.USDC', assetTicker: 'USDC', assetName: 'USD Coin (Base)' },
        { id: 'ETH.USDT', assetTicker: 'USDT', assetName: 'Tether' },
        { id: 'BSC.BNB', assetTicker: 'BNB', assetName: 'BNB' },
        { id: 'ETH.ETH', assetTicker: 'ETH', assetName: 'Ether' },
        { id: 'MATIC.MATIC', assetTicker: 'MATIC', assetName: 'Polygon' },
        { id: 'MATIC.POL', assetTicker: 'POL', assetName: 'Polygon' },
        { id: 'DOGE.DOGE', assetTicker: 'DOGE', assetName: 'Dogecoin' },
      ],
    };

    const assets = parseReceiverAssets(payload);
    expect(assets.map((a) => a.id)).toEqual(['USDC', 'USDT', 'BNB', 'ETH', 'POL']);
    expect(assets[0]).toEqual({ id: 'USDC', name: 'USD Coin', icon: '/images/crypto/usdc.svg' });
    expect(assets[4]).toEqual({ id: 'POL', name: 'Polygon', icon: '/images/crypto/pol.svg' });
  });

  it('cycles forward through all connected assets and rapidly returns to the N monogram', () => {
    const seq: Array<{ index: number; returning: boolean; quickReturn: boolean }> = [];
    let index = 0;
    let returning = false;
    for (let i = 0; i < 6; i++) {
      const next = stepAssetCycle(index, returning, 3);
      index = next.nextIndex;
      returning = next.returning;
      seq.push({ index, returning, quickReturn: next.quickReturn });
    }
    expect(seq).toEqual([
      { index: 1, returning: false, quickReturn: false },
      { index: 2, returning: false, quickReturn: false },
      { index: 3, returning: false, quickReturn: false },
      { index: 2, returning: true, quickReturn: true },
      { index: 1, returning: true, quickReturn: true },
      { index: 0, returning: false, quickReturn: true },
    ]);
  });
});
