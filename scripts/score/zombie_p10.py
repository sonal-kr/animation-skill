"""Zombie Island, Part 10 (frames 23392 to 25948): Cinder's waterline, then turn three and its three walls.
New: THE LINE (one held fifth in the high strings that everything else must stay under), BUILDERS (one march in three costumes: LEDGER in G minor with coins, CINDER in D with stones, JUNIPER in F with a ferry).
Returns: THE GAME, huge-win chimes, CINDER's low brass for the diary."""
from film import DOWN, FLAT, SOFT, SWELL, UP, Film

F = Film(23392, 2556)
s, n, c, st = F.s, F.n, F.c, F.strings


def spin(a, b, top):
    t, g, i = a, 0.055, 0
    while t < b - 0.28:
        n("vlnS" if i % 2 else "vlaS", top - (i % 5), t, 0.12, 0.3, hall=0.4, rel=0.1, human=0.002)
        t, g, i = t + g, g * 1.17, i + 1


def low(t0, notes, v=0.5):
    for d, q in notes:
        n("tbn", q, t0, d * 0.96, v, hall=0.55, att=0.08, rel=0.6, shape=SOFT, voices=2)
        n("cb", q - 12 if q >= 41 else q, t0, d, v * 0.8, hall=0.45, att=0.1, rel=0.6, shape=SOFT)
        t0 += d


def march(a, b, bass, chord, beat=0.268, v=0.42):
    i, t = 0, a
    while t < b:
        n("cbP" if i % 2 == 0 else "vcP", bass[i % len(bass)], t, beat * 1.3, v if i % 2 == 0 else v * 0.8, hall=0.35, rel=0.22, human=0.004)
        n("vcS", bass[(i + 1) % len(bass)] + (12 if bass[(i + 1) % len(bass)] < 45 else 0), t + beat / 2, 0.13, v * 0.7, hall=0.38, rel=0.1, human=0.004)
        if i % 2:
            c("vlaP", chord, t, 0.25, v * 0.65, hall=0.4, rel=0.18, human=0.004)
        i, t = i + 1, t + beat


def huge(f, base):
    for i, q in enumerate([base, base + 4, base + 7, base + 12]):
        n("glock", q, s(f) + i * 0.05, 1.7, 0.3, hall=0.65, rel=1.0, human=0)
        n("harp", q - 12, s(f) + i * 0.05, 1.4, 0.42, hall=0.5, rel=0.9, human=0)


# ── and Cinder? ─────────────────────────────────────────────────────────────
st([41, 53, 60], 0, 0.3, 0.2, DOWN, att=0.04, rel=0.4)
F.swell(s(23402), 0.3, -8)
low(s(23420), [(0.7, 38), (0.5, 39), (0.9, 38)], 0.46)
for q in (81, 88):  # THE LINE
    n("vln", q, s(23470), 2.6, 0.24, hall=0.6, att=0.7, rel=0.8, shape=SOFT, voices=1)
for a, q in [("vlnT", 81), ("vlnT", 88)]:
    n(a, q, s(23640), 1.6, 0.18, hall=0.6, att=0.4, rel=0.4, shape=SOFT)
for i in range(8):  # two days pass
    n("harp", [62, 69, 74, 81, 62, 69, 74, 81][i], s(23556 + i * 12.5), 1.2, 0.34, hall=0.5, rel=0.8, human=0.003)
    n("vcP", [38, 45, 50, 45][i % 4], s(23556 + i * 12.5), 0.4, 0.36, hall=0.4, rel=0.25, human=0.003)
n("glock", 86, s(23694), 1.0, 0.24, hall=0.6, rel=0.7, human=0.002)
spin(s(23692), s(23762), 72)
n("timp", 45, s(23763), 1.2, 0.5, hall=0.45, rel=0.8, human=0)
c("bsn", [45, 51], s(23764), 0.6, 0.44, hall=0.45, att=0.03, rel=0.45, shape=DOWN)
for i, q in enumerate([57, 58]):  # two ticks short
    n("vlnP", q + 12, s(23780) + i * 0.2, 0.35, 0.4, hall=0.45, rel=0.25, human=0)
c("horn", [53, 58], s(23852), 0.6, 0.4, hall=0.6, att=0.05, rel=0.5, shape=DOWN)
F.hit(s(23951), 0.72, 0, 38)
c("tbn", [38, 45, 50], s(23952), 1.0, 0.64, hall=0.55, att=0.03, rel=0.7, shape=DOWN, voices=2)
for a, q in [("vlnT", 81), ("vlnT", 88), ("vlaT", 69), ("vcT", 50)]:
    n(a, q, s(23952), 1.6, 0.34, hall=0.55, att=0.1, rel=0.6, shape=DOWN)
for i in range(5):  # five anchors
    n("vcP", [50, 48, 45, 43, 38][i], s(24066 + i * 8), 0.6, 0.42, hall=0.45, rel=0.4, human=0)
    n("bd", 60, s(24066 + i * 8), 0.7, 0.2, hall=0.45, rel=0.4, human=0)
