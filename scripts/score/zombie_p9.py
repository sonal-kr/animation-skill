"""Zombie Island, Part 9 (frames 21096 to 23392): do you let them in?
New: UNDECIDED (pizzicato seesaw between D minor and F major that never lands), SIX (the dead's two notes as six little bells).
Returns: MEMORY (D E F A) as the question to the viewer, SPREADING, SEVEN YESES, THE GAME, LEDGER's walk, THE PEOPLE in F major for the one island that checks every arm."""
from film import DOWN, FLAT, SOFT, SWELL, UP, Film

F = Film(21096, 2296)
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


# ── every island: UNDECIDED ─────────────────────────────────────────────────
st([40, 47, 55], 0, 0.4, 0.24, DOWN, att=0.05, rel=0.5)
F.swell(s(21118), 0.35, -8)
for i in range(13):
    t = s(21124) + i * 0.185
    n("vcP" if i % 2 else "cbP", [38, 50, 41, 53][i % 4], t, 0.3, 0.4, hall=0.4, rel=0.2, human=0.003)
    c("vlaP", [[62, 69], [65, 69], [60, 65], [62, 65]][i % 4], t + 0.09, 0.25, 0.3, hall=0.45, rel=0.2, human=0.003)
for i, f in enumerate([21126, 21135, 21144, 21153]):
    n("glock", [86, 89, 84, 93][i], s(f), 1.3, 0.26, hall=0.6, rel=0.9, human=0)
F.swell(s(21270), 0.5, -7)

# ── your chair ──────────────────────────────────────────────────────────────
st([38, 45, 50], s(21290), 2.2, 0.26, SOFT, att=0.5, rel=0.9)
for i, (q, d) in enumerate([(62, 0.45), (64, 0.45), (65, 0.45), (69, 1.1)]):
    n("cl", q, s(21300) + i * 0.46, d, 0.36, hall=0.6, att=0.07, rel=0.45, shape=SOFT)
for i, q in enumerate([62, 65, 69, 74, 77]):
    n("harp", q, s(21420) + i * 0.09, 1.6, 0.32, hall=0.5, rel=1.0)
st([46, 53, 58, 65], s(21424), 1.4, 0.26, SOFT, att=0.4, rel=0.6)
for a, q in [("vlaT", 62), ("vlaT", 63), ("vcT", 38)]:
    n(a, q, s(21514), 1.3, 0.32, hall=0.5, att=0.35, rel=0.3, shape=UP)
n("glock", 87, s(21520), 1.4, 0.3, hall=0.6, rel=0.9, human=0)
t, g, i = s(21558), 0.13, 0
while t < s(21612):
    n(["vlaS", "vlnS", "vcS"][i % 3], [62, 63, 50, 69, 70, 51, 75, 74][i % 8], t, 0.1, 0.34 + 0.008 * i, hall=0.4, rel=0.08, human=0.004)
    t, g, i = t + g, max(0.05, g * 0.93), i + 1
F.hit(s(21613), 0.5, -3, 38)
# the question: MEMORY, and a heart
for i in range(5):
    n("timp", 38, s(21632) + i * 0.42, 0.6, 0.24, hall=0.4, rel=0.4, human=0)
for i, q in enumerate([74, 76, 77, 81]):
    n("glock", q, s(21654) + i * 0.2, 1.8, 0.34, hall=0.65, rel=1.2, human=0)
    n("harp", q - 12, s(21654) + i * 0.2, 1.5, 0.28, hall=0.5, rel=0.9, human=0)
for a, q in [("vlnT", 81), ("vlaT", 69)]:
    n(a, q, s(21690), 1.2, 0.2, hall=0.6, att=0.4, rel=0.2, shape=UP)
# yes, seven times
for i, q in enumerate([62, 64, 65, 69, 74, 76, 77]):
    tt = s(21774 + i * 3.4)
    n("horn", q - 12, tt, 0.3, 0.42, hall=0.55, att=0.03, rel=0.3, shape=DOWN)
    n("harp", q + 12, tt, 0.9, 0.34, hall=0.5, rel=0.6, human=0)
