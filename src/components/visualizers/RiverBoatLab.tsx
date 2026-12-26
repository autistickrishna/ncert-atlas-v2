import { useState } from 'react';
import { MathTex } from '../MathTex';

export function RiverBoatLab() {
  const [vb, setVb] = useState(5);
  const [vr, setVr] = useState(3);
  const [mode, setMode] = useState<'time' | 'path'>('time');
  const d = 100; // meters width

  const canZeroDrift = vb > vr;
  const effectiveMode = mode === 'path' && !canZeroDrift ? 'time' : mode;
  const sinTheta = effectiveMode === 'path' ? vr / vb : 0;
  const cosTheta = Math.sqrt(Math.max(0.01, 1 - sinTheta * sinTheta));
  const vy = vb * cosTheta;
  const t = d / vy;
  const drift = effectiveMode === 'path' ? 0 : vr * t;
  const upstreamDeg = (Math.asin(sinTheta) * 180) / Math.PI;

  const endX = 160 + drift * 1.1;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-amber-700">Live Lab 3.4 · Relative Velocity</div>
          <h3 className="text-base font-bold text-slate-900">River–Boat Crossing: Shortest Time vs Zero Drift</h3>
        </div>
        <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs font-semibold">
          <button onClick={() => setMode('time')} className={`px-2.5 py-1 rounded-md ${effectiveMode === 'time' ? 'bg-blue-700 text-white' : 'text-slate-600'}`}>
            Shortest Time (90°)
          </button>
          <button
            onClick={() => setMode('path')}
            disabled={!canZeroDrift}
            className={`px-2.5 py-1 rounded-md ${effectiveMode === 'path' ? 'bg-emerald-600 text-white' : 'text-slate-600'} ${!canZeroDrift ? 'opacity-40 cursor-not-allowed' : ''}`}
          >
            Zero Drift
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[1.25fr_0.75fr] gap-5 items-center">
        <svg viewBox="0 0 340 190" className="w-full rounded-lg border border-sky-100 bg-sky-50/60">
          <defs>
            <marker id="rbB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0,1 L10,5 L0,9 z" fill="#1d4ed8" />
            </marker>
            <marker id="rbG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M0,1 L10,5 L0,9 z" fill="#059669" />
            </marker>
          </defs>
          {/* Banks */}
          <rect x="0" y="0" width="340" height="24" fill="#d1fae5" />
          <rect x="0" y="166" width="340" height="24" fill="#d1fae5" />
          {/* Current arrows */}
          <text x="20" y="98" fontSize="11" fontWeight="700" fill="#0284c7">River → {vr} m/s</text>
          {/* Straight reference line */}
          <line x1="160" y1="166" x2="160" y2="24" stroke="#94a3b8" strokeDasharray="4,3" />
          {/* Boat heading vector */}
          <line
            x1="160"
            y1="166"
            x2={160 - sinTheta * 55}
            y2={166 - cosTheta * 55}
            stroke="#059669"
            strokeWidth="2.4"
            strokeDasharray="4,3"
            markerEnd="url(#rbG)"
          />
          {/* Actual resultant path */}
          <line x1="160" y1="166" x2={Math.min(325, endX)} y2="24" stroke="#1d4ed8" strokeWidth="3" markerEnd="url(#rbB)" />
          <text x="160" y="182" textAnchor="middle" fontSize="11" fontWeight="700" fill="#065f46">Start</text>
          <text x={Math.min(315, endX)} y="16" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#1d4ed8">
            Drift = {drift.toFixed(0)} m
          </text>
        </svg>

        <div className="space-y-3 text-xs">
          <label className="block font-semibold text-slate-700">
            Boat Speed <MathTex tex="v_b" />: <span className="text-emerald-700 font-bold">{vb} m/s</span>
            <input type="range" min={2} max={10} value={vb} onChange={(e) => setVb(Number(e.target.value))} className="mt-1 w-full accent-emerald-600" />
          </label>
          <label className="block font-semibold text-slate-700">
            River Speed <MathTex tex="v_r" />: <span className="text-sky-700 font-bold">{vr} m/s</span>
            <input type="range" min={1} max={8} value={vr} onChange={(e) => setVr(Number(e.target.value))} className="mt-1 w-full accent-sky-600" />
          </label>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 space-y-1">
            <div>Crossing time (d = 100 m): <strong>{t.toFixed(1)} s</strong></div>
            <div>Upstream heading: <strong>{upstreamDeg.toFixed(1)}°</strong></div>
            {!canZeroDrift && <div className="text-amber-700 font-semibold">Zero drift impossible when v_b ≤ v_r!</div>}
          </div>
        </div>
      </div>
    </div>
  );
}
