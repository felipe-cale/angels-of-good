'use client';

import { useMemo } from 'react';
import QRCode from 'qrcode';

const HEART_PATH =
  'M 0,-4 C -8,-18 -24,-15 -24,2 C -24,18 -9,29 0,38 C 9,29 24,18 24,2 C 24,-15 8,-18 0,-4 Z';

const WING_OUTER_PATH =
  'M -25,-6 C -33,-11 -41,-17 -47,-22 C -49,-15 -47,-8 -43,-4 C -46,-1 -45,5 -40,8 C -42,13 -39,18 -33,19 C -31,23 -25,24 -20,21';

const WING_INNER_PATH =
  'M -27,2 C -32,0 -36,-2 -39,-4 M -26,10 C -30,9 -34,8 -37,7';

function isFinderModule(r: number, c: number, size: number): boolean {
  return (
    (r < 7 && c < 7) ||
    (r < 7 && c >= size - 7) ||
    (r >= size - 7 && c < 7)
  );
}

function isInAngelCutout(r: number, c: number, size: number, emblemRatio: number): boolean {
  const center = (size - 1) / 2;
  const halfSpan = (size * emblemRatio) / 2;
  const nx = (c - center) / halfSpan;
  const ny = (r - center) / halfSpan;

  // Tight composite silhouette matching wings, heart body, and tilted halo
  const inHeart = (nx / 0.62) ** 2 + ((ny - 0.14) / 0.74) ** 2 <= 1;
  const inWings = (nx / 1.1) ** 2 + ((ny + 0.02) / 0.48) ** 2 <= 1;
  const inHalo = (nx / 0.48) ** 2 + ((ny + 0.62) / 0.3) ** 2 <= 1;

  return inHeart || inWings || inHalo;
}

function roundedCellPath(
  x: number,
  y: number,
  w: number,
  h: number,
  tl: number,
  tr: number,
  br: number,
  bl: number
): string {
  return [
    `M${(x + tl).toFixed(3)},${y.toFixed(3)}`,
    `H${(x + w - tr).toFixed(3)}`,
    tr > 0 ? `A${tr},${tr} 0 0 1 ${(x + w).toFixed(3)},${(y + tr).toFixed(3)}` : '',
    `V${(y + h - br).toFixed(3)}`,
    br > 0 ? `A${br},${br} 0 0 1 ${(x + w - br).toFixed(3)},${(y + h).toFixed(3)}` : '',
    `H${(x + bl).toFixed(3)}`,
    bl > 0 ? `A${bl},${bl} 0 0 1 ${x.toFixed(3)},${(y + h - bl).toFixed(3)}` : '',
    `V${(y + tl).toFixed(3)}`,
    tl > 0 ? `A${tl},${tl} 0 0 1 ${(x + tl).toFixed(3)},${y.toFixed(3)}` : '',
    'Z',
  ].join('');
}

export default function PixQrCode({
  payload,
  label,
}: {
  payload: string;
  label: string;
}) {
  const { viewBox, total, size, quiet, dataPath, emblemTransform, finders } = useMemo(() => {
    const qr = QRCode.create(payload, { errorCorrectionLevel: 'H' });
    const size = qr.modules.size;
    const quiet = 4;
    const total = size + quiet * 2;
    const emblemRatio = 0.29;

    const isDarkData = (r: number, c: number) =>
      r >= 0 &&
      r < size &&
      c >= 0 &&
      c < size &&
      !isFinderModule(r, c, size) &&
      !isInAngelCutout(r, c, size, emblemRatio) &&
      Boolean(qr.modules.get(r, c));

    const parts: string[] = [];
    const cornerR = 0.34;
    const bleed = 0.015;

    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (!isDarkData(r, c)) continue;

        const up = isDarkData(r - 1, c);
        const right = isDarkData(r, c + 1);
        const down = isDarkData(r + 1, c);
        const left = isDarkData(r, c - 1);

        const tl = !up && !left ? cornerR : 0;
        const tr = !up && !right ? cornerR : 0;
        const br = !down && !right ? cornerR : 0;
        const bl = !down && !left ? cornerR : 0;

        const x = c + quiet - (left ? bleed : 0);
        const y = r + quiet - (up ? bleed : 0);
        const w = 1 + (left ? bleed : 0) + (right ? bleed : 0);
        const h = 1 + (up ? bleed : 0) + (down ? bleed : 0);

        parts.push(roundedCellPath(x, y, w, h, tl, tr, br, bl));
      }
    }

    const scale = (size * emblemRatio) / 100;
    const center = total / 2;

    return {
      viewBox: `0 0 ${total} ${total}`,
      total,
      size,
      quiet,
      dataPath: parts.join(''),
      emblemTransform: `translate(${center.toFixed(3)}, ${center.toFixed(3)}) scale(${scale.toFixed(4)})`,
      finders: [
        { x: quiet, y: quiet },
        { x: quiet + size - 7, y: quiet },
        { x: quiet, y: quiet + size - 7 },
      ],
    };
  }, [payload]);

  return (
    <svg
      className="pix-qr-svg"
      viewBox={viewBox}
      data-qr-size={size}
      data-qr-quiet={quiet}
      role="img"
      aria-label={label}
    >
      <rect width={total} height={total} fill="#ffffff" />

      {/* Three custom rounded structural finder patterns */}
      {finders.map(({ x, y }) => (
        <g key={`${x}-${y}`}>
          <rect x={x} y={y} width={7} height={7} rx={1.65} fill="currentColor" />
          <rect x={x + 1} y={y + 1} width={5} height={5} rx={0.95} fill="#ffffff" />
          <rect x={x + 2} y={y + 2} width={3} height={3} rx={0.65} fill="currentColor" />
        </g>
      ))}

      {/* Neighbor-aware softly rounded QR modules */}
      <path d={dataPath} fill="currentColor" />

      {/* Integrated symmetrical vector angel heart with contoured white halo */}
      <g transform={emblemTransform}>
        {/* Contoured white halo knockout (zero square white box) */}
        <g
          fill="#ffffff"
          stroke="#ffffff"
          strokeWidth={15}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <ellipse cx={0} cy={-30} rx={16.5} ry={5.4} transform="rotate(-14 0 -30)" />
          <path d={WING_OUTER_PATH} />
          <path d={WING_OUTER_PATH} transform="scale(-1, 1)" />
          <path d={HEART_PATH} />
        </g>

        {/* Monochrome dark pine-teal foreground artwork */}
        <g
          fill="#ffffff"
          stroke="currentColor"
          strokeWidth={5.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d={WING_OUTER_PATH} />
          <path d={WING_INNER_PATH} fill="none" strokeWidth={3.8} />
          <g transform="scale(-1, 1)">
            <path d={WING_OUTER_PATH} />
            <path d={WING_INNER_PATH} fill="none" strokeWidth={3.8} />
          </g>
          <path d={HEART_PATH} />
          <ellipse
            cx={0}
            cy={-30}
            rx={16.5}
            ry={5.4}
            fill="none"
            strokeWidth={5.2}
            transform="rotate(-14 0 -30)"
          />
        </g>
      </g>
    </svg>
  );
}
