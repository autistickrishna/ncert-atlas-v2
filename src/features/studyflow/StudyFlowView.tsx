import { useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, PenTool, AlertTriangle } from 'lucide-react';
import { MagnetLab } from '../../components/visualizers/MagnetLab';
import { CarbonChainLab, CovalentDotLab } from '../../components/visualizers/CarbonLab';
import { useAtlasStore } from '../../store/useAtlasStore';

type ChapterKey = 'magnets' | 'carbon';
type BlockKey = 'block1' | 'block2' | 'block3';

interface FlowPage {
  step: string;
  title: string;
  model?: string;
  read: string[];
  visual?: 'magnet' | 'covalent' | 'chain';
  worthNoting: string[];
  realWorld?: string;
}

interface FlowCheck {
  id: string;
  q: string;
  options: string[];
  correct: number;
  why: string;
  trapLabel: string;
}

interface FlowChapter {
  key: ChapterKey;
  badge: string;
  title: string;
  refPath: string;
  thinkingModel: string;
  pages: FlowPage[];
  checks: FlowCheck[];
  sheetTitle: string;
  sheetBoxes: { head: string; color: string; lines: string[] }[];
}

const CHAPTERS: Record<ChapterKey, FlowChapter> = {
  magnets: {
    key: 'magnets',
    badge: 'Class 6 · Science · Ch 4',
    title: 'Exploring Magnets',
    refPath: '02-Class-06/Science/Ch04-Exploring-Magnets.md',
    thinkingModel: 'Observation & Sure-Test Logic (Eliminating False Positives)',
    pages: [
      {
        step: '1A–1B · Root & Tension',
        title: 'Why Some Things Stick and Others Don’t',
        model: 'Observation First',
        read: [
          'Imagine dropping steel sewing needles into a tray mixed with sand, wooden toothpicks, and plastic beads. Picking them out by hand is slow — yet sweeping a bar magnet over the tray lifts ONLY the needles cleanly.',
          'The quiet mistake beginners make is assuming “all shiny metals are magnetic.” Test aluminum foil, a copper wire, or a silver spoon — a magnet completely ignores them!',
        ],
        worthNoting: [
          'Magnetic materials: ONLY iron (Fe), nickel (Ni), and cobalt (Co) (plus steels made from iron).',
          'Non-magnetic: wood, plastic, glass, rubber, copper, aluminum, gold, silver.',
        ],
        realWorld: 'Try at desk (2 min): Test a fridge magnet on a steel spoon, aluminum foil, and a coin.',
      },
      {
        step: '1C–1D · Poles',
        title: 'Where Does a Magnet Actually Pull Hardest?',
        read: [
          'Dip a bar magnet into a dish of iron filings and pull it out. Notice the filings do NOT spread evenly — huge clumps stick to the two ends, and almost nothing clings to the middle.',
          'Every magnet has two poles: North (N) and South (S). Even if you snap a bar magnet cleanly in half, you do NOT get a lone North pole — each half instantly becomes a full miniature magnet with its own N and S!',
        ],
        worthNoting: [
          'Magnetic strength is strongest at the two ends (poles: N & S), weakest in the middle.',
          'Poles ALWAYS exist in pairs — breaking a magnet creates two smaller N–S magnets.',
        ],
      },
      {
        step: '1E · The Sure Test',
        title: 'Why Only Repulsion Proves a Magnet',
        model: 'Eliminating False Positives',
        visual: 'magnet',
        read: [
          'Suppose someone hands you two identical gray metal bars and asks: “Are BOTH of these magnets, or is one just plain iron?”',
          'If you see them attract, you STILL don’t know — because a magnet pulls both an opposite pole AND plain iron! Flip one end around: if they push apart (repel), BOTH bars are guaranteed to be magnets.',
        ],
        worthNoting: [
          'Like poles repel (N↔N, S↔S) · Unlike poles attract (N↔S).',
          '★ SURE TEST: Repulsion (NOT attraction) is the only sure test of magnetism.',
        ],
      },
      {
        step: '1F–1G · Directions & Care',
        title: 'Compasses, Barriers & Keeping Magnets Safe',
        read: [
          'Suspend a bar magnet freely by a thread so it can spin without touching anything. Once it settles, one end always points toward geographic North (its North-seeking pole) and the other toward South — because Earth itself behaves like a giant magnet.',
          'Magnetism also passes cleanly right through non-magnetic barriers like paper, glass, plastic, and water — that is why a magnetic needle still spins inside a glass compass case.',
          'Where this grows next: Class 7–10 Electricity & Magnetism (electromagnets & Oersted’s discovery) → Class 12 Moving Charges & Magnetism.',
        ],
        worthNoting: [
          'Freely suspended magnet always aligns North–South → foundation of the compass.',
          'Magnetism passes through non-magnetic barriers (paper, plastic, glass, water).',
          'Keep safe: don’t heat, hammer, or drop; store bar magnets in pairs with unlike poles side by side & wooden spacer.',
        ],
      },
    ],
    checks: [
      {
        id: 'mag-c1',
        q: 'Bar A attracts one end of Bar B. What can you conclude for sure?',
        options: [
          'Both A and B must be magnets.',
          'At least one is a magnet — the other could just be plain iron.',
          'Neither is a magnet.',
        ],
        correct: 1,
        why: 'A magnet attracts both an opposite pole AND plain iron. Only repulsion proves both are magnets!',
        trapLabel: 'Confusing attraction with proof of a magnet',
      },
      {
        id: 'mag-c2',
        q: 'You break a bar magnet straight through its middle. What do you get?',
        options: [
          'One separate North piece and one separate South piece.',
          'Two smaller complete magnets, each with its own N and S pole.',
          'Two pieces that lose all magnetism.',
        ],
        correct: 1,
        why: 'Magnetic poles always exist in N–S pairs — isolated monopoles do not exist.',
        trapLabel: 'Thinking breaking a magnet separates N and S',
      },
      {
        id: 'mag-c3',
        q: 'Which set contains ONLY magnetic materials?',
        options: [
          'Copper, Aluminum, Iron',
          'Iron, Nickel, Cobalt',
          'Steel, Silver, Glass',
        ],
        correct: 1,
        why: 'Only iron, nickel, and cobalt are magnetic. Copper, aluminum, and silver are shiny metals, NOT magnetic!',
        trapLabel: 'Assuming all shiny metals are magnetic',
      },
    ],
    sheetTitle: 'Ch 4 · Exploring Magnets (Compact Sheet)',
    sheetBoxes: [
      { head: '1. Materials', color: 'border-blue-700 bg-blue-50/50', lines: ['Magnetic: Fe, Ni, Co (+ steel)', 'Non-magnetic: wood, plastic, glass, Cu, Al, Ag'] },
      { head: '2. Poles & Pairs', color: 'border-violet-700 bg-violet-50/50', lines: ['Pull strongest at ends (N & S), weak in middle', 'Break a magnet → 2 smaller N–S magnets'] },
      { head: '3. ★ The Sure Test', color: 'border-rose-700 bg-rose-50/50', lines: ['N↔N / S↔S repel · N↔S attract', 'Only REPULSION proves both are magnets!'] },
      { head: '4. Compass & Care', color: 'border-emerald-700 bg-emerald-50/50', lines: ['Suspended magnet aligns N–S', 'Passes through paper/glass/water', 'Avoid heat/drops · store in unlike-pole pairs'] },
    ],
  },

  carbon: {
    key: 'carbon',
    badge: 'Class 10 · Science · Ch 4',
    title: 'Carbon and its Compounds',
    refPath: '06-Class-10/Science/Ch04-Carbon-and-its-Compounds.md',
    thinkingModel: 'Energy Feasibility & Structure → Property → Exception',
    pages: [
      {
        step: '1A–1B · Root & Tension',
        title: 'Why Carbon Refuses to Form Ionic Bonds',
        model: 'First Principles (Energy Problem)',
        read: [
          'Remember Class 9 electron shells: Carbon has atomic number 6, so its shells are 2, 4. To reach a stable noble-gas shell (like Neon 2,8 or Helium 2), it would need to either gain 4 electrons or lose 4 electrons.',
          'Gain 4 → C⁴⁻: Carbon’s tiny nucleus of 6 protons struggles to hold 10 electrons tightly. Lose 4 → C⁴⁺: ripping away 4 electrons costs huge energy. Neither path works!',
          'So Carbon takes the only smart exit left: SHARING its 4 outer electrons with other atoms.',
        ],
        worthNoting: [
          'Carbon (Z = 6) → config (2, 4). Cannot form C⁴⁺ or C⁴⁻ energetically.',
          'Solution: shares electrons → COVALENT bonding.',
        ],
      },
      {
        step: '1C–1D · Covalent Sharing',
        title: 'Single, Double & Triple Shared Pairs',
        visual: 'covalent',
        read: [
          'Every shared pair of electrons counts toward BOTH atoms at once—like two people sharing an umbrella so both stay dry.',
          '1 shared pair = single bond (—), 2 pairs = double bond (=), 3 pairs = triple bond (≡). Because covalent molecules have strong bonds INSIDE but weak forces BETWEEN molecules, they have low melting/boiling points and don’t conduct electricity (no free ions!).',
        ],
        worthNoting: [
          'Covalent = shared pair. 1 pair (—), 2 pairs (=), 3 pairs (≡).',
          'Properties: low m.p./b.p. (weak intermolecular forces), poor conductors (no free ions).',
        ],
      },
      {
        step: '1E · Why Millions of Compounds?',
        title: 'Tetravalency, Catenation & Homologous Series',
        model: 'Structure → Naming Rule',
        visual: 'chain',
        read: [
          'No other element forms millions of stable compounds like Carbon. Two superpowers combine: (1) Tetravalency (4 bonds at once in 3D directions) and (2) Catenation (Carbon bonds strongly to itself into long straight, branched, or ringed chains—because the C atom is small and C–C bonds are strong).',
          'To name any chain without memorizing a million names, chemists use a 3-part LEGO formula: Root (number of C: meth/eth/prop/but) + Bond (-ane/-ene/-yne) + Functional Group suffix (-ol, -al, -oic acid).',
        ],
        worthNoting: [
          'Two superpowers: Tetravalency (4 bonds) + Catenation (strong C–C self-linking).',
          'Homologous series: neighbors differ by —CH₂— (+14 u) → same chemical properties, smooth physical trend.',
        ],
      },
      {
        step: '1F–1G · Contrasts & Micelles',
        title: 'Flames, Reactions & Why Soap Fails in Hard Water',
        read: [
          'Saturated hydrocarbons (single bonds, e.g., LPG/methane) burn with a clean blue flame in plenty of air. Unsaturated ones (double/triple bonds) have a higher carbon ratio and often burn with a yellow, sooty flame.',
          'Soap molecules have TWO opposite ends: a water-loving ionic head (hydrophilic) and an oil-loving carbon tail (hydrophobic). In water they cluster around grease droplets into spheres called micelles, trapping oil inside so water washes it away.',
          'Trap: In hard water (Ca²⁺/Mg²⁺ ions), soap forms insoluble scum instead of lather. Detergents use different ionic heads that stay soluble even in hard water!',
          'Where this grows next: Class 11 Ch 12 (GOC & IUPAC) → Class 12 Organic Reaction Mechanisms (SN1/SN2/E1/E2).',
        ],
        worthNoting: [
          'Saturated (—) → clean blue flame · Unsaturated (=, ≡) → yellow sooty flame.',
          '4 key reactions: Combustion · Oxidation (ethanol → ethanoic acid) · Addition (Ni catalyst) · Substitution (sunlight).',
          'Soap micelle: hydrophilic head out, hydrophobic tail into oil. Hard water (Ca²⁺/Mg²⁺) → scum (detergents don’t!).',
        ],
      },
    ],
    checks: [
      {
        id: 'car-c1',
        q: 'Why does Carbon form covalent bonds instead of ionic C⁴⁺ or C⁴⁻?',
        options: [
          'Because Carbon is a shiny metal.',
          'Gaining 4e⁻ makes 6 protons hold 10e⁻; losing 4e⁻ takes too much energy.',
          'Because Carbon already has a full outer shell.',
        ],
        correct: 1,
        why: 'Both C⁴⁻ (unstable nucleus-electron ratio) and C⁴⁺ (massive ionization energy) are energetically blocked — sharing solves both.',
        trapLabel: 'Forgetting the energy reason behind covalent bonding',
      },
      {
        id: 'car-c2',
        q: 'What separates consecutive members of a homologous series (e.g., ethane → propane)?',
        options: ['One oxygen atom (+16 u)', 'A —CH₂— unit (+14 u)', 'Two hydrogen atoms (+2 u)'],
        correct: 1,
        why: 'Every step up a homologous series adds 1 Carbon (12 u) + 2 Hydrogens (2 u) = —CH₂— (+14 u).',
        trapLabel: 'Mixing up homologous series difference (+14 u)',
      },
      {
        id: 'car-c3',
        q: 'Why doesn’t soap lather well in hard water?',
        options: [
          'Hard water destroys carbon-carbon bonds.',
          'Soap reacts with Ca²⁺ and Mg²⁺ ions to form insoluble scum.',
          'Soap micelles cannot form above 20°C.',
        ],
        correct: 1,
        why: 'Calcium and magnesium salts of soap are insoluble (scum). Detergents avoid this with sulfonate/ammonium heads.',
        trapLabel: 'Forgetting Ca²⁺/Mg²⁺ scum formation in hard water',
      },
    ],
    sheetTitle: 'Ch 4 · Carbon & its Compounds (Compact Sheet)',
    sheetBoxes: [
      { head: '1. Bonding', color: 'border-amber-700 bg-amber-50/50', lines: ['C (2,4): no C⁴⁺/C⁴⁻ → covalent sharing', 'Low m.p./b.p. · poor conductor (no free ions)'] },
      { head: '2. Superpowers & Series', color: 'border-blue-700 bg-blue-50/50', lines: ['Tetravalency + Catenation (strong C–C)', 'Homologous step: —CH₂— (+14 u)'] },
      { head: '3. Naming & Groups', color: 'border-violet-700 bg-violet-50/50', lines: ['1 meth · 2 eth · 3 prop · 4 but + ane/ene/yne', '-OH (-ol) · -CHO (-al) · -COOH (-oic acid)'] },
      { head: '4. Reactions & Soap', color: 'border-emerald-700 bg-emerald-50/50', lines: ['Combustion, Oxidation, Addition (Ni), Substitution', 'Soap micelle traps grease; hard water → scum'] },
    ],
  },
};