st([38, 45, 50], s(24108), 1.4, 0.26, SOFT, att=0.4, rel=0.7)
# the diary
low(s(24224), [(0.8, 38), (0.8, 39), (1.1, 38), (0.7, 41), (1.2, 38)], 0.34)
for q in (81, 88):
    n("vln", q, s(24232), 4.1, 0.2, hall=0.6, att=0.8, rel=0.9, shape=SOFT, voices=1)
for f, q in [(24289, 74), (24342, 75), (24392, 74), (24418, 77), (24470, 74)]:
    n("harp", q, s(f), 1.5, 0.3, hall=0.55, rel=1.0)
F.swell(s(24530), 0.6, -6)

# ── turn three ──────────────────────────────────────────────────────────────
F.hit(s(24562), 0.56, -1, 43)
c("horn", [55, 62, 67], s(24563), 0.7, 0.5, hall=0.55, att=0.03, rel=0.5, shape=DOWN, voices=2)
march(s(24596), s(24650), [43, 50, 46, 50], [58, 62])
F.swell(s(24660), 0.35, -8)

# ── BUILDERS I: LEDGER ──────────────────────────────────────────────────────
march(s(24672), s(24868), [43, 50, 46, 50, 42, 50, 45, 50], [58, 62])
for i, q in {0: 67, 2: 70, 3: 69, 5: 67, 6: 74, 8: 72, 10: 70, 11: 69}.items():
    n("bsnS", q - 12, s(24672) + i * 0.268, 0.3, 0.46, hall=0.4, rel=0.18, human=0.005)
    n("clS", q, s(24672) + i * 0.268, 0.26, 0.34, hall=0.45, rel=0.18, human=0.005)
for i in range(10):  # every plate costs two coins
    for k in (0, 1):
        n("glock", 91 + [0, 2, 3, 7, 5][i % 5] + k * 3, s(24744 + i * 9 + k * 5), 0.7, 0.2, hall=0.55, rel=0.4, human=0)
n("glock", 86, s(24884), 1.0, 0.24, hall=0.6, rel=0.7, human=0.002)
spin(s(24882), s(24947), 74)
huge(24948, 79)
for i in range(10):
    f = [25000, 25004, 25009, 25013, 25018, 25022, 25027, 25031, 25036, 25040][i]
    n("giant", 60, s(f), 0.6, 0.34 + 0.02 * i, hall=0.4, rel=0.35, human=0)
F.hit(s(24996), 0.7, 0, 43)
n("anvil", 60, s(25044), 1.2, 0.5, hall=0.5, rel=0.7, human=0)
F.hit(s(25044), 0.85, 1, 43)
c("tbn", [43, 50, 55], s(25045), 1.2, 0.7, hall=0.55, att=0.02, rel=0.8, shape=DOWN, voices=2)
c("horn", [59, 62, 67], s(25045), 1.2, 0.62, hall=0.55, att=0.02, rel=0.8, shape=DOWN, voices=2)
st([43, 55, 62, 67, 71], s(25045), 1.4, 0.46, DOWN, att=0.04, rel=0.9)

# ── BUILDERS II: CINDER ─────────────────────────────────────────────────────
n("giant", 60, s(25197), 0.8, 0.5, hall=0.4, rel=0.4, human=0)
march(s(25206), s(25336), [38, 45, 39, 45, 38, 46, 41, 45], [57, 62], 0.268, 0.46)
for i, q in {0: 50, 2: 51, 4: 50, 6: 53}.items():
    n("horn", q, s(25206) + i * 0.268, 0.4, 0.46, hall=0.55, att=0.04, rel=0.3, shape=FLAT)
n("glock", 86, s(25342), 1.0, 0.24, hall=0.6, rel=0.7, human=0.002)
spin(s(25342), s(25403), 74)
huge(25404, 74)
for i in range(8):
    n("giant", 60, s(25450 + i * 6), 0.5, 0.3 + 0.03 * i, hall=0.4, rel=0.3, human=0)
F.hit(s(25500), 0.8, 0, 38)
c("tbn", [38, 45, 50], s(25501), 0.6, 0.66, hall=0.55, att=0.02, rel=0.5, shape=DOWN, voices=2)
c("horn", [57, 62, 66], s(25501), 0.6, 0.56, hall=0.55, att=0.02, rel=0.5, shape=DOWN, voices=2)

# ── BUILDERS III: JUNIPER ───────────────────────────────────────────────────
march(s(25532), s(25722), [41, 48, 45, 48, 43, 50, 46, 48], [57, 60], 0.268, 0.4)
for i, (q, d) in {0: (65, 0.26), 1: (67, 0.26), 2: (69, 0.5), 4: (72, 0.5), 6: (70, 0.26), 7: (69, 0.26), 8: (67, 0.5), 10: (72, 0.6)}.items():
    n("cl", q, s(25532) + i * 0.268, d, 0.42, hall=0.5, att=0.04, rel=0.25, shape=FLAT)
    n("vln", q + 12, s(25532) + i * 0.268, d, 0.26, hall=0.5, att=0.08, rel=0.3, shape=SOFT, voices=1)
