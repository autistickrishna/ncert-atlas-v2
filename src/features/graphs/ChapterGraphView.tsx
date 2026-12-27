import { useMemo, useState } from 'react';
import { LANE_COLORS, LANES, STAGES, type ChapterGraphData, type Lane, type TopicsGraphData } from '../../types';

interface Props {
  data: ChapterGraphData;
  topicsGraph: TopicsGraphData;
  onOpenNote: (id: string) => void;
}

const SYNERGY_REASONS: Record<string, string> = {
  'Vectors|Motion-in-a-Plane': 'Breaks 2D velocity & acceleration into x/y components using vector addition and dot products.',
  'Basic-Calculus|Motion-in-a-Straight-Line': 'Instantaneous velocity is dx/dt and displacement is the area under the v–t curve.',
  'Limits-and-Derivatives|Motion-in-a-Straight-Line': 'Uses limits and first derivatives to move from average speed to instantaneous velocity & acceleration.',
  'Trigonometric-Functions|Oscillations': 'Simple harmonic motion x(t) = A cos(ωt + φ) is literally a projection of circular/trigonometric motion.',
  'Thermodynamics|Thermodynamics': 'Same laws (ΔU, Q, W) — watch the opposite sign convention for work done by vs. on the system.',
  'Motion-in-a-Straight-Line|Chemical-Kinetics': 'Reaction rate (d[R]/dt) mirrors instantaneous velocity — slope of the concentration–time curve.',
  'Continuity-and-Differentiability|Chemical-Kinetics': 'Uses differentiation & chain rule to derive integrated rate laws and half-life formulas.',
  'Differential-Equations|Chemical-Kinetics': 'First-order decay d[A]/dt = −k[A] is a separable first-order differential equation.',
  'Vector-Algebra|Electric-Charges-and-Fields': 'Coulomb forces and electric fields superimpose by 3D vector addition.',
  'Atoms|Structure-of-Atom': 'Bohr orbits, quantized energy levels, and atomic spectra viewed from both Physics and Chemistry.',
  'Biomolecules|Biomolecules': 'Chemistry focuses on functional-group structure & reactions; Biology focuses on cellular roles.',
  'Acids-Bases|Sets-Intervals-and-Logarithms': 'pH = −log₁₀[H⁺] compresses 14 orders of magnitude of acidity onto a linear scale.',
  'Equilibrium|Sets-Intervals-and-Logarithms': 'Uses logarithms for pKₐ, pH buffers, and Gibbs free energy ΔG° = −RT ln K.',
};

function getSynergyReason(pathA: string, pathB: string): string | null {
  for (const [k, msg] of Object.entries(SYNERGY_REASONS)) {
    const [p1, p2] = k.split('|');
    if ((pathA.includes(p1) && pathB.includes(p2)) || (pathA.includes(p2) && pathB.includes(p1))) {
      return msg;
    }
  }
  return null;
}

