"""Zombie Island, Part 8 (frames 18240 to 21096): the first horde, the boats, Samoa 1918.
New: SEVEN YESES (JUNIPER's D E F A goes on climbing, one note per container), THE TALLY (seventy-three quick strokes, twice), PLEADING (a solo cello line under the people's oboe).
Returns: THE DEAD as a slow march, THE WALL, THE REAL ROAD in G major for Samoa, falling into E minor when the ship comes in."""
from film import DOWN, FLAT, SOFT, SWELL, UP, Film

F = Film(18240, 2856)
s, n, c, st = F.s, F.n, F.c, F.strings


def clock(a, b, root, v=0.32):
    i, t = 0, a
    while t < b:
        k = (t - a) / max(0.1, b - a)
        n("vcP" if i % 2 else "cbP", root + [0, 7, 0, 7][i % 4], t, 0.3, v + 0.1 * k, hall=0.35, rel=0.2, human=0.003)
        n("vlaP", root + [24, 19, 27, 19][i % 4], t + 0.11, 0.25, (v - 0.08) + 0.1 * k, hall=0.4, rel=0.2, human=0.003)
        i, t = i + 1, t + 0.22


def spin(a, b, top):
    t, g, i = a, 0.055, 0
    while t < b - 0.28:
        n("vlnS" if i % 2 else "vlaS", top - (i % 5), t, 0.12, 0.3, hall=0.4, rel=0.1, human=0.002)
        t, g, i = t + g, g * 1.17, i + 1


