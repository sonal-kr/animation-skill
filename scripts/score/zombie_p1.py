"""Zombie Island, Part 1 (0 to 39.27 s): original orchestral score + real recorded effects + voice-first mix.
Themes stated here, reused later: ISLAND (piano D A F E), THE DEAD (low D / E flat spiccato), JUNIPER (rising D E F A).
Usage: python zombie_p1.py <VSCO root> <effects dir> <voiceover.wav 48k> <timeline.json> <out dir>"""
import json, os, sys
import numpy as np
import soundfile as sf
from orchestra import SR, Inst, Stage, band, compress, db, follow, hall_ir, highpass, limit, load, lowpass, lufs, ride
from scipy.signal import fftconvolve

ROOT, FX, VOICE, TL, OUT = sys.argv[1:6]
os.makedirs(OUT, exist_ok=True)
END = 2356 / 60
DUR = END + 3
s = lambda f: f / 60

S = "Strings/"
vln, vla, vc, cb = Inst(ROOT, S + "Violin Section/susVib", -2), Inst(ROOT, S + "Viola Section/susvib", -2), Inst(ROOT, S + "Cello Section/susvib", 0), Inst(ROOT, S + "Solo Contrabass/SusVib", -1)
vlnT, vlaT, vcT = Inst(ROOT, S + "Violin Section/Trem", -6), Inst(ROOT, S + "Viola Section/trem", -5), Inst(ROOT, S + "Cello Section/trem", -3)
vlnS, vlaS, vcS = Inst(ROOT, S + "Violin Section/Spic", -5), Inst(ROOT, S + "Viola Section/spic", -4), Inst(ROOT, S + "Cello Section/spic", -2)
vlaP, vcP, vlnP = Inst(ROOT, S + "Viola Section/pizz", -4), Inst(ROOT, S + "Cello Section/pizzT", -3), Inst(ROOT, S + "Violin Section/Pizz", -6)
harp = Inst(ROOT, S + "Harp", -5)
horn, tbn, tuba = Inst(ROOT, "Brass/F Horn/sus", -5), Inst(ROOT, "Brass/Tenor Trombone/sus", -6), Inst(ROOT, "Brass/Tuba/sus", -5)
fl, cl = Inst(ROOT, "Woodwinds/Flute/susvib", -9), Inst(ROOT, "Woodwinds/Clarinet/susLong", -9)
pno = Inst(ROOT, "Keys/Upright Nr1", -5)
bd = Inst(ROOT, "Percussion", 0, tonal=False, keep=r"^BDrumNewhit_")
giant = Inst(ROOT, "VSCO 1 Percussion/drums/other/ethnic/giant/hand", -2, tonal=False, keep=r"hit_(f|ff|mp)_")
timp = Inst(ROOT, "Percussion/Timpani", -3, keep=r"_Hit_")
cymR = Inst(ROOT, "VSCO 1 Percussion/varMetal/Cymbals/susp", -12, tonal=False, keep=r"softmall_roll2_cresc")
gong = Inst(ROOT, "VSCO 1 Percussion/varMetal/Gong", -10, tonal=False, keep=r"gong_hit_(mp|mf)")

m = Stage(DUR, 3)  # the orchestra
UP, DOWN, SWELL, SOFT = [(0, 0.12), (1, 1)], [(0, 1), (1, 0.1)], [(0, 0.15), (0.6, 1), (1, 0.25)], [(0, 0.45), (0.4, 0.75), (1, 0.4)]


def swell_to(t, length=2.4, g=0.0):
    """cymbal roll that peaks exactly at t"""
    x = cymR.raw(cymR.items[0]["f"])
    pk = int(np.argmax(follow(x, 0.02, 0.2)))
    a = max(0, pk - int(length * SR))
    y = x[a : pk + int(1.6 * SR)].copy()
    k = pk - a
    y[:k] *= (np.linspace(0, 1, k) ** 2.2)[:, None]
    y[k:] *= np.exp(-np.arange(len(y) - k) / (0.5 * SR))[:, None]
    m.put(lowpass(y, 7500), t - k / SR, db(cymR.gain + g), 0.1, 0.5)


