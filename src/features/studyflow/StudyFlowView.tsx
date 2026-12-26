import { useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, PenTool, AlertTriangle } from 'lucide-react';
import { MagnetLab } from '../../components/visualizers/MagnetLab';
import { CarbonChainLab, CovalentDotLab } from '../../components/visualizers/CarbonLab';
import { PaperSketch } from '../../components/visualizers/PaperSketches';
import { useAtlasStore } from '../../store/useAtlasStore';

type ChapterKey = 'magnets' | 'carbon';
type BlockKey = 'block1' | 'block2' | 'block3';

interface ModuleTable {
  headers: string[];
  rows: string[][];
}

interface DeepSection {
  tag: string;
  heading: string;
  body: string[];
  callout?: { title: string; text: string; tone: 'blue' | 'amber' | 'emerald' | 'violet' };
}

interface FlowModule {
  code: string;
  title: string;
  model?: string;
  paragraphs: string[];
  deepSections?: DeepSection[];
  table?: ModuleTable;
  steps?: { label: string; detail: string }[];
  contrast?: { a: string; b: string; diff: string; why: string }[];
  visual?: 'magnet' | 'covalent' | 'chain';
  realWorld?: string;
  worthNoting: string[];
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
  modules: FlowModule[];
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
    thinkingModel: 'Observation · Contrast Cases · Sure-Test Logic',
    modules: [
      {
        code: 'Module 1',
        title: 'Discovery & Shapes of Magnets',
        model: 'Real-World Context',
        paragraphs: [
          'The chapter begins with Reshma, a girl living in a coastal town in Kerala who loves writing stories. While imagining ancient sailors caught in a storm beneath a completely overcast sky — no Sun by day, no stars by night — she wondered how they ever found directions at sea. That puzzle leads straight to the magnetic compass.',
          'Long before factories existed, people discovered naturally occurring magnetic rocks called lodestones, which early sailors used to navigate. Today we also craft artificial magnets from iron and special alloys in many practical shapes for labs and everyday objects like pencil-box clasps, fridge stickers, pin holders, and toys.',
        ],
        table: {
          headers: ['Magnet Shape', 'Physical Form', 'Common Everyday Use'],
          rows: [
            ['Bar magnet', 'Rectangular block with poles at its two ends', 'Classroom experiments & direction finding'],
            ['U-shaped / Horseshoe', 'Bent into a U so both poles face one side', 'Lifting heavy iron objects cleanly'],
            ['Ring magnet', 'Flat circular disc with a center hole', 'Speakers, motors & floating-ring toys'],
            ['Cylindrical magnet', 'Long round rod with poles on its flat ends', 'Science kits & magnetic stirrers'],
            ['Disc & Spherical', 'Coin-like flat discs or solid balls', 'Pencil boxes, clasps & puzzles'],
          ],
        },
        worthNoting: [
          'Natural magnet = lodestone (ancient navigation rock).',
          'Artificial magnets come in 5 shapes: bar, U-shaped (horseshoe), ring, cylindrical, disc/spherical.',
        ],
      },
      {
        code: 'Module 2',
        title: 'Magnetic vs Non-Magnetic Materials',
        model: 'Eliminating False Generalizations',
        paragraphs: [
          'Imagine dropping steel sewing needles into a tray of sand, wooden toothpicks, and plastic beads. Picking them out by hand takes forever — sweeping a magnet over the tray lifts ONLY the needles cleanly.',
          'Here is the first classic mistake beginners make: assuming “all shiny metals stick to a magnet.” Test copper wire, aluminium foil, a silver spoon, or gold jewelry — a standard magnet completely ignores every single one of them! Magnetic attraction depends on composition, not metallic shine.',
        ],
        table: {
          headers: ['Object Tested', 'Made Of', 'Sticks to Magnet?', 'Classification'],
          rows: [
            ['Iron nail', 'Iron', 'Yes', 'Magnetic'],
            ['Steel spoon / Paper clip', 'Steel (iron alloy)', 'Yes', 'Magnetic'],
            ['Pencil / Ruler', 'Wood / Plastic', 'No', 'Non-magnetic'],
            ['Eraser / Glass marble', 'Rubber / Glass', 'No', 'Non-magnetic'],
            ['Copper wire / Aluminium foil', 'Copper / Aluminium', 'No', 'Non-magnetic'],
          ],
        },
        realWorld: 'Try at your desk (2 min): Hold a fridge magnet near a steel spoon, aluminium foil, a plastic cap, and a coin. Predict BEFORE touching each one!',
        worthNoting: [
          'Magnetic materials: ONLY iron (Fe), nickel (Ni), and cobalt (Co) — plus alloys containing them like steel.',
          'Trap: Copper, aluminium, gold, and silver are metals, yet NON-magnetic.',
        ],
      },
      {
        code: 'Module 3',
        title: 'Poles of a Magnet & Inseparable Pairs',
        model: 'Observation → Invariant Rule',
        paragraphs: [
          'Spread dry iron filings across a sheet of paper and roll a bar magnet through them (Activity 4.2). They do NOT cling evenly along the bar — thick clumps pile up at the two ends, while the middle stays almost bare. Those two regions of maximum magnetic pull are called the poles of the magnet: the North pole (N) and South pole (S).',
          'Now ask a sharp prediction question: If you snap a bar magnet cleanly through the middle (N on the left, S on the right), do you get a separate North piece and a separate South piece? NO! Every broken piece instantly becomes a complete miniature magnet with its own N and S pole.',
          'Even better: look at the two freshly broken faces right where it snapped. The left piece’s broken right face becomes a new South pole, and the right piece’s broken left face becomes a new North pole — so the freshly broken faces ATTRACT each other!',
        ],
        steps: [
          { label: 'Original', detail: '[ N ———————— S ]  (strongest at the two ends, weak in the center)' },
          { label: 'Snap in half', detail: '[ N —— S ]   +   [ N —— S ]  (two full mini-magnets — no lone poles ever exist!)' },
          { label: 'Broken faces', detail: 'New S faces new N → the freshly broken ends attract each other.' },
        ],
        worthNoting: [
          'Pull is strongest at the two ends (poles: N & S), weakest at the middle.',
          'Poles ALWAYS exist in N–S pairs — breaking a magnet creates smaller complete magnets.',
        ],
      },
      {
        code: 'Module 4',
        title: 'Finding Directions & Making Your Own Compass',
        model: 'Earth Analogy & Procedure Logic',
        paragraphs: [
          'Suspend a bar magnet horizontally by a thread tied at its center (Activity 4.3), spin it gently, and wait until it stops. Every single time, it settles along the geographic North–South direction. Why? Because Earth itself behaves like a giant magnet guiding every freely suspended magnet.',
          'A magnetic compass uses this exact fact: a tiny magnetized needle is pivoted at its center inside a glass-covered dial marked N, S, E, W, NE, NW, SE, SW. To read directions properly, turn the dial until the “N” mark sits directly under the red/North-seeking tip of the needle. Long before pocket compasses, Indian sailors used the matsya-yantra — a magnetized fish-shaped piece of iron floated in oil to find North–South at sea!',
        ],
        steps: [
          { label: 'Step 1', detail: 'Place an ordinary iron sewing needle flat on a table.' },
          { label: 'Step 2', detail: 'Touch one pole of a bar magnet to one end of the needle and stroke smoothly to the other end.' },
          { label: 'Step 3', detail: 'Lift the magnet STRAIGHT UP (never rub back and forth!) and repeat in the exact same direction 30–40 times.' },
          { label: 'Step 4', detail: 'Push the magnetized needle through a small cork/foam piece and float it in still water — it aligns North–South!' },
        ],
        contrast: [
          {
            a: 'Stroking one way (lifting each time)',
            b: 'Rubbing back and forth',
            diff: 'One-way strokes align tiny internal magnetic units consistently.',
            why: 'Back-and-forth rubbing reverses and scrambles them on every return stroke, leaving the needle unmagnetized.',
          },
          {
            a: 'Earth’s Geographic North',
            b: 'Earth’s Magnetic Pole near North',
            diff: 'Since unlike poles attract and a compass N-tip points North, Earth acts like a magnetic South pole near geographic North.',
            why: 'Assuming “North attracts North” flips the law of poles backwards.',
          },
        ],
        worthNoting: [
          'Freely suspended magnet always aligns geographic North–South (Earth acts like a giant magnet).',
          'Historical note: Matsya-yantra (magnetized fish floated in oil).',
          'DIY needle: ALWAYS stroke in ONE direction (lift up between strokes).',
        ],
      },
      {
        code: 'Module 5',
        title: 'Attraction, Repulsion & The Sure Test',
        model: 'Eliminating False Positives',
        visual: 'magnet',
        paragraphs: [
          'Place Magnet A on two or three round wooden pencils so it can roll freely (Activity 4.5), and bring the poles of Magnet B near it one by one. You observe one clean rule: like poles repel (N–N, S–S push apart) and unlike poles attract (N–S pulls together).',
          'Now solve the famous unmarked-bars puzzle: Someone gives you three identical shiny metal bars — two are magnets and one is plain iron — with no thread or compass. How do you find the plain iron bar with 100% certainty? Test pairs end-to-end looking for REPULSION. A magnet attracts both an opposite pole AND plain iron, so attraction proves nothing on its own; only two magnets can ever repel each other! The pair that repels is the two magnets — leaving the third bar as plain iron.',
          'Also note Activity 4.7: slide thin sheets of wood, cardboard, plastic, or glass between a magnet and a compass needle. The needle stays deflected — magnetic force passes right through non-magnetic barriers!',
        ],
        table: {
          headers: ['Pole of A', 'Pole of B', 'Observed Motion', 'Law'],
          rows: [
            ['North (N)', 'North (N)', 'Pushes away (rolls apart)', 'Like poles repel'],
            ['South (S)', 'South (S)', 'Pushes away (rolls apart)', 'Like poles repel'],
            ['North (N)', 'South (S)', 'Pulls together (sticks)', 'Unlike poles attract'],
            ['South (S)', 'North (N)', 'Pulls together (sticks)', 'Unlike poles attract'],
          ],
        },
        worthNoting: [
          'Like poles repel · Unlike poles attract.',
          '★ SURE TEST: Repulsion (NOT attraction) proves both objects are magnets.',
          'Magnetic force passes cleanly through non-magnetic barriers (paper, plastic, glass, water).',
        ],
      },
      {
        code: 'Module 6',
        title: 'Fun with Magnets & Keeping Them Safe',
        model: 'Cause → Preservation Rule',
        paragraphs: [
          'Because magnetic force acts across empty space and through non-magnetic materials, magnets power classic science tricks: hanging a vertical garland of steel paper clips, steering steel balls through a cardboard maze from underneath, fishing a fallen paper clip out of a glass of water without getting your fingers wet, racing repelling matchbox cars, and building a hopping paper frog with ring magnets.',
          'However, magnets can gradually lose their magnetism (demagnetize) if mistreated. Proper handling and storage keep them strong for years.',
        ],
        table: {
          headers: ['Avoid Doing This', 'Correct Storage & Care'],
          rows: [
            ['Dropping, hammering, or banging', 'Handle gently; avoid physical shocks'],
            ['Heating over a flame or extreme heat', 'Keep at normal room temperature'],
            ['Storing bar magnets randomly with like poles touching', 'Store in pairs with unlike poles side by side, wooden spacer between, and soft iron keepers across both ends'],
            ['Leaving a horseshoe magnet’s poles bare', 'Place a soft iron piece across both poles'],
            ['Putting near phones, laptops, TVs, or cards', 'Keep away from electronics and magnetic stripe cards'],
          ],
        },
        worthNoting: [
          'Demagnetization causes: dropping, hammering, heating.',
          'Storage: pair bar magnets with unlike poles side by side + wood spacer + soft iron keepers.',
          'Where this grows next: Class 7–10 Electricity & Magnetism → Class 12 Moving Charges & Magnetism.',
        ],
      },
    ],
    checks: [
      {
        id: 'mag-c1',
        q: 'You have 3 identical unmarked bars (2 magnets, 1 plain iron). What single observation identifies the two magnets with 100% certainty?',
        options: [
          'Two bars stick together strongly.',
          'Two bars push apart (repel) when brought end-to-end.',
          'One bar is heavier than the others.',
        ],
        correct: 1,
        why: 'A magnet attracts both an opposite pole AND plain iron. Only two magnets can repel each other.',
        trapLabel: 'Confusing attraction with proof of a magnet',
      },
      {
        id: 'mag-c2',
        q: 'You snap a bar magnet cleanly through its center. What happens to the two freshly broken faces?',
        options: [
          'They stay neutral (no magnetism).',
          'One becomes a new South pole and the other a new North pole — so they attract.',
          'Both become North poles — so they repel.',
        ],
        correct: 1,
        why: 'Every broken half becomes a full N–S magnet, with opposite poles on the freshly broken faces.',
        trapLabel: 'Thinking breaking a magnet separates N and S',
      },
      {
        id: 'mag-c3',
        q: 'Why must you lift the magnet up and stroke a sewing needle in ONE direction instead of rubbing back and forth?',
        options: [
          'Back-and-forth rubbing creates too much heat immediately.',
          'Every return stroke reverses and scrambles the internal magnetic alignment.',
          'Magnets only work moving left to right.',
        ],
        correct: 1,
        why: 'One-way strokes align internal magnetic units consistently; reversing cancels that alignment.',
        trapLabel: 'Rubbing back and forth when magnetizing a needle',
      },
      {
        id: 'mag-c4',
        q: 'Which set contains ONLY magnetic materials?',
        options: ['Copper, Aluminium, Iron', 'Iron, Nickel, Cobalt', 'Steel, Silver, Glass'],
        correct: 1,
        why: 'Copper, aluminium, and silver are shiny metals yet completely non-magnetic.',
        trapLabel: 'Assuming all shiny metals are magnetic',
      },
    ],
    sheetTitle: 'Ch 4 · Exploring Magnets (Compact Sheet)',
    sheetBoxes: [
      { head: '1. Shapes & Materials', color: 'border-blue-700 bg-blue-50/50', lines: ['Natural: lodestone · Artificial: bar, U, ring, cyl., disc', 'Magnetic: Fe, Ni, Co (+ steel) — NOT Cu, Al, Ag!'] },
      { head: '2. Poles & Pairs', color: 'border-violet-700 bg-violet-50/50', lines: ['Strongest at ends (N & S), weak in middle', 'Break in half → 2 full N–S magnets (broken faces attract)'] },
      { head: '3. ★ The Sure Test', color: 'border-rose-700 bg-rose-50/50', lines: ['N↔N / S↔S repel · N↔S attract', 'Only REPULSION proves both bars are magnets!'] },
      { head: '4. Compass & Storage', color: 'border-emerald-700 bg-emerald-50/50', lines: ['Earth guides free magnet N–S (matsya-yantra)', 'DIY needle: stroke ONE way 30–40 times', 'Avoid heat/drops · store in unlike-pole pairs + keepers'] },
    ],
  },

  carbon: {
    key: 'carbon',
    badge: 'Class 10 · Science · Ch 4',
    title: 'Carbon and its Compounds',
    refPath: '06-Class-10/Science/Ch04-Carbon-and-its-Compounds.md',
    thinkingModel: 'Energy Feasibility · Structure → Property → Exception',
    modules: [
      {
        code: 'Module 1',
        title: 'Why Carbon Forms Covalent Bonds (Full First-Principles Deep Dive)',
        model: 'First Principles · Energy Minimization · Boundary Thinking',
        paragraphs: [
          'Most textbooks start Chapter 4 with one rushed sentence: “Carbon has 4 valence electrons, so it shares them to form covalent bonds.” That single shortcut forces you to memorize the entire rest of Organic Chemistry blindly. Let’s build it slowly from scratch—no skipped logic, no hand-waving—so every rule ahead feels inevitable.',
        ],
        deepSections: [
          {
            tag: '1A · Root Prerequisite Check (From Class 8–9)',
            heading: 'What Actually Makes Two Atoms Bond?',
            body: [
              'Every atom has a tiny, dense positive nucleus (protons + neutrons) surrounded by negative electrons arranged in shells: K (max 2), L (max 8), M (max 8 for the first 20 elements).',
              'Atoms with a completely filled outer shell — noble gases like Helium (2) and Neon (2, 8) — are already in a deep energy valley, so they barely react with anything. Other atoms react purely because rearranging electrons (transferring or sharing them) lowers their total energy and lets them reach a stable filled outer shell.',
              'Sanity check: In NaCl (table salt), Sodium (2, 8, 1) loses just 1 electron to become Na⁺ (2, 8), and Chlorine (2, 8, 7) gains that 1 electron to become Cl⁻ (2, 8, 8). Opposite charges then pull together tightly — that is an ionic bond.',
            ],
            callout: {
              title: 'Micro-Repair Rule',
              text: 'If you forget an element’s shell layout, just fill K→2, L→8, M→8 using its atomic number Z. For Carbon, Z = 6: put 2 in K, leaving 4 in L → (2, 4).',
              tone: 'blue',
            },
          },
          {
            tag: '1B · The Opening Tension (First Principles Energy Test)',
            heading: 'Test Both Ionic Options for Carbon (2, 4) — Why Both Fail',
            body: [
              'Carbon sits right in the middle of the second row: 4 outer electrons, needing either +4 more to reach Neon (2, 8) or −4 removed to drop down to Helium (2). Let’s test BOTH options honestly using plain electrostatic forces:',
              'Option 1 — Gain 4 electrons to become C⁴⁻ (2, 8): Carbon only has 6 positive protons in its nucleus. Trying to grip 10 negative electrons with just 6 protons creates fierce electron–electron repulsion in the outer shell. The nucleus physically cannot hold 4 extra electrons stably.',
              'Option 2 — Lose 4 electrons to become C⁴⁺ (2): Removing the 1st electron from a neutral atom takes energy. Once it’s gone, the remaining 5 electrons are pulled even more tightly by those 6 protons — so removing the 2nd takes much more energy, the 3rd even more, and the 4th requires an enormous amount of energy that ordinary chemical reactions simply cannot supply.',
            ],
            callout: {
              title: 'Systems Thinking — Energy Minimization',
              text: 'Nature never picks a path that costs huge energy when a cheaper stable valley exists. When transferring 4 electrons fails in both directions, the ONLY way forward is sharing.',
              tone: 'emerald',
            },
          },
          {
            tag: '1C · How Sharing Actually Works (No Hand-Waving)',
            heading: 'Why a Shared Pair Holds Two Atoms Together',
            body: [
              'When Carbon meets four Hydrogen atoms (each H has 1 electron, needing 1 more to feel like Helium’s 2), their outer electron clouds overlap. One electron from Carbon and one from Hydrogen spend time right in the region BETWEEN the two nuclei.',
              'Why is that stable? Because that negative shared pair is simultaneously pulled inward by BOTH positive nuclei — like a strong electrostatic bridge gluing the atoms together! Neither atom loses ownership; both get to count the shared pair toward their full shell.',
              'Count every electron in Methane (CH₄) carefully: Carbon started with 4 outer e⁻ and gets 1 shared from each of the 4 H atoms → 4 + 4 = 8 (full octet!). Each Hydrogen started with 1 e⁻ and gets 1 shared from Carbon → 1 + 1 = 2 (full duplet!).',
            ],
          },
          {
            tag: '1D · Boundary & Edge-Point Check (Where the Rule Has Exceptions!)',
            heading: 'Wait — Can Carbon NEVER Form Ions?',
            body: [
              'Class 10 simplifies the rule to “Carbon forms covalent bonds.” That is true for almost all stable organic molecules — yet knowing the real edge points protects you from surprises in Class 11–12:',
              '• Reactive Intermediates (Class 11–12 Organic): During chemical reactions, Carbon temporarily exists as short-lived charged species — carbocations (C⁺ with 6 electrons, electron-poor) and carbanions (C⁻ with a lone pair, electron-rich). They don’t sit stably in a bottle like NaCl, yet they decide the exact path of SN1, SN2, and E1 reactions!',
              '• Metal Carbides: With strongly electropositive metals (like CaC₂ or Al₄C₃), bonds take on significant ionic character — proving chemistry is always a spectrum from purely covalent to purely ionic, never a hard brick wall.',
            ],
            callout: {
              title: 'Edge-Case Thinking Takeaway',
              text: 'Every rule in science has a domain where it holds. For stable neutral Carbon compounds in everyday life: covalent sharing wins completely.',
              tone: 'amber',
            },
          },
          {
            tag: '1E · System Zoom-Out (Where This Connects)',
            heading: 'How This One Insight Unlocks Chapters Ahead',
            body: [
              'Because Carbon shares electrons directionally (instead of packing nondirectional +/− ions like NaCl), molecules have definite 3D shapes (Class 11 VSEPR & Hybridisation), weak intermolecular forces (explaining low melting/boiling points and why fuels evaporate easily), and zero free ions (explaining why pure organic liquids don’t conduct electricity).',
              'Everything coming next in Modules 2–6 — double/triple bonds, catenation, diamond vs graphite, functional groups, reactions, and soap micelles — grows straight out of this single shared-pair mechanism.',
            ],
            callout: {
              title: 'Next Grade Connection',
              text: 'Class 9 Atomic Structure (2, 8, 8) → HERE (Covalent Sharing) → Class 11 Ch 4 Chemical Bonding (Hybridisation sp³/sp²/sp) → Class 12 Organic Mechanisms.',
              tone: 'violet',
            },
          },
        ],
        table: {
          headers: ['Element (Z)', 'Shells', 'Best Strategy', 'Why That Wins', 'Typical Bond'],
          rows: [
            ['Sodium (11)', '2, 8, 1', 'Lose 1 e⁻ → Na⁺', 'Tiny energy cost to drop 1 lonely electron', 'Ionic'],
            ['Chlorine (17)', '2, 8, 7', 'Gain 1 e⁻ → Cl⁻', '17 protons easily pull 1 extra electron', 'Ionic'],
            ['Carbon (6)', '2, 4', 'Share 4 e⁻', 'Both C⁴⁺ and C⁴⁻ are energetically blocked', 'Covalent'],
            ['Silicon (14)', '2, 8, 4', 'Share 4 e⁻ (weaker)', 'Larger atom → weaker Si–Si chains than C–C', 'Covalent (shorter chains)'],
          ],
        },
        worthNoting: [
          'Carbon (Z = 6) = (2, 4). Neither C⁴⁺ nor C⁴⁻ forms easily.',
          'Therefore Carbon forms covalent bonds by SHARING electrons.',
        ],
      },
      {
        code: 'Module 2',
        title: 'Single, Double & Triple Covalent Bonds',
        model: 'Visual Sharing → Macro Properties',
        visual: 'covalent',
        paragraphs: [
          'In a covalent bond, every shared pair counts toward the outer shell of BOTH atoms simultaneously — like two people sharing one umbrella so both stay dry. One shared pair gives a single bond (—), two pairs give a double bond (=), and three pairs give a triple bond (≡).',
          'This explains two famous physical properties instantly: covalent molecules have strong bonds INSIDE each molecule, yet weak forces BETWEEN separate molecules — so they melt and boil easily (low m.p./b.p.). And because no free ions or charged particles are formed, most covalent compounds are poor conductors of electricity.',
        ],
        table: {
          headers: ['Bond Type', 'Shared Pairs', 'Example', 'Strength & Length'],
          rows: [
            ['Single (—)', '1 pair (2 e⁻)', 'H₂, CH₄, C₂H₆', 'Longest, weakest of the three'],
            ['Double (=)', '2 pairs (4 e⁻)', 'O₂, C₂H₄', 'Shorter, stronger'],
            ['Triple (≡)', '3 pairs (6 e⁻)', 'N₂, C₂H₂', 'Shortest, strongest'],
          ],
        },
        worthNoting: [
          '1 pair = single (—) · 2 pairs = double (=) · 3 pairs = triple (≡).',
          'Low m.p./b.p. (weak intermolecular forces) + poor electricity conductor (no free ions).',
        ],
      },
      {
        code: 'Module 3',
        title: 'Why Carbon Alone Forms Millions of Compounds',
        model: 'Two Core Superpowers',
        paragraphs: [
          'No other element comes close to Carbon’s versatility. Two properties work together: (1) Tetravalency — with 4 valence electrons, every Carbon atom forms 4 bonds at once in 3D space (with H, O, N, S, Cl, or other C atoms). (2) Catenation — Carbon links strongly to itself to build straight chains, branched chains, and closed rings.',
          'Why can’t Silicon (also group 14, 4 valence electrons!) do this equally well? Because Silicon atoms are larger, making Si–Si bonds weaker and reactive. Carbon is small, so its nucleus grips the shared electrons tightly — producing unusually strong, stable C–C bonds!',
        ],
        contrast: [
          {
            a: 'Diamond (3D rigid network)',
            b: 'Graphite (layered sheets)',
            diff: 'In diamond each C bonds to 4 others (hardest natural substance, insulator). In graphite each C bonds to 3 others with 1 free electron per atom.',
            why: 'Same exact element (Carbon), completely opposite properties purely from bonding geometry (allotropy)!',
          },
          {
            a: 'Carbon C–C bonds',
            b: 'Silicon Si–Si bonds',
            diff: 'Small C atom holds shared pair tightly → very stable long chains.',
            why: 'Larger Si atom makes weaker Si–Si bonds (chains break easily beyond ~7–8 atoms).',
          },
        ],
        worthNoting: [
          'Two superpowers: Tetravalency (4 bonds) + Catenation (strong self-linking).',
          'Allotropes of Carbon: Diamond (4 bonds, insulator) vs Graphite (3 bonds, conducts!).',
        ],
      },
      {
        code: 'Module 4',
        title: 'Chains, Homologous Series & IUPAC Naming',
        model: 'Pattern & Modular Naming',
        visual: 'chain',
        paragraphs: [
          'Instead of memorizing millions of separate names, organic chemistry organizes molecules into families called homologous series — where every member shares the same functional group and differs from its neighbor by exactly —CH₂— (molecular mass +14 u).',
          'Because the reactive functional group stays identical, chemical properties remain similar across the series, while physical properties (melting/boiling point) rise smoothly as the chain gets heavier.',
        ],
        table: {
          headers: ['Functional Group', 'Structure', 'IUPAC Suffix', 'Example (2 Carbons)'],
          rows: [
            ['Alcohol', '—OH', '-ol', 'Ethanol (CH₃CH₂OH)'],
            ['Aldehyde', '—CHO', '-al', 'Ethanal (CH₃CHO)'],
            ['Ketone', '>C=O (middle)', '-one', 'Propanone (3 C min!)'],
            ['Carboxylic Acid', '—COOH', '-oic acid', 'Ethanoic acid (CH₃COOH)'],
          ],
        },
        worthNoting: [
          'Roots: 1 meth · 2 eth · 3 prop · 4 but · 5 pent · 6 hex.',
          'Homologous step = —CH₂— (+14 u) → same chemistry, smooth physical trend.',
          'Name = Root + Bond (-ane/-ene/-yne) + Group suffix (-ol, -al, -one, -oic acid).',
        ],
      },
      {
        code: 'Module 5',
        title: 'The 4 Essential Carbon Reactions',
        model: 'Input → Condition → Output',
        paragraphs: [
          'Most Class 10 organic reactions boil down to just four clear patterns. Watch the flame color first: saturated hydrocarbons (single bonds, e.g., LPG) burn with a clean blue flame in plenty of air; unsaturated ones (double/triple bonds) have a higher carbon ratio and often burn with a yellow, sooty flame.',
        ],
        table: {
          headers: ['Reaction', 'What Happens', 'Key Condition / Catalyst', 'Example'],
          rows: [
            ['Combustion', 'Burns in O₂ → CO₂ + H₂O + heat/light', 'Sufficient O₂ (clean) vs limited (sooty)', 'CH₄ + 2O₂ → CO₂ + 2H₂O'],
            ['Oxidation', 'Alcohol turns into carboxylic acid', 'Alkaline KMnO₄ or acidified K₂Cr₂O₇', 'Ethanol → Ethanoic acid'],
            ['Addition', 'H₂ adds across = or ≡ bond', 'Nickel (Ni) or Palladium (Pd) catalyst', 'Vegetable oil → Vanaspati ghee'],
            ['Substitution', 'Cl replaces H one by one in alkane', 'Sunlight (UV)', 'CH₄ + Cl₂ → CH₃Cl + HCl'],
          ],
        },
        worthNoting: [
          'Saturated (—) → clean blue flame · Unsaturated (=, ≡) → yellow sooty flame.',
          '4 reactions: Combustion, Oxidation (KMnO₄), Addition (Ni, turns = into —), Substitution (sunlight).',
        ],
      },
      {
        code: 'Module 6',
        title: 'Ethanol, Ethanoic Acid & Soap Micelles',
        model: 'Structure → Everyday Behavior',
        paragraphs: [
          'Soap molecules are built with a clever split personality: one end is a water-loving ionic head (hydrophilic) and the other is a long oil-loving carbon tail (hydrophobic). When mixed with dirty clothes and water, the tails poke straight into oily grease droplets while the heads face outward into water — forming spherical clusters called micelles that lift oil right off fabric.',
          'Why does soap fail in hard water? Hard water contains dissolved Ca²⁺ and Mg²⁺ ions, which react with soap to form an insoluble grayish precipitate called scum instead of lather! Detergents use ammonium or sulfonate heads that remain soluble even with Ca²⁺/Mg²⁺ — so they keep lathering.',
          'Where this grows next: Class 11 GOC & IUPAC → Class 12 Haloalkanes, Alcohols, Aldehydes & Reaction Mechanisms (SN1/SN2/E1/E2).',
        ],
        contrast: [
          {
            a: 'Soap in soft water',
            b: 'Soap in hard water',
            diff: 'Soft water lets micelles disperse freely → rich lather.',
            why: 'Hard water’s Ca²⁺ / Mg²⁺ ions trap soap into insoluble scum.',
          },
          {
            a: 'Ethanol (CH₃CH₂OH)',
            b: 'Ethanoic acid (CH₃COOH)',
            diff: 'Ethanol is neutral and reacts with Na releasing H₂. Ethanoic acid is acidic (turns blue litmus red) and reacts with NaHCO₃ releasing brisk CO₂.',
            why: 'Classic lab test to distinguish them immediately!',
          },
        ],
        worthNoting: [
          'Micelle: hydrophilic ionic head out (water), hydrophobic carbon tail in (oil).',
          'Hard water (Ca²⁺/Mg²⁺) + soap → insoluble scum (detergents don’t form scum).',
          'Test: Ethanol + Na → H₂ · Ethanoic acid + NaHCO₃ → CO₂ effervescence.',
        ],
      },
    ],
    checks: [
      {
        id: 'car-c1',
        q: 'Why does Carbon share electrons instead of forming C⁴⁺ or C⁴⁻?',
        options: [
          'Because Carbon is a metal.',
          'Gaining 4e⁻ makes 6 protons hold 10e⁻; losing 4e⁻ takes enormous energy.',
          'Because Carbon already has a full outer shell.',
        ],
        correct: 1,
        why: 'Both ionic routes are energetically blocked — covalent sharing solves both.',
        trapLabel: 'Forgetting the energy reason behind covalent bonding',
      },
      {
        id: 'car-c2',
        q: 'What distinguishes diamond (insulator) from graphite (conductor)?',
        options: [
          'They are made of different elements.',
          'Diamond bonds each C to 4 others rigidly; graphite bonds each C to 3 others with 1 free electron.',
          'Graphite contains free metal ions.',
        ],
        correct: 1,
        why: 'Both are pure Carbon (allotropes) — bonding geometry alone flips conductivity.',
        trapLabel: 'Forgetting why graphite conducts while diamond insulates',
      },
      {
        id: 'car-c3',
        q: 'What separates consecutive members of a homologous series?',
        options: ['—O— (+16 u)', '—CH₂— (+14 u)', '—H₂— (+2 u)'],
        correct: 1,
        why: 'Every step adds 1 C (12 u) + 2 H (2 u) = +14 u.',
        trapLabel: 'Mixing up homologous series difference (+14 u)',
      },
      {
        id: 'car-c4',
        q: 'Which reagent instantly converts unsaturated vegetable oil into saturated fat (Addition reaction)?',
        options: ['Sunlight + Cl₂', 'H₂ gas with Nickel (Ni) catalyst', 'Baking soda (NaHCO₃)'],
        correct: 1,
        why: 'Hydrogenation adds H₂ across C=C bonds using Ni or Pd catalyst.',
        trapLabel: 'Mixing up Addition (Ni + H₂) vs Substitution (sunlight + Cl₂)',
      },
    ],
    sheetTitle: 'Ch 4 · Carbon & its Compounds (Compact Sheet)',
    sheetBoxes: [
      { head: '1. Bonding & Allotropes', color: 'border-amber-700 bg-amber-50/50', lines: ['C (2,4): covalent sharing (no C⁴⁺/C⁴⁻)', 'Low m.p./b.p. · poor conductor', 'Diamond (4 bonds) vs Graphite (3 bonds + free e⁻)'] },
      { head: '2. Superpowers & Series', color: 'border-blue-700 bg-blue-50/50', lines: ['Tetravalency + Catenation (strong C–C)', 'Homologous step: —CH₂— (+14 u)'] },
      { head: '3. Naming & Groups', color: 'border-violet-700 bg-violet-50/50', lines: ['1 meth · 2 eth · 3 prop · 4 but + ane/ene/yne', '-OH (-ol) · -CHO (-al) · >C=O (-one) · -COOH (-oic acid)'] },
      { head: '4. Reactions & Soap', color: 'border-emerald-700 bg-emerald-50/50', lines: ['Combustion · Oxidation (KMnO₄) · Addition (Ni) · Substitution (UV)', 'Micelle traps oil · Hard water (Ca²⁺/Mg²⁺) → scum'] },
    ],
  },
};

