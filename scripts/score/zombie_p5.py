"""Zombie Island, Part 5 (frames 10380 to 12820): day one. New: ARRIVAL (THE PEOPLE's oboe tune from Part 3, now a whole quay full, F major).
Returns: THE DEAD (D / E flat) under one sleeve, THE GAME clockwork at every dial, JUNIPER (D E F A) asking twice, LEDGER's pizzicato walk, THE WALL's anvils.
Dice beat: clockwork, a short hush, then the number."""
from film import DOWN, FLAT, SOFT, SWELL, UP, Film

F = Film(10380, 2440)
s, n, c, st = F.s, F.n, F.c, F.strings

# ── the badges leave, DAY 1 ─────────────────────────────────────────────────
st([45, 52, 57, 62, 64], 0, 0.45, 0.3, DOWN, att=0.05, rel=0.5)
F.hit(s(10407), 0.6, -1, 41)
c("horn", [53, 60], s(10407), 1.0, 0.58, hall=0.55, att=0.03, rel=0.8, shape=DOWN, voices=2)
for i, q in enumerate([77, 72, 69, 65, 60, 57, 53]):
    n("harp", q, s(10418) + i * 0.07, 1.8, 0.42, hall=0.5, rel=1.1)
F.swell(s(10454), 0.9, -5)

# ── ARRIVAL: a thousand people, a bright morning ────────────────────────────
for a, ch in [(10456, [41, 53, 60, 65, 69]), (10528, [46, 53, 58, 65, 70]), (10600, [45, 52, 57, 60, 69])]:
    st(ch, s(a), 1.35, 0.42, SOFT, att=0.3, rel=0.7)
for f, q, d in [(10470, 72, 0.4), (10494, 74, 0.22), (10507, 77, 0.6), (10545, 76, 0.22), (10558, 74, 0.4), (10583, 70, 0.4), (10607, 72, 0.9)]:
    n("ob", q, s(f), d, 0.5, hall=0.5, att=0.05, rel=0.3, shape=FLAT)
    n("fl", q + 12, s(f), d, 0.28, hall=0.6, att=0.06, rel=0.35, shape=SOFT)
for i in range(13):  # their feet on the boards
    t = s(10476) + i * 0.217
    n("vcP" if i % 2 else "cbP", [41, 48, 41, 48, 46, 53, 46, 53, 45, 52, 45, 52, 45][i], t, 0.35, 0.4, hall=0.35, rel=0.25, human=0.006)

# ── one man in the crowd ────────────────────────────────────────────────────
st([45, 57], s(10664), 1.7, 0.28, SOFT, att=0.4, rel=0.5)
for f, q, d in [(10674, 69, 0.5), (10706, 70, 0.4), (10735, 69, 0.6)]:
    n("cl", q, s(f), d, 0.36, hall=0.55, att=0.08, rel=0.4, shape=SOFT)
for a, q in [("vcT", 38), ("vcT", 39), ("vlaT", 62), ("vlnT", 63)]:  # the bandage: the dead's two notes
    n(a, q, s(10762), 1.55, 0.4, hall=0.55, att=0.35, rel=0.5, shape=SWELL)
for i, (q, d) in enumerate([(74, 0), (75, 0.22)]):
    n("glock", q, s(10771) + d, 1.8, 0.3, hall=0.65, rel=1.1, human=0)
n("cb", 38, s(10771), 1.4, 0.4, hall=0.5, att=0.1, rel=0.6, shape=DOWN)


# ── the clockwork of the dial, the hush, the number ─────────────────────────
def clock(a, b, root, v=0.34):
    i, t = 0, a
    while t < b:
        k = (t - a) / max(0.1, b - a)
        n("vcP" if i % 2 else "cbP", root + [0, 7, 0, 7][i % 4], t, 0.3, v + 0.1 * k, hall=0.35, rel=0.2, human=0.003)
        n("vlaP", root + [24, 19, 27, 19][i % 4], t + 0.11, 0.25, (v - 0.08) + 0.1 * k, hall=0.4, rel=0.2, human=0.003)
        i, t = i + 1, t + 0.22