def low_hit(t, v=0.6, g=0.0):
    m.note(bd, 60, t, 3.0, vel=v, hall=0.4, rel=1.5, gain=g, human=0)
    m.note(timp, 38, t, 2.5, vel=v * 0.9, hall=0.45, rel=1.2, gain=g - 3, human=0)


def strings(notes, t, d, v=0.45, shape=None, att=0.35, rel=0.9, g=0.0):
    """spread a chord over the sections: basses, cellos, violas, violins"""
    for n in notes:
        ins, pan = (cb, 0.42) if n < 40 else (vc, 0.32) if n < 55 else (vla, 0.12) if n < 64 else (vln, -0.34)
        m.note(ins, n, t, d, vel=v, pan=pan, hall=0.42, att=att, rel=rel, shape=shape, gain=g)


# ── 0–6.9 s: the lamps catch, the islands appear ────────────────────────────
strings([38], 0, 7.0, 0.3, [(0, 0.1), (0.3, 0.6), (1, 0.4)], att=0.8)
for f, n, v in [(19, [50], 0.45), (41, [57], 0.5), (59, [62, 65], 0.55)]:
    m.note(bd, 60, s(f), 2.5, vel=0.35, hall=0.45, rel=1.2, human=0, gain=-2)
    for q in n:
        m.note(horn, q, s(f) - 0.03, 2.9 - (f - 19) / 60, vel=v, pan=-0.28, hall=0.55, att=0.1, rel=1.1, voices=2, shape=[(0, 0.35), (0.25, 0.9), (1, 0.3)])
for i, n in enumerate([50, 57, 62, 65, 69, 74, 77, 81]):
    m.note(harp, n, 1.05 + i * 0.055, 2.5, vel=0.45, pan=-0.45 + i * 0.05, hall=0.5, rel=1.4)
strings([45, 53, 57, 62, 65, 69], 1.5, 2.1, 0.5, UP, att=0.6, rel=0.7)
swell_to(3.55, 2.2, -3)
strings([34, 46, 53, 58, 62, 65, 70], 3.5, 1.9, 0.6, [(0, 0.9), (1, 0.6)], att=0.12, rel=0.8)
m.note(bd, 60, 3.55, 3, vel=0.5, hall=0.45, rel=1.5, human=0)
for t, n, d in [(3.55, 74, 0.8), (4.3, 72, 0.5), (4.75, 70, 0.9)]:
    m.note(vln, n, t, d, vel=0.6, pan=-0.35, hall=0.5, att=0.08, rel=0.5)
for t, n, d in [(3.6, 58, 0.75), (4.3, 60, 0.5), (4.75, 62, 1.2)]:
    m.note(horn, n, t, d, vel=0.5, pan=-0.25, hall=0.55, att=0.07, rel=0.6, voices=2)

# ── 5.2–8.4 s: the end of the world on the other side of the water ──────────
strings([31, 43, 50, 55, 58], 5.2, 1.5, 0.45, DOWN, att=0.3)
for ins, ns, pan in [(vcT, [38, 39], 0.3), (vlaT, [50, 51], 0.1), (vlnT, [74, 75], -0.35)]:
    for n in ns:
        m.note(ins, n, 5.7, 2.15, vel=0.55, pan=pan, hall=0.45, att=0.9, rel=0.35, shape=UP)
m.chord(tbn, [38, 45], 6.35, 1.35, vel=0.6, pan=0.28, hall=0.5, att=0.25, rel=0.7, shape=UP, voices=2)
m.note(tuba, 26, 6.35, 1.45, vel=0.65, pan=0.2, hall=0.45, att=0.2, rel=0.8, shape=UP)
swell_to(7.46, 1.7, 0)
low_hit(7.46, 0.85, 1)
m.note(gong, 60, 7.46, 4, vel=0.5, pan=0.1, hall=0.6, rel=2.5, human=0)
m.note(vlnT, 75, 7.5, 1.2, vel=0.3, pan=-0.3, hall=0.6, att=0.1, rel=0.7, shape=DOWN)

