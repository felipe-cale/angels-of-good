'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import type { Locale } from '@/lib/copy';
import {
  fetchReceiverAssets,
  stepAssetCycle,
  type NickyConnectedAsset,
} from '@/lib/nicky-assets';

const DISPLAY_MS = 1700;
const TRANSITION_MS = 350;
const QUICK_RETURN_MS = 150;
const MARK_SRC = '/images/nicky-n-mark.png';

interface CycleState {
  currentIndex: number;
  outgoingIndex: number | null;
  quickReturn: boolean;
  stepKey: number;
}

export default function NickyCryptoButton({
  locale,
  label,
  connectedAssetsPrefix,
  receiverNick,
  disabled,
  onClick,
}: {
  locale: Locale;
  label: string;
  connectedAssetsPrefix: string;
  receiverNick: string;
  disabled: boolean;
  onClick: () => void;
}) {
  const [assets, setAssets] = useState<NickyConnectedAsset[]>([]);
  const [cycle, setCycle] = useState<CycleState>({
    currentIndex: 0,
    outgoingIndex: null,
    quickReturn: false,
    stepKey: 0,
  });

  useEffect(() => {
    const nick = receiverNick.trim();
    if (!nick) return;

    const controller = new AbortController();
    fetchReceiverAssets(nick, controller.signal)
      .then((connected) => {
        if (!controller.signal.aborted && connected.length > 0) {
          setAssets(connected);
        }
      })
      .catch(() => {
        // Keep the Nicky mark if the connected assets are unavailable.
      });

    return () => controller.abort();
  }, [receiverNick]);

  useEffect(() => {
    if (!assets.length) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) return;

    let index = 0;
    let returning = false;
    let stepKey = 0;
    let tickId = 0;
    let settleId = 0;

    function clearTimers() {
      window.clearTimeout(tickId);
      window.clearTimeout(settleId);
    }

    function advance() {
      const prevIndex = index;
      const next = stepAssetCycle(index, returning, assets.length);
      index = next.nextIndex;
      returning = next.returning;
      stepKey += 1;
      const currentKey = stepKey;

      setCycle({
        currentIndex: index,
        outgoingIndex: prevIndex,
        quickReturn: next.quickReturn,
        stepKey: currentKey,
      });

      const animMs = next.quickReturn ? QUICK_RETURN_MS : TRANSITION_MS;
      settleId = window.setTimeout(() => {
        setCycle((prev) =>
          prev.stepKey === currentKey
            ? {
                currentIndex: prev.currentIndex,
                outgoingIndex: null,
                quickReturn: false,
                stepKey: currentKey,
              }
            : prev
        );
      }, animMs);

      const delay = next.quickReturn && index !== 0 ? QUICK_RETURN_MS : DISPLAY_MS;
      tickId = window.setTimeout(advance, delay);
    }

    function onMotionChange(event: MediaQueryListEvent) {
      if (event.matches) {
        clearTimers();
        index = 0;
        returning = false;
        stepKey += 1;
        setCycle({
          currentIndex: 0,
          outgoingIndex: null,
          quickReturn: false,
          stepKey,
        });
      } else {
        clearTimers();
        tickId = window.setTimeout(advance, DISPLAY_MS);
      }
    }

    tickId = window.setTimeout(advance, DISPLAY_MS);
    motionQuery.addEventListener('change', onMotionChange);

    return () => {
      clearTimers();
      motionQuery.removeEventListener('change', onMotionChange);
    };
  }, [assets]);

  const assetNames = assets.map((asset) => asset.name).join(', ');
  const ariaLabel = assets.length
    ? `${label}. ${connectedAssetsPrefix}: ${assetNames}`
    : label;

  function renderCycleIcon(itemIndex: number, extraClass: string, key: string) {
    if (itemIndex === 0) {
      return (
        <Image
          key={key}
          className={`nicky-crypto-button__cycle-item nicky-crypto-button__cycle-mark${extraClass}`}
          src={MARK_SRC}
          alt=""
          width={20}
          height={20}
          loading="eager"
        />
      );
    }

    const asset = assets[itemIndex - 1];
    if (!asset) return null;

    return (
      <Image
        key={key}
        className={`nicky-crypto-button__cycle-item nicky-crypto-button__asset${extraClass}`}
        src={asset.icon}
        alt=""
        title={asset.name}
        width={18}
        height={18}
        loading="eager"
      />
    );
  }

  const quickClass = cycle.quickReturn ? ' nicky-crypto-button__cycle-item--quick-return' : '';

  return (
    <button
      type="button"
      className="nicky-crypto-button nicky-crypto-button--dark nicky-crypto-button--48 nicky-crypto-button--container"
      lang={locale}
      dir="ltr"
      data-receiver-nick={receiverNick}
      aria-label={ariaLabel}
      onClick={onClick}
      disabled={disabled}
    >
      {assets.length > 0 ? (
        <span className="nicky-crypto-button__assets" aria-hidden="true">
          <span className="nicky-crypto-button__asset-slot">
            {cycle.outgoingIndex !== null &&
              renderCycleIcon(
                cycle.outgoingIndex,
                ` nicky-crypto-button__cycle-item--outgoing${quickClass}`,
                `item-${cycle.stepKey - 1}`
              )}
            {renderCycleIcon(
              cycle.currentIndex,
              cycle.outgoingIndex !== null
                ? ` nicky-crypto-button__cycle-item--incoming${quickClass}`
                : '',
              `item-${cycle.stepKey}`
            )}
          </span>
        </span>
      ) : (
        <Image
          className="nicky-crypto-button__mark"
          src={MARK_SRC}
          alt=""
          width={20}
          height={20}
          loading="eager"
        />
      )}
      <span className="nicky-crypto-button__label">{label}</span>
    </button>
  );
}
