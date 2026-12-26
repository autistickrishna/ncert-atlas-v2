import { useEffect, useMemo, useState } from 'react';
import { marked } from 'marked';
import katex from 'katex';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { LANES, STAGES, type ManifestData, type NoteDetail } from '../../types';
import { useAtlasStore } from '../../store/useAtlasStore';

interface Props {
  manifest: ManifestData;
  initialStage: string;
  activeNoteId: string | null;
  onSelectNote: (id: string) => void;
  onOpenLab: () => void;
}

const STATUS_LABEL = { none: 'To Study', learning: 'Learning', practiced: 'Practiced', mastered: 'Mastered' } as const;

export function LibraryView({ manifest, initialStage, activeNoteId, onSelectNote, onOpenLab }: Props) {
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

  const renderedHtml = useMemo(() => {
    if (!detail) return '';
    let md = detail.content.replace(/^---\n[\s\S]*?\n---\n/, '');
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
