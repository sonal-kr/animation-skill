"""Zombie Island, Part 21 (frames 50610 to 52836): the end.
New: ONE GATE (the wall goes up in a few bright bars, then four themes meet on one handle: D E F A, the walk in G, D against E flat, the people's F), TWO SEATS (music box for the watched room, clarinet and harp for the seat with a vote), LAST ENTRY (the cold chord, very slow; CINDER's motif once, in the solo horn; it does not resolve).
Returns: THE GAME, the dead's two notes behind the gate."""
from film import DOWN, FLAT, SOFT, SWELL, UP, Film

F = Film(50610, 2226)
s, n, c, st = F.s, F.n, F.c, F.strings

# ── the table ───────────────────────────────────────────────────────────────
for i, q in enumerate([62, 69, 74, 77]):
    n("harp", q, s(50636) + i * 0.12, 1.3, 0.3, hall=0.55, rel=0.8, human=0.002)
    n("glock", q + 12, s(50636) + i * 0.12, 1.2, 0.18, hall=0.68, rel=0.8, human=0)
for i in range(22):  # THE GAME, half asleep
    t = s(50700) + i * 0.27
    n("vcP", [50, 57, 53, 57, 48, 55, 52, 55][i % 8], t, 0.3, 0.28, hall=0.45, rel=0.2, human=0.004)
    if i % 4 == 0:
        n("harp", [62, 65, 60, 64][(i // 4) % 4], t, 0.8, 0.24, hall=0.5, rel=0.6, human=0.004)
for a, q in [("vcT", 50), ("vlaT", 57), ("vlaT", 65)]:
    n(a, q, s(50740), 5.2, 0.16, hall=0.62, att=1.0, rel=0.5, shape=SOFT)
for i in range(4):  # each island, once
    n("glock", [86, 79, 74, 89][i], s(50860 + i * 14), 1.4, 0.2, hall=0.7, rel=1.0, human=0)
t, g = s(50970), 0.09
while t < s(51040):  # the die
    n("cbP", 50, t, 0.1, 0.3, hall=0.4, rel=0.08, human=0.002)
    n("harp", 74, t, 0.1, 0.2, hall=0.45, rel=0.08, human=0.002)
    t, g = t + g, g * 1.17
n("timp", 38, s(51042), 1.0, 0.36, hall=0.5, rel=0.7, human=0)

# ── ONE GATE ────────────────────────────────────────────────────────────────
F.swell(s(51200), 0.5, -7)
B = 0.134
for i in range(13):  # easy
    t = s(51204) + i * B
    n("vcS", [50, 57, 62, 57][i % 4], t, 0.11, 0.42, hall=0.42, rel=0.1, human=0.003)
    n("vlnS", [74, 78, 81, 86, 81, 78][i % 6], t, 0.11, 0.36, hall=0.45, rel=0.1, human=0.003)
    if i % 4 == 0:
        n("cbP", [38, 43, 45, 38][i // 4], t, 0.4, 0.48, hall=0.42, rel=0.28, human=0.002)
        c("horn", [[57, 62], [59, 62], [57, 61], [57, 62]][i // 4], t, 0.4, 0.42, hall=0.58, att=0.03, rel=0.25, shape=DOWN)
F.hit(s(51300), 0.6, -2, 38)
st([50, 57, 62, 66, 69, 74], s(51300), 0.8, 0.36, DOWN, att=0.04, rel=0.5)
for a, q, f in [("vcT", 50, 51366), ("vcT", 51, 51392), ("vlaT", 55, 51414), ("vlaT", 60, 51436), ("vlnT", 65, 51458)]:  # hard
    n(a, q, s(f), (51560 - f) / 60, 0.24, hall=0.6, att=0.4, rel=0.2, shape=SWELL)
for f, w, q in [(51361, "cl", 62), (51377, "cl", 64), (51392, "bsn", 55), (51412, "horn", 50), (51430, "ob", 72), (51448, "cl", 65), (51460, "bsn", 54), (51478, "horn", 51), (51491, "ob", 71), (51514, "cl", 69)]:
    n(w, q, s(f), 0.36, 0.32, hall=0.58, att=0.04, rel=0.25, shape=SOFT)
for f in (51528, 51543, 51558):
    n("bd", 60, s(f), 0.6, 0.26, hall=0.5, rel=0.4, human=0)
F.hit(s(51558), 0.55, -3, 38)
for a, q in [("vlaT", 62), ("vlaT", 63), ("vlnT", 74)]:
    n(a, q, s(51556), 0.9, 0.34, hall=0.6, att=0.1, rel=0.4, shape=SWELL)

# ── TWO SEATS ───────────────────────────────────────────────────────────────
mb = [77, 81, 84, 81, 76, 79, 84, 79, 74, 77, 81, 77]
for i in range(16):  # the watched room: a music box that never slows down
    t = s(51616) + i * 0.25
    n("glock", mb[i % 12], t, 0.8, 0.15, hall=0.6, rel=0.5, human=0.001)
    if i % 4 == 0:
        n("harp", mb[i % 12] - 24, t, 0.9, 0.22, hall=0.5, rel=0.7, human=0.001)
for a, q in [("vcT", 50), ("vlaT", 57), ("vlaT", 58)]:
    n(a, q, s(51700), 2.4, 0.16, hall=0.6, att=0.8, rel=0.4, shape=SOFT)
for a, q in [("vcT", 50), ("vlaT", 57), ("vlaT", 66)]:
    n(a, q, s(51864), 4.1, 0.18, hall=0.6, att=0.6, rel=0.4, shape=SOFT)
for f, q, d in [(51883, 62, 0.25), (51899, 64, 0.3), (51936, 66, 0.4), (51978, 67, 0.2), (51990, 69, 0.2), (52007, 74, 0.7)]:
    n("cl", q, s(f), d, 0.36, hall=0.58, att=0.04, rel=0.3, shape=SOFT)
    n("harp", q, s(f), 0.9, 0.26, hall=0.52, rel=0.7, human=0.003)
for f, q in [(52057, 73), (52087, 70), (52102, 69)]:
    n("cl", q, s(f), 0.4, 0.34, hall=0.58, att=0.04, rel=0.3, shape=SOFT)
n("timp", 45, s(52104), 0.8, 0.3, hall=0.5, rel=0.6, human=0)
F.swell(s(52136), 0.3, -9)
c("horn", [50, 57], s(52144), 1.0, 0.34, hall=0.65, att=0.1, rel=0.6, shape=SWELL, voices=2)
st([38, 50, 57, 62, 64], s(52150), 1.1, 0.26, SWELL, att=0.2, rel=0.6)
for i, q in enumerate([74, 76, 81, 86]):
    n("glock", q, s(52154) + i * 0.1, 1.4, 0.16, hall=0.72, rel=1.0, human=0)

# ── LAST ENTRY ──────────────────────────────────────────────────────────────
for a, q, v in [("cb", 38, 0.2), ("vcT", 45, 0.18), ("vcT", 50, 0.2), ("vlaT", 57, 0.18), ("vlnT", 65, 0.15), ("vlnT", 76, 0.12)]:
    n(a, q, s(52240), 9.4, v, hall=0.72, att=1.4, rel=1.0, shape=SOFT)
for i in range(13):  # thirteen lights
    n("glock", [86, 89, 93, 98][i % 4], s(52300) + i * 0.16, 1.4, 0.09, hall=0.8, rel=1.1, human=0.004)
for f, q in [(52399, 81), (52453, 77), (52518, 76), (52579, 74), (52656, 72), (52692, 69)]:
    n("harp", q, s(f), 1.5, 0.22, hall=0.65, rel=1.2, human=0.004)
for f, q, d in [(52640, 50, 0.5), (52676, 51, 0.5), (52692, 50, 1.0)]:
    n("horn", q, s(f), d, 0.3, hall=0.7, att=0.1, rel=0.6, shape=SOFT)
for f in (52745, 52789):
    n("bd", 60, s(f), 0.6, 0.16, hall=0.6, rel=0.5, human=0)
n("glock", 100, s(52818), 0.3, 0.08, hall=0.85, rel=0.25, human=0)

# ── real recorded effects ───────────────────────────────────────────────────
for i, f in enumerate([50972, 50990, 51010, 51028]):
    F.shot("0792", s(f), -20 - i, loud=True, d=0.3, lp=2200, hall=0.4, speed=1.1)
for i in range(8):
    F.shot("0792", s(51208 + i * 11), -17, loud=True, d=0.35, lp=1800, pan=-0.35 + 0.1 * i, hall=0.35, speed=0.8 + 0.05 * (i % 3))
F.shot("2358", s(51552), -13, d=1.0, lp=1800, hall=0.45, peak=False, speed=0.6)
F.shot("2108", s(51566), -18, d=0.9, lp=1700, hall=0.5, peak=False)
F.bed("3545", s(51740), s(51852), -18, off=3, lp=2600, hp=170, fi=0.8, fo=0.2, hall=0.3)
F.shot("3062", s(51984), -16, d=0.3, lp=3800, hall=0.3)
F.shot("1092", s(52096), -19, d=0.35, lp=3200, hall=0.35)
F.bed("0266", s(52126), s(52240), -13, off=12, lp=1900, fi=0.3, fo=0.4, hall=0.25)
F.bed("1157", s(52226), F.dur - 0.05, -14, off=6, lp=900, fi=0.5, fo=0.8, hall=0.3)
F.shot("2205", s(52740), -18, d=1.4, hp=200, lp=5000, hall=0.45, peak=False)

F.finish("p21", check=[(s(50760), s(50900), "Dm"), (s(51302), s(51330), "D F# A"), (s(51480), s(51540), "D Eb"), (s(51620), s(51700), "F"), (s(51880), s(52000), "D F# A"), (s(52300), s(52600), "D A F E")], level=-9.0, fxlevel=5.0)
