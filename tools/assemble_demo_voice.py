#!/usr/bin/env python3
"""Assemble the entrant's own voice recording into the 2-minute demo video.

Input : attachments/2026-12-18/<새로운 녹음>.m4a (NFD filename) — 149.5 s, 7 beats
Output: docs/demo-final-en.mp4 (1920x1080, < 120 s, voice only, no music)

Pipeline
1. Detect silence (ffmpeg silencedetect -35 dB / >=0.25 s), merge touching runs.
2. Silence clean-up: pauses >= 0.35 s -> 0.15 s (0.07 before + 0.08 after),
   leading silence -> 0.30 s, trailing silence -> 0.35 s. Short seams get 8 ms
   raised-cosine fades so cuts never click.
3. Natural tempo 1.10x (ffmpeg atempo), light clean-up (high-pass 70 Hz +
   gentle afftdn), two-pass EBU R128 loudness normalisation to -16 LUFS,
   true-peak ceiling -1.5 dBTP.
4. Video: the silent guide (docs/demo-guide-en.mp4, 13 burned-in caption lines)
   is cut at caption-line boundaries and each segment is time-stretched so that
   every caption line changes at the moment the voice starts that sentence.
   The last caption ("One trip, not four. Thank you.") is held to ~3.0 s so the
   closing scroll finishes after the voice.
5. Mux voice + retimed video; pad audio tail to the video length.

Run from projects/cognizant-hackathon/:
    python3 tools/assemble_demo_voice.py
"""
import json
import os
import re
import subprocess
import sys

import numpy as np
from scipy.io import wavfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ATT_DIR = os.path.join(ROOT, "..", "..", "attachments", "2026-12-18")
GUIDE = os.path.join(ROOT, "docs", "demo-guide-en.mp4")
OUT = os.path.join(ROOT, "docs", "demo-final-en.mp4")
WORK = os.path.join(ROOT, "tmp-audio")

SR = 48000
TH, KA, KB, LEAD, TAIL = 0.35, 0.07, 0.08, 0.30, 0.35
TEMPO = 1.10
LAST_CAPTION_TARGET = 3.0

# Caption-line boundaries in the guide video (burned-in captions, docs/demo-guide-en.ass)
CAPS = [0, 11, 23, 33, 44, 54, 63, 72, 80, 88, 95, 103, 109, 113]
# Same caption lines: when the voice starts each line in the original recording
# (speech onsets read from the merged silence map + word timestamps).
VB = [0.632, 18.684, 32.527, 44.900, 61.174, 75.490, 88.638,
      99.680, 110.025, 117.398, 126.976, 139.260, 146.397, 148.746]


def run(cmd, **kw):
    r = subprocess.run(cmd, capture_output=True, text=True, **kw)
    if r.returncode != 0:
        sys.stderr.write(r.stderr[-4000:])
        raise SystemExit(f"command failed: {' '.join(cmd[:6])}...")
    return r


def find_voice():
    for name in os.listdir(ATT_DIR):
        if name.lower().endswith(".m4a"):
            return os.path.join(ATT_DIR, name)
    raise SystemExit("no .m4a in " + ATT_DIR)


def detect_silences(path, duration):
    r = run(["ffmpeg", "-hide_banner", "-i", path, "-af",
             "silencedetect=noise=-35dB:d=0.25", "-f", "null", "-"])
    evs = re.findall(r"silence_(start|end): ([0-9.]+)(?: \| silence_duration: ([0-9.]+))?",
                     r.stderr)
    raw, cs = [], None
    for kind, val, _ in evs:
        if kind == "start":
            cs = float(val)
        else:
            raw.append([cs, float(val)])
            cs = None
    if cs is not None:
        raw.append([cs, duration])
    merged = []
    for s, e in raw:
        if merged and s - merged[-1][1] < 0.06:
            merged[-1][1] = e
        else:
            merged.append([s, e])
    return merged


def build_cuts(silences, duration):
    """Return cut ranges (original-time) that are removed."""
    cuts = []
    for s, e in silences:
        d = e - s
        if s <= 0.001:
            if d > LEAD:
                cuts.append((LEAD, e))
        elif e >= duration - 0.15:          # trailing silence
            if d > TAIL:
                cuts.append((s, s + TAIL))
        elif d >= TH:
            cuts.append((s + KA, e - KB))
    cuts.sort()
    return cuts


