#!/usr/bin/env python3
"""Master video + narration + optional background music to YouTube -14 LUFS standard.

Usage:
  python3 scripts/mix_master.py renders/video.mp4 audio/voice.mp3 renders/final.mp4
  python3 scripts/mix_master.py renders/video.mp4 audio/voice.mp3 renders/final.mp4 --music audio/pad.wav --music-vol 0.14
"""
import argparse
import json
import subprocess
from pathlib import Path


def probe_duration(path: Path) -> float:
    out = subprocess.check_output([
        "ffprobe", "-v", "error",
        "-show_entries", "format=duration",
        "-of", "json", str(path),
    ])
    return float(json.loads(out)["format"]["duration"])


def main():
    parser = argparse.ArgumentParser(description="Mix narration + optional music and master to -14 LUFS.")
    parser.add_argument("video", type=Path, help="Input rendered MP4 (video stream copied untouched)")
    parser.add_argument("voice", type=Path, help="Input voice track (.mp3 or .wav)")
    parser.add_argument("out", type=Path, help="Output mastered MP4 path")
    parser.add_argument("--music", type=Path, default=None, help="Optional looping background music file")
    parser.add_argument("--music-vol", type=float, default=0.14, help="Music gain relative to voice (default: 0.14)")
    parser.add_argument("--fade-out", type=float, default=1.2, help="Music fade-out duration at end in seconds")
    args = parser.parse_args()

    dur = probe_duration(args.video)
    fade_start = max(0.0, dur - args.fade_out)
    args.out.parent.mkdir(parents=True, exist_ok=True)

    cmd = ["ffmpeg", "-y", "-v", "warning", "-i", str(args.video), "-i", str(args.voice)]
    if args.music and args.music.exists():
        cmd += ["-stream_loop", "-1", "-i", str(args.music)]
        fc = (
            f"[1:a]apad=whole_dur={dur:.3f},volume=1.0[v];"
            f"[2:a]atrim=0:{dur:.3f},volume={args.music_vol:.3f},afade=t=out:st={fade_start:.3f}:d={args.fade_out:.3f}[m];"
            f"[v][m]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=9[aout]"
        )
    else:
        fc = f"[1:a]apad=whole_dur={dur:.3f},loudnorm=I=-14:TP=-1.5:LRA=9[aout]"

    cmd += [
        "-filter_complex", fc,
        "-map", "0:v", "-map", "[aout]",
        "-c:v", "copy", "-c:a", "aac", "-b:a", "192k",
        "-movflags", "+faststart",
        str(args.out),
    ]
    subprocess.run(cmd, check=True)
    print(f"[Mix] Saved mastered MP4 ({dur:.2f}s, -14 LUFS) -> {args.out}")


if __name__ == "__main__":
    main()
