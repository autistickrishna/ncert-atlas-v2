interface SketchProps {
  id: string;
}

export function PaperSketch({ id }: SketchProps) {
  const wrap = 'w-full h-auto block mx-auto';
  const font = '"Caveat", "Patrick Hand", "Bradley Hand", "Segoe Print", cursive, sans-serif';

  switch (id) {
    case 'magnets-0':
      return (
        <svg viewBox="0 0 640 120" className={wrap} fontFamily={font}>
          <circle cx="62" cy="58" r="28" fill="#fef3c7" stroke="#b45309" strokeWidth="2.2" />
          <text x="62" y="55" textAnchor="middle" fontSize="14" fontWeight="700" fill="#78350f">Lodestone</text>
          <text x="62" y="72" textAnchor="middle" fontSize="11.5" fill="#92400e">(natural)</text>
          <path d="M 96 58 Q 126 42 154 58" fill="none" stroke="#334155" strokeWidth="2" markerEnd="url(#pkA)" />
          <text x="125" y="42" textAnchor="middle" fontSize="12" fill="#475569">inspire</text>
          {/* Bar */}
          <rect x="166" y="44" width="66" height="24" rx="3" fill="#fff" stroke="#1e293b" strokeWidth="2" />
          <line x1="199" y1="44" x2="199" y2="68" stroke="#1e293b" strokeWidth="1.5" />
          <text x="182" y="61" textAnchor="middle" fontSize="13" fontWeight="700" fill="#dc2626">N</text>
          <text x="216" y="61" textAnchor="middle" fontSize="13" fontWeight="700" fill="#2563eb">S</text>
          <text x="199" y="88" textAnchor="middle" fontSize="13" fill="#334155">Bar</text>
          {/* U-shape */}
          <path d="M 262 36 L 262 66 Q 284 86 306 66 L 306 36" fill="none" stroke="#1e293b" strokeWidth="7" strokeLinecap="round" />
          <text x="284" y="102" textAnchor="middle" fontSize="13" fill="#334155">U-shape</text>
          {/* Ring */}
          <circle cx="366" cy="56" r="21" fill="none" stroke="#1e293b" strokeWidth="8" />
          <text x="366" y="98" textAnchor="middle" fontSize="13" fill="#334155">Ring</text>
          {/* Cylinder */}
          <rect x="424" y="46" width="62" height="20" rx="9" fill="#e2e8f0" stroke="#1e293b" strokeWidth="2" />
          <text x="455" y="88" textAnchor="middle" fontSize="13" fill="#334155">Cylinder</text>
          {/* Disc/Sphere */}
          <circle cx="546" cy="56" r="16" fill="#cbd5e1" stroke="#1e293b" strokeWidth="2" />
          <text x="546" y="94" textAnchor="middle" fontSize="13" fill="#334155">Disc / Ball</text>
          <defs><marker id="pkA" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L10,5 L0,9 z" fill="#334155" /></marker></defs>
        </svg>
      );

    case 'magnets-1':
      return (
        <svg viewBox="0 0 640 125" className={wrap} fontFamily={font}>
          <rect x="274" y="42" width="46" height="32" rx="3" fill="#dc2626" />
          <rect x="320" y="42" width="46" height="32" rx="3" fill="#2563eb" />
          <text x="297" y="63" textAnchor="middle" fill="#fff" fontSize="15" fontWeight="700">N</text>
          <text x="343" y="63" textAnchor="middle" fill="#fff" fontSize="15" fontWeight="700">S</text>
          {/* Left: Magnetic YES */}
          <ellipse cx="118" cy="58" rx="96" ry="38" fill="#dcfce7" stroke="#059669" strokeWidth="2" />
          <text x="118" y="48" textAnchor="middle" fontSize="15" fontWeight="700" fill="#065f46">MAGNETIC ✓</text>
          <text x="118" y="68" textAnchor="middle" fontSize="14" fill="#047857">Fe · Ni · Co (+ steel)</text>
          <path d="M 218 58 L 266 58" stroke="#059669" strokeWidth="2.5" markerEnd="url(#pkG)" />
          <text x="242" y="48" textAnchor="middle" fontSize="12" fill="#059669">pull!</text>
          {/* Right: Non-magnetic NO */}
          <ellipse cx="520" cy="58" rx="102" ry="38" fill="#fee2e2" stroke="#dc2626" strokeWidth="2" strokeDasharray="5,4" />
          <text x="520" y="48" textAnchor="middle" fontSize="15" fontWeight="700" fill="#991b1b">NOT MAGNETIC ✗</text>
          <text x="520" y="68" textAnchor="middle" fontSize="13.5" fill="#b91c1c">Cu · Al · Ag · wood · glass</text>
          <line x1="374" y1="58" x2="412" y2="58" stroke="#dc2626" strokeWidth="2" strokeDasharray="4,4" />
          <text x="393" y="48" textAnchor="middle" fontSize="15" fontWeight="700" fill="#dc2626">×</text>
          <text x="520" y="114" textAnchor="middle" fontSize="13" fill="#b45309">★ Trap: shiny metal ≠ magnetic!</text>
          <defs><marker id="pkG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L10,5 L0,9 z" fill="#059669" /></marker></defs>
        </svg>
      );

    case 'magnets-2':
      return (
        <svg viewBox="0 0 640 118" className={wrap} fontFamily={font}>
          <rect x="26" y="34" width="104" height="32" rx="3" fill="#dc2626" />
          <rect x="130" y="34" width="104" height="32" rx="3" fill="#2563eb" />
          <text x="50" y="55" fill="#fff" fontSize="16" fontWeight="700">N</text>
          <text x="206" y="55" fill="#fff" fontSize="16" fontWeight="700">S</text>
          <text x="130" y="84" textAnchor="middle" fontSize="13" fill="#475569">strongest at ends · weak in middle</text>
          <path d="M 248 50 L 310 50" stroke="#1e293b" strokeWidth="2.4" markerEnd="url(#pkA2)" />
          <text x="279" y="40" textAnchor="middle" fontSize="13" fontWeight="700" fill="#b45309">snap!</text>
          {/* Left broken half */}
          <rect x="326" y="34" width="60" height="32" rx="3" fill="#dc2626" />
          <rect x="386" y="34" width="60" height="32" rx="3" fill="#2563eb" />
          <text x="342" y="55" fill="#fff" fontSize="15" fontWeight="700">N</text>
          <text x="424" y="55" fill="#fff" fontSize="15" fontWeight="700">S</text>
          {/* Attract arrows */}
          <text x="470" y="55" textAnchor="middle" fontSize="18" fontWeight="800" fill="#059669">⇄</text>
          {/* Right broken half */}
          <rect x="494" y="34" width="60" height="32" rx="3" fill="#dc2626" />
          <rect x="554" y="34" width="60" height="32" rx="3" fill="#2563eb" />
          <text x="510" y="55" fill="#fff" fontSize="15" fontWeight="700">N</text>
          <text x="592" y="55" fill="#fff" fontSize="15" fontWeight="700">S</text>
          <text x="470" y="88" textAnchor="middle" fontSize="14" fontWeight="700" fill="#047857">broken faces ATTRACT (new S faces new N!)</text>
          <text x="470" y="106" textAnchor="middle" fontSize="12.5" fill="#475569">no lone N or S pole ever exists</text>
          <defs><marker id="pkA2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L10,5 L0,9 z" fill="#1e293b" /></marker></defs>
        </svg>
      );

    case 'magnets-3':
      return (
        <svg viewBox="0 0 640 124" className={wrap} fontFamily={font}>
          {/* Earth */}
          <circle cx="96" cy="60" r="40" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="2.2" />
          <text x="96" y="38" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1e3a8a">Geo N</text>
          <text x="96" y="53" textAnchor="middle" fontSize="10.5" fill="#2563eb">(acts like S)</text>
          <line x1="96" y1="58" x2="96" y2="86" stroke="#dc2626" strokeWidth="3" />
          <text x="96" y="114" textAnchor="middle" fontSize="13" fill="#334155">Earth = giant magnet</text>
          {/* Compass */}
          <circle cx="268" cy="60" r="34" fill="#fff" stroke="#334155" strokeWidth="2.2" />
          <polygon points="268,30 276,60 260,60" fill="#dc2626" />
          <polygon points="268,90 276,60 260,60" fill="#2563eb" />
          <text x="268" y="114" textAnchor="middle" fontSize="13" fill="#334155">Compass N → Geo N</text>
          {/* One-way stroking needle */}
          <line x1="380" y1="78" x2="590" y2="78" stroke="#475569" strokeWidth="5" strokeLinecap="round" />
          <path d="M 396 64 L 568 64 Q 584 30 480 28 Q 390 30 396 58" fill="none" stroke="#059669" strokeWidth="2.4" markerEnd="url(#pkG2)" />
          <text x="484" y="22" textAnchor="middle" fontSize="13" fontWeight="700" fill="#047857">LIFT &amp; stroke ONE way (30–40×)</text>
          <text x="484" y="106" textAnchor="middle" fontSize="13" fill="#dc2626">✗ never rub back &amp; forth</text>
          <defs><marker id="pkG2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L10,5 L0,9 z" fill="#059669" /></marker></defs>
        </svg>
      );

    case 'magnets-4':
      return (
        <svg viewBox="0 0 640 116" className={wrap} fontFamily={font}>
          {/* N <-> N Repel */}
          <rect x="34" y="34" width="60" height="28" rx="3" fill="#dc2626" />
          <text x="64" y="53" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="700">N</text>
          <text x="128" y="54" textAnchor="middle" fontSize="17" fontWeight="800" fill="#dc2626">←  →</text>
          <rect x="162" y="34" width="60" height="28" rx="3" fill="#dc2626" />
          <text x="192" y="53" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="700">N</text>
          <text x="128" y="84" textAnchor="middle" fontSize="14" fontWeight="700" fill="#dc2626">REPEL = SURE TEST ★</text>
          {/* N <-> S Attract */}
          <rect x="316" y="34" width="60" height="28" rx="3" fill="#dc2626" />
          <text x="346" y="53" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="700">N</text>
          <text x="406" y="54" textAnchor="middle" fontSize="17" fontWeight="800" fill="#059669">→ ←</text>
          <rect x="436" y="34" width="60" height="28" rx="3" fill="#2563eb" />
          <text x="466" y="53" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="700">S</text>
          <text x="406" y="84" textAnchor="middle" fontSize="13.5" fill="#047857">attract (also pulls iron!)</text>
          {/* Barrier */}
          <line x1="556" y1="22" x2="556" y2="74" stroke="#b45309" strokeWidth="6" />
          <path d="M 520 48 L 594 48" stroke="#1d4ed8" strokeWidth="2.4" strokeDasharray="4,3" />
          <text x="556" y="96" textAnchor="middle" fontSize="12" fill="#475569">passes through</text>
          <text x="556" y="110" textAnchor="middle" fontSize="11.5" fill="#475569">paper/glass/water</text>
        </svg>
      );

    case 'magnets-5':
      return (
        <svg viewBox="0 0 640 116" className={wrap} fontFamily={font}>
          {/* Avoid */}
          <ellipse cx="140" cy="56" rx="112" ry="38" fill="#fee2e2" stroke="#dc2626" strokeWidth="2" />
          <text x="140" y="47" textAnchor="middle" fontSize="15" fontWeight="700" fill="#991b1b">DEMAGNETIZERS ✗</text>
          <text x="140" y="68" textAnchor="middle" fontSize="13.5" fill="#b91c1c">heat · hammer · drop · phones</text>
          <path d="M 262 56 L 316 56" stroke="#334155" strokeWidth="2.2" markerEnd="url(#pkA3)" />
          {/* Safe Storage Sketch */}
          <rect x="330" y="28" width="12" height="58" fill="#64748b" />
          <rect x="342" y="28" width="90" height="22" fill="#dc2626" />
          <rect x="432" y="28" width="90" height="22" fill="#2563eb" />
          <rect x="342" y="50" width="180" height="14" fill="#fef3c7" stroke="#b45309" strokeWidth="1" />
          <rect x="342" y="64" width="90" height="22" fill="#2563eb" />
          <rect x="432" y="64" width="90" height="22" fill="#dc2626" />
          <rect x="522" y="28" width="12" height="58" fill="#64748b" />
          <text x="432" y="61" textAnchor="middle" fontSize="11" fontWeight="700" fill="#92400e">wood spacer</text>
          <text x="432" y="106" textAnchor="middle" fontSize="13" fill="#047857">unlike poles side by side + soft iron keepers</text>
          <defs><marker id="pkA3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L10,5 L0,9 z" fill="#334155" /></marker></defs>
        </svg>
      );

    case 'carbon-0':
      return (
        <svg viewBox="0 0 640 124" className={wrap} fontFamily={font}>
          <circle cx="96" cy="62" r="34" fill="#fef3c7" stroke="#b45309" strokeWidth="2.4" />
          <text x="96" y="58" textAnchor="middle" fontSize="18" fontWeight="800" fill="#78350f">C (2, 4)</text>
          <text x="96" y="75" textAnchor="middle" fontSize="12" fill="#92400e">Z = 6</text>
          <path d="M 134 44 L 240 24" stroke="#dc2626" strokeWidth="2" />
          <path d="M 134 62 L 240 62" stroke="#dc2626" strokeWidth="2" />
          <path d="M 134 80 L 240 100" stroke="#059669" strokeWidth="2.8" />
          <text x="252" y="29" fontSize="14.5" fill="#b91c1c" fontWeight="700">Gain 4 → C⁴⁻ ✗ (6p can’t hold 10e⁻)</text>
          <text x="252" y="67" fontSize="14.5" fill="#b91c1c" fontWeight="700">Lose 4 → C⁴⁺ ✗ (huge energy needed)</text>
          <rect x="246" y="84" width="356" height="30" rx="14" fill="#dcfce7" stroke="#059669" strokeWidth="2.2" />
          <text x="424" y="104" textAnchor="middle" fontSize="15" fontWeight="800" fill="#065f46">SHARE 4 e⁻ → COVALENT BOND ✓</text>
        </svg>
      );

    case 'carbon-1':
      return (
        <svg viewBox="0 0 640 112" className={wrap} fontFamily={font}>
          <rect x="28" y="24" width="150" height="58" rx="10" fill="#fff" stroke="#334155" strokeWidth="2" />
          <text x="103" y="54" textAnchor="middle" fontSize="22" fontWeight="800" fill="#0f172a">H — H</text>
          <text x="103" y="74" textAnchor="middle" fontSize="12.5" fill="#64748b">1 pair (single)</text>
          <rect x="220" y="24" width="150" height="58" rx="10" fill="#fff" stroke="#334155" strokeWidth="2" />
          <text x="295" y="54" textAnchor="middle" fontSize="22" fontWeight="800" fill="#0f172a">O = O</text>
          <text x="295" y="74" textAnchor="middle" fontSize="12.5" fill="#64748b">2 pairs (double)</text>
          <rect x="412" y="24" width="150" height="58" rx="10" fill="#fff" stroke="#334155" strokeWidth="2" />
          <text x="487" y="54" textAnchor="middle" fontSize="22" fontWeight="800" fill="#0f172a">N ≡ N</text>
          <text x="487" y="74" textAnchor="middle" fontSize="12.5" fill="#64748b">3 pairs (triple)</text>
          <path d="M 60 100 L 540 100" stroke="#1d4ed8" strokeWidth="2.4" markerEnd="url(#pkB)" />
          <text x="300" y="96" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1d4ed8">stronger &amp; shorter bond →</text>
          <defs><marker id="pkB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,1 L10,5 L0,9 z" fill="#1d4ed8" /></marker></defs>
        </svg>
      );

    case 'carbon-2':
      return (
        <svg viewBox="0 0 640 118" className={wrap} fontFamily={font}>
          {/* Tetravalency cross */}
          <text x="92" y="26" textAnchor="middle" fontSize="14" fontWeight="700" fill="#1d4ed8">Tetravalency</text>
          <line x1="92" y1="36" x2="92" y2="94" stroke="#1e293b" strokeWidth="2.2" />
          <line x1="60" y1="65" x2="124" y2="65" stroke="#1e293b" strokeWidth="2.2" />
          <circle cx="92" cy="65" r="14" fill="#fef3c7" stroke="#b45309" strokeWidth="2" />
          <text x="92" y="70" textAnchor="middle" fontSize="14" fontWeight="800" fill="#78350f">C</text>
          {/* Catenation chain + ring */}
          <text x="315" y="26" textAnchor="middle" fontSize="14" fontWeight="700" fill="#059669">Catenation (self-linking)</text>
          <text x="295" y="64" textAnchor="middle" fontSize="17" fontWeight="700" fill="#0f172a">C—C—C—C</text>
          <polygon points="392,48 416,60 416,84 392,96 368,84 368,60" fill="none" stroke="#059669" strokeWidth="2.2" />
          <text x="315" y="106" textAnchor="middle" fontSize="12" fill="#475569">strong C–C bond (beats Si–Si)</text>
          {/* Allotropes */}
          <text x="546" y="26" textAnchor="middle" fontSize="14" fontWeight="700" fill="#7c3aed">Allotropes</text>
          <text x="546" y="56" textAnchor="middle" fontSize="13.5" fill="#1e293b">Diamond: 4 bonds (insulator)</text>
          <text x="546" y="80" textAnchor="middle" fontSize="13.5" fill="#7c3aed" fontWeight="700">Graphite: 3 bonds + free e⁻</text>
          <text x="546" y="98" textAnchor="middle" fontSize="12" fill="#64748b">(conducts electricity!)</text>
        </svg>
      );

    case 'carbon-3':
      return (
        <svg viewBox="0 0 640 112" className={wrap} fontFamily={font}>
          <rect x="26" y="26" width="166" height="52" rx="10" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
          <text x="109" y="48" textAnchor="middle" fontSize="14" fontWeight="800" fill="#92400e">1. ROOT (#C)</text>
          <text x="109" y="68" textAnchor="middle" fontSize="12.5" fill="#78350f">meth · eth · prop · but</text>
          <text x="210" y="58" textAnchor="middle" fontSize="22" fontWeight="800" fill="#475569">+</text>
          <rect x="228" y="26" width="160" height="52" rx="10" fill="#eff6ff" stroke="#2563eb" strokeWidth="2" />
          <text x="308" y="48" textAnchor="middle" fontSize="14" fontWeight="800" fill="#1e3a8a">2. BOND</text>
          <text x="308" y="68" textAnchor="middle" fontSize="13" fill="#1d4ed8">-ane · -ene · -yne</text>
          <text x="406" y="58" textAnchor="middle" fontSize="22" fontWeight="800" fill="#475569">+</text>
          <rect x="424" y="26" width="188" height="52" rx="10" fill="#ecfdf5" stroke="#059669" strokeWidth="2" />
          <text x="518" y="48" textAnchor="middle" fontSize="14" fontWeight="800" fill="#065f46">3. GROUP SUFFIX</text>
          <text x="518" y="68" textAnchor="middle" fontSize="12.5" fill="#047857">-ol · -al · -one · -oic acid</text>
          <text x="320" y="102" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#334155">Homologous ladder: each step adds  —CH₂—  (+14 u)</text>
        </svg>
      );

    case 'carbon-4':
      return (
        <svg viewBox="0 0 640 120" className={wrap} fontFamily={font}>
          <ellipse cx="320" cy="60" rx="64" ry="26" fill="#0f172a" />
          <text x="320" y="65" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="700">4 Reactions</text>
          {/* TL */}
          <path d="M 262 46 L 194 34" stroke="#d97706" strokeWidth="2" />
          <text x="188" y="30" textAnchor="end" fontSize="13.5" fontWeight="700" fill="#b45309">1. Combustion (+O₂)</text>
          <text x="188" y="47" textAnchor="end" fontSize="12" fill="#475569">clean blue vs yellow sooty</text>
          {/* BL */}
          <path d="M 262 74 L 194 86" stroke="#2563eb" strokeWidth="2" />
          <text x="188" y="88" textAnchor="end" fontSize="13.5" fontWeight="700" fill="#1d4ed8">2. Oxidation (KMnO₄)</text>
          <text x="188" y="104" textAnchor="end" fontSize="12" fill="#475569">alcohol → carboxylic acid</text>
          {/* TR */}
          <path d="M 378 46 L 446 34" stroke="#059669" strokeWidth="2" />
          <text x="454" y="30" fontSize="13.5" fontWeight="700" fill="#047857">3. Addition (H₂ + Ni)</text>
          <text x="454" y="47" fontSize="12" fill="#475569">oil (=) → ghee (—)</text>
          {/* BR */}
          <path d="M 378 74 L 446 86" stroke="#7c3aed" strokeWidth="2" />
          <text x="454" y="88" fontSize="13.5" fontWeight="700" fill="#6d28d9">4. Substitution (UV + Cl₂)</text>
          <text x="454" y="104" fontSize="12" fill="#475569">replaces H one by one</text>
        </svg>
      );

    case 'carbon-5':
      return (
        <svg viewBox="0 0 640 128" className={wrap} fontFamily={font}>
          {/* Micelle circle */}
          <circle cx="160" cy="64" r="19" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
          <text x="160" y="68" textAnchor="middle" fontSize="12" fontWeight="700" fill="#92400e">oil</text>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const x1 = 160 + 21 * Math.cos(rad);
            const y1 = 64 + 21 * Math.sin(rad);
            const x2 = 160 + 44 * Math.cos(rad);
            const y2 = 64 + 44 * Math.sin(rad);
            return (
              <g key={deg}>
                <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#b45309" strokeWidth="2" />
                <circle cx={x2} cy={y2} r="5" fill="#2563eb" />
              </g>
            );
          })}
          <text x="160" y="122" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#1e3a8a">Soap Micelle (heads out · tails in)</text>
          {/* Right contrast */}
          <rect x="330" y="20" width="280" height="36" rx="8" fill="#fee2e2" stroke="#dc2626" strokeWidth="1.8" />
          <text x="470" y="43" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#991b1b">Hard water (Ca²⁺/Mg²⁺) + soap → SCUM</text>
          <rect x="330" y="70" width="280" height="36" rx="8" fill="#dcfce7" stroke="#059669" strokeWidth="1.8" />
          <text x="470" y="93" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#065f46">Detergents stay soluble → lather ✓</text>
        </svg>
      );

    default:
      return null;
  }
}
