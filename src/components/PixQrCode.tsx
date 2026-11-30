'use client';

import { useMemo } from 'react';
import QRCode from 'qrcode';

export default function PixQrCode({
  payload,
  label,
}: {
  payload: string;
  label: string;
}) {
  const { viewBox, pathData } = useMemo(() => {
    const qr = QRCode.create(payload, { errorCorrectionLevel: 'M' });
    const size = qr.modules.size;
    const quiet = 3;
    const total = size + quiet * 2;
    const parts: string[] = [];

    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (qr.modules.get(r, c)) {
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
  );
}
