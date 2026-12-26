import { useState } from 'react';
import { MathTex } from '../MathTex';

export function VectorResolverLab() {
  const [mag, setMag] = useState(10);
  const [deg, setDeg] = useState(37);
  const [fromY, setFromY] = useState(false);

  const rad = (deg * Math.PI) / 180;
  const effAngle = fromY ? Math.PI / 2 - rad : rad;
  const ax = mag * Math.cos(effAngle);
  const ay = mag * Math.sin(effAngle);

  const ox = 56;
  const oy = 216;
  const scale = 15;
  const tx = ox + ax * scale;
  const ty = oy - ay * scale;

  const arcR = 38;
  const arcPath = fromY
    ? `M ${ox} ${oy - arcR} A ${arcR} ${arcR} 0 0 1 ${ox + arcR * Math.sin(rad)} ${oy - arcR * Math.cos(rad)}`
    : `M ${ox + arcR} ${oy} A ${arcR} ${arcR} 0 0 0 ${ox + arcR * Math.cos(rad)} ${oy - arcR * Math.sin(rad)}`;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-blue-700">Live Lab 3.1 · Play First</div>
          <h3 className="text-base font-bold text-slate-900">Vector Resolution &amp; the “Touching Axis = Cosine” Rule</h3>
        </div>
        <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs font-semibold">
          <button
            onClick={() => setFromY(false)}
            className={`px-2.5 py-1 rounded-md transition ${!fromY ? 'bg-blue-700 text-white shadow-sm' : 'text-slate-600'}`}
          >
            θ from x-axis
          </button>
          <button
            onClick={() => setFromY(true)}
            className={`px-2.5 py-1 rounded-md transition ${fromY ? 'bg-amber-600 text-white shadow-sm' : 'text-slate-600'}`}
          >
            θ from y-axis (Trap!)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[1.25fr_0.75fr] gap-5 items-center">
        <svg viewBox="0 0 320 250" className="w-full rounded-lg border border-slate-100 bg-slate-50/70">
          <defs>
            <marker id="vrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0,1 L10,5 L0,9 z" fill="#1d4ed8" />
            </marker>
            <marker id="vrG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M0,1 L10,5 L0,9 z" fill="#059669" />
            </marker>
            <marker id="vrO" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M0,1 L10,5 L0,9 z" fill="#d97706" />
            </marker>
          </defs>
          {/* Triangle fill */}
          <polygon points={`${ox},${oy} ${tx},${oy} ${tx},${ty}`} fill={fromY ? '#fef3c7' : '#dbeafe'} opacity="0.55" />
          {/* Axes */}
          <line x1="28" y1={oy} x2="295" y2={oy} stroke="#475569" strokeWidth="1.5" />
          <line x1={ox} y1="234" x2={ox} y2="22" stroke="#475569" strokeWidth="1.5" />
          <text x="300" y={oy + 4} fontSize="12" fontStyle="italic" fill="#334155">x</text>
          <text x={ox - 4} y="16" fontSize="12" fontStyle="italic" fill="#334155">y</text>
          {/* Angle arc */}
          <path d={arcPath} fill="none" stroke={fromY ? '#b45309' : '#1d4ed8'} strokeWidth="2" />
          <text
            x={fromY ? ox + 12 : ox + 44}
            y={fromY ? oy - 44 : oy - 12}
            fontSize="11.5"
            fontWeight="700"
            fill={fromY ? '#b45309' : '#1d4ed8'}
          >
            {deg}°
          </text>
          {/* Projections */}
          <line x1={ox} y1={oy} x2={tx} y2={oy} stroke="#059669" strokeWidth="2.8" markerEnd="url(#vrG)" />
          <line x1={tx} y1={oy} x2={tx} y2={ty} stroke="#d97706" strokeWidth="2.6" strokeDasharray="5,3" markerEnd="url(#vrO)" />
          <line x1={ox} y1={ty} x2={tx} y2={ty} stroke="#94a3b8" strokeWidth="1" strokeDasharray="3,3" />
          {/* Main vector */}
          <line x1={ox} y1={oy} x2={tx} y2={ty} stroke="#1d4ed8" strokeWidth="3.2" markerEnd="url(#vrB)" />
          <text x={(ox + tx) / 2 - 14} y={(oy + ty) / 2 - 8} fontSize="12" fontWeight="700" fill="#1d4ed8">
            A = {mag}
          </text>
          <text x={(ox + tx) / 2} y={oy + 18} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#047857">
            Aₓ = {ax.toFixed(1)}
          </text>
          <text x={tx + 8} y={(oy + ty) / 2 + 4} fontSize="11.5" fontWeight="700" fill="#b45309">
            Aᵧ = {ay.toFixed(1)}
          </text>
        </svg>

        <div className="space-y-4">
          <label className="block text-xs font-semibold text-slate-700">
            Magnitude <MathTex tex="A" />: <span className="text-blue-700 font-bold">{mag}</span>
            <input
              type="range"
              min={4}
              max={12}
              step={1}
              value={mag}
              onChange={(e) => setMag(Number(e.target.value))}
              className="mt-1 w-full accent-blue-700"
            />
          </label>
          <label className="block text-xs font-semibold text-slate-700">
            Angle <MathTex tex="\theta" />: <span className={fromY ? 'text-amber-700 font-bold' : 'text-blue-700 font-bold'}>{deg}°</span>
            <input
              type="range"
              min={0}
              max={90}
              step={1}
              value={deg}
              onChange={(e) => setDeg(Number(e.target.value))}
              className={`mt-1 w-full ${fromY ? 'accent-amber-600' : 'accent-blue-700'}`}
            />
          </label>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs space-y-1.5 text-slate-700">
            <div className="flex justify-between">
              <span className="text-emerald-700 font-semibold">Horizontal <MathTex tex="A_x" /></span>
              <span className="font-mono font-bold">{mag}{fromY ? ' sin' : ' cos'} {deg}° = {ax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-amber-700 font-semibold">Vertical <MathTex tex="A_y" /></span>
              <span className="font-mono font-bold">{mag}{fromY ? ' cos' : ' sin'} {deg}° = {ay.toFixed(2)}</span>
            </div>
            <div className="pt-1.5 border-t border-slate-200 text-[11px] text-slate-500">
              {fromY
                ? 'Because θ touches the y-axis, y gets cos θ and x gets sin θ!'
                : 'Because θ touches the x-axis, x gets cos θ and y gets sin θ.'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
