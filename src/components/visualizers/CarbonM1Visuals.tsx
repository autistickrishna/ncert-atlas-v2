import { useState } from 'react';

interface CarbonM1VisualProps {
  id: string;
}

type AtomKey = 'C' | 'Na' | 'Cl' | 'Si' | 'Ne';

interface AtomSpec {
  symbol: string;
  name: string;
  z: number;
  neutrons: number;
  shells: number[];
  note: string;
  status: 'share' | 'lose' | 'gain' | 'full';
}

const ATOMS: Record<AtomKey, AtomSpec> = {
  C: {
    symbol: 'C',
    name: 'Carbon',
    z: 6,
    neutrons: 6,
    shells: [2, 4],
    note: '4 valence e⁻ in L shell — exact midpoint! Too hard to lose 4 or gain 4, so it SHARES.',
    status: 'share',
  },
  Na: {
    symbol: 'Na',
    name: 'Sodium',
    z: 11,
    neutrons: 12,
    shells: [2, 8, 1],
    note: '1 lone valence e⁻ sitting far out in M shell — easy to lose to form Na⁺ (2, 8).',
    status: 'lose',
  },
  Cl: {
    symbol: 'Cl',
    name: 'Chlorine',
    z: 17,
    neutrons: 18,
    shells: [2, 8, 7],
    note: '7 valence e⁻ in M shell — just 1 short of 8, pulls an electron to form Cl⁻ (2, 8, 8).',
    status: 'gain',
  },
  Si: {
    symbol: 'Si',
    name: 'Silicon',
    z: 14,
    neutrons: 14,
    shells: [2, 8, 4],
    note: 'Also 4 valence e⁻ like Carbon, but wider M shell → weaker Si–Si bonds.',
    status: 'share',
  },
  Ne: {
    symbol: 'Ne',
    name: 'Neon',
    z: 10,
    neutrons: 10,
    shells: [2, 8],
    note: '8 valence e⁻ — full outer L shell! Already at low energy, rarely reacts.',
    status: 'full',
  },
};

function electronPositions(cx: number, cy: number, r: number, count: number, startAngle = -Math.PI / 2) {
  return Array.from({ length: count }, (_, i) => {
    const a = startAngle + (i * 2 * Math.PI) / count;
    return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
  });
}