interface Props {
  onOpenRefPath: (path: string) => void;
}

export function StudyFlowView({ onOpenRefPath }: Props) {
  const [chKey, setChKey] = useState<ChapterKey>('magnets');
  const [block, setBlock] = useState<BlockKey>('block1');
  const [modIdx, setModIdx] = useState(0);
  const [picked, setPicked] = useState<Record<string, number>>({});
  const { flaggedTraps, toggleTrap } = useAtlasStore();

  const ch = CHAPTERS[chKey];
  const mod = ch.modules[modIdx];

  const switchChapter = (k: ChapterKey) => {
    setChKey(k);
    setBlock('block1');
    setModIdx(0);
  };

  return (
    <div className="min-h-[calc(100vh-56px)] bg-[#f4f5f7] px-4 py-6">
      <div className="max-w-5xl mx-auto space-y-4">
        {/* Quiet header bar */}
        <div className="no-print flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 text-xs font-semibold shadow-sm">
            <button
              onClick={() => switchChapter('magnets')}
              className={`px-3 py-1.5 rounded-md transition ${chKey === 'magnets' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              Class 6 · Exploring Magnets (6 modules)
            </button>
            <button
              onClick={() => switchChapter('carbon')}
              className={`px-3 py-1.5 rounded-md transition ${chKey === 'carbon' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              Class 10 · Carbon &amp; Compounds (6 modules)
            </button>
          </div>
          <button
            onClick={() => onOpenRefPath(ch.refPath)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:underline"
          >
            <BookOpen size={13} /> Open full reference ↗
          </button>
        </div>

        {/* Calm 3-Block Bar */}
        <div className="no-print flex gap-1.5 text-xs font-semibold">
          {[
            { id: 'block1', label: `1. Deep Modules (${ch.modules.length})` },
            { id: 'block2', label: `2. Commit & Test (${ch.checks.length})` },
            { id: 'block3', label: '3. Finished Compact Sheet' },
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

        {/* ============ BLOCK 1: MODULE-BY-MODULE FULL VOLUME ============ */}
        {block === 'block1' && (
          <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-4 items-start">
            {/* Module Sidebar */}
            <aside className="no-print rounded-xl border border-slate-200 bg-white p-2.5 shadow-sm space-y-1">
              <div className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Focus: One Module at a Time
              </div>
              {ch.modules.map((m, i) => (
                <button
                  key={m.code}
                  onClick={() => setModIdx(i)}
                  className={`w-full text-left px-2.5 py-2 rounded-lg text-xs transition ${
                    i === modIdx
                      ? 'bg-slate-900 text-white font-semibold'
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <div className={`text-[10px] font-bold ${i === modIdx ? 'text-blue-300' : 'text-slate-400'}`}>{m.code}</div>
                  <div className="leading-snug">{m.title}</div>
                </button>
              ))}
            </aside>

            {/* Full-Volume A4 Module Page */}
            <article className="bg-white border border-slate-200 rounded-md shadow-md px-7 sm:px-11 py-9 space-y-5">
              <div className="flex flex-wrap justify-between items-baseline gap-2 border-b border-slate-200 pb-3 text-[11px] uppercase tracking-wider text-slate-500 font-semibold">
                <span>{ch.badge} · {ch.title}</span>
                <span>{mod.code} of {ch.modules.length}</span>
              </div>

              <div>
                {mod.model && (
                  <div className="text-[11px] font-bold uppercase tracking-wider text-blue-700 mb-1">
                    Thinking Model: {mod.model}
                  </div>
                )}
                <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">{mod.title}</h1>
              </div>

              {/* Full prose */}
              <div className="space-y-3.5 text-[15px] leading-relaxed text-slate-700 font-serif">
                {mod.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
              </div>

              {/* Extensive Deep Sections (for full-volume modules) */}
              {mod.deepSections && (
                <div className="space-y-6 pt-2">
                  {mod.deepSections.map((sec) => {
                    const toneCls =
                      sec.callout?.tone === 'emerald'
                        ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950'
                        : sec.callout?.tone === 'amber'
                        ? 'border-amber-300 bg-amber-50/70 text-amber-950'
                        : sec.callout?.tone === 'violet'
                        ? 'border-violet-200 bg-violet-50/70 text-violet-950'
                        : 'border-blue-200 bg-blue-50/70 text-blue-950';
                    return (
                      <section key={sec.tag} className="space-y-2.5 border-t border-slate-100 pt-5">
                        <div className="text-[10.5px] font-bold uppercase tracking-wider text-blue-700">{sec.tag}</div>
                        <h2 className="text-lg font-extrabold text-slate-900 tracking-tight">{sec.heading}</h2>
                        <div className="space-y-2.5 text-[14.8px] leading-relaxed text-slate-700 font-serif">
                          {sec.body.map((b, bi) => <p key={bi}>{b}</p>)}
                        </div>
                        {sec.callout && (
                          <div className={`rounded-lg border px-4 py-3 text-xs leading-relaxed ${toneCls}`}>
                            <div className="font-extrabold uppercase tracking-wider text-[10px] mb-0.5 opacity-80">{sec.callout.title}</div>
                            <div>{sec.callout.text}</div>
                          </div>
                        )}
                      </section>
                    );
                  })}
                </div>
              )}

              {/* Interactive Visual */}
              {mod.visual === 'magnet' && <MagnetLab />}
              {mod.visual === 'covalent' && <CovalentDotLab />}
              {mod.visual === 'chain' && <CarbonChainLab />}

              {/* Structured Table */}
              {mod.table && (
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse text-xs border border-slate-200">
                    <thead>
                      <tr className="bg-slate-50">
                        {mod.table.headers.map((h) => (
                          <th key={h} className="border border-slate-200 px-3 py-2 text-left font-bold text-slate-900">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {mod.table.rows.map((row, ri) => (
                        <tr key={ri} className="even:bg-slate-50/40">
                          {row.map((cell, ci) => (
                            <td key={ci} className="border border-slate-200 px-3 py-2 text-slate-700">{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Zero-Skip Steps */}
              {mod.steps && (
                <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-2">
                  {mod.steps.map((s) => (
                    <div key={s.label} className="grid grid-cols-[95px_1fr] gap-2.5 text-xs items-baseline border-b border-dashed border-slate-200 last:border-b-0 pb-1.5 last:pb-0">
                      <span className="font-bold text-blue-800">{s.label}</span>
                      <span className="text-slate-700">{s.detail}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Contrast Cases */}
              {mod.contrast && (
                <div className="space-y-2">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Contrast Cases (Don’t Mix These Up!)</div>
                  {mod.contrast.map((c, i) => (
                    <div key={i} className="rounded-lg border border-indigo-200 bg-indigo-50/40 p-3.5 text-xs space-y-1">
                      <div className="font-bold text-indigo-950">{c.a} <span className="text-indigo-400">vs</span> {c.b}</div>
                      <div className="text-slate-700">{c.diff}</div>
                      <div className="text-indigo-800"><strong>Why it matters:</strong> {c.why}</div>
                    </div>
                  ))}
                </div>
              )}

              {/* Real-world off-screen prompt */}
              {mod.realWorld && (
                <div className="rounded-lg border border-emerald-200 bg-emerald-50/60 px-4 py-2.5 text-xs text-emerald-900">
                  <strong>Hands-on off-screen check:</strong> {mod.realWorld}
                </div>
              )}

              {/* Visual Blank-Paper Sketch */}
              <div className="dot-paper rounded-lg border-2 border-slate-300 px-4 py-3.5 space-y-2 shadow-inner">
                <div className="flex items-center justify-between border-b border-dashed border-slate-300 pb-1.5">
                  <span className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-slate-700">
                    <PenTool size={12} /> Paper Sketch ({mod.code})
                  </span>
                  <span className="text-[10px] text-slate-400 font-medium">draw it freehand with arrows &amp; boxes</span>
                </div>
                <PaperSketch id={`${chKey}-${modIdx}`} />
              </div>

              {/* Module Nav */}
              <div className="pt-4 border-t border-slate-200 flex justify-between items-center text-xs font-semibold">
                <button
                  disabled={modIdx === 0}
                  onClick={() => setModIdx((i) => Math.max(0, i - 1))}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-slate-700 disabled:opacity-35"
                >
                  <ArrowLeft size={13} /> Previous Module
                </button>
                {modIdx < ch.modules.length - 1 ? (
                  <button
                    onClick={() => setModIdx((i) => i + 1)}
                    className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg bg-slate-900 text-white hover:bg-slate-800"
                  >
                    Next Module <ArrowRight size={13} />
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
          </div>
        )}

        {/* ============ BLOCK 2: COMMIT FIRST & TEST ============ */}
        {block === 'block2' && (
          <div className="max-w-3xl mx-auto bg-white border border-slate-200 rounded-md shadow-md px-7 sm:px-10 py-8 space-y-5">
            <div className="border-b border-slate-200 pb-3">
              <div className="text-[11px] font-bold uppercase tracking-wider text-blue-700">Block 2 · Commit First, Reveal Second</div>
              <h2 className="text-xl font-extrabold text-slate-900 mt-0.5">{ch.title} — Check Your Thinking</h2>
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
                ← Back to Modules
              </button>
              <button onClick={() => setBlock('block3')} className="px-3.5 py-2 rounded-lg bg-slate-900 text-white">
                Open Finished Notes Sheet →
              </button>
            </div>
          </div>
        )}

        {/* ============ BLOCK 3: FINISHED COMPACT PAPER SHEET ============ */}
        {block === 'block3' && (
          <div className="max-w-3xl mx-auto dot-paper bg-white border border-slate-300 rounded-md shadow-md px-8 sm:px-11 py-9 space-y-5">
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
        )}
      </div>
    </div>
  );
}
