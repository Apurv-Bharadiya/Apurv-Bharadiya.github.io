import { useEffect, useState } from 'react';

/**
 * Full-bleed hydro-spatial background blending:
 * 1. Organic topographic elevation contours (Warm Amber-Copper)
 * 2. Dendritic watershed river streamlines (Glacier Cyan)
 * 3. Diagonal satellite orbital swath tracks (Viridian Emerald)
 * 4. Left & right cartographic coordinate margin rulers (fills wide-screen blank spaces)
 */
export function TopographicBg({ dark }: { dark: boolean }) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;

    const handleMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 16;
      const ny = (e.clientY / window.innerHeight - 0.5) * 12;
      setOffset({ x: nx, y: ny });
    };
    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  const contourMain = dark ? '#F59E0B' : '#B45309';
  const contourSoft = dark ? '#FBBF24' : '#92400E';
  const riverMain = dark ? '#06B6D4' : '#0284C7';
  const swathMain = dark ? '#10B981' : '#059669';
  const gridStroke = dark ? '#27272A' : '#D4D4D8';
  const labelColor = dark ? '#A1A1AA' : '#52525B';

  const latTicks = ['23.6° N', '23.2° N', '22.8° N', '22.4° N', '22.0° N', '21.6° N'];
  const rightMarkers = ['WGS 84', 'UTM 43Q', 'SRTM 30m', 'S1 C-BAND', 'GPR 400MHz', 'EPSG:4326'];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none no-print"
    >
      {/* Left Cartographic Margin Ruler (Desktop XL+) */}
      <div className="hidden 2xl:flex fixed left-3 top-24 bottom-16 w-12 flex-col justify-between items-start opacity-65">
        {latTicks.map((tick, idx) => (
          <div key={tick} className="flex items-center gap-1.5">
            <span
              className={`block h-[1px] ${
                idx % 2 === 0
                  ? 'w-3 bg-cyan-500/70 dark:bg-cyan-400/70'
                  : 'w-2 bg-zinc-400/60 dark:bg-zinc-600'
              }`}
            />
            <span className="font-mono text-[9px] tracking-wider text-zinc-500 dark:text-zinc-500">
              {tick}
            </span>
          </div>
        ))}
      </div>

      {/* Right Cartographic Margin Ruler (Desktop XL+) */}
      <div className="hidden 2xl:flex fixed right-3 top-24 bottom-16 w-16 flex-col justify-between items-end opacity-65">
        {rightMarkers.map((mark, idx) => (
          <div key={mark} className="flex items-center gap-1.5">
            <span className="font-mono text-[9px] tracking-wider text-zinc-500 dark:text-zinc-500">
              {mark}
            </span>
            <span
              className={`block h-[1px] ${
                idx % 2 === 0
                  ? 'w-3 bg-emerald-600/70 dark:bg-emerald-400/70'
                  : 'w-2 bg-amber-600/60 dark:bg-amber-400/60'
              }`}
            />
          </div>
        ))}
      </div>

      {/* Full-Bleed Multi-Layer Hydro-Spatial SVG */}
      <svg
        viewBox="0 0 1920 1120"
        preserveAspectRatio="xMidYMin slice"
        className="h-full w-full transition-transform duration-500 ease-out"
        style={{
          transform: `translate3d(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px, 0) scale(1.03)`,
        }}
      >
        <defs>
          <radialGradient id="topoFade" cx="72%" cy="22%" r="72%">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="68%" stopColor="white" stopOpacity="0.65" />
            <stop offset="100%" stopColor="white" stopOpacity="0.18" />
          </radialGradient>
          <mask id="topoMask">
            <rect width="1920" height="1120" fill="url(#topoFade)" />
          </mask>
        </defs>

        {/* Subtle GIS Registration Crosshairs across left & right margins */}
        <g stroke={gridStroke} strokeWidth="0.9" opacity={dark ? 0.55 : 0.45}>
          {[140, 480, 960, 1440, 1780].map((cx) =>
            [180, 520, 880].map((cy) => (
              <g key={`${cx}-${cy}`}>
                <line x1={cx - 7} y1={cy} x2={cx + 7} y2={cy} />
                <line x1={cx} y1={cy - 7} x2={cx} y2={cy + 7} />
              </g>
            )),
          )}
        </g>

        <g mask="url(#topoMask)" fill="none">
          {/* Layer 1: Diagonal Satellite Swath Track (Sentinel-1/2 Orbit, Viridian Emerald) */}
          <g stroke={swathMain} opacity={dark ? 0.24 : 0.16}>
            <path d="M 1340 -40 L 1890 1140" strokeWidth="1.2" strokeDasharray="8 6" />
            <path d="M 1180 -40 L 1730 1140" strokeWidth="0.9" strokeDasharray="4 8" />
            <path d="M -60 220 L 420 1140" strokeWidth="1" strokeDasharray="6 8" />
            <rect
              x="1450"
              y="180"
              width="130"
              height="90"
              transform="rotate(24 1450 180)"
              strokeWidth="0.8"
              strokeDasharray="3 4"
            />
          </g>

          {/* Layer 2: Organic Topographic Elevation Contours (Warm Amber-Copper) */}
          <g stroke={contourMain} strokeLinecap="round" opacity={dark ? 0.26 : 0.18}>
            <path
              d="M 1160 190 C 1220 95, 1420 70, 1580 120 C 1730 165, 1795 275, 1690 360 C 1585 445, 1340 435, 1215 350 C 1140 298, 1115 245, 1160 190 Z"
              strokeWidth="1.2"
            />
            <path
              d="M 1255 210 C 1300 148, 1440 132, 1545 168 C 1645 202, 1680 282, 1600 332 C 1520 382, 1355 375, 1280 315 C 1230 275, 1225 242, 1255 210 Z"
              strokeWidth="1.0"
              stroke={contourSoft}
            />
            <path
              d="M 1355 232 C 1390 195, 1465 188, 1525 212 C 1580 234, 1585 280, 1535 305 C 1485 330, 1395 322, 1355 282 C 1335 262, 1335 248, 1355 232 Z"
              strokeWidth="0.9"
            />
            {/* Wide sweeping hillside contours spanning left to right */}
            <path
              d="M -80 310 C 260 220, 580 370, 940 270 C 1280 175, 1580 65, 1980 140"
              strokeWidth="1.0"
            />
            <path
              d="M -80 470 C 290 385, 610 530, 990 420 C 1340 318, 1620 210, 1980 285"
              strokeWidth="0.85"
              stroke={contourSoft}
            />
            <path
              d="M -80 690 C 310 610, 680 740, 1080 630 C 1420 535, 1680 440, 1980 510"
              strokeWidth="0.8"
            />
            {/* Lower-left basin depression contours */}
            <path
              d="M 45 760 C 120 690, 290 680, 385 740 C 470 795, 455 890, 350 935 C 245 980, 95 955, 40 885 C 5 840, 8 795, 45 760 Z"
              strokeWidth="1.0"
            />
            <path
              d="M 120 795 C 175 752, 275 748, 330 785 C 380 818, 368 872, 305 896 C 242 920, 150 905, 118 860 C 98 832, 98 812, 120 795 Z"
              strokeWidth="0.85"
            />
          </g>

          {/* Layer 3: Flowing Watershed River Streamlines (Glacier Cyan) */}
          <g stroke={riverMain} strokeLinecap="round" opacity={dark ? 0.34 : 0.24}>
            {/* Main river channel */}
            <path
              d="M -60 560 C 180 520, 360 605, 610 545 C 860 485, 1060 580, 1340 495 C 1580 422, 1740 460, 1980 390"
              strokeWidth="1.9"
            />
            {/* Parallel floodplain ribbon */}
            <path
              d="M -60 578 C 185 540, 365 622, 615 562 C 865 502, 1065 596, 1345 512 C 1585 438, 1745 476, 1980 406"
              strokeWidth="0.8"
              strokeDasharray="6 6"
            />
            {/* Northern tributary */}
            <path
              d="M 420 120 C 470 250, 520 390, 610 545"
              strokeWidth="1.0"
            />
            {/* Eastern tributary */}
            <path
              d="M 1640 760 C 1510 660, 1430 575, 1340 495"
              strokeWidth="1.0"
            />
          </g>

          {/* Elevation & Sensor Labels */}
          <g
            fill={labelColor}
            fontFamily="JetBrains Mono, monospace"
            fontSize="11"
            opacity={dark ? 0.65 : 0.55}
          >
            <text x="1430" y="255">240m</text>
            <text x="1670" y="340">180m</text>
            <text x="215" y="842">112m</text>
            <text x="1505" y="168" fill={swathMain}>S1-IW SWATH</text>
            <text x="645" y="530" fill={riverMain}>SABARMATI REACH</text>
          </g>
        </g>
      </svg>
    </div>
  );
}
