"""Zombie Island, Part 14 (frames 33724 to 35880): the contract, the electric beaches, the election, the cable.
New: CLOCKED IN (LEDGER's walk with the beat missing), FENCE (rising pizzicato sparks over the dead's two notes), ELECTION (a small-town band: the people's tune as a cheerful march that turns sour on the promise), SLEEPLESS (the drones' circling figure), SNEAK (tiptoe basses and clarinet).
Returns: the cold (held chord that stops), THE GAME, the dial's clockwork."""
from film import DOWN, FLAT, SOFT, SWELL, UP, Film

F = Film(33724, 2156)
s, n, c, st = F.s, F.n, F.c, F.strings


def spin(a, b, top):
    t, g, i = a, 0.055, 0
    while t < b - 0.28:
        n("vlnS" if i % 2 else "vlaS", top - (i % 5), t, 0.12, 0.3, hall=0.4, rel=0.1, human=0.002)
        t, g, i = t + g, g * 1.17, i + 1


# ── CLOCKED IN ──────────────────────────────────────────────────────────────
n("cb", 43, s(33740), 4.8, 0.26, hall=0.6, att=1.0, rel=0.8, shape=SOFT)
for i in range(12):  # the walk, with every fourth step missing
    if i % 4 == 3:
        continue
    t = s(33752) + i * 0.42
    n("cbP", [43, 50, 46][i % 4], t, 0.5, 0.36, hall=0.5, rel=0.35, human=0.006)
for i, (f, q) in enumerate([(33812, 67), (33841, 70), (33894, 69), (33947, 67), (33973, 66), (34009, 62)]):
    n("bsn", q - 12, s(f), 0.55, 0.36, hall=0.55, att=0.05, rel=0.35, shape=SOFT)
    n("harp", q, s(f), 1.2, 0.24, hall=0.55, rel=0.8, human=0.004)
for a, q in [("vcT", 55), ("vlaT", 58)]:
    n(a, q, s(33800), 3.9, 0.17, hall=0.6, att=0.8, rel=0.5, shape=SOFT)
F.swell(s(34046), 0.3, -8)

# ── FENCE ───────────────────────────────────────────────────────────────────
for i in range(14):
    t = s(34056) + i * 0.262
    n("cbP", [38, 38, 39, 38][i % 4], t, 0.35, 0.46, hall=0.45, rel=0.25, human=0.004)
    n("vcS", [50, 51, 50, 53][i % 4], t + 0.131, 0.14, 0.34, hall=0.45, rel=0.12, human=0.004)
for j, f in enumerate([34078, 34104, 34126, 34152, 34180, 34204, 34232]):  # each touch
    for i in range(5):
        n("vlnP", [74, 77, 81, 86, 89][i] + (j % 3), s(f) + i * 0.028, 0.2, 0.36, hall=0.45, rel=0.15, human=0.001)
n("bd", 60, s(34262), 1.2, 0.5, hall=0.45, rel=0.8, human=0)
for f, q in [(34272, 57), (34282, 56), (34292, 53), (34302, 52), (34312, 50), (34322, 49)]:  # six
    n("vcP", q, s(f), 0.4, 0.42, hall=0.45, rel=0.3, human=0)
for i, f in enumerate([34332, 34340, 34349]):  # three
    n("glock", [87, 86, 87][i], s(f), 1.2, 0.26, hall=0.65, rel=0.8, human=0)
    n("vlaP", [63, 62, 63][i], s(f), 0.4, 0.34, hall=0.5, rel=0.3, human=0)
# five pods: the held chord, one voice more each time, then it stops
for i, (f, a, q) in enumerate([(34380, "vcT", 50), (34397, "vlaT", 57), (34422, "vlnT", 65), (34452, "vlnT", 76)]):
    n(a, q, s(f), (34512 - f) / 60, 0.28, hall=0.65, att=0.1, rel=0.12, shape=SOFT)
    n("glock", [74, 81, 89, 100][i], s(f), 1.3, 0.2, hall=0.7, rel=0.9, human=0)
for i, q in enumerate([62, 69, 74, 77, 88]):
    n("harp", q, s(34512) + i * 0.09, 1.2, 0.34, hall=0.6, rel=0.9, human=0)