function BohrShellVisual() {
  const [atomKey, setAtomKey] = useState<AtomKey>('C');
  const atom = ATOMS[atomKey];
  const shellLabels = ['K', 'L', 'M'];
  const radii = [38, 64, 90];
  const cx = 135;
  const cy = 122;
  const outerIdx = atom.shells.length - 1;
  const valenceColor =
    atom.status === 'full' ? '#059669' : atom.status === 'lose' ? '#2563eb' : atom.status === 'gain' ? '#7c3aed' : '#d97706';

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="text-[10px] font-bold uppercase tracking-wider text-blue-700">Interactive Visual · Bohr Shells &amp; Valence Electrons</div>
          <div className="text-xs text-slate-600">Pick an element to see which electrons sit in the outermost shell</div>
        </div>
        <div className="flex flex-wrap gap-1 text-[11px] font-bold">
          {(['C', 'Na', 'Cl', 'Si', 'Ne'] as AtomKey[]).map((k) => (
            <button
              key={k}
              onClick={() => setAtomKey(k)}
              className={`px-2.5 py-1 rounded-md border transition ${
                atomKey === k ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400'
              }`}
            >
              {k} ({ATOMS[k].shells.join(',')})
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-3">
        {/* Left: Live Bohr Atom SVG */}
        <div className="rounded-lg border border-slate-200 bg-white p-2">
          <svg viewBox="0 0 360 238" className="w-full h-auto block">
            {/* Shell rings */}
            {atom.shells.map((count, sIdx) => {
              const r = radii[sIdx];
              const isOuter = sIdx === outerIdx;
              const pts = electronPositions(cx, cy, r, count);
              return (
                <g key={sIdx}>
                  <circle
                    cx={cx}
                    cy={cy}
                    r={r}
                    fill="none"
                    stroke={isOuter ? valenceColor : '#94a3b8'}
                    strokeWidth={isOuter ? 2.4 : 1.3}
                    strokeDasharray={isOuter ? 'none' : '4,3'}
                  />
                  {/* Shell letter tag */}
                  <text
                    x={cx}
                    y={cy + r + 11}
                    textAnchor="middle"
                    fontSize="9"
                    fontWeight="700"
                    fill={isOuter ? valenceColor : '#94a3b8'}
                  >
                    {shellLabels[sIdx]}
                  </text>
                  {/* Electrons */}
                  {pts.map((p, ei) => (
                    <g key={ei}>
                      {isOuter && (
                        <circle cx={p.x} cy={p.y} r="10.5" fill={valenceColor} opacity="0.18" />
                      )}
                      <circle
                        cx={p.x}
                        cy={p.y}
                        r={isOuter ? 6.2 : 4.2}
                        fill={isOuter ? valenceColor : '#475569'}
                        stroke="#fff"
                        strokeWidth="1.2"
                      />
                      <text
                        x={p.x}
                        y={p.y + (isOuter ? 3 : 2.5)}
                        textAnchor="middle"
                        fontSize={isOuter ? '8.5' : '6.5'}
                        fontWeight="800"
                        fill="#fff"
                      >
                        −
                      </text>
                    </g>
                  ))}
                </g>
              );
            })}

            {/* Nucleus */}
            <circle cx={cx} cy={cy} r="20" fill="#dc2626" opacity="0.14" />
            <circle cx={cx} cy={cy} r="16" fill="#dc2626" stroke="#991b1b" strokeWidth="1.4" />
            <text x={cx} y={cy - 1} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#fff">
              {atom.z}p⁺
            </text>
            <text x={cx} y={cy + 9} textAnchor="middle" fontSize="7.5" fontWeight="600" fill="#fee2e2">
              {atom.neutrons}n⁰
            </text>

            {/* Right-side clean legend */}
            <text x="242" y="42" fontSize="14" fontWeight="800" fill="#0f172a">
              {atom.name} ({atom.symbol})
            </text>
            <text x="242" y="59" fontSize="10" fontWeight="600" fill="#64748b">
              Z = {atom.z} · Shells: ({atom.shells.join(', ')})
            </text>

            <rect x="242" y="76" width="104" height="50" rx="8" fill={valenceColor} fillOpacity="0.1" stroke={valenceColor} strokeWidth="1.4" />
            <text x="294" y="96" textAnchor="middle" fontSize="20" fontWeight="900" fill={valenceColor}>
              {atom.shells[outerIdx]}
            </text>
            <text x="294" y="110" textAnchor="middle" fontSize="8.5" fontWeight="800" fill={valenceColor}>
              VALENCE e⁻
            </text>
            <text x="294" y="120" textAnchor="middle" fontSize="7.5" fill="#475569">
              in outer {shellLabels[outerIdx]} shell
            </text>

            {/* Color legend */}
            <circle cx="249" cy="148" r="4.5" fill={valenceColor} />
            <text x="259" y="151" fontSize="9" fill="#334155" fontWeight="600">Outer (bonds!)</text>
            <circle cx="249" cy="166" r="3.8" fill="#475569" />
            <text x="259" y="169" fontSize="9" fill="#64748b">Inner core (locked)</text>
            <circle cx="249" cy="184" r="4.5" fill="#dc2626" />
            <text x="259" y="187" fontSize="9" fill="#64748b">Nucleus ({atom.z}p⁺, {atom.neutrons}n⁰)</text>

            {/* Arrow pointing at top outer electron */}
            <path d="M 237 98 Q 204 60 150 56" fill="none" stroke={valenceColor} strokeWidth="1.2" strokeDasharray="3,2" />
          </svg>
          <div className="px-2 pb-1 text-[11px] leading-snug text-slate-700 font-medium">{atom.note}</div>
        </div>

        {/* Right: Ionic transfer + lattice mini-diagram */}
        <div className="rounded-lg border border-slate-200 bg-white p-3 flex flex-col justify-between">
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
            Example: Electron Transfer in NaCl
          </div>
          <svg viewBox="0 0 280 185" className="w-full h-auto block">
            {/* Na */}
            <circle cx="52" cy="56" r="34" fill="none" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="3,2" />
            <circle cx="52" cy="56" r="22" fill="none" stroke="#64748b" strokeWidth="1.2" />
            <circle cx="52" cy="56" r="11" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.4" />
            <text x="52" y="59" textAnchor="middle" fontSize="9" fontWeight="800" fill="#1e40af">Na</text>
            <text x="52" y="102" textAnchor="middle" fontSize="9" fontWeight="700" fill="#334155">(2, 8, 1)</text>
            {/* Transferring electron */}
            <circle cx="86" cy="56" r="5" fill="#d97706" stroke="#fff" strokeWidth="1" />
            <text x="86" y="59" textAnchor="middle" fontSize="8" fontWeight="800" fill="#fff">−</text>

            {/* Curved transfer arrow */}
            <path d="M 91 49 Q 124 14 159 47" fill="none" stroke="#d97706" strokeWidth="2.2" markerEnd="url(#cmArrAmber)" />
            <text x="125" y="23" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#b45309">1 e⁻ jumps</text>

            {/* Cl */}
            <circle cx="192" cy="56" r="34" fill="none" stroke="#7c3aed" strokeWidth="1.4" strokeDasharray="4,2" />
            <circle cx="192" cy="56" r="22" fill="none" stroke="#64748b" strokeWidth="1.2" />
            <circle cx="192" cy="56" r="11" fill="#f3e8ff" stroke="#7c3aed" strokeWidth="1.4" />
            <text x="192" y="59" textAnchor="middle" fontSize="9" fontWeight="800" fill="#5b21b6">Cl</text>
            <text x="192" y="102" textAnchor="middle" fontSize="9" fontWeight="700" fill="#334155">(2, 8, 7)</text>
            {/* Missing slot */}
            <circle cx="160" cy="54" r="4.8" fill="none" stroke="#7c3aed" strokeWidth="1.5" strokeDasharray="2,2" />

            {/* Result badge */}
            <line x1="18" y1="118" x2="262" y2="118" stroke="#e2e8f0" strokeWidth="1" />
            <text x="20" y="138" fontSize="10" fontWeight="800" fill="#1e40af">Na⁺</text>
            <text x="20" y="150" fontSize="8" fill="#64748b">(2,8)</text>
            <text x="48" y="142" fontSize="11" fontWeight="800" fill="#0f172a">+</text>
            <text x="64" y="138" fontSize="10" fontWeight="800" fill="#6d28d9">Cl⁻</text>
            <text x="60" y="150" fontSize="8" fill="#64748b">(2,8,8)</text>
            <text x="96" y="142" fontSize="11" fontWeight="800" fill="#64748b">→</text>

            {/* 3D lattice preview */}
            {[0, 1, 2, 3].map((col) =>
              [0, 1].map((row) => {
                const isNa = (col + row) % 2 === 0;
                const x = 132 + col * 24;
                const y = 134 + row * 24;
                return (
                  <g key={`${col}-${row}`}>
                    <circle cx={x} cy={y} r="9" fill={isNa ? '#dbeafe' : '#ede9fe'} stroke={isNa ? '#2563eb' : '#7c3aed'} strokeWidth="1.4" />
                    <text x={x} y={y + 3.5} textAnchor="middle" fontSize="10" fontWeight="800" fill={isNa ? '#1d4ed8' : '#6d28d9'}>
                      {isNa ? '+' : '−'}
                    </text>
                  </g>
                );
              }),
            )}
            <text x="234" y="144" fontSize="8" fontWeight="700" fill="#334155">3D</text>
            <text x="234" y="154" fontSize="7.5" fill="#64748b">lattice</text>
            <text x="140" y="179" textAnchor="middle" fontSize="8.5" fill="#475569">
              Full opposite charges lock in every direction
            </text>

            <defs>
              <marker id="cmArrAmber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M0,1 L10,5 L0,9 z" fill="#d97706" />
              </marker>
            </defs>
          </svg>
          <div className="text-[10.5px] text-slate-500 border-t border-slate-100 pt-2">
            Transfer works easily when an atom only needs to drop or grab <strong>1 electron</strong>. Now check Carbon (4 away!) below.
          </div>
        </div>
      </div>
    </div>
  );
}

function EnergyTestVisual() {
  const ieBars = [
    { label: 'Na IE₁', val: 496, color: '#059669', sub: 'easy!' },
    { label: 'C IE₁', val: 1086, color: '#64748b', sub: '1st e⁻' },
    { label: 'C IE₂', val: 2353, color: '#d97706', sub: '2nd e⁻' },
    { label: 'C IE₃', val: 4620, color: '#ea580c', sub: '3rd e⁻' },
    { label: 'C IE₄', val: 6223, color: '#dc2626', sub: '4th e⁻' },
  ];
  const maxVal = 6500;
  const chartBottom = 152;
  const maxH = 112;
  const outerE = electronPositions(108, 102, 58, 8);
  const innerE = electronPositions(108, 102, 32, 2);

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2.5">
      <div className="text-[10px] font-bold uppercase tracking-wider text-rose-700">
        Visual Proof · Why Both C⁴⁻ and C⁴⁺ Fail
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {/* Left: C4- repulsion explosion */}
        <div className="rounded-lg border border-rose-200 bg-white p-3">
          <div className="text-xs font-extrabold text-rose-900 mb-1">FAIL 1 · Gaining 4 e⁻ → C⁴⁻ (6p⁺ vs 10e⁻)</div>
          <svg viewBox="0 0 220 198" className="w-full h-auto block">
            {/* Swelling outer shell */}
            <circle cx="108" cy="102" r="68" fill="#fef2f2" stroke="#fca5a5" strokeWidth="1.2" strokeDasharray="4,3" />
            <circle cx="108" cy="102" r="58" fill="none" stroke="#dc2626" strokeWidth="2" />
            <circle cx="108" cy="102" r="32" fill="none" stroke="#94a3b8" strokeWidth="1.2" strokeDasharray="3,2" />

            {/* Outward repulsion arrows */}
            {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((a, i) => (
              <line
                key={i}
                x1={108 + 64 * Math.cos(a)}
                y1={102 + 64 * Math.sin(a)}
                x2={108 + 82 * Math.cos(a)}
                y2={102 + 82 * Math.sin(a)}
                stroke="#dc2626"
                strokeWidth="2"
                markerEnd="url(#repArr)"
              />
            ))}

            {/* Electrons */}
            {innerE.map((p, i) => (
              <g key={`in-${i}`}>
                <circle cx={p.x} cy={p.y} r="4.5" fill="#475569" />
                <text x={p.x} y={p.y + 2.6} textAnchor="middle" fontSize="7" fontWeight="800" fill="#fff">−</text>
              </g>
            ))}
            {outerE.map((p, i) => (
              <g key={`out-${i}`}>
                <circle cx={p.x} cy={p.y} r="5.5" fill={i % 2 === 1 ? '#dc2626' : '#d97706'} stroke="#fff" strokeWidth="1" />
                <text x={p.x} y={p.y + 2.8} textAnchor="middle" fontSize="8" fontWeight="800" fill="#fff">−</text>
              </g>
            ))}

            {/* Nucleus */}
            <circle cx="108" cy="102" r="16" fill="#1e293b" />
            <text x="108" y="105" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#fff">6p⁺</text>

            <text x="108" y="191" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#991b1b">
              10 negative e⁻ repel strongly — 6p⁺ cannot hold them!
            </text>
            <defs>
              <marker id="repArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                <path d="M0,1 L10,5 L0,9 z" fill="#dc2626" />
              </marker>
            </defs>
          </svg>
        </div>

        {/* Right: C4+ ionization energy bar chart */}
        <div className="rounded-lg border border-amber-200 bg-white p-3">
          <div className="text-xs font-extrabold text-amber-950 mb-1">FAIL 2 · Losing 4 e⁻ → C⁴⁺ (kJ/mol bar height)</div>
          <svg viewBox="0 0 320 198" className="w-full h-auto block">
            {/* Baseline */}
            <line x1="20" y1={chartBottom} x2="305" y2={chartBottom} stroke="#cbd5e1" strokeWidth="1.5" />
            {ieBars.map((b, i) => {
              const h = (b.val / maxVal) * maxH;
              const x = 32 + i * 54;
              const y = chartBottom - h;
              return (
                <g key={b.label}>
                  <rect x={x} y={y} width="38" height={h} rx="4" fill={b.color} />
                  <text x={x + 19} y={y - 5} textAnchor="middle" fontSize="8.5" fontWeight="800" fill={b.color}>
                    {b.val.toLocaleString()}
                  </text>
                  <text x={x + 19} y={chartBottom + 13} textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#1e293b">
                    {b.label}
                  </text>
                  <text x={x + 19} y={chartBottom + 23} textAnchor="middle" fontSize="7.5" fill="#64748b">
                    {b.sub}
                  </text>
                </g>
              );
            })}
            {/* Callout badge */}
            <rect x="26" y="12" width="166" height="24" rx="6" fill="#fef3c7" stroke="#f59e0b" strokeWidth="1" />
            <text x="109" y="27" textAnchor="middle" fontSize="9" fontWeight="800" fill="#92400e">
              Sum = 14,282 kJ/mol (~29× Na⁺!)
            </text>
            <text x="160" y="191" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#92400e">
              Each removal leaves fewer e⁻ → nucleus squeezes harder
            </text>
          </svg>
        </div>
      </div>
    </div>
  );
}

function BondValleyVisual() {
  const ch4H = [
    { x: 110, y: 42 },
    { x: 178, y: 110 },
    { x: 110, y: 178 },
    { x: 42, y: 110 },
  ];
  const sharedPairs = [
    { x1: 110, y1: 68, x2: 110, y2: 79 },
    { x1: 141, y1: 110, x2: 152, y2: 110 },
    { x1: 110, y1: 141, x2: 110, y2: 152 },
    { x1: 68, y1: 110, x2: 79, y2: 110 },
  ];

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2.5">
      <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
        Visual Guide · The Goldilocks Bond &amp; Shared Octet in CH₄
      </div>
      <div className="grid grid-cols-1 md:grid-cols-[1.25fr_1fr] gap-3">
        {/* Left: Potential energy curve */}
        <div className="rounded-lg border border-slate-200 bg-white p-3">
          <div className="text-xs font-extrabold text-slate-900 mb-1">H₂ Potential Energy vs Distance</div>
          <svg viewBox="0 0 340 205" className="w-full h-auto block">
            {/* Axes */}
            <line x1="38" y1="16" x2="38" y2="180" stroke="#94a3b8" strokeWidth="1.2" />
            <line x1="38" y1="74" x2="326" y2="74" stroke="#cbd5e1" strokeWidth="1.2" strokeDasharray="4,3" />
            <text x="15" y="77" fontSize="9" fontWeight="700" fill="#64748b">0</text>
            <text x="13" y="25" fontSize="8" fontWeight="700" fill="#dc2626">+E</text>
            <text x="12" y="168" fontSize="8" fontWeight="700" fill="#059669">−E</text>

            {/* Curve */}
            <path
              d="M 74 16 C 84 110, 98 156, 128 156 C 165 156, 198 84, 318 76"
              fill="none"
              stroke="#0f766e"
              strokeWidth="3"
              strokeLinecap="round"
            />

            {/* Highlight valley */}
            <circle cx="128" cy="156" r="6" fill="#059669" stroke="#fff" strokeWidth="2" />
            <line x1="128" y1="74" x2="128" y2="156" stroke="#059669" strokeWidth="1.2" strokeDasharray="3,2" />
            <text x="128" y="176" textAnchor="middle" fontSize="9" fontWeight="800" fill="#065f46">74 pm (bond length)</text>
            <text x="136" y="142" fontSize="8.5" fontWeight="800" fill="#059669">−436 kJ/mol</text>
            <text x="136" y="152" fontSize="7.5" fill="#047857">Goldilocks valley!</text>

            {/* Too close zone */}
            <circle cx="78" cy="40" r="8" fill="#fee2e2" stroke="#dc2626" strokeWidth="1.4" />
            <circle cx="88" cy="40" r="8" fill="#fee2e2" stroke="#dc2626" strokeWidth="1.4" />
            <text x="102" y="34" fontSize="8.5" fontWeight="800" fill="#dc2626">Too close!</text>
            <text x="102" y="45" fontSize="7.5" fill="#991b1b">nuclei repel violently</text>

            {/* Valley pair */}
            <circle cx="122" cy="108" r="10" fill="#d1fae5" stroke="#059669" strokeWidth="1.3" opacity="0.85" />
            <circle cx="134" cy="108" r="10" fill="#d1fae5" stroke="#059669" strokeWidth="1.3" opacity="0.85" />
            <text x="122" y="111" textAnchor="middle" fontSize="7" fontWeight="800" fill="#065f46">H</text>
            <text x="134" y="111" textAnchor="middle" fontSize="7" fontWeight="800" fill="#065f46">H</text>

            {/* Too far zone */}
            <circle cx="246" cy="54" r="9" fill="#f1f5f9" stroke="#64748b" strokeWidth="1.2" />
            <circle cx="294" cy="54" r="9" fill="#f1f5f9" stroke="#64748b" strokeWidth="1.2" />
            <text x="246" y="57" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#475569">H</text>
            <text x="294" y="57" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#475569">H</text>
            <text x="270" y="92" textAnchor="middle" fontSize="8" fontWeight="700" fill="#64748b">Too far: no overlap (E = 0)</text>

            <text x="188" y="198" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#475569">
              Distance between the two Hydrogen nuclei →
            </text>
          </svg>
        </div>

        {/* Right: CH4 Venn sharing */}
        <div className="rounded-lg border border-slate-200 bg-white p-3">
          <div className="text-xs font-extrabold text-slate-900 mb-1">Methane (CH₄): Count Every Shared e⁻</div>
          <svg viewBox="0 0 220 212" className="w-full h-auto block">
            {/* Carbon central cloud */}
            <circle cx="110" cy="110" r="40" fill="#fef3c7" fillOpacity="0.65" stroke="#d97706" strokeWidth="2" />
            <text x="110" y="114" textAnchor="middle" fontSize="16" fontWeight="900" fill="#92400e">C</text>

            {/* 4 Hydrogen overlapping clouds */}
            {ch4H.map((h, i) => (
              <g key={i}>
                <circle cx={h.x} cy={h.y} r="31" fill="#dbeafe" fillOpacity="0.52" stroke="#2563eb" strokeWidth="1.6" />
                <text
                  x={i === 1 ? h.x + 12 : i === 3 ? h.x - 12 : h.x}
                  y={i === 0 ? h.y - 8 : i === 2 ? h.y + 15 : h.y + 4}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="800"
                  fill="#1e40af"
                >
                  H
                </text>
              </g>
            ))}

            {/* 4 shared pairs (amber from C, blue from H) */}
            {sharedPairs.map((sp, i) => (
              <g key={i}>
                <circle cx={sp.x1} cy={sp.y1} r="4.2" fill="#2563eb" stroke="#fff" strokeWidth="0.9" />
                <circle cx={sp.x2} cy={sp.y2} r="4.2" fill="#d97706" stroke="#fff" strokeWidth="0.9" />
              </g>
            ))}

            <text x="110" y="205" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#334155">
              C feels 8 e⁻ (octet ✓) · each H feels 2 e⁻ (duplet ✓)
            </text>
          </svg>
        </div>
      </div>
    </div>
  );
}

