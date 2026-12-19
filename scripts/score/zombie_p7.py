"""Zombie Island, Part 7 (frames 15510 to 18240): the outbreak on two islands, Juniper's diary, Cinder's road.
New: SPREADING (the dead's two notes passed from player to player, twice as many every bar), MEMORY (D E F A on glockenspiel, four quiet notes to remember).
Returns: THE PEOPLE in F minor, JUNIPER asking alone, CINDER, THE GAME clockwork. Dice beat: clockwork, hush, number."""
from film import DOWN, FLAT, SOFT, SWELL, UP, Film

F = Film(15510, 2730)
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


def low(t0, notes, v=0.5):
    for d, q in notes:
        n("tbn", q, t0, d * 0.96, v, hall=0.55, att=0.08, rel=0.6, shape=SOFT, voices=2)
        n("cb", q - 12 if q >= 41 else q, t0, d, v * 0.8, hall=0.45, att=0.1, rel=0.6, shape=SOFT)
        t0 += d


# ── up through the cloud, down over the humans' town: THE PEOPLE in F minor ─
st([43, 50, 55, 58], 0, 0.5, 0.26, DOWN, att=0.04, rel=0.5)
F.swell(s(15536), 0.45, -6)
for i, q in enumerate([77, 72, 68, 65, 60, 56, 53]):
    n("harp", q, s(15540) + i * 0.08, 1.6, 0.36, hall=0.5, rel=1.0)
st([41, 53, 56, 60, 65], s(15548), 1.1, 0.34, SOFT, att=0.3, rel=0.5)
for f, q, d in [(15548, 72, 0.4), (15573, 73, 0.2), (15586, 77, 0.45)]:
    n("ob", q, s(f), d, 0.46, hall=0.5, att=0.05, rel=0.3, shape=FLAT)
spin(s(15584), s(15632), 72)
F.hit(s(15633), 0.72, 0, 41)  # 87
c("tbn", [41, 47], s(15634), 0.95, 0.6, hall=0.55, att=0.03, rel=0.7, shape=DOWN, voices=2)
st([41, 47, 56, 59], s(15634), 0.9, 0.4, DOWN, att=0.04, rel=0.5)

# SPREADING: one player, then two, then four
t, g, i = s(15650), 0.34, 0
while t < s(15836):
    k = (t - s(15650)) / 3.1
    n(["vlaS", "vlnS", "vcS"][i % 3], [62, 63, 50, 69, 70, 51, 65, 75][i % 8], t, 0.12, 0.28 + 0.2 * k, hall=0.4, rel=0.1, human=0.005)
    if k > 0.5:
        n("vlnS", 74 + (i % 2), t + g / 2, 0.1, 0.22 + 0.18 * k, hall=0.4, rel=0.1, human=0.005)
    t, g, i = t + g, max(0.062, g * 0.955), i + 1
n("cb", 38, s(15716), 2.0, 0.4, hall=0.45, att=0.4, rel=0.4, shape=UP)
c("horn", [53, 59], s(15784), 0.9, 0.42, hall=0.6, att=0.25, rel=0.4, shape=UP)
for q in [38, 39]:
    n("vcT", q, s(15740), 1.75, 0.42, hall=0.5, att=0.5, rel=0.15, shape=UP)
n("timp", 38, s(15872), 1.8, 0.42, hall=0.5, rel=1.2, human=0)

# ── JUNIPER alone in front of its town ──────────────────────────────────────
for i, (q, d) in enumerate([(62, 0.5), (64, 0.5), (65, 0.5), (69, 1.1)]):
    tt = s(15896) + i * 0.5
    n("cl", q, tt, d, 0.42, hall=0.55, att=0.06, rel=0.4, shape=FLAT if i < 3 else SOFT)
    n("harp", q - 12, tt, 1.3, 0.34, hall=0.5, rel=0.8)
st([50, 57, 62], s(15900), 1.6, 0.26, SOFT, att=0.4, rel=0.5)
for a, q in [("vcT", 38), ("vlaT", 63)]:
    n(a, q, s(15960), 1.4, 0.3, hall=0.5, att=0.5, rel=0.4, shape=UP)
