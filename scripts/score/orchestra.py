"""A small virtual orchestra: plays recorded instruments (VSCO 2 Community Edition, CC0) with dynamics, legato overlap,
humanised timing and a concert-hall reverb, then mixes voice-first. Runs in the cloud (.github/workflows/score.yml).
Deterministic: same input, same samples out."""
import glob, os, re
import numpy as np
import soundfile as sf
from scipy.ndimage import map_coordinates
from scipy.signal import butter, fftconvolve, sosfilt, sosfiltfilt, resample_poly

SR = 48000
NAMES = {"C": 0, "C#": 1, "Db": 1, "D": 2, "D#": 3, "Eb": 3, "E": 4, "F": 5, "F#": 6, "Gb": 6, "G": 7, "G#": 8, "Ab": 8, "A": 9, "A#": 10, "Bb": 10, "B": 11}
db = lambda g: 10 ** (g / 20)


def load(path):
    x, sr = sf.read(path, dtype="float32", always_2d=True)
    if x.shape[1] == 1:
        x = np.repeat(x, 2, axis=1)
    x = x[:, :2]
    if sr != SR:
        g = np.gcd(sr, SR)
        x = resample_poly(x, SR // g, sr // g, axis=0).astype(np.float32)
    return x


def onset(x, th=0.03):
    m = np.abs(x).max(axis=1)
    k = np.argmax(m > th * (m.max() + 1e-9))
    return max(0, k - int(0.008 * SR))


def pitch_of(x):
    """fundamental in Hz from the normalised autocorrelation of a steady stretch"""
    m = x.mean(axis=1)
    a = onset(x) + int(0.18 * SR)
    seg = m[a : a + int(0.35 * SR)]
    if len(seg) < 8000:
        seg = m[onset(x) : onset(x) + 16000]
    seg = seg - seg.mean()
    n = 1 << int(np.ceil(np.log2(len(seg) * 2)))
    ac = np.fft.irfft(np.abs(np.fft.rfft(seg, n)) ** 2)[: len(seg)]
    ac = ac / (ac[0] + 1e-12) / np.maximum(0.2, 1 - np.arange(len(seg)) / len(seg))
    lo, hi = int(SR / 2200), min(int(SR / 27), len(seg) - 2)
    best = ac[lo:hi].max()
    for k in range(lo + 1, hi):
        if ac[k] > 0.9 * best and ac[k] >= ac[k - 1] and ac[k] >= ac[k + 1]:
            return SR / k
    return SR / (lo + np.argmax(ac[lo:hi]))


class Inst:
    """one articulation: samples mapped by pitch and loudness layer. Octave labels are checked against the real pitch."""

    def __init__(self, root, sub, gain=0.0, tonal=True, keep=None):
        self.gain, self.items, self.cache = gain, [], {}
        files = sorted(glob.glob(os.path.join(root, sub, "*.wav")))
        if keep:
            files = [f for f in files if re.search(keep, os.path.basename(f))]
        if not files:
            raise SystemExit(f"no samples in {sub} {keep}")
        for f in files:
            b = os.path.basename(f)[:-4]
            m = re.findall(r"(?:^|[_\- ])([A-G](?:#|b)?)(-?\d)(?=$|[_\- ])", b)
            v = re.search(r"_v(\d+)", b)
            lay = int(v.group(1)) if v else {"pp": 1, "p": 1, "mp": 2, "mf": 2, "f": 3, "ff": 4}.get((re.findall(r"_(pp|p|mp|mf|ff|f)(?:_|$)", b) or ["mf"])[0], 2)
            self.items.append({"f": f, "n": NAMES[m[-1][0]] + 12 * (int(m[-1][1]) + 1) if m else 60, "v": lay})
        self.layers = sorted({i["v"] for i in self.items})
        if tonal and not any(re.search(r"(?:^|[_\- ])[A-G](?:#|b)?-?\d(?=$|[_\- ])", os.path.basename(f)[:-4]) for f in files):
            # drums named by number only (timpani): tune each drum by ear, folded into the instrument's real range
            for g in sorted({os.path.basename(f).split("_")[0] for f in files}):
                mine = [i for i in self.items if os.path.basename(i["f"]).startswith(g + "_")]
                p = [69 + 12 * np.log2(pitch_of(self.raw(i["f"])) / 440) for i in mine]
                q = float(np.median([38 + (v - 38) % 12 for v in p])) + (12 if int(re.sub(r"\D", "", g) or 0) > 3 else 0)
                for i in mine:
                    i["n"] = q
                print(f"{sub:32} {g}: {len(mine)} samples tuned to {q:.2f}")
        elif tonal:
            off = []
            for i in self.items[:: max(1, len(self.items) // 9)]:
                hz = pitch_of(self.raw(i["f"]))
                off.append(12 * round((69 + 12 * np.log2(hz / 440) - i["n"]) / 12))
            o = int(np.median(off))
            for i in self.items:
                i["n"] += o
            print(f"{sub:32} {len(files):3} samples, octave {o:+d}, range {min(i['n'] for i in self.items)}-{max(i['n'] for i in self.items)}, layers {self.layers}")

    def raw(self, f):
        if f not in self.cache:
            x = load(f)
            self.cache[f] = x[onset(x) :]
        return self.cache[f]

    def pick(self, n, vel, rng):
        want = self.layers[min(len(self.layers) - 1, int(vel * len(self.layers)))]
        near = min(abs(i["n"] - n) for i in self.items)
        c = [i for i in self.items if abs(i["n"] - n) <= near + 0.1]
        lv = min(abs(i["v"] - want) for i in c)
        c = [i for i in c if abs(i["v"] - want) == lv]
        return c[int(rng.integers(len(c)))]


def lowpass(x, hz, order=2):
    return sosfilt(butter(order, hz, "lp", fs=SR, output="sos"), x, axis=0)


def highpass(x, hz, order=2):
    return sosfilt(butter(order, hz, "hp", fs=SR, output="sos"), x, axis=0)


def band(x, a, b):
    return sosfiltfilt(butter(2, [a, b], "bp", fs=SR, output="sos"), x, axis=0)


class Stage:
    """a dry bus and a hall send, with a seating plan (pan and depth)"""

    def __init__(self, dur, seed=7):
        self.n = int(dur * SR)
        self.dry = np.zeros((self.n, 2), np.float32)
        self.send = np.zeros((self.n, 2), np.float32)
        self.rng = np.random.default_rng(seed)

    def put(self, x, t, gain=1.0, pan=0.0, hall=0.3):
        i = int(round(t * SR))
        if i < 0:
            x, i = x[-i:], 0
        x = x[: max(0, self.n - i)]
        if not len(x):
            return
        a = (pan + 1) * np.pi / 4
        mid, side = x.mean(axis=1, keepdims=True), (x[:, :1] - x[:, 1:]) * 0.5
        y = np.concatenate([mid * np.cos(a) * 1.414 + side * 0.6, mid * np.sin(a) * 1.414 - side * 0.6], axis=1) * gain
        self.dry[i : i + len(y)] += y * (1 - 0.45 * hall)
        self.send[i : i + len(y)] += y * hall

    def note(self, ins, n, t, dur, vel=0.5, pan=0.0, hall=0.35, att=None, rel=0.5, shape=None, voices=1, human=0.012, gain=0.0):
        """play one note. shape = [(0..1, 0..1) ...] loudness curve over the note; quieter also means darker, as on a real instrument."""
        for v in range(voices):
            r = self.rng
            it = ins.pick(n, min(0.999, max(0, vel + r.uniform(-0.04, 0.04))), r)
            x = ins.raw(it["f"])
            cents = (r.uniform(-7, 7) if voices > 1 else r.uniform(-2, 2)) / 100
            ratio = 2 ** ((n + cents - it["n"]) / 12)
            need = int((dur + rel) * SR)
            src = len(x) / ratio
            if src < need and dur > 1.0 and len(x) > SR:  # sustain by overlapping the steady middle
                a, b, xf = int(len(x) * 0.28), int(len(x) * 0.72), int(0.28 * SR)
                xf = min(xf, (b - a) // 3)
                out = [x[:b]]
                total = b
                w = np.linspace(0, 1, xf, dtype=np.float32)[:, None]
                while total / ratio < need + SR * 0.2:
                    seg = x[a:b].copy()
                    out[-1] = out[-1].copy()
                    out[-1][-xf:] = out[-1][-xf:] * np.cos(w * np.pi / 2) + seg[:xf] * np.sin(w * np.pi / 2)
                    out.append(seg[xf:])
                    total += len(seg) - xf
                x = np.concatenate(out)
            pos = np.arange(min(need, int(len(x) / ratio) - 2)) * ratio
            if len(pos) < 64:
                continue
            y = np.stack([map_coordinates(x[:, c], [pos], order=3, mode="nearest") for c in (0, 1)], axis=1).astype(np.float32)
            m = len(y)
            e = np.ones(m, np.float32)
            if att:
                k = min(m, int(att * SR))
                e[:k] *= np.sin(np.linspace(0, np.pi / 2, k)) ** 1.5
            k = min(m, int(rel * SR))
            e[m - k :] *= np.cos(np.linspace(0, np.pi / 2, k)) ** 1.5
            if shape:
                s = np.interp(np.linspace(0, 1, m), [p for p, _ in shape], [q for _, q in shape]).astype(np.float32)
                dark = lowpass(y, 1100)
                y = dark * (1 - s[:, None]) + y * s[:, None]
                e *= s ** 1.2
            self.put(y * e[:, None], t + r.uniform(0, human) + v * 0.007, db(ins.gain + gain) * (0.35 + 0.75 * vel) / voices**0.5, pan + (v - (voices - 1) / 2) * 0.12, hall)

    def chord(self, ins, notes, t, dur, **k):
        for i, n in enumerate(notes):
            kk = dict(k)
            kk["pan"] = k.get("pan", 0) + (i - (len(notes) - 1) / 2) * 0.10
            self.note(ins, n, t, dur, **kk)

    def out(self, wet=1.0):
        h = hall_ir()
        s = highpass(self.send, 110)
        w = np.stack([fftconvolve(s[:, c], h[:, c])[: self.n] for c in (0, 1)], axis=1)
        return self.dry + w.astype(np.float32) * wet


_ir = None


def hall_ir(sec=3.0):
    """a 2.3-second concert hall: early reflections from the walls, then a dense tail whose highs die first"""
    global _ir
    if _ir is not None:
        return _ir
    r = np.random.default_rng(11)
    n = int(sec * SR)
    t = np.arange(n) / SR
    h = np.zeros((n, 2))
    for lo, hi, rt, g in [(60, 250, 2.7, 1.0), (250, 1000, 2.4, 0.9), (1000, 3500, 1.9, 0.62), (3500, 9000, 1.1, 0.34)]:
        for c in (0, 1):
            h[:, c] += sosfilt(butter(2, [lo, hi], "bp", fs=SR, output="sos"), r.standard_normal(n)) * 10 ** (-3 * t / rt) * g
    h *= (1 - np.exp(-t / 0.035))[:, None] * (t > 0.024)[:, None]
    h /= np.sqrt((h**2).sum(axis=0)).mean()
    for k in range(14):
        d = 0.011 + 0.075 * r.random() ** 1.3
        c = k % 2
        h[int(d * SR), c] += 0.34 * np.exp(-d * 16) * r.choice([-1, 1])
        h[int((d + 0.0007 * r.random()) * SR), 1 - c] += 0.16 * np.exp(-d * 16)
    _ir = h.astype(np.float32)
    return _ir


def lufs(x):
    """integrated loudness (BS.1770, gated)"""
    y = x if x.ndim == 2 else np.stack([x, x], axis=1)
    b = [1.53512485958697, -2.69169618940638, 1.19839281085285]
    a = [1.0, -1.69065929318241, 0.73248077421585]
    from scipy.signal import lfilter

    z = lfilter([1, -2, 1], [1.0, -1.99004745483398, 0.99007225036621], lfilter(b, a, y, axis=0), axis=0)
    w, h = int(0.4 * SR), int(0.1 * SR)
    p = np.array([(z[i : i + w] ** 2).mean(axis=0).sum() for i in range(0, len(z) - w, h)])
    L = lambda q: -0.691 + 10 * np.log10(q + 1e-12)
    g = p[L(p) > -70]
    if not len(g):
        return -99.0
    g = g[L(g) > L(g.mean()) - 10]
    return float(L(g.mean()))


def follow(x, att, rel):
    """peak-style envelope at 1 ms steps, returned at audio rate"""
    h = SR // 1000
    m = np.abs(x if x.ndim == 1 else x.mean(axis=1))
    m = m[: len(m) // h * h].reshape(-1, h).max(axis=1)
    ka, kr, e, o = 1 - np.exp(-1 / (att * 1000)), 1 - np.exp(-1 / (rel * 1000)), 0.0, np.zeros(len(m))
    for i, v in enumerate(m):
        e += (v - e) * (ka if v > e else kr)
        o[i] = e
    return np.interp(np.arange(len(x)) / h, np.arange(len(o)), o).astype(np.float32)


def compress(x, th, ratio, att=0.006, rel=0.12):
    e = follow(x, att, rel)
    over = np.maximum(0, 20 * np.log10(e + 1e-9) - th)
    g = db(-over * (1 - 1 / ratio)).astype(np.float32)
    return x * (g[:, None] if x.ndim == 2 else g)


def ride(x, target, amount=0.55, win=2.6, top=10):
    """a slow hand on the fader: quiet passages come up, loud ones come down, the shape of each phrase stays"""
    k = int(win * SR) | 1
    p = np.maximum(1e-9, fftconvolve((x**2).mean(axis=1), np.hanning(k) / np.hanning(k).sum(), mode="same"))
    g = np.clip((target - 10 * np.log10(p)) * amount, -top, top)
    g[10 * np.log10(p) < -62] = 0
    g = fftconvolve(g, np.hanning(SR // 2) / np.hanning(SR // 2).sum(), mode="same")
    return x * db(g)[:, None].astype(np.float32)


def limit(x, ceil=-1.2):
    """look-ahead limiter"""
    c = db(ceil)
    w = int(0.004 * SR)
    m = np.abs(x).max(axis=1)
    from scipy.ndimage import maximum_filter1d, uniform_filter1d

    g = np.minimum(1, c / np.maximum(1e-9, maximum_filter1d(m, 2 * w + 1)))
    return x * uniform_filter1d(g, w)[:, None].astype(np.float32)
