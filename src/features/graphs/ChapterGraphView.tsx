import { useMemo, useState } from 'react';
import { LANE_COLORS, LANES, STAGES, type ChapterGraphData, type Lane } from '../../types';

interface Props {
  data: ChapterGraphData;
  onOpenNote: (id: string) => void;
}

export function ChapterGraphView({ data, onOpenNote }: Props) {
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
                title={`${n.stage} · ${n.code} ${n.title} (double-click to open)`}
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
    </div>
  );
}
