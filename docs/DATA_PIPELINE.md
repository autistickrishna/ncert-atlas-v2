# Data Pipeline — `scripts/compile-vault.py`

## Purpose

Transforms the local **NCERT-Study-Vault** (`/Users/krishna/NCERT-Study-Vault/`) into clean, typed static JSON under `public/data/` with zero external runtime dependencies.

## Inputs (Read-Only)

- `01-Pre-11th-Bridge/` (`Bridge`)
- `02-Class-06/` through `06-Class-10/` (`Class 6`–`Class 10`)
- `07-Class-11/` & `08-Class-12/` (`Class 11`–`Class 12`)
- `00-Concepts/` (`36` shared atomic concept cards)
- `00-Topic-Threads/` (`4` vertical thread maps)
- `.web-viewer/topics-graph-data.json` (extracted per-grade topics & `3,541` edges)

### Explicitly Excluded

- `.env`, `.obsidian/`, `.git/`, `site/`, `atlas-v2/`, `scripts/`
- `00-Excalidraw-Boards/`, `00-Paper-Prototypes/`, `00-Spatial-Canvases/`
- Any `Topic-Notes/` sub-folder (prevents sub-topic leakage into the 247-chapter graph)

## Output Files

| File | Contents |
|---|---|
| `public/data/manifest.json` | Sorted index of all `309` notes (`247` chapters) + `byPath` ID map |
| `public/data/notes/<id>.json` | Cleaned Markdown content, expanded concept transclusions, and computed backlinks |
| `public/data/chapter-graph.json` | Strictly `247` chapter nodes, `1,159` forward/same-stage edges, and `11` cross-subject synergy pairs |
| `public/data/topics-graph.json` | `1,237` per-grade topics and `3,541` forward + backward + cross-subject edges enriched with `noteId` |

## v1 Bugs Fixed at Compile Time

1. **Nested Callout Leaks:** Strips stray `> [!tip]` markers inside transcluded concept snippets and list items.
2. **Raw LaTeX Topic Titles:** Converts remnants like `sqrt2`, `overline9`, `perp`, `parallel`, `theta`, `Delta` into crisp Unicode (`√2`, `9̅`, `⊥`, `∥`, `θ`, `Δ`).
3. **Class 6–10 Science Lane Misclassification:** Uses keyword-aware Biology/Chemistry classification before falling back to `thread` metadata so chapters like *Materials Around Us* and *The Fundamental Unit of Life* land in **Chemistry** and **Biology**, not Physics.
4. **Strict 247-Chapter Assertion:** `assert len(ch_nodes) == 247` guarantees zero silent leaks or dropped chapters.