clock(s(16000), s(16068), 38, 0.3)
n("glock", 86, s(16048), 1.2, 0.26, hall=0.6, rel=0.8, human=0.002)
spin(s(16074), s(16175), 74)
# 99
F.hit(s(16177), 1.0, 2, 38)
n("gong", 60, s(16177), 2.6, 0.55, hall=0.6, rel=1.6, human=0)
n("giant", 60, s(16177), 1.6, 0.7, hall=0.5, rel=1.0, human=0)
c("tbn", [38, 44], s(16178), 1.5, 0.82, hall=0.55, att=0.02, rel=0.9, shape=DOWN, voices=2)
c("horn", [56, 62, 63], s(16178), 1.5, 0.74, hall=0.55, att=0.02, rel=0.9, shape=DOWN, voices=2)
st([38, 44, 50, 63, 68, 75], s(16178), 1.5, 0.58, DOWN, att=0.03, rel=0.8)
for i in range(9):  # the ring in pieces on the stones
    n("glock", [99, 94, 91, 87, 93, 82, 88, 81, 75][i], s(16186) + i * 0.11 + 0.02 * (i % 3), 0.8, 0.2, hall=0.6, rel=0.5, human=0.01)
F.hit(s(16298), 0.7, 0, 39)
c("tbn", [39, 45], s(16299), 0.6, 0.62, hall=0.55, att=0.03, rel=0.5, shape=DOWN, voices=2)
# forty-four, twenty-two: the lights, counted
for i in range(6):
    n("vcP", [50, 49, 48, 46, 45, 44][i], s(16338) + i * 0.24, 0.4, 0.4, hall=0.45, rel=0.3, human=0.003)
    n("vlaT", [63, 62, 60, 58, 57, 56][i], s(16338) + i * 0.24, 0.3, 0.3, hall=0.5, att=0.05, rel=0.25, shape=SOFT)
for i in range(5):
    n("cbP", [43, 42, 41, 39, 38][i], s(16432) + i * 0.3, 0.6, 0.46, hall=0.45, rel=0.4, human=0.003)
    n("bsn", [55, 54, 53, 51, 50][i], s(16432) + i * 0.3, 0.3, 0.32, hall=0.5, att=0.04, rel=0.3, shape=DOWN)
st([38, 50, 57, 62, 65], s(16528), 1.9, 0.34, SWELL, att=0.5, rel=0.9)  # a sunrise nobody asked for
n("ob", 69, s(16540), 0.9, 0.34, hall=0.6, att=0.1, rel=0.5, shape=SOFT)

# ── the diary ───────────────────────────────────────────────────────────────
for a, q, d in [(16669, 62, 0.5), (16700, 64, 0.5), (16730, 65, 0.55), (16764, 63, 0.9), (16828, 62, 0.5), (16858, 60, 0.7), (16906, 62, 0.45), (16934, 65, 0.45), (16962, 64, 1.0)]:
    n("cl", q, s(a), d, 0.34, hall=0.6, att=0.08, rel=0.5, shape=SOFT)
    n("harp", q - 12, s(a), 1.4, 0.3, hall=0.5, rel=0.9)
for a, ch, d in [(16664, [50, 57, 65], 1.6), (16762, [48, 55, 63], 1.1), (16828, [46, 53, 62], 1.2), (16902, [45, 52, 60, 64], 1.7)]:
    st(ch, s(a), d, 0.26, SOFT, att=0.35, rel=0.6)
for i, q in enumerate([74, 76, 77, 81]):  # MEMORY
    n("glock", q, s(17028) + i * 0.16, 1.6, 0.36, hall=0.65, rel=1.1, human=0)
    n("harp", q - 12, s(17028) + i * 0.16, 1.4, 0.3, hall=0.5, rel=0.9, human=0)
F.swell(s(17084), 0.7, -5)

# ── turn two, DAY 16 ────────────────────────────────────────────────────────
clock(s(17092), s(17130), 43, 0.34)
F.hit(s(17129), 0.6, -1, 43)
c("horn", [55, 62, 67], s(17130), 0.8, 0.52, hall=0.55, att=0.03, rel=0.6, shape=DOWN, voices=2)
F.swell(s(17176), 0.5, -6)

