import { useState } from 'react';
import { MathTex } from '../MathTex';

export function ProjectileArcLab() {
  const [u, setU] = useState(25);
  const [deg, setDeg] = useState(37);
  const [showGhost, setShowGhost] = useState(true);
  const g = 10;

  const buildArc = (angleDeg: number) => {
    const rad = (angleDeg * Math.PI) / 180;
    const ux = u * Math.cos(rad);
    const uy = u * Math.sin(rad);
    const T = (2 * uy) / g;
    const H = (uy * uy) / (2 * g);
    const R = (u * u * Math.sin(2 * rad)) / g;
    const pts: string[] = [];
    for (let i = 0; i <= 40; i++) {
      const t = (T * i) / 40;
      const x = ux * t;
      const y = uy * t - 0.5 * g * t * t;
      pts.push(`${34 + x * 4.4},${192 - y * 4.4}`);
    }
    return { ux, uy, T, H, R, path: `M ${pts.join(' L ')}`, apexX: 34 + (R / 2) * 4.4, apexY: 192 - H * 4.4, landX: 34 + R * 4.4 };
  };

  const main = buildArc(deg);
  const twinDeg = 90 - deg;
  const ghost = buildArc(twinDeg);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">Live Lab 3.3 · Projectile Motion</div>
          <h3 className="text-base font-bold text-slate-900">Compare Launch Angle θ vs Its Twin (90° − θ)</h3>
        </div>
        <button
          onClick={() => setShowGhost((s) => !s)}
          className={`px-3 py-1 rounded-lg border text-xs font-semibold ${showGhost ? 'bg-amber-50 text-amber-800 border-amber-300' : 'bg-slate-50 text-slate-600 border-slate-200'}`}
        >
          {showGhost ? `Ghost ${twinDeg}° ON` : `Show Twin ${twinDeg}°`}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[1.3fr_0.7fr] gap-5 items-center">
        <svg viewBox="0 0 430 220" className="w-full rounded-lg border border-slate-100 bg-slate-50/70">
          <defs>
            <marker id="pjG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M0,1 L10,5 L0,9 z" fill="#059669" />
            </marker>
            <marker id="pjR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M0,1 L10,5 L0,9 z" fill="#dc2626" />
            </marker>
          </defs>
          <line x1="20" y1="192" x2="412" y2="192" stroke="#334155" strokeWidth="1.8" />
          {showGhost && (
            <path d={ghost.path} fill="none" stroke="#d97706" strokeWidth="2" strokeDasharray="5,4" opacity="0.7" />
          )}
          <path d={main.path} fill="none" stroke="#1d4ed8" strokeWidth="3" />
          {/* Apex */}
          <circle cx={main.apexX} cy={main.apexY} r="4.5" fill="#dc2626" />
          <line x1={main.apexX} y1={main.apexY} x2={main.apexX + 34} y2={main.apexY} stroke="#059669" strokeWidth="2" markerEnd="url(#pjG)" />
          <line x1={main.apexX} y1={main.apexY} x2={main.apexX} y2={Math.min(188, main.apexY + 30)} stroke="#dc2626" strokeWidth="2" markerEnd="url(#pjR)" />
          <text x={main.apexX} y={Math.max(14, main.apexY - 10)} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#dc2626">
            vᵧ = 0, vₓ = {main.ux.toFixed(1)}
          </text>
          <text x={main.landX} y="208" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1d4ed8">
            R = {main.R.toFixed(1)} m
          </text>
          {showGhost && (
            <text x="406" y="22" textAnchor="end" fontSize="10.5" fontWeight="600" fill="#b45309">
              Dashed = {twinDeg}° (same range!)
            </text>
          )}
        </svg>

        <div className="space-y-3 text-xs">
          <label className="block font-semibold text-slate-700">
            Launch Speed <MathTex tex="u" />: <span className="text-blue-700 font-bold">{u} m/s</span>
            <input type="range" min={12} max={28} value={u} onChange={(e) => setU(Number(e.target.value))} className="mt-1 w-full accent-blue-700" />
          </label>
          <label className="block font-semibold text-slate-700">
            Angle <MathTex tex="\theta" />: <span className="text-emerald-700 font-bold">{deg}°</span>
            <input type="range" min={10} max={80} value={deg} onChange={(e) => setDeg(Number(e.target.value))} className="mt-1 w-full accent-emerald-600" />
          </label>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 grid grid-cols-3 gap-2 text-center">
            <div><div className="text-[10px] text-slate-500">Time T</div><div className="font-bold text-slate-900">{main.T.toFixed(2)} s</div></div>
            <div><div className="text-[10px] text-slate-500">Height H</div><div className="font-bold text-slate-900">{main.H.toFixed(1)} m</div></div>
            <div><div className="text-[10px] text-slate-500">Range R</div><div className="font-bold text-blue-700">{main.R.toFixed(1)} m</div></div>
          </div>
          <div className="text-[11px] text-slate-500">
            Set <strong>θ = 45°</strong> to maximize range (<MathTex tex="R_{\max} = u^2/g" />). Set <strong>30°</strong> and watch <strong>60°</strong> land on the exact same pixel!
          </div>
        </div>
      </div>
    </div>
  );
}