st([41, 53, 60, 65, 69], s(21798), 0.5, 0.38, DOWN, att=0.05, rel=0.4)
# but: doors, chain, lock
n("giant", 60, s(21826), 0.9, 0.5, hall=0.4, rel=0.5, human=0)
for i in range(9):
    n("vcP" if i % 2 else "cbP", [38, 45, 39, 46][i % 4], s(21842) + i * 0.1, 0.18, 0.42, hall=0.35, rel=0.12, human=0.003)
F.hit(s(21890), 0.7, 0, 38)
n("anvil", 60, s(21890), 1.0, 0.5, hall=0.5, rel=0.6, human=0)
c("tbn", [38, 45], s(21891), 0.8, 0.56, hall=0.55, att=0.03, rel=0.6, shape=DOWN, voices=2)
c("horn", [57, 60], s(21960), 0.6, 0.38, hall=0.6, att=0.06, rel=0.5, shape=SOFT)
st([41, 53, 57, 60], s(21960), 0.7, 0.28, SOFT, att=0.2, rel=0.5)

# ── six sleeves ─────────────────────────────────────────────────────────────
for a, q in [("vcT", 38), ("vcT", 39), ("vlaT", 62)]:
    n(a, q, s(22010), 1.9, 0.32, hall=0.55, att=0.5, rel=0.4, shape=SWELL)
for i in range(6):
    n("glock", [86, 87][i % 2] + (12 if i > 3 else 0), s(22020 + i * 9), 1.3, 0.3, hall=0.65, rel=0.9, human=0)
    n("cb", [38, 39][i % 2], s(22020 + i * 9), 0.4, 0.34, hall=0.45, att=0.04, rel=0.3, shape=DOWN)

# ── it holds ────────────────────────────────────────────────────────────────
for f, v in [(22141, 0.6), (22160, 0.5), (22171, 0.66), (22240, 0.4)]:
    n("giant", 60, s(f), 0.9, v, hall=0.4, rel=0.5, human=0)
    n("bd", 60, s(f), 1.0, v * 0.8, hall=0.45, rel=0.6, human=0)
for a, q in [("vcT", 38), ("vlaT", 57)]:
    n(a, q, s(22140), 1.0, 0.3, hall=0.5, att=0.2, rel=0.3, shape=SOFT)
clock(s(22188), s(22218), 38, 0.3)
n("glock", 86, s(22212), 1.1, 0.24, hall=0.6, rel=0.8, human=0.002)
spin(s(22224), s(22292), 74)
for i, q in enumerate([79, 83, 86, 91]):
    n("glock", q, s(22293) + i * 0.05, 1.8, 0.3, hall=0.65, rel=1.1, human=0)
    n("harp", q - 12, s(22293) + i * 0.05, 1.5, 0.42, hall=0.5, rel=0.9, human=0)
c("horn", [55, 59, 62], s(22294), 0.8, 0.46, hall=0.55, att=0.03, rel=0.6, shape=DOWN, voices=2)
for i in range(13):  # thirteen pairs of eyes
    n("vcP" if i % 2 else "vlaP", [62, 50, 60, 48, 58, 46, 57, 45, 55, 43, 53, 41, 38][i], s(22349 + i * 6.2), 0.3, 0.42, hall=0.45, rel=0.22, human=0.002)
for a, q in [("vcT", 38), ("vcT", 39), ("vlaT", 62), ("vlnT", 63)]:
    n(a, q, s(22360), 1.8, 0.34, hall=0.55, att=0.5, rel=0.5, shape=SWELL)
for f in (22400, 22440, 22471, 22492):
    n("giant", 60, s(f), 0.9, 0.5, hall=0.45, rel=0.5, human=0)
low = [(22462, 38, 0.8), (22506, 38, 0.9)]
for f, q, d in low:
    c("tbn", [q, q + 7], s(f), d, 0.46, hall=0.55, att=0.05, rel=0.6, shape=DOWN)
F.swell(s(22547), 0.6, -6)

