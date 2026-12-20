"""Zombie Island, Part 12 (frames 28798 to 30966): under water, every North Sands, Ledger's way.
New: SEA FLOOR (one very low held fifth, harp like falling drops, no rhythm: there is no air), WADERS (the dead's two notes as a slow heavy march), PAWN (LEDGER's walk as a waltz on the two pans of a scale).
Returns: THE GAME (day 46), the dial's clockwork, the dead's two notes."""
from film import DOWN, FLAT, SOFT, SWELL, UP, Film

F = Film(28798, 2168)
s, n, c, st = F.s, F.n, F.c, F.strings


def spin(a, b, top):
    t, g, i = a, 0.055, 0
    while t < b - 0.28:
        n("vlnS" if i % 2 else "vlaS", top - (i % 5), t, 0.12, 0.3, hall=0.4, rel=0.1, human=0.002)
        t, g, i = t + g, g * 1.17, i + 1


# ── day 46: THE GAME ────────────────────────────────────────────────────────
F.hit(s(28837), 0.55, -2, 38)
for i, q in enumerate([62, 69, 74, 77]):
    n("harp", q, s(28829) + i * 0.1, 1.4, 0.36, hall=0.5, rel=0.8, human=0.002)
    n("glock", q + 12, s(28829) + i * 0.1, 1.3, 0.22, hall=0.65, rel=0.9, human=0)
F.swell(s(28904), 0.5, -7)

# ── SEA FLOOR ───────────────────────────────────────────────────────────────
for a, q, v in [("cb", 38, 0.4), ("vcT", 45, 0.2), ("vcT", 50, 0.16)]:
    n(a, q, s(28908), 13.0, v, hall=0.75, att=1.6, rel=1.2, shape=SOFT)
for i in range(9):  # the body sinks: a scale that falls and slows
    n("harp", [86, 82, 81, 77, 74, 70, 69, 65, 62][i], s(28942) + i * 0.17 + i * i * 0.010, 1.6, 0.3 - 0.012 * i, hall=0.75, rel=1.2, human=0.003)
    n("glock", [98, 94, 93, 89, 86, 82, 81, 77, 74][i], s(28942) + i * 0.17 + i * i * 0.010, 1.4, 0.11, hall=0.8, rel=1.0, human=0)
F.hit(s(29072), 0.5, -5, 38)
for a, q in [("vlaT", 62), ("vlaT", 63)]:  # the eyes open
    n(a, q, s(29100), 1.6, 0.26, hall=0.7, att=0.5, rel=0.6, shape=SWELL)
t, i = s(29190), 0
while t < s(29415):  # it walks: one step, one note
    n("cbP", [38, 39][i % 2], t, 0.7, 0.4 + 0.008 * i, hall=0.6, rel=0.5, human=0.003)
    n("bd", 60, t, 0.9, 0.16 + 0.006 * i, hall=0.6, rel=0.5, human=0)
    i, t = i + 1, t + 0.698
for a, q in [("vlnT", 74), ("vlnT", 75), ("vlaT", 69)]:
    n(a, q, s(29230), 3.0, 0.22, hall=0.75, att=1.4, rel=0.5, shape=UP)
for i in range(5):  # the air goes out
    n("clS", [81, 77, 74, 69, 62][i], s(29324) + i * 0.16, 0.22, 0.26 - 0.03 * i, hall=0.6, rel=0.2, human=0.002)
for i in range(8):  # the clock
    n("harp", [62, 69][i % 2], s(29425) + i * 0.25, 0.3, 0.26, hall=0.45, rel=0.2, human=0.002)
spin(s(29560), s(29651), 74)
F.hit(s(29652), 0.62, -1, 38)
c("tbn", [38, 45], s(29653), 0.8, 0.56, hall=0.6, att=0.03, rel=0.6, shape=DOWN, voices=2)
c("horn", [62, 63], s(29653), 0.8, 0.44, hall=0.6, att=0.04, rel=0.6, shape=DOWN)
F.swell(s(29705), 0.7, -5)

