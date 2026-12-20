"""Zombie Island, Part 18 (frames 42790 to 45230): somebody says yes.
New: THE CALL (JUNIPER's four notes sent down a wire on harp and glockenspiel, answered by one oboe), YES (the missing A arrives, the whole orchestra opens in D major), UNFINISHED (LEDGER's walk over creaking basses), EIGHT DOORS (the cold chord, a voice more for every door), VOTED OUT (the town band finds its tune again), DAWN (THE PEOPLE in F, strings only, sun).
Returns: THE WALL, the dial's clockwork, the diary's harp."""
from film import DOWN, FLAT, SOFT, SWELL, UP, Film

F = Film(42790, 2440)
s, n, c, st = F.s, F.n, F.c, F.strings


def spin(a, b, top):
    t, g, i = a, 0.055, 0
    while t < b - 0.28:
        n("vlnS" if i % 2 else "vlaS", top - (i % 5), t, 0.12, 0.3, hall=0.4, rel=0.1, human=0.002)
        t, g, i = t + g, g * 1.17, i + 1


# ── not alone ───────────────────────────────────────────────────────────────
n("cb", 38, s(42792), 3.1, 0.2, hall=0.7, att=0.6, rel=0.6, shape=SOFT)
for f in (42800, 42852, 42904):
    n("bd", 60, s(f), 0.5, 0.2, hall=0.45, rel=0.4, human=0)
    n("bd", 60, s(f) + 0.19, 0.4, 0.13, hall=0.45, rel=0.35, human=0)
for f, q in [(42821, 62), (42846, 64), (42877, 65)]:
    n("harp", q, s(f), 1.3, 0.28, hall=0.65, rel=1.0, human=0.004)
# THE CALL
for i in range(14):
    n("harp", [74, 76, 77, 74, 76, 77, 79][i % 7] + (12 if i > 9 else 0), s(42966) + i * 0.1, 0.3, 0.24 + 0.006 * i, hall=0.6, rel=0.25, human=0.001)
    n("glock", [86, 88, 89][i % 3], s(42966) + i * 0.1 + 0.05, 0.5, 0.12, hall=0.7, rel=0.4, human=0.001)
for a, q in [("vlaT", 57), ("vlnT", 65), ("vcT", 50)]:
    n(a, q, s(42976), 5.0, 0.18, hall=0.6, att=0.8, rel=0.6, shape=SOFT)
for f, q, d in [(43087, 74, 0.3), (43110, 76, 0.35), (43133, 77, 0.5)]:  # asks one more time
    n("cl", q - 12, s(f), d, 0.32, hall=0.55, att=0.04, rel=0.25, shape=SOFT)
for i in range(3):
    n("harp", [62, 69][i % 2], s(43148) + i * 0.1, 0.3, 0.24, hall=0.45, rel=0.2, human=0.002)
spin(s(43168), s(43246), 74)
for i, q in enumerate([74, 77, 81]):
    n("glock", q, s(43247) + i * 0.05, 1.3, 0.24, hall=0.65, rel=0.9, human=0)
for f, q, d in [(43314, 74, 0.25), (43324, 76, 0.3), (43338, 81, 0.9)]:  # the A, at last
    n("ob", q, s(f), d, 0.42, hall=0.6, att=0.04, rel=0.5, shape=SWELL)
for a, q in [("vcT", 50), ("vlaT", 57), ("vlaT", 62), ("vlnT", 66), ("vlnT", 69)]:
    n(a, q, s(43340), 1.15, 0.32, hall=0.6, att=0.6, rel=0.1, shape=UP)
