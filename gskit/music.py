"""Stage 3c - Music: a royalty-free devotional/folk score synthesised from scratch (numpy only, no samples),
shaped by the timeline so the music follows the story.

Palette: tanpura drone (Karplus-Strong with jawari buzz), dholak (dha / ta / ge), manjira, a temple gong
for 'verse' lines, and a bansuri-like flute playing a random walk inside a raag.
Per line you can set "mood": "calm" (default), "festive" (dholak theka), "dark" (heartbeat + Bhairavi)."""
import numpy as np
from scipy.signal import butter, fftconvolve, lfilter, sosfilt

SR = 48000
RAAGS = {
    "yaman": [0, 2, 4, 6, 7, 9, 11, 12, 14, 16],      # evening, devotional, bright
    "bhupali": [0, 2, 4, 7, 9, 12, 14, 16, 19, 21],    # pentatonic, folk, safe for any story
    "bhairavi": [0, 1, 3, 5, 7, 8, 10, 12, 13, 15],    # dawn, tender, sorrowful
}
SA = 50  # D3; every instrument is tuned to this Sa


def hz(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def t_(d):
    return np.arange(int(d * SR)) / SR


def _sos(kind, f):
    return butter(2, f, kind, fs=SR, output="sos")


def lp(x, f): return sosfilt(_sos("lowpass", f), x)
def hp(x, f): return sosfilt(_sos("highpass", f), x)
def bp(x, lo, hi): return sosfilt(_sos("bandpass", [lo, hi]), x)


class Score:
    def __init__(self, dur, seed=0, raag="yaman"):
        self.dur, self.n = dur, int((dur + 2) * SR)
        self.R = np.random.default_rng(seed)
        self.scale = RAAGS.get(raag, RAAGS["yaman"])
        self.bus = {k: np.zeros((self.n, 2), np.float32) for k in ("drone", "drum", "melody", "metal")}
        self._ks = {}

    # ---------- placing ----------
    def add(self, bus, x, t, g=1.0, pan=0.0):
        s = int(t * SR)
        if s >= self.n or s < 0:
            return
        x = np.asarray(x, np.float32)[: self.n - s] * g
        self.bus[bus][s:s + len(x), 0] += x * np.sqrt(0.5 * (1 - pan))
        self.bus[bus][s:s + len(x), 1] += x * np.sqrt(0.5 * (1 + pan))

    # ---------- instruments ----------
    def pluck(self, m, d=4.5, bright=0.5):
        key = (m, d)
        if key not in self._ks:
            N = max(2, int(SR / hz(m)))
            exc = np.zeros(int(d * SR))
            exc[:N] = lp(self.R.uniform(-1, 1, N), 1500 + 5000 * bright)
            a = np.zeros(N + 2); a[0] = 1; a[N] = a[N + 1] = -0.4985
            y = lfilter([1.0], a, exc)
            y = y + 0.35 * np.tanh(4 * hp(y, 1200))  # jawari buzz
            y *= np.minimum(1, (d - t_(d)) / 0.4)
            self._ks[key] = (y / (np.abs(y).max() + 1e-9)).astype(np.float32)
        return self._ks[key]

    def dha(self, v=0.6):
        d = 0.6; tt = t_(d)
        f = 75 + 65 * np.exp(-tt / 0.03)
        body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt / 0.22)
        click = lp(self.R.standard_normal(len(tt)), 2500) * np.exp(-tt / 0.008) * 0.5
        return (body + click) * v

    def ta(self, v=0.5):
        d = 0.25; tt = t_(d)
        ring = np.sin(2 * np.pi * 430 * tt) * np.exp(-tt / 0.06)
        slap = bp(self.R.standard_normal(len(tt)), 1800, 6000) * np.exp(-tt / 0.012)
        return (0.6 * ring + slap) * v

    def ge(self, v=0.5):
        d = 0.35; tt = t_(d)
        return np.sin(2 * np.pi * (60 + 20 * np.exp(-tt / 0.02)) * tt) * np.exp(-tt / 0.08) * v

    def manjira(self, v=0.4):
        d = 1.4; tt = t_(d)
        x = sum(a * np.sin(2 * np.pi * f * tt + p) * np.exp(-tt / tau)
                for f, a, tau, p in [(2950, 1, .9, 0), (2963, .8, .9, 1), (4110, .6, .6, 2), (5230, .4, .4, 3), (6890, .25, .3, 4)])
        return x / 3 * v

    def gong(self, v=0.8):
        d = 4.0; tt = t_(d)
        drop = 1 - 0.015 * np.minimum(1, tt / 0.6)
        x = sum(a * np.sin(2 * np.pi * f * drop * tt) * np.exp(-tt / tau)
                for f, a, tau in [(92, 1, 2.5), (147, .7, 2.0), (213, .5, 1.6), (301, .35, 1.2), (388, .25, .9), (521, .15, .6)])
        return x * np.minimum(1, tt / 0.01) / 2.2 * v

    def flute(self, m, d, v=0.5):
        tt = t_(d + 0.25)
        vib = 1 + 0.004 * np.clip((tt - 0.3) / 0.3, 0, 1) * np.sin(2 * np.pi * 5.2 * tt)
        ph = 2 * np.pi * np.cumsum(hz(m) * vib) / SR
        tone = np.sin(ph) + 0.22 * np.sin(2 * ph) + 0.07 * np.sin(3 * ph)
        env = np.minimum(1, tt / 0.08) * np.minimum(1, np.maximum(0, d + 0.25 - tt) / 0.25)
        breath = bp(self.R.standard_normal(len(tt)), 1500, 6000) * 0.06
        return (lp(tone, 5000) + breath) * env * v

    # ---------- patterns ----------
    def drone(self, t0, t1, g=0.22):
        seq = [SA - 5, SA, SA, SA - 12]
        t, i = t0, 0
        while t < t1:
            self.add("drone", self.pluck(seq[i % 4]), t, g * (0.75 if i % 4 == 3 else 1), (-.25, .25, .1, -.1)[i % 4])
            t += 1.15; i += 1

    def phrase(self, t0, t1, g=0.4, scale=None):
        sc = scale or self.scale
        base, t, idx = SA + 24, t0 + 0.2, int(self.R.integers(2, 5))
        while t < t1 - 0.9:
            d = float(self.R.choice([.5, .7, 1.0, 1.3, 1.6], p=[.25, .25, .25, .15, .1]))
            d = min(d, max(0.5, t1 - 0.3 - t))
            last = t + d >= t1 - 1.0
            m = base + (0 if last else sc[idx])
            self.add("melody", self.flute(m, d), t, g, 0.15)
            t += d + float(self.R.choice([0, 0, .2, .5]))
            idx = int(np.clip(idx + self.R.choice([-2, -1, -1, 1, 1, 2]), 0, len(sc) - 1))

    def theka(self, t0, t1, B=0.75, g=0.4):
        for i, tt in enumerate(np.arange(t0, t1 - 0.2, B)):
            beat = i % 4
            if beat == 0: self.add("drum", self.dha(.6), tt, g, -.1)
            if beat == 2: self.add("drum", self.dha(.45), tt, g * .7, -.1)
            self.add("drum", self.ta(.4), tt + B / 2, g * .7, .15)
            if beat == 3: self.add("drum", self.ge(.5), tt + B * .75, g * .6, .1)

    def heartbeat(self, t0, t1, g=0.5):
        t = t0 + 0.3
        while t < t1 - 0.3:
            self.add("drum", self.ge(.8), t, g); self.add("drum", self.ge(.55), t + .22, g * .7); t += .85

    def roll(self, t_end, d=1.4, g=0.5):
        t, dt = t_end - d, 0.2
        while t < t_end - 0.04:
            u = (t - (t_end - d)) / d
            self.add("drum", self.ta(.3 + .5 * u), t, g * (.4 + .6 * u), .15)
            t += dt; dt = max(0.05, dt * 0.9)

    # ---------- output ----------
    def render(self):
        ir_n = int(1.6 * SR)
        e = np.exp(-np.arange(ir_n) / SR / 0.35)
        mixes = {"drone": .3, "drum": .18, "melody": .3, "metal": .3}
        out = np.zeros((self.n, 2), np.float32)
        for k, x in self.bus.items():
            ir = np.stack([lp(self.R.standard_normal(ir_n), 4000) * e for _ in range(2)], 1)
            ir /= np.abs(ir).sum(0)
            wet = np.stack([fftconvolve(x[:, c], ir[:, c])[: self.n] for c in range(2)], 1) * 6
            out += x * (1 - mixes[k]) + wet * mixes[k]
        tt = np.arange(self.n) / SR
        out *= np.clip((self.dur - 0.2 - tt) / 1.3, 0, 1)[:, None]
        rms = np.sqrt((out ** 2).mean()) + 1e-9
        out *= 10 ** (-24 / 20) / rms
        pk = np.abs(out).max()
        if pk > 0.89:
            out *= 0.89 / pk
        return out[: int(self.dur * SR)]