function ScaleSeparationVisual() {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2.5">
      <div className="text-[10px] font-bold uppercase tracking-wider text-violet-700">
        Visual Model · Scale Separation (~1,000 °C Gap Explained)
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {/* Left: NaCl rigid lattice */}
        <div className="rounded-lg border border-indigo-200 bg-white p-3">
          <div className="flex justify-between items-baseline mb-1">
            <span className="text-xs font-extrabold text-indigo-950">NaCl (Ionic Lattice)</span>
            <span className="text-[10px] font-bold text-rose-700">m.p. 801 °C</span>
          </div>
          <svg viewBox="0 0 260 155" className="w-full h-auto block">
            {/* Lattice bonds */}
            {[0, 1, 2, 3].map((c) => (
              <line key={`vc-${c}`} x1={48 + c * 52} y1="28" x2={48 + c * 52} y2="112" stroke="#6366f1" strokeWidth="2.5" />
            ))}
            {[0, 1, 2].map((r) => (
              <line key={`hr-${r}`} x1="48" y1={28 + r * 42} x2="204" y2={28 + r * 42} stroke="#6366f1" strokeWidth="2.5" />
            ))}
            {[0, 1, 2, 3].map((c) =>
              [0, 1, 2].map((r) => {
                const isNa = (c + r) % 2 === 0;
                const x = 48 + c * 52;
                const y = 28 + r * 42;
                return (
                  <g key={`${c}-${r}`}>
                    <circle cx={x} cy={y} r="14" fill={isNa ? '#dbeafe' : '#ede9fe'} stroke={isNa ? '#2563eb' : '#7c3aed'} strokeWidth="2" />
                    <text x={x} y={y + 4.5} textAnchor="middle" fontSize="13" fontWeight="900" fill={isNa ? '#1d4ed8' : '#6d28d9'}>
                      {isNa ? '+' : '−'}
                    </text>
                  </g>
                );
              }),
            )}
            <text x="130" y="144" textAnchor="middle" fontSize="9" fontWeight="700" fill="#312e81">
              Melting breaks STRONG full +/− pulls in every direction
            </text>
          </svg>
        </div>

        {/* Right: CH4 separate molecules */}
        <div className="rounded-lg border border-emerald-200 bg-white p-3">
          <div className="flex justify-between items-baseline mb-1">
            <span className="text-xs font-extrabold text-emerald-950">CH₄ (Covalent Molecules)</span>
            <span className="text-[10px] font-bold text-emerald-700">b.p. −161.5 °C</span>
          </div>
          <svg viewBox="0 0 260 155" className="w-full h-auto block">
            {/* Weak intermolecular dashed lines */}
            <line x1="92" y1="54" x2="164" y2="54" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4,4" />
            <line x1="70" y1="78" x2="122" y2="100" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4,4" />
            <line x1="184" y1="78" x2="146" y2="100" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4,4" />
            <text x="128" y="47" textAnchor="middle" fontSize="8" fontWeight="700" fill="#64748b">weak gap</text>

            {/* 3 intact CH4 molecules */}
            {[
              { x: 64, y: 54 },
              { x: 192, y: 54 },
              { x: 132, y: 108 },
            ].map((m, idx) => (
              <g key={idx}>
                <circle cx={m.x} cy={m.y} r="28" fill="#ecfdf5" stroke="#10b981" strokeWidth="1" strokeDasharray="3,2" />
                <line x1={m.x} y1={m.y - 16} x2={m.x} y2={m.y + 16} stroke="#0f172a" strokeWidth="2.5" />
                <line x1={m.x - 16} y1={m.y} x2={m.x + 16} y2={m.y} stroke="#0f172a" strokeWidth="2.5" />
                <circle cx={m.x} cy={m.y} r="8" fill="#d97706" />
                <text x={m.x} y={m.y + 3} textAnchor="middle" fontSize="8" fontWeight="800" fill="#fff">C</text>
                {[
                  [0, -17],
                  [17, 0],
                  [0, 17],
                  [-17, 0],
                ].map(([dx, dy], hi) => (
                  <g key={hi}>
                    <circle cx={m.x + dx} cy={m.y + dy} r="4.5" fill="#2563eb" />
                    <text x={m.x + dx} y={m.y + dy + 2.5} textAnchor="middle" fontSize="5.5" fontWeight="800" fill="#fff">H</text>
                  </g>
                ))}
              </g>
            ))}
            <text x="130" y="146" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="#065f46">
              Boiling separates neighbors — NEVER snaps solid C–H bonds!
            </text>
          </svg>
        </div>
      </div>
    </div>
  );
}

