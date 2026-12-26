import { useMemo, useState } from 'react';
import { BookOpen, CheckCircle2, Copy, Circle } from 'lucide-react';

type Tier = 'core' | 'reference' | 'deep';

interface BookEntry {
  id: string;
  stage: string;
  subject: string;
  title: string;
  author: string;
  tier: Tier;
  why: string;
  priority: 1 | 2;
}

const BOOKS: BookEntry[] = [
  // ============ CLASS 6 ============
  { id: 'c6-sci-ncert', stage: 'Class 6', subject: 'Science', title: 'NCERT Science (Curiosity)', author: 'NCERT (2026-27)', tier: 'core', priority: 1, why: 'Exact chapter spine & all activities.' },
  { id: 'c6-sci-ex', stage: 'Class 6', subject: 'Science', title: 'NCERT Exemplar — Class 6 Science', author: 'NCERT', tier: 'core', priority: 1, why: 'Best MCQs, reasoning & HOTS questions.' },
  { id: 'c6-sci-ls', stage: 'Class 6', subject: 'Science', title: 'Science for Sixth Class (Lakhmir Singh)', author: 'Lakhmir Singh & Manjit Kaur', tier: 'reference', priority: 1, why: 'Full expanded explanations & clear diagrams.' },
  { id: 'c6-sci-nso', stage: 'Class 6', subject: 'Science', title: 'NSO Olympiad Prep / MTG Workbook (Class 6)', author: 'MTG', tier: 'deep', priority: 2, why: 'Visual logic & habitat/magnet edge puzzles.' },
  { id: 'c6-mat-ncert', stage: 'Class 6', subject: 'Maths', title: 'NCERT Mathematics (Ganita Prakash)', author: 'NCERT (2026-27)', tier: 'core', priority: 1, why: 'Exact chapter spine & puzzles.' },
  { id: 'c6-mat-ex', stage: 'Class 6', subject: 'Maths', title: 'NCERT Exemplar — Class 6 Maths', author: 'NCERT', tier: 'core', priority: 1, why: 'Concept-check MCQs & non-routine problems.' },
  { id: 'c6-mat-rs', stage: 'Class 6', subject: 'Maths', title: 'R.D. Sharma (or R.S. Aggarwal) — Class 6 Maths', author: 'R.D. Sharma', tier: 'reference', priority: 2, why: 'Structured step-by-step practice volume.' },

  // ============ CLASS 7 ============
  { id: 'c7-sci-ncert', stage: 'Class 7', subject: 'Science', title: 'NCERT Science', author: 'NCERT', tier: 'core', priority: 1, why: 'Core spine for heat, acids, electricity, respiration.' },
  { id: 'c7-sci-ex', stage: 'Class 7', subject: 'Science', title: 'NCERT Exemplar — Class 7 Science', author: 'NCERT', tier: 'core', priority: 1, why: 'Essential reasoning & trap questions.' },
  { id: 'c7-sci-ls', stage: 'Class 7', subject: 'Science', title: 'Science for Seventh Class', author: 'Lakhmir Singh & Manjit Kaur', tier: 'reference', priority: 1, why: 'Clear stepwise explanations & extra diagrams.' },
  { id: 'c7-mat-ncert', stage: 'Class 7', subject: 'Maths', title: 'NCERT Mathematics', author: 'NCERT', tier: 'core', priority: 1, why: 'Core spine for algebra, triangles, ratios.' },
  { id: 'c7-mat-ex', stage: 'Class 7', subject: 'Maths', title: 'NCERT Exemplar — Class 7 Maths', author: 'NCERT', tier: 'core', priority: 1, why: 'Best bridge to deductive problem solving.' },
  { id: 'c7-mat-rd', stage: 'Class 7', subject: 'Maths', title: 'R.D. Sharma — Class 7 Maths', author: 'R.D. Sharma', tier: 'reference', priority: 2, why: 'Graded worked examples.' },

  // ============ CLASS 8 ============
  { id: 'c8-sci-ncert', stage: 'Class 8', subject: 'Science', title: 'NCERT Science', author: 'NCERT', tier: 'core', priority: 1, why: 'Core spine: force, friction, sound, light, cells.' },
  { id: 'c8-sci-ex', stage: 'Class 8', subject: 'Science', title: 'NCERT Exemplar — Class 8 Science', author: 'NCERT', tier: 'core', priority: 1, why: 'Strong analytical MCQs & reasoning.' },
  { id: 'c8-sci-ls', stage: 'Class 8', subject: 'Science', title: 'Science for Eighth Class', author: 'Lakhmir Singh & Manjit Kaur', tier: 'reference', priority: 1, why: 'Clear visual derivations & everyday examples.' },
  { id: 'c8-mat-ncert', stage: 'Class 8', subject: 'Maths', title: 'NCERT Mathematics', author: 'NCERT', tier: 'core', priority: 1, why: 'Linear equations, exponents, mensuration.' },
  { id: 'c8-mat-ex', stage: 'Class 8', subject: 'Maths', title: 'NCERT Exemplar — Class 8 Maths', author: 'NCERT', tier: 'core', priority: 1, why: 'Must-have problem depth.' },
  { id: 'c8-mat-fnd', stage: 'Class 8', subject: 'Maths', title: 'Pearson IIT Foundation — Class 8 Maths', author: 'Pearson', tier: 'deep', priority: 2, why: 'Optional early bridge to Class 9–11 rigor.' },

  // ============ CLASS 9 ============
  { id: 'c9-sci-ncert', stage: 'Class 9', subject: 'Science', title: 'NCERT Science', author: 'NCERT', tier: 'core', priority: 1, why: 'Motion, laws, atoms, tissues — critical base.' },
  { id: 'c9-sci-ex', stage: 'Class 9', subject: 'Science', title: 'NCERT Exemplar — Class 9 Science', author: 'NCERT', tier: 'core', priority: 1, why: 'Conceptual traps directly feeding Class 11.' },
  { id: 'c9-phy-fnd', stage: 'Class 9', subject: 'Physics', title: 'Foundation Science: Physics (Class 9)', author: 'H.C. Verma', tier: 'reference', priority: 1, why: 'Unmatched first-principles physics clarity.' },
  { id: 'c9-chem-ls', stage: 'Class 9', subject: 'Chemistry', title: 'Chemistry for Class 9', author: 'Lakhmir Singh & Manjit Kaur', tier: 'reference', priority: 1, why: 'Gentle expansion on atoms, moles, bonding.' },
  { id: 'c9-mat-ncert', stage: 'Class 9', subject: 'Maths', title: 'NCERT Mathematics', author: 'NCERT', tier: 'core', priority: 1, why: 'Coordinate geometry, Euclid, polynomials.' },
  { id: 'c9-mat-ex', stage: 'Class 9', subject: 'Maths', title: 'NCERT Exemplar — Class 9 Maths', author: 'NCERT', tier: 'core', priority: 1, why: 'High-signal proof & reasoning problems.' },
  { id: 'c9-mat-rd', stage: 'Class 9', subject: 'Maths', title: 'R.D. Sharma — Class 9 Maths', author: 'R.D. Sharma', tier: 'reference', priority: 2, why: 'Complete geometry & algebra drill.' },

  // ============ CLASS 10 ============
  { id: 'c10-sci-ncert', stage: 'Class 10', subject: 'Science', title: 'NCERT Science', author: 'NCERT', tier: 'core', priority: 1, why: 'Core spine (incl. Carbon, Electricity, Optics, Life).' },
  { id: 'c10-sci-ex', stage: 'Class 10', subject: 'Science', title: 'NCERT Exemplar — Class 10 Science', author: 'NCERT', tier: 'core', priority: 1, why: 'Best HOTS & X→Y→Z chemistry chains.' },
  { id: 'c10-phy-fnd', stage: 'Class 10', subject: 'Physics', title: 'Foundation Science: Physics (Class 10)', author: 'H.C. Verma', tier: 'reference', priority: 1, why: 'Crisp physics mechanisms & optics/electricity.' },
  { id: 'c10-chem-ls', stage: 'Class 10', subject: 'Chemistry', title: 'Chemistry for Class 10', author: 'Lakhmir Singh & Manjit Kaur', tier: 'reference', priority: 1, why: 'Full expanded Carbon & Reactions treatment.' },
  { id: 'c10-chem-fnd', stage: 'Class 10', subject: 'Chemistry', title: 'Pearson IIT Foundation — Class 10 Chemistry', author: 'Pearson', tier: 'deep', priority: 2, why: 'Smooth bridge to JEE organic/bonding.' },
  { id: 'c10-mat-ncert', stage: 'Class 10', subject: 'Maths', title: 'NCERT Mathematics', author: 'NCERT', tier: 'core', priority: 1, why: 'Trig, quadratics, AP, coordinate geometry.' },
  { id: 'c10-mat-ex', stage: 'Class 10', subject: 'Maths', title: 'NCERT Exemplar — Class 10 Maths', author: 'NCERT', tier: 'core', priority: 1, why: 'Core proof & problem depth.' },
  { id: 'c10-mat-rd', stage: 'Class 10', subject: 'Maths', title: 'R.D. Sharma — Class 10 Maths', author: 'R.D. Sharma', tier: 'reference', priority: 2, why: 'Exhaustive worked example bank.' },

  // ============ CLASS 11 ============
  { id: 'c11-phy-ncert', stage: 'Class 11', subject: 'Physics', title: 'NCERT Physics Part I & II', author: 'NCERT', tier: 'core', priority: 1, why: 'Exact syllabus spine & derivations.' },
  { id: 'c11-phy-hcv', stage: 'Class 11', subject: 'Physics', title: 'Concepts of Physics Vol. 1', author: 'H.C. Verma', tier: 'reference', priority: 1, why: 'Gold standard for intuition + numericals.' },
  { id: 'c11-phy-ex', stage: 'Class 11', subject: 'Physics', title: 'NCERT Exemplar — Class 11 Physics', author: 'NCERT', tier: 'core', priority: 1, why: 'Multi-concept traps & assertion-reason.' },
  { id: 'c11-phy-iro', stage: 'Class 11', subject: 'Physics', title: 'Problems in General Physics (selected)', author: 'I.E. Irodov', tier: 'deep', priority: 2, why: 'Optional deep IAT/JEE Advanced challenge.' },
  { id: 'c11-chem-ncert', stage: 'Class 11', subject: 'Chemistry', title: 'NCERT Chemistry Part I & II', author: 'NCERT', tier: 'core', priority: 1, why: 'Non-negotiable core for all exams.' },
  { id: 'c11-chem-ex', stage: 'Class 11', subject: 'Chemistry', title: 'NCERT Exemplar — Class 11 Chemistry', author: 'NCERT', tier: 'core', priority: 1, why: 'High-signal conceptual MCQs.' },
  { id: 'c11-chem-clay', stage: 'Class 11', subject: 'Chemistry', title: 'Organic Chemistry (Ch 1–4, GOC)', author: 'Jonathan Clayden', tier: 'deep', priority: 2, why: 'Best first-principles organic reasoning.' },
  { id: 'c11-chem-mb', stage: 'Class 11', subject: 'Chemistry', title: 'Organic Chemistry (Ch 1–3, Hydrocarbons)', author: 'Morrison & Boyd', tier: 'deep', priority: 2, why: 'Classic clear mechanistic foundation.' },
  { id: 'c11-bio-ncert', stage: 'Class 11', subject: 'Biology', title: 'NCERT Biology (Class 11)', author: 'NCERT', tier: 'core', priority: 1, why: 'Primary bible for NEET/IAT/Boards.' },
  { id: 'c11-bio-camp', stage: 'Class 11', subject: 'Biology', title: 'Campbell Biology (selected chapters)', author: 'Urry / Reece et al.', tier: 'deep', priority: 2, why: 'Stunning diagrams & true biological *why*.' },
  { id: 'c11-mat-ncert', stage: 'Class 11', subject: 'Maths', title: 'NCERT Mathematics (Class 11)', author: 'NCERT', tier: 'core', priority: 1, why: 'Functions, trig, conics, calculus start.' },
  { id: 'c11-mat-cen', stage: 'Class 11', subject: 'Maths', title: 'Cengage Maths (or R.D. Sharma Class 11)', author: 'G. Tewani / R.D. Sharma', tier: 'reference', priority: 1, why: 'Structured examples + JEE-level ladder.' },

  // ============ CLASS 12 ============
  { id: 'c12-phy-ncert', stage: 'Class 12', subject: 'Physics', title: 'NCERT Physics Part I & II', author: 'NCERT', tier: 'core', priority: 1, why: 'Exact syllabus spine (EM, optics, modern).' },
  { id: 'c12-phy-hcv', stage: 'Class 12', subject: 'Physics', title: 'Concepts of Physics Vol. 2', author: 'H.C. Verma', tier: 'reference', priority: 1, why: 'Essential intuition for fields & waves.' },
  { id: 'c12-phy-ex', stage: 'Class 12', subject: 'Physics', title: 'NCERT Exemplar — Class 12 Physics', author: 'NCERT', tier: 'core', priority: 1, why: 'Crucial tricky graph & theory questions.' },
  { id: 'c12-chem-ncert', stage: 'Class 12', subject: 'Chemistry', title: 'NCERT Chemistry Part I & II', author: 'NCERT', tier: 'core', priority: 1, why: 'Mandatory for organic, d/f-block & coordination.' },
  { id: 'c12-chem-ex', stage: 'Class 12', subject: 'Chemistry', title: 'NCERT Exemplar — Class 12 Chemistry', author: 'NCERT', tier: 'core', priority: 1, why: 'High-yield organic & physical problems.' },
  { id: 'c12-chem-jd', stage: 'Class 12', subject: 'Chemistry', title: 'Concise Inorganic Chemistry (adapted)', author: 'J.D. Lee (Sudarsan Guha)', tier: 'deep', priority: 2, why: 'Clear bonding & coordination logic.' },
  { id: 'c12-bio-ncert', stage: 'Class 12', subject: 'Biology', title: 'NCERT Biology (Class 12)', author: 'NCERT', tier: 'core', priority: 1, why: 'Genetics, biotech, ecology bible.' },
  { id: 'c12-bio-ex', stage: 'Class 12', subject: 'Biology', title: 'NCERT Exemplar — Class 12 Biology', author: 'NCERT', tier: 'core', priority: 1, why: 'Reasoning & experimental design checks.' },
  { id: 'c12-mat-ncert', stage: 'Class 12', subject: 'Maths', title: 'NCERT Mathematics Part I & II', author: 'NCERT', tier: 'core', priority: 1, why: 'Calculus, vectors, 3D, probability.' },
  { id: 'c12-mat-cen', stage: 'Class 12', subject: 'Maths', title: 'Cengage Maths (or R.D. Sharma Class 12)', author: 'G. Tewani / R.D. Sharma', tier: 'reference', priority: 1, why: 'Deep calculus & problem bank.' },
];

