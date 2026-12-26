---
name: growthx-3d-studio
description: Produce captivating 2.5D/3D animated long-form YouTube videos (1920x1080 @ 24 fps) and vertical Shorts (1080x1920) for GROWTHx (@GROWTH-y4s) using Three.js 0.181.2 + HyperFrames 0.8.61 (153-piece inked 3D kit, animated 2D bean-head characters with GROWTHx orange beanie, cameras, DOF, bloom), Google Colab Tesla T4 GPU rendering, zero paid TTS lock-in, and the 80/20 Story-First + Motivational Reflection Ending formula.
---

# GROWTHx 3D Story Studio (`v1.0`)

Reusable engine and Antigravity skill for **GROWTHx** (`@GROWTH-y4s`) combining:
- **Zero Blender / zero local GPU required:** `Three.js` + `HyperFrames 0.8.61` renders straight on **Google Colab Tesla T4** in **`calidad: 'alta'`** (crisp shadows, bloom, DOF, warm lighting).
- **153 built-in inked 3D props & sets** (`motor/kit/`) — marble columns, stained glass, candelabra, royal carpets, desks, laptops, glowing cityscapes, forests, castles, cars, streets, and more (`motor/API.md`).
- **80/20 Story-First + Motivational Reflection Ending** (`references/GROWTHX_STORY_FORMULA.md`) — hooks viewers with intriguing stories/mechanisms, then lands an earned emotional reflection at the end so the channel keeps its motivational soul.
- **Voice-agnostic:** works with **any** narration MP3 (your own voice, ElevenLabs, or free `Qwen3-TTS` via `scripts/generate_voice_qwen.py`). No paid API lock-in is committed in this repository.

---

## Repository Layout
```text
growthx-3d-studio/
├── SKILL.md                           # This reusable skill guide
├── README.md                          # Quickstart in Spanish
├── motor/                             # Frozen Three.js + toon/ink engine (153 kit pieces)
│   ├── API.md                         # Full reference (lights, cameras, poses, kit, custom pieces §12)
│   ├── src/                           # Core renderer, characters, lighting, post-processing, captions
│   ├── kit/                           # 153 ready-made 3D pieces (actual, dinero, medieval, naturaleza, comun)
│   ├── vendor/                        # Three.js 0.181.2
│   └── fuentes/                       # Nunito Black + Noto Sans fallback fonts
├── references/
│   ├── GROWTHX_STORY_FORMULA.md       # 80/20 Story-First + Motivational Reflection guide
│   └── formato-viral.md               # Pacing, hooks & escalation study (31 viral shorts)
├── scripts/
│   ├── tighten_voice.py               # Silence-only trimmer (-58 dB, 90 ms guard)
│   ├── align_palabras.py              # Python-3.13-safe faster-whisper -> palabras.json + .srt
│   ├── mix_master.py                  # ffmpeg -14 LUFS mastering with optional music loop
│   └── generate_voice_qwen.py         # Free Qwen3-TTS Colab T4 fallback
├── notebooks/
│   └── GROWTHx_3D_Colab_T4.ipynb      # 1-click Google Colab Tesla T4 GPU renderer
└── examples/
    └── pilot_1080p/                   # Verified 11.6s 1920x1080 2-set pilot (2 AM room + golden hall)
```

---

## Production Workflow (Long-Form `1920×1080` or Shorts `1080×1920`)

### 1. Story & Script (`episodes/<ep>/audio/script.txt`)
Follow `references/GROWTHX_STORY_FORMULA.md`:
- **0:00–0:06 (Triple Hook):** Paradoxical action, mystery, or *"What If..."* rule shown literally on Frame 0.
- **0:06–80%:** Real historical/psychological story or gripping *"What If..."* narrative with conflict, escalation, and a hidden real mechanism.
- **Final 15–20%:** Raw, honest motivational reflection tied directly to the story + comment-trigger question.

### 2. Audio First -> `palabras.json` + `.srt`
```bash
# Trim dead air without clipping consonants or breaths
python3 scripts/tighten_voice.py audio/voice_raw.mp3 audio/voice.mp3 --speed 1.0 --keep 0.14

# Align words into anim-cartoon schema + export YouTube CC .srt
python3 scripts/align_palabras.py audio/voice.mp3 episodes/<ep>/palabras.json --srt episodes/<ep>/subtitles_en.srt
```
*(Or run `scripts/generate_voice_qwen.py episodes/<ep>` on Colab T4 for free TTS.)*

### 3. Build Sets & Shots (`platos/*.js` + `historia.js`)
- Always check `motor/API.md` for valid `luz` (`dia`, `amanecer`, `atardecer`, `noche`, `interior_calido`, `interior_frio`), `sombrero` (`gorro` for GROWTHx protagonist!), `pose` (20), `expresion` (22), `efectos` (22), and the 153 `kit` pieces.
- Link `motor/` inside the scene folder (never duplicate it in Git):
  `ln -s ../../motor episodes/<ep>/motor`
- For props **not** inside the 153-piece kit:
  1. Write a custom Three.js function (`motor/API.md` §12) — inherits ink outlines & shadows automatically.
  2. Or generate a `.glb` mesh quickly without GPU via `npx -y sculta-3d` and load via `GLTFLoader`.
- For **long-form videos (3–10 min)**: split into **30–60 s chapters** (`cap01/`, `cap02/`, ...) so Colab renders each chapter safely in minutes, then concatenate losslessly with Cell 5 of `GROWTHx_3D_Colab_T4.ipynb`.

### 4. Mandatory QA Gate Before Full Render
```bash
npx -y hyperframes@0.8.61 check .
npx -y hyperframes@0.8.61 snapshot . --at 1.5,5.0,10.0 --no-end --timeout 120000
```
Visually inspect **every** snapshot for: no red error screens, no black frames, clean framing, clear expressions (no sparkles/effects blocking faces), and legible captions.

### 5. Render on Google Colab T4 GPU + Master Audio
- Open `notebooks/GROWTHx_3D_Colab_T4.ipynb` on Colab with **GPU T4** enabled (`--browser-gpu` unlocks **`calidad: 'alta'`** and much faster renders than CPU software WebGL).
- Master final MP4 to YouTube `-14 LUFS` with `scripts/mix_master.py`.
