import { useEffect, useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';

export function BeforeAfterSlider() {
  const [split, setSplit] = useState(50);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const beforeRef = useRef<HTMLCanvasElement | null>(null);
  const afterRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    function draw() {
      const stage = stageRef.current;
      const beforeCanvas = beforeRef.current;
      const afterCanvas = afterRef.current;
      if (!stage || !beforeCanvas || !afterCanvas) return;

      const w = stage.clientWidth || 520;
      const h = stage.clientHeight || 220;
      const dpr = window.devicePixelRatio || 1;

      [beforeCanvas, afterCanvas].forEach((c) => {
        c.width = Math.round(w * dpr);
        c.height = Math.round(h * dpr);
      });

      const renderScene = (canvas: HTMLCanvasElement, isFlooded: boolean) => {
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.save();
        ctx.scale(dpr, dpr);

        const bg = ctx.createLinearGradient(0, 0, w, h);
        if (isFlooded) {
          bg.addColorStop(0, '#020812');
          bg.addColorStop(1, '#07182c');
        } else {
          bg.addColorStop(0, '#080e14');
          bg.addColorStop(1, '#0d1c1e');
        }
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);

        // Coordinate grid
        ctx.strokeStyle = 'rgba(255,255,255,0.05)';
        ctx.lineWidth = 1;
        for (let x = 0; x < w; x += 36) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, h);
          ctx.stroke();
        }
        for (let y = 0; y < h; y += 36) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(w, y);
          ctx.stroke();
        }

        // Topographic contours
        ctx.strokeStyle = isFlooded ? 'rgba(0,180,216,0.16)' : 'rgba(46,196,182,0.16)';
        for (let i = 0; i < 6; i++) {
          ctx.beginPath();
          const off = i * 24;
          ctx.moveTo(0, h * 0.2 + off * 0.4);
          ctx.bezierCurveTo(
            w * 0.3,
            h * 0.08 + off * 0.5,
            w * 0.65,
            h * 0.5 + off * 0.3,
            w,
            h * 0.24 + off * 0.45
          );
          ctx.stroke();
        }

        // Agricultural / NDVI patches
        ctx.fillStyle = isFlooded ? 'rgba(46,196,182,0.1)' : 'rgba(46,196,182,0.2)';
        ctx.fillRect(w * 0.08, h * 0.14, w * 0.22, h * 0.22);
        ctx.fillRect(w * 0.66, h * 0.58, w * 0.24, h * 0.25);

        // Floodplain inundation polygon (Peak Monsoon SAR)
        if (isFlooded) {
          ctx.beginPath();
          ctx.moveTo(0, h * 0.58);
          ctx.bezierCurveTo(w * 0.22, h * 0.24, w * 0.45, h * 0.72, w * 0.72, h * 0.32);
          ctx.bezierCurveTo(w * 0.86, h * 0.14, w * 0.94, h * 0.22, w, h * 0.2);
          ctx.lineTo(w, h * 0.66);
          ctx.bezierCurveTo(w * 0.82, h * 0.7, w * 0.62, h * 0.95, w * 0.36, h * 0.84);
          ctx.bezierCurveTo(w * 0.18, h * 0.78, w * 0.08, h * 0.86, 0, h * 0.82);
          ctx.closePath();

          const floodGrad = ctx.createLinearGradient(0, h * 0.2, 0, h * 0.9);
          floodGrad.addColorStop(0, 'rgba(0, 180, 216, 0.52)');
          floodGrad.addColorStop(1, 'rgba(0, 119, 182, 0.68)');
          ctx.fillStyle = floodGrad;
          ctx.fill();
          ctx.strokeStyle = 'rgba(125, 211, 252, 0.75)';
          ctx.lineWidth = 1.4;
          ctx.stroke();
        }

        // Main river channel
        ctx.beginPath();
        ctx.moveTo(0, h * 0.72);
        ctx.bezierCurveTo(w * 0.24, h * 0.42, w * 0.48, h * 0.82, w * 0.74, h * 0.44);
        ctx.bezierCurveTo(w * 0.86, h * 0.28, w * 0.94, h * 0.36, w, h * 0.34);
        ctx.strokeStyle = isFlooded ? '#38bdf8' : '#00B4D8';
        ctx.lineWidth = isFlooded ? 12 : 6;
        ctx.lineCap = 'round';
        ctx.stroke();

        // Gauge station pin
        ctx.beginPath();
        ctx.arc(w * 0.52, h * 0.64, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();
        ctx.strokeStyle = isFlooded ? '#f43f5e' : '#2EC4B6';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Scale bar
        ctx.fillStyle = 'rgba(0,0,0,0.82)';
        ctx.fillRect(12, h - 26, 72, 16);
        ctx.fillStyle = '#F8F9FA';
        ctx.fillRect(18, h - 16, 34, 2);
        ctx.font = '9px "JetBrains Mono", monospace';
        ctx.fillText('2 km', 56, h - 14);

        ctx.restore();
      };

      renderScene(beforeCanvas, false);
      renderScene(afterCanvas, true);
    }

    draw();
    window.addEventListener('resize', draw);
    return () => window.removeEventListener('resize', draw);
  }, []);

  return (
    <div className="border-b border-white/10 bg-black p-3.5">
      <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider">
        <span className="text-zinc-400">Interactive Comparison · Drag Slider</span>
        <span className="text-hydro">{split}% Split · SAR Δσ⁰ VV</span>
      </div>

      <div
        ref={stageRef}
        className="relative h-52 w-full select-none overflow-hidden rounded-xl border border-white/10 sm:h-56"
      >
        <canvas ref={afterRef} className="absolute inset-0 h-full w-full" />
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
        >
          <canvas ref={beforeRef} className="h-full w-full" />
        </div>

        <div
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-hydro shadow-[0_0_12px_#00B4D8]"
          style={{ left: `${split}%` }}
        >
          <div className="absolute top-1/2 left-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-hydro bg-black text-hydro shadow-lg">
            <MoveHorizontal className="h-4 w-4" />
          </div>
        </div>

        <span className="pointer-events-none absolute top-2.5 left-2.5 rounded-md border border-ndvi/40 bg-black/85 px-2 py-0.5 font-mono text-[10px] font-semibold text-ndvi backdrop-blur">
          PRE-FLOOD · BASELINE
        </span>
        <span className="pointer-events-none absolute top-2.5 right-2.5 rounded-md border border-hydro/50 bg-black/85 px-2 py-0.5 font-mono text-[10px] font-semibold text-hydro backdrop-blur">
          PEAK FLOOD · SAR
        </span>

        <input
          type="range"
          min={5}
          max={95}
          value={split}
          onChange={(e) => setSplit(Number(e.target.value))}
          aria-label="Before and after flood extent comparison slider"
          className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>

      <div className="mt-2 flex items-center justify-between font-mono text-[10px] text-zinc-500">
        <span>Sentinel-1 IW GRD · Δσ⁰ VV &lt; −3.0 dB + NDWI &gt; 0.25</span>
        <span className="text-ndvi">Synthetic Basin Illustration</span>
      </div>
    </div>
  );
}
