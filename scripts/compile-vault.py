#!/usr/bin/env python3
"""
NCERT Atlas v2 — Clean Vault-to-JSON Compiler
Reads /Users/krishna/NCERT-Study-Vault/ and outputs typed static JSON
into atlas-v2/public/data/ while fixing known v1 data artifacts:
  1. Removes stray `> [!tip]` markers inside nested callout lines.
  2. Converts raw LaTeX command names in extracted topic titles (sqrt2 -> √2, overline9 -> 0.9̅).
  3. Enforces clean Maths / Physics / Chemistry / Biology lane classification.
  4. Never reads or copies .env or .obsidian credentials.
"""
import hashlib
import json
import os
import re
from collections import defaultdict

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
APP_DIR = os.path.dirname(SCRIPT_DIR)
VAULT = os.path.dirname(APP_DIR)
OUT_DATA = os.path.join(APP_DIR, "public", "data")
OUT_NOTES = os.path.join(OUT_DATA, "notes")

os.makedirs(OUT_NOTES, exist_ok=True)

STAGE_MAP = [
    ("02-Class-06", "Class 6", 0),
    ("03-Class-07", "Class 7", 1),
    ("04-Class-08", "Class 8", 2),
    ("05-Class-09", "Class 9", 3),
    ("06-Class-10", "Class 10", 4),
    ("01-Pre-11th-Bridge", "Bridge", 5),
    ("07-Class-11", "Class 11", 6),
    ("08-Class-12", "Class 12", 7),
]

def get_stage(rel: str):
    for prefix, label, idx in STAGE_MAP:
        if rel.startswith(prefix + "/"):
            return label, idx
    if rel.startswith("00-Concepts/"):
        return "Concepts", 8
    if rel.startswith("00-Topic-Threads/"):
        return "Threads", 9
    return "Root", -1

def get_lane(rel: str, txt: str, stage: str) -> str:
    if stage in ("Concepts", "Threads", "Root"):
        return stage
    parts = rel.split("/")
    subj = parts[1] if len(parts) >= 3 else "Bridge"
    if subj in ("Maths", "Physics", "Chemistry", "Biology"):
        return subj
    if rel.startswith("01-Pre-11th-Bridge"):
        if any(x in rel for x in ("Bridge-01", "Bridge-02", "Bridge-03", "Bridge-11", "Bridge-12")):
            return "Maths"
        if any(x in rel for x in ("Bridge-04", "Bridge-05", "Bridge-06")):
            return "Physics"
        if any(x in rel for x in ("Bridge-07", "Bridge-08", "Bridge-13", "Bridge-14")):
            return "Chemistry"
        return "Biology"
    low = rel.lower()
    if any(k in low for k in ("living", "cell", "tissue", "life-process", "reproduc", "heredity", "health", "environment", "nature-works", "earth-a-unique", "adolescence", "mindful-eating", "fundamental-unit")):
        return "Biology"
    if any(k in low for k in ("matter", "atom", "molecule", "chemical", "acid", "base", "salt", "metal", "carbon", "material", "substance", "mixture", "fiber", "fibre", "combustion", "periodic", "solution", "physical-and-chemical")):
        return "Chemistry"
    m = re.search(r'^thread:\s*"?([^"\n]+)"?', txt, re.M)
    thread = m.group(1).strip() if m else "general"
    if "chem" in thread:
        return "Chemistry"
    if thread in ("cell-genetics-biotech", "physiology", "ecology-diversity"):
        return "Biology"
    return "Physics"

def slug_id(rel: str) -> str:
    return hashlib.sha1(rel.encode("utf-8")).hexdigest()[:12]

def clean_topic_title(name: str) -> str:
    s = name
    # Convert common raw LaTeX command remnants into crisp Unicode
    s = re.sub(r"\\?sqrt\s*\{?(\d+|[a-zA-Z])\}?", r"√\1", s)
    s = re.sub(r"\\?overline\s*\{?(\d+|[a-zA-Z])\}?", lambda m: m.group(1) + "\u0305", s)
    s = re.sub(r"\\?times\b", "×", s)
    s = re.sub(r"\\?cdot\b", "·", s)
    s = re.sub(r"\\?perp\b", "⊥", s)
    s = re.sub(r"\\?parallel\b", "∥", s)
    s = re.sub(r"\\?theta\b", "θ", s)
    s = re.sub(r"\\?alpha\b", "α", s)
    s = re.sub(r"\\?beta\b", "β", s)
    s = re.sub(r"\\?pi\b", "π", s)
    s = re.sub(r"\\?Delta\b", "Δ", s)
    s = re.sub(r"\\?omega\b", "ω", s)
    s = re.sub(r"\\?lambda\b", "λ", s)
    s = re.sub(r"\\?infty\b", "∞", s)
    s = re.sub(r"\bperp\b", "⊥", s)
    s = re.sub(r"\bparallel\b", "∥", s)
    s = re.sub(r"\s+", " ", s).strip()
    return s