# ── 8.3–12.7 s: ISLAND theme, four identical islands, one stone road ────────
for t, ns, v in [(8.36, [50, 74], 0.5), (8.92, [69], 0.36), (9.42, [77], 0.46), (9.95, [76], 0.36), (10.5, [46, 70], 0.46), (11.05, [65], 0.34), (11.55, [74], 0.42), (12.05, [72], 0.36)]:
    for n in ns:
        m.note(pno, n, t, 2.6, vel=v, pan=-0.12, hall=0.5, rel=1.4)
strings([38, 50, 57, 64], 8.4, 2.1, 0.36, SOFT, att=0.7, rel=1.0)
strings([34, 53, 57, 62], 10.5, 2.3, 0.36, SOFT, att=0.6, rel=1.0)
m.note(cl, 69, 9.4, 1.1, vel=0.4, pan=0.18, hall=0.55, att=0.2, rel=0.6, shape=SWELL)
m.note(cl, 65, 11.1, 1.4, vel=0.4, pan=0.18, hall=0.55, att=0.2, rel=0.7, shape=SWELL)

# ── 12.7–15.1 s: the tide falls ─────────────────────────────────────────────
for ins, n, pan in [(vcT, 43, 0.3), (vlaT, 58, 0.1), (vlnT, 67, -0.35), (vlnT, 74, -0.3)]:
    m.note(ins, n, 12.75, 1.75, vel=0.5, pan=pan, hall=0.5, att=0.6, rel=0.5, shape=UP)
for i, n in enumerate([86, 82, 79, 74, 70, 67, 62, 58, 55, 50, 46, 43]):
    m.note(harp, n, 13.78 + i * 0.058, 2.2, vel=0.5 - i * 0.012, pan=-0.5 + i * 0.05, hall=0.5, rel=1.3)
swell_to(14.5, 1.6, -2)
low_hit(14.5, 0.6)
m.note(tuba, 26, 14.5, 1.6, vel=0.5, pan=0.2, hall=0.5, att=0.05, rel=1.0, shape=DOWN)

# ── 15.1–18.7 s: THE DEAD walk, then we outrun them ─────────────────────────
pat = [38, 38, 39, 38, 38, 41, 39, 38]
for i in range(28):
    t, v = 15.1 + i * 0.125 * (2 if i < 8 else 1) + (0 if i < 8 else 1.0), 0
    if t > 18.62:
        break
    v = 0.28 + 0.55 * (t - 15.1) / 3.5
    m.note(vcS, pat[i % 8], t, 0.3, vel=v, pan=0.3, hall=0.35, rel=0.2, human=0.006)
    m.note(cb, pat[i % 8], t, 0.12, vel=v, pan=0.4, hall=0.3, rel=0.1, att=0.01, human=0.006, gain=-4)
    if t > 16.9:
        m.note(vlaS, pat[i % 8] + 24, t, 0.25, vel=v, pan=0.08, hall=0.4, rel=0.2, human=0.006)
        m.note(vlnS, [74, 74, 75, 74, 74, 77, 75, 74][i % 8], t, 0.25, vel=v * 0.9, pan=-0.35, hall=0.4, rel=0.2, human=0.006)
for t, v in [(15.1, 0.35), (15.35, 0.22), (16.1, 0.42), (16.35, 0.28), (17.1, 0.6), (17.35, 0.4), (17.6, 0.62), (17.85, 0.45), (18.1, 0.72), (18.35, 0.6), (18.5, 0.7)]:
    m.note(giant, 60, t, 1.6, vel=v, pan=-0.05, hall=0.4, rel=0.8, human=0.004)
for t, n in [(15.6, 38), (16.9, 39)]:
    m.note(tbn, n, t, 1.2, vel=0.55, pan=0.3, hall=0.5, att=0.12, rel=0.5, shape=UP, voices=2)
m.chord(horn, [50, 57], 17.1, 1.55, vel=0.65, pan=-0.25, hall=0.5, att=0.15, rel=0.4, shape=UP, voices=2)
swell_to(18.7, 1.8, 0)