interface Props {
  onOpenRefPath: (path: string) => void;
}

export function StudyFlowView({ onOpenRefPath }: Props) {
  const [chKey, setChKey] = useState<ChapterKey>('magnets');
  const [block, setBlock] = useState<BlockKey>('block1');
  const [pageIdx, setPageIdx] = useState(0);
  const [picked, setPicked] = useState<Record<string, number>>({});
  const { flaggedTraps, toggleTrap } = useAtlasStore();

  const ch = CHAPTERS[chKey];
  const page = ch.pages[pageIdx];

  const switchChapter = (k: ChapterKey) => {
    setChKey(k);
    setBlock('block1');
    setPageIdx(0);
  };

  return (
    <div className="min-h-[calc(100vh-56px)] bg-[#f4f5f7] px-4 py-6">
      <div className="max-w-3xl mx-auto space-y-4">
        {/* Quiet top switcher — anti-dashboard! */}
        <div className="no-print flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 text-xs font-semibold shadow-sm">
            <button
              onClick={() => switchChapter('magnets')}
              className={`px-3 py-1.5 rounded-md transition ${chKey === 'magnets' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              Class 6 · Magnets
            </button>
            <button
              onClick={() => switchChapter('carbon')}
              className={`px-3 py-1.5 rounded-md transition ${chKey === 'carbon' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              Class 10 · Carbon
            </button>
          </div>

          <button
            onClick={() => onOpenRefPath(ch.refPath)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:underline"
          >
            <BookOpen size={13} /> Open full reference ↗
          </button>
        </div>

        {/* Calm 3-Block Step Bar */}
        <div className="no-print flex gap-1.5 text-xs font-semibold">
          {[
            { id: 'block1', label: `1. Understand (${ch.pages.length} pages)` },
            { id: 'block2', label: `2. Commit & Test (${ch.checks.length})` },
            { id: 'block3', label: '3. Finished Notes Sheet' },
          ].map((b) => (
            <button
              key={b.id}
              onClick={() => setBlock(b.id as BlockKey)}
              className={`flex-1 py-2 px-3 rounded-lg border transition ${
                block === b.id
                  ? 'bg-white border-slate-900 text-slate-900 shadow-sm'
                  : 'bg-slate-200/50 border-transparent text-slate-500 hover:bg-white/70'
              }`}
            >
              {b.label}
            </button>
          ))}
        </div>

        {/* ============ BLOCK 1: PAGED A4 STUDY ============ */}
        {block === 'block1' && (
          <article className="bg-white border border-slate-200 rounded-md shadow-md px-7 sm:px-12 py-9 space-y-5">
            <div className="flex flex-wrap justify-between items-baseline gap-2 border-b border-slate-200 pb-3 text-[11px] uppercase tracking-wider text-slate-500 font-semibold">
              <span>{ch.badge} · {ch.title}</span>
              <span>Page {pageIdx + 1} of {ch.pages.length}</span>
            </div>

            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-blue-700 mb-1">
                {page.step}{page.model ? ` · Thinking Model: ${page.model}` : ''}
              </div>
              <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">{page.title}</h1>
            </div>

            {/* Read & Think (quiet prose) */}
            <div className="space-y-3 text-[15px] leading-relaxed text-slate-700 font-serif">
              {page.read.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            {/* Topic-matched visual */}
            {page.visual === 'magnet' && <MagnetLab />}
            {page.visual === 'covalent' && <CovalentDotLab />}
            {page.visual === 'chain' && <CarbonChainLab />}

            {/* Real-world off-screen cue */}
            {page.realWorld && (
              <div className="rounded-lg border border-emerald-200 bg-emerald-50/60 px-4 py-2.5 text-xs text-emerald-900">
                <strong>Off-screen prompt:</strong> {page.realWorld}
              </div>
            )}

            {/* ✍️ Worth Noting Anchor Box */}
            <div className="rounded-lg border-2 border-amber-300 bg-amber-50/50 px-5 py-3.5 space-y-1.5">
              <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-amber-800">
                <PenTool size={12} /> Worth Noting on Paper
              </div>
              <ul className="space-y-1 text-sm text-slate-900 list-disc pl-5">
                {page.worthNoting.map((line, i) => (
                  <li key={i}>{line}</li>
                ))}
              </ul>
            </div>

            {/* Page Nav */}
            <div className="pt-4 border-t border-slate-200 flex justify-between items-center text-xs font-semibold">
              <button
                disabled={pageIdx === 0}
                onClick={() => setPageIdx((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-slate-700 disabled:opacity-35"
              >
                <ArrowLeft size={13} /> Previous Page
              </button>
              {pageIdx < ch.pages.length - 1 ? (
                <button
                  onClick={() => setPageIdx((i) => i + 1)}
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg bg-slate-900 text-white hover:bg-slate-800"
                >
                  Next Page <ArrowRight size={13} />
                </button>
              ) : (
                <button
                  onClick={() => setBlock('block2')}
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg bg-blue-700 text-white hover:bg-blue-800"
                >
                  Go to Block 2 · Test <ArrowRight size={13} />
                </button>
              )}
            </div>
          </article>
        )}

        {/* ============ BLOCK 2: COMMIT FIRST & TEST ============ */}
        {block === 'block2' && (
          <div className="bg-white border border-slate-200 rounded-md shadow-md px-7 sm:px-10 py-8 space-y-5">
            <div className="border-b border-slate-200 pb-3">
              <div className="text-[11px] font-bold uppercase tracking-wider text-blue-700">Block 2 · Commit First, Reveal Second</div>
              <h2 className="text-xl font-extrabold text-slate-900 mt-0.5">{ch.title} — Check Your Thinking</h2>
              <p className="text-xs text-slate-500 mt-1">Pick an answer before reading the explanation. Any miss can be flagged onto your Finished Notes Sheet.</p>
            </div>

            <div className="space-y-4">
              {ch.checks.map((ck) => {
                const chosen = picked[ck.id];
                const answered = chosen !== undefined;
                const isCorrect = chosen === ck.correct;
                const flagged = flaggedTraps.includes(ck.id);
                return (
                  <div key={ck.id} className="rounded-xl border border-slate-200 p-4 space-y-2.5 bg-slate-50/40">
                    <div className="text-sm font-bold text-slate-900">{ck.q}</div>
                    <div className="space-y-1.5">
                      {ck.options.map((opt, oi) => {
                        let cls = 'border-slate-200 bg-white text-slate-700 hover:border-blue-400';
                        if (answered && oi === ck.correct) cls = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold';
                        else if (answered && oi === chosen && !isCorrect) cls = 'border-rose-400 bg-rose-50 text-rose-900';
                        return (
                          <button
                            key={oi}
                            onClick={() => setPicked((p) => ({ ...p, [ck.id]: oi }))}
                            className={`w-full text-left px-3 py-2 rounded-lg border text-xs transition ${cls}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {answered && (
                      <div className="pt-2 border-t border-dashed border-slate-200 flex flex-wrap justify-between items-start gap-2 text-xs">
                        <span className={isCorrect ? 'text-emerald-800' : 'text-rose-800'}>
                          <strong>{isCorrect ? 'Right:' : 'Watch out:'}</strong> {ck.why}
                        </span>
                        <button
                          onClick={() => toggleTrap(ck.id)}
                          className={`shrink-0 px-2.5 py-1 rounded-md border text-[11px] font-bold ${
                            flagged ? 'bg-amber-600 text-white border-amber-600' : 'bg-white text-amber-800 border-amber-300'
                          }`}
                        >
                          {flagged ? 'Added to Sheet ★' : '+ Flag Trap'}
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="pt-3 flex justify-between text-xs font-semibold">
              <button onClick={() => setBlock('block1')} className="px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-slate-700">
                ← Back to Pages
              </button>
              <button onClick={() => setBlock('block3')} className="px-3.5 py-2 rounded-lg bg-slate-900 text-white">
                Open Finished Notes Sheet →
              </button>
            </div>
          </div>
        )}

        {/* ============ BLOCK 3: FINISHED COMPACT PAPER SHEET ============ */}
        {block === 'block3' && (
          <div className="space-y-3">
            <div className="dot-paper bg-white border border-slate-300 rounded-md shadow-md px-8 sm:px-11 py-9 space-y-5">
              <div className="flex flex-wrap justify-between items-baseline gap-2 border-b-2 border-slate-900 pb-2">
                <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">{ch.sheetTitle}</h2>
                <span className="text-[11px] font-semibold text-slate-500">{ch.thinkingModel}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {ch.sheetBoxes.map((b) => (
                  <div key={b.head} className={`rounded-lg border-2 p-3.5 space-y-1 ${b.color}`}>
                    <div className="text-xs font-extrabold text-slate-900">{b.head}</div>
                    <ul className="space-y-1 text-xs text-slate-800 list-disc pl-4">
                      {b.lines.map((l, i) => <li key={i}>{l}</li>)}
                    </ul>
                  </div>
                ))}
              </div>

              {ch.checks.some((c) => flaggedTraps.includes(c.id)) && (
                <div className="rounded-lg border-2 border-dashed border-amber-600 bg-amber-50 p-3.5 space-y-1">
                  <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-amber-800">
                    <AlertTriangle size={12} /> My Flagged Traps
                  </div>
                  <ul className="text-xs text-amber-950 space-y-1">
                    {ch.checks.filter((c) => flaggedTraps.includes(c.id)).map((c) => (
                      <li key={c.id} className="flex items-start gap-1.5">
                        <CheckCircle2 size={13} className="mt-0.5 shrink-0 text-amber-700" />
                        <span><strong>{c.trapLabel}:</strong> {c.why}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="pt-3 border-t border-dashed border-slate-300 flex justify-between text-[11px] text-slate-500">
                <span>Compact paper-ready sheet · revise directly here or jot onto blank paper</span>
                <button onClick={() => window.print()} className="no-print font-bold text-blue-700 hover:underline">
                  Print Sheet
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