def compose(tl, seed=0, raag="yaman"):
    """Timeline dict -> stereo float32 array at SR."""
    sc = Score(tl["dur"], seed, raag)
    sc.drone(0.3, tl["dur"] - 1.2)
    for s in tl["shots"]:
        t0, t1 = s["t"], s["t"] + s["d"]
        mood = next((l.get("mood") for l in tl["lines"] if t0 <= l["t"] < t1 and l.get("mood")), None)
        if s["s"] == "title":
            sc.add("drum", sc.dha(.7), t0 + .3, .55); sc.add("metal", sc.manjira(.5), t0 + .3, .4, .3); sc.phrase(t0 + .6, t1, .38)
        elif s["s"] == "theatre":
            sc.theka(t0 + .6, t1 - .4, .75, .3); sc.phrase(t0 + .3, t1 - .4, .35)
        elif mood == "festive":
            sc.theka(t0 + .2, t1, .75, .4); sc.phrase(t0, t1, .32)
        elif mood == "dark":
            sc.heartbeat(t0, t1, .5); sc.phrase(t0, t1, .4, RAAGS["bhairavi"])
        else:
            sc.phrase(t0, t1, .4)
    for l in tl["lines"]:
        for b in l.get("beats", []):
            sc.add("drum", sc.dha(.7), l["t"] + b * l["d"], .55)
        if l.get("verse"):
            sc.roll(l["t"] + .1, 1.4, .45); sc.add("metal", sc.gong(.85), l["t"] + .1, .55); sc.add("metal", sc.manjira(.5), l["t"] + .1, .4, .3)
    return sc.render()