# ── WADERS: the same two bars on four beaches, one more voice every time ────
for j, f0 in enumerate([29705, 29775, 29840, 29905]):
    t0 = s(f0)
    for a, q in [("tbn", 38), ("cb", 38)] + ([("horn", 50)] if j > 0 else []) + ([("horn", 57)] if j > 1 else []):
        n(a, q, t0 + 0.05, 0.9, 0.4 + 0.05 * j, hall=0.55, att=0.05, rel=0.4, shape=DOWN)
    for i in range(4):
        n("vcS", [50, 51, 50, 53][i], t0 + i * 0.27, 0.16, 0.34 + 0.04 * j, hall=0.45, rel=0.12, human=0.004)
        n("cbP", 38 + (i == 1), t0 + i * 0.27, 0.3, 0.42, hall=0.45, rel=0.2, human=0.003)
        if j > 1:
            n("vlaS", [62, 63, 62, 65][i], t0 + i * 0.27 + 0.135, 0.14, 0.34, hall=0.45, rel=0.12, human=0.004)
t, i = s(29970), 0
while t < s(30076):
    n("vcS", [50, 51, 50, 53][i % 4], t, 0.16, 0.4, hall=0.45, rel=0.12, human=0.004)
    n("cbP", [38, 39][i // 4 % 2], t, 0.3, 0.42, hall=0.45, rel=0.2, human=0.003)
    i, t = i + 1, t + 0.27
for f, q in [(30120, 45), (30151, 44), (30164, 38)]:  # CINDER: it didn't matter
    c("tbn", [q, q + 12], s(f), 0.55, 0.42, hall=0.55, att=0.04, rel=0.45, shape=DOWN)
F.swell(s(30199), 0.35, -9)

# ── PAWN: a waltz on two pans (G minor) ─────────────────────────────────────
B = 0.31
bars = [(43, [58, 62]), (38, [57, 60]), (43, [58, 62]), (46, [62, 65]), (48, [60, 63]), (43, [58, 62]), (38, [54, 60]), (43, [58, 62])]
tune = {0: 74, 1: 73, 2: 74, 3: 69, 5: 72, 6: 70, 7: 69, 8: 70, 9: 65, 12: 67, 13: 70, 14: 75, 15: 74, 18: 72, 20: 69, 21: 67}
t0 = s(30212)
for i in range(31):
    t = t0 + i * B
    if t > s(30700):
        break
    lo, up = bars[(i // 3) % 8]
    if i % 3 == 0:
        n("cbP", lo, t, 0.5, 0.48, hall=0.4, rel=0.3, human=0.005)
        n("bsnS", lo + 12, t, 0.24, 0.34, hall=0.4, rel=0.15, human=0.005)
    else:
        c("vlaP", up, t, 0.3, 0.32, hall=0.42, rel=0.2, human=0.005)
    if i in tune:
        n("clS", tune[i], t, 0.26, 0.4, hall=0.45, rel=0.2, human=0.006)
        n("vlnP", tune[i], t, 0.26, 0.28, hall=0.45, rel=0.2, human=0.006)
F.hit(s(30460), 0.7, -1, 43)  # the island lands in the pan
c("tbn", [43, 50], s(30461), 0.7, 0.5, hall=0.55, att=0.03, rel=0.5, shape=DOWN, voices=2)
for f, q in [(30511, 65), (30522, 70)]:  # the navy's call
    n("horn", q, s(f), 0.34, 0.4, hall=0.6, att=0.02, rel=0.25, shape=DOWN)
for i in range(30):  # thirty crates
    n("harp" if i % 2 else "vlnP", [67, 70, 74, 79, 82][i % 5] + (12 if i > 19 else 0), s(30574 + i * 4.1), 0.4, 0.22 + 0.003 * i, hall=0.5, rel=0.3, human=0.002)
for i in range(4):
    n("harp", [55, 62][i % 2], s(30704) + i * 0.16, 0.3, 0.26, hall=0.45, rel=0.2, human=0.002)
spin(s(30718), s(30790), 74)
F.hit(s(30791), 0.5, -3, 43)
for i, q in enumerate([67, 70, 74, 79]):
    n("harp", q, s(30791) + i * 0.05, 1.3, 0.38, hall=0.5, rel=0.8, human=0)
    n("glock", q + 12, s(30791) + i * 0.05, 1.3, 0.22, hall=0.65, rel=0.8, human=0)
for a, q in [("cb", 43), ("bsn", 55), ("cl", 63), ("cl", 66)]:  # remember who owns it
    n(a, q, s(30850), 1.1, 0.32, hall=0.55, att=0.2, rel=0.4, shape=SOFT)
F.hit(s(30911), 0.55, -3, 43)
c("tbn", [43, 49], s(30912), 0.7, 0.46, hall=0.6, att=0.03, rel=0.6, shape=DOWN, voices=2)
st([43, 50, 58], s(30914), 0.8, 0.24, SOFT, att=0.1, rel=0.6)

# ── real recorded effects ───────────────────────────────────────────────────
F.bed("3346", s(28798), s(28900), -17, off=10, lp=1200, fi=0.3, fo=0.3, hall=0.3)
F.shot("1519", s(28900), -12, d=1.6, lp=2000, hall=0.4)
F.bed("2443", s(28900), s(29705), -10, off=20, lp=240, fi=0.4, fo=0.3, hall=0.4, speed=0.6)  # the sea from below
F.shot("1519", s(28940), -10, d=1.8, lp=1500, hall=0.5, speed=0.8)
F.shot("0792", s(29072), -13, loud=True, d=1.0, lp=420, hall=0.5, speed=0.45)
F.shot("0266", s(29344), -20, off=6, d=1.2, lp=900, hall=0.5, speed=0.6, peak=False)
for f in (29705, 29775, 29840, 29905):
    F.shot("1519", s(f - 2), -11, d=1.7, lp=3400, pan=((f // 5) % 3 - 1) * 0.2, hall=0.35, speed=0.95 + (f % 3) * 0.06)
F.bed("2443", s(29700), s(30206), -8, off=34, lp=1900, hp=70, fi=0.2, fo=0.4, hall=0.2)
for f, k, p in [(29730, "2107", -0.3), (29800, "2110", 0.3), (29868, "2112", -0.1), (29960, "2106", 0.2), (30062, "2109", 0.4)]:
    F.shot(k, s(f), -20, d=1.2, lp=2100, pan=p, hall=0.4, peak=False)
F.bed("2443", s(30200), F.dur - 0.2, -15, off=40, lp=420, fi=0.5, fo=0.5, hall=0.3)
F.shot("1771", s(30460), -10, d=1.4, lp=1500, hall=0.45, speed=0.6)
F.shot("0013", s(30560), -20, off=0.3, d=1.0, lp=3800, hall=0.3, peak=False, speed=0.8)
for i in range(0, 30, 3):
    F.shot("0792", s(30574 + i * 4.1), -22, loud=True, d=0.3, lp=1700, pan=0.2 + 0.1 * (i % 3), hall=0.3, speed=0.9)
F.shot("1771", s(30791), -14, d=1.0, lp=1800, hall=0.4, speed=0.8)
F.shot("2358", s(30911), -14, d=0.5, lp=2600, hall=0.35, peak=False)

F.finish("p12", check=[(s(28960), s(29060), "D A"), (s(29240), s(29310), "D Eb"), (s(29655), s(29690), "D A Eb"), (s(29720), s(29760), "D"), (s(30214), s(30230), "Gm"), (s(30462), s(30495), "G D"), (s(30793), s(30830), "Gm"), (s(30914), s(30950), "Gm")], level=-9.0, fxlevel=2.4)
