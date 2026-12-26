#!/usr/bin/env python3
"""Python-3.13-safe faster-whisper word aligner for anim-cartoon (Three.js + HyperFrames).

Outputs `palabras.json` in the exact schema required by `motor/src/motor.js`:
  [{"i": 0, "texto": "Everyone", "ini": 0.0, "fin": 0.34}, ...]

Optionally exports accurate English CC subtitles (.srt) via `--srt`.

Usage:
  python3 scripts/align_palabras.py audio/voice.mp3 escena/palabras.json
  python3 scripts/align_palabras.py audio/voice.mp3 escena/palabras.json --srt subtitles_en.srt --lang en --model small
"""
import argparse
import json
import subprocess
import tempfile
from pathlib import Path

import soundfile as sf
from faster_whisper import WhisperModel


def fmt_srt_time(t: float) -> str:
    t = max(0.0, t)
    h = int(t // 3600)
    m = int((t % 3600) // 60)
    s = int(t % 60)
    ms = int(round((t - int(t)) * 1000))
    if ms >= 1000:
        s += 1
        ms -= 1000
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"


def export_srt(palabras: list[dict], srt_path: Path, max_words: int = 7, max_chars: int = 42):
    cues = []
    cur = []
    for w in palabras:
        cur.append(w)
        line_len = len(" ".join(x["texto"] for x in cur))
        ends_sent = w["texto"].endswith((".", "!", "?"))
        if len(cur) >= max_words or line_len >= max_chars or ends_sent:
            cues.append(cur)
            cur = []
    if cur:
        cues.append(cur)

    blocks = []
    for idx, group in enumerate(cues, 1):
        t0 = fmt_srt_time(group[0]["ini"])
        t1 = fmt_srt_time(group[-1]["fin"])
        txt = " ".join(x["texto"] for x in group)
        blocks.append(f"{idx}\n{t0} --> {t1}\n{txt}\n")

    srt_path.parent.mkdir(parents=True, exist_ok=True)
    srt_path.write_text("\n".join(blocks), encoding="utf-8")
    print(f"[SRT] Exported {len(cues)} cues -> {srt_path}")


def main():
    parser = argparse.ArgumentParser(description="Align voice audio to anim-cartoon palabras.json (+ optional .srt).")
    parser.add_argument("audio", type=Path, help="Input voice file (.mp3 or .wav)")
    parser.add_argument("out_json", type=Path, help="Output palabras.json path")
    parser.add_argument("--srt", type=Path, default=None, help="Optional output .srt path")
    parser.add_argument("--lang", default="en", help="Spoken language code (default: en)")
    parser.add_argument("--model", default="small", help="faster-whisper model size (default: small)")
    args = parser.parse_args()

    if not args.audio.exists():
        raise FileNotFoundError(f"Audio not found: {args.audio}")

    with tempfile.TemporaryDirectory() as tmp:
        wav16 = Path(tmp) / "voice_16k.wav"
        subprocess.run(
            ["ffmpeg", "-y", "-v", "error", "-i", str(args.audio), "-ac", "1", "-ar", "16000", str(wav16)],
            check=True,
        )
        audio_np, sr = sf.read(str(wav16), dtype="float32")
        duration = float(len(audio_np) / sr)

    print(f"[Align] Running faster-whisper ({args.model}, lang={args.lang}) on {duration:.2f}s float32 array...")
    model = WhisperModel(args.model, device="cpu", compute_type="int8")
    segments, _ = model.transcribe(audio_np, language=args.lang, word_timestamps=True, vad_filter=True)

    palabras = []
    idx = 0
    for seg in segments:
        if not seg.words:
            continue
        for w in seg.words:
            txt = w.word.strip()
            if txt:
                palabras.append({
                    "i": idx,
                    "texto": txt,
                    "ini": round(float(w.start), 3),
                    "fin": round(float(w.end), 3),
                })
                idx += 1

    args.out_json.parent.mkdir(parents=True, exist_ok=True)
    args.out_json.write_text(json.dumps(palabras, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"[Align] Wrote {len(palabras)} words (duration={duration:.2f}s) -> {args.out_json}")

    if args.srt:
        export_srt(palabras, args.srt)


if __name__ == "__main__":
    main()