# YES
F.hit(s(43410), 0.85, 1, 38)
st([38, 50, 57, 62, 66, 69, 74], s(43410), 2.3, 0.44, SWELL, att=0.06, rel=0.8)
c("horn", [62, 66, 69], s(43411), 1.9, 0.54, hall=0.65, att=0.04, rel=0.8, shape=DOWN, voices=2)
c("tbn", [38, 45, 50], s(43411), 1.6, 0.46, hall=0.6, att=0.04, rel=0.7, shape=DOWN, voices=2)
for i, q in enumerate([74, 76, 78, 81, 86, 88, 90, 93]):
    n("glock", q, s(43412) + i * 0.07, 1.6, 0.22, hall=0.7, rel=1.0, human=0)
    n("harp", q - 12, s(43412) + i * 0.07, 1.2, 0.36, hall=0.55, rel=0.8, human=0)
for f, q in [(43466, 62), (43478, 64), (43488, 66), (43500, 69)]:
    n("horn", q, s(f), 0.3 if q < 69 else 1.0, 0.5, hall=0.6, att=0.03, rel=0.4, shape=DOWN, voices=2)
for f, q in [(43570, 57), (43578, 54), (43586, 50)]:
    n("vcP", q, s(f), 0.5, 0.42, hall=0.5, rel=0.35, human=0)
# the diary, resolved
for a, q in [("vcT", 50), ("vlaT", 57), ("vlaT", 62), ("vlnT", 66)]:
    n(a, q, s(43640), 4.9, 0.2, hall=0.65, att=0.8, rel=0.8, shape=SOFT)
for f, q in [(43722, 74), (43742, 76), (43759, 73), (43822, 74), (43837, 76), (43865, 78), (43890, 81)]:
    n("harp", q, s(f), 1.5, 0.3, hall=0.55, rel=1.1)
    n("glock", q + 12, s(f), 1.5, 0.16, hall=0.7, rel=1.1)

# ── the guards come back ────────────────────────────────────────────────────
n("giant", 60, s(43952), 0.7, 0.45, hall=0.4, rel=0.4, human=0)
mar = [55, None, 58, 57, 55, None, 62, None, 60, None, 58, 57]
for i in range(12):
    t, v = s(43964) + i * 0.25, 0.5 + 0.045 * i
    n("cbP", [43, 50, 46, 50][i % 4], t, 0.35, 0.46 * v + 0.1, hall=0.42, rel=0.22, human=0.004)
    if i % 2 == 0:
        n("timp", 43, t, 0.4, 0.34 * v, hall=0.45, rel=0.3, human=0.002)
    if mar[i]:
        n("horn", mar[i], t, 0.22, 0.5 * v, hall=0.6 - 0.01 * i, att=0.03, rel=0.18, shape=DOWN, voices=2 if i > 4 else 1)
for i in range(16):  # coins
    n("glock", [79, 82, 86, 91][i % 4], s(43970) + i * 0.085, 0.4, 0.13, hall=0.55, rel=0.3, human=0.004)
for f in (44052, 44076, 44100):
    n("giant", 60, s(f), 0.7, 0.36, hall=0.5, rel=0.5, human=0)
c("horn", [55, 62, 67], s(44102), 0.7, 0.48, hall=0.55, att=0.03, rel=0.5, shape=DOWN, voices=2)
# UNFINISHED
for a, q in [("cb", 43), ("vcT", 43), ("vcT", 44)]:
    n(a, q, s(44166), 2.0, 0.28, hall=0.55, att=0.7, rel=0.15, shape=UP)
for i, (f, q) in enumerate([(44170, 55), (44180, 58), (44207, 57), (44232, 55), (44252, 54)]):
    n("bsnS", q, s(f), 0.16, 0.38, hall=0.45, rel=0.12, human=0.004)
for i in range(7):  # it creaks
    n("cbP", 38 + (i % 2), s(44216) + i * 0.16 - 0.006 * i * i, 0.2, 0.3 + 0.03 * i, hall=0.45, rel=0.15, human=0.004)
F.hit(s(44286), 0.95, 2, 38)
c("tbn", [38, 44, 49], s(44287), 1.3, 0.64, hall=0.6, att=0.02, rel=0.8, shape=DOWN, voices=2)
for i in range(9):
    n("vcS", 57 - i * 2, s(44292) + i * 0.06, 0.1, 0.4, hall=0.5, rel=0.1, human=0.004)
