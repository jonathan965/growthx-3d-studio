#!/usr/bin/env python3
"""Split audio/palabras_full.json and audio/voice.mp3 into 5 clean chapters (cap01..cap05)."""
import json
import re
import subprocess
from pathlib import Path

EP = Path(__file__).resolve().parent
WORDS = json.loads((EP / "audio/palabras_full.json").read_text(encoding="utf-8"))
VOICE = EP / "audio/voice.mp3"
TOTAL_DUR = float(WORDS[-1]["fin"]) + 0.8

def norm(s: str) -> str:
    return re.sub(r"[^a-z0-9']+", "", s.lower())

def find_phrase(phrase: str, start_idx: int = 0) -> int:
    q = [norm(t) for t in phrase.split() if norm(t)]
    toks = [norm(w["texto"]) for w in WORDS]
    for i in range(start_idx, len(toks) - len(q) + 1):
        if toks[i:i + len(q)] == q:
            return i
    raise ValueError(f"Phrase not found: {phrase!r}")

boundaries = [
    ("cap01", 0),
    ("cap02", find_phrase("By noon")),
    ("cap03", find_phrase("That's when you notice")),
    ("cap04", find_phrase("Here's the mechanism")),
    ("cap05", find_phrase("That night")),
]

meta = []
for idx, (name, w0) in enumerate(boundaries):
    w1 = boundaries[idx + 1][1] if idx + 1 < len(boundaries) else len(WORDS)
    t0 = 0.0 if idx == 0 else WORDS[w0]["ini"]
    t1 = TOTAL_DUR if idx + 1 == len(boundaries) else WORDS[w1]["ini"]
    dur = round(t1 - t0, 3)

    cap_dir = EP / name
    (cap_dir / "audio").mkdir(parents=True, exist_ok=True)

    shifted = []
    for j, w in enumerate(WORDS[w0:w1]):
        shifted.append({
            "i": j,
            "texto": w["texto"],
            "ini": round(max(0.0, w["ini"] - t0), 3),
            "fin": round(max(0.01, w["fin"] - t0), 3),
        })
    (cap_dir / "palabras.json").write_text(json.dumps(shifted, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    out_mp3 = cap_dir / "audio/voice.mp3"
    subprocess.run([
        "ffmpeg", "-y", "-v", "error",
        "-ss", f"{t0:.3f}", "-to", f"{t1:.3f}",
        "-i", str(VOICE),
        "-c:a", "libmp3lame", "-b:a", "192k",
        str(out_mp3),
    ], check=True)

    info = {"chapter": name, "t0": round(t0, 3), "t1": round(t1, 3), "duration": dur, "words": len(shifted)}
    meta.append(info)
    print(f"{name}: [{t0:6.2f}s -> {t1:6.2f}s] dur={dur:5.2f}s | {len(shifted):3d} words | first='{shifted[0]['texto']} {shifted[1]['texto']} {shifted[2]['texto']}' | last='{shifted[-1]['texto']}'")

    # Print helpful cue timestamps/indices
    key_lines = []
    for w in shifted:
        if any(k in norm(w["texto"]) for k in ("monday", "street", "tired", "scrolled", "boss", "umbrellas", "orange", "nothing", "mechanism", "vanishes", "ten", "notebook", "dissolve", "comments")):
            key_lines.append(f"p{w['i']}={w['texto']}({w['ini']:.1f}s)")
    print("   cues:", ", ".join(key_lines[:18]))

(EP / "chapters.json").write_text(json.dumps(meta, indent=2) + "\n", encoding="utf-8")
print(f"\nTotal video duration: {TOTAL_DUR:.2f}s ({TOTAL_DUR/60:.2f} min)")