# ── 18.7–22.7 s: the square, one job, 120 DAYS ──────────────────────────────
low_hit(18.7, 0.62)
strings([34, 46, 53, 62, 65, 70], 18.7, 1.9, 0.6, [(0, 1), (1, 0.6)], att=0.08, rel=0.9)
strings([41, 48, 57, 60, 69], 20.55, 1.0, 0.55, SOFT, att=0.2, rel=0.6)
strings([36, 48, 55, 64, 67], 21.5, 1.2, 0.55, SOFT, att=0.15, rel=0.9)
for t, n, d in [(18.75, 77, 1.1), (19.8, 76, 0.5), (20.3, 74, 0.5), (20.77, 72, 0.9), (21.57, 76, 1.2)]:
    m.note(vln, n, t, d, vel=0.55, pan=-0.35, hall=0.5, att=0.09, rel=0.6)
for t, n, d in [(18.75, 58, 1.6), (20.4, 57, 1.1), (21.55, 60, 1.2)]:
    m.note(horn, n, t, d, vel=0.45, pan=-0.22, hall=0.55, att=0.1, rel=0.7, voices=2)
for t, ns, v in [(s(1246), [41, 48, 53], 0.8), (s(1294), [36, 48, 55], 0.65)]:
    low_hit(t, v, 0)
    m.chord(tbn, ns, t, 0.8, vel=v, pan=0.28, hall=0.5, att=0.02, rel=0.7, shape=DOWN)

# ── 22.6–25 s: a carrier, a promise ─────────────────────────────────────────
strings([41, 53, 60, 65], 22.7, 2.5, 0.42, SOFT, att=0.6, rel=0.9)
for n, t in [(53, 22.8), (60, 23.05), (65, 23.35), (69, 23.8)]:
    m.note(horn, n, t, 25.0 - t, vel=0.5, pan=-0.25, hall=0.6, att=0.14, rel=0.9, voices=2, shape=[(0, 0.5), (0.5, 0.9), (1, 0.35)])
m.note(vlnT, 84, 23.0, 1.9, vel=0.25, pan=-0.4, hall=0.65, att=0.8, rel=0.8, shape=SWELL)

# ── 25–28.2 s: three rules, then the dive ───────────────────────────────────
for i in range(22):
    t = 25.1 + i * 0.125
    m.note(vcP if i % 4 == 0 else vlaS, [38, 62, 69, 65][i % 4], t, 0.4, vel=0.3 + 0.012 * i, pan=0.25 - 0.1 * (i % 3), hall=0.4, rel=0.3, human=0.006)
for f, ns, ins, pan in [(1584, [50, 57, 62], horn, -0.25), (1599, [46, 53, 58], tbn, 0.28), (1614, [38, 45], tbn, 0.3)]:
    m.note(bd, 60, s(f), 2, vel=0.5 + (f - 1584) / 120, hall=0.45, rel=1.2, human=0)
    m.chord(ins, ns, s(f), 0.9, vel=0.65, pan=pan, hall=0.55, att=0.02, rel=0.8, shape=DOWN, voices=2)
m.note(tuba, 26, s(1614), 1.2, vel=0.65, pan=0.2, hall=0.5, att=0.02, rel=0.9, shape=DOWN)
for ins, n, pan in [(vlaT, 57, 0.1), (vlnT, 69, -0.35), (vlnT, 74, -0.3)]:
    m.note(ins, n, 27.1, 1.15, vel=0.5, pan=pan, hall=0.5, att=0.4, rel=0.3, shape=UP)
swell_to(28.3, 1.5, -2)
m.note(bd, 60, 28.3, 2.5, vel=0.45, hall=0.5, rel=1.4, human=0)

# ── 28.3–33.3 s: the council ────────────────────────────────────────────────
strings([38, 57, 62], 28.3, 2.6, 0.3, SOFT, att=0.5, rel=0.9)
for i, n in enumerate([62, 64, 65, 67, 69, 72, 74]):  # seven votes, seven plucked notes
    t = s(1756 + i * 9) + 0.04
    m.note(vlnP, n, t, 0.6, vel=0.6, pan=-0.4 + i * 0.13, hall=0.45, rel=0.4, human=0.003)
    m.note(harp, n, t, 1.4, vel=0.42, pan=-0.4 + i * 0.13, hall=0.5, rel=0.9, human=0.003)
