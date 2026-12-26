import { useEffect, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { MathTex } from '../MathTex';

export function UcmLab() {
  const [angle, setAngle] = useState(0.7);
  const [playing, setPlaying] = useState(true);
  const [speed, setSpeed] = useState(1.2);

  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setAngle((a) => (a + dt * speed) % (Math.PI * 2));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, speed]);

  const cx = 135;
  const cy = 112;
  const r = 74;
  const px = cx + r * Math.cos(angle);
  const py = cy - r * Math.sin(angle);
  const vx = -Math.sin(angle) * 46;
  const vy = -Math.cos(angle) * 46;
  const ax = -Math.cos(angle) * 38;
  const ay = Math.sin(angle) * 38;
  const ac = ((speed * 3) ** 2) / 3;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-rose-700">Live Lab 3.5 · Uniform Circular Motion</div>
          <h3 className="text-base font-bold text-slate-900">Constant Speed, Yet Always Accelerating Inward</h3>
        </div>
        <button
          onClick={() => setPlaying((p) => !p)}
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700 hover:bg-slate-100"
        >
          {playing ? <Pause size={13} /> : <Play size={13} />}
          {playing ? 'Pause' : 'Play'}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[1.15fr_0.85fr] gap-5 items-center">
        <svg viewBox="0 0 270 225" className="w-full rounded-lg border border-slate-100 bg-slate-50/70">
          <defs>
            <marker id="ucmG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0,1 L10,5 L0,9 z" fill="#059669" />
            </marker>
            <marker id="ucmR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0,1 L10,5 L0,9 z" fill="#dc2626" />
            </marker>
          </defs>
          <circle cx={cx} cy={cy} r={r} fill="none" stroke="#94a3b8" strokeWidth="1.6" strokeDasharray="5,4" />
          <circle cx={cx} cy={cy} r="3.5" fill="#475569" />
          <line x1={cx} y1={cy} x2={px} y2={py} stroke="#cbd5e1" strokeWidth="1.2" />
          <line x1={px} y1={py} x2={px + vx} y2={py + vy} stroke="#059669" strokeWidth="2.8" markerEnd="url(#ucmG)" />
          <line x1={px} y1={py} x2={px + ax} y2={py + ay} stroke="#dc2626" strokeWidth="2.8" markerEnd="url(#ucmR)" />
          <circle cx={px} cy={py} r="6.5" fill="#1d4ed8" />
          <text x={px + vx + 4} y={py + vy} fontSize="11.5" fontWeight="700" fill="#047857">v (tangent)</text>
          <text x={px + ax * 0.5} y={py + ay * 0.5 - 6} fontSize="11.5" fontWeight="700" fill="#dc2626">aᶜ</text>
        </svg>

        <div className="space-y-3 text-xs">
          <label className="block font-semibold text-slate-700">
            Angular Speed <MathTex tex="\omega" />: <span className="text-rose-700 font-bold">{speed.toFixed(1)} rad/s</span>
            <input type="range" min={0.4} max={2.6} step={0.1} value={speed} onChange={(e) => setSpeed(Number(e.target.value))} className="mt-1 w-full accent-rose-600" />
          </label>
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 space-y-1.5">
            <div><MathTex tex="a_c = \frac{v^2}{r} = \omega^2 r" /> → <strong>{ac.toFixed(1)} m/s²</strong> (r = 3 m)</div>
            <div className="text-slate-600">At every single instant: <MathTex tex="\vec{v} \perp \vec{a}_c" />.</div>
            <div className="text-[11px] text-slate-500">Speed never changes — acceleration only bends direction!</div>
          </div>
        </div>
      </div>
    </div>
  );
}