export function ChapterGraphView({ data, topicsGraph, onOpenNote }: Props) {
  const [lanes, setLanes] = useState<Set<Lane>>(new Set(LANES));
  const [selected, setSelected] = useState<string | null>(null);
  const [zoom, setZoom] = useState(0.95);

  const toggleLane = (l: Lane) => {
    setLanes((prev) => {
      const next = new Set(prev);
      if (next.has(l) && next.size > 1) next.delete(l);
      else next.add(l);
      return next;
    });
  };

  const layout = useMemo(() => {
    const colW = 224;
    const leftPad = 96;
    const rowH = 48;
    const pos: Record<string, { x: number; y: number; w: number; h: number; n: (typeof data.nodes)[number] }> = {};
    const laneBands: { lane: Lane; top: number; height: number }[] = [];
    const counts: Record<string, number> = Object.fromEntries(STAGES.map((s) => [s, 0]));
    let curY = 44;

    for (const lane of LANES) {
      if (!lanes.has(lane)) continue;
      const laneNodes = data.nodes.filter((n) => n.lane === lane);
      const byS: Record<string, typeof laneNodes> = Object.fromEntries(STAGES.map((s) => [s, []]));
      laneNodes.forEach((n) => { if (byS[n.stage]) byS[n.stage].push(n); });
      const maxR = Math.max(1, ...STAGES.map((s) => byS[s].length));
      const h = maxR * rowH + 18;
      laneBands.push({ lane, top: curY, height: h });
      STAGES.forEach((s, ci) => {
        counts[s] += byS[s].length;
        byS[s].forEach((n, ri) => {
          pos[n.path] = { x: leftPad + ci * colW + 8, y: curY + 8 + ri * rowH, w: 200, h: 40, n };
        });
      });
      curY += h;
    }
    return { pos, laneBands, counts, totalW: leftPad + STAGES.length * colW + 24, totalH: curY + 24, colW, leftPad };
  }, [data, lanes]);

  const allEdges = useMemo(() => {
    const nodeByPath = new Map(data.nodes.map((n) => [n.path, n]));
    const parseChNum = (code?: string) => {
      if (!code) return 999;
      const m = code.match(/\d+/);
      return m ? parseInt(m[0], 10) : 999;
    };
    const isEarlier = (a: (typeof data.nodes)[number], b: (typeof data.nodes)[number]) => {
      if (a.stageIdx !== b.stageIdx) return a.stageIdx < b.stageIdx;
      return parseChNum(a.code) < parseChNum(b.code);
    };

    const raw = [...data.edges, ...data.synergy.map(([a, b]) => ({ from: a, to: b, cross: true }))];
    const dedup = new Map<string, { from: string; to: string; cross: boolean }>();

    for (const e of raw) {
      const n1 = nodeByPath.get(e.from);
      const n2 = nodeByPath.get(e.to);
      if (!n1 || !n2 || n1.path === n2.path) continue;
      const [fromNode, toNode] = isEarlier(n2, n1) ? [n2, n1] : [n1, n2];
      const key = `${fromNode.path}|${toNode.path}`;
      const cross = e.cross || fromNode.lane !== toNode.lane;
      const prev = dedup.get(key);
      if (!prev) dedup.set(key, { from: fromNode.path, to: toNode.path, cross });
      else if (cross) prev.cross = true;
    }
    return [...dedup.values()];
  }, [data]);

  const connected = useMemo(() => {
    const s = new Set<string>();
    if (!selected) return s;
    s.add(selected);
    allEdges.forEach((e) => {
      if (e.from === selected || e.to === selected) { s.add(e.from); s.add(e.to); }
    });
    return s;
  }, [selected, allEdges]);

  const inspector = useMemo(() => {
    if (!selected) return null;
    const nodeByPath = new Map(data.nodes.map((n) => [n.path, n]));
    const me = nodeByPath.get(selected);
    if (!me) return null;

    const topicById = new Map(topicsGraph.topics.map((t) => [t.id, t]));
    const sharedTopics = new Map<string, string[]>();
    const addT = (noteId: string, name: string) => {
      const arr = sharedTopics.get(noteId) || [];
      if (name && !arr.includes(name) && arr.length < 2) {
        arr.push(name);
        sharedTopics.set(noteId, arr);
      }
    };
    for (const te of topicsGraph.topicEdges) {
      const ft = topicById.get(te.from);
      const tt = topicById.get(te.to);
      if (!ft || !tt) continue;
      if (tt.noteId === me.id && ft.noteId !== me.id) addT(ft.noteId, ft.name);
      else if (ft.noteId === me.id && tt.noteId !== me.id) addT(tt.noteId, tt.name);
    }

    type ConnItem = { node: (typeof data.nodes)[number]; reason: string | null; topics: string[] };
    const prereqs: ConnItem[] = [];
    const forwards: ConnItem[] = [];
    const bridges: ConnItem[] = [];

    for (const e of allEdges) {
      if (e.from !== selected && e.to !== selected) continue;
      const otherPath = e.from === selected ? e.to : e.from;
      const other = nodeByPath.get(otherPath);
      if (!other) continue;
      const item: ConnItem = {
        node: other,
        reason: getSynergyReason(me.path, other.path),
        topics: sharedTopics.get(other.id) || [],
      };
      if (e.cross) bridges.push(item);
      else if (e.to === selected) prereqs.push(item);
      else forwards.push(item);
    }
    return { me, prereqs, forwards, bridges };
  }, [selected, data.nodes, allEdges, topicsGraph]);

  return (
    <div className="flex flex-col h-[calc(100vh-56px)] overflow-hidden">
      <div className="bg-white border-b border-slate-200 px-4 py-2.5 flex flex-wrap justify-between items-center gap-2">
        <div className="flex items-center gap-2 flex-wrap">
          <strong className="text-sm text-slate-900">Chapter Progression Graph</strong>
          <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
            247 Chapters · Grade-Ordered
          </span>
          <span className="hidden lg:inline-flex items-center gap-2 text-[10.5px] font-semibold text-slate-500 ml-1">
            <span className="inline-flex items-center gap-1"><span className="w-2.5 h-0.5 bg-emerald-600 inline-block" />Prereq</span>
            <span className="inline-flex items-center gap-1"><span className="w-2.5 h-0.5 bg-blue-600 inline-block" />Forward</span>
            <span className="inline-flex items-center gap-1"><span className="w-2.5 h-0.5 bg-amber-600 inline-block" />Bridge</span>
          </span>
        </div>
        <div className="flex items-center gap-1.5 flex-wrap">
          {LANES.map((l) => (
            <button
              key={l}
              onClick={() => toggleLane(l)}
              className={`px-2.5 py-1 rounded-full border text-[11px] font-semibold ${
                lanes.has(l) ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-600 border-slate-200'
              }`}
            >
              {l}
            </button>
          ))}
          <button onClick={() => setLanes(new Set(['Maths', 'Physics']))} className="px-2 py-1 rounded-md border border-slate-200 bg-slate-50 text-[11px] font-semibold">M+P</button>
          <button onClick={() => setLanes(new Set(['Maths', 'Physics', 'Chemistry']))} className="px-2 py-1 rounded-md border border-slate-200 bg-slate-50 text-[11px] font-semibold">PCM</button>
          <button onClick={() => setLanes(new Set(LANES))} className="px-2 py-1 rounded-md border border-slate-200 bg-slate-50 text-[11px] font-semibold">All</button>
          <div className="inline-flex items-center gap-1 ml-2 border-l border-slate-200 pl-2 text-[11px]">
            <button onClick={() => setZoom((z) => Math.max(0.5, +(z - 0.1).toFixed(2)))} className="px-2 py-0.5 border border-slate-200 rounded bg-white">−</button>
            <button onClick={() => setZoom(0.95)} className="px-1.5 py-0.5 font-semibold text-slate-600">{Math.round(zoom * 100)}%</button>
            <button onClick={() => setZoom((z) => Math.min(1.5, +(z + 0.1).toFixed(2)))} className="px-2 py-0.5 border border-slate-200 rounded bg-white">+</button>
          </div>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden relative">
      <div className="flex-1 overflow-auto bg-white">
        <div style={{ width: layout.totalW, height: layout.totalH, transform: `scale(${zoom})`, transformOrigin: 'top left' }} className="relative">
          {/* Sticky Stage Header */}
          <div className="sticky top-0 z-20 flex items-center h-9 bg-white/95 border-b-2 border-slate-200" style={{ width: layout.totalW }}>
            <div style={{ width: layout.leftPad }} className="shrink-0 text-center text-[10px] font-bold text-slate-400">SUBJECT</div>
            {STAGES.map((s) => (
              <div key={s} style={{ width: layout.colW }} className="shrink-0 text-center text-xs font-bold text-slate-700">
                {s} <span className="text-slate-400 font-medium">({layout.counts[s]})</span>
              </div>
            ))}
          </div>

          {/* Lane labels pinned cleanly near top of each lane */}
          {layout.laneBands.map((b) => (
            <div
              key={b.lane}
              style={{ top: b.top, height: b.height, width: layout.leftPad, borderRightColor: LANE_COLORS[b.lane], color: LANE_COLORS[b.lane] }}
              className="absolute left-0 border-r-[3px] bg-white/95 flex items-start justify-center pt-4 text-xs font-extrabold border-b border-dashed border-slate-200 z-10"
            >
              {b.lane}
            </div>
          ))}

          {/* SVG edges */}
          <svg width={layout.totalW} height={layout.totalH} className="absolute inset-0 pointer-events-none">
            {allEdges.map((e, i) => {
              const p1 = layout.pos[e.from];
              const p2 = layout.pos[e.to];
              if (!p1 || !p2) return null;
              const hit = selected && (e.from === selected || e.to === selected);
              if (selected && !hit) return null;
              const sameCol = p1.x === p2.x;
              const x1 = sameCol ? p1.x + p1.w : p1.x + p1.w;
              const y1 = p1.y + p1.h / 2;
              const x2 = sameCol ? p2.x + p2.w : p2.x;
              const y2 = p2.y + p2.h / 2;
              const stroke = hit ? (e.cross ? '#d97706' : e.to === selected ? '#16a34a' : '#2563eb') : e.cross ? 'rgba(217,119,6,0.26)' : 'rgba(100,116,139,0.16)';
              const d = sameCol
                ? `M ${x1} ${y1} C ${x1 + 36} ${y1}, ${x2 + 36} ${y2}, ${x2} ${y2}`
                : `M ${x1} ${y1} C ${x1 + 42} ${y1}, ${x2 - 42} ${y2}, ${x2} ${y2}`;
              return (
                <path
                  key={i}
                  d={d}
                  stroke={stroke}
                  strokeWidth={hit ? 2.4 : 1.05}
                  strokeDasharray={e.cross ? '5,4' : undefined}
                  fill="none"
                />
              );
            })}
          </svg>

          {/* Cards */}
          {Object.values(layout.pos).map(({ x, y, w, h, n }) => {
            const isSel = selected === n.path;
            const isConn = connected.has(n.path);
            const dim = selected && !isConn;
            return (
              <div
                key={n.path}
                onClick={() => setSelected(isSel ? null : n.path)}
                onDoubleClick={() => onOpenNote(n.id)}
                title={`${n.stage} · ${n.code} ${n.title} (click to inspect links · double-click to open)`}
                style={{ left: x, top: y, width: w, height: h, borderLeftColor: LANE_COLORS[n.lane as Lane] || '#64748b' }}
                className={`absolute rounded-md border border-l-4 bg-white px-2 py-1 cursor-pointer overflow-hidden transition ${
                  isSel ? 'border-blue-600 bg-blue-50 shadow-md z-10' : isConn && selected ? 'border-emerald-500 bg-emerald-50/70 z-10' : 'border-slate-200 hover:border-blue-400'
                } ${dim ? 'opacity-15' : ''}`}
              >
                <div className="text-[9.5px] font-bold text-slate-400 leading-tight">{n.code}</div>
                <div className="text-[11px] font-semibold text-slate-900 truncate">{n.title}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Right-Hand Connection Inspector Drawer */}
      {inspector && (
        <aside className="w-80 shrink-0 border-l border-slate-200 bg-slate-50 overflow-y-auto p-4 space-y-4">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="text-[10.5px] font-bold uppercase tracking-wider text-slate-500">
                {inspector.me.stage} · {inspector.me.lane} · {inspector.me.code}
              </div>
              <h3 className="text-sm font-bold text-slate-900 leading-snug">{inspector.me.title}</h3>
            </div>
            <button onClick={() => setSelected(null)} className="text-slate-400 hover:text-slate-700 text-sm px-1">×</button>
          </div>

          <button
            onClick={() => onOpenNote(inspector.me.id)}
            className="w-full rounded-lg bg-slate-900 text-white text-xs font-semibold py-2 hover:bg-slate-800 transition"
          >
            Open Chapter in Library →
          </button>

          {inspector.bridges.length > 0 && (
            <div className="space-y-1.5">
              <div className="text-[10px] font-bold uppercase tracking-wider text-amber-700">
                Cross-Subject Bridges ({inspector.bridges.length})
              </div>
              {inspector.bridges.map((b) => (
                <button
                  key={b.node.path}
                  onClick={() => setSelected(b.node.path)}
                  className="w-full text-left rounded-lg border border-amber-200 bg-amber-50/70 p-2.5 hover:border-amber-400 transition space-y-1"
                >
                  <div className="text-[11px] font-bold text-slate-900">
                    {b.node.stage} {b.node.lane} · {b.node.code} {b.node.title}
                  </div>
                  <div className="text-[10.5px] text-amber-900 leading-snug">
                    {b.reason
                      ? b.reason
                      : b.topics.length > 0
                      ? `Shared topic: ${b.topics.join(' · ')}`
                      : `Connects ${inspector.me.lane} concepts with ${b.node.lane}.`}
                  </div>
                </button>
              ))}
            </div>
          )}

          {inspector.prereqs.length > 0 && (
            <div className="space-y-1.5">
              <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                Prerequisites ({inspector.prereqs.length})
              </div>
              {inspector.prereqs.map((p) => (
                <button
                  key={p.node.path}
                  onClick={() => setSelected(p.node.path)}
                  className="w-full text-left rounded-lg border border-emerald-200 bg-white p-2.5 hover:border-emerald-400 transition space-y-0.5"
                >
                  <div className="text-[11px] font-semibold text-slate-900">
                    {p.node.stage} · {p.node.code} {p.node.title}
                  </div>
                  {p.topics.length > 0 && (
                    <div className="text-[10px] text-emerald-700">Via topic: {p.topics.join(' · ')}</div>
                  )}
                </button>
              ))}
            </div>
          )}

          {inspector.forwards.length > 0 && (
            <div className="space-y-1.5">
              <div className="text-[10px] font-bold uppercase tracking-wider text-blue-700">
                Forward Paths ({inspector.forwards.length})
              </div>
              {inspector.forwards.map((f) => (
                <button
                  key={f.node.path}
                  onClick={() => setSelected(f.node.path)}
                  className="w-full text-left rounded-lg border border-blue-200 bg-white p-2.5 hover:border-blue-400 transition space-y-0.5"
                >
                  <div className="text-[11px] font-semibold text-slate-900">
                    {f.node.stage} · {f.node.code} {f.node.title}
                  </div>
                  {f.topics.length > 0 && (
                    <div className="text-[10px] text-blue-700">Unlocks: {f.topics.join(' · ')}</div>
                  )}
                </button>
              ))}
            </div>
          )}
        </aside>
      )}
      </div>
    </div>
  );
}
