import { useState } from 'react';

type RightObj = 'magnet-ns' | 'magnet-sn' | 'iron';

export function MagnetLab() {
  const [rightObj, setRightObj] = useState<RightObj>('magnet-ns');
  const [gap, setGap] = useState(54);

  // Left magnet is fixed with S on left, N on right
  const effect =
    rightObj === 'magnet-ns'
      ? 'REPEL'
      : rightObj === 'magnet-sn'
      ? 'ATTRACT'
      : 'ATTRACT_IRON';

  const shift = effect === 'REPEL' && gap < 70 ? (70 - gap) * 0.45 : effect === 'ATTRACT' || effect === 'ATTRACT_IRON' ? -(Math.max(0, 70 - gap) * 0.25) : 0;
  const rx = 200 + gap * 0.65 + shift;

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-xs font-bold text-slate-700">Try flipping the right object — watch what proves a magnet!</div>
        <div className="flex gap-1.5 flex-wrap text-[11px] font-semibold">
          <button
            onClick={() => setRightObj('magnet-ns')}
            className={`px-2.5 py-1 rounded-md border ${rightObj === 'magnet-ns' ? 'bg-rose-600 text-white border-rose-600' : 'bg-white text-slate-700 border-slate-200'}`}
          >
            Magnet (N facing N)
          </button>
          <button
            onClick={() => setRightObj('magnet-sn')}
            className={`px-2.5 py-1 rounded-md border ${rightObj === 'magnet-sn' ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-slate-700 border-slate-200'}`}
          >
            Magnet (S facing N)
          </button>
          <button
            onClick={() => setRightObj('iron')}
            className={`px-2.5 py-1 rounded-md border ${rightObj === 'iron' ? 'bg-slate-800 text-white border-slate-800' : 'bg-white text-slate-700 border-slate-200'}`}
          >
            Plain Iron Bar
          </button>
        </div>
      </div>

      <svg viewBox="0 0 420 112" className="w-full rounded-lg border border-slate-200 bg-white">
        {/* Left Fixed Magnet: S | N */}
        <g transform="translate(56, 34)">
          <rect x="0" y="0" width="60" height="40" rx="4" fill="#2563eb" />
          <rect x="60" y="0" width="60" height="40" rx="4" fill="#dc2626" />
          <text x="30" y="25" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="800">S</text>
          <text x="90" y="25" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="800">N</text>
        </g>

        {/* Force indicator between them */}
        <text
          x={(176 + rx) / 2}
          y="24"
          textAnchor="middle"
          fontSize="11.5"
          fontWeight="800"
          fill={effect === 'REPEL' ? '#dc2626' : '#047857'}
        >
          {effect === 'REPEL' ? '← PUSH APART (Repel!) →' : effect === 'ATTRACT' ? '→ PULL TOGETHER (Attract) ←' : '→ PULLS IRON TOO (Attract) ←'}
        </text>

        {/* Right Object */}
        <g transform={`translate(${rx}, 34)`}>
          {rightObj === 'iron' ? (
            <>
              <rect x="0" y="0" width="120" height="40" rx="4" fill="#94a3b8" />
              <text x="60" y="25" textAnchor="middle" fill="#0f172a" fontSize="12" fontWeight="700">Iron (not a magnet)</text>
            </>
          ) : rightObj === 'magnet-ns' ? (
            <>
              <rect x="0" y="0" width="60" height="40" rx="4" fill="#dc2626" />
              <rect x="60" y="0" width="60" height="40" rx="4" fill="#2563eb" />
              <text x="30" y="25" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="800">N</text>
              <text x="90" y="25" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="800">S</text>
            </>
          ) : (
            <>
              <rect x="0" y="0" width="60" height="40" rx="4" fill="#2563eb" />
              <rect x="60" y="0" width="60" height="40" rx="4" fill="#dc2626" />
              <text x="30" y="25" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="800">S</text>
              <text x="90" y="25" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="800">N</text>
            </>
          )}
        </g>
        <text x="210" y="100" textAnchor="middle" fontSize="11" fill="#475569">
          {effect === 'REPEL'
            ? 'Like poles (N–N) repel — this is the ONLY sure test that BOTH bars are magnets!'
            : effect === 'ATTRACT'
            ? 'Opposite poles (N–S) attract — but remember, plain iron is attracted too.'
            : 'Notice plain iron is ALSO pulled in! So attraction alone NEVER proves something is a magnet.'}
        </text>
      </svg>

      <label className="block text-[11.5px] font-semibold text-slate-600">
        Move right bar closer / farther:
        <input
          type="range"
          min={10}
          max={100}
          value={gap}
          onChange={(e) => setGap(Number(e.target.value))}
          className="mt-1 w-full accent-slate-800"
        />
      </label>
    </div>
  );
}