def clean_markdown_body(txt: str, concept_bodies: dict) -> str:
    def rep_embed(m):
        inner = m.group(1)
        tstem = inner.split("#")[0].strip().replace(".md", "").split("/")[-1]
        body = concept_bodies.get(tstem)
        if body:
            # Remove nested `> [!tip]` marker so it never renders literally
            cleaned = re.sub(r"^\s*>\s*\[![^\]]+\][^\n]*\n?", "", body).strip()
            cleaned = re.sub(r"^>\s?", "", cleaned, flags=re.M).strip()
            return f"**Core Concept · {tstem.replace('-', ' ')}:** {cleaned}"
        return f"**Linked Concept:** [[00-Concepts/{tstem}]]"
    txt = re.sub(r"!\[\[([^\]]+)\]\]", rep_embed, txt)
    # Remove any stray literal `> [!tip]` inside list items
    txt = re.sub(r"(-\s+.*?)>\s*\[![a-zA-Z]+\]\s*", r"\1", txt)
    return txt

def main():
    all_notes = []
    by_stem = defaultdict(list)
    by_rel_noext = {}
    concept_bodies = {}

    skip_dirs = {
        ".obsidian", ".web-viewer", ".git", "site", "atlas-v2", "scripts",
        "00-Excalidraw-Boards", "00-Paper-Prototypes", "00-Spatial-Canvases",
        "node_modules", "__pycache__",
    }
    for root, dirs, files in os.walk(VAULT):
        dirs[:] = [d for d in dirs if d not in skip_dirs]
        for fn in sorted(files):
            if not fn.endswith(".md"):
                continue
            full = os.path.join(root, fn)
            rel = os.path.relpath(full, VAULT).replace("\\", "/")
            if "Topic-Notes" in rel:
                continue
            txt = open(full, encoding="utf-8", errors="ignore").read()
            stem = fn[:-3]
            stage, sidx = get_stage(rel)
            lane = get_lane(rel, txt, stage)
            nid = slug_id(rel)
            tm = re.search(r'^thread:\s*"?([^"\n]+)"?', txt, re.M)
            thread = tm.group(1).strip() if tm else "general"
            code_m = re.match(r"^(Ch\d+|Bridge-\d+)", stem)
            code = code_m.group(1).replace("Bridge-", "B") if code_m else ""
            title = re.sub(r"^(Ch\d+|Bridge-\d+|00)-", "", stem).replace("-", " ").strip()
            is_hub = fn.startswith("00-")
            is_chapter = (0 <= sidx <= 7) and not is_hub

            if rel.startswith("00-Concepts/"):
                m = re.search(r"> \[!tip\] Core Intuition\n([\s\S]*?)(?:\n\n|$)", txt)
                if m:
                    concept_bodies[stem] = m.group(1).strip()

            item = {
                "id": nid,
                "path": rel,
                "stem": stem,
                "code": code,
                "title": title,
                "stage": stage,
                "stageIdx": sidx,
                "lane": lane,
                "thread": thread,
                "isChapter": is_chapter,
                "isHub": is_hub,
                "_txt": txt,
            }
            all_notes.append(item)
            by_stem[stem].append(item)
            by_rel_noext[rel[:-3]] = item

    wiki_re = re.compile(r"\[\[([^\]|#]+)(?:#[^\]|]+)?(?:\|[^\]]+)?\]\]")
    backlinks = defaultdict(list)
    chapter_edges = []
    seen_edges = set()

    for n in all_notes:
        for m in wiki_re.finditer(n["_txt"]):
            raw = m.group(1).strip().replace(".md", "")
            tgt = by_rel_noext.get(raw)
            if not tgt:
                cands = by_stem.get(raw.split("/")[-1], [])
                if cands:
                    tgt = cands[0]
            if tgt and tgt["path"] != n["path"]:
                if not any(b["id"] == n["id"] for b in backlinks[tgt["id"]]):
                    backlinks[tgt["id"]].append({
                        "id": n["id"],
                        "path": n["path"],
                        "title": (n["code"] + " " if n["code"] else "") + n["title"],
                        "stage": n["stage"],
                        "lane": n["lane"],
                    })
                if n["isChapter"] and tgt["isChapter"]:
                    ek = (n["path"], tgt["path"])
                    if ek not in seen_edges:
                        seen_edges.add(ek)
                        chapter_edges.append({
                            "from": n["path"],
                            "to": tgt["path"],
                            "cross": n["lane"] != tgt["lane"],
                        })

    manifest_notes = []
    for n in all_notes:
        txt = clean_markdown_body(n["_txt"], concept_bodies)
        note_bl = sorted(backlinks[n["id"]], key=lambda b: (b["stage"], b["title"]))
        with open(os.path.join(OUT_NOTES, f"{n['id']}.json"), "w", encoding="utf-8") as f:
            json.dump({
                "id": n["id"],
                "path": n["path"],
                "title": n["title"],
                "code": n["code"],
                "stage": n["stage"],
                "lane": n["lane"],
                "thread": n["thread"],
                "content": txt,
                "backlinks": note_bl,
            }, f, separators=(",", ":"))
        manifest_notes.append({
            "id": n["id"],
            "path": n["path"],
            "stem": n["stem"],
            "code": n["code"],
            "title": n["title"],
            "stage": n["stage"],
            "stageIdx": n["stageIdx"],
            "lane": n["lane"],
            "thread": n["thread"],
            "isChapter": n["isChapter"],
            "isHub": n["isHub"],
            "backlinkCount": len(note_bl),
        })

    manifest_notes.sort(key=lambda x: (x["stageIdx"], x["lane"], x["code"], x["title"]))
    by_path = {x["path"]: x["id"] for x in manifest_notes}

    with open(os.path.join(OUT_DATA, "manifest.json"), "w", encoding="utf-8") as f:
        json.dump({"notes": manifest_notes, "byPath": by_path}, f, separators=(",", ":"))

    ch_nodes = [x for x in manifest_notes if x["isChapter"]]
    assert len(ch_nodes) == 247, f"Expected 247 chapters, got {len(ch_nodes)}"
    synergy = [
        ("01-Pre-11th-Bridge/Bridge-04-Vectors-Scalars-and-Components.md", "07-Class-11/Physics/Ch03-Motion-in-a-Plane.md"),
        ("01-Pre-11th-Bridge/Bridge-05-Basic-Calculus-for-Physics.md", "07-Class-11/Physics/Ch02-Motion-in-a-Straight-Line.md"),
        ("07-Class-11/Maths/Ch12-Limits-and-Derivatives.md", "07-Class-11/Physics/Ch02-Motion-in-a-Straight-Line.md"),
        ("07-Class-11/Maths/Ch03-Trigonometric-Functions.md", "07-Class-11/Physics/Ch13-Oscillations.md"),
        ("07-Class-11/Physics/Ch11-Thermodynamics.md", "07-Class-11/Chemistry/Ch05-Thermodynamics.md"),
        ("07-Class-11/Physics/Ch02-Motion-in-a-Straight-Line.md", "08-Class-12/Chemistry/Ch03-Chemical-Kinetics.md"),
        ("08-Class-12/Maths/Ch05-Continuity-and-Differentiability.md", "08-Class-12/Chemistry/Ch03-Chemical-Kinetics.md"),
        ("08-Class-12/Maths/Ch10-Vector-Algebra.md", "08-Class-12/Physics/Ch01-Electric-Charges-and-Fields.md"),
        ("08-Class-12/Physics/Ch12-Atoms.md", "07-Class-11/Chemistry/Ch02-Structure-of-Atom.md"),
        ("08-Class-12/Chemistry/Ch10-Biomolecules.md", "07-Class-11/Biology/Ch09-Biomolecules.md"),
        ("08-Class-12/Maths/Ch13-Probability.md", "08-Class-12/Biology/Ch04-Principles-of-Inheritance-and-Variation.md"),
    ]
    with open(os.path.join(OUT_DATA, "chapter-graph.json"), "w", encoding="utf-8") as f:
        json.dump({"nodes": ch_nodes, "edges": chapter_edges, "synergy": synergy}, f, separators=(",", ":"))

    tg_src = os.path.join(VAULT, ".web-viewer", "topics-graph-data.json")
    tg = json.load(open(tg_src, encoding="utf-8"))
    for c in tg["chapters"]:
        c["noteId"] = by_path.get(c["id"], "")
    for t in tg["topics"]:
        t["noteId"] = by_path.get(t["chId"], "")
        t["name"] = clean_topic_title(t["name"])
    with open(os.path.join(OUT_DATA, "topics-graph.json"), "w", encoding="utf-8") as f:
        json.dump(tg, f, separators=(",", ":"))

    print("✓ NCERT Atlas v2 data compiled cleanly:")
    print(f"  notes:         {len(manifest_notes)}")
    print(f"  chapters:      {len(ch_nodes)} (0 Topic-Notes leaks)")
    print(f"  chapter edges: {len(chapter_edges)} (+{len(synergy)} synergy)")
    print(f"  topics:        {len(tg['topics'])} (LaTeX remnants cleaned)")
    print(f"  topic edges:   {len(tg['topicEdges'])}")

if __name__ == "__main__":
    main()