strings([46, 53, 58, 65], 30.75, 1.5, 0.42, SWELL, att=0.4, rel=0.7)
m.note(fl, 77, 30.9, 1.2, vel=0.4, pan=0.15, hall=0.6, att=0.15, rel=0.6, shape=SWELL)
for ins, n, pan in [(vcT, 45, 0.3), (vlaT, 57, 0.1), (vlnT, 70, -0.35)]:
    m.note(ins, n, 32.3, 1.9, vel=0.5, pan=pan, hall=0.4, att=0.5, rel=0.2, shape=[(0, 0.2), (0.5, 1), (1, 1)])
for t in [32.3, 32.63, 32.96, 33.2]:
    m.note(giant, 60, t, 1.0, vel=0.35, hall=0.35, rel=0.5, human=0.003)

first = m.out()
# the council switches Juniper off: the whole orchestra runs down like a stopped tape
A, L = int(s(1998) * SR), int(0.62 * SR)
sp = np.cumsum((1 - np.linspace(0, 1, L)) ** 1.4)
for c in (0, 1):
    src = first[A - 10 : A + L + 10, c].copy()
    first[A : A + L, c] = np.interp(sp + 10, np.arange(len(src)), src) * np.linspace(1, 0, L) ** 0.5
first[A + L :] = 0

# ── 34.2–39.3 s: power returns; Juniper's diary ─────────────────────────────
m = Stage(DUR, 5)
strings([38, 50, 57, 62], s(2049), 2.4, 0.4, [(0, 0.1), (0.35, 0.9), (1, 0.45)], att=0.25, rel=1.0)
swell_to(s(2060), 0.8, -7)
for t, ns, v in [(35.0, [62], 0.34), (35.45, [64], 0.32), (35.9, [65], 0.36), (36.5, [46, 69], 0.42), (37.45, [65], 0.32), (38.0, [43, 70], 0.4), (38.6, [69], 0.36), (39.15, [41, 65], 0.36)]:
    for n in ns:
        m.note(pno, n, t, 2.8, vel=v, pan=-0.1, hall=0.55, rel=1.5)
strings([46, 53, 62], 36.45, 1.7, 0.36, SOFT, att=0.6, rel=0.9)
strings([43, 50, 58, 65], 38.0, 1.4, 0.36, SOFT, att=0.5, rel=0.9)
strings([41, 53, 57, 64], 39.1, 2.6, 0.36, SOFT, att=0.5, rel=1.2)
for t, n, d in [(36.5, 57, 1.5), (38.05, 58, 1.0), (39.0, 57, 2.0)]:
    m.note(vc, n, t, d, vel=0.5, pan=0.28, hall=0.5, att=0.12, rel=0.7)
second = m.out()
music = highpass(first + second, 30)
music = ride(music * db(-20 - lufs(music[: int(END * SR)])), -22)
music = compress(music * db(-14 - lufs(music[: int(END * SR)])), -16, 1.8, 0.03, 0.3)

# ── real recorded effects: few, deep, always behind the voice ───────────────
x = Stage(DUR, 9)
cut = lambda n: load(os.path.join(FX, n + ".mp3"))


def bed(n, t0, t1, g, off=0.0, fi=0.8, fo=0.8, lp=None, hp=None, pan=0.0, hall=0.12, speed=1.0):
    y = cut(n)[int(off * SR) :]
    k = int((t1 - t0) * SR)
    y = y[np.minimum((np.arange(k) * speed).astype(int), len(y) - 1)]
    y = lowpass(y, lp) if lp else y
    y = highpass(y, hp) if hp else y
    y = y * db(-30 - lufs(y))
    e = np.minimum(1, np.minimum(np.arange(k) / (fi * SR), np.arange(k)[::-1] / (fo * SR)))
    x.put(y * e[:, None].astype(np.float32), t0, db(g), pan, hall)