def spin(a, b, top):
    """the runner slows down: notes further and further apart, then nothing before the number"""
    t, g = a, 0.055
    i = 0
    while t < b - 0.28:
        n("vlnS" if i % 2 else "vlaS", top - (i % 5), t, 0.12, 0.3, hall=0.4, rel=0.1, human=0.002)
        t, g, i = t + g, g * 1.17, i + 1


clock(s(10880), s(10998), 38)
n("glock", 86, s(10952), 1.4, 0.28, hall=0.6, rel=0.9, human=0.002)
spin(s(11006), s(11089), 69)
F.hit(s(11091), 0.66, 0, 38)  # 45: he is there
c("tbn", [38, 39], s(11091), 0.95, 0.55, hall=0.55, att=0.03, rel=0.8, shape=DOWN, voices=2)
st([38, 45, 62, 63], s(11093), 1.0, 0.36, DOWN, att=0.05, rel=0.6)

# ── on every island: four marks, four horns ─────────────────────────────────
F.swell(s(11184), 0.8, -5)
for i, (lo, hi) in enumerate([(38, 62), (39, 63), (41, 65), (45, 69)]):
    t = s(11184 + i * 9)
    n("bd", 60, t, 1.6, 0.5 + i * 0.05, hall=0.45, rel=0.9, human=0)
    n("horn", hi, t, 1.4 - i * 0.15, 0.56, hall=0.6, att=0.03, rel=0.8, shape=DOWN, voices=2)
    n("tbn", lo, t, 1.2 - i * 0.15, 0.5, hall=0.55, att=0.03, rel=0.7, shape=DOWN)
    n("glock", hi + 24, t, 1.6, 0.26, hall=0.65, rel=1.0, human=0)
st([38, 50, 57, 62, 65], s(11236), 1.5, 0.36, SOFT, att=0.4, rel=0.9)


# ── JUNIPER asks: D E F A, twice ────────────────────────────────────────────
def asks(t0, up=0, v=0.46):
    for i, (q, d) in enumerate([(62, 0.42), (64, 0.42), (65, 0.42), (69, 1.5)]):
        t = t0 + i * 0.42
        n("cl", q + up, t, d, v, hall=0.55, att=0.06, rel=0.45, shape=FLAT if i < 3 else SOFT)
        n("vln", q + up + 12, t, d, v * 0.62, hall=0.5, att=0.12, rel=0.5, shape=SOFT, voices=1)
        n("harp", q + up - 12, t, 1.3, 0.36, hall=0.5, rel=0.8)


asks(s(11300))
st([50, 57, 65], s(11300), 2.3, 0.3, SOFT, att=0.4, rel=0.7)
n("ob", 74, s(11386), 0.7, 0.3, hall=0.55, att=0.08, rel=0.4, shape=SOFT)
clock(s(11436), s(11500), 38, 0.3)
n("glock", 86, s(11473), 1.2, 0.26, hall=0.6, rel=0.8, human=0.002)
spin(s(11508), s(11590), 72)
n("timp", 45, s(11591), 1.4, 0.5, hall=0.45, rel=0.8, human=0)  # 63: no
c("bsn", [45, 51], s(11592), 0.6, 0.44, hall=0.45, att=0.03, rel=0.5, shape=DOWN)
for i, q in enumerate([69, 68, 67, 66, 65, 64, 63]):  # seven lamps say no, one after the other
    n("vlnP", q, s(11636 + i * 7), 0.35, 0.42, hall=0.45, rel=0.25, human=0.002)
    n("vcP", q - 24, s(11636 + i * 7), 0.4, 0.4, hall=0.4, rel=0.25, human=0.002)
F.hit(s(11684), 0.4, -4, 38)
# nobody wants to roll up their sleeves for a machine: a small, offended dance
for f, q in [(11734, 50), (11752, 57), (11768, 53), (11782, 57), (11801, 51), (11812, 58), (11836, 55), (11860, 49)]:
    n("bsnS", q, s(f), 0.24, 0.46, hall=0.4, rel=0.18, human=0.006)
    n("vlaP", q + 12, s(f) + 0.13, 0.3, 0.32, hall=0.4, rel=0.2, human=0.006)