# ── ELECTION: F major, two to the bar ───────────────────────────────────────
F.swell(s(34590), 0.35, -8)
B = 0.235
tune = {0: 72, 2: 72, 3: 74, 4: 77, 6: 74, 8: 72, 10: 69, 12: 70, 14: 67, 16: 72, 18: 76, 20: 77, 22: 81, 24: 79, 26: 76, 28: 77}
t0 = s(34592)
for i in range(51):
    t = t0 + i * B
    if t > s(34800):
        break
    bar = (i // 8) % 4
    if i % 4 == 0:
        n("cbP", [41, 48, 46, 48, 43, 48, 41, 48][(i // 4) % 8], t, 0.3, 0.5, hall=0.4, rel=0.2, human=0.004)
        n("bsnS", [53, 48, 46, 48, 43, 48, 41, 48][(i // 4) % 8], t, 0.2, 0.36, hall=0.4, rel=0.15, human=0.004)
        n("bd", 60, t, 0.5, 0.22, hall=0.4, rel=0.3, human=0.002)
    elif i % 4 == 2:
        c("vlaP", [[57, 60], [58, 62], [55, 58], [57, 60]][bar], t, 0.26, 0.34, hall=0.42, rel=0.18, human=0.004)
        c("horn", [[57, 60], [58, 62], [55, 58], [57, 60]][bar], t, 0.16, 0.26, hall=0.45, rel=0.1, human=0.004)
    if i % 32 in tune:
        q = tune[i % 32]
        n("clS", q, t, 0.2, 0.42, hall=0.45, rel=0.14, human=0.005)
        n("ob" if i % 32 > 15 else "clS", q, t, 0.22, 0.3, hall=0.45, rel=0.14, human=0.005)
for i, q in enumerate([65, 69, 72, 77, 81, 84]):  # out of the box
    n("harp", q, s(34706) + i * 0.035, 0.8, 0.38, hall=0.5, rel=0.5, human=0)
    n("glock", q + 12, s(34706) + i * 0.035, 1.1, 0.2, hall=0.6, rel=0.7, human=0)
for i, q in enumerate([72, 71, 69, 68]):  # the band loses its way
    n("clS" if i < 3 else "cl", q, s(34812) + i * 0.16, 0.2 if i < 3 else 0.6, 0.36, hall=0.5, rel=0.2, human=0.004)
F.hit(s(34832), 0.5, -3, 41)
for a, q in [("cb", 41), ("vcT", 53), ("vlaT", 56), ("vlaT", 60), ("vlnT", 71)]:
    n(a, q, s(34886), 2.9, 0.26, hall=0.6, att=0.9, rel=0.5, shape=SWELL)
for i, f in enumerate([34909, 34936, 34949, 34974, 34996, 35022]):
    n("ob", [72, 71, 68, 67, 65, 64][i], s(f), 0.42, 0.32, hall=0.6, att=0.05, rel=0.3, shape=SOFT)
n("cbP", 41, s(35024), 0.8, 0.4, hall=0.5, rel=0.5, human=0)

# ── day 61: THE GAME ────────────────────────────────────────────────────────
F.hit(s(35078), 0.5, -3, 38)
for i, q in enumerate([62, 69, 74, 77]):
    n("harp", q, s(35071) + i * 0.1, 1.2, 0.34, hall=0.5, rel=0.6, human=0.002)
    n("glock", q + 12, s(35071) + i * 0.1, 1.1, 0.2, hall=0.65, rel=0.7, human=0)

# ── SLEEPLESS ───────────────────────────────────────────────────────────────
for a, q in [("vcT", 50), ("cb", 38)]:
    n(a, q, s(35140), 3.5, 0.24, hall=0.6, att=0.7, rel=0.4, shape=SOFT)
i, t = 0, s(35148)
while t < s(35342):
    n("vlnS" if i % 2 else "vlaS", [74, 75, 77, 75][i % 4], t, 0.11, 0.2 + 0.0016 * i, hall=0.5, rel=0.08, human=0.003)
    i, t = i + 1, t + 0.134
for i, (f, q) in enumerate([(35180, 81), (35239, 80), (35270, 77), (35317, 76)]):  # a lullaby that will not settle
    n("glock", q, s(f), 1.3, 0.26, hall=0.65, rel=0.9, human=0.003)
    n("harp", q - 12, s(f), 1.0, 0.28, hall=0.55, rel=0.7, human=0.003)

# ── SNEAK ───────────────────────────────────────────────────────────────────
walk = [38, None, 41, None, 39, None, 38, 45, 44, None, 43, None, 42, None, 41, 39]
for i in range(24):
    t = s(35376) + i * 0.15
    q = walk[i % 16]
    if q:
        n("cbP", q, t, 0.26, 0.44, hall=0.4, rel=0.18, human=0.005)
        if i % 4 == 2:
            n("clS", q + 24, t, 0.14, 0.3, hall=0.5, rel=0.12, human=0.005)
for a, q in [("vlaT", 57), ("vlaT", 62), ("vlnT", 68)]:
    n(a, q, s(35500), 2.6, 0.26, hall=0.55, att=1.2, rel=0.2, shape=UP)
for i in range(4):
    n("harp", [62, 69][i % 2], s(35640) + i * 0.15, 0.3, 0.26, hall=0.45, rel=0.2, human=0.002)
spin(s(35678), s(35749), 74)
for i, q in enumerate([74, 77, 81, 86]):  # 7: it works
    n("glock", q, s(35750) + i * 0.05, 1.3, 0.28, hall=0.65, rel=0.9, human=0)
    n("harp", q - 12, s(35750) + i * 0.05, 1.1, 0.4, hall=0.5, rel=0.7, human=0)
F.hit(s(35806), 0.85, 1, 38)  # the cut
n("anvil", 60, s(35806), 1.0, 0.5, hall=0.5, rel=0.6, human=0)
for i in range(15):  # the dark climbs, every lamp one step lower
    n(["vlnS", "vlaS", "vcS"][min(2, i // 5)], 86 - i * 3, s(35808) + i * 0.046, 0.12, 0.36, hall=0.5, rel=0.1, human=0.002)
c("tbn", [38, 39], s(35851), 0.45, 0.5, hall=0.6, att=0.04, rel=0.4, shape=DOWN, voices=2)

# ── real recorded effects ───────────────────────────────────────────────────
F.bed("0266", s(33724), s(34050), -14, off=30, lp=1300, fi=0.4, fo=0.3, hall=0.2)
F.shot("1519", s(34044), -11, d=1.6, lp=3200, hall=0.35)
F.bed("2443", s(34046), s(34374), -11, off=5, lp=1500, hp=70, fi=0.2, fo=0.3, hall=0.2)
for i, f in enumerate([34078, 34104, 34126, 34152, 34180, 34204, 34232, 34262, 34286]):
    F.shot("0134", s(f), -15 + (3 if f == 34262 else 0), d=0.42, lp=5200, hp=200, pan=-0.35 + 0.1 * (i % 7), hall=0.3, speed=0.9 + 0.07 * (i % 4))
for f, k, p in [(34100, "2107", -0.2), (34190, "2112", 0.3)]:
    F.shot(k, s(f), -20, d=1.1, lp=2000, pan=p, hall=0.4, peak=False)
F.bed("1157", s(34374), s(34578), -14, off=4, lp=900, fi=0.2, fo=0.3, hall=0.25)
for f in (34409, 34434, 34464):
    F.shot("0446", s(f), -15, d=1.0, lp=3600, hall=0.4)
F.bed("3346", s(34578), s(34890), -13, off=30, lp=2400, fi=0.4, fo=0.8, hall=0.3)
F.shot("1771", s(34706), -15, d=0.8, lp=2400, hall=0.35, speed=1.1)
F.shot("2358", s(34832), -15, d=0.5, lp=2600, hall=0.35, peak=False)
F.bed("3346", s(34880), s(35054), -22, off=8, lp=700, fi=0.6, fo=0.4, hall=0.4)
F.bed("3545", s(35134), s(35356), -15, off=2, lp=2600, hp=160, fi=0.3, fo=0.2, hall=0.3)
F.shot("0013", s(35346), -16, off=0.3, d=1.0, lp=3400, hall=0.25, peak=False)
F.bed("2443", s(35354), F.dur - 0.1, -14, off=36, lp=900, hp=70, fi=0.4, fo=0.3, hall=0.2)
F.bed("2118", s(35420), s(35806), -22, off=0.4, lp=1600, fi=1.2, fo=0.05, hall=0.2, speed=0.8)
F.shot("0812", s(34712), -17, d=2.6, lp=4200, hall=0.35, peak=False)
F.shot("2358", s(35742), -18, d=0.4, lp=3400, hall=0.3, peak=False)
F.shot("0134", s(35806), -7, d=1.2, lp=5200, hp=120, hall=0.45, speed=0.8)
F.shot("3061", s(35850), -11, d=0.8, lp=1800, hall=0.6, speed=0.6)

F.finish("p14", check=[(s(33800), s(33940), "Gm"), (s(34070), s(34140), "D"), (s(34455), s(34505), "D A F E"), (s(34600), s(34700), "F"), (s(34900), s(34990), "F Ab"), (s(35160), s(35300), "D Eb"), (s(35752), s(35790), "Dm")], level=-9.6, fxlevel=8.5)
