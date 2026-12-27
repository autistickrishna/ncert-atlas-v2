import { useEffect, useMemo, useState } from 'react';
import { marked } from 'marked';
import katex from 'katex';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { LANES, STAGES, type ChapterGraphData, type ManifestData, type NoteDetail, type NoteMeta } from '../../types';
import { useAtlasStore } from '../../store/useAtlasStore';

interface Props {
  manifest: ManifestData;
  chapterGraph: ChapterGraphData;
  initialStage: string;
  activeNoteId: string | null;
  onSelectNote: (id: string) => void;
  onOpenLab: () => void;
}

interface RankedPath {
  node: NoteMeta;
  cross: boolean;
  reason: string;
  rank: number;
}

const STATUS_LABEL = { none: 'To Study', learning: 'Learning', practiced: 'Practiced', mastered: 'Mastered' } as const;

export function LibraryView({ manifest, chapterGraph, initialStage, activeNoteId, onSelectNote, onOpenLab }: Props) {
  const [stage, setStage] = useState(initialStage || 'Class 11');
  const [lane, setLane] = useState('All');
  const [detail, setDetail] = useState<NoteDetail | null>(null);
  const { progress, cycleMastery } = useAtlasStore();

  useEffect(() => {
    if (initialStage) setStage(initialStage);
  }, [initialStage]);

  const filtered = useMemo(() => {
    if (stage === 'Concepts') return manifest.notes.filter((n) => n.stage === 'Concepts');
    if (stage === 'Threads') return manifest.notes.filter((n) => n.stage === 'Threads');
    return manifest.notes.filter(
      (n) => n.stage === stage && n.isChapter && (lane === 'All' || n.lane === lane)
    );
  }, [manifest, stage, lane]);

  const selectedMeta = useMemo(() => {
    if (activeNoteId) {
      const hit = manifest.notes.find((n) => n.id === activeNoteId);
      if (hit) return hit;
    }
    return filtered[0] ?? null;
  }, [manifest, activeNoteId, filtered]);

  useEffect(() => {
    if (!selectedMeta) return;
    let alive = true;
    fetch(`./data/notes/${selectedMeta.id}.json`)
      .then((r) => r.json())
      .then((d: NoteDetail) => { if (alive) setDetail(d); })
      .catch(() => {});
    return () => { alive = false; };
  }, [selectedMeta?.id]);

  const { prereqs, forwards } = useMemo(() => {
    if (!selectedMeta) return { prereqs: [] as RankedPath[], forwards: [] as RankedPath[] };
    const byId = new Map<string, NoteMeta>();
    for (const n of manifest.notes) {
      byId.set(n.id, n);
      byId.set(n.stem, n);
    }

    const score = (other: NoteMeta, cross: boolean, isForward: boolean) => {
      const gap = isForward ? other.stageIdx - selectedMeta.stageIdx : selectedMeta.stageIdx - other.stageIdx;
      const distScore = gap >= 0 ? gap : 20 + Math.abs(gap);
      return (cross ? 10 : 0) + distScore;
    };

    const incomingRaw = chapterGraph.edges
      .filter((e) => e.to === selectedMeta.id || e.to === selectedMeta.stem)
      .map((e) => ({ node: byId.get(e.from), cross: e.cross }))
      .filter((x): x is { node: NoteMeta; cross: boolean } => !!x.node && x.node.id !== selectedMeta.id);

    const outgoingRaw = chapterGraph.edges
      .filter((e) => e.from === selectedMeta.id || e.from === selectedMeta.stem)
      .map((e) => ({ node: byId.get(e.to), cross: e.cross }))
      .filter((x): x is { node: NoteMeta; cross: boolean } => !!x.node && x.node.id !== selectedMeta.id);

    const dedupeAndRank = (items: { node: NoteMeta; cross: boolean }[], isForward: boolean): RankedPath[] => {
      const seen = new Set<string>();
      const uniq = items.filter((it) => {
        if (seen.has(it.node.id)) return false;
        seen.add(it.node.id);
        return true;
      });
      uniq.sort((a, b) => score(a.node, a.cross, isForward) - score(b.node, b.cross, isForward));
      return uniq.map((it, i) => ({
        node: it.node,
        cross: it.cross,
        rank: i + 1,
        reason: it.cross
          ? 'Cross-subject bridge'
          : i === 0
          ? isForward
            ? 'Recommended next'
            : 'Most direct prerequisite'
          : isForward
          ? 'Follow-up path'
          : 'Earlier foundation',
      }));
    };

    return {
      prereqs: dedupeAndRank(incomingRaw, false),
      forwards: dedupeAndRank(outgoingRaw, true),
    };
  }, [selectedMeta, manifest, chapterGraph]);

  const renderedHtml = useMemo(() => {
    if (!detail) return '';
    let md = detail.content.replace(/^---\n[\s\S]*?\n---\n/, '');
    // Clean raw Obsidian callout markers ([!info], [!tip], [!abstract], etc.)
    md = md.replace(/^(>\s*)\[![a-zA-Z-]+\]-?\s*/gm, '$1');
    // Replace wikilinks with clickable buttons via data-note-id
    md = md.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_, target: string, alias?: string) => {
      const clean = target.split('#')[0].trim().replace(/\.md$/, '');
      const hit = manifest.notes.find(
        (n) => n.path === target.trim() || n.path === clean + '.md' || n.stem === clean.split('/').pop()
      );
      const lbl = alias || clean.split('/').pop()?.replace(/^(Ch\d+|Bridge-\d+)-/, '').replace(/-/g, ' ') || clean;
      if (hit) return `<a class="wikilink" data-note-id="${hit.id}">${lbl}</a>`;
      return `<span class="wikilink opacity-60">${lbl}</span>`;
    });
    // Pre-render display and inline math cleanly with KaTeX
    md = md.replace(/\$\$([\s\S]+?)\$\$/g, (_, tex: string) =>
      katex.renderToString(tex.trim(), { displayMode: true, throwOnError: false })
    );
    md = md.replace(/(?<!\\)\$([^\n$]+?)\$/g, (_, tex: string) =>
      katex.renderToString(tex.trim(), { displayMode: false, throwOnError: false })
    );
    return marked.parse(md) as string;
  }, [detail, manifest]);

  const idx = selectedMeta ? filtered.findIndex((n) => n.id === selectedMeta.id) : -1;
  const prev = idx > 0 ? filtered[idx - 1] : null;
  const next = idx >= 0 && idx < filtered.length - 1 ? filtered[idx + 1] : null;
  const status = selectedMeta ? progress[selectedMeta.id] || 'none' : 'none';

  return (
    <div className="grid grid-cols-1 md:grid-cols-[270px_1fr] h-[calc(100vh-56px)] overflow-hidden">
      {/* Sidebar */}
      <aside className="border-r border-slate-200 bg-white flex flex-col overflow-hidden">
        <div className="p-3 border-b border-slate-200 space-y-2">
          <div className="flex flex-wrap gap-1">
            {[...STAGES, 'Concepts', 'Threads'].map((s) => (
              <button
                key={s}
                onClick={() => { setStage(s); setLane('All'); }}
                className={`px-2 py-0.5 rounded-full text-[10.5px] font-semibold border ${
                  stage === s ? 'bg-slate-900 text-white border-slate-900' : 'bg-slate-50 text-slate-600 border-slate-200'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
          {STAGES.includes(stage as (typeof STAGES)[number]) && (
            <div className="flex flex-wrap gap-1">
              {['All', ...LANES].map((l) => (
                <button
                  key={l}
                  onClick={() => setLane(l)}
                  className={`px-2 py-0.5 rounded-full text-[10.5px] font-semibold border ${
                    lane === l ? 'bg-blue-700 text-white border-blue-700' : 'bg-white text-slate-600 border-slate-200'
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="flex-1 overflow-y-auto p-2 space-y-0.5">
          {filtered.map((n) => {
            const st = progress[n.id] || 'none';
            const dotCls =
              st === 'mastered' ? 'bg-emerald-500' : st === 'practiced' ? 'bg-amber-500' : st === 'learning' ? 'bg-blue-500' : 'bg-slate-300';
            return (
              <button
                key={n.id}
                onClick={() => onSelectNote(n.id)}
                className={`w-full text-left flex items-center gap-2 px-2.5 py-2 rounded-lg text-xs transition ${
                  selectedMeta?.id === n.id
                    ? 'bg-blue-50 text-blue-800 font-semibold'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span className={`w-2 h-2 rounded-full shrink-0 ${dotCls}`} />
                <span className="truncate">{n.code ? `${n.code} · ` : ''}{n.title}</span>
              </button>
            );
          })}
        </div>
      </aside>

      {/* White A4 Reader */}
      <div className="overflow-y-auto bg-slate-100 px-5 py-7">
        <article className="max-w-3xl mx-auto bg-white border border-slate-200 rounded-xl shadow-md px-8 md:px-12 py-9">
          {detail && selectedMeta ? (
            <>
              <div className="flex flex-wrap justify-between items-center gap-2 pb-4 mb-5 border-b border-slate-200 text-xs text-slate-500">
                <span><strong className="text-slate-900">{detail.stage}</strong> · {detail.lane}{detail.code ? ` · ${detail.code}` : ''}</span>
                <button
                  onClick={() => cycleMastery(selectedMeta.id)}
                  className={`px-3 py-1 rounded-full border text-xs font-bold ${
                    status === 'mastered'
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : status === 'practiced'
                      ? 'bg-amber-50 text-amber-700 border-amber-200'
                      : status === 'learning'
                      ? 'bg-blue-50 text-blue-700 border-blue-200'
                      : 'bg-slate-50 text-slate-600 border-slate-200'
                  }`}
                >
                  {STATUS_LABEL[status]}
                </button>
              </div>

              {detail.path.includes('Ch03-Motion-in-a-Plane.md') && (
                <button
                  onClick={onOpenLab}
                  className="w-full mb-5 flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-left text-xs font-semibold text-emerald-900 hover:bg-emerald-100"
                >
                  <span className="inline-flex items-center gap-2">
                    <Sparkles size={14} className="text-emerald-600" />
                    Interactive Visual Lab available for this chapter (5 live SVG sandboxes)
                  </span>
                  <span className="font-bold text-emerald-700">Open Studio →</span>
                </button>
              )}

              {/* Ranked Multi-Path Prerequisites & Forward Paths */}
              {(prereqs.length > 0 || forwards.length > 0) && (
                <div className="mb-6 grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-[10.5px] font-bold uppercase tracking-wider text-slate-600">
                        Prerequisites — Ranked ({prereqs.length})
                      </span>
                      <span className="text-[10px] text-slate-400">start at #1</span>
                    </div>
                    {prereqs.length === 0 ? (
                      <div className="text-[11px] text-slate-400 italic">Foundational entry point (no earlier chapter required).</div>
                    ) : (
                      <div className="space-y-1.5">
                        {prereqs.map((p) => (
                          <button
                            key={p.node.id}
                            onClick={() => onSelectNote(p.node.id)}
                            className="w-full text-left flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 hover:border-blue-400 transition"
                          >
                            <span className="flex items-center gap-2 min-w-0">
                              <span className={`shrink-0 text-[10px] font-extrabold px-1.5 py-0.5 rounded ${p.rank === 1 ? 'bg-slate-900 text-white' : p.cross ? 'bg-violet-100 text-violet-700' : 'bg-slate-100 text-slate-600'}`}>
                                #{p.rank}
                              </span>
                              <span className="truncate text-[11.5px] font-semibold text-slate-800">
                                {p.node.stage} · {p.node.code ? `${p.node.code} ` : ''}{p.node.title}
                              </span>
                            </span>
                            <span className="shrink-0 text-[9.5px] text-slate-400 font-medium">{p.cross ? 'Bridge' : p.node.lane}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="rounded-xl border border-blue-200 bg-blue-50/40 p-3.5 space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-[10.5px] font-bold uppercase tracking-wider text-blue-700">
                        Forward Paths — Ranked ({forwards.length})
                      </span>
                      <span className="text-[10px] text-blue-500">recommended order</span>
                    </div>
                    {forwards.length === 0 ? (
                      <div className="text-[11px] text-slate-400 italic">Capstone chapter in this thread.</div>
                    ) : (
                      <div className="space-y-1.5">
                        {forwards.map((f) => (
                          <button
                            key={f.node.id}
                            onClick={() => onSelectNote(f.node.id)}
                            className="w-full text-left flex items-center justify-between gap-2 rounded-lg border border-blue-200 bg-white px-2.5 py-1.5 hover:border-blue-500 transition"
                          >
                            <span className="flex items-center gap-2 min-w-0">
                              <span className={`shrink-0 text-[10px] font-extrabold px-1.5 py-0.5 rounded ${f.rank === 1 ? 'bg-blue-700 text-white' : f.cross ? 'bg-amber-100 text-amber-800' : 'bg-blue-50 text-blue-700'}`}>
                                #{f.rank}
                              </span>
                              <span className="truncate text-[11.5px] font-semibold text-slate-800">
                                {f.node.stage} · {f.node.code ? `${f.node.code} ` : ''}{f.node.title}
                              </span>
                            </span>
                            <span className="shrink-0 text-[9.5px] text-blue-600 font-medium">{f.cross ? 'Bridge' : f.reason === 'Recommended next' ? 'Next' : f.node.lane}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              <div
                className="paper-prose"
                dangerouslySetInnerHTML={{ __html: renderedHtml }}
                onClick={(e) => {
                  const target = (e.target as HTMLElement).closest('[data-note-id]') as HTMLElement | null;
                  if (target?.dataset.noteId) {
                    e.preventDefault();
                    onSelectNote(target.dataset.noteId);
                  }
                }}
              />

              {detail.backlinks.length > 0 && (
                <div className="mt-8 pt-5 border-t border-slate-200">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2.5">
                    Connected Backlinks ({detail.backlinks.length})
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {detail.backlinks.map((b) => (
                      <button
                        key={b.id}
                        onClick={() => onSelectNote(b.id)}
                        className="px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 border border-blue-200 text-[11px] font-medium hover:bg-blue-100"
                      >
                        {b.stage} · {b.title}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-7 pt-4 border-t border-slate-200 flex justify-between gap-2 text-xs">
                {prev ? (
                  <button onClick={() => onSelectNote(prev.id)} className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-semibold text-slate-700 hover:bg-slate-100">
                    <ChevronLeft size={14} /> {prev.code} {prev.title}
                  </button>
                ) : <span />}
                {next ? (
                  <button onClick={() => onSelectNote(next.id)} className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-semibold text-slate-700 hover:bg-slate-100">
                    {next.code} {next.title} <ChevronRight size={14} />
                  </button>
                ) : <span />}
              </div>
            </>
          ) : (
            <div className="text-sm text-slate-500">Loading note…</div>
          )}
        </article>
      </div>
    </div>
  );
}