function BondingSpectrumVisual() {
  const exceptions = [
    { name: 'BF₃', count: '6 e⁻', desc: 'Incomplete octet', color: 'border-amber-200 bg-amber-50/70 text-amber-900' },
    { name: 'NO', count: '11 e⁻', desc: 'Odd-electron molecule', color: 'border-violet-200 bg-violet-50/70 text-violet-900' },
    { name: 'PCl₅', count: '10 e⁻', desc: 'Expanded octet (3d)', color: 'border-blue-200 bg-blue-50/70 text-blue-900' },
    { name: 'Diamond', count: '3D net', desc: 'm.p. > 3,500 °C!', color: 'border-slate-300 bg-slate-100 text-slate-900' },
  ];

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
      <div className="text-[10px] font-bold uppercase tracking-wider text-amber-700">
        Visual Map · The Continuous Bonding Spectrum &amp; Classic Exceptions
      </div>
      <div className="rounded-lg border border-slate-200 bg-white p-3">
        <svg viewBox="0 0 560 94" className="w-full h-auto block">
          <defs>
            <linearGradient id="bondSpecGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#059669" />
              <stop offset="50%" stopColor="#d97706" />
              <stop offset="100%" stopColor="#7c3aed" />
            </linearGradient>
          </defs>
          <rect x="24" y="34" width="512" height="14" rx="7" fill="url(#bondSpecGrad)" opacity="0.88" />

          {/* Markers */}
          <circle cx="80" cy="41" r="6" fill="#fff" stroke="#065f46" strokeWidth="2.5" />
          <text x="80" y="20" textAnchor="middle" fontSize="11" fontWeight="800" fill="#065f46">Nonpolar Covalent</text>
          <text x="80" y="66" textAnchor="middle" fontSize="10" fontWeight="700" fill="#334155">C — C</text>
          <text x="80" y="80" textAnchor="middle" fontSize="8.5" fill="#64748b">50 / 50 equal share</text>

          <circle cx="280" cy="41" r="6" fill="#fff" stroke="#b45309" strokeWidth="2.5" />
          <text x="280" y="20" textAnchor="middle" fontSize="11" fontWeight="800" fill="#b45309">Polar Covalent</text>
          <text x="280" y="66" textAnchor="middle" fontSize="10" fontWeight="700" fill="#334155">C(δ⁺) — Cl(δ⁻)</text>
          <text x="280" y="80" textAnchor="middle" fontSize="8.5" fill="#64748b">unequal tug (partial charge)</text>

          <circle cx="480" cy="41" r="6" fill="#fff" stroke="#5b21b6" strokeWidth="2.5" />
          <text x="480" y="20" textAnchor="middle" fontSize="11" fontWeight="800" fill="#5b21b6">Ionic Transfer</text>
          <text x="480" y="66" textAnchor="middle" fontSize="10" fontWeight="700" fill="#334155">Na⁺  Cl⁻</text>
          <text x="480" y="80" textAnchor="middle" fontSize="8.5" fill="#64748b">full charge separation</text>
        </svg>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {exceptions.map((ex) => (
          <div key={ex.name} className={`rounded-lg border px-2.5 py-2 text-center ${ex.color}`}>
            <div className="text-xs font-extrabold">{ex.name}</div>
            <div className="text-[11px] font-mono font-bold mt-0.5">{ex.count}</div>
            <div className="text-[9.5px] opacity-80">{ex.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CarbonM1Visual({ id }: CarbonM1VisualProps) {
  switch (id) {
    case '1a-shells':
      return <BohrShellVisual />;
    case '1b-energy':
      return <EnergyTestVisual />;
    case '1c-bond-valley':
      return <BondValleyVisual />;
    case '1d-scale':
      return <ScaleSeparationVisual />;
    case '1e-spectrum':
      return <BondingSpectrumVisual />;
    default:
      return null;
  }
}
