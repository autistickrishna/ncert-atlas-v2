import { useState } from 'react';
import { MathTex } from '../MathTex';

export function ParallelogramLab() {
  const [a, setA] = useState(10);
  const [b, setB] = useState(10);
  const [deg, setDeg] = useState(60);

  const rad = (deg * Math.PI) / 180;
  const rx = a + b * Math.cos(rad);
  const ry = b * Math.sin(rad);
  const r = Math.hypot(rx, ry);
  const alpha = (Math.atan2(ry, rx) * 180) / Math.PI;

  const ox = 120;
  const oy = 185;
  const scale = 8.5;
  const ax = ox + a * scale;
  const bx = ox + b * Math.cos(rad) * scale;
  const by = oy - b * Math.sin(rad) * scale;
  const tx = ox + rx * scale;
  const ty = oy - ry * scale;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-violet-700">Live Lab 3.2 · Parallelogram Law</div>
          <h3 className="text-base font-bold text-slate-900">Watch R Stay Trapped Between |A − B| and A + B</h3>
        </div>
        <div className="flex gap-1">
          {[0, 60, 90, 120, 180].map((v) => (
            <button
              key={v}
              onClick={() => setDeg(v)}
              className={`px-2 py-0.5 rounded-md border text-[11px] font-semibold ${deg === v ? 'bg-violet-700 text-white border-violet-700' : 'bg-slate-50 text-slate-600 border-slate-200'}`}
            >
              {v}°
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[1.25fr_0.75fr] gap-5 items-center">
        <svg viewBox="0 0 340 225" className="w-full rounded-lg border border-slate-100 bg-slate-50/70">
          <defs>
            <marker id="pgB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0,1 L10,5 L0,9 z" fill="#1d4ed8" />
            </marker>
            <marker id="pgG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M0,1 L10,5 L0,9 z" fill="#059669" />
            </marker>
            <marker id="pgO" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M0,1 L10,5 L0,9 z" fill="#d97706" />
            </marker>
          </defs>
          <polygon points={`${ox},${oy} ${ax},${oy} ${tx},${ty} ${bx},${by}`} fill="#f5f3ff" opacity="0.85" />
          <line x1={ax} y1={oy} x2={tx} y2={ty} stroke="#94a3b8" strokeDasharray="4,3" strokeWidth="1.2" />
          <line x1={bx} y1={by} x2={tx} y2={ty} stroke="#94a3b8" strokeDasharray="4,3" strokeWidth="1.2" />
          <line x1={ox} y1={oy} x2={ax} y2={oy} stroke="#059669" strokeWidth="2.8" markerEnd="url(#pgG)" />
          <line x1={ox} y1={oy} x2={bx} y2={by} stroke="#d97706" strokeWidth="2.8" markerEnd="url(#pgO)" />
          <line x1={ox} y1={oy} x2={tx} y2={ty} stroke="#1d4ed8" strokeWidth="3.2" markerEnd="url(#pgB)" />
          <text x={(ox + ax) / 2} y={oy + 17} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#047857">A = {a}</text>
          <text x={bx - 8} y={by - 7} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#b45309">B = {b}</text>
          <text x={tx + 6} y={ty - 6} fontSize="12" fontWeight="700" fill="#1d4ed8">R = {r.toFixed(1)}</text>
        </svg>

        <div className="space-y-3 text-xs">
          <label className="block font-semibold text-slate-700">
            Angle <MathTex tex="\theta" />: <span className="text-violet-700 font-bold">{deg}°</span>
            <input type="range" min={0} max={180} value={deg} onChange={(e) => setDeg(Number(e.target.value))} className="mt-1 w-full accent-violet-700" />
          </label>
          <div className="grid grid-cols-2 gap-2">
            <label className="font-semibold text-slate-700">
              A = {a}
              <input type="range" min={4} max={14} value={a} onChange={(e) => setA(Number(e.target.value))} className="w-full accent-emerald-600" />
            </label>
            <label className="font-semibold text-slate-700">
              B = {b}
              <input type="range" min={4} max={14} value={b} onChange={(e) => setB(Number(e.target.value))} className="w-full accent-amber-600" />
            </label>
          </div>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 space-y-1">
            <div className="font-bold text-slate-900">
              <MathTex tex={`R = \\sqrt{${a}^2 + ${b}^2 + 2(${a})(${b})\\cos ${deg}^\\circ} = ${r.toFixed(2)}`} />
            </div>
            <div className="text-slate-600">Direction α from A: <strong>{alpha.toFixed(1)}°</strong></div>
            <div className="text-[11px] text-slate-500">Valid bounds: [{Math.abs(a - b)}, {a + b}]</div>
          </div>
        </div>
      </div>
    </div>
  );
}
