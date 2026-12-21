"""Everything a part's score needs, shared by all parts after Part 1: the orchestra with its seating plan, gestures (swells, hits, chords),
real recorded effects, and the voice-first mix with its measurements. A part script writes music and effects in GLOBAL frames and calls finish()."""
import json, os, sys
import numpy as np
import soundfile as sf
from scipy.signal import fftconvolve
from orchestra import SR, Inst, Stage, band, compress, db, follow, highpass, limit, load, lowpass, lufs, ride

S = "Strings/"
#        name: (folder, gain dB, filter, tonal)
ORCH = {
    "vln": (S + "Violin Section/susVib", -2), "vla": (S + "Viola Section/susvib", -2), "vc": (S + "Cello Section/susvib", 0), "cb": (S + "Solo Contrabass/SusVib", -1),
    "vlnT": (S + "Violin Section/Trem", -6), "vlaT": (S + "Viola Section/trem", -5), "vcT": (S + "Cello Section/trem", -3),
    "vlnS": (S + "Violin Section/Spic", -5), "vlaS": (S + "Viola Section/spic", -4), "vcS": (S + "Cello Section/spic", -2),
    "vlnP": (S + "Violin Section/Pizz", -6), "vlaP": (S + "Viola Section/pizz", -4), "vcP": (S + "Cello Section/pizzT", -3), "cbP": (S + "Solo Contrabass/Pizz", -2),
    "harp": (S + "Harp", -5), "horn": ("Brass/F Horn/sus", -5), "tbn": ("Brass/Tenor Trombone/sus", -6), "tuba": ("Brass/Tuba/sus", -5),
    "fl": ("Woodwinds/Flute/susvib", -9), "cl": ("Woodwinds/Clarinet/susLong", -9), "clS": ("Woodwinds/Clarinet/stac", -8), "bsn": ("Woodwinds/Bassoon/sus", -8), "bsnS": ("Woodwinds/Bassoon/stac", -7), "ob": ("Woodwinds/Oboe/Vib", -10),
    "pno": ("Keys/Upright Nr1", -5), "glock": ("Percussion/Glock", -16),
    "bd": ("Percussion", 0, r"^BDrumNewhit_", False), "giant": ("VSCO 1 Percussion/drums/other/ethnic/giant/hand", -2, r"hit_(f|ff|mp)_", False), "timp": ("Percussion/Timpani", -3, r"_Hit_"),
    "cym": ("VSCO 1 Percussion/varMetal/Cymbals/susp", -12, r"softmall_roll2_cresc", False), "gong": ("VSCO 1 Percussion/varMetal/Gong", -10, r"gong_hit_(mp|mf)", False), "anvil": ("Percussion", -13, r"^Anvil_Hit1", False),
}
SEAT = {"vln": -0.34, "vla": 0.1, "vc": 0.3, "cb": 0.42, "horn": -0.25, "tbn": 0.28, "tuba": 0.2, "fl": 0.1, "cl": 0.18, "bsn": 0.05, "ob": -0.05, "pno": -0.1, "harp": -0.45, "glock": -0.2, "bd": 0.0, "giant": -0.05, "timp": 0.05, "anvil": 0.2}
UP, DOWN, SWELL, SOFT, FLAT = [(0, 0.12), (1, 1)], [(0, 1), (1, 0.1)], [(0, 0.15), (0.6, 1), (1, 0.25)], [(0, 0.45), (0.4, 0.75), (1, 0.4)], [(0, 0.8), (1, 0.8)]


