import { useEffect, useMemo, useState } from 'react';
import { Moon, Search, Sun, X } from 'lucide-react';
import type { ChapterGraphData, ManifestData, TopicsGraphData } from './types';
import { useAtlasStore, type RecentPage } from './store/useAtlasStore';
import { DashboardView } from './features/dashboard/DashboardView';
import { LibraryView } from './features/library/LibraryView';
import { ChapterGraphView } from './features/graphs/ChapterGraphView';
import { TopicGraphView } from './features/graphs/TopicGraphView';
import { LessonStudioView } from './features/lessons/LessonStudioView';
import { StudyFlowView } from './features/studyflow/StudyFlowView';
import { ReferenceBooksView } from './features/books/ReferenceBooksView';

type View = 'dashboard' | 'studyflow' | 'library' | 'chapter-graph' | 'topic-graph' | 'lab' | 'books';

export default function App() {
  const [view, setView] = useState<View>('dashboard');
  const [manifest, setManifest] = useState<ManifestData | null>(null);
  const [chGraph, setChGraph] = useState<ChapterGraphData | null>(null);
  const [topicGraph, setTopicGraph] = useState<TopicsGraphData | null>(null);
  const [libStage, setLibStage] = useState('Class 11');
  const [activeNoteId, setActiveNoteId] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [q, setQ] = useState('');
  const { dark, toggleDark, recordVisit } = useAtlasStore();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  useEffect(() => {
    Promise.all([
      fetch('./data/manifest.json').then((r) => r.json()),
      fetch('./data/chapter-graph.json').then((r) => r.json()),
      fetch('./data/topics-graph.json').then((r) => r.json()),
    ]).then(([m, c, t]) => {
      setManifest(m);
      setChGraph(c);
      setTopicGraph(t);
    });
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((o) => !o);
        setQ('');
      }
      if (e.key === 'Escape') setSearchOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const openNote = (id: string) => {
    const hit = manifest?.notes.find((n) => n.id === id);
    if (hit) {
      setLibStage(hit.stage);
      recordVisit({
        key: `note:${hit.id}`,
        view: 'library',
        noteId: hit.id,
        title: `${hit.code ? hit.code + ' · ' : ''}${hit.title}`,
        subtitle: `${hit.stage} · ${hit.lane}`,
      });
    }
    setActiveNoteId(id);
    setView('library');
    setSearchOpen(false);
  };

  const navigateView = (next: View) => {
    setView(next);
    if (next === 'studyflow') {
      recordVisit({ key: 'view:studyflow', view: 'studyflow', title: 'Study Flow (Class 6 & 10)', subtitle: 'Module-by-module deep flow' });
    } else if (next === 'lab') {
      recordVisit({ key: 'view:lab', view: 'lab', title: 'Visual Lab (Class 11 Ch 3)', subtitle: 'Motion in a Plane · 5 SVG Labs' });
    } else if (next === 'chapter-graph') {
      recordVisit({ key: 'view:chapter-graph', view: 'chapter-graph', title: 'Chapter Graph (247 chapters)', subtitle: 'Class 6 → 12 dependencies' });
    } else if (next === 'topic-graph') {
      recordVisit({ key: 'view:topic-graph', view: 'topic-graph', title: 'Topic Graph (1,237 topics)', subtitle: 'Per-grade & Hybrid links' });
    } else if (next === 'books') {
      recordVisit({ key: 'view:books', view: 'books', title: 'Reference Books (Class 6 → 12)', subtitle: 'PDF checklist & tracker' });
    }
  };

  const handleResumePage = (page: RecentPage) => {
    if (page.view === 'library' && page.noteId) {
      openNote(page.noteId);
    } else {
      navigateView(page.view);
    }
  };

  const searchHits = useMemo(() => {
    if (!manifest) return [];
    const term = q.trim().toLowerCase();
    const out: { id: string; noteId: string; title: string; tag: string; isTopic?: boolean }[] = [];
    for (const n of manifest.notes) {
      if (!term || `${n.code} ${n.title} ${n.stage} ${n.lane}`.toLowerCase().includes(term)) {
        out.push({ id: n.id, noteId: n.id, title: `${n.code ? n.code + ' · ' : ''}${n.title}`, tag: `${n.stage} · ${n.lane}` });
      }
      if (out.length >= 16) break;
    }
    if (term && topicGraph) {
      for (const t of topicGraph.topics) {
        if (out.length >= 28) break;
        if (t.name.toLowerCase().includes(term)) {
          out.push({ id: t.id, noteId: t.noteId, title: `Topic: ${t.name}`, tag: `${t.stage} · ${t.chCode}`, isTopic: true });
        }
      }
    }
    return out;
  }, [manifest, topicGraph, q]);

  const openNoteByPath = (relPath: string) => {
    const id = manifest?.byPath[relPath];
    if (id) openNote(id);
  };

  const navItems: { id: View; label: string; accent?: boolean }[] = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'studyflow', label: 'Study Flow (6 & 10)', accent: true },
    { id: 'lab', label: 'Visual Lab (Ch 3)' },
    { id: 'library', label: 'Library' },
    { id: 'chapter-graph', label: 'Chapter Graph' },
    { id: 'topic-graph', label: 'Topic Graph' },
    { id: 'books', label: 'Reference Books' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--ink)]">
      {/* Top Bar */}
      <header className="no-print sticky top-0 z-50 h-14 bg-white/95 backdrop-blur border-b border-slate-200 px-4 flex items-center justify-between gap-3">
        <button onClick={() => setView('dashboard')} className="flex items-center gap-2.5 shrink-0">
          <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-700 to-violet-700 text-white font-extrabold text-sm flex items-center justify-center shadow-sm">
            A
          </span>
          <span className="text-sm font-bold tracking-tight text-slate-900">
            NCERT <span className="text-blue-700">Atlas v2</span>
          </span>
        </button>

        <nav className="flex items-center gap-1 overflow-x-auto">
          {navItems.map((n) => (
            <button
              key={n.id}
              onClick={() => navigateView(n.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                view === n.id
                  ? 'bg-blue-50 text-blue-700'
                  : n.accent
                  ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {n.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => { setSearchOpen(true); setQ(''); }}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-500 hover:border-blue-400 hover:text-slate-800"
          >
            <Search size={13} />
            <span className="hidden sm:inline">Search…</span>
            <kbd className="text-[10px] font-mono bg-white border border-slate-200 rounded px-1">⌘K</kbd>
          </button>
          <button
            onClick={toggleDark}
            className="w-8 h-8 rounded-lg border border-slate-200 bg-white flex items-center justify-center text-slate-700 hover:border-blue-400"
            title="Toggle theme"
          >
            {dark ? <Sun size={14} /> : <Moon size={14} />}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {!manifest || !chGraph || !topicGraph ? (
          <div className="p-12 text-center text-sm text-slate-500">Loading NCERT Atlas v2 data…</div>
        ) : (
          <>
            {view === 'dashboard' && (
              <DashboardView
                manifest={manifest}
                topicsGraph={topicGraph}
                onOpenLab={() => navigateView('lab')}
                onJumpStage={(s) => { setLibStage(s); setActiveNoteId(null); setView('library'); }}
                onOpenTopics={() => navigateView('topic-graph')}
                onResumePage={handleResumePage}
              />
            )}
            {view === 'studyflow' && <StudyFlowView onOpenRefPath={openNoteByPath} />}
            {view === 'lab' && <LessonStudioView />}
            {view === 'library' && (
              <LibraryView
                manifest={manifest}
                chapterGraph={chGraph}
                topicsGraph={topicGraph}
                initialStage={libStage}
                activeNoteId={activeNoteId}
                onSelectNote={openNote}
                onOpenLab={() => navigateView('lab')}
              />
            )}
            {view === 'chapter-graph' && <ChapterGraphView data={chGraph} topicsGraph={topicGraph} onOpenNote={openNote} />}
            {view === 'topic-graph' && <TopicGraphView data={topicGraph} onOpenNote={openNote} />}
            {view === 'books' && <ReferenceBooksView />}
          </>
        )}
      </main>

      {/* Global Search Modal */}
      {searchOpen && (
        <div
          className="no-print fixed inset-0 z-[100] bg-slate-900/50 backdrop-blur-sm pt-[12vh] px-4"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="max-w-xl mx-auto rounded-2xl border border-slate-200 bg-white shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-200">
              <Search size={16} className="text-slate-400" />
              <input
                autoFocus
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search 309 notes and 1,237 sub-topics…"
                className="flex-1 outline-none text-sm text-slate-900"
              />
              <button onClick={() => setSearchOpen(false)} className="text-slate-400 hover:text-slate-700">
                <X size={16} />
              </button>
            </div>
            <div className="max-h-96 overflow-y-auto p-2 space-y-0.5">
              {searchHits.map((h) => (
                <button
                  key={h.id}
                  onClick={() => openNote(h.noteId)}
                  className="w-full text-left flex justify-between items-center gap-2 px-3 py-2 rounded-lg hover:bg-blue-50 text-xs"
                >
                  <span className="truncate font-medium text-slate-800">{h.title}</span>
                  <span className="shrink-0 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-500">
                    {h.tag}
                  </span>
                </button>
              ))}
              {searchHits.length === 0 && (
                <div className="p-6 text-center text-xs text-slate-400">No matches found.</div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
