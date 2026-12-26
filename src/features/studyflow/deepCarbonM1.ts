export interface DeepSectionData {
  tag: string;
  heading: string;
  body: string[];
  visualId?: string;
  callout?: { title: string; text: string; tone: 'blue' | 'amber' | 'emerald' | 'violet' };
  miniTable?: { headers: string[]; rows: string[][] };
}

export const CARBON_M1_DEEP_SECTIONS: DeepSectionData[] = [
  {
    tag: '1A · Root Foundations — Zero Assumed Knowledge',
    heading: 'Before Carbon: What Actually Causes ANY Chemical Bond?',
    visualId: '1a-shells',
    body: [
      'Every atom consists of two distinct parts: a tiny, extraordinarily dense nucleus holding positive protons (+) and neutral neutrons (0), surrounded by a vast cloud of tiny, fast-moving negative electrons (−). If a stadium were an atom, the nucleus would be a marble sitting on the center spot — and the electrons would be dust specks drifting around the top stands.',
      'Because protons are locked deeply inside the nucleus, ordinary chemical reactions never touch them. ALL of chemistry — burning wood, rusting iron, digesting food, forming DNA — is strictly the story of outer electrons rearranging themselves between neighboring nuclei.',
      'For the first 20 elements, electrons fill concentric energy shells in a simple order: K shell (max 2), L shell (max 8), M shell (max 8 for elements up to Calcium). The electrons in the outermost occupied shell are called valence electrons — they are the only electrons that collide with and respond to other atoms.',
      'Crucial Correction to a Common School Myth: Textbooks often say “atoms WANT to have 8 electrons like noble gases.” Atoms do not have brains, feelings, or desires! The real physical reason atoms bond is energy minimization: systems of positive nuclei and negative electrons always settle into the arrangement with the lowest possible potential energy — where electrostatic attractions beat out repulsions.',
      'Check how this works in ordinary table salt (NaCl): Sodium (Z = 11) has shells (2, 8, 1) — one lone electron sitting far from the nucleus in the M shell. Chlorine (Z = 17) has shells (2, 8, 7) — 17 protons pulling strongly on an outer shell that is just 1 electron short of 8. Transferring that single electron produces Na⁺ (2, 8) and Cl⁻ (2, 8, 8). Those opposite charges then lock together in all three directions into a giant, rigid ionic crystal lattice — NOT just a single isolated Na–Cl pair floating around!',
    ],
    miniTable: {
      headers: ['Element', 'Atomic No. (Z)', 'Shell Config', 'Valence e⁻', 'Gap to Full Shell'],
      rows: [
        ['Hydrogen (H)', '1', '1', '1', '1 away from He (2)'],
        ['Helium (He)', '2', '2', '2', '0 (Already full!)'],
        ['Carbon (C)', '6', '2, 4', '4', '4 away from He OR Ne'],
        ['Nitrogen (N)', '7', '2, 5', '5', '3 away from Ne (2,8)'],
        ['Oxygen (O)', '8', '2, 6', '6', '2 away from Ne (2,8)'],
        ['Neon (Ne)', '10', '2, 8', '8', '0 (Already full!)'],
        ['Sodium (Na)', '11', '2, 8, 1', '1', '1 above Ne (2,8)'],
        ['Silicon (Si)', '14', '2, 8, 4', '4', '4 away from Ne OR Ar'],
        ['Chlorine (Cl)', '17', '2, 8, 7', '7', '1 away from Ar (2,8,8)'],
      ],
    },
    callout: {
      title: 'Thinking Model · First Principles (Kill Anthropomorphism)',
      text: 'Whenever you catch yourself saying “this atom wants 8 electrons,” replace it with: “this arrangement lowers the total electrostatic energy.” That one habit fixes confusion in bonding, ions, electronegativity, and reaction mechanisms later.',
      tone: 'blue',
    },
  },
  {
    tag: '1B · First-Principles Energy Test on Carbon (Z = 6)',
    heading: 'Why Both C⁴⁻ and C⁴⁺ Fail Catastrophically (With Real Numbers)',
    visualId: '1b-energy',
    body: [
      'Carbon sits in the exact middle of the second period: shells (2, 4). To reach a filled noble-gas shell by pure electron transfer (ionic bonding), Carbon faces two symmetrical options: gain 4 electrons to imitate Neon (2, 8), or lose 4 electrons to imitate Helium (2). Let’s calculate why BOTH fail completely.',
      'TEST 1 — Why Gaining 4 Electrons (C⁴⁻) Fails: Carbon’s nucleus contains only 6 positive protons. Adding 1 extra electron (C⁻) is just barely tolerated. Adding a 2nd, 3rd, and 4th negative electron forces 10 mutually repelling negative charges to orbit around only 6 positive protons (a severe 6 : 10 charge imbalance!). The outer shell swells outward, electron–electron repulsion explodes, and the extra electrons refuse to stay bound. In fact, adding electrons beyond the first one actually COSTS energy instead of releasing it.',
      'TEST 2 — Why Losing 4 Electrons (C⁴⁺) Fails: Compare the energy required to remove electrons one by one (sequential ionization energy, IE). Removing Sodium’s single outer electron costs just 496 kJ/mol — easy! Now look at Carbon’s real measured ionization energies:',
    ],
    miniTable: {
      headers: ['Step', 'Transition', 'Measured Energy Needed', 'Why It Jumps So Violently'],
      rows: [
        ['IE₁', 'C → C⁺ + e⁻', '1,086 kJ/mol', '6 protons gripping 6 electrons tightly (small atom!)'],
        ['IE₂', 'C⁺ → C²⁺ + e⁻', '2,353 kJ/mol', 'Now 6 protons pull on only 5 electrons — much tighter!'],
        ['IE₃', 'C²⁺ → C³⁺ + e⁻', '4,620 kJ/mol', '6 protons vs 4 electrons — inner squeeze intensifies'],
        ['IE₄', 'C³⁺ → C⁴⁺ + e⁻', '6,223 kJ/mol', '6 protons vs 3 electrons — astronomical cost!'],
        ['TOTAL', 'C → C⁴⁺ + 4e⁻', '≈ 14,282 kJ/mol', 'Nearly 29× harder than forming Na⁺ (496 kJ/mol)!'],
      ],
    },
    callout: {
      title: 'Energy Minimization Verdict',
      text: 'Both C⁴⁻ (repulsion explosion) and C⁴⁺ (≈ 14,282 kJ/mol energy wall) are completely inaccessible in ordinary chemistry. Therefore Carbon MUST take the third path: share its 4 outer electrons with neighboring atoms.',
      tone: 'emerald',
    },
  },
  {
    tag: '1C · How Covalent Sharing Actually Holds Two Atoms Together',
    heading: 'The Electrostatic Glue & The “Goldilocks” Bond Length',
    visualId: '1c-bond-valley',
    body: [
      'A textbook shortcut says “two atoms share electrons and become friends.” Here is what physically happens between two approaching Hydrogen atoms (each has 1 proton and 1 electron):',
      '• Far apart: Neither atom feels the other. Potential energy = 0.',
      '• Approaching into the sweet spot: Each atom’s electron cloud begins overlapping the other’s. Now there are FOUR new forces simultaneously: two attractive pulls (Proton A pulling Electron B, and Proton B pulling Electron A) and two repulsive pushes (Proton A pushing Proton B, and Electron A pushing Electron B). At the right distance, locating the negative electron pair BETWEEN the two positive nuclei makes the attractions beat the repulsions strongly!',
      '• Too close: The two positive nuclei get too close and repel each other violently — energy shoots straight upward.',
      '• Equilibrium (The Covalent Bond!): The exact distance where attraction and repulsion balance at the lowest possible energy is the bond length. For H₂, that happens at 74 pm with a bond energy of 436 kJ/mol. Neither atom lost its electron; both nuclei grip the shared pair at the same time — a shared electrostatic bridge!',
      'Now count EVERY SINGLE electron across classic covalent molecules to verify both duplets (for H) and octets (for C, N, O, Cl):',
    ],
    miniTable: {
      headers: ['Molecule', 'Total Valence e⁻', 'Shared Pairs', 'Bond Shown', 'Each Atom Counts'],
      rows: [
        ['H₂', '1 + 1 = 2', '1 pair', 'H — H', 'Each H feels 2 (duplet ✓)'],
        ['Cl₂', '7 + 7 = 14', '1 pair', 'Cl — Cl', 'Each Cl: 6 lone + 2 shared = 8 ✓'],
        ['H₂O', '2(1) + 6 = 8', '2 single pairs', 'H — O — H', 'O: 4 lone + 4 shared = 8; each H = 2 ✓'],
        ['NH₃', '5 + 3(1) = 8', '3 single pairs', 'H₃N (1 lone pair)', 'N: 2 lone + 6 shared = 8; each H = 2 ✓'],
        ['CH₄', '4 + 4(1) = 8', '4 single pairs', 'C with 4 × H', 'C: 8 shared = 8; each H = 2 ✓'],
        ['O₂', '6 + 6 = 12', '2 pairs', 'O = O', 'Each O: 4 lone + 4 shared = 8 ✓'],
        ['N₂', '5 + 5 = 10', '3 pairs', 'N ≡ N', 'Each N: 2 lone + 6 shared = 8 ✓'],
        ['CO₂', '4 + 2(6) = 16', 'Two double bonds', 'O = C = O', 'C: 8 shared; each O: 4 lone + 4 shared = 8 ✓'],
      ],
    },
  },
  {
    tag: '1D · Emergent Properties — Why Scale Separation Explains Everything',
    heading: 'Inside the Molecule (Strong) vs Between Molecules (Weak)',
    visualId: '1d-scale',
    body: [
      'One of the biggest errors in Class 10 Chemistry is mixing up two totally different scales of force: (1) Intramolecular bonds — the super-strong covalent bond INSIDE a single CH₄ molecule, and (2) Intermolecular forces — the very weak attractions BETWEEN two separate CH₄ molecules sitting near each other.',
      'When you boil methane or melt candle wax, you do NOT snap any C–H or C–C covalent bonds! The molecules stay completely intact — you only pull separate molecules apart from each other. Because the forces between neutral covalent molecules are weak, very little heat energy is needed:',
      '• NaCl (ionic 3D lattice): Melts at 801 °C, boils at 1,465 °C — because melting forces you to break strong full +/− electrostatic pulls in every direction.',
      '• CH₄ (neutral covalent molecules): Melts at −182 °C, boils at −161.5 °C — nearly a 1,000 °C gap! Same reason fuels like petrol, LPG, and ethanol evaporate so easily.',
      'Why pure covalent liquids don’t conduct electricity: Electric current requires mobile charged particles (free electrons like in metals, or free ions like in molten/dissolved NaCl). A bottle of pure sugar water, ethanol, or distilled oil contains only neutral, tightly bound covalent molecules — zero free ions, zero current! (Subtle check: HCl gas is covalent, yet dissolves in water to split into H⁺ and Cl⁻ ions — which IS why aqueous HCl conducts!)',
    ],
    callout: {
      title: 'Thinking Model · Scale Separation',
      text: 'Whenever a question asks about melting point, boiling point, or volatility, ask: “Am I breaking a bond INSIDE the molecule, or separating TWO molecules from each other?” In covalent substances, boiling only separates neighbors.',
      tone: 'violet',
    },
  },
  {
    tag: '1E · Edge Points, Exceptions & Myths (The Honest Class 11–12 Truth)',
    heading: 'Where Simplified Class 10 Rules Bend or Break',
    visualId: '1e-spectrum',
    body: [
      'School textbooks simplify early chapters so beginners aren’t buried. Knowing the real boundary conditions now keeps you from having to “unlearn” myths in Class 11–12:',
      '• Myth 1 — “Carbon can NEVER carry a charge.” Reality: Carbon cannot form stable crystalline C⁴⁺/C⁴⁻ salts, yet during organic reactions it regularly forms short-lived charged intermediates: Carbocations (R₃C⁺, 6 valence e⁻, electron-hungry), Carbanions (R₃C⁻, 8 valence e⁻ with a negative lone pair), and Free Radicals (R₃C·, 7 valence e⁻, neutral yet fiercely reactive). In Class 12, those three decide the outcome of nearly every mechanism!',
      '• Myth 2 — “Bonds are strictly 100% ionic OR 100% covalent.” Reality: Bonding is a continuous spectrum based on electronegativity difference. C–C is purely nonpolar covalent (50/50 equal sharing). C–H is nearly nonpolar. C–O and C–Cl are POLAR covalent (electrons drift closer to O or Cl, creating partial δ⁺ and δ⁻ charges!). And metal carbides like CaC₂ or Al₄C₃ have substantial ionic character.',
      '• Myth 3 — “The octet rule has no exceptions.” Reality: Even in Class 11 Ch 4 you meet famous stable exceptions: incomplete octets (BF₃ has only 6 e⁻ around B; BeCl₂ has 4), odd-electron molecules (NO has 11 total valence e⁻), and expanded octets using 3d orbitals (PCl₅ has 10 e⁻ around P; SF₆ has 12 e⁻ around S).',
      '• Myth 4 — “All covalent substances have low melting points.” Reality: Molecular covalent solids (CH₄, wax, dry ice) have low melting points. Network covalent solids — Diamond, Graphite, Quartz (SiO₂) — are wired together by continuous strong covalent bonds across the entire crystal! Diamond melts above 3,500 °C because melting DOES break true covalent bonds!',
    ],
    callout: {
      title: 'Why Boundary Testing Matters',
      text: 'Checking exceptions (“Wait — what about Diamond? What about HCl in water? What about CaC₂?”) turns memorized rules into genuine scientific judgment.',
      tone: 'amber',
    },
  },
  {
    tag: '1F · Thinking Models Summary & Class 9 → 12 Zoom-Out',
    heading: 'How Every Model Unlocked a Piece of This Module',
    body: [
      '• First Principles (Electrostatics): Replaced “atoms want 8” with real proton–electron attraction & repulsion.',
      '• Energy Minimization: Proved mathematically (IE total ≈ 14,282 kJ/mol vs C⁴⁻ repulsion) why Carbon shares instead of transferring.',
      '• Scale Separation: Explained the ~1,000 °C gap between NaCl and CH₄ without confusing inside-molecule vs between-molecule forces.',
      '• Boundary & Spectrum Thinking: Separated molecular covalent solids from giant covalent networks (diamond), and neutral molecules from short-lived intermediates (C⁺, C⁻).',
      'Where this grows next in the Atlas: Class 9 Atomic Structure (2,8,8) → HERE (Carbon Ch 4 Covalent Foundation) → Class 11 Chem Ch 4 (VSEPR 3D shapes, Hybridisation sp³/sp²/sp, σ/π bonds) → Class 11 GOC (carbocation/carbanion stability) → Class 12 Organic Mechanisms (SN1, SN2, E1, E2).',
    ],
  },
  {
    tag: '1G · Deep Reasoning Self-Test (Think Before Moving On)',
    heading: '6 Non-Rote Questions to Confirm Zero Gaps',
    body: [
      'Try answering each one in your own words before moving to Module 2:',
      '1. Why is it inaccurate to say “Carbon forms covalent bonds because it wants to be like Neon”?',
      '2. Explain why IE₄ of Carbon (6,223 kJ/mol) is nearly 6× larger than IE₁ (1,086 kJ/mol), even though both remove an electron from the exact same L shell.',
      '3. When methane (CH₄) boils at −161.5 °C, are any C–H covalent bonds broken? Explain clearly.',
      '4. Both CH₄ and Diamond contain ONLY strong covalent bonds. Why does Diamond melt above 3,500 °C while CH₄ boils at −161.5 °C?',
      '5. HCl is a covalent molecule, yet hydrochloric acid in water conducts electricity strongly. Why doesn’t that contradict the rule that covalent substances are poor conductors?',
      '6. Silicon (Z = 14) sits directly below Carbon and also has 4 valence electrons. Predict one way Silicon bonding resembles Carbon and one way it fails to match Carbon.',
    ],
  },
];
