import { useEffect, useMemo, useState } from 'react';
import { marked } from 'marked';
import katex from 'katex';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { LANES, STAGES, type ChapterGraphData, type ManifestData, type NoteDetail, type NoteMeta, type TopicsGraphData } from '../../types';
import { useAtlasStore } from '../../store/useAtlasStore';

interface Props {
  manifest: ManifestData;
  chapterGraph: ChapterGraphData;
  topicsGraph: TopicsGraphData;
  initialStage: string;
  activeNoteId: string | null;
  onSelectNote: (id: string) => void;
  onOpenLab: () => void;
}

type PathTier = 'essential' | 'helpful' | 'bridge';

interface RankedPath {
  node: NoteMeta;
  cross: boolean;
  tier: PathTier;
  reason: string;
  rank: number;
  topics: string[];
}

const STATUS_LABEL = { none: 'To Study', learning: 'Learning', practiced: 'Practiced', mastered: 'Mastered' } as const;

export function LibraryView({ manifest, chapterGraph, topicsGraph, initialStage, activeNoteId, onSelectNote, onOpenLab }: Props) {
  const [stage, setStage] = useState(initialStage || 'Class 11');
  const [lane, setLane] = useState('All');
  const [detail, setDetail] = useState<NoteDetail | null>(null);
  const { progress, cycleMastery, prereqResults, setPrereqResult } = useAtlasStore();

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
      byId.set(n.path, n);
      byId.set(n.stem, n);
    }

    const score = (other: NoteMeta, cross: boolean, isForward: boolean) => {
      const gap = isForward ? other.stageIdx - selectedMeta.stageIdx : selectedMeta.stageIdx - other.stageIdx;
      const distScore = gap >= 0 ? gap : 20 + Math.abs(gap);
      return (cross ? 10 : 0) + distScore;
    };

    const matchesSelected = (ref: string) =>
      ref === selectedMeta.path || ref === selectedMeta.id || ref === selectedMeta.stem;

    const incomingRaw = chapterGraph.edges
      .filter((e) => matchesSelected(e.to))
      .map((e) => ({ node: byId.get(e.from), cross: e.cross }))
      .filter((x): x is { node: NoteMeta; cross: boolean } => !!x.node && x.node.id !== selectedMeta.id);

    const outgoingRaw = chapterGraph.edges
      .filter((e) => matchesSelected(e.from))
      .map((e) => ({ node: byId.get(e.to), cross: e.cross }))
      .filter((x): x is { node: NoteMeta; cross: boolean } => !!x.node && x.node.id !== selectedMeta.id);

    const topicById = new Map<string, { noteId: string; name: string }>();
    for (const t of topicsGraph.topics) topicById.set(t.id, { noteId: t.noteId, name: t.name });

    // Map pair "fromNoteId|toNoteId" -> unique connected sub-topic names
    const sharedTopicsMap = new Map<string, string[]>();
    const addTopicLink = (aId: string, bId: string, name: string) => {
      const k = `${aId}|${bId}`;
      const list = sharedTopicsMap.get(k) || [];
      if (name && !list.includes(name) && list.length < 2) {
        list.push(name);
        sharedTopicsMap.set(k, list);
      }
    };
    for (const te of topicsGraph.topicEdges) {
      const ft = topicById.get(te.from);
      const tt = topicById.get(te.to);
      if (!ft || !tt) continue;
      if (tt.noteId === selectedMeta.id && ft.noteId !== selectedMeta.id) {
        addTopicLink(ft.noteId, tt.noteId, ft.name);
      } else if (ft.noteId === selectedMeta.id && tt.noteId !== selectedMeta.id) {
        addTopicLink(ft.noteId, tt.noteId, tt.name);
      }
    }

    const dedupeAndRank = (items: { node: NoteMeta; cross: boolean }[], isForward: boolean): RankedPath[] => {
      const seen = new Set<string>();
      const uniq = items.filter((it) => {
        if (seen.has(it.node.id)) return false;
        seen.add(it.node.id);
        return true;
      });
      uniq.sort((a, b) => score(a.node, a.cross, isForward) - score(b.node, b.cross, isForward));
      return uniq.map((it, i) => {
        const gap = Math.abs(it.node.stageIdx - selectedMeta.stageIdx);
        const tier: PathTier = it.cross ? 'bridge' : i === 0 || gap <= 1 ? 'essential' : 'helpful';
        const key = isForward ? `${selectedMeta.id}|${it.node.id}` : `${it.node.id}|${selectedMeta.id}`;
        return {
          node: it.node,
          cross: it.cross,
          tier,
          rank: i + 1,
          topics: sharedTopicsMap.get(key) || [],
          reason:
            tier === 'bridge'
              ? 'Cross-Subject Bridge'
              : tier === 'essential'
              ? isForward
                ? 'Essential Next'
                : 'Essential Prereq'
              : isForward
              ? 'Helpful Follow-up'
              : 'Helpful Foundation',
        };
      });
    };

    return {
      prereqs: dedupeAndRank(incomingRaw, false),
      forwards: dedupeAndRank(outgoingRaw, true),
    };
  }, [selectedMeta, manifest, chapterGraph, topicsGraph]);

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

              {/* Smart 5-Layer Prerequisites & Forward Paths */}
              {(prereqs.length > 0 || forwards.length > 0) && (
                <div className="mb-6 space-y-3">
                  {/* #5 Compact Horizontal Spine Strip: Before -> You Are Here -> Next */}
                  <div className="flex flex-wrap items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-[11px]">
                    {prereqs[0] ? (
                      <button
                        onClick={() => onSelectNote(prereqs[0].node.id)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-semibold text-slate-700 hover:border-blue-400 truncate max-w-[230px]"
                      >
                        <span className="text-slate-400">←</span>
                        <span className="truncate">{prereqs[0].node.stage} · {prereqs[0].node.title}</span>
                      </button>
                    ) : (
                      <span className="text-slate-400 italic">Foundational entry</span>
                    )}
                    <span className="text-slate-300 font-bold">→</span>
                    <span className="rounded-lg bg-slate-900 text-white px-2.5 py-1 font-bold truncate max-w-[220px]">
                      You are here: {detail.title}
                    </span>
                    <span className="text-slate-300 font-bold">→</span>
                    {forwards[0] ? (
                      <button
                        onClick={() => onSelectNote(forwards[0].node.id)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 font-semibold text-blue-800 hover:border-blue-500 truncate max-w-[230px]"
                      >
                        <span className="truncate">{forwards[0].node.stage} · {forwards[0].node.title}</span>
                        <span>→</span>
                      </button>
                    ) : (
                      <span className="text-slate-400 italic">Capstone</span>
                    )}
                  </div>

                  {/* #1-#4 Ranked Cards with Tiers, Mastery Dots, Topic Links & Sanity Check */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-[10.5px] font-bold uppercase tracking-wider text-slate-600">
                          Prerequisites ({prereqs.length})
                        </span>
                        <button
                          onClick={() => setPrereqResult(selectedMeta.id, !prereqResults[selectedMeta.id])}
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full border transition ${
                            prereqResults[selectedMeta.id]
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                              : 'bg-white text-slate-500 border-slate-200 hover:border-slate-400'
                          }`}
                        >
                          {prereqResults[selectedMeta.id] ? 'Ready ✓' : 'Mark Ready'}
                        </button>
                      </div>
                      {prereqs.length === 0 ? (
                        <div className="text-[11px] text-slate-400 italic">No earlier chapter required — start right here.</div>
                      ) : (
                        <>
                          <div className="rounded-lg border border-amber-200 bg-amber-50/70 px-2.5 py-1.5 text-[10.5px] text-amber-900">
                            <strong>Quick Check:</strong> Can you recall the core idea of <em>{prereqs[0].node.title}</em>? Pass → stay here. Blank → click #1 below.
                          </div>
                          <div className="space-y-1.5">
                            {prereqs.map((p) => {
                              const ms = progress[p.node.id] || 'none';
                              const dot = ms === 'mastered' ? 'bg-emerald-500' : ms === 'practiced' ? 'bg-amber-500' : ms === 'learning' ? 'bg-blue-500' : 'bg-slate-300';
                              const tierCls = p.tier === 'essential' ? 'bg-rose-50 text-rose-700 border-rose-200' : p.tier === 'bridge' ? 'bg-violet-50 text-violet-700 border-violet-200' : 'bg-slate-100 text-slate-600 border-slate-200';
                              return (
                                <button
                                  key={p.node.id}
                                  onClick={() => onSelectNote(p.node.id)}
                                  className="w-full text-left rounded-lg border border-slate-200 bg-white px-2.5 py-2 hover:border-blue-400 transition space-y-1"
                                >
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="flex items-center gap-1.5 min-w-0">
                                      <span className={`w-2 h-2 rounded-full shrink-0 ${dot}`} title={STATUS_LABEL[ms]} />
                                      <span className="truncate text-[11.5px] font-semibold text-slate-800">
                                        {p.node.stage} · {p.node.code ? `${p.node.code} ` : ''}{p.node.title}
                                      </span>
                                    </span>
                                    <span className={`shrink-0 text-[9px] font-bold uppercase px-1.5 py-0.5 rounded border ${tierCls}`}>
                                      {p.tier}
                                    </span>
                                  </div>
                                  {p.topics.length > 0 && (
                                    <div className="text-[10px] text-slate-500 pl-3.5 truncate">
                                      Via topic: <span className="font-medium text-slate-700">{p.topics.join(' · ')}</span>
                                    </div>
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        </>
                      )}
                    </div>

                    <div className="rounded-xl border border-blue-200 bg-blue-50/40 p-3.5 space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-[10.5px] font-bold uppercase tracking-wider text-blue-700">
                          Forward Paths ({forwards.length})
                        </span>
                        <span className="text-[10px] text-blue-500">ranked order</span>
                      </div>
                      {forwards.length === 0 ? (
                        <div className="text-[11px] text-slate-400 italic">Capstone chapter in this thread.</div>
                      ) : (
                        <div className="space-y-1.5">
                          {forwards.map((f) => {
                            const ms = progress[f.node.id] || 'none';
                            const dot = ms === 'mastered' ? 'bg-emerald-500' : ms === 'practiced' ? 'bg-amber-500' : ms === 'learning' ? 'bg-blue-500' : 'bg-slate-300';
                            const tierCls = f.tier === 'essential' ? 'bg-blue-600 text-white border-blue-600' : f.tier === 'bridge' ? 'bg-amber-100 text-amber-800 border-amber-200' : 'bg-blue-50 text-blue-700 border-blue-200';
                            return (
                              <button
                                key={f.node.id}
                                onClick={() => onSelectNote(f.node.id)}
                                className="w-full text-left rounded-lg border border-blue-200 bg-white px-2.5 py-2 hover:border-blue-500 transition space-y-1"
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span className="flex items-center gap-1.5 min-w-0">
                                    <span className={`w-2 h-2 rounded-full shrink-0 ${dot}`} title={STATUS_LABEL[ms]} />
                                    <span className="truncate text-[11.5px] font-semibold text-slate-800">
                                      {f.node.stage} · {f.node.code ? `${f.node.code} ` : ''}{f.node.title}
                                    </span>
                                  </span>
                                  <span className={`shrink-0 text-[9px] font-bold uppercase px-1.5 py-0.5 rounded border ${tierCls}`}>
                                    {f.tier}
                                  </span>
                                </div>
                                {f.topics.length > 0 && (
                                  <div className="text-[10px] text-blue-700/80 pl-3.5 truncate">
                                    Unlocks: <span className="font-medium text-blue-900">{f.topics.join(' · ')}</span>
                                  </div>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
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