def main():
    os.makedirs(WORK, exist_ok=True)
    voice = find_voice()
    print("voice:", voice)

    # --- decode original audio (float32, 48 kHz, stereo) ---
    rb = subprocess.run(["ffmpeg", "-v", "error", "-i", voice, "-f", "f32le",
                         "-ac", "2", "-ar", str(SR), "-"], capture_output=True, check=True)
    x = np.frombuffer(rb.stdout, dtype=np.float32).reshape(-1, 2).copy()
    dur = len(x) / SR
    print(f"decoded {len(x)} samples = {dur:.3f}s")

    # iPhone stereo recording: right channel is ~2.6 dB louder than left.
    # Balance both channels to their shared RMS (voice demo plays on headphones too).
    rms = np.sqrt(np.mean(x.astype(np.float64) ** 2, axis=0))
    bal = np.sqrt(rms[0] * rms[1]) / rms
    print("channel RMS dB before:", [round(float(20 * np.log10(r)), 2) for r in rms],
          "balance gain dB:", [round(float(20 * np.log10(g)), 2) for g in bal])
    x *= bal.astype(np.float32)[None, :]

    silences = detect_silences(voice, dur)
    cuts = build_cuts(silences, dur)
    saved = sum(b - a for a, b in cuts)
    print(f"silences {len(silences)} -> cuts {len(cuts)}, removed {saved:.3f}s, "
          f"edited {dur - saved:.3f}s, after tempo {TEMPO}: {(dur - saved) / TEMPO:.3f}s")

    # --- concatenate kept segments with short fades at seams ---
    keeps, cur = [], 0.0
    for a, b in cuts:
        keeps.append((cur, a))
        cur = b
    keeps.append((cur, dur))
    fade = int(0.008 * SR)
    chunks = []
    for a, b in keeps:
        ia, ib = int(round(a * SR)), int(round(b * SR))
        seg = x[ia:ib].copy()
        if len(seg) > 2 * fade and (a > 0 or b < dur):
            ramp = 0.5 - 0.5 * np.cos(np.linspace(0, np.pi, fade, dtype=np.float32))
            if a > 0:
                seg[:fade] *= ramp[:, None]
            if b < dur:
                seg[-fade:] *= ramp[::-1, None]
        chunks.append(seg)
    edited = np.concatenate(chunks, axis=0)
    cut_wav = os.path.join(WORK, "voice_cut.wav")
    wavfile.write(cut_wav, SR, edited.astype(np.float32))
    print("cut wav", len(edited) / SR)

    # map original time -> edited time
    def map_t(t):
        red = 0.0
        for a, b in cuts:
            if t <= a:
                break
            red += min(t, b) - a
        return t - red

    edited_dur = len(edited) / SR

    # --- clean-up + tempo + loudness (2-pass EBU R128) ---
    pre = "highpass=f=70,afftdn=nr=6:nf=-50"
    p1 = run(["ffmpeg", "-hide_banner", "-i", cut_wav, "-af",
              f"{pre},atempo={TEMPO},loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json",
              "-f", "null", "-"])
    m = re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", p1.stderr, re.S)
    meas = json.loads(m.group(0))
    print("measured:", {k: meas[k] for k in
                        ("input_i", "input_tp", "input_lra", "input_thresh", "target_offset")})
    tempo_wav = os.path.join(WORK, "voice_tempo.wav")
    run(["ffmpeg", "-y", "-hide_banner", "-i", cut_wav, "-af",
         f"{pre},atempo={TEMPO}", "-c:a", "pcm_f32le", tempo_wav])
    final_wav = os.path.join(WORK, "voice_final.wav")
    run(["ffmpeg", "-y", "-hide_banner", "-i", tempo_wav, "-af",
         (f"loudnorm=I=-16:TP=-1.5:LRA=11:measured_I={meas['input_i']}:"
          f"measured_TP={meas['input_tp']}:measured_LRA={meas['input_lra']}:"
          f"measured_thresh={meas['input_thresh']}:offset={meas['target_offset']}:"
          "linear=true:print_format=summary"),
         "-ar", str(SR), "-c:a", "pcm_f32le", final_wav])
    with open(os.path.join(WORK, "loudness_measure.txt"), "w") as fh:
        fh.write(json.dumps(meas, indent=1))

    sr2, y = wavfile.read(final_wav)
    f_dur = len(y) / sr2
    print(f"final voice wav: {f_dur:.3f}s sr={sr2} shape={y.shape}")

    # --- map caption boundaries into final (tempo'd) time ---
    fv = [map_t(t) / TEMPO for t in VB]
    print("final-time caption starts:", [round(v, 3) for v in fv])

    # target duration of each of the 13 video segments (frame-rounded to 25 fps)
    target = []
    for i in range(13):
        if i == 0:
            v = fv[1]
        elif i == 12:
            v = LAST_CAPTION_TARGET
        else:
            v = fv[i + 1] - fv[i]
        target.append(v)
    fps = 25
    frames = []
    acc = 0.0
    prev_n = 0
    for v in target:
        acc += v
        n = int(round(acc * fps))
        frames.append(max(1, n - prev_n))
        prev_n = n
    print("segment frames:", frames, "total:", sum(frames) / fps)

    # --- build video filter graph ---
    parts, labels = [], []
    for i in range(13):
        a, b = CAPS[i], CAPS[i + 1]
        orig_frames = (b - a) * fps
        k = frames[i] / orig_frames                    # PTS scale factor
        parts.append(f"[0:v]trim=start={a}:end={b},setpts=(PTS-STARTPTS)*{k:.8f},"
                     f"fps={fps},format=yuv420p[v{i}]")
        labels.append(f"[v{i}]")
    graph = ";".join(parts) + ";" + "".join(labels) + f"concat=n=13:v=1:a=0[vout]"
    silent_mp4 = os.path.join(WORK, "video_retimed.mp4")
    run(["ffmpeg", "-y", "-hide_banner", "-i", GUIDE, "-filter_complex", graph,
         "-map", "[vout]", "-c:v", "libx264", "-preset", "medium", "-crf", "18",
         "-pix_fmt", "yuv420p", "-r", str(fps), "-an", silent_mp4])
    vdur = float(run(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                      "-of", "csv=p=0", silent_mp4]).stdout.strip())
    print("retimed video duration:", vdur)

    # --- mux: pad voice tail with silence to the video length ---
    run(["ffmpeg", "-y", "-hide_banner", "-i", silent_mp4, "-i", final_wav,
         "-filter_complex", "[1:a]apad[aout]", "-map", "0:v", "-map", "[aout]",
         "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
         "-movflags", "+faststart", "-t", f"{vdur:.3f}", OUT])
    print("wrote", OUT)

    # save the plan for the report
    plan = {"voice": os.path.relpath(voice, ROOT), "cuts": cuts, "edited_dur": edited_dur,
            "tempo": TEMPO, "final_voice_dur": f_dur, "fv": fv,
            "caps": CAPS, "frames": frames, "video_dur": vdur}
    with open(os.path.join(WORK, "timeline.json"), "w") as fh:
        json.dump(plan, fh, indent=1)


if __name__ == "__main__":
    main()
