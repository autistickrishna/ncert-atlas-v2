import { useState } from 'react';

type BondMol = 'H2' | 'O2' | 'N2' | 'CH4';
type FuncGroup = 'none' | 'OH' | 'CHO' | 'COOH';

const ROOTS = ['', 'meth', 'eth', 'prop', 'but'];

const MOL_INFO: Record<BondMol, { title: string; pairs: string; formula: string; note: string }> = {
  H2: { title: 'Hydrogen (H₂)', pairs: '1 shared pair → single bond', formula: 'H — H', note: 'Each H has 1e⁻ and shares 1 more to feel like Helium (2e⁻).' },
  O2: { title: 'Oxygen (O₂)', pairs: '2 shared pairs → double bond', formula: 'O = O', note: 'Each O has 6 valence e⁻ and shares 2 pairs to complete its octet (8e⁻).' },
  N2: { title: 'Nitrogen (N₂)', pairs: '3 shared pairs → triple bond', formula: 'N ≡ N', note: 'Each N has 5 valence e⁻ and shares 3 pairs to reach 8e⁻ — super strong bond!' },
  CH4: { title: 'Methane (CH₄)', pairs: '4 single bonds (tetravalent)', formula: 'H–C(H₂)–H', note: 'Carbon (2,4) shares 1e⁻ with each of 4 hydrogens to reach 8e⁻.' },
};

export function CovalentDotLab() {
  const [mol, setMol] = useState<BondMol>('CH4');
  const info = MOL_INFO[mol];

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-xs font-bold text-slate-700">Switch molecule — see how sharing completes outer shells</div>
        <div className="flex gap-1 text-[11px] font-bold">
          {(['H2', 'O2', 'N2', 'CH4'] as BondMol[]).map((m) => (
            <button
              key={m}
              onClick={() => setMol(m)}
              className={`px-2.5 py-1 rounded-md border ${mol === m ? 'bg-amber-600 text-white border-amber-600' : 'bg-white text-slate-700 border-slate-200'}`}
            >
              {m.replace('2', '₂').replace('4', '₄')}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-lg border border-slate-200 bg-white px-5 py-4 text-center space-y-1.5">
        <div className="text-xs font-bold uppercase tracking-wider text-amber-700">{info.title}</div>
        <div className="text-3xl font-mono font-extrabold tracking-widest text-slate-900 py-1">{info.formula}</div>
        <div className="text-xs font-semibold text-blue-700">{info.pairs}</div>
        <div className="text-xs text-slate-500">{info.note}</div>
      </div>
    </div>
  );
}

export function CarbonChainLab() {
  const [n, setN] = useState(2);
  const [bond, setBond] = useState<'ane' | 'ene' | 'yne'>('ane');
  const [fg, setFg] = useState<FuncGroup>('none');

  const safeBond = n === 1 && bond !== 'ane' ? 'ane' : bond;
  const hBase = safeBond === 'ane' ? 2 * n + 2 : safeBond === 'ene' ? 2 * n : 2 * n - 2;
  const formula =
    fg === 'none'
      ? `C${n > 1 ? n : ''}H${hBase}`
      : fg === 'OH'
      ? `C${n > 1 ? n : ''}H${hBase - 1}OH`
      : fg === 'CHO'
      ? `C${n > 1 ? n : ''}H${hBase - 2}O`
      : `C${n > 1 ? n : ''}H${Math.max(1, hBase - 2)}O₂`;

  const root = ROOTS[n];
  const iupac =
    fg === 'none'
      ? `${root}${safeBond}`
      : fg === 'OH'
      ? `${root}anol`
      : fg === 'CHO'
      ? `${root}anal`
      : `${root}anoic acid`;

  const chainStr = Array.from({ length: n }, () => 'C').join(safeBond === 'ane' ? '—' : safeBond === 'ene' ? '=' : '≡') + (fg === 'none' ? '' : fg === 'OH' ? '—OH' : fg === 'CHO' ? '—CHO' : '—COOH');

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
        <label className="font-semibold text-slate-700">
          Carbons: <strong className="text-amber-700">{n} ({root}-)</strong>
          <input type="range" min={1} max={4} value={n} onChange={(e) => setN(Number(e.target.value))} className="mt-1 w-full accent-amber-600" />
        </label>
        <div>
          <div className="font-semibold text-slate-700 mb-1">Bond Type</div>
          <div className="flex gap-1">
            {(['ane', 'ene', 'yne'] as const).map((b) => (
              <button
                key={b}
                disabled={n === 1 && b !== 'ane'}
                onClick={() => setBond(b)}
                className={`flex-1 py-1 rounded border font-semibold text-[11px] ${safeBond === b ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-600 border-slate-200'} ${n === 1 && b !== 'ane' ? 'opacity-35 cursor-not-allowed' : ''}`}
              >
                -{b}
              </button>
            ))}
          </div>
        </div>
        <div>
          <div className="font-semibold text-slate-700 mb-1">Functional Group</div>
          <div className="flex gap-1">
            {(['none', 'OH', 'CHO', 'COOH'] as FuncGroup[]).map((g) => (
              <button
                key={g}
                onClick={() => setFg(g)}
                className={`flex-1 py-1 rounded border font-semibold text-[10.5px] ${fg === g ? 'bg-blue-700 text-white border-blue-700' : 'bg-white text-slate-600 border-slate-200'}`}
              >
                {g === 'none' ? 'Plain' : g}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-center space-y-1">
        <div className="font-mono text-lg font-bold text-slate-800">{chainStr}</div>
        <div className="text-xl font-extrabold text-amber-700 capitalize">{iupac}</div>
        <div className="text-xs text-slate-500">Formula: <strong className="font-mono text-slate-700">{formula}</strong> · Notice each +C adds <strong>CH₂ (+14 u)</strong>!</div>
      </div>
    </div>
  );
}