asks(s(11926), 2, 0.48)
st([52, 59, 67], s(11926), 1.9, 0.32, SOFT, att=0.3, rel=0.6)
clock(s(12004), s(12030), 40, 0.3)
spin(s(12032), s(12098), 74)
n("timp", 45, s(12099), 1.4, 0.55, hall=0.45, rel=0.8, human=0)  # 80: no again
c("bsn", [44, 50], s(12100), 0.6, 0.46, hall=0.45, att=0.03, rel=0.5, shape=DOWN)
for i, q in enumerate([57, 51]):
    n("vcP", q, s([12154, 12164][i]), 0.5, 0.56, hall=0.4, rel=0.35, human=0)
    n("cbP", q - 12, s([12154, 12164][i]), 0.5, 0.5, hall=0.4, rel=0.35, human=0)

# ── out of the window, over to LEDGER ───────────────────────────────────────
for i, q in enumerate([43, 50, 55, 58, 62, 67, 70, 74, 79]):
    n("harp", q, s(12182) + i * 0.065, 1.6, 0.42, hall=0.5, rel=1.0)
st([43, 50, 58, 62, 67], s(12190), 0.9, 0.4, UP, att=0.4, rel=0.5)
B = 0.268
walk = [43, 50, 46, 50, 42, 50, 45, 50, 43, 50, 46, 53, 48, 51, 50, 42]
tune = {0: 67, 2: 70, 3: 69, 4: 66, 6: 69, 8: 67, 10: 74, 11: 72, 12: 70}
for i in range(13):
    t = s(12238) + i * B
    n("cbP" if i % 2 == 0 else "vcP", walk[i], t, 0.5, 0.52 if i % 4 == 0 else 0.38, hall=0.35, rel=0.3, human=0.005)
    if i % 2:
        c("vlaP", [58, 62] if i < 8 else [57, 60], t, 0.35, 0.3, hall=0.4, rel=0.25, human=0.005)
    if i in tune:
        n("bsnS", tune[i] - 12, t, 0.35, 0.48, hall=0.4, rel=0.2, human=0.006)
        n("clS", tune[i], t, 0.3, 0.38, hall=0.45, rel=0.2, human=0.006)
# THE WALL is built: four blows, then a march in the cellos
for i, f in enumerate([12446, 12458, 12476, 12490]):
    n("anvil", 60, s(f), 1.2, 0.5, hall=0.5, rel=0.7, human=0)
    n("giant", 60, s(f), 1.2, 0.55, hall=0.4, rel=0.6, human=0)
    c("tbn", [[43, 50], [43, 50], [46, 53], [48, 55]][i], s(f), 0.35, 0.56, hall=0.5, att=0.02, rel=0.4, shape=DOWN, voices=2)
i, t = 0, s(12506)
while t < s(12622):
    n("vcS", [43, 43, 46, 43, 45, 43, 42, 43][i % 8], t, 0.18, 0.42, hall=0.35, rel=0.14, human=0.004)
    if i % 4 == 0:
        n("cbP", 43, t, 0.4, 0.46, hall=0.35, rel=0.3, human=0.004)
    i, t = i + 1, t + B / 2
n("glock", 91, s(12605), 1.2, 0.26, hall=0.6, rel=0.8, human=0.002)
spin(s(12628), s(12707), 74)
for i, q in enumerate([79, 83, 86, 91]):  # 5
    n("glock", q, s(12708) + i * 0.05, 1.8, 0.32, hall=0.65, rel=1.1, human=0)
    n("harp", q - 12, s(12708) + i * 0.05, 1.5, 0.46, hall=0.5, rel=0.9, human=0)
F.swell(s(12752), 0.75, -2)
F.hit(s(12753), 0.95, 1, 43)  # the gate comes down
n("gong", 60, s(12753), 2.4, 0.4, hall=0.6, rel=1.2, human=0)
c("tbn", [43, 50, 55], s(12754), 1.15, 0.78, hall=0.55, att=0.02, rel=0.8, shape=DOWN, voices=2)
c("horn", [59, 62, 67], s(12754), 1.15, 0.72, hall=0.55, att=0.02, rel=0.8, shape=DOWN, voices=2)
st([43, 55, 62, 67, 71], s(12754), 1.2, 0.56, DOWN, att=0.04, rel=0.9)

