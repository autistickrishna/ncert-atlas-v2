import { useState } from 'react';
import { AlertTriangle, CheckCircle2, Printer, Sparkles } from 'lucide-react';
import { MathTex } from '../../components/MathTex';
import { VectorResolverLab } from '../../components/visualizers/VectorResolverLab';
import { ParallelogramLab } from '../../components/visualizers/ParallelogramLab';
import { ProjectileArcLab } from '../../components/visualizers/ProjectileArcLab';
import { RiverBoatLab } from '../../components/visualizers/RiverBoatLab';
import { UcmLab } from '../../components/visualizers/UcmLab';
import { useAtlasStore } from '../../store/useAtlasStore';

const PREREQS = [
  { id: 'p1', q: 'In a right triangle with hypotenuse 5 and angle θ, which side gets cos θ?', a: 'The adjacent side (physically touching θ) = 5 cos θ. Opposite = 5 sin θ.' },
  { id: 'p2', q: 'Legs are 3 and 4. What is the hypotenuse?', a: '√(3² + 4²) = √25 = 5 (classic 3-4-5 right triangle).' },
  { id: 'p3', q: 'Simplify 2 sin θ cos θ.', a: 'sin 2θ — this exact identity creates the horizontal Range formula.' },
  { id: 'p4', q: 'Walk +5 m East, then −2 m West. What is your 1D displacement?', a: '+3 m East. A single +/− sign handles 1D, but breaks in 2D!' },
];

const TRAPS = [
  { id: 't1', title: 'Assuming x-component is always cos θ', fix: 'Always circle which axis θ touches. Touching axis = cos θ; opposite axis = sin θ.' },
  { id: 't2', title: 'Saying velocity is zero at projectile apex', fix: 'Only vertical velocity vᵧ = 0. Horizontal velocity vₓ = u cos θ stays constant.' },
  { id: 't3', title: 'Saying acceleration is zero at projectile apex', fix: 'Gravity never stops: a = g straight downward (and v ⊥ a at the apex).' },
  { id: 't4', title: 'Using ground-to-ground T, H, R on a cliff launch', fix: 'Start fresh from x = uₓt and y = uᵧt − ½gt² whenever launch and landing heights differ.' },
  { id: 't5', title: 'Forgetting the minus sign in Δv = v_f − v_i', fix: 'Pick +x/+y axes first, write both vectors in brackets with signs, then subtract component-wise.' },
];

type StudioTab = 'stage0' | 'stage1' | 'stage3' | 'stage4';

