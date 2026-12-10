"""Stage 3d - Mix: narration on top, music ducked under the voice, loudness set for Reels/Shorts.

Voice: each line is levelled, gently compressed, warmed and given a small-room reverb.
Music: pulled down 12 dB while someone speaks (smooth 250 ms ramps).
Master: ffmpeg loudnorm, two passes, to -14 LUFS integrated / -1.5 dBTP (what Instagram/YouTube/Facebook expect)."""
import json
import os
import re
import subprocess

import numpy as np
import soundfile as sf
from scipy.ndimage import uniform_filter1d
from scipy.signal import fftconvolve, resample_poly

from .music import SR, lp


def _voice_fx(y):
    y = y / (np.abs(y).max() + 1e-9) * 0.9
    env = np.sqrt(uniform_filter1d(y ** 2, int(0.02 * SR)) + 1e-9)
    gain = np.minimum(1, (env / 0.3) ** (1 / 3 - 1))          # 3:1 above -10 dBFS RMS
    y = y * np.where(env > 0.3, gain, 1)
    return y + lp(y, 250) * 0.25                                # a little chest warmth


def _room(x, d=0.9, mix=0.14, seed=3):
    R = np.random.default_rng(seed)
    n = int(d * SR)
    e = np.exp(-np.arange(n) / SR / (d / 6.9))
    ir = np.stack([lp(R.standard_normal(n), 3000) * e for _ in range(2)], 1)
    ir[0] = 1
    ir /= np.abs(ir).sum(0) / 6
    wet = np.stack([fftconvolve(x[:, c], ir[:, c])[: len(x)] for c in range(2)], 1)
    return x * (1 - mix) + wet * mix


def loudnorm(src, dst, lufs=-14.0, tp=-1.5):
    f = f"loudnorm=I={lufs}:TP={tp}:LRA=11"
    r = subprocess.run(["ffmpeg", "-hide_banner", "-i", src, "-af", f + ":print_format=json", "-f", "null", "-"],
                       capture_output=True, text=True)
    m = json.loads(re.findall(r"\{[^{}]*\}", r.stderr)[-1])
    f2 = (f + f":measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}"
          f":measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", src, "-af", f2, "-ar", str(SR), dst], check=True)
    return float(m["input_i"])


def mix(d, tl, score, voice_dir=None):
    """d = episode folder. Writes d/mix.wav and returns its integrated loudness before normalisation."""
    voice_dir = voice_dir or os.path.join(d, "voice")
    n = int(tl["dur"] * SR)
    vo = np.zeros((n, 2))
    talking = np.zeros(n)
    for l in tl["lines"]:
        y, sr = sf.read(os.path.join(voice_dir, l["id"] + ".wav"))
        if y.ndim > 1:
            y = y.mean(1)
        if sr != SR:
            y = resample_poly(y, SR, sr)
        y = _voice_fx(y)
        s = int(l["t"] * SR)
        y = y[: max(0, n - s)]
        vo[s:s + len(y)] += y[:, None] * 0.7
        talking[s:s + len(y)] = 1
    vo = _room(vo)
    k = np.clip(uniform_filter1d(talking, int(0.25 * SR)) * 1.6, 0, 1)
    mus = np.zeros((n, 2))
    mus[: min(n, len(score))] = score[:n]
    mus *= (10 ** (-12 * k / 20))[:, None]
    out = vo + mus * 0.9
    pk = np.abs(out).max()
    if pk > 0.98:
        out *= 0.98 / pk
    raw = os.path.join(d, "mix_raw.wav")
    sf.write(raw, out.astype(np.float32), SR, subtype="FLOAT")
    lufs = loudnorm(raw, os.path.join(d, "mix.wav"))
    os.remove(raw)
    return lufs
