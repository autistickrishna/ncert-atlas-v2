# Contributing & Maintenance Guide

## Adding a New Interactive Visual Lab

1. Create a self-contained React component under `src/components/visualizers/<Name>Lab.tsx`.
2. Keep the interaction **visual-first** (sliders/toggles that reshape the SVG diagram immediately alongside concise KaTeX math using `<MathTex tex="..." />`).
3. Register the component inside `src/features/lessons/LessonStudioView.tsx` (or a new chapter studio module).
4. Add matching Stage 0 prerequisite checks and Stage 3 trap entries so learners can flag personal traps onto their Stage 4 printable copy sheet.

## Updating Vault Data

```bash
python3 scripts/compile-vault.py
```

Or click **Rebuild Data from Vault** on the Dashboard while `npm run dev` is running.

## Verification Checklist Before Committing

```bash
npx tsc --noEmit
npm run build
```

Confirm:
- Zero TypeScript errors
- Clean `dist/` build with relative asset paths (`./`)
- No secrets, `.env`, or `.obsidian/` files staged in Git

## Git & GitHub Workflow

- Repo: `https://github.com/autistickrishna/ncert-atlas-v2`
- Default branch: `main`
- Recommended commit style: concise imperative summaries (`Add RiverBoatLab visualizer`, `Fix sticky lane header alignment`).
- Static hosting: `dist/` deploys cleanly to GitHub Pages, Netlify, or Cloudflare Pages with zero server configuration.