export function LessonStudioView() {
  const [tab, setTab] = useState<StudioTab>('stage1');
  const [openAns, setOpenAns] = useState<Record<string, boolean>>({});
  const { prereqResults, setPrereqResult, flaggedTraps, toggleTrap, scheduleRecall } = useAtlasStore();
  const [savedToast, setSavedToast] = useState(false);

  const passedCount = PREREQS.filter((p) => prereqResults[p.id] === true).length;

  return (
    <div className="max-w-5xl mx-auto px-5 py-7 space-y-6">
      {/* Header */}
      <div className="no-print flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-blue-700 mb-1">
            Interactive Zero-Gap Studio · Flagship Vertical Slice
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
            Class 11 Physics · Ch 3: Motion in a Plane (Units 3.1 – 3.5)
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Play with the physics first, derive every rule with zero gaps, flag your personal traps, then print a custom blank-paper copy sheet.
          </p>
        </div>
        <button
          onClick={() => {
            scheduleRecall('ch03-full-review', 'Ch 3 · Motion in a Plane (Units 3.1–3.5)', 1);
            setSavedToast(true);
            setTimeout(() => setSavedToast(false), 2200);
          }}
          className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700 hover:bg-emerald-100"
        >
          <Sparkles size={14} />
          {savedToast ? 'Added to Due Today!' : 'Add to Recall Queue'}
        </button>
      </div>

      {/* Stage Switcher */}
      <div className="no-print flex flex-wrap gap-1.5 border-b border-slate-200 pb-3">
        {[
          { id: 'stage0', label: `Stage 0 · Root Audit (${passedCount}/${PREREQS.length})` },
          { id: 'stage1', label: 'Stage 1 · 5 Live Visual Labs' },
          { id: 'stage3', label: `Stage 2–3 · Traps (${flaggedTraps.length} flagged)` },
          { id: 'stage4', label: 'Stage 4 · Blank-Paper Copy Sheet' },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id as StudioTab)}
            className={`px-3.5 py-2 rounded-lg text-xs font-bold transition ${
              tab === t.id
                ? 'bg-blue-700 text-white shadow-sm'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Stage 0 */}
      {tab === 'stage0' && (
        <div className="space-y-3">
          <p className="text-sm text-slate-600">
            Test each root Class 6–10 skill honestly before starting. Shaky tools are flagged automatically.
          </p>
          {PREREQS.map((p) => {
            const res = prereqResults[p.id];
            return (
              <div key={p.id} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="text-sm font-semibold text-slate-900">{p.q}</div>
                  <div className="flex gap-1.5">
                    <button
                      onClick={() => setOpenAns((s) => ({ ...s, [p.id]: !s[p.id] }))}
                      className="px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700"
                    >
                      {openAns[p.id] ? 'Hide Answer' : 'Reveal'}
                    </button>
                    <button
                      onClick={() => setPrereqResult(p.id, true)}
                      className={`px-2.5 py-1 rounded-md text-xs font-semibold border ${res === true ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-emerald-700 border-emerald-200'}`}
                    >
                      Solid ✓
                    </button>
                    <button
                      onClick={() => setPrereqResult(p.id, false)}
                      className={`px-2.5 py-1 rounded-md text-xs font-semibold border ${res === false ? 'bg-amber-600 text-white border-amber-600' : 'bg-white text-amber-700 border-amber-200'}`}
                    >
                      Needs Repair
                    </button>
                  </div>
                </div>
                {openAns[p.id] && (
                  <div className="mt-2.5 pt-2.5 border-t border-dashed border-slate-200 text-xs text-slate-600">
                    {p.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Stage 1: 5 Live Visual Labs */}
      {tab === 'stage1' && (
        <div className="space-y-5">
          <VectorResolverLab />
          <ParallelogramLab />
          <ProjectileArcLab />
          <RiverBoatLab />
          <UcmLab />
        </div>
      )}

      {/* Stage 2-3: Traps */}
      {tab === 'stage3' && (
        <div className="space-y-3">
          <p className="text-sm text-slate-600">
            Flag any trap that caught you — flagged items are automatically added to your custom printable <strong>Stage 4 Blank-Paper Copy Sheet</strong>.
          </p>
          {TRAPS.map((tr) => {
            const flagged = flaggedTraps.includes(tr.id);
            return (
              <div
                key={tr.id}
                className={`rounded-xl border p-4 shadow-sm transition ${
                  flagged ? 'border-amber-300 bg-amber-50/60' : 'border-slate-200 bg-white'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                      <AlertTriangle size={15} className="text-amber-600 shrink-0" />
                      {tr.title}
                    </div>
                    <p className="text-xs text-slate-600 mt-1">{tr.fix}</p>
                  </div>
                  <button
                    onClick={() => toggleTrap(tr.id)}
                    className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-bold border ${
                      flagged
                        ? 'bg-amber-600 text-white border-amber-600'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {flagged ? 'Flagged ★' : 'Flag Trap'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Stage 4: Custom Printable Blank-Paper Copy Sheet */}
      {tab === 'stage4' && (
        <div className="space-y-4">
          <div className="no-print flex justify-between items-center">
            <p className="text-sm text-slate-600">
              Clean, low-clutter summary built to copy straight onto blank paper — including your <strong>{flaggedTraps.length}</strong> personal flagged traps.
            </p>
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 text-white px-3.5 py-2 text-xs font-bold hover:bg-slate-800"
            >
              <Printer size={14} /> Print / Save PDF
            </button>
          </div>

          <div className="dot-paper rounded-xl border border-slate-300 p-8 shadow-md text-slate-900 space-y-5">
            <div className="flex justify-between items-baseline border-b-2 border-slate-900 pb-2">
              <h2 className="text-2xl font-extrabold tracking-tight">Ch 3 · Motion in a Plane (Paper Sheet)</h2>
              <span className="text-xs font-semibold text-slate-500">One clock t ties x and y together</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="rounded-lg border-2 border-blue-800 bg-blue-50/50 p-3">
                <div className="font-bold text-blue-900 mb-1">1. Vectors &amp; Resolution</div>
                <div><MathTex tex="\vec{A} = A_x\hat{\imath} + A_y\hat{\jmath}" /> (touching θ → cos)</div>
                <div className="mt-1"><MathTex tex="R = \sqrt{A^2 + B^2 + 2AB\cos\theta}" /></div>
                <div className="mt-1 text-xs text-slate-600">Δv = v_f − v_i (arrow points initial → final!)</div>
              </div>
              <div className="rounded-lg border-2 border-emerald-700 bg-emerald-50/50 p-3">
                <div className="font-bold text-emerald-900 mb-1">2. Projectiles (aₓ = 0, aᵧ = −g)</div>
                <div><MathTex tex="T = \frac{2u\sin\theta}{g},\; H = \frac{u^2\sin^2\theta}{2g},\; R = \frac{u^2\sin 2\theta}{g}" /></div>
                <div className="mt-1 text-xs text-slate-600">Max R at 45° · Same R for θ and 90°−θ · H/R = ¼ tan θ</div>
              </div>
              <div className="rounded-lg border-2 border-amber-700 bg-amber-50/50 p-3">
                <div className="font-bold text-amber-900 mb-1">3. River–Boat Relative Velocity</div>
                <div><MathTex tex="\vec{v}_{AB} = \vec{v}_A - \vec{v}_B" /></div>
                <div className="text-xs text-slate-600 mt-1">Shortest time: aim 90° · Zero drift: sin θ = v_r / v_b</div>
              </div>
              <div className="rounded-lg border-2 border-rose-700 bg-rose-50/50 p-3">
                <div className="font-bold text-rose-900 mb-1">4. Uniform Circular Motion</div>
                <div><MathTex tex="a_c = \frac{v^2}{r} = \omega^2 r,\; v = \omega r,\; \vec{v} \perp \vec{a}_c" /></div>
              </div>
            </div>

            {flaggedTraps.length > 0 && (
              <div className="rounded-lg border-2 border-dashed border-amber-600 bg-amber-50 p-4">
                <div className="text-xs font-extrabold uppercase tracking-wider text-amber-800 mb-2">
                  My Personal Flagged Traps (Copy These in Red!)
                </div>
                <ul className="space-y-1 text-xs text-amber-950">
                  {TRAPS.filter((t) => flaggedTraps.includes(t.id)).map((t) => (
                    <li key={t.id} className="flex items-start gap-2">
                      <CheckCircle2 size={13} className="mt-0.5 shrink-0 text-amber-700" />
                      <span><strong>{t.title}:</strong> {t.fix}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
