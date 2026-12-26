# NCERT Atlas v2

A native, interactive **Class 6 → Class 12 PCMB Study OS** built with **Vite + React 19 + TypeScript + Tailwind CSS + KaTeX + Zustand**.

Rebuilds the static v1 Markdown wrapper into a real interactive learning platform with live physics visualizers, separate Chapter and per-grade Topic/Hybrid graphs, spaced-repetition recall scheduling, personal trap flagging, printable blank-paper copy sheets, and optional local-system vault sync.

---

## Key Features

- **Interactive Visual Lab (Class 11 Physics Ch 3, Units 3.1–3.5):**
  - **Stage 0 · Root Audit:** Live prerequisite diagnostic (`Solid ✓` / `Needs Repair`).
  - **Stage 1 · 5 Live SVG Visualizers:**
    1. `VectorResolverLab` — drag magnitude `A` & angle `θ`, toggle measuring from **x-axis vs y-axis** to prove *touching axis = cos θ*.
    2. `ParallelogramLab` — sweep `θ` across `0° → 180°` with quick snap presets.
    3. `ProjectileArcLab` — compare launch angle `θ` against its **twin complementary angle (`90° − θ`)** live.
    4. `RiverBoatLab` — toggle **Shortest Time (90°)** vs **Zero Drift** upstream heading.
    5. `UcmLab` — animated orbiting particle proving `v ⊥ a_c` at every instant.
  - **Stage 2–3 · Trap Stress-Test:** Flag personal traps that caught you.
  - **Stage 4 · Custom Printable Blank-Paper Copy Sheet:** Dotted A4 layout populated with core anchors **plus your own flagged traps**, ready to print to real paper.
- **Dashboard & Local Spaced Repetition:** Progress ring, `Due Today` recall queue (Day `1 → 3 → 7 → 21 → 45`), JSON backup export/import, and 1-click **Local Vault Rebuild** (when running `npm run dev`).
- **Unified Library & A4 Reader:** All **309 notes / 247 chapters** with KaTeX math, live backlinks, clickable wikilinks, mastery status cycling, and `⌘K` global search across notes + **1,237 sub-topics**.
- **Two Strictly Separate Graphs:**
  - **Chapter Graph:** Clean **247 chapters** across `Class 6 → 12 + Bridge`, accurate Maths/Physics/Chemistry/Biology lanes, `0` `Topic-Notes` leaks, `M+P` / `PCM` / `All` presets, zoom controls.
  - **Per-Grade Topic & Hybrid Graph:** All **1,237 real sub-topics** inside their **exact Class column**, `Topics Only` & `Hybrid (Chapters + Topics)` modes, **3,541 forward + backward + cross-subject links**, top-aligned lane labels, and live inspector.

---

## Quick Start

```bash
# Install dependencies
npm install

# Run locally (includes /local/rebuild dev bridge)
npm run dev

# Recompile static JSON from the parent Obsidian vault
python3 scripts/compile-vault.py

# Production static build (outputs dist/)
npm run build
```

---

## Documentation

- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) — Folder layout, state model, routing, and graph separation design.
- [docs/DATA_PIPELINE.md](docs/DATA_PIPELINE.md) — How `scripts/compile-vault.py` transforms the Obsidian vault into clean JSON and the exact v1 bugs it fixes.
- [docs/CONTRIBUTING.md](docs/CONTRIBUTING.md) — Adding new visual labs, running checks, Git workflow, and deploying to GitHub Pages.

---

## Security & Boundaries

- Parent vault credentials (`.env`) and `.obsidian/` workspace files are **never** read or committed.
- All user progress is stored locally in browser `localStorage` (`ncert-atlas-v2-store`) with one-click JSON export/import backup.
