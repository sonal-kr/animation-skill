"""Zombie Island, Part 17 (frames 40780 to 42790): day 100, two thousand, one point, the switch.
New: LOWEST TIDE (the ISLAND theme an octave down, the bass sinks by steps as the water leaves), TWO THOUSAND (the dead's two notes in the whole orchestra, one layer every bar), COUNCIL (chorale for horns in D, then in D minor), THE SWITCH (a heartbeat, one harp note, and silence where the answer should be).
Returns: MEMORY (D E F A) when the council says no, THE WALL, the dial's clockwork."""
from film import DOWN, FLAT, SOFT, SWELL, UP, Film

F = Film(40780, 2010)
s, n, c, st = F.s, F.n, F.c, F.strings


def spin(a, b, top):
    t, g, i = a, 0.055, 0
    while t < b - 0.28:
        n("vlnS" if i % 2 else "vlaS", top - (i % 5), t, 0.12, 0.3, hall=0.4, rel=0.1, human=0.002)
        t, g, i = t + g, g * 1.17, i + 1


# ── LOWEST TIDE ─────────────────────────────────────────────────────────────
F.hit(s(40822), 0.72, -1, 38)
c("horn", [50, 57, 62], s(40822), 1.4, 0.46, hall=0.65, att=0.05, rel=0.8, shape=DOWN, voices=2)
for i, (f, q) in enumerate([(40868, 62), (40890, 69), (40912, 65), (40938, 64), (40958, 57)]):  # ISLAND
    n("pno", q, s(f), 1.3, 0.34, hall=0.7, rel=1.0, human=0.004)
    n("harp", q - 12, s(f), 1.3, 0.28, hall=0.65, rel=1.0, human=0.004)
for i, q in enumerate([45, 43, 41, 40, 38]):  # the water leaves
    for a, o in [("cb", 0), ("vc", 12)]:
        n(a, q + o if a == "vc" else q, s(40874) + i * 0.44, 0.5, 0.36 + 0.03 * i, hall=0.55, att=0.1, rel=0.3, shape=SOFT)
