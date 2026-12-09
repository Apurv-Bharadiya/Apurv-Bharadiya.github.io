import { useState } from 'react';
import { Radio, Waves, CloudRain, Radar } from 'lucide-react';

type MethodKey = 'sar' | 'hecras' | 'tr55' | 'gpr';

const METHODS: {
  id: MethodKey;
  label: string;
  tag: string;
  accent: string;
  activeClass: string;
  equation: string;
  sensor: string;
  metricA: { label: string; value: string };
  metricB: { label: string; value: string };
  metricC: { label: string; value: string };
  note: string;
}[] = [
  {
    id: 'sar',
    label: 'SAR Flood',
    tag: 'SENTINEL-1 C-BAND',
    accent: 'text-emerald-600 dark:text-emerald-400',
    activeClass:
      'border-emerald-500/70 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
    equation: 'Δσ⁰(VV) = σ⁰_flood − σ⁰_dry < −3.0 dB',
    sensor: '5.405 GHz · 10 m GRD · All-Weather',
    metricA: { label: 'Polarization', value: 'VV / VH' },
    metricB: { label: 'Terrain Mask', value: 'SRTM < 5°' },
    metricC: { label: 'Optical Check', value: 'S2 NDWI' },
    note: 'Penetrates monsoon cloud cover to delineate open floodwater surfaces across flat alluvial basins.',
  },
  {
    id: 'hecras',
    label: 'HEC-RAS 2D',
    tag: 'SHALLOW WATER EQ.',
    accent: 'text-cyan-600 dark:text-cyan-400',
    activeClass:
      'border-cyan-500/70 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300',
    equation: '∂H/∂t + ∇·(hV) = q  |  Hazard = D × V',
    sensor: 'HDF5 (.p01.hdf) · HydroRAS-Kit v1.0.1',
    metricA: { label: 'Output Grid', value: 'Depth & Vel' },
    metricB: { label: 'Hazard Class', value: 'H1 – H6' },
    metricC: { label: 'Automation', value: 'Python CLI' },
    note: 'Extracts 2D mesh depth, velocity, and stage-discharge rating curves directly from USACE HDF5 runs.',
  },
  {
    id: 'tr55',
    label: 'NRCS TR-55',
    tag: 'RUNOFF CURVE NUMBER',
    accent: 'text-indigo-600 dark:text-indigo-400',
    activeClass:
      'border-indigo-500/70 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300',
    equation: 'Q = (P − 0.2S)² / (P + 0.8S),  S = 25400/CN − 254',
    sensor: 'Interactive Storm Runoff Estimator (P = 120 mm)',
    metricA: { label: 'Design Storm', value: '120 mm' },
    metricB: { label: 'Init. Abst.', value: 'Ia = 0.2S' },
    metricC: { label: 'Model Type', value: 'Event SCS' },
    note: 'Drag the Curve Number below to see how urbanization converts rainfall into direct surface runoff.',
  },
  {
    id: 'gpr',
    label: 'GPR Radar',
    tag: 'SUBSURFACE SURVEY',
    accent: 'text-amber-600 dark:text-amber-400',
    activeClass:
      'border-amber-500/70 bg-amber-500/10 text-amber-700 dark:text-amber-300',
    equation: 'v = c / √εr  |  Depth z = (v · t) / 2',
    sensor: '400 MHz Antenna · GeoCarte Field Workflow',
    metricA: { label: 'Area Mapped', value: '>5,000 m²' },
    metricB: { label: 'Site Coverage', value: '5+ Sites' },
    metricC: { label: 'Interp. Rate', value: '85–90%' },
    note: 'Non-destructive electromagnetic profiling used to locate subsurface utilities, voids, and rebar grids.',
  },
];

