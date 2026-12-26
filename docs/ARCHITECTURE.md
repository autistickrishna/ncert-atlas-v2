# Architecture Overview — NCERT Atlas v2

## Design Philosophy

1. **Play First, Formula Second:** Live SVG intuition sandboxes let the learner see relationships move before reading formal equations.
2. **Separate Learning from Revising:** Stage 0–3 deep interactive study stays separate from Stage 4 printable blank-paper sheets.
3. **Strict Graph Separation:** The **Chapter Graph** (`247` chapters) and the **Per-Grade Topic & Hybrid Graph** (`1,237` sub-topics) are intentionally separate views so neither becomes a hairball.
4. **Dual Mode (Local + Static Hosted):** One Vite codebase serves both a local developer bridge (`/local/rebuild`) and a zero-backend static bundle for GitHub Pages (`base: './'`).

## Directory Structure

```text
atlas-v2/
├── scripts/
│   └── compile-vault.py            # Obsidian vault -> clean static JSON compiler
├── public/data/
│   ├── manifest.json               # Index of all 309 notes + byPath lookup
│   ├── notes/<sha1-12>.json        # Pre-processed Markdown + expanded concepts + backlinks
│   ├── chapter-graph.json          # 247 chapter nodes + 1,159 edges + 11 synergy bridges
│   └── topics-graph.json           # 1,237 per-grade topics + 3,541 directed links
├── src/
│   ├── types.ts                    # Shared TypeScript contracts & lane colors
│   ├── store/useAtlasStore.ts      # Zustand + persisted localStorage state
│   ├── components/
│   │   ├── MathTex.tsx             # KaTeX inline/display renderer
│   │   └── visualizers/            # 5 interactive SVG labs (Ch 3.1–3.5)
│   ├── features/
│   │   ├── dashboard/              # Progress ring, SRS queue, local system tools
│   │   ├── lessons/                # Stage 0–4 Interactive Studio + printable paper sheet
│   │   ├── library/                # Scoped sidebar + white A4 Markdown/KaTeX reader
│   │   └── graphs/                 # ChapterGraphView & TopicGraphView
│   ├── App.tsx                     # Top bar, view switcher, ⌘K search palette
│   └── index.css                   # Tailwind v4 + light/dark tokens + print styles
├── docs/                           # Complete technical & contributor documentation
└── vite.config.ts                  # Relative base + /local/rebuild Vite middleware
```

## Client State (`src/store/useAtlasStore.ts`)

Persisted under `localStorage` key `ncert-atlas-v2-store`:
- `dark`: boolean theme toggle (defaults to bright white `false`).
- `progress`: `Record<noteId, 'none' | 'learning' | 'practiced' | 'mastered'>`.
- `flaggedTraps`: string IDs of personal traps automatically injected into the Stage 4 printable copy sheet.
- `prereqResults`: boolean results for Stage 0 root diagnostics.
- `recallQueue`: spaced-repetition items advancing through `1d → 3d → 7d → 21d → 45d`.

## Local Dev Bridge (`vite.config.ts`)

During `npm run dev`, a lightweight middleware mounts `/local/rebuild`, which runs `python3 scripts/compile-vault.py` to refresh `public/data/` directly from the parent Obsidian vault. Production static builds (`npm run build`) ignore this middleware cleanly.