# ── LEDGER: sign here ───────────────────────────────────────────────────────
B = 0.2
for i in range(38):
    tt = s(22556) + i * B
    if tt > s(22990):
        break
    n("cbP" if i % 2 == 0 else "vcP", [43, 50, 46, 50, 42, 50, 45, 50][i % 8], tt, 0.4, 0.44 if i % 4 == 0 else 0.32, hall=0.35, rel=0.25, human=0.004)
    if i % 2 and i < 22:
        c("vlaP", [58, 62] if i % 8 < 4 else [57, 60], tt, 0.3, 0.26, hall=0.4, rel=0.2, human=0.004)
    if i in (2, 4, 5, 8, 10, 11, 12, 16, 18):
        n("bsnS", {2: 55, 4: 58, 5: 57, 8: 55, 10: 62, 11: 60, 12: 58, 16: 55, 18: 54}[i], tt, 0.28, 0.42, hall=0.4, rel=0.18, human=0.005)
for i, q in enumerate([74, 79, 82]):
    n("glock", q, s(22657) + i * 0.16, 1.1, 0.24, hall=0.6, rel=0.7, human=0)
for a, q in [("vlaT", 62), ("vlaT", 63), ("vcT", 39)]:
    n(a, q, s(22752), 1.5, 0.32, hall=0.55, att=0.4, rel=0.3, shape=UP)
F.hit(s(22849), 0.6, -1, 43)
for i in range(12):  # twelve names
    n("vlnP", 79 - i, s(22850 + i * 5.4), 0.2, 0.42, hall=0.4, rel=0.14, human=0.002)
    n("vcP", 55 - i, s(22850 + i * 5.4), 0.25, 0.4, hall=0.4, rel=0.18, human=0.002)
c("tbn", [43, 50], s(22964), 0.55, 0.54, hall=0.5, att=0.02, rel=0.4, shape=DOWN, voices=2)
n("anvil", 60, s(22976), 0.8, 0.4, hall=0.45, rel=0.5, human=0)
F.swell(s(23022), 0.6, -6)

# ── THE PEOPLE: every arm ───────────────────────────────────────────────────
for a, ch, d in [(23040, [41, 53, 60, 65], 1.4), (23122, [46, 53, 58, 62], 1.0)]:
    st(ch, s(a), d, 0.28, SOFT, att=0.3, rel=0.6)
for f, q, d in [(23046, 72, 0.35), (23071, 74, 0.25), (23086, 77, 0.45), (23118, 76, 0.25), (23134, 74, 0.35), (23156, 72, 0.5)]:
    n("ob", q, s(f), d, 0.42, hall=0.5, att=0.05, rel=0.3, shape=FLAT)
for i in range(7):
    n("vcP" if i % 2 else "cbP", [41, 53, 45, 53, 46, 53, 48][i], s(23044) + i * 0.26, 0.35, 0.36, hall=0.4, rel=0.25, human=0.004)
n("glock", 86, s(23158), 1.1, 0.24, hall=0.6, rel=0.8, human=0.002)
spin(s(23174), s(23239), 72)
F.hit(s(23240), 0.56, -1, 45)
c("horn", [57, 60, 69], s(23241), 0.9, 0.5, hall=0.55, att=0.03, rel=0.6, shape=DOWN, voices=2)
st([41, 53, 60, 69], s(23241), 0.9, 0.36, DOWN, att=0.05, rel=0.5)
for i, q in enumerate([65, 67, 69, 72, 74, 77]):  # all six
    n("glock", q + 12, s(23310 + i * 7), 1.2, 0.3, hall=0.6, rel=0.8, human=0)
    n("vlnP", q, s(23310 + i * 7), 0.3, 0.42, hall=0.45, rel=0.2, human=0)
    n("vcP", q - 24, s(23310 + i * 7), 0.35, 0.4, hall=0.4, rel=0.25, human=0)
st([41, 53, 60, 65, 69], s(23353), 0.6, 0.38, SOFT, att=0.06, rel=0.4)

# ── real recorded effects ───────────────────────────────────────────────────
F.bed("1046", 0, s(21118), -8, off=44, lp=4200, fi=0.05, fo=0.3)
F.bed("2443", s(21110), s(21290), -12, off=33, lp=420, fi=0.2, fo=0.4, hall=0.3)
F.bed("2443", s(21270), s(21826), -13, off=44, lp=500, fi=0.5, fo=0.2, hall=0.3)
F.bed("0467", s(21290), s(21820), -17, off=0.2, lp=260, fi=0.6, fo=0.3, hall=0.3)
for i in range(7):
    F.shot("3061", s(21774 + i * 3.4), -26, d=0.25, lp=3200, pan=-0.3 + i * 0.1, hall=0.35)
