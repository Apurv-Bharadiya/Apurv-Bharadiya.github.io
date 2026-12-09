import { useState } from 'react';

export function FloodCompareVisual() {
  const [split, setSplit] = useState(50);

  return (
    <div className="w-full">
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-zinc-200 bg-[#07111b] dark:border-zinc-800 select-none">
        {/* Base Layer: Peak Monsoon Flood (SAR Change Detection) */}
        <svg viewBox="0 0 640 400" className="absolute inset-0 h-full w-full">
          <rect width="640" height="400" fill="#07111b" />
          {/* Subtle coordinate grid */}
          <g stroke="#1e293b" strokeWidth="0.7" opacity="0.55">
            {[80, 160, 240, 320, 400, 480, 560].map((x) => (
              <line key={x} x1={x} y1="0" x2={x} y2="400" />
            ))}
            {[80, 160, 240, 320].map((y) => (
              <line key={y} x1="0" y1={y} x2="640" y2={y} />
            ))}
          </g>
          {/* Urban parcel blocks */}
          <g fill="#0f2537" stroke="#1e3a52" strokeWidth="0.8">
            <rect x="64" y="72" width="84" height="52" rx="2" />
            <rect x="462" y="256" width="106" height="62" rx="2" />
            <rect x="190" y="294" width="96" height="44" rx="2" />
          </g>
          {/* Flooded floodplain extent */}
          <path
            d="M 0 185 C 145 135, 250 180, 355 128 C 460 76, 555 82, 640 72 L 640 288 C 535 280, 440 315, 340 334 C 235 352, 130 302, 0 320 Z"
            fill="#06b6d4"
            fillOpacity="0.28"
            stroke="#22d3ee"
            strokeWidth="1.2"
          />
          {/* Tributary channel */}
          <path
            d="M 185 0 C 210 85, 238 148, 278 214"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="3.5"
            strokeOpacity="0.75"
          />
          {/* Main swollen river channel */}
          <path
            d="M 0 250 C 140 225, 255 245, 360 198 C 465 150, 545 148, 640 135"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="16"
            strokeLinecap="round"
            opacity="0.92"
          />
          {/* River Gauge Pin */}
          <circle cx="278" cy="214" r="5" fill="#10b981" stroke="#07111b" strokeWidth="2" />
          <text
            x="290"
            y="218"
            fill="#6ee7b7"
            fontFamily="JetBrains Mono, monospace"
            fontSize="10"
          >
            GAUGE · PEAK
          </text>
        </svg>

        {/* Clipped Top Layer: Dry Season Baseline */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
        >
          <svg viewBox="0 0 640 400" className="h-full w-full">
            <rect width="640" height="400" fill="#090d14" />
            <g stroke="#1f2937" strokeWidth="0.6" opacity="0.55">
              {[80, 160, 240, 320, 400, 480, 560].map((x) => (
                <line key={x} x1={x} y1="0" x2={x} y2="400" />
              ))}
              {[80, 160, 240, 320].map((y) => (
                <line key={y} x1="0" y1={y} x2="640" y2={y} />
              ))}
            </g>
            <g fill="#121c26" stroke="#1f2d3b" strokeWidth="0.8">
              <rect x="64" y="72" width="84" height="52" rx="2" />
              <rect x="462" y="256" width="106" height="62" rx="2" />
              <rect x="190" y="294" width="96" height="44" rx="2" />
            </g>
            {/* Subtle elevation contour lines */}
            <g fill="none" stroke="#f59e0b" strokeOpacity="0.24" strokeWidth="1">
              <path d="M 0 135 C 190 110, 410 155, 640 95" />
              <path d="M 0 340 C 210 315, 420 355, 640 295" />
            </g>
            {/* Narrow dry-season tributary */}
            <path
              d="M 185 0 C 210 85, 238 148, 278 214"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="1.4"
              strokeOpacity="0.65"
            />
            {/* Narrow dry-season river */}
            <path
              d="M 0 250 C 140 225, 255 245, 360 198 C 465 150, 545 148, 640 135"
              fill="none"
              stroke="#0ea5e9"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <circle cx="278" cy="214" r="4.5" fill="#10b981" stroke="#090d14" strokeWidth="2" />
          </svg>
        </div>

        {/* Labels */}
        <div className="pointer-events-none absolute top-3 left-3 rounded bg-black/75 px-2.5 py-1 font-mono text-[10px] text-zinc-200 border border-white/10">
          Dry season · Baseline
        </div>
        <div className="pointer-events-none absolute top-3 right-3 rounded bg-black/75 px-2.5 py-1 font-mono text-[10px] text-cyan-300 border border-cyan-400/25">
          Peak flood · SAR Δσ⁰ VV
        </div>
        <div className="pointer-events-none absolute bottom-3 left-3 flex items-center gap-2 rounded bg-black/70 px-2 py-0.5 font-mono text-[10px] text-zinc-300">
          <span className="inline-block h-[2px] w-7 bg-zinc-300" />
          <span>2 km</span>
        </div>

        {/* Vertical Split Line + Handle */}
        <div
          className="pointer-events-none absolute inset-y-0 w-[1.5px] bg-cyan-400"
          style={{ left: `${split}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full border border-cyan-300 bg-black/90 text-xs font-semibold text-cyan-300 shadow-lg">
            ↔
          </div>
        </div>

        {/* Invisible Range Slider Overlay */}
        <input
          type="range"
          min={8}
          max={92}
          value={split}
          onChange={(e) => setSplit(Number(e.target.value))}
          aria-label="Compare dry season baseline with peak monsoon flood extent"
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>

      <div className="mt-2.5 flex items-center justify-between font-mono text-[11px] text-zinc-500">
        <span>Drag slider to compare dry season vs. monsoon flood extent</span>
        <span>Sentinel-1 SAR + SRTM 30m</span>
      </div>
    </div>
  );
}