# ── real recorded effects ───────────────────────────────────────────────────
F.bed("2443", 0, s(10450), -10, off=33, lp=420, fi=0.05, fo=0.3, hall=0.3)
F.bed("1046", s(10440), s(11300), -5, off=18, lp=5200, fi=0.5, fo=0.8)  # water under the pier
F.bed("2573", s(10446), s(10760), -8, off=24, lp=6500, fi=0.5, fo=1.0)
F.bed("3346", s(10450), s(11180), -5, off=58, lp=3000, fi=0.6, fo=0.6, hall=0.2)  # a thousand voices, no words
F.bed("3202", s(10500), s(10760), -7, off=3, lp=2600, fi=0.6, fo=0.8)
F.shot("3507", s(10474), -23, d=2.6, lp=900, pan=0.4, hall=0.5, peak=False)
F.shot("1251", s(10766), -25, off=0.4, d=0.7, lp=5200, pan=0.05, hall=0.15, peak=False)  # the sleeve
F.shot("1251", s(10872), -27, off=2.2, d=0.5, lp=4600, pan=0.05, hall=0.15, peak=False)
F.bed("2443", s(11170), s(11330), -5, off=12, lp=1700, hp=80, fi=0.4, fo=0.5)
F.bed("2443", s(11300), s(12240), -11, off=44, lp=520, fi=0.5, fo=0.3, hall=0.3)  # wind outside the council room
F.bed("0467", s(11320), s(12200), -15, off=0.2, lp=260, fi=0.6, fo=0.4, hall=0.3)
for i in range(7):
    F.shot("3061", s(11636 + i * 7), -27, d=0.25, lp=3200, pan=-0.35 + i * 0.1, hall=0.35)
F.shot("1251", s(11790), -28, off=0.4, d=0.8, lp=4600, pan=0.1, hall=0.25, peak=False)
F.bed("2443", s(12190), F.dur - 0.2, -6, off=20, lp=1500, hp=80, fi=0.4, fo=0.8)
F.bed("1046", s(12220), F.dur - 0.2, -8, off=50, lp=2600, fi=0.6, fo=0.8)
F.bed("3202", s(12240), s(12300), -3, off=5, lp=2300, fi=0.1, fo=0.3, speed=0.95)  # the guards march in
for i in range(5):
    F.shot("0792", s(12334 + i * 5), -27, loud=True, d=0.4, lp=1500, pan=-0.4 + i * 0.2, hall=0.2)
    F.shot("0792", s(12354 + i * 5), -25, loud=True, d=0.45, lp=1500, pan=-0.4 + i * 0.2, hall=0.2)
for i, f in enumerate([12446, 12458, 12476, 12490]):
    F.shot("1771", s(f), -18, d=1.2, lp=1500, pan=[-0.2, 0.2, -0.35, 0.35][i], hall=0.45, speed=0.62)
F.shot("1092", s(12500), -22, d=0.6, lp=3600, hall=0.4)  # floodlights
F.shot("2358", s(12738), -20, d=0.6, lp=2400, hall=0.4, peak=False)
F.shot("1771", s(12752), -12, d=2.0, lp=1300, hall=0.6, speed=0.5)
F.shot("3062", s(12756), -18, d=0.9, lp=2200, hall=0.5)

F.finish("p5", check=[(s(10460), s(10520), "F"), (s(10532), s(10595), "Bb"), (s(10605), s(10655), "Am"), (s(10780), s(10850), "D Eb"), (s(11100), s(11150), "D Eb"), (s(11245), s(11290), "Dm"), (s(11350), s(11420), "Dm"), (s(11960), s(12000), "Em"), (s(12260), s(12430), "Gm"), (s(12760), s(12815), "G")], level=-9.1, fxlevel=2.0)