export function HydroMethodBench() {
  const [active, setActive] = useState<MethodKey>('sar');
  const [cn, setCn] = useState(82);

  const current = METHODS.find((m) => m.id === active)!;

  // Live NRCS TR-55 calculation for P = 120 mm
  const P = 120;
  const S = 25400 / cn - 254;
  const Ia = 0.2 * S;
  const Q = P > Ia ? Math.pow(P - Ia, 2) / (P + 0.8 * S) : 0;
  const runoffRatio = Math.round((Q / P) * 100);

  return (
    <div className="rounded-xl border border-zinc-200 bg-white/85 p-5 shadow-sm backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/85">
      {/* Top Status Strip */}
      <div className="flex items-center justify-between border-b border-zinc-200 pb-3 dark:border-zinc-800">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-600 dark:text-zinc-400">
            Hydro-Spatial Method Bench
          </span>
        </div>
        <span className={`font-mono text-[11px] font-medium ${current.accent}`}>
          {current.tag}
        </span>
      </div>

      {/* Mode Switcher */}
      <div className="mt-3.5 grid grid-cols-2 sm:grid-cols-4 gap-2">
        {METHODS.map((m) => {
          const isSelected = m.id === active;
          const Icon =
            m.id === 'sar'
              ? Radio
              : m.id === 'hecras'
                ? Waves
                : m.id === 'tr55'
                  ? CloudRain
                  : Radar;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => setActive(m.id)}
              className={`flex items-center justify-center gap-1.5 rounded-lg border px-2.5 py-2 text-xs font-medium transition ${
                isSelected
                  ? m.activeClass
                  : 'border-zinc-200 text-zinc-600 hover:border-zinc-400 dark:border-zinc-800 dark:text-zinc-400 dark:hover:border-zinc-600'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{m.label}</span>
            </button>
          );
        })}
      </div>

      {/* Live Visual Signal / Curve Display */}
      <div className="mt-4 rounded-lg border border-zinc-200 bg-zinc-50/90 p-4 dark:border-zinc-800/90 dark:bg-black/80">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <code className={`font-mono text-xs font-medium ${current.accent}`}>
            {current.equation}
          </code>
          <span className="font-mono text-[10px] text-zinc-500 dark:text-zinc-500">
            {current.sensor}
          </span>
        </div>

        {/* Dynamic SVG Instrument Profile */}
        <div className="mt-3 h-28 w-full overflow-hidden rounded border border-zinc-200/80 bg-white dark:border-zinc-900 dark:bg-[#040608]">
          {active === 'sar' && (
            <svg viewBox="0 0 420 110" className="h-full w-full">
              <line x1="0" y1="68" x2="420" y2="68" stroke="#10B981" strokeDasharray="4 4" strokeOpacity="0.6" />
              <path
                d="M 0 38 Q 45 34, 90 42 T 170 46 C 195 48, 210 88, 250 92 C 290 95, 310 86, 340 44 T 420 36"
                fill="none"
                stroke="#10B981"
                strokeWidth="2.2"
              />
              <path
                d="M 192 68 C 210 88, 250 92, 290 92 C 315 90, 326 78, 332 68 Z"
                fill="#10B981"
                fillOpacity="0.22"
              />
              <text x="12" y="18" fill="#10B981" fontFamily="JetBrains Mono" fontSize="9">
                σ⁰ VV Backscatter (dB) · Specular Flood Drop
              </text>
              <text x="216" y="84" fill="#34D399" fontFamily="JetBrains Mono" fontSize="9">
                Inundated Zone
              </text>
            </svg>
          )}

          {active === 'hecras' && (
            <svg viewBox="0 0 420 110" className="h-full w-full">
              <path
                d="M 24 94 C 95 92, 165 76, 235 50 C 295 28, 355 18, 405 14"
                fill="none"
                stroke="#06B6D4"
                strokeWidth="2.4"
              />
              <path
                d="M 24 94 C 95 92, 165 76, 235 50 C 295 28, 355 18, 405 14 L 405 94 Z"
                fill="#06B6D4"
                fillOpacity="0.14"
              />
              <circle cx="235" cy="50" r="4" fill="#06B6D4" />
              <line x1="235" y1="50" x2="235" y2="94" stroke="#06B6D4" strokeDasharray="3 3" strokeOpacity="0.6" />
              <text x="14" y="18" fill="#06B6D4" fontFamily="JetBrains Mono" fontSize="9">
                Stage–Discharge Rating Curve · Q(h) = a(h − h₀)ᵇ
              </text>
              <text x="245" y="54" fill="#22D3EE" fontFamily="JetBrains Mono" fontSize="9">
                Peak WSE · H4 Hazard
              </text>
            </svg>
          )}

          {active === 'tr55' && (
            <svg viewBox="0 0 420 110" className="h-full w-full">
              <rect x="24" y="24" width="372" height="16" rx="4" fill="#6366F1" fillOpacity="0.16" />
              <rect
                x="24"
                y="24"
                width={Math.max(18, (runoffRatio / 100) * 372)}
                height="16"
                rx="4"
                fill="#6366F1"
              />
              <path
                d={`M 24 96 C 110 96, 150 ${Math.max(46, 94 - runoffRatio * 0.48)}, 200 ${Math.max(44, 94 - runoffRatio * 0.5)} C 260 ${Math.max(48, 94 - runoffRatio * 0.45)}, 315 90, 396 96`}
                fill="none"
                stroke="#818CF8"
                strokeWidth="2.4"
              />
              <text x="24" y="16" fill="#818CF8" fontFamily="JetBrains Mono" fontSize="9">
                CN = {cn} → Direct Runoff Q = {Q.toFixed(1)} mm ({runoffRatio}% of 120 mm storm)
              </text>
              <text x="24" y="64" fill="#94A3B8" fontFamily="JetBrains Mono" fontSize="9">
                Hydrograph Peak Response
              </text>
            </svg>
          )}

          {active === 'gpr' && (
            <svg viewBox="0 0 420 110" className="h-full w-full">
              <line x1="0" y1="24" x2="420" y2="24" stroke="#F59E0B" strokeWidth="1.4" strokeOpacity="0.7" />
              <path d="M 75 96 Q 130 28, 185 96" fill="none" stroke="#F59E0B" strokeWidth="2.2" />
              <path d="M 92 98 Q 130 46, 168 98" fill="none" stroke="#FBBF24" strokeWidth="1.2" strokeOpacity="0.7" />
              <path d="M 245 96 Q 290 42, 335 96" fill="none" stroke="#F59E0B" strokeWidth="2" />
              <circle cx="130" cy="60" r="3.5" fill="#F59E0B" />
              <text x="12" y="16" fill="#F59E0B" fontFamily="JetBrains Mono" fontSize="9">
                B-Scan Radargram · Subsurface Utility Hyperbolas (400 MHz)
              </text>
              <text x="140" y="63" fill="#FCD34D" fontFamily="JetBrains Mono" fontSize="9">
                Pipe Apex (1.4 m)
              </text>
            </svg>
          )}
        </div>

        {/* Interactive CN Slider only when TR-55 is active */}
        {active === 'tr55' && (
          <div className="mt-3 flex items-center gap-3">
            <label htmlFor="cn-slider" className="font-mono text-[11px] text-zinc-600 dark:text-zinc-400">
              Curve Number ({cn}):
            </label>
            <input
              id="cn-slider"
              type="range"
              min={58}
              max={96}
              value={cn}
              onChange={(e) => setCn(Number(e.target.value))}
              className="flex-1 accent-indigo-500 cursor-pointer"
            />
            <span className="font-mono text-[11px] font-medium text-indigo-600 dark:text-indigo-400">
              {Q.toFixed(1)} mm
            </span>
          </div>
        )}
      </div>

      {/* Bottom 3-Metric Telemetry Row */}
      <div className="mt-3.5 grid grid-cols-3 gap-2.5">
        {[current.metricA, current.metricB, current.metricC].map((item) => (
          <div
            key={item.label}
            className="rounded-lg border border-zinc-200/80 bg-zinc-50/70 px-3 py-2 dark:border-zinc-800/80 dark:bg-zinc-900/50"
          >
            <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
              {item.label}
            </div>
            <div className="mt-0.5 font-mono text-xs font-semibold text-zinc-900 dark:text-zinc-100">
              {item.value}
            </div>
          </div>
        ))}
      </div>

      <p className="mt-3 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">
        {current.note}
      </p>
    </div>
  );
}
