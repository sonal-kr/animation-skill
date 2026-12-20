"""Zombie Island, Part 19 (frames 45230 to 47670): day 120, three questions, test one.
New: LAST PULL (the ISLAND theme as a fast ostinato under helicopters), STATION (JUNIPER in D major, first time without a question mark), NOT FOR SALE (LEDGER's waltz, the last bar missing), BALLOONS (CINDER's three notes rising on harp, then dropped), THE REPORT (THE REFEREE's bare fifths, one timpani per question).
Returns: the dead's two notes, the dial's clockwork."""
from film import DOWN, FLAT, SOFT, SWELL, UP, Film

F = Film(45230, 2440)
s, n, c, st = F.s, F.n, F.c, F.strings


def spin(a, b, top):
    t, g, i = a, 0.055, 0
    while t < b - 0.28:
        n("vlnS" if i % 2 else "vlaS", top - (i % 5), t, 0.12, 0.3, hall=0.4, rel=0.1, human=0.002)
        t, g, i = t + g, g * 1.17, i + 1


# ── LAST PULL ───────────────────────────────────────────────────────────────
F.hit(s(45286), 0.7, -1, 38)
c("horn", [50, 57, 62], s(45286), 1.2, 0.46, hall=0.65, att=0.05, rel=0.7, shape=DOWN, voices=2)
t, i = s(45330), 0
while t < s(45600):
    k = min(1.0, i / 24)
    n("vcS", [50, 57, 62, 57, 53, 57, 64, 57][i % 8], t, 0.11, 0.28 + 0.14 * k, hall=0.42, rel=0.1, human=0.003)
    n("vlaS", [62, 65, 69, 65, 62, 64, 69, 64][i % 8], t + 0.067, 0.1, 0.22 + 0.14 * k, hall=0.44, rel=0.09, human=0.003)
    if i % 8 == 0:
        n("cbP", [38, 41, 43, 39][i // 8 % 4], t, 0.5, 0.48, hall=0.42, rel=0.35, human=0.002)
        n("bd", 60, t, 0.7, 0.26, hall=0.45, rel=0.45, human=0)
    i, t = i + 1, t + 0.134
for f, q in [(45392, 62), (45422, 69), (45452, 65), (45491, 63), (45526, 62), (45558, 57)]:
    c("horn", [q - 12, q], s(f), 0.44, 0.38, hall=0.6, att=0.04, rel=0.3, shape=DOWN)
for j, (f, ch) in enumerate([(45636, [50, 57]), (45648, [53, 60]), (45660, [57, 64]), (45672, [62, 69])]):  # four rings
    c("horn", ch, s(f), 0.6 if j < 3 else 1.1, 0.42 + 0.03 * j, hall=0.62, att=0.03, rel=0.45, shape=DOWN, voices=2)
    n("glock", ch[1] + 12, s(f), 1.1, 0.24, hall=0.65, rel=0.8, human=0)
F.hit(s(45684), 0.6, -1, 38)

# ── STATION ─────────────────────────────────────────────────────────────────
for a, q in [("vcT", 50), ("vlaT", 57), ("vlaT", 62), ("vlnT", 66)]:
    n(a, q, s(45742), 4.0, 0.22, hall=0.62, att=0.8, rel=0.5, shape=SOFT)
for f, q, d in [(45750, 74, 0.3), (45767, 76, 0.3), (45804, 78, 0.5), (45844, 81, 0.4), (45865, 78, 0.3), (45880, 76, 0.3)]:
    n("cl", q - 12, s(f), d, 0.34, hall=0.58, att=0.04, rel=0.25, shape=SOFT)
    n("harp", q, s(f), 0.9, 0.24, hall=0.55, rel=0.7, human=0.004)
st([50, 57, 62, 66, 69, 74], s(45906), 1.5, 0.34, SWELL, att=0.1, rel=0.6)
for i, q in enumerate([74, 78, 81, 86, 90]):
    n("glock", q, s(45907) + i * 0.07, 1.5, 0.22, hall=0.7, rel=1.0, human=0)
for f, q in [(46052, 57), (46064, 55), (46076, 54), (46090, 50)]:
    n("vcP", q, s(f), 0.4, 0.4, hall=0.45, rel=0.3, human=0.002)
for i in range(4):
    n("harp", [62, 69][i % 2], s(46100) + i * 0.16, 0.3, 0.24, hall=0.45, rel=0.2, human=0.002)
spin(s(46144), s(46234), 74)
F.hit(s(46235), 0.45, -3, 38)
for i, q in enumerate([74, 78, 81, 86, 90]):
    n("glock", q, s(46235) + i * 0.05, 1.4, 0.26, hall=0.65, rel=0.9, human=0)
    n("harp", q - 12, s(46235) + i * 0.05, 1.1, 0.4, hall=0.5, rel=0.8, human=0)

# ── NOT FOR SALE: the waltz on two pans ─────────────────────────────────────
B = 0.31
bars = [(43, [58, 62]), (38, [57, 60]), (43, [58, 62]), (46, [62, 65])]
tune = {0: 74, 1: 73, 2: 74, 3: 69, 5: 72, 6: 70, 7: 69, 8: 70}
for i in range(10):
    t = s(46288) + i * B
    lo, up = bars[(i // 3) % 4]
    if i % 3 == 0:
        n("cbP", lo, t, 0.5, 0.46, hall=0.4, rel=0.3, human=0.005)
        n("bsnS", lo + 12, t, 0.24, 0.34, hall=0.4, rel=0.15, human=0.005)
    else:
        c("vlaP", up, t, 0.3, 0.32, hall=0.42, rel=0.2, human=0.005)
    if i in tune:
        n("clS", tune[i], t, 0.26, 0.4, hall=0.45, rel=0.2, human=0.006)
for i in range(18):  # coins
    n("glock", [79, 82, 86, 91][i % 4], s(46304) + i * 0.085, 0.35, 0.12, hall=0.55, rel=0.25, human=0.004)
spin(s(46396), s(46464), 74)
F.hit(s(46465), 0.6, -1, 43)
c("tbn", [43, 49], s(46466), 0.8, 0.54, hall=0.55, att=0.03, rel=0.5, shape=DOWN, voices=2)
for i in range(7):
    n("glock", 91 - i * 3, s(46478) + i * 0.07, 0.3, 0.16, hall=0.5, rel=0.2, human=0.006)

# ── BALLOONS ────────────────────────────────────────────────────────────────
for a, q in [("vcT", 50), ("vlaT", 57)]:
    n(a, q, s(46532), 2.4, 0.2, hall=0.6, att=0.6, rel=0.4, shape=SOFT)
for i in range(14):
    n("harp", 62 + [0, 4, 7, 12, 16, 19][i % 6] + 4 * (i // 6), s(46560) + i * 0.1, 0.6, 0.22 + 0.006 * i, hall=0.58, rel=0.4, human=0.004)
for f, q in [(46592, 69), (46625, 73), (46656, 76)]:
    n("vln", q, s(f), 0.55, 0.28, hall=0.6, att=0.1, rel=0.4, shape=SWELL)
spin(s(46690), s(46760), 76)
n("timp", 45, s(46761), 1.0, 0.44, hall=0.45, rel=0.7, human=0)
c("tbn", [45, 51], s(46761), 0.7, 0.46, hall=0.55, att=0.03, rel=0.5, shape=DOWN, voices=2)
for i in range(10):  # they come down
    n("harp", 86 - i * 3, s(46838) + i * 0.045, 0.3, 0.3, hall=0.5, rel=0.2, human=0.002)
F.hit(s(46866), 0.5, -3, 45)

# ── THE REPORT ──────────────────────────────────────────────────────────────
F.swell(s(46958), 0.4, -8)
for f, v in [(46962, 0.5), (46972, 0.62), (47032, 0.6)]:
    n("timp", 38, s(f), 1.0, v, hall=0.5, rel=0.7, human=0)
st([38, 45, 50, 57], s(46972), 0.9, 0.34, DOWN, att=0.04, rel=0.6)
for i, q in enumerate([69, 74, 81]):
    n("glock", q + 12, s(47032) + i * 0.06, 1.4, 0.2, hall=0.7, rel=1.0, human=0)
for i, f in enumerate([47050, 47060, 47070, 47080]):  # four walls go up
    n("giant", 60, s(f + 24), 0.5, 0.26, hall=0.45, rel=0.35, human=0)
for a, q in [("cb", 38), ("vcT", 45), ("vcT", 50)]:
    n(a, q, s(47100), 4.4, 0.2, hall=0.6, att=0.8, rel=0.5, shape=SOFT)
for f, q in [(47206, 62), (47240, 63), (47304, 62)]:  # three walls break
    n("timp", 38, s(f), 0.8, 0.46, hall=0.45, rel=0.6, human=0)
    c("tbn", [q - 24, q - 18], s(f), 0.6, 0.46, hall=0.55, att=0.03, rel=0.4, shape=DOWN, voices=2)
    for i in range(4):
        n("vlaS", q + [0, 1, 0, 3][i], s(f) + 0.1 + i * 0.09, 0.1, 0.34, hall=0.45, rel=0.1, human=0.003)
for a, q in [("vcT", 50), ("vlaT", 57), ("vlaT", 62), ("vlnT", 66)]:  # one stands
    n(a, q, s(47376), 1.6, 0.26, hall=0.62, att=0.3, rel=0.5, shape=SWELL)
n("horn", 62, s(47435), 0.9, 0.42, hall=0.62, att=0.04, rel=0.6, shape=DOWN, voices=2)
for a, q in [("vlnT", 86), ("vlnT", 87), ("vcT", 38)]:  # and the cold store
    n(a, q, s(47484), 2.6, 0.22, hall=0.65, att=0.3, rel=0.5, shape=SOFT)
for f, q in [(47496, 81), (47510, 80), (47592, 74), (47639, 75)]:
    n("glock", q, s(f), 1.4, 0.24, hall=0.7, rel=1.0, human=0)
    n("harp", q - 12, s(f), 1.0, 0.26, hall=0.55, rel=0.8, human=0)

# ── real recorded effects ───────────────────────────────────────────────────
F.bed("0263", s(45290), s(45616), -12, off=3, lp=2600, hp=60, fi=1.6, fo=0.3, hall=0.15)
F.bed("0266", s(45236), s(45616), -15, off=10, lp=2400, fi=0.4, fo=0.3, hall=0.2)
F.bed("2443", s(45612), s(45740), -15, off=8, lp=1600, fi=0.3, fo=0.4, hall=0.2)
for f, k, p in [(45440, "2107", -0.2), (45540, "2110", 0.2)]:
    F.shot(k, s(f), -20, d=1.2, lp=1900, pan=p, hall=0.45, peak=False)
for i, f in enumerate([45500, 45534, 45560, 45590]):
    F.shot("1519", s(f), -17, d=0.9, lp=2400, pan=0.1 * (i - 1), hall=0.35, speed=1.1)
F.shot("1092", s(45904), -15, d=0.6, lp=3200, hall=0.45)
F.bed("0266", s(45740), s(46272), -23, off=34, lp=1000, fi=0.5, fo=0.4, hall=0.3)
F.shot("2358", s(46060), -18, d=0.5, lp=2600, hall=0.35, peak=False)
F.shot("1771", s(46466), -13, d=1.0, lp=1700, hall=0.45, speed=0.7)
F.bed("3346", s(46518), s(46884), -18, off=20, lp=1500, fi=0.5, fo=0.4, hall=0.35)
F.shot("3062", s(46866), -14, d=0.35, lp=3400, hall=0.35)
for f in (47212, 47246, 47310):
    F.shot("1771", s(f), -11, d=1.1, lp=1500, hall=0.5, speed=0.6)
F.bed("1157", s(47436), F.dur - 0.1, -19, off=6, lp=700, fi=0.8, fo=0.3, hall=0.3)
F.shot("0446", s(47490), -17, d=1.2, lp=3000, hall=0.45, speed=0.9)

F.finish("p19", check=[(s(45290), s(45330), "D A"), (s(45340), s(45480), "Dm"), (s(45780), s(45880), "D F# A"), (s(45915), s(45960), "D F# A"), (s(46300), s(46370), "Gm"), (s(46980), s(47020), "D A"), (s(47380), s(47450), "D F#")], level=-9.0, fxlevel=4.0)