# ── CINDER's road, first try ────────────────────────────────────────────────
low(s(17182), [(0.7, 38), (0.55, 39), (0.75, 38), (0.6, 41)], 0.48)
for i in range(6):
    n("giant", 60, s(17206 + i * 4), 0.6, 0.3, hall=0.35, rel=0.3, human=0)
clock(s(17336), s(17398), 38, 0.3)
n("glock", 86, s(17388), 1.1, 0.26, hall=0.6, rel=0.8, human=0.002)
spin(s(17404), s(17490), 72)
F.hit(s(17498), 0.66, 0, 38)
c("bsn", [44, 50], s(17500), 0.6, 0.44, hall=0.45, att=0.03, rel=0.45, shape=DOWN)
for i, q in enumerate([57, 58, 59]):  # three ticks short
    n("vlnP", q + 12, s(17566) + i * 0.2, 0.35, 0.42, hall=0.45, rel=0.25, human=0)
    n("vcP", q - 12, s(17566) + i * 0.2, 0.35, 0.38, hall=0.4, rel=0.25, human=0)

# ── twice the explosives ────────────────────────────────────────────────────
low(s(17642), [(0.55, 38), (0.45, 39)], 0.5)
for i in range(12):
    n("giant", 60, s(17672 + i * 4), 0.5, 0.26 + 0.02 * i, hall=0.35, rel=0.25, human=0)
c("tbn", [38, 45, 50], s(17704), 0.7, 0.6, hall=0.55, att=0.03, rel=0.5, shape=DOWN, voices=2)
st([38, 50, 57, 63], s(17738), 1.6, 0.34, UP, att=0.4, rel=0.2)
spin(s(17768), s(17842), 74)
n("glock", 93, s(17843), 1.0, 0.3, hall=0.6, rel=0.6, human=0)
F.swell(s(17854), 0.3, -2)
F.hit(s(17855), 1.0, 3, 38)
n("gong", 60, s(17855), 2.8, 0.6, hall=0.6, rel=1.8, human=0)
n("giant", 60, s(17855), 1.8, 0.8, hall=0.5, rel=1.2, human=0)
c("tbn", [38, 45, 50], s(17856), 1.5, 0.85, hall=0.55, att=0.02, rel=0.9, shape=DOWN, voices=2)
c("horn", [57, 62, 65], s(17856), 1.5, 0.78, hall=0.55, att=0.02, rel=0.9, shape=DOWN, voices=2)
st([38, 50, 57, 62, 65, 74], s(17856), 1.6, 0.6, DOWN, att=0.03, rel=0.9)
# the road is gone
st([38, 45, 50], s(17936), 2.4, 0.32, SOFT, att=0.5, rel=0.9)
for f, q, d in [(17922, 62, 0.6), (17959, 57, 0.6), (18001, 50, 1.1)]:
    n("horn", q, s(f), d, 0.46, hall=0.6, att=0.05, rel=0.6, shape=SOFT, voices=2)
