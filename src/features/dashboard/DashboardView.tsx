import { useState } from 'react';
import { ArrowRight, CheckCircle2, Download, RefreshCw, Sparkles, Upload } from 'lucide-react';
import { STAGES, type ManifestData, type TopicsGraphData } from '../../types';
import { useAtlasStore, type RecentPage } from '../../store/useAtlasStore';

interface Props {
  manifest: ManifestData;
  topicsGraph: TopicsGraphData;
  onOpenLab: () => void;
  onJumpStage: (stage: string) => void;
  onOpenTopics: () => void;
  onResumePage: (page: RecentPage) => void;
}

function formatAgo(ts: number) {
  const sec = Math.max(1, Math.floor((Date.now() - ts) / 1000));
  if (sec < 60) return 'just now';
  const min = Math.floor(sec / 60);
  if (min < 60) return `${min}m ago`;
  const hr = Math.floor(min / 60);
  if (hr < 24) return `${hr}h ago`;
  return `${Math.floor(hr / 24)}d ago`;
}

export function DashboardView({ manifest, topicsGraph, onOpenLab, onJumpStage, onOpenTopics, onResumePage }: Props) {
  const { progress, recallQueue, completeRecall, flaggedTraps, prereqResults, recentPages, importState } = useAtlasStore();
  const [rebuildMsg, setRebuildMsg] = useState<string | null>(null);
  const lastPage = recentPages[0] || null;

  const chapters = manifest.notes.filter((n) => n.isChapter);
  const mastered = chapters.filter((c) => progress[c.id] === 'mastered').length;
  const pct = chapters.length ? Math.round((mastered / chapters.length) * 100) : 0;
  const circ = 2 * Math.PI * 42;
  const due = recallQueue.filter((r) => r.nextDue <= Date.now());

  const handleExport = () => {
    const payload = JSON.stringify({ progress, flaggedTraps, prereqResults, recallQueue }, null, 2);
    const blob = new Blob([payload], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'ncert-atlas-progress.json';
    a.click();
  };

  const handleImport = () => {
    const inp = document.createElement('input');
    inp.type = 'file';
    inp.accept = 'application/json';
    inp.onchange = async () => {
      const f = inp.files?.[0];
      if (!f) return;
      try {
        importState(JSON.parse(await f.text()));
        setRebuildMsg('Progress imported cleanly.');
      } catch {
        setRebuildMsg('Invalid JSON backup file.');
      }
    };
    inp.click();
  };

  const handleLocalRebuild = async () => {
    setRebuildMsg('Rebuilding from Obsidian vault…');
    try {
      const res = await fetch('/local/rebuild');
      const d = await res.json();
      setRebuildMsg(d.ok ? 'Vault recompiled cleanly! Refresh to load latest.' : `Error: ${d.error}`);
    } catch {
      setRebuildMsg('Local rebuild bridge is available only during `npm run dev`.');
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-5 py-7 space-y-6">
      {/* Continue Where You Left Off */}
      {lastPage && (
        <section className="rounded-2xl border-2 border-blue-200 bg-white p-5 shadow-sm flex flex-wrap items-center justify-between gap-4">
          <div className="min-w-0">
            <div className="text-[10.5px] font-bold uppercase tracking-wider text-blue-700">
              Continue Where You Left Off · {formatAgo(lastPage.visitedAt)}
            </div>
            <div className="text-lg font-extrabold text-slate-900 mt-0.5 truncate">{lastPage.title}</div>
            <div className="text-xs text-slate-500 mt-0.5">{lastPage.subtitle}</div>
          </div>
          <button
            onClick={() => onResumePage(lastPage)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 text-white px-4 py-2.5 text-xs font-bold hover:bg-slate-800 shrink-0"
          >
            Resume Page <ArrowRight size={14} />
          </button>
        </section>
      )}

      {/* Hero */}
      <section className="rounded-2xl bg-gradient-to-br from-slate-900 via-blue-900 to-violet-900 text-white p-7 md:p-9 shadow-lg grid grid-cols-1 md:grid-cols-[1.45fr_0.55fr] gap-6 items-center">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-widest text-blue-300 mb-2">
            NCERT Atlas v2 · Interactive Study OS
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight leading-tight">
            Play first. See the connection. Then lock it onto paper.
          </h1>
          <p className="text-sm text-blue-100/85 mt-3 max-w-xl leading-relaxed">
            Built for Class 6 → Class 12 PCMB mastery: 5 live physics visualizers, separate Chapter &amp; per-grade Topic/Hybrid graphs, and a local spaced-repetition queue saved right on your machine.
          </p>
          <div className="flex flex-wrap gap-2.5 mt-5">
            <button onClick={onOpenLab} className="inline-flex items-center gap-1.5 rounded-lg bg-white text-slate-900 px-4 py-2 text-xs font-bold hover:bg-blue-50">
              <Sparkles size={14} /> Open Ch 3 Visual Lab
            </button>
            <button onClick={onOpenTopics} className="inline-flex items-center gap-1.5 rounded-lg bg-white/15 border border-white/25 text-white px-4 py-2 text-xs font-semibold hover:bg-white/20">
              Explore Topic Graph <ArrowRight size={14} />
            </button>
          </div>
        </div>
        <div className="rounded-xl bg-white/10 border border-white/20 p-5 text-center">
          <svg width="108" height="108" viewBox="0 0 108 108" className="mx-auto">
            <circle cx="54" cy="54" r="42" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="10" />
            <circle
              cx="54" cy="54" r="42" fill="none" stroke="#34d399" strokeWidth="10" strokeLinecap="round"
              strokeDasharray={circ} strokeDashoffset={circ * (1 - pct / 100)} transform="rotate(-90 54 54)"
            />
            <text x="54" y="60" textAnchor="middle" fill="#fff" fontSize="22" fontWeight="800">{pct}%</text>
          </svg>
          <div className="text-sm font-bold mt-2">{mastered} / {chapters.length} Mastered</div>
          <div className="text-[11px] text-blue-100/75">{due.length} recall item(s) due today</div>
        </div>
      </section>

      {/* KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { v: chapters.length, l: 'NCERT Chapters (6 → 12)' },
          { v: topicsGraph.topics.length.toLocaleString(), l: 'Real Sub-Topics' },
          { v: topicsGraph.topicEdges.length.toLocaleString(), l: 'Cross-Grade Links' },
          { v: '5', l: 'Live Ch 3 Visual Labs' },
        ].map((k) => (
          <div key={k.l} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="text-2xl font-extrabold text-slate-900 tracking-tight">{k.v}</div>
            <div className="text-xs text-slate-500 font-medium mt-0.5">{k.l}</div>
          </div>
        ))}
      </div>

      {/* Recently Visited History */}
      {recentPages.length > 0 && (
        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-sm font-bold text-slate-900">Recently Visited</h2>
            <span className="text-xs text-slate-500">{recentPages.length} saved locally</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {recentPages.map((p, idx) => (
              <button
                key={p.key}
                onClick={() => onResumePage(p)}
                className={`text-left rounded-lg border p-3 transition ${
                  idx === 0
                    ? 'border-blue-300 bg-blue-50/50 hover:border-blue-500'
                    : 'border-slate-200 bg-slate-50/60 hover:border-slate-400'
                }`}
              >
                <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  <span>{idx === 0 ? 'Last visited' : p.view}</span>
                  <span>{formatAgo(p.visitedAt)}</span>
                </div>
                <div className="text-xs font-bold text-slate-900 mt-1 line-clamp-2">{p.title}</div>
                <div className="text-[11px] text-slate-500 mt-0.5 truncate">{p.subtitle}</div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Local System Tools & All Links Directory */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h2 className="text-sm font-bold text-slate-900 mb-3">All Study Sites &amp; Links</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Hosted Links */}
          <div className="rounded-lg border border-emerald-200 bg-emerald-50/40 p-3.5 space-y-2">
            <div className="text-[10.5px] font-bold uppercase tracking-wider text-emerald-700">
              Hosted Links (Live HTTPS · Shareable)
            </div>
            {[
              { label: 'NCERT Atlas v2 (Live Dashboard)', url: 'https://autistickrishna.github.io/ncert-atlas-v2/', sub: 'Full 247-ch app · Graphs · 5-Layer Prereqs · Books' },
              { label: 'Thinking Showcase Hub (All 3)', url: 'https://autistickrishna.github.io/ncert-thinking-showcase/', sub: 'Circles Ch 9 · Diversity Ch 2 · Magnets Ch 4' },
              { label: 'Circles Ch 9 Study Hub', url: 'https://autistickrishna.github.io/ncert-thinking-showcase/circles/', sub: 'Class 9 Maths · 11 SVGs · 3 Labs · 29 Qs' },
              { label: 'Diversity Ch 2 Study Hub', url: 'https://autistickrishna.github.io/ncert-thinking-showcase/diversity/', sub: 'Class 6 Science · 23 Qs · Classifier' },
              { label: 'Exploring Magnets Ch 4 Study Hub', url: 'https://autistickrishna.github.io/ncert-thinking-showcase/magnets/', sub: 'Class 6 Science · Live Flip-Pole Lab · 14 Qs' },
              { label: 'NCERT Atlas v1 (Static Site)', url: 'https://autistickrishna.github.io/ncert-study-atlas/', sub: 'Full static GitHub Pages archive' },
            ].map((item) => (
              <a
                key={item.url}
                href={item.url}
                target="_blank"
                rel="noopener"
                className="block rounded-lg border border-emerald-200 bg-white px-3 py-2 hover:border-emerald-500 transition"
              >
                <div className="flex justify-between items-center gap-2 text-xs font-bold text-slate-900">
                  <span>{item.label}</span>
                  <span className="text-emerald-700">↗</span>
                </div>
                <div className="text-[10.5px] text-slate-500 truncate">{item.sub} · {item.url}</div>
              </a>
            ))}
          </div>

          {/* Local Links */}
          <div className="rounded-lg border border-blue-200 bg-blue-50/40 p-3.5 space-y-2">
            <div className="text-[10.5px] font-bold uppercase tracking-wider text-blue-700">
              Local Links (This Machine Only)
            </div>
            {[
              { label: 'NCERT Atlas v2 (This App)', url: 'http://127.0.0.1:4175/', sub: 'Port 4175 · Main dashboard & library' },
              { label: 'NCERT Atlas v1 Preview', url: 'http://127.0.0.1:4173/', sub: 'Port 4173 · Legacy static site' },
              { label: 'Legacy Vault Web Viewer', url: 'http://127.0.0.1:5174/', sub: 'Port 5174 · Mermaid diagrams viewer' },
              { label: 'Carbon First-Principles Site', url: 'http://127.0.0.1:4180/', sub: 'Port 4180 · 8 modules + Paper Guide' },
              { label: 'Diversity Expanded Showcase', url: 'http://127.0.0.1:4181/', sub: 'Port 4181 · Local 3-tab copy' },
              { label: 'Carbon Expanded + Q&A Bank', url: 'http://127.0.0.1:4182/', sub: 'Port 4182 · Full Ch 4 + /qa-bank.html' },
              { label: 'Circles Ch 9 Local Preview', url: 'http://127.0.0.1:4183/', sub: 'Port 4183 · Local 3-tab copy' },
            ].map((item) => (
              <a
                key={item.url}
                href={item.url}
                target="_blank"
                rel="noopener"
                className="block rounded-lg border border-blue-200 bg-white px-3 py-2 hover:border-blue-500 transition"
              >
                <div className="flex justify-between items-center gap-2 text-xs font-bold text-slate-900">
                  <span>{item.label}</span>
                  <span className="text-blue-700">↗</span>
                </div>
                <div className="text-[10.5px] text-slate-500 truncate">{item.sub}</div>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Due Today Recall + Local System Actions */}
      <div className="grid grid-cols-1 md:grid-cols-[1.35fr_0.65fr] gap-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-sm font-bold text-slate-900">Due Today · Spaced Repetition Queue</h2>
            <span className="text-xs text-slate-500">{recallQueue.length} scheduled</span>
          </div>
          <div className="space-y-2">
            {recallQueue.map((r) => {
              const isDue = r.nextDue <= Date.now();
              return (
                <div key={r.id} className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-xs">
                  <div>
                    <div className="font-semibold text-slate-900">{r.label}</div>
                    <div className="text-[11px] text-slate-500">
                      {isDue ? 'Due now' : `Next in ${r.intervalDays}d`}
                    </div>
                  </div>
                  <button
                    onClick={() => completeRecall(r.id)}
                    className="inline-flex items-center gap-1 rounded-md border border-emerald-200 bg-white px-2.5 py-1 font-semibold text-emerald-700 hover:bg-emerald-50"
                  >
                    <CheckCircle2 size={13} /> Done
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm space-y-2.5">
          <h2 className="text-sm font-bold text-slate-900">Local System Tools</h2>
          <button onClick={handleLocalRebuild} className="w-full flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100">
            <RefreshCw size={14} /> Rebuild Data from Vault
          </button>
          <button onClick={handleExport} className="w-full flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100">
            <Download size={14} /> Export Progress Backup (JSON)
          </button>
          <button onClick={handleImport} className="w-full flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100">
            <Upload size={14} /> Import Progress Backup
          </button>
          {rebuildMsg && <div className="text-[11px] text-blue-700 font-medium pt-1">{rebuildMsg}</div>}
        </div>
      </div>

      {/* Class Jump Grid */}
      <div>
        <h2 className="text-sm font-bold text-slate-900 mb-3">Jump by Class (Class 6 → Class 12)</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {STAGES.map((st) => {
            const list = chapters.filter((c) => c.stage === st);
            const done = list.filter((c) => progress[c.id] === 'mastered').length;
            const sp = list.length ? Math.round((done / list.length) * 100) : 0;
            return (
              <button
                key={st}
                onClick={() => onJumpStage(st)}
                className="text-left rounded-xl border border-slate-200 bg-white p-4 shadow-sm hover:border-blue-400 transition"
              >
                <div className="flex justify-between items-baseline mb-2">
                  <strong className="text-sm text-slate-900">{st}</strong>
                  <span className="text-[11px] text-slate-500 font-semibold">{list.length} ch</span>
                </div>
                <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
                  <div className="h-full bg-blue-600 rounded-full" style={{ width: `${sp}%` }} />
                </div>
                <div className="text-[11px] text-slate-500 mt-1.5">{done} mastered · {sp}%</div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