def shot(n, t, g, off=0.0, d=3.0, lp=None, hp=None, pan=0.0, hall=0.3, speed=1.0, fo=0.4, peak=True):
    y = cut(n)[int(off * SR) :]
    k = min(int(d * SR), int(len(y) / speed) - 1)
    y = np.stack([np.interp(np.arange(k) * speed, np.arange(len(y)), y[:, c]) for c in (0, 1)], axis=1).astype(np.float32)
    y = lowpass(y, lp) if lp else y
    y = highpass(y, hp) if hp else y
    if peak:
        i = int(np.argmax(follow(y, 0.001, 0.05)))
        if i / SR < 1.2:
            t -= i / SR
    w = int(fo * SR)
    y[-w:] *= np.linspace(1, 0, w)[:, None]
    y = y / (np.abs(y).max() + 1e-9)
    x.put(y, t, db(g), pan, hall)


bed("2570", 0, 5.8, -1, off=12, lp=5000, fo=1.5)  # surf at the foot of the cliff
bed("2443", 0, 6.5, -6, off=8, lp=3000, hp=120, pan=-0.3, fo=2)  # wind in the rigging
bed("1046", 4.5, 18.4, 0, off=20, lp=6000, fi=1.5, fo=1.2)  # open water
bed("0987", 6.2, 9.2, -5, off=4, lp=3500, fi=1.2, fo=1.4, pan=0.3)  # the city burning
bed("0266", 12.9, 16.2, 3, off=6, lp=4500, fi=0.7, fo=1.6)  # the sea drawing back
for t, o in [(15.3, 0), (15.75, 12), (16.1, 25)]:
    bed("3202", t, 18.0, -4, off=o, lp=2600, fi=0.6, fo=1.0, pan=(o - 12) / 25, speed=0.72)  # many feet on stone
bed("3346", 18.6, 22.9, -5, off=30, lp=1500, fi=0.8, fo=1.2, hall=0.35)  # people in the square
bed("1046", 22.4, 28.4, -3, off=60, lp=4500, fi=1.0, fo=0.5)
bed("2443", 28.2, DUR - 0.2, -7, off=40, lp=600, fi=0.4, fo=1.0)  # wind outside the glass
bed("0467", 28.5, s(1998), -9, off=0.3, lp=900, fi=0.6, fo=0.02)  # hum of the great lamp
for f, g, p in [(19, -17, 0.15), (41, -23, -0.1), (59, -25, 0.3)]:
    shot("3061", s(f), g, d=1.2, lp=2600, pan=p, hall=0.6)  # lamps thrown on, near to far
shot("2106", 6.95, -15, d=2.2, lp=2400, pan=-0.35, hall=0.5, speed=0.82, peak=False)
shot("2108", 7.4, -14, d=2.4, lp=2600, pan=0.3, hall=0.5, speed=0.8, peak=False)
shot("2107", 15.5, -19, d=2.6, lp=1800, pan=0.4, hall=0.6, speed=0.78, peak=False)
shot("2109", 16.6, -19, d=2.4, lp=1800, pan=-0.4, hall=0.6, speed=0.8, peak=False)
shot("0572", 18.2, -18, d=1.6, lp=2200, hall=0.4, speed=0.7)
shot("3507", 23.15, -25, d=3.4, lp=900, pan=0.25, hall=0.8, speed=0.9, peak=False)  # the carrier, far away
shot("0572", 28.05, -18, d=1.6, lp=2400, hall=0.4, speed=0.75)
shot("1092", s(1998), -9, d=1.4, lp=5200, hall=0.4)  # OFF
shot("3062", s(2046), -12, d=1.4, lp=4200, hall=0.45)  # ON
shot("3233", 36.75, -21, d=2.2, lp=5000, pan=0.25, hall=0.25, peak=False)  # writing
fx = x.out(0.9)

# ── voice first ─────────────────────────────────────────────────────────────
v = load(VOICE)[:, 0][: int(DUR * SR)]
v = np.pad(v, (0, int(DUR * SR) - len(v)))
v = highpass(v, 75)
v = v + 0.16 * band(v, 2600, 5200)
v = compress(v * db(-18 - lufs(v[: int(END * SR)])), -20, 2.6, 0.004, 0.11)
v = (v * db(-14.6 - lufs(v[: int(END * SR)]))).astype(np.float32)

words = [w for w in json.load(open(TL))["words"] if w["startFrame"] < 2356]
talk = np.zeros(int(DUR * 1000))
for w in words:
    talk[max(0, int(w["startFrame"] / 60 * 1000) - 90) : int(w["endFrame"] / 60 * 1000) + 110] = 1
