'use client';

import { useMemo } from 'react';
import Image from 'next/image';
import QRCode from 'qrcode';

export default function PixQrCode({
  payload,
  label,
}: {
  payload: string;
  label: string;
}) {
  const { viewBox, pathData } = useMemo(() => {
    const qr = QRCode.create(payload, { errorCorrectionLevel: 'H' });
    const size = qr.modules.size;
    const quiet = 3;
    const total = size + quiet * 2;
    const parts: string[] = [];

    const center = (size - 1) / 2;
    const halfCutW = Math.ceil(size * 0.12);
    const halfCutH = Math.ceil(size * 0.11);

    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        const inCutout =
          Math.abs(c - center) <= halfCutW && Math.abs(r - center) <= halfCutH;
        if (!inCutout && qr.modules.get(r, c)) {
          parts.push(`M${c + quiet},${r + quiet}h1v1h-1z`);
        }
      }
    }

    return {
      viewBox: `0 0 ${total} ${total}`,
      pathData: parts.join(''),
    };
  }, [payload]);

  return (
    <div className="pix-qr-wrap">
      <svg
        className="pix-qr-svg"
        viewBox={viewBox}
        shapeRendering="crispEdges"
        role="img"
        aria-label={label}
      >
        <rect width="100%" height="100%" fill="#ffffff" />
        <path d={pathData} fill="#103a37" />
      </svg>
      <span className="pix-qr-badge" aria-hidden="true">
        <Image
          src="/images/angel-heart.png"
          alt=""
          width={54}
          height={54}
          loading="eager"
        />
      </span>
    </div>
  );
}