# the dead at the edge: the two notes, slow, going nowhere
for i in range(11):
    t = s(18052) + i * 0.27
    n("vcS" if i % 2 else "cbP", [38, 50, 39, 50][i % 4] if i % 2 == 0 else [50, 51][(i // 2) % 2], t, 0.2, 0.36, hall=0.45, rel=0.2, human=0.004)
low(s(18066), [(0.8, 38), (0.8, 39), (1.1, 38)], 0.46)
for a, q in [("vlaT", 62), ("vlnT", 69)]:
    n(a, q, s(18110), 1.9, 0.26, hall=0.55, att=0.5, rel=0.5, shape=SOFT)

# ── real recorded effects ───────────────────────────────────────────────────
F.bed("2443", 0, s(15880), -7, off=14, lp=1200, hp=80, fi=0.05, fo=0.3)
F.bed("3346", s(15640), s(15872), -13, off=20, lp=900, fi=0.8, fo=0.2, hall=0.45)  # a town waking up, far below
for f, k in [(15652, "2106"), (15720, "2108"), (15772, "2110"), (15812, "2112")]:
    F.shot(k, s(f), -24, d=1.3, lp=1500, pan=0.3 if f % 3 else -0.3, hall=0.55, peak=False)
F.bed("2443", s(15881), s(16560), -9, off=40, lp=900, hp=70, fi=0.4, fo=0.6, hall=0.25)
F.shot("2107", s(15930), -20, d=1.4, lp=2300, pan=0.15, hall=0.4, peak=False)
F.shot("2109", s(16092), -22, d=1.3, lp=2300, pan=0.15, hall=0.4, peak=False)
F.shot("3116", s(16178), -12, d=2.4, lp=900, hall=0.5, loud=True)
F.shot("2205", s(16186), -17, d=1.5, hp=300, hall=0.4, peak=False)
F.shot("2206", s(16206), -19, d=1.3, hp=300, hall=0.4, peak=False)
F.shot("1771", s(16298), -15, d=1.6, lp=1200, hall=0.5, speed=0.55)
for i in range(0, 44, 4):
    F.shot("3061", s(16298 + i * 2.6), -28, d=0.2, lp=2200, pan=-0.4 + 0.02 * i, hall=0.4)
for i in range(0, 22, 3):
    F.shot("3062", s(16428 + i * 4.2), -25, d=0.4, lp=1300, pan=0.4 - 0.035 * i, hall=0.45)
F.bed("2573", s(16560), s(17080), -14, off=30, lp=4500, fi=0.8, fo=0.5, hall=0.3)
F.bed("2443", s(16540), s(17084), -13, off=10, lp=700, fi=0.6, fo=0.3, hall=0.25)
F.shot("1251", s(17022), -22, off=1.6, d=0.8, lp=5200, hall=0.2, peak=False)  # the page folds
F.shot("1771", s(17129), -19, d=1.0, lp=1500, hall=0.4, speed=0.7)
F.bed("1046", s(17176), F.dur - 0.2, -5, off=20, lp=3600, fi=0.4, fo=0.8)
F.bed("2443", s(17176), F.dur - 0.2, -8, off=30, lp=1300, hp=80, fi=0.4, fo=0.8)
for i in range(6):
    F.shot("0792", s(17206 + i * 4), -23, loud=True, d=0.5, lp=1300, pan=-0.1 + 0.05 * i, hall=0.3)
F.shot("3116", s(17498), -13, d=1.8, lp=1300, hall=0.45, loud=True)
F.shot("1022", s(17504), -15, d=2.0, lp=3000, hall=0.35, peak=False)
for i in range(12):
    F.shot("0792", s(17672 + i * 4), -23, loud=True, d=0.45, lp=1300, pan=-0.2 + 0.035 * i, hall=0.3)
F.shot("3062", s(17847), -20, d=0.5, lp=2400, hall=0.3)
F.shot("3116", s(17855), -4, d=4.5, lp=1500, hall=0.55, loud=True, speed=0.72, fo=1.5)
F.shot("1022", s(17862), -8, d=3.4, lp=3400, hall=0.4, peak=False)
F.shot("1519", s(17900), -10, d=2.6, lp=3200, pan=0.2, hall=0.4)
F.shot("1519", s(17930), -13, d=2.4, lp=2600, pan=-0.3, hall=0.4, speed=0.85)
F.shot("1022", s(17960), -17, off=1.0, d=2.0, lp=2200, pan=0.4, hall=0.4, peak=False)
for f, k in [(18062, "2111"), (18104, "2106"), (18160, "2109")]:
    F.shot(k, s(f), -23, d=1.4, lp=1500, pan=-0.15, hall=0.55, peak=False)

F.finish("p7", check=[(s(15552), s(15580), "Fm"), (s(15636), s(15680), "F B"), (s(15905), s(15980), "Dm"), (s(16185), s(16250), "D Ab Eb"), (s(16545), s(16620), "Dm"), (s(16670), s(16750), "Dm"), (s(16830), s(16890), "Bb"), (s(17135), s(17165), "G"), (s(17862), s(17920), "Dm"), (s(17945), s(18050), "D A"), (s(18110), s(18200), "D Eb")], level=-8.0, fxlevel=3.6)