e, d = 0.0, np.zeros(len(talk))
for i, q in enumerate(talk):
    e += (q - e) * (1 / 70 if q > e else 1 / 420)
    d[i] = e
d = np.interp(np.arange(len(v)) / 48, np.arange(len(d)), d).astype(np.float32)[:, None]

hush = np.ones((len(v), 1), np.float32)
mus = music * db(-7.6)  # level in the pauses
mid = band(mus, 900, 5200).astype(np.float32)
mus = (mus - mid * d * 0.55) * db(-7.0 * d)
eff = fx * db(2.5) * db(-7.0 * d)
eff = compress(eff, -24, 3, 0.002, 0.15)
bus = np.stack([v, v], axis=1) * 0.98 + mus + eff
bus = limit(bus, -1.2)
n = int(round(END * SR))
fade = np.ones(n, np.float32)
fade[-int(0.18 * SR) :] = np.linspace(1, 0, int(0.18 * SR))
sf.write(f"{OUT}/mix-p1.flac", (bus[:n] * fade[:, None]).astype(np.float32), SR, subtype="PCM_16")
sf.write(f"{OUT}/score-p1.flac", limit(music[:n] * db(-1)), SR, subtype="PCM_16")
sf.write(f"{OUT}/effects-p1.flac", limit(fx[:n] * db(12)), SR, subtype="PCM_16")

# ── is the harmony what was written? strongest notes per passage (score only) ──
NN = ["C", "C#", "D", "Eb", "E", "F", "F#", "G", "Ab", "A", "Bb", "B"]
for a, b, want in [(1.6, 3.4, "Dm"), (3.7, 5.1, "Bb"), (6.4, 7.4, "D/Eb cluster"), (8.5, 10.3, "Dm9"), (10.6, 12.4, "Bbmaj7"), (15.2, 18.4, "D pedal"), (18.8, 20.4, "Bb"), (22.9, 24.9, "F"), (30.8, 32.0, "Bb"), (36.6, 37.9, "Bb"), (38.1, 39.0, "Gm7")]:
    seg = music[int(a * SR) : int(b * SR)].mean(axis=1)
    sp = np.abs(np.fft.rfft(seg * np.hanning(len(seg)))) ** 2
    fr = np.fft.rfftfreq(len(seg), 1 / SR)
    ch = np.zeros(12)
    k = (fr > 50) & (fr < 1800)
    mm = 69 + 12 * np.log2(fr[k] / 440)
    near = np.abs(mm - np.round(mm)) < 0.3
    np.add.at(ch, np.round(mm[near]).astype(int) % 12, sp[k][near])
    o = np.argsort(-ch)[:5]
    print(f"  {a:5.1f}s written {want:13} heard " + " ".join(f"{NN[i]}:{ch[i]/ch.sum()*100:.0f}%" for i in o) + f"  off-pitch {sp[k][~near].sum()/sp[k].sum()*100:.0f}%")

# ── measure, do not guess ───────────────────────────────────────────────────
W = int(0.4 * SR)
R = lambda y: np.array([20 * np.log10(np.sqrt((y[i : i + W] ** 2).mean()) + 1e-9) for i in range(0, n - W, W)])
on = np.array([d[i : i + W].mean() > 0.9 for i in range(0, n - W, W)])
V, MU, E = R(np.stack([v, v], axis=1)), R(mus), R(eff)
print(f"voice {lufs(v[:n]):.1f} LUFS, mix {lufs(bus[:n]):.1f} LUFS, peak {20*np.log10(np.abs(bus[:n]).max()):.1f} dB")
print(f"while speaking: voice over music median {np.median((V-MU)[on]):.1f} dB, worst 5% {np.percentile((V-MU)[on],5):.1f}; over effects median {np.median((V-E)[on]):.1f}, worst 5% {np.percentile((V-E)[on],5):.1f}")
print("per 2 s  voice / music / effects (dB):")
for k in range(0, len(V), 5):
    print(f"  {k*0.4:5.1f}s {V[k:k+5].mean():6.1f} {MU[k:k+5].mean():6.1f} {E[k:k+5].mean():6.1f}")