n("glock", 86, s(25744), 1.0, 0.24, hall=0.6, rel=0.7, human=0.002)
spin(s(25742), s(25811), 72)
st([41, 53, 60, 64, 67], s(25812), 0.9, 0.34, DOWN, att=0.04, rel=0.4)
for f, q in [(25874, 84), (25880, 89)]:
    n("glock", q, s(f), 1.4, 0.34, hall=0.65, rel=0.9, human=0)
F.hit(s(25888), 0.75, 0, 45)
c("tbn", [41, 48, 53], s(25889), 0.75, 0.6, hall=0.55, att=0.02, rel=0.5, shape=DOWN, voices=2)
c("horn", [57, 60, 69], s(25889), 0.75, 0.56, hall=0.55, att=0.02, rel=0.5, shape=DOWN, voices=2)
st([41, 53, 60, 65, 69], s(25889), 0.8, 0.44, DOWN, att=0.04, rel=0.5)

# ── real recorded effects ───────────────────────────────────────────────────
F.shot("0013", s(23398), -17, off=1.2, d=1.2, lp=4200, hall=0.3, peak=False)
F.bed("1046", s(23402), s(24536), -6, off=15, lp=4200, fi=0.3, fo=0.4)
F.bed("2443", s(23402), s(24536), -11, off=3, lp=1000, hp=70, fi=0.3, fo=0.4, hall=0.2)
F.bed("3545", s(23420), s(24200), -20, off=3, lp=2600, hp=150, fi=0.8, fo=0.8, hall=0.35)
F.bed("2118", s(23480), s(24180), -23, off=1, lp=3000, fi=0.6, fo=0.5)
F.bed("3346", s(23838), s(23910), -11, off=40, lp=2200, fi=0.3, fo=0.4, hall=0.3)
F.shot("1092", s(23946), -15, d=0.8, lp=4000, hall=0.4)
F.bed("2118", s(23950), s(24160), -15, off=2, lp=3600, fi=0.2, fo=0.5)
for i in range(5):
    F.shot("1519", s(24066 + i * 8), -18 - (i % 2) * 2, d=1.1, lp=3400, pan=-0.3 + 0.15 * i, hall=0.35, speed=1.15)
F.bed("0792", s(24046), s(24120), -13, off=0.3, lp=3000, fi=0.1, fo=0.4, hall=0.3)
F.shot("1771", s(24561), -18, d=0.9, lp=1500, hall=0.4, speed=0.7)
F.bed("2443", s(24660), s(25197), -10, off=26, lp=1300, hp=80, fi=0.3, fo=0.2)
for i in range(10):
    for k in (0, 1):
        F.shot("0583" if False else "0581", s(24744 + i * 9 + k * 5), -25, off=0.1, d=0.3, hp=900, pan=-0.4 + 0.09 * i, hall=0.3)
for i, f in enumerate([25000, 25004, 25009, 25013, 25018, 25022, 25027, 25031, 25036, 25040]):
    F.shot("1771", s(f), -16, d=0.9, lp=1600, pan=(-1) ** i * (0.1 + 0.05 * i), hall=0.4, speed=0.65)
F.shot("1092", s(25064), -21, d=0.6, lp=3600, hall=0.4)
F.shot("2358", s(25194), -13, d=0.7, lp=2400, hall=0.4, peak=False)
F.bed("2443", s(25197), s(25525), -11, off=12, lp=1300, hp=80, fi=0.2, fo=0.2)
F.bed("0857" if False else "2118", s(25200), s(25520), -18, off=3, lp=700, fi=0.3, fo=0.3)
for i in range(14):
    F.shot("1022", s(25212 + i * 10), -21, off=0.3 + (i % 4) * 0.4, d=0.5, lp=1800, pan=-0.2 + 0.04 * i, hall=0.3, peak=False)
F.shot("1022", s(25448), -10, d=1.6, lp=2600, hall=0.4, peak=False)
F.shot("1771", s(25500), -13, d=1.0, lp=900, hall=0.4, speed=0.5)
F.bed("2443", s(25525), F.dur - 0.2, -11, off=36, lp=1300, hp=80, fi=0.2, fo=0.8)
F.bed("3202", s(25530), s(25724), -12, off=9, lp=1700, fi=0.2, fo=0.3, speed=0.8)
F.bed("1845", s(25530), s(25724), -10, off=0.2, lp=900, fi=0.2, fo=0.3, speed=0.5, hall=0.3)
F.shot("2358", s(25872), -11, d=0.8, lp=1800, hall=0.4, peak=False, speed=0.6)
F.shot("1771", s(25888), -9, d=1.4, lp=1300, hall=0.5, speed=0.5)
F.shot("3507", s(25904), -21, d=1.4, lp=1100, hall=0.5, peak=False)

F.finish("p10", check=[(s(23480), s(23540), "D A E"), (s(23955), s(24030), "D A"), (s(24240), s(24480), "D Eb A E"), (s(24680), s(24740), "Gm"), (s(25050), s(25120), "G"), (s(25210), s(25330), "Dm"), (s(25540), s(25700), "F"), (s(25892), s(25930), "F")], level=-8.0, fxlevel=6.4)
