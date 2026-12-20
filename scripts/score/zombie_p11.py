"""Zombie Island, Part 11 (frames 25948 to 28798): the ghost boats, two in the cold, three walls, twenty days.
New: SQUALL (cellos and basses in rolling sixths, timpani for the sea), FORTY (the dead's two notes climbing out of the low strings), PANTRY (LEDGER's walk as dinner music that runs out of notes).
Returns: CINDER's diary brass, the dead's march, huge-win chimes, THE WALL."""
from film import DOWN, FLAT, SOFT, SWELL, UP, Film

F = Film(25948, 2850)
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


def blow(f, root, third, v=0.66):
    F.hit(s(f), v, 0, root if root < 46 else root - 12)
    n("anvil", 60, s(f), 0.8, 0.42, hall=0.45, rel=0.5, human=0)
    c("tbn", [root, root + 7], s(f) + 0.01, 0.6, 0.6, hall=0.5, att=0.02, rel=0.45, shape=DOWN, voices=2)
    c("horn", [third, third + 5], s(f) + 0.01, 0.6, 0.52, hall=0.55, att=0.02, rel=0.45, shape=DOWN)


# ── remember those boats ────────────────────────────────────────────────────
st([41, 53, 60, 65], 0, 0.4, 0.22, DOWN, att=0.04, rel=0.5)
for i, q in enumerate([74, 76, 77, 81]):  # MEMORY
    n("glock", q, s(25969) + i * 0.15, 1.3, 0.26, hall=0.65, rel=0.9, human=0)
