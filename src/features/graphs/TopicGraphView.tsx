import { useMemo, useState } from 'react';
import { LANE_COLORS, LANES, STAGES, type Lane, type TopicsGraphData } from '../../types';

interface Props {
  data: TopicsGraphData;
  onOpenNote: (id: string) => void;
}

export function TopicGraphView({ data, onOpenNote }: Props) {
  const [mode, setMode] = useState<'topics' | 'hybrid'>('topics');
  const [lanes, setLanes] = useState<Set<Lane>>(new Set(LANES));
  const [selected, setSelected] = useState<string | null>(null);
  const [query, setQuery] = useState('');

  const tById = useMemo(() => new Map(data.topics.map((t) => [t.id, t])), [data]);

  const toggleLane = (l: Lane) => {
    setLanes((prev) => {
      const next = new Set(prev);
      if (next.has(l) && next.size > 1) next.delete(l);
      else next.add(l);
      return next;
    });
  };

  const { upSet, downSet, crossSet } = useMemo(() => {
    const up = new Set<string>();
    const down = new Set<string>();
    const cross = new Set<string>();
    if (selected) {
      data.topicEdges.forEach((e) => {
        if (e.to === selected) (e.cross ? cross : up).add(e.from);
        if (e.from === selected) (e.cross ? cross : down).add(e.to);
      });
    }
    return { upSet: up, downSet: down, crossSet: cross };
  }, [selected, data]);

  const layout = useMemo(() => {
    const colW = 228;
    const leftPad = 96;
    const tPos: Record<string, { x: number; y: number; w: number; h: number }> = {};
    const laneBands: { lane: Lane; top: number; height: number }[] = [];
    const counts: Record<string, number> = Object.fromEntries(STAGES.map((s) => [s, 0]));
    let curY = 44;

    for (const lane of LANES) {
      if (!lanes.has(lane)) continue;
      let maxH = 80;
      const startY = curY;
      STAGES.forEach((stage, ci) => {
        const x = leftPad + ci * colW + 8;
        let y = curY + 10;
        if (mode === 'topics') {
          const list = data.topics.filter((t) => t.lane === lane && t.stage === stage);
          counts[stage] += list.length;
          for (const t of list) {
            tPos[t.id] = { x, y, w: 208, h: 29 };
            y += 33;
          }
        } else {
          const chs = data.chapters.filter((c) => c.lane === lane && c.stage === stage);
          for (const ch of chs) {
            const ts = ch.topicIds.map((id) => tById.get(id)).filter(Boolean);
            counts[stage] += ts.length;
            let ty = y + 26;
            for (const t of ts) {
              if (!t) continue;
              tPos[t.id] = { x: x + 5, y: ty, w: 200, h: 24 };
              ty += 27;
            }
            y += 30 + ts.length * 27 + 10;
          }
        }
        maxH = Math.max(maxH, y - curY + 14);
      });
      laneBands.push({ lane, top: startY, height: maxH });
      curY += maxH;
    }
    return { tPos, laneBands, counts, totalW: leftPad + STAGES.length * colW + 24, totalH: curY + 24, colW, leftPad };
  }, [data, lanes, mode, tById]);

  const selTopic = selected ? tById.get(selected) : null;
  const upEdges = selected ? data.topicEdges.filter((e) => e.to === selected) : [];
  const downEdges = selected ? data.topicEdges.filter((e) => e.from === selected) : [];
  const q = query.trim().toLowerCase();

  return (
    <div className="flex flex-col h-[calc(100vh-56px)] overflow-hidden">
      <div className="bg-white border-b border-slate-200 px-4 py-2.5 flex flex-wrap justify-between items-center gap-2">
        <div className="flex items-center gap-2 flex-wrap">
          <strong className="text-sm text-slate-900">Per-Grade Topic Map</strong>
          <div className="inline-flex rounded-lg border border-slate-200 overflow-hidden bg-slate-50 text-[11px] font-bold">
            <button onClick={() => setMode('topics')} className={`px-2.5 py-1 ${mode === 'topics' ? 'bg-blue-900 text-white' : 'text-slate-600'}`}>Topics Only</button>
            <button onClick={() => setMode('hybrid')} className={`px-2.5 py-1 ${mode === 'hybrid' ? 'bg-blue-900 text-white' : 'text-slate-600'}`}>Hybrid (Chapters + Topics)</button>
          </div>
          <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
            {data.topics.length} topics · {data.topicEdges.length} links
          </span>
        </div>
        <div className="flex items-center gap-1.5 flex-wrap">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter topic…"
            className="border border-slate-200 rounded-md px-2.5 py-1 text-xs w-40 outline-none focus:border-blue-500"
          />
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
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-[1fr_290px] min-h-0">
        <div className="overflow-auto bg-white border-r border-slate-200">
          <div style={{ width: layout.totalW, height: layout.totalH }} className="relative">
            {/* Sticky Stage Header */}
            <div className="sticky top-0 z-20 flex items-center h-9 bg-white/95 border-b-2 border-slate-200" style={{ width: layout.totalW }}>
              <div style={{ width: layout.leftPad }} className="shrink-0 text-center text-[10px] font-bold text-slate-400">SUBJECT</div>
              {STAGES.map((s) => (
                <div key={s} style={{ width: layout.colW }} className="shrink-0 text-center text-xs font-bold text-slate-700">
                  {s} <span className="text-slate-400 font-medium">({layout.counts[s]})</span>
                </div>
              ))}
            </div>

            {/* Top-aligned Lane Labels (fixes v1 offscreen scroll issue!) */}
            {layout.laneBands.map((b) => (
              <div
                key={b.lane}
                style={{ top: b.top, height: b.height, width: layout.leftPad, borderRightColor: LANE_COLORS[b.lane], color: LANE_COLORS[b.lane] }}
                className="absolute left-0 border-r-[3px] bg-white/95 flex items-start justify-center pt-3 text-xs font-extrabold border-b border-dashed border-slate-200 z-10"
              >
                {b.lane}
              </div>
            ))}

            {/* SVG Edges */}
            <svg width={layout.totalW} height={layout.totalH} className="absolute inset-0 pointer-events-none">
              {data.topicEdges.map((e, i) => {
                const p1 = layout.tPos[e.from];
                const p2 = layout.tPos[e.to];
                if (!p1 || !p2) return null;
                const hit = selected && (e.from === selected || e.to === selected);
                if (selected && !hit) return null;
                const x1 = p1.x + p1.w;
                const y1 = p1.y + p1.h / 2;
                const x2 = p2.x;
                const y2 = p2.y + p2.h / 2;
                const dx = Math.min(72, Math.abs(x2 - x1) * 0.45);
                const stroke = hit ? (e.cross ? '#d97706' : e.to === selected ? '#16a34a' : '#2563eb') : e.cross ? 'rgba(217,119,6,0.08)' : 'rgba(71,85,105,0.065)';
                return (
                  <path
                    key={i}
                    d={`M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`}
                    stroke={stroke}
                    strokeWidth={hit ? 2.4 : 0.85}
                    strokeDasharray={e.cross ? '4,3' : undefined}
                    fill="none"
                  />
                );
              })}
            </svg>

            {/* Nodes */}
            {mode === 'topics' &&
              data.topics.map((t) => {
                const p = layout.tPos[t.id];
                if (!p) return null;
                const mq = !q || t.name.toLowerCase().includes(q) || t.chLabel.toLowerCase().includes(q);
                const isSel = selected === t.id;
                const isUp = upSet.has(t.id);
                const isDown = downSet.has(t.id);
                const isCross = crossSet.has(t.id);
                const dim = selected ? !(isSel || isUp || isDown || isCross) : !mq;
                return (
                  <div
                    key={t.id}
                    onClick={() => setSelected(isSel ? null : t.id)}
                    title={`${t.stage} · ${t.chCode} ${t.chLabel} — ${t.name}`}
                    style={{ left: p.x, top: p.y, width: p.w, height: p.h, borderLeftColor: LANE_COLORS[t.lane] }}
                    className={`absolute rounded border border-l-[3px] px-1.5 flex items-center justify-between gap-1 cursor-pointer text-[10.5px] transition ${
                      isSel ? 'border-blue-600 bg-blue-100 font-bold z-10' : isCross ? 'border-amber-500 bg-amber-50 font-semibold z-10' : isUp ? 'border-emerald-500 bg-emerald-50 font-semibold z-10' : isDown ? 'border-blue-500 bg-blue-50 font-semibold z-10' : 'border-slate-200 bg-white'
                    } ${dim ? 'opacity-15' : ''}`}
                  >
                    <span className="truncate">{t.name}</span>
                    <span className="text-[9px] text-slate-400 font-bold shrink-0">{t.chCode}</span>
                  </div>
                );
              })}

            {mode === 'hybrid' &&
              data.chapters.map((ch) => {
                if (!lanes.has(ch.lane)) return null;
                const ts = ch.topicIds.map((id) => tById.get(id)).filter(Boolean);
                const firstPos = ts.length && ts[0] ? layout.tPos[ts[0].id] : null;
                if (!firstPos) return null;
                const bx = firstPos.x - 5;
                const by = firstPos.y - 26;
                const bh = 30 + ts.length * 27;
                const hasHit = !selected || ts.some((t) => t && (t.id === selected || upSet.has(t.id) || downSet.has(t.id) || crossSet.has(t.id)));
                const cm = !q || ch.label.toLowerCase().includes(q) || ts.some((t) => t && t.name.toLowerCase().includes(q));
                return (
                  <div
                    key={ch.id}
                    style={{ left: bx, top: by, width: 210, height: bh, borderTopColor: LANE_COLORS[ch.lane] }}
                    className={`absolute rounded-lg border border-t-[3px] border-slate-200 bg-slate-50/90 p-1.5 ${
                      (selected && !hasHit) || (!selected && !cm) ? 'opacity-20' : ''
                    }`}
                  >
                    <button
                      onClick={() => ch.noteId && onOpenNote(ch.noteId)}
                      className="w-full flex justify-between text-[10px] font-bold text-slate-800 hover:text-blue-700 truncate mb-1"
                    >
                      <span className="truncate">{ch.code} · {ch.label}</span>
                      <span className="text-slate-400">{ts.length}</span>
                    </button>
                    <div className="space-y-1">
                      {ts.map((t) => {
                        if (!t) return null;
                        const isSel = selected === t.id;
                        const isUp = upSet.has(t.id);
                        const isDown = downSet.has(t.id);
                        const isCross = crossSet.has(t.id);
                        const dim = selected && !(isSel || isUp || isDown || isCross);
                        return (
                          <div
                            key={t.id}
                            onClick={() => setSelected(isSel ? null : t.id)}
                            style={{ borderLeftColor: LANE_COLORS[ch.lane] }}
                            className={`h-[23px] rounded border border-l-[3px] px-1.5 text-[10px] leading-[21px] truncate cursor-pointer ${
                              isSel ? 'border-blue-600 bg-blue-100 font-bold' : isCross ? 'border-amber-500 bg-amber-50 font-semibold' : isUp ? 'border-emerald-500 bg-emerald-50 font-semibold' : isDown ? 'border-blue-500 bg-blue-50 font-semibold' : 'border-slate-200 bg-white'
                            } ${dim ? 'opacity-25' : ''}`}
                          >
                            {t.name}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
          </div>
        </div>

        {/* Inspector */}
        <aside className="bg-slate-50 overflow-y-auto p-4 space-y-3 text-xs">
          {selTopic ? (
            <>
              <div className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm">
                <div className="text-[10px] font-bold uppercase" style={{ color: LANE_COLORS[selTopic.lane] }}>
                  {selTopic.stage} · {selTopic.lane} · {selTopic.chCode}
                </div>
                <div className="text-sm font-bold text-slate-900 mt-1">{selTopic.name}</div>
                <div className="text-[11px] text-slate-500 mt-0.5 mb-3">{selTopic.chLabel}</div>
                <div className="flex gap-1.5">
                  <button onClick={() => onOpenNote(selTopic.noteId)} className="px-2.5 py-1 rounded-md bg-blue-700 text-white font-semibold">Open Chapter →</button>
                  <button onClick={() => setSelected(null)} className="px-2.5 py-1 rounded-md border border-slate-200 bg-slate-50 font-semibold">Clear</button>
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm">
                <h4 className="text-[10.5px] font-bold uppercase text-slate-400 mb-2">Prerequisites ({upEdges.length})</h4>
                <div className="space-y-1.5">
                  {upEdges.length ? upEdges.map((e, i) => {
                    const o = tById.get(e.from);
                    if (!o) return null;
                    return (
                      <button key={i} onClick={() => setSelected(o.id)} className="w-full text-left rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 hover:border-emerald-400">
                        <div className="font-semibold text-slate-800">{e.cross ? '⚡ ' : ''}{o.name}</div>
                        <div className="text-[10px] text-slate-500">{o.stage} · {o.lane} · {o.chCode}</div>
                      </button>
                    );
                  }) : <span className="text-slate-400">Foundation topic</span>}
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm">
                <h4 className="text-[10.5px] font-bold uppercase text-slate-400 mb-2">Unlocks Next ({downEdges.length})</h4>
                <div className="space-y-1.5">
                  {downEdges.length ? downEdges.map((e, i) => {
                    const o = tById.get(e.to);
                    if (!o) return null;
                    return (
                      <button key={i} onClick={() => setSelected(o.id)} className="w-full text-left rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 hover:border-blue-400">
                        <div className="font-semibold text-slate-800">{e.cross ? '⚡ ' : ''}{o.name}</div>
                        <div className="text-[10px] text-slate-500">{o.stage} · {o.lane} · {o.chCode}</div>
                      </button>
                    );
                  }) : <span className="text-slate-400">Capstone topic</span>}
                </div>
              </div>
            </>
          ) : (
            <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm space-y-2 text-slate-600 leading-relaxed">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400">How to Use</div>
              <p>Every topic sits in its <strong>exact Class column</strong> (6 → 12 + Bridge) — never merged together.</p>
              <p>Click any topic to trace <strong className="text-emerald-700">prerequisites (green)</strong>, <strong className="text-blue-700">next grades (blue)</strong>, and <strong className="text-amber-700">cross-subject bridges (gold)</strong>.</p>
              <p>Toggle <strong>Hybrid</strong> to group topics right inside their parent chapters.</p>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