for f, q in [(44400, 62), (44406, 61), (44412, 58), (44418, 57), (44424, 54), (44430, 50)]:  # six
    n("vlaP", q, s(f), 0.3, 0.32, hall=0.55, rel=0.25, human=0)

# ── Cinder's ring ───────────────────────────────────────────────────────────
for i in range(14):
    t = s(44484) + i * 0.262
    n("cbP", [38, 38, 39, 38][i % 4], t, 0.4, 0.46, hall=0.45, rel=0.26, human=0.004)
    n("vcS", [50, 51, 50, 53][i % 4], t + 0.131, 0.14, 0.34, hall=0.45, rel=0.12, human=0.004)
    if i % 4 == 0:
        c("tbn", [38, 45], t, 0.7, 0.38, hall=0.55, att=0.05, rel=0.35, shape=DOWN, voices=2)
for i in range(16):  # sixteen
    n("vlnP", 86 - i, s(44572) + i * 0.044, 0.16, 0.3, hall=0.5, rel=0.12, human=0.002)
for i in range(8):  # eight, lime
    n("glock", [86, 87][i % 2], s(44666) + i * 0.07, 0.7, 0.2, hall=0.65, rel=0.5, human=0)
i, t = 0, s(44700)
while t < s(44756):
    n("vlnS" if i % 2 else "vlaS", [62, 63, 69, 70][i % 4] + 12 * (i // 6 % 2), t, 0.1, 0.32, hall=0.4, rel=0.08, human=0.003)
    i, t = i + 1, t + 0.08
# EIGHT DOORS
for i in range(8):
    f = 44779 + i * 7
    n(["vcT", "vcT", "vlaT", "vlaT", "vlnT", "vlnT", "vlnT", "vlnT"][i], [45, 50, 57, 62, 65, 69, 76, 81][i], s(f), (44906 - f) / 60, 0.2, hall=0.65, att=0.06, rel=0.1, shape=SOFT)
    n("glock", [74, 77, 81, 86, 89, 93, 98, 101][i], s(f), 1.0, 0.15, hall=0.7, rel=0.7, human=0)
spin(s(44838), s(44906), 74)
for i, q in enumerate([74, 77, 81, 86]):
    n("glock", q, s(44907) + i * 0.05, 1.2, 0.24, hall=0.65, rel=0.8, human=0)

# ── VOTED OUT ───────────────────────────────────────────────────────────────
B = 0.2
tune = {0: 72, 2: 72, 3: 74, 4: 77, 6: 74}
for i in range(8):
    t = s(44960) + i * B
    n("cbP" if i % 4 == 0 else "vcP", [41, 48, 46, 48][i // 2 % 4], t, 0.25, 0.42, hall=0.4, rel=0.18, human=0.004)
    if i in tune:
        n("clS", tune[i], t, 0.16, 0.4, hall=0.45, rel=0.12, human=0.005)
for i, q in enumerate([81, 77, 72, 69, 65]):  # back into the box
    n("bsnS" if i > 2 else "clS", q - (12 if i > 2 else 0), s(45024) + i * 0.055, 0.1, 0.42, hall=0.45, rel=0.08, human=0.001)
F.hit(s(45050), 0.6, -2, 41)
st([41, 53, 60, 65, 69], s(45052), 0.9, 0.3, SOFT, att=0.1, rel=0.5)
# DAWN
for f in (45090, 45104, 45118, 45132):
    n("giant", 60, s(f), 0.6, 0.28, hall=0.5, rel=0.45, human=0)
for i, (q, d) in enumerate([([41, 53, 60, 65], 0.75), ([46, 53, 58, 65], 0.7), ([48, 55, 60, 64], 0.7), ([41, 53, 60, 69], 1.0)]):
    t = s(45100) + [0, 0.62, 1.2, 1.78][i]
    for a, p in zip(("vcT", "vcT", "vlaT", "vlnT"), q):
        n(a, p, t, d, 0.28 + 0.03 * i, hall=0.6, att=0.12, rel=0.4, shape=SWELL)
for f, q, d in [(45113, 72, 0.4), (45138, 77, 0.35), (45155, 76, 0.3), (45178, 74, 0.25), (45190, 77, 0.6)]:
    n("ob", q, s(f), d, 0.36, hall=0.6, att=0.04, rel=0.35, shape=SOFT)

# ── real recorded effects ───────────────────────────────────────────────────
F.bed("2443", s(42790), s(42984), -13, off=40, lp=900, hp=60, fi=0.1, fo=0.2, hall=0.25)
F.shot("3062", s(42958), -17, d=0.3, lp=3800, hall=0.3)
F.bed("0312", s(42966), s(43054), -23, off=2, lp=3600, hp=500, fi=0.1, fo=0.1, hall=0.2)
for f in (43040, 43062):
    F.shot("0063", s(f), -17, off=0.1, d=0.36, lp=4200, hall=0.35, peak=False)
F.shot("3062", s(43080), -17, d=0.3, lp=3800, hall=0.3)
F.bed("1157", s(43054), s(43420), -23, off=3, lp=600, fi=0.3, fo=0.2, hall=0.3)
F.shot("1092", s(43409), -12, d=0.7, lp=3200, hall=0.5)
F.bed("2443", s(43420), s(44156), -11, off=14, lp=1200, hp=70, fi=0.2, fo=0.4, hall=0.2)
for f, k, p in [(43444, "2107", 0.3), (43530, "2110", 0.5), (44060, "2112", -0.2), (44520, "2109", 0.2)]:
    F.shot(k, s(f), -19, d=1.2, lp=1900, pan=p, hall=0.5, peak=False)
for f in (44052, 44076, 44100, 44126, 44500, 44524, 44548, 45090, 45104, 45118):
    F.shot("1771", s(f), -12, d=1.1, lp=1250, hall=0.5, speed=0.55)
for i, f in enumerate([44204, 44228, 44252, 44270]):
    F.shot("0305", s(f), -14, d=0.7, lp=2400, pan=-0.2 + 0.13 * i, hall=0.4, peak=False, speed=0.6)
F.shot("1776", s(44286), -6, d=1.8, lp=1500, hall=0.5, speed=0.5)
F.shot("1022", s(44300), -9, off=0.4, d=2.2, lp=1800, hall=0.45, peak=False, speed=0.8)
F.bed("3346", s(44330), s(44478), -22, off=12, lp=900, fi=0.5, fo=0.3, hall=0.4)
F.bed("3545", s(44684), s(44758), -13, off=3, lp=3200, hp=150, fi=0.3, fo=0.2, hall=0.3)
F.bed("1157", s(44758), s(44946), -15, off=10, lp=900, fi=0.2, fo=0.3, hall=0.25)
for i in range(8):
    F.shot("0446", s(44779 + i * 7), -17, d=0.7, lp=3600, pan=-0.3 + 0.08 * i, hall=0.4)
F.shot("0812", s(45052), -17, d=1.2, lp=4200, hall=0.35, peak=False)
F.shot("1771", s(45042), -16, d=0.6, lp=2400, hall=0.35, speed=1.1)
F.bed("2573", s(45130), s(45230), -16, off=3, lp=4200, fi=0.6, fo=0.1, hall=0.25)

F.finish("p18", check=[(s(42990), s(43050), "Dm"), (s(43415), s(43460), "D F# A"), (s(43660), s(43860), "D F#"), (s(43980), s(44060), "Gm"), (s(44290), s(44330), "D Ab"), (s(44500), s(44600), "D"), (s(44850), s(44900), "D A F"), (s(45060), s(45220), "F")], level=-9.0, fxlevel=6.0)