const STAGES = ['All', 'Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10', 'Class 11', 'Class 12'];
const STORAGE_KEY = 'ncert-atlas-books-v1';

interface SavedBookState {
  done: Record<string, boolean>;
  paths: Record<string, string>;
}

function loadState(): SavedBookState {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{"done":{},"paths":{}}');
  } catch {
    return { done: {}, paths: {} };
  }
}

export function ReferenceBooksView() {
  const [stage, setStage] = useState('All');
  const [statusFilter, setStatusFilter] = useState<'all' | 'needed' | 'provided'>('all');
  const [state, setState] = useState<SavedBookState>(loadState);
  const [copied, setCopied] = useState(false);

  const persist = (next: SavedBookState) => {
    setState(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  };

  const toggleDone = (id: string) => {
    persist({ ...state, done: { ...state.done, [id]: !state.done[id] } });
  };

  const setPath = (id: string, val: string) => {
    persist({ ...state, paths: { ...state.paths, [id]: val } });
  };

  const filtered = useMemo(
    () =>
      BOOKS.filter((b) => {
        const sOk = stage === 'All' || b.stage === stage;
        const isDone = !!state.done[b.id];
        const stOk = statusFilter === 'all' || (statusFilter === 'provided' ? isDone : !isDone);
        return sOk && stOk;
      }),
    [stage, statusFilter, state.done]
  );

  const doneCount = BOOKS.filter((b) => state.done[b.id]).length;
  const pct = Math.round((doneCount / BOOKS.length) * 100);

  const copyList = () => {
    const lines = BOOKS.map((b) => {
      const mark = state.done[b.id] ? '[x]' : '[ ]';
      const path = state.paths[b.id] ? ` → ${state.paths[b.id]}` : '';
      return `${mark} ${b.stage} · ${b.subject} · ${b.title} (${b.author})${path}`;
    });
    navigator.clipboard.writeText(lines.join('\n'));
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const tierBadge = (t: Tier) =>
    t === 'core'
      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
      : t === 'reference'
      ? 'bg-blue-50 text-blue-700 border-blue-200'
      : 'bg-violet-50 text-violet-700 border-violet-200';

  return (
    <div className="max-w-6xl mx-auto px-5 py-7 space-y-5">
      {/* Header */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex flex-wrap justify-between items-center gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-blue-700">
            <BookOpen size={13} /> Reference Library Tracker (Class 6 → 12)
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 mt-1">Reference Books Checklist</h1>
          <p className="text-xs text-slate-500 mt-1 max-w-2xl">
            Check off each PDF as you gather it and optionally paste its local folder/file path. Saved right in your browser (`localStorage`). Start with <strong>Priority 1 Core + Reference</strong> for your active chapter!
          </p>
        </div>
        <div className="text-right space-y-1.5">
          <div className="text-2xl font-extrabold text-slate-900">{doneCount} / {BOOKS.length}</div>
          <div className="w-40 h-2 rounded-full bg-slate-100 overflow-hidden ml-auto">
            <div className="h-full bg-emerald-600 rounded-full transition-all" style={{ width: `${pct}%` }} />
          </div>
          <button onClick={copyList} className="inline-flex items-center gap-1.5 text-[11px] font-bold text-slate-700 border border-slate-200 rounded-lg px-2.5 py-1 hover:bg-slate-50">
            <Copy size={12} /> {copied ? 'Copied Markdown!' : 'Copy Checklist'}
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {STAGES.map((st) => (
            <button
              key={st}
              onClick={() => setStage(st)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                stage === st ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
        <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 text-xs font-semibold">
          {(['all', 'needed', 'provided'] as const).map((k) => (
            <button
              key={k}
              onClick={() => setStatusFilter(k)}
              className={`px-2.5 py-1 rounded-md capitalize ${
                statusFilter === k ? 'bg-blue-600 text-white' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              {k}
            </button>
          ))}
        </div>
      </div>

      {/* List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {filtered.map((b) => {
          const isDone = !!state.done[b.id];
          return (
            <div
              key={b.id}
              className={`rounded-xl border p-4 bg-white shadow-sm transition ${
                isDone ? 'border-emerald-300 bg-emerald-50/30' : 'border-slate-200'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <button onClick={() => toggleDone(b.id)} className="flex items-start gap-2.5 text-left min-w-0">
                  <span className="mt-0.5 shrink-0">
                    {isDone ? <CheckCircle2 size={18} className="text-emerald-600" /> : <Circle size={18} className="text-slate-300" />}
                  </span>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      <span>{b.stage}</span>
                      <span>·</span>
                      <span>{b.subject}</span>
                      <span className={`px-1.5 py-0.5 rounded border ${tierBadge(b.tier)}`}>
                        {b.tier}
                      </span>
                    </div>
                    <div className={`text-sm font-bold mt-0.5 ${isDone ? 'line-through text-slate-400' : 'text-slate-900'}`}>
                      {b.title}
                    </div>
                    <div className="text-[11px] text-slate-500">{b.author} — {b.why}</div>
                  </div>
                </button>
              </div>
              <input
                type="text"
                value={state.paths[b.id] || ''}
                onChange={(e) => setPath(b.id, e.target.value)}
                placeholder="Optional: paste local PDF path or Drive link…"
                className="mt-2.5 w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-[11px] text-slate-700 outline-none focus:border-blue-400 focus:bg-white"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