F.swell(s(25990), 0.6, -5)
# SQUALL
i, t = 0, s(26000)
while t < s(26216):
    k = min(1.0, (t - s(26000)) / 2.6)
    n("vcS", [38, 45, 50, 53, 50, 45][i % 6], t, 0.14, 0.3 + 0.16 * k, hall=0.4, rel=0.12, human=0.005)
    n("vlaS", [57, 62, 65, 69, 65, 62][i % 6] + (1 if i % 12 > 8 else 0), t + 0.07, 0.12, 0.22 + 0.16 * k, hall=0.42, rel=0.1, human=0.005)
    if i % 6 == 0:
        n("cbP", 38 + (i // 6) % 2, t, 0.5, 0.5, hall=0.4, rel=0.35, human=0.003)
    i, t = i + 1, t + 0.14
for a, q in [("vcT", 38), ("vlaT", 62), ("vlnT", 69)]:
    n(a, q, s(26060), 2.3, 0.36, hall=0.5, att=1.0, rel=0.3, shape=UP)
for f, v in [(26110, 0.5), (26172, 0.7), (26192, 0.7), (26204, 0.8)]:  # on the sand
    F.hit(s(f), v, -1, 38)
c("tbn", [38, 44], s(26204), 1.0, 0.6, hall=0.55, att=0.03, rel=0.7, shape=DOWN, voices=2)
# six, then forty
for i in range(6):
    n("glock", [86, 87][i % 2], s(26301 + i * 5), 1.3, 0.28, hall=0.65, rel=0.9, human=0)
for a, q in [("vcT", 38), ("vcT", 39)]:
    n(a, q, s(26250), 2.4, 0.3, hall=0.55, att=0.8, rel=0.4, shape=SOFT)
t, g, i = s(26408), 0.2, 0
while t < s(26510):
    n(["vcS", "cbP", "vlaS"][i % 3], [38, 39, 50, 51, 62, 63][min(5, i // 5)] + (i % 2), t, 0.14, 0.34 + 0.006 * i, hall=0.42, rel=0.12, human=0.005)
    t, g, i = t + g, max(0.075, g * 0.95), i + 1
for a, q in [("vlaT", 62), ("vlaT", 63), ("vlnT", 74)]:
    n(a, q, s(26440), 1.6, 0.36, hall=0.55, att=0.5, rel=0.4, shape=SWELL)
for i in range(6):
    n("cbP", [38, 39, 38, 41, 38, 39][i], s(26512) + i * 0.22, 0.4, 0.44, hall=0.4, rel=0.3, human=0.003)
blow(26586, 38, 57, 0.7)
# two guards, a third
for f, q in [(26676, 57), (26698, 50)]:
    n("vcP", q, s(f), 0.5, 0.5, hall=0.45, rel=0.4, human=0)
    n("horn", q, s(f), 0.7, 0.4, hall=0.6, att=0.04, rel=0.6, shape=DOWN)
st([38, 45, 53], s(26690), 1.0, 0.26, SOFT, att=0.2, rel=0.6)
for a, q in [("vlaT", 62), ("vlaT", 63), ("vcT", 38)]:
    n(a, q, s(26756), 1.1, 0.36, hall=0.5, att=0.2, rel=0.3, shape=SWELL)
i, t = 0, s(26796)
while t < s(26866):
    n("vlnS" if i % 2 else "vlaS", [62, 63, 69, 70][i % 4] + 12 * (i // 8 % 2), t, 0.1, 0.32, hall=0.4, rel=0.08, human=0.003)
    i, t = i + 1, t + 0.085
F.hit(s(26900), 0.5, -3, 38)
for a, q in [("vlnT", 86), ("vlnT", 87)]:
    n(a, q, s(26902), 1.2, 0.28, hall=0.6, att=0.2, rel=0.7, shape=DOWN)
for i, q in enumerate([86, 93]):  # two frozen
    n("glock", q, s(26934) + i * 0.22, 1.5, 0.3, hall=0.65, rel=1.0, human=0)
# the diary
low(s(27043), [(0.75, 38), (0.75, 39), (1.1, 38), (0.8, 41), (1.1, 38)], 0.35)
for f, q in [(27101, 74), (27169, 75), (27241, 74), (27264, 77)]:
    n("harp", q, s(f), 1.5, 0.3, hall=0.55, rel=1.0)
    n("glock", q + 12, s(f), 1.5, 0.17, hall=0.65, rel=1.0)
F.swell(s(27319), 0.6, -6)

# ── six hundred, three walls ────────────────────────────────────────────────
for i in range(9):
    t = s(27336) + i * 0.3
    n("cbP", [38, 38, 39, 38][i % 4], t, 0.45, 0.46, hall=0.45, rel=0.3, human=0.004)
    n("bd", 60, t, 0.8, 0.28 + 0.02 * i, hall=0.45, rel=0.45, human=0)
    n("vcS", 50 + i % 2, t + 0.15, 0.14, 0.36, hall=0.45, rel=0.12, human=0.004)
for q in [(27398, 50), (27425, 51), (27451, 50)]:
    n("horn", q[1], s(q[0]), 0.5, 0.46, hall=0.6, att=0.04, rel=0.4, shape=DOWN, voices=2)
n("giant", 60, s(27489), 0.8, 0.5, hall=0.4, rel=0.4, human=0)
blow(27586, 41, 57, 0.66)
spin(s(27622), s(27691), 74)
for i, q in enumerate([77, 81, 84, 89]):
    n("glock", q, s(27692) + i * 0.05, 1.6, 0.3, hall=0.65, rel=1.0, human=0)
    n("harp", q - 12, s(27692) + i * 0.05, 1.4, 0.42, hall=0.5, rel=0.9, human=0)
n("giant", 60, s(27727), 0.8, 0.5, hall=0.4, rel=0.4, human=0)
blow(27765, 43, 58, 0.7)
n("giant", 60, s(27803), 0.8, 0.5, hall=0.4, rel=0.4, human=0)
blow(27846, 41, 57, 0.6)
spin(s(27870), s(27934), 72)
st([41, 53, 60, 64, 67], s(27935), 0.7, 0.34, DOWN, att=0.04, rel=0.35)
for f, q in [(27977, 84), (27983, 89)]:
    n("glock", q, s(f), 1.4, 0.32, hall=0.65, rel=0.9, human=0)
F.swell(s(27997), 0.3, -8)

# ── PANTRY: dinner for a hundred ────────────────────────────────────────────
B = 0.268
tune = {0: 67, 2: 70, 3: 69, 4: 67, 6: 74, 8: 72, 10: 70, 11: 69, 12: 67, 16: 62, 18: 66}
for i in range(26):
    t = s(28010) + i * B
    v = 1.0 - 0.018 * i
    n("cbP" if i % 2 == 0 else "vcP", [43, 50, 46, 50, 42, 50, 45, 50][i % 8], t, 0.45, 0.46 * v, hall=0.35, rel=0.28, human=0.005)
    if i % 2:
        c("vlaP", [58, 62] if i % 8 < 4 else [57, 60], t, 0.32, 0.3 * v, hall=0.4, rel=0.22, human=0.005)
    if i in tune:
        n("bsnS", tune[i] - 12, t, 0.3, 0.46 * v, hall=0.4, rel=0.2, human=0.006)
        n("clS", tune[i], t, 0.26, 0.36 * v, hall=0.45, rel=0.2, human=0.006)
for i in range(3):  # the tune runs out of notes
    n("bsnS", [55, 54, 51][i], s(28350) + i * 0.4, 0.3, 0.36, hall=0.45, rel=0.25, human=0.005)
for i, q in enumerate([74, 79, 82, 86]):
    n("harp", q, s(28378) + i * 0.08, 1.3, 0.32, hall=0.5, rel=0.8)
n("timp", 43, s(28449), 1.0, 0.42, hall=0.45, rel=0.6, human=0)
n("glock", 86, s(28490), 1.0, 0.24, hall=0.6, rel=0.7, human=0.002)
spin(s(28490), s(28571), 72)
n("timp", 45, s(28572), 1.2, 0.5, hall=0.45, rel=0.8, human=0)
c("bsn", [45, 51], s(28573), 0.6, 0.44, hall=0.45, att=0.03, rel=0.45, shape=DOWN)
for i in range(13):  # crates
    n("vcP", 62 - i, s(28664) + i * 0.047, 0.16, 0.4, hall=0.4, rel=0.1, human=0.002)
F.hit(s(28699), 0.62, -1, 43)
c("tbn", [43, 49], s(28700), 1.0, 0.56, hall=0.55, att=0.03, rel=0.7, shape=DOWN, voices=2)
st([43, 50, 58], s(28702), 1.5, 0.28, SOFT, att=0.1, rel=0.8)

# ── real recorded effects ───────────────────────────────────────────────────
F.shot("1519", s(25976), -10, d=2.4, lp=2400, hall=0.4)
F.bed("0266", s(25960), s(26868), -5, off=4, lp=3600, fi=0.3, fo=0.5)
F.bed("2443", s(25979), s(26868), -5, off=16, lp=1800, hp=70, fi=0.3, fo=0.5, hall=0.2)
for f, g in [(26040, -13), (26112, -10), (26188, -8), (26268, -14), (26408, -11), (26500, -15), (26606, -15), (26696, -16)]:
    F.shot("3116", s(f + 8), g, d=3.2, lp=1300, pan=((f * 7) % 11 - 5) / 14, hall=0.5, loud=True, speed=0.9)
for i in range(5):
    F.shot("1771", s(26130 + i * 7), -21, d=0.5, lp=3000, pan=-0.3 + 0.15 * i, hall=0.3, speed=1.2)
for f, g in [(26172, -13), (26184, -14), (26192, -12), (26204, -11)]:
    F.shot("0792", s(f), g, loud=True, d=1.0, lp=1000, pan=((f // 4) % 5 - 2) / 8, hall=0.4, speed=0.5)
F.bed("1022", s(26166), s(26214), -12, off=0.4, lp=1400, fi=0.1, fo=0.2)
for f, k, p in [(26330, "2106", -0.2), (26440, "2107", 0.1), (26476, "2110", -0.3), (26512, "2112", 0.3), (26640, "2109", 0.0), (26768, "2108", 0.1)]:
    F.shot(k, s(f), -18, d=1.4, lp=2300, pan=p, hall=0.4, peak=False)
F.bed("3545", s(26784), s(26868), -11, off=3, lp=3200, hp=150, fi=0.3, fo=0.3, hall=0.3)
F.bed("1157", s(26868), s(27320), -13, off=10, lp=900, fi=0.3, fo=0.4, hall=0.25)
F.shot("0446", s(26899), -13, d=1.4, lp=3800, hall=0.4)
F.shot("2205", s(26912), -18, d=1.5, hp=200, hall=0.35, peak=False)
F.bed("2443", s(27319), s(27997), -8, off=30, lp=1100, hp=70, fi=0.3, fo=0.3, hall=0.2)
F.bed("3202", s(27330), s(27489), -9, off=4, lp=1500, fi=0.4, fo=0.3, speed=0.8)
for f in (27472, 27710, 27786):
    F.shot("2358", s(f + 14), -14, d=0.6, lp=2400, hall=0.4, peak=False)
for f, g in [(27585, -10), (27764, -10), (27845, -11), (27936, -15)]:
    F.shot("1771", s(f), g, d=1.3, lp=1300, hall=0.5, speed=0.55)
for f, k, p in [(27530, "2107", -0.1), (27756, "2112", 0.2), (27832, "2110", -0.2)]:
    F.shot(k, s(f), -21, d=1.1, lp=2000, pan=p, hall=0.4, peak=False)
F.shot("0013", s(27994), -18, off=0.3, d=1.0, lp=4800, hall=0.25, peak=False)
F.bed("3346", s(28000), s(28660), -15, off=20, lp=1600, fi=0.4, fo=0.6, hall=0.3)
for i in range(22):
    F.shot("0581", s(28040 + i * 27 + (i % 3) * 6), -27, off=0.1, d=0.25, hp=1400, pan=-0.4 + 0.2 * (i % 5), hall=0.25)
F.shot("1519", s(28604), -20, d=1.2, lp=2600, pan=0.2, hall=0.35, speed=1.3)
for i in range(8):
    F.shot("0792", s(28664 + i * 4), -21, loud=True, d=0.35, lp=1500, pan=-0.3 + 0.08 * i, hall=0.3, speed=0.9)
F.bed("2443", s(28640), F.dur - 0.2, -14, off=40, lp=420, fi=0.5, fo=0.8, hall=0.3)

F.finish("p11", check=[(s(26070), s(26160), "Dm"), (s(26206), s(26250), "D Ab"), (s(26430), s(26500), "D Eb"), (s(26588), s(26620), "D"), (s(27050), s(27270), "D Eb"), (s(27588), s(27615), "F"), (s(27767), s(27795), "Gm"), (s(28020), s(28200), "Gm"), (s(28702), s(28790), "Gm")], level=-9.0, fxlevel=3.6)