class Film:
    def __init__(self, start, total, seed=3):
        self.root, self.fxdir, self.voice, self.tl, self.out = sys.argv[1:6]
        os.makedirs(self.out, exist_ok=True)
        self.f0, self.total = start, total
        self.end = total / 60
        self.dur = self.end + 3
        self.ins, self.m, self.x = {}, Stage(self.dur, seed), Stage(self.dur, seed + 6)

    def s(self, f):
        """global frame → seconds in this part"""
        return (f - self.f0) / 60

    def i(self, n):
        if n not in self.ins:
            a = ORCH[n]
            self.ins[n] = Inst(self.root, a[0], a[1], keep=a[2] if len(a) > 2 else None, tonal=a[3] if len(a) > 3 else True)
        return self.ins[n]

    def n(self, name, note, t, d, v=0.5, **k):
        k.setdefault("pan", SEAT.get(name, SEAT.get(name[:-1], 0)))
        self.m.note(self.i(name), note, t, d, vel=v, **k)

    def c(self, name, notes, t, d, v=0.5, **k):
        k.setdefault("pan", SEAT.get(name, SEAT.get(name[:-1], 0)))
        self.m.chord(self.i(name), notes, t, d, vel=v, **k)

    def strings(self, notes, t, d, v=0.45, shape=SOFT, att=0.35, rel=0.9, g=0.0):
        for q in notes:
            self.n("cb" if q < 40 else "vc" if q < 55 else "vla" if q < 64 else "vln", q, t, d, v, hall=0.42, att=att, rel=rel, shape=shape, gain=g)

    def swell(self, t, length=2.0, g=0.0):
        x = self.i("cym").raw(self.i("cym").items[0]["f"])
        pk = int(np.argmax(follow(x, 0.02, 0.2)))
        a = max(0, pk - int(length * SR))
        y = x[a : pk + int(1.6 * SR)].copy()
        k = pk - a
        y[:k] *= (np.linspace(0, 1, k) ** 2.2)[:, None]
        y[k:] *= np.exp(-np.arange(len(y) - k) / (0.5 * SR))[:, None]
        self.m.put(lowpass(y, 7500), t - k / SR, db(-12 + g), 0.1, 0.5)

    def hit(self, t, v=0.6, g=0.0, n=38):
        self.n("bd", 60, t, 3.0, v, hall=0.4, rel=1.5, gain=g, human=0)
        self.n("timp", n, t, 2.5, v * 0.9, hall=0.45, rel=1.2, gain=g - 3, human=0)

    # ── real recorded effects ──
    def cut(self, n):
        return load(os.path.join(self.fxdir, n + ".mp3"))

    def bed(self, n, t0, t1, g, off=0.0, fi=0.8, fo=0.8, lp=None, hp=None, pan=0.0, hall=0.12, speed=1.0):
        y = self.cut(n)[int(off * SR) :]
        k = int((t1 - t0) * SR)
        L = len(y)
        xf = min(int(0.4 * SR), L // 4)  # short recordings loop with an overlap, never a held last sample
        idx = np.arange(k) * speed
        z = y[(idx % (L - xf)).astype(int)]
        head = (idx % (L - xf)) < xf
        wrap = idx >= (L - xf)
        mix = head & wrap
        if mix.any():
            w = ((idx % (L - xf)) / xf)[mix][:, None]
            z[mix] = z[mix] * np.sqrt(w) + y[(idx[mix] % (L - xf)).astype(int) + (L - xf)] * np.sqrt(1 - w)
        z = lowpass(z, lp) if lp else z
        z = highpass(z, hp) if hp else z
        z = z * db(-30 - lufs(z))
        e = np.minimum(1, np.minimum(np.arange(k) / (fi * SR), np.arange(k)[::-1] / (fo * SR)))
        self.x.put(z * e[:, None].astype(np.float32), t0, db(g), pan, hall)

    def shot(self, n, t, g, off=0.0, d=3.0, lp=None, hp=None, pan=0.0, hall=0.3, speed=1.0, fo=0.4, peak=True, loud=False):
        y = self.cut(n)[int(off * SR) :]
        if loud:  # start just before the strongest moment of a long recording
            y = y[max(0, int(np.argmax(follow(y, 0.001, 0.08))) - int(0.12 * SR)) :]
        k = min(int(d * SR), int(len(y) / speed) - 1)
        y = np.stack([np.interp(np.arange(k) * speed, np.arange(len(y)), y[:, c]) for c in (0, 1)], axis=1).astype(np.float32)
        y = lowpass(y, lp) if lp else y
        y = highpass(y, hp) if hp else y
        if peak:
            i = int(np.argmax(follow(y, 0.001, 0.05)))
            t -= i / SR if i / SR < 1.2 else 0
        w = min(len(y) // 2, int(fo * SR))
        y[-w:] *= np.linspace(1, 0, w)[:, None]
        self.x.put(y / (np.abs(y).max() + 1e-9), t, db(g), pan, hall)

    # ── the mix ──
    def finish(self, name, check=(), level=-7.6, fxlevel=2.5, fxunder=0.0):
        n = int(round(self.end * SR))
        N = int(self.dur * SR)
        music = highpass(self.m.out(), 30)
        music = ride(music * db(-20 - lufs(music[:n])), -22)
        music = compress(music * db(-14 - lufs(music[:n])), -16, 1.8, 0.03, 0.3)
        fx = self.x.out(0.9)
        a = int(self.f0 / 60 * SR)
        whole = load(self.voice)[:, 0]
        ref = whole[: int(2356 / 60 * SR)]  # every part uses Part 1's voice gain, so levels match across the film
        chain = lambda v: compress(v, -20, 2.6, 0.004, 0.11)
        pre = lambda v: (lambda q: q + 0.16 * band(q, 2600, 5200))(highpass(v, 75))
        g1 = db(-18 - lufs(pre(ref)))
        g2 = db(-14.6 - lufs(chain(pre(ref) * g1)))
        v = whole[a : a + n]
        v = np.pad(v, (0, N - len(v)))
        v = (chain(pre(v) * g1) * g2).astype(np.float32)
        words = [w for w in json.load(open(self.tl))["words"] if self.f0 - 60 <= w["startFrame"] < self.f0 + self.total]
        talk = np.zeros(int(self.dur * 1000) + 1)
        for w in words:
            talk[max(0, int(self.s(w["startFrame"]) * 1000) - 90) : max(0, int(self.s(w["endFrame"]) * 1000) + 110)] = 1
        e, d = 0.0, np.zeros(len(talk))
        for i, q in enumerate(talk):
            e += (q - e) * (1 / 70 if q > e else 1 / 420)
            d[i] = e
        d = np.interp(np.arange(N) / 48, np.arange(len(d)), d).astype(np.float32)[:, None]
        mus = music * db(level)
        mid = band(mus, 900, 5200).astype(np.float32)
        mus = (mus - mid * d * 0.55) * db(-7.0 * d)
        eff = compress(fx * db(fxlevel) * db(-7.0 * d), -24, 3, 0.002, 0.15)
        eff = eff * db(-fxunder * d)  # after the compressor, which would otherwise lift a loud effect back over the word
        bus = limit(np.stack([v, v], axis=1) * 0.98 + mus + eff, -1.2)
        fade = np.ones(n, np.float32)
        fade[: int(0.03 * SR)] = np.linspace(0, 1, int(0.03 * SR))
        fade[-int(0.18 * SR) :] = np.linspace(1, 0, int(0.18 * SR))
        sf.write(f"{self.out}/mix-{name}.flac", (bus[:n] * fade[:, None]).astype(np.float32), SR, subtype="PCM_16")
        sf.write(f"{self.out}/score-{name}.flac", limit(music[:n] * db(-1)), SR, subtype="PCM_16")
        sf.write(f"{self.out}/effects-{name}.flac", limit(fx[:n] * db(12)), SR, subtype="PCM_16")
        NN = ["C", "C#", "D", "Eb", "E", "F", "F#", "G", "Ab", "A", "Bb", "B"]
        for p, q, want in check:
            seg = music[int(p * SR) : int(q * SR)].mean(axis=1)
            sp = np.abs(np.fft.rfft(seg * np.hanning(len(seg)))) ** 2
            fr = np.fft.rfftfreq(len(seg), 1 / SR)
            k = (fr > 50) & (fr < 1800)
            mm = 69 + 12 * np.log2(fr[k] / 440)
            near = np.abs(mm - np.round(mm)) < 0.3
            ch = np.zeros(12)
            np.add.at(ch, np.round(mm[near]).astype(int) % 12, sp[k][near])
            o = np.argsort(-ch)[:5]
            print(f"  {p:5.1f}s written {want:16} heard " + " ".join(f"{NN[i]}:{ch[i]/ch.sum()*100:.0f}%" for i in o) + f"  off-pitch {sp[k][~near].sum()/sp[k].sum()*100:.0f}%")
        W = int(0.4 * SR)
        R = lambda y: np.array([20 * np.log10(np.sqrt((y[i : i + W] ** 2).mean()) + 1e-9) for i in range(0, n - W, W)])
        on = np.array([d[i : i + W].mean() > 0.9 for i in range(0, n - W, W)])
        V, MU, E = R(np.stack([v, v], axis=1)), R(mus), R(eff)
        print(f"voice {lufs(v[:n]):.1f} LUFS, mix {lufs(bus[:n]):.1f} LUFS, peak {20*np.log10(np.abs(bus[:n]).max()):.1f} dB")
        print(f"while speaking: voice over music median {np.median((V-MU)[on]):.1f} dB, worst 5% {np.percentile((V-MU)[on],5):.1f}; over effects median {np.median((V-E)[on]):.1f}, worst 5% {np.percentile((V-E)[on],5):.1f}")
        for k in range(0, len(V), 5):
            print(f"  {k*0.4:5.1f}s voice {V[k:k+5].mean():6.1f} music {MU[k:k+5].mean():6.1f} effects {E[k:k+5].mean():6.1f}")


void = fftconvolve