# ── away from Cinder's road ─────────────────────────────────────────────────
st([38, 45, 50], 0, 1.3, 0.3, SOFT, att=0.2, rel=0.7)
n("horn", 57, s(18259), 1.0, 0.36, hall=0.6, att=0.1, rel=0.7, shape=SOFT)
F.swell(s(18330), 1.2, -6)
# ── three roads under the moon: the dead as a march ─────────────────────────
for i in range(17):
    t = s(18350) + i * 0.36
    n("cbP", [38, 38, 39, 38][i % 4], t, 0.5, 0.42 + 0.01 * i, hall=0.45, rel=0.35, human=0.004)
    n("bd", 60, t, 0.9, 0.2 + 0.012 * i, hall=0.45, rel=0.5, human=0)
    if i % 2:
        n("vcS", 50 + (i // 2) % 2, t, 0.16, 0.34, hall=0.45, rel=0.15, human=0.004)
        n("vlaS", 62 + (i // 2) % 2, t + 0.18, 0.14, 0.28, hall=0.45, rel=0.13, human=0.004)
for a, q in [("vlnT", 74), ("vlnT", 81)]:
    n(a, q, s(18400), 4.2, 0.2, hall=0.6, att=1.2, rel=0.9, shape=SOFT)
for f, q in [(18463, 50), (18515, 51), (18607, 50), (18628, 53), (18647, 57)]:
    n("horn", q, s(f), 0.62, 0.44, hall=0.6, att=0.04, rel=0.5, shape=DOWN, voices=2)
clock(s(18692), s(18760), 38, 0.3)
n("glock", 86, s(18725), 1.2, 0.26, hall=0.6, rel=0.8, human=0.002)
spin(s(18768), s(18851), 72)
F.hit(s(18852), 0.68, 0, 38)
c("tbn", [38, 45], s(18853), 0.8, 0.56, hall=0.55, att=0.03, rel=0.6, shape=DOWN, voices=2)
F.swell(s(18905), 0.7, -5)

# ── SEVEN YESES ─────────────────────────────────────────────────────────────
for i, q in enumerate([62, 64, 65, 69, 74, 76, 77]):
    t = s(18938 + i * 24)
    n("giant", 60, t, 0.9, 0.42, hall=0.4, rel=0.5, human=0)
    n("cbP", [38, 40, 41, 45, 38, 40, 41][i], t, 0.4, 0.5, hall=0.35, rel=0.3, human=0)
    n("horn", q - 12, t, 0.36, 0.5, hall=0.55, att=0.03, rel=0.3, shape=DOWN)
    n("vln", q, t, 0.38, 0.42, hall=0.5, att=0.04, rel=0.3, shape=DOWN)
    n("harp", q + 12, t, 1.0, 0.34, hall=0.5, rel=0.6)
    for k in range(3):
        n("vcS", [50, 57, 53][k], t + 0.1 + k * 0.1, 0.1, 0.28, hall=0.4, rel=0.08, human=0.003)
F.swell(s(19107), 0.6, -4)
c("horn", [57, 60, 65], s(19107), 0.85, 0.56, hall=0.55, att=0.03, rel=0.7, shape=DOWN, voices=2)
c("tbn", [41, 48, 53], s(19107), 0.85, 0.54, hall=0.55, att=0.03, rel=0.7, shape=DOWN)
st([41, 53, 60, 65, 69], s(19107), 1.0, 0.44, DOWN, att=0.05, rel=0.7)

# ── two hours ───────────────────────────────────────────────────────────────
i, t = 0, s(19178)
while t < s(19310):
    n("vlaP" if i % 2 else "vcP", [57, 50, 58, 50][i % 4], t, 0.2, 0.34, hall=0.35, rel=0.15, human=0)
    if i % 4 == 0:
        n("bd", 60, t, 0.8, 0.3 + 0.012 * i, hall=0.4, rel=0.4, human=0)
        n("cbP", 38 + (i // 8) % 2, t, 0.4, 0.46, hall=0.4, rel=0.3, human=0)
    i, t = i + 1, t + 0.18
for a, q in [("vcT", 38), ("vcT", 39), ("vlaT", 57), ("vlaT", 58)]:
    n(a, q, s(19200), 1.9, 0.34, hall=0.5, att=0.8, rel=0.3, shape=UP)
n("glock", 86, s(19289), 1.2, 0.26, hall=0.6, rel=0.8, human=0.002)
spin(s(19318), s(19399), 73)
F.hit(s(19400), 0.8, 1, 38)
c("tbn", [38, 44], s(19401), 0.8, 0.64, hall=0.55, att=0.03, rel=0.6, shape=DOWN, voices=2)
for a, q in [("vcT", 38), ("vcT", 44), ("vlaT", 62), ("vlnT", 68)]:
    n(a, q, s(19420), 1.1, 0.46, hall=0.5, att=0.3, rel=0.05, shape=UP)
# it breaks
F.hit(s(19488), 1.0, 2, 38)
n("gong", 60, s(19488), 2.4, 0.55, hall=0.6, rel=1.4, human=0)
n("anvil", 60, s(19490), 1.4, 0.6, hall=0.5, rel=0.8, human=0)
n("giant", 60, s(19550), 1.4, 0.7, hall=0.45, rel=0.8, human=0)
c("tbn", [38, 44, 51], s(19489), 1.1, 0.8, hall=0.55, att=0.02, rel=0.7, shape=DOWN, voices=2)
c("horn", [56, 62, 63], s(19489), 1.1, 0.72, hall=0.55, att=0.02, rel=0.7, shape=DOWN, voices=2)
st([38, 44, 50, 63, 68], s(19489), 1.1, 0.54, DOWN, att=0.03, rel=0.6)
# THE TALLY, twice
for a, b, up in [(19532, 19622, 0), (19660, 19734, -5)]:
    m = 24
    for i in range(m):
        t = s(a) + (s(b) - s(a)) * i / m
        n("vlaP" if i % 2 else "vlnP", [74, 73, 72, 70, 69][i % 5] + up, t, 0.1, 0.36, hall=0.35, rel=0.08, human=0.004)
        if i % 5 == 4:
            n("vcP", 45 + up, t, 0.25, 0.44, hall=0.35, rel=0.18, human=0.002)
    n("bsn", 50 + up, s(b), 0.5, 0.42, hall=0.5, att=0.03, rel=0.4, shape=DOWN)
    n("timp", 38, s(b), 0.9, 0.36, hall=0.45, rel=0.6, human=0)

# ── both hold ───────────────────────────────────────────────────────────────
F.hit(s(19791), 0.66, 0, 43)
n("anvil", 60, s(19791), 0.9, 0.46, hall=0.45, rel=0.5, human=0)
c("tbn", [43, 50, 55], s(19792), 0.5, 0.62, hall=0.5, att=0.02, rel=0.4, shape=DOWN, voices=2)
c("horn", [58, 62], s(19792), 0.5, 0.56, hall=0.5, att=0.02, rel=0.4, shape=DOWN)
F.hit(s(19859), 0.62, 0, 41)
c("horn", [57, 60, 65], s(19860), 0.8, 0.58, hall=0.55, att=0.02, rel=0.6, shape=DOWN, voices=2)
st([41, 53, 57, 65], s(19860), 0.9, 0.4, DOWN, att=0.04, rel=0.5)
for i, q in enumerate([81, 77, 74, 72, 69, 65, 62, 60]):  # the tide comes back
    n("harp", q, s(19896) + i * 0.08, 1.4, 0.32, hall=0.5, rel=0.9)

# ── sixty people ────────────────────────────────────────────────────────────
for a, ch, d in [(19950, [50, 57, 65], 1.6), (20044, [46, 53, 62, 65], 1.4), (20128, [43, 55, 58, 62], 1.5), (20218, [45, 52, 57, 61], 1.1)]:
    st(ch, s(a), d, 0.26, SOFT, att=0.35, rel=0.6)
for f, q, d in [(19958, 69, 0.4), (19984, 70, 0.3), (20004, 69, 0.6), (20045, 65, 0.6), (20094, 72, 0.35), (20116, 70, 0.35), (20140, 69, 0.8), (20221, 73, 0.4), (20246, 74, 0.8)]:
    n("ob", q, s(f), d, 0.4, hall=0.55, att=0.05, rel=0.35, shape=SOFT)
for f, q, d in [(20060, 53, 0.9), (20118, 55, 0.6), (20156, 57, 0.8), (20210, 58, 0.5), (20240, 57, 0.9)]:
    n("vc", q, s(f), d, 0.42, hall=0.5, att=0.08, rel=0.5, shape=SWELL, voices=1)

# ── 1918: THE REAL ROAD, G major ────────────────────────────────────────────
F.swell(s(20297), 0.8, -7)
for i, q in enumerate([55, 62, 67, 71, 74, 79, 83]):
    n("harp", q, s(20306) + i * 0.07, 1.8, 0.36, hall=0.5, rel=1.1)
for a, ch, d in [(20316, [43, 55, 59, 62, 67], 1.6), (20408, [48, 55, 60, 64], 1.2), (20478, [43, 50, 59, 62], 1.4), (20560, [50, 57, 62, 66], 1.3), (20644, [43, 55, 59, 67, 71], 1.7)]:
    st(ch, s(a), d, 0.3, SOFT, att=0.3, rel=0.7)
for f, q, d in [(20326, 79, 0.5), (20358, 78, 0.25), (20374, 74, 0.6), (20420, 76, 0.7), (20482, 74, 0.5), (20514, 71, 0.4), (20540, 74, 0.8), (20660, 79, 0.4), (20684, 78, 0.25), (20700, 79, 0.9)]:
    n("ob", q, s(f), d, 0.38, hall=0.55, att=0.05, rel=0.35, shape=SOFT)
for i in range(8):  # the floats swing shut
    n("vcP", [55, 59, 62, 59, 57, 62, 66, 62][i], s(20492 + i * 11), 0.3, 0.36, hall=0.4, rel=0.2, human=0.003)
n("timp", 43, s(20600), 1.2, 0.36, hall=0.45, rel=0.8, human=0)
# one ship
for a, ch, d in [(20762, [40, 52, 59, 64], 1.6), (20862, [45, 52, 57, 60], 1.3), (20944, [40, 52, 58, 64], 0.8), (20990, [40, 47, 55, 59], 1.9)]:
    st(ch, s(a), d, 0.3, SOFT, att=0.35, rel=0.7)
for f, q, d in [(20768, 71, 0.6), (20808, 70, 0.6), (20872, 69, 0.4), (20902, 67, 0.5), (20936, 66, 0.6)]:
    n("cl", q, s(f), d, 0.38, hall=0.55, att=0.06, rel=0.4, shape=SOFT)
for a, q in [("vcT", 40), ("vlaT", 58)]:
    n(a, q, s(20896), 1.0, 0.32, hall=0.5, att=0.4, rel=0.4, shape=SWELL)
for i, q in enumerate([83, 79, 76, 71, 74, 71, 67, 64, 67, 64]):  # ten lights leave
    n("glock", q, s(20990 + i * 9.4), 1.5, 0.24, hall=0.65, rel=1.0, human=0)
    n("harp", q - 12, s(20990 + i * 9.4), 1.3, 0.3, hall=0.55, rel=0.9, human=0)

# ── real recorded effects ───────────────────────────────────────────────────
F.bed("1046", 0, s(18334), -6, off=40, lp=3000, fi=0.05, fo=0.4)
F.bed("2443", 0, s(18905), -7, off=5, lp=1000, hp=70, fi=0.05, fo=0.4, hall=0.25)
F.bed("0266", s(18340), s(18900), -13, off=10, lp=1200, fi=0.8, fo=0.4, hall=0.3)
for f, k, p in [(18470, "2106", -0.4), (18540, "2109", 0.4), (18620, "2111", 0.0)]:
    F.shot(k, s(f), -25, d=1.5, lp=1200, pan=p, hall=0.6, peak=False)
F.bed("2443", s(18905), s(19768), -8, off=25, lp=1200, hp=70, fi=0.3, fo=0.3, hall=0.2)
for i in range(7):
    F.shot("1771", s(18938 + i * 24), -17, d=1.1, lp=1500, pan=[-0.1, 0.35, -0.4, 0.0, 0.35, -0.4, 0.3][i], hall=0.4, speed=0.6 + 0.03 * (i % 3))
F.bed("1771", s(19104), s(19172), -10, off=0.2, lp=900, fi=0.3, fo=0.4, hall=0.5, speed=0.6)
F.bed("3202", s(19120), s(19260), -9, off=4, lp=1500, fi=0.5, fo=0.6, speed=0.8)
for i in range(13):
    F.shot("0792", s(19232 + i * 19), -24 + i * 0.3, loud=True, d=0.5, lp=900, pan=-0.2 + 0.05 * (i % 8), hall=0.4, speed=0.7)
for f, k, p in [(19210, "2107", -0.2), (19276, "2110", 0.25), (19340, "2112", -0.1), (19440, "2108", 0.1)]:
    F.shot(k, s(f), -20, d=1.4, lp=2300, pan=p, hall=0.4, peak=False)
F.shot("2358", s(19470), -14, d=1.2, lp=2200, hall=0.4, peak=False, speed=0.7)
F.shot("1771", s(19490), -7, d=2.2, lp=1500, hall=0.5, speed=0.5)
F.shot("1771", s(19550), -6, d=2.4, lp=1300, hall=0.5, speed=0.42)
F.shot("1022", s(19496), -13, d=2.0, lp=2600, hall=0.4, peak=False)
F.bed("3202", s(19540), s(19740), -8, off=8, lp=1700, fi=0.3, fo=0.5)
F.bed("3233", s(19530), s(19622), -13, off=0.5, lp=4200, fi=0.05, fo=0.1, hall=0.3)  # chalk
F.bed("3233", s(19658), s(19736), -13, off=2.0, lp=4200, fi=0.05, fo=0.1, hall=0.3)
F.shot("1771", s(19790), -11, d=1.2, lp=1400, hall=0.5, speed=0.6)
F.shot("2109", s(19800), -22, d=1.0, lp=2000, hall=0.4, peak=False)
F.shot("2358", s(19828), -17, d=0.6, lp=2400, hall=0.35, peak=False)
F.shot("0792", s(19859), -13, loud=True, d=0.9, lp=1200, hall=0.45, speed=0.6)
F.shot("1519", s(19924), -13, d=2.2, lp=2400, hall=0.4)
F.bed("1046", s(19932), s(20300), -5, off=12, lp=5000, fi=0.4, fo=0.5)
F.bed("2573", s(19950), s(20300), -10, off=8, lp=6000, fi=0.6, fo=0.5)
F.bed("3346", s(20080), s(20296), -8, off=40, lp=2400, fi=0.6, fo=0.4, hall=0.25)  # sixty voices
F.bed("1046", s(20297), F.dur - 0.2, -7, off=30, lp=5200, fi=0.5, fo=0.8)
F.bed("3002", s(20320), F.dur - 0.2, -17, off=6, hp=1800, lp=7000, fi=1.0, fo=0.8)
F.shot("0261", s(20566), -22, d=2.2, lp=1200, pan=-0.3, hall=0.5, peak=False)
F.bed("0792", s(20492), s(20590), -19, off=0.2, lp=1800, fi=0.2, fo=0.3, hall=0.3, speed=0.8)  # the chain
F.shot("3507", s(20880), -17, d=2.6, lp=1000, pan=0.2, hall=0.5, peak=False)
F.shot("2703", s(20992), -21, d=3.0, lp=2400, pan=0.1, hall=0.55, speed=0.8)

F.finish("p8", check=[(s(18256), s(18320), "D A"), (s(18420), s(18600), "D Eb A"), (s(19110), s(19160), "F"), (s(19495), s(19525), "D Ab Eb"), (s(19795), s(19822), "Gm"), (s(19865), s(19905), "F"), (s(19960), s(20040), "Dm"), (s(20330), s(20400), "G"), (s(20650), s(20730), "G"), (s(20775), s(20850), "Em"), (s(21000), s(21080), "Em")], level=-8.8, fxlevel=3.6)
