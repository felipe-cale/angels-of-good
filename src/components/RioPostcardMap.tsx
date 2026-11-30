'use client';

export default function RioPostcardMap({
  label,
  badge,
  regionTitle,
  regionSub,
  cityLabel,
  oceanLabel,
}: {
  label: string;
  badge: string;
  regionTitle: string;
  regionSub: string;
  cityLabel: string;
  oceanLabel: string;
}) {
  return (
    <div className="postcard-frame">
      <svg
        viewBox="0 0 640 460"
        className="rio-postcard-svg"
        role="img"
        aria-label={label}
      >
        <defs>
          <linearGradient id="rioSky" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FDF3E3" />
            <stop offset="100%" stopColor="#F5E3C8" />
          </linearGradient>
          <linearGradient id="rioOcean" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#CBE4E0" />
            <stop offset="100%" stopColor="#9ECBC4" />
          </linearGradient>
          <linearGradient id="rioHillsBack" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3B8273" />
            <stop offset="100%" stopColor="#225B50" />
          </linearGradient>
          <linearGradient id="rioHillsFront" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#25665A" />
            <stop offset="100%" stopColor="#14443D" />
          </linearGradient>
          <radialGradient id="westZoneGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F2BC57" stopOpacity="0.42" />
            <stop offset="70%" stopColor="#8F2233" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#8F2233" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ocean base */}
        <rect width="640" height="460" rx="14" fill="url(#rioOcean)" />

        {/* Subtle maritime coordinate lines */}
        <g stroke="#7CB0A8" strokeWidth="1" strokeDasharray="4 7" opacity="0.45">
          <line x1="0" y1="115" x2="640" y2="115" />
          <line x1="0" y1="230" x2="640" y2="230" />
          <line x1="0" y1="345" x2="640" y2="345" />
          <line x1="160" y1="0" x2="160" y2="460" />
          <line x1="320" y1="0" x2="320" y2="460" />
          <line x1="480" y1="0" x2="480" y2="460" />
        </g>

        {/* Warm Atlantic wave flourishes */}
        <g fill="none" stroke="#6FA59D" strokeWidth="1.9" strokeLinecap="round" opacity="0.68">
          <path d="M72 372 q12 -6 24 0 q12 6 24 0" />
          <path d="M276 410 q14 -7 28 0 q14 7 28 0" />
          <path d="M460 356 q14 -7 28 0 q14 7 28 0" />
          <path d="M518 296 q10 -5 20 0 q10 5 20 0" />
        </g>

        {/* Mainland Rio de Janeiro coastline + Guanabara Bay inlet + Niteroi eastern shore */}
        <path
          d="M0 0 L640 0 L640 242 C606 238 576 246 550 232 C535 224 532 184 548 158 C560 138 544 108 506 108 C472 108 452 134 466 164 C480 194 494 224 474 244 C452 266 404 274 358 282 C308 290 258 282 198 288 C142 294 74 308 18 288 L0 280 Z"
          fill="url(#rioSky)"
          stroke="#195248"
          strokeWidth="2.4"
        />

        {/* Restinga da Marambaia & West Zone sandy coastal strip */}
        <path
          d="M36 290 C96 306 162 296 226 289"
          fill="none"
          stroke="#E5C89B"
          strokeWidth="6"
          strokeLinecap="round"
        />

        {/* Coastal Jacarepagua / Barra lagoons */}
        <path
          d="M212 266 C230 259 260 260 272 268 C264 277 232 278 212 266 Z"
          fill="#B6DCD6"
          stroke="#195248"
          strokeWidth="1.5"
        />
        <path
          d="M286 271 C302 266 322 267 330 273 C322 279 298 280 286 271 Z"
          fill="#B6DCD6"
          stroke="#195248"
          strokeWidth="1.5"
        />

        {/* Organic rounded Pedra Branca & Tijuca coastal mountain ranges */}
        <path
          d="M72 224 C98 220 118 182 152 178 C184 174 198 196 228 192 C254 188 272 168 302 182 C326 194 342 218 368 224 Z"
          fill="url(#rioHillsBack)"
          opacity="0.88"
        />
        <path
          d="M114 232 C142 226 166 196 196 196 C224 196 244 218 276 214 C302 210 318 192 346 212 C362 224 378 232 394 234 Z"
          fill="url(#rioHillsFront)"
          opacity="0.92"
        />

        {/* Sugarloaf & Corcovado silhouette near Guanabara Bay */}
        <path
          d="M416 250 C428 218 446 210 462 246 C474 218 490 214 498 250 Z"
          fill="url(#rioHillsFront)"
          opacity="0.88"
        />
        {/* Tiny Christ statue silhouette on eastern Tijuca ridge */}
        <g transform="translate(437, 200)" stroke="#14443D" strokeWidth="2.2" strokeLinecap="round">
          <line x1="0" y1="0" x2="0" y2="14" />
          <line x1="-6" y1="4" x2="6" y2="4" />
        </g>

        {/* Warm West Zone focus glow + dashed boundary */}
        <circle cx="176" cy="212" r="96" fill="url(#westZoneGlow)" />
        <ellipse
          cx="176"
          cy="214"
          rx="98"
          ry="58"
          fill="none"
          stroke="#8F2233"
          strokeWidth="1.8"
          strokeDasharray="5 5"
          opacity="0.8"
        />

        {/* Generosity route arc arriving from top-left with festive gift parcel */}
        <path
          d="M44 76 C94 94 134 134 172 204"
          fill="none"
          stroke="#D78735"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeDasharray="6 6"
        />
        <circle cx="44" cy="76" r="5" fill="#F2BC57" stroke="#0B3B38" strokeWidth="2" />

        {/* Small festive gift icon midway along the arc */}
        <g transform="translate(106, 118)">
          <rect x="-11" y="-9" width="22" height="18" rx="4" fill="#8F2233" stroke="#FFF9F0" strokeWidth="1.8" />
          <line x1="0" y1="-9" x2="0" y2="9" stroke="#F2BC57" strokeWidth="2.5" />
          <line x1="-11" y1="0" x2="11" y2="0" stroke="#F2BC57" strokeWidth="2.5" />
        </g>

        {/* West Zone pulsing beacon */}
        <circle className="map-beacon-ring" cx="176" cy="212" r="22" fill="#8F2233" opacity="0.24" />
        <circle cx="176" cy="212" r="13" fill="#FFF9F0" stroke="#8F2233" strokeWidth="3.5" />
        <circle cx="176" cy="212" r="5.5" fill="#8F2233" />

        {/* Clean pointer line from beacon down to open ocean callout card */}
        <path
          d="M176 226 L176 312 L210 312"
          fill="none"
          stroke="#0B3B38"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Callout card cleanly positioned in open ocean (zero collision) */}
        <g transform="translate(210, 290)">
          <rect
            width="238"
            height="54"
            rx="12"
            fill="#FFF9F0"
            stroke="#0B3B38"
            strokeWidth="2.4"
          />
          <circle cx="20" cy="27" r="5" fill="#8F2233" />
          <text x="34" y="24" fill="#0B3B38" fontSize="14.5" fontWeight="800">
            {regionTitle}
          </text>
          <text x="34" y="41" fill="#3D635E" fontSize="11.5" fontWeight="650">
            {regionSub}
          </text>
        </g>

        {/* Postcard stamp + wavy airmail cancellation lines in top-right */}
        <g transform="translate(508, 22)">
          <g fill="none" stroke="#195248" strokeWidth="1.4" opacity="0.45">
            <path d="M-46 22 q8 -5 16 0 q8 5 16 0" />
            <path d="M-46 34 q8 -5 16 0 q8 5 16 0" />
            <path d="M-46 46 q8 -5 16 0 q8 5 16 0" />
          </g>
          <rect
            width="106"
            height="74"
            rx="8"
            fill="#FFF9F0"
            stroke="#0B3B38"
            strokeWidth="2"
            strokeDasharray="4 3"
          />
          <path
            d="M53 16 L56.5 25.5 L66 29 L56.5 32.5 L53 42 L49.5 32.5 L40 29 L49.5 25.5 Z"
            fill="#F2BC57"
            stroke="#8F2233"
            strokeWidth="1.4"
          />
          <text
            x="53"
            y="60"
            textAnchor="middle"
            fill="#0B3B38"
            fontSize="10.5"
            fontWeight="800"
            letterSpacing="1.2"
          >
            RIO · 2026
          </text>
        </g>

        {/* Compass rose in bottom-right */}
        <g transform="translate(578, 398)" stroke="#0B3B38" strokeWidth="1.6" fill="none" opacity="0.8">
          <circle cx="0" cy="0" r="20" fill="#FFF9F0" fillOpacity="0.65" />
          <path d="M0 -14 L3.5 0 L0 14 L-3.5 0 Z" fill="#8F2233" stroke="none" />
          <path d="M-14 0 L0 -3.5 L14 0 L0 3.5 Z" fill="#0B3B38" stroke="none" />
        </g>

        {/* Localized geographic labels well clear of stamp & callouts */}
        <text
          x="332"
          y="78"
          fill="#195248"
          fontSize="12.5"
          fontWeight="800"
          letterSpacing="1.8"
          opacity="0.72"
        >
          {cityLabel}
        </text>
        <text
          x="44"
          y="404"
          fill="#14443D"
          fontSize="12.5"
          fontWeight="800"
          letterSpacing="1.8"
          opacity="0.78"
        >
          {oceanLabel}
        </text>
      </svg>

      <div className="postcard-badge">
        <span className="postcard-dot" aria-hidden="true" />
        <span>{badge}</span>
      </div>
    </div>
  );
}