# TWO THOUSAND
for i in range(16):
    t = s(41003) + i * 0.262
    lay = i // 4
    n("cbP", [38, 39][i // 2 % 2], t, 0.35, 0.46, hall=0.45, rel=0.25, human=0.003)
    n("vcS", [50, 51, 50, 53][i % 4], t + 0.131, 0.14, 0.4, hall=0.45, rel=0.12, human=0.004)
    if lay > 0:
        n("vlaS", [62, 63, 62, 65][i % 4], t, 0.14, 0.38, hall=0.45, rel=0.12, human=0.004)
    if lay > 1 or i == 4:
        n("vlnS", [74, 75, 74, 77][i % 4], t + 0.131, 0.12, 0.36, hall=0.45, rel=0.1, human=0.004)
    if i % 4 == 0:
        n("bd", 60, t, 0.9, 0.32 + 0.05 * lay, hall=0.5, rel=0.5, human=0)
        c("tbn", [38, 45] if lay % 2 == 0 else [39, 46], t, 0.85, 0.36 + 0.07 * lay, hall=0.58, att=0.04, rel=0.35, shape=DOWN, voices=2)
        if lay > 1:
            c("horn", [57, 62] if lay % 2 == 0 else [58, 63], t, 0.85, 0.42, hall=0.6, att=0.04, rel=0.35, shape=DOWN, voices=2)
F.hit(s(41258), 0.7, 0, 38)

# ── COUNCIL ─────────────────────────────────────────────────────────────────
ch = [[50, 57, 62, 66], [52, 55, 62, 67], [50, 57, 62, 66], [45, 57, 61, 64], [50, 57, 62, 66]]
for i, q in enumerate(ch):
    t = s(41306) + i * 0.68
    c("horn", q[1:3], t, 0.66, 0.34, hall=0.65, att=0.08, rel=0.35, shape=SOFT)
    for a, p in [("vcT", q[0]), ("vlaT", q[2]), ("vlnT", q[3])]:
        n(a, p, t, 0.68, 0.24, hall=0.6, att=0.12, rel=0.35, shape=SOFT)
F.hit(s(41510), 0.5, -3, 38)  # PERMANENT
n("anvil", 60, s(41522), 0.5, 0.24, hall=0.5, rel=0.4, human=0)
for i, q in enumerate([74, 78, 81]):
    n("glock", q, s(41510) + i * 0.05, 1.3, 0.22, hall=0.65, rel=0.8, human=0)
for a, p in [("vcT", 50), ("vlaT", 57), ("vlaT", 65), ("vlnT", 69)]:  # the third falls
    n(a, p, s(41566), 1.9, 0.26, hall=0.6, att=0.4, rel=0.3, shape=SWELL)
for f, q in [(41591, 65), (41617, 64), (41652, 62)]:
    n("cl", q, s(f), 0.42, 0.32, hall=0.6, att=0.05, rel=0.25, shape=SOFT)
for i in range(7):
    n("harp", [62, 69][i % 2], s(41698) + i * 0.13, 0.3, 0.24, hall=0.45, rel=0.2, human=0.002)
spin(s(41756), s(41849), 74)
n("timp", 45, s(41850), 1.2, 0.46, hall=0.5, rel=0.8, human=0)
c("bsn", [45, 51], s(41850), 0.7, 0.42, hall=0.5, att=0.03, rel=0.5, shape=DOWN)
for f, q in [(41924, 81), (41938, 80)]:  # one point
    n("glock", q, s(f), 1.5, 0.3, hall=0.7, rel=1.0, human=0)
    n("harp", q - 12, s(f), 1.0, 0.3, hall=0.55, rel=0.7, human=0)
for a, q in [("cb", 38), ("vcT", 50), ("vcT", 51), ("vlaT", 62), ("vlaT", 63)]:  # what they are afraid of
    n(a, q, s(42004), 2.3, 0.26, hall=0.65, att=1.0, rel=0.3, shape=UP)
for i in range(10):
    n("glock", [86, 87, 89, 93][i % 4], s(42044) + i * 0.115, 0.8, 0.1 + 0.012 * i, hall=0.75, rel=0.5, human=0.01)

# ── that night ──────────────────────────────────────────────────────────────
for i in range(15):
    t = s(42196) + i * 0.262
    n("cbP", [38, 38, 39, 38][i % 4], t, 0.4, 0.44, hall=0.45, rel=0.28, human=0.004)
    n("vcS", [50, 51, 50, 53][i % 4], t + 0.131, 0.14, 0.32, hall=0.45, rel=0.12, human=0.004)
    if i % 4 == 2:
        c("horn", [57, 60], t, 0.4, 0.28, hall=0.6, att=0.04, rel=0.3, shape=DOWN)
for f in (42214, 42246, 42282, 42318, 42352, 42380, 42404):
    n("giant", 60, s(f), 0.7, 0.34, hall=0.5, rel=0.5, human=0)
# THE SWITCH
n("cb", 38, s(42430), 6.0, 0.2, hall=0.7, att=1.0, rel=0.3, shape=SOFT)
t = s(42434)
while t < s(42744):
    n("bd", 60, t, 0.5, 0.2, hall=0.45, rel=0.4, human=0)
    n("bd", 60, t + 0.19, 0.4, 0.13, hall=0.45, rel=0.35, human=0)
    t += 0.92
for f, q in [(42439, 62), (42462, 64), (42496, 65)]:  # D E F ... and the A never comes
    n("harp", q, s(f), 1.5, 0.3, hall=0.65, rel=1.1, human=0.004)
    n("glock", q + 12, s(f), 1.5, 0.14, hall=0.75, rel=1.1, human=0.004)
for a, q in [("vlaT", 57), ("vlnT", 65)]:
    n(a, q, s(42500), 1.3, 0.2, hall=0.6, att=0.5, rel=0.15, shape=UP)
c("horn", [50, 53], s(42672), 0.9, 0.28, hall=0.65, att=0.08, rel=0.6, shape=DOWN)
n("glock", 89, s(42762), 1.6, 0.2, hall=0.8, rel=1.2, human=0)

# ── real recorded effects ───────────────────────────────────────────────────
F.bed("2443", s(40786), s(41300), -9, off=12, lp=1700, hp=60, fi=0.5, fo=0.4, hall=0.2)
F.bed("0266", s(40786), s(41060), -12, off=8, lp=2200, fi=0.4, fo=1.2, hall=0.25)
F.shot("2358", s(40816), -11, d=1.2, lp=1400, hall=0.55, peak=False, speed=0.5)
for f, k, p in [(41062, "2107", -0.4), (41140, "2110", 0.4), (41206, "2112", 0.0), (41262, "2106", -0.2)]:
    F.shot(k, s(f), -19, d=1.3, lp=1800, pan=p, hall=0.55, peak=False)
F.bed("0266", s(41300), s(42186), -22, off=30, lp=900, fi=0.5, fo=0.4, hall=0.25)
F.shot("3062", s(41504), -15, d=0.4, lp=3800, hall=0.35)
F.shot("2358", s(41521), -16, d=0.5, lp=3400, hall=0.35, peak=False)
F.shot("1092", s(41594), -19, d=0.4, lp=3400, hall=0.35)
F.bed("2443", s(42186), s(42790), -9, off=40, lp=1200, hp=60, fi=0.3, fo=0.1, hall=0.25)
for i, f in enumerate([42214, 42246, 42282, 42318, 42352, 42380, 42404]):
    F.shot("1771", s(f), -10 - (i % 2), d=1.2, lp=1200, pan=0.1 * (i % 3 - 1), hall=0.5, speed=0.5)
for f, k, p in [(42230, "2109", 0.3), (42330, "2107", -0.3)]:
    F.shot(k, s(f), -19, d=1.2, lp=1900, pan=p, hall=0.5, peak=False)
for f in (42452, 42500, 42556, 42604, 42650, 42700, 42752):  # the same blows, far below
    F.shot("1771", s(f), -19, d=1.0, lp=420, hall=0.6, speed=0.5)

F.finish("p17", check=[(s(40824), s(40860), "D A"), (s(41060), s(41250), "D Eb"), (s(41310), s(41480), "D"), (s(41580), s(41670), "Dm"), (s(42050), s(42130), "D Eb"), (s(42210), s(42400), "D"), (s(42520), s(42570), "Dm")], level=-9.0, fxlevel=-0.5)