F.shot("2358", s(21822), -15, d=0.8, lp=2000, hall=0.4, peak=False, speed=0.8)
F.bed("2443", s(21826), s(22001), -11, off=20, lp=1100, hp=70, fi=0.2, fo=0.2, hall=0.2)
F.bed("3202", s(21828), s(21862), -8, off=5, lp=1900, fi=0.1, fo=0.2)
F.bed("0792", s(21860), s(21890), -10, off=0.3, lp=3800, fi=0.05, fo=0.05, hall=0.3, speed=1.2)
F.shot("1771", s(21889), -15, d=0.9, lp=2600, hall=0.35, speed=1.1)
F.shot("3062", s(21892), -15, d=0.5, lp=3000, hall=0.3)
F.shot("0013", s(21996), -19, off=0.3, d=1.0, lp=5000, hall=0.25, peak=False)
F.bed("3346", s(22002), s(22124), -11, off=60, lp=1800, fi=0.2, fo=0.2, hall=0.3)
F.shot("1251", s(22060), -24, off=0.4, d=0.8, lp=4800, hall=0.2, peak=False)
F.bed("2443", s(22128), s(22547), -10, off=30, lp=900, hp=70, fi=0.2, fo=0.2, hall=0.25)
for f, g in [(22141, -14), (22160, -16), (22171, -13), (22240, -18), (22290, -19), (22400, -15), (22440, -16), (22471, -14), (22492, -16)]:
    F.shot("0792", s(f), g, loud=True, d=0.7, lp=1300, pan=0.05, hall=0.4, speed=0.65)
for f, k, p in [(22150, "2107", 0.0), (22270, "2110", 0.1), (22362, "2106", -0.3), (22392, "2109", 0.3), (22430, "2111", -0.1), (22486, "2112", 0.15)]:
    F.shot(k, s(f), -22, d=1.3, lp=1000, pan=p, hall=0.4, peak=False)
F.shot("1251", s(22542), -14, off=0.2, d=1.2, lp=5200, hall=0.25, peak=False)
F.bed("1046", s(22547), s(23022), -8, off=8, lp=5000, fi=0.3, fo=0.3)
F.bed("2573", s(22560), s(23010), -14, off=30, lp=6000, fi=0.5, fo=0.4)
F.bed("1845", s(22610), s(22830), -11, off=0.3, lp=2600, fi=0.3, fo=0.5)
F.bed("3233", s(22622), s(22800), -14, off=0.5, lp=5000, fi=0.2, fo=0.3, hall=0.2)
F.shot("2108", s(22846), -21, d=1.2, lp=2200, hall=0.4, peak=False)
for i in range(12):
    F.shot("1251", s(22850 + i * 5.4), -24, off=2.2, d=0.2, lp=5200, pan=-0.3 + 0.05 * i, hall=0.2, peak=False)
F.shot("1771", s(22974), -15, d=1.0, lp=1800, hall=0.4, speed=0.8)
F.bed("2443", s(23022), F.dur - 0.2, -11, off=15, lp=1500, hp=80, fi=0.3, fo=0.8)
F.bed("3346", s(23030), s(23300), -12, off=10, lp=2400, fi=0.4, fo=0.5, hall=0.25)
for i in range(6):
    F.shot("3061", s(23310 + i * 7), -24, d=0.25, lp=3000, pan=0.3 - 0.1 * i, hall=0.35)

F.finish("p9", check=[(s(21300), s(21360), "Dm"), (s(21430), s(21500), "Bb"), (s(21800), s(21822), "F"), (s(22015), s(22080), "D Eb"), (s(22295), s(22340), "G"), (s(22370), s(22450), "D Eb"), (s(22580), s(22680), "Gm"), (s(23045), s(23110), "F"), (s(23243), s(23290), "F"), (s(23355), s(23388), "F")], level=-10.2, fxlevel=4.4)
