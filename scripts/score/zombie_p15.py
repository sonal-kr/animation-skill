"""Zombie Island, Part 15 (frames 35880 to 38360): the day without power.
New: SECOND HEART (CINDER's low brass a fifth higher, a slow pulse that gets its tempo back), THAW (the held cold chord bends down by half steps, harp drips), RACE (the same chord chased in sixths), HIDE (tiptoe comedy: bassoon and pizzicato, stops dead whenever the lamp passes).
Returns: THE SLEEPERS (the first man), the dead's two notes, CINDER's diary brass."""
from film import DOWN, FLAT, SOFT, SWELL, UP, Film

F = Film(35880, 2480)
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


# ── SECOND HEART ────────────────────────────────────────────────────────────
n("cb", 38, s(35884), 2.4, 0.24, hall=0.6, att=0.6, rel=0.6, shape=SOFT)
for i, f in enumerate([35928, 35966, 36000]):  # something wakes under the hill
    n("bd", 60, s(f), 0.9, 0.26 + 0.06 * i, hall=0.5, rel=0.6, human=0)
    n("bd", 60, s(f) + 0.2, 0.7, 0.18 + 0.05 * i, hall=0.5, rel=0.5, human=0)
c("tbn", [45, 52], s(35966), 1.0, 0.36, hall=0.6, att=0.12, rel=0.6, shape=SWELL, voices=2)
c("horn", [57, 60], s(36012), 0.9, 0.34, hall=0.6, att=0.08, rel=0.5, shape=SWELL)
spin(s(36042), s(36108), 76)
F.hit(s(36109), 0.62, -1, 45)
st([45, 52, 57, 61, 64, 69], s(36109), 1.7, 0.4, SWELL, att=0.06, rel=0.7)
for i, q in enumerate([69, 73, 76, 81]):
    n("glock", q + 12, s(36109) + i * 0.05, 1.4, 0.24, hall=0.65, rel=0.9, human=0)
for i in range(12):  # night into day
    n("harp", [57, 61, 64, 69, 73, 76][i % 6] + 12 * (i // 6), s(36124) + i * 0.07, 0.8, 0.3, hall=0.55, rel=0.5, human=0.003)
c("horn", [64, 69], s(36180), 0.7, 0.44, hall=0.6, att=0.04, rel=0.5, shape=DOWN, voices=2)

# ── THAW ────────────────────────────────────────────────────────────────────
for a, q0, v in [("vcT", 50, 0.26), ("vlaT", 57, 0.22), ("vlnT", 65, 0.2), ("vlnT", 76, 0.16)]:
    n(a, q0, s(36258), 2.2, v, hall=0.65, att=0.8, rel=0.4, shape=SOFT)
for i in range(6):
    n("cbP", 38, s(36262) + i * 0.62, 0.5, 0.34 + 0.02 * i, hall=0.5, rel=0.35, human=0)
    n("glock", 86 - i, s(36262) + i * 0.62 + 0.31, 0.9, 0.14, hall=0.7, rel=0.6, human=0.004)
for i in range(3):
    n("harp", [62, 69][i % 2], s(36404) + i * 0.1, 0.3, 0.24, hall=0.45, rel=0.2, human=0.002)
spin(s(36418), s(36475), 74)
c("tbn", [38, 44], s(36476), 0.9, 0.56, hall=0.55, att=0.03, rel=0.6, shape=DOWN, voices=2)
n("timp", 38, s(36476), 1.0, 0.44, hall=0.45, rel=0.7, human=0)
for a, qs in [("vcT", [50, 49, 48]), ("vlaT", [57, 56, 55]), ("vlnT", [65, 64, 63]), ("vlnT", [76, 75, 74])]:  # the chord melts
    for j, q in enumerate(qs):
        n(a, q, s(36552) + j * 0.72, 0.84, 0.26, hall=0.65, att=0.25, rel=0.35, shape=FLAT)
import random
R = random.Random(5)
t = s(36556)
while t < s(36690):  # drips
    n("harp", R.choice([74, 77, 81, 82, 86]), t, 0.4, 0.16 + 0.1 * R.random(), hall=0.65, rel=0.3, human=0.01)
    t += 0.1 + 0.22 * R.random()
# RACE
i, t = 0, s(36696)
while t < s(36830):
    f = t * 60 + 35880
    r = 0 if f < 36744 else 1 if f < 36786 else 2
    n("vcS", [[38, 45, 50, 53], [39, 46, 51, 55], [41, 48, 53, 56]][r][i % 4], t, 0.12, 0.44, hall=0.4, rel=0.1, human=0.004)
    n("vlaS", [[62, 65, 69, 65], [63, 67, 70, 67], [65, 68, 72, 68]][r][i % 4], t + 0.067, 0.1, 0.34, hall=0.42, rel=0.09, human=0.004)
    if i % 4 == 0:
        n("cbP", [38, 39, 41][r], t, 0.4, 0.5, hall=0.4, rel=0.25, human=0.003)
    i, t = i + 1, t + 0.134
for f in (36716, 36744, 36766, 36790, 36818):  # each jet of cold
    n("glock", 93, s(f), 1.1, 0.2, hall=0.65, rel=0.7, human=0)
spin(s(36806), s(36876), 76)
F.hit(s(36877), 0.6, -1, 38)
c("tbn", [38, 44], s(36878), 0.9, 0.56, hall=0.55, att=0.03, rel=0.6, shape=DOWN, voices=2)
for f, q in [(36956, 62), (36985, 63)]:  # two pairs of eyes
    for a in ("vlaT", "vlnT"):
        n(a, q + (12 if a == "vlnT" else 0), s(f), 1.6, 0.34, hall=0.6, att=0.1, rel=0.6, shape=DOWN)
    n("bd", 60, s(f), 0.9, 0.3, hall=0.5, rel=0.6, human=0)
# THE SLEEPERS, broken
for i, (f, q) in enumerate([(37052, 77), (37085, 76), (37115, 74), (37130, 72), (37172, 74), (37200, 69), (37231, 70), (37246, 63)]):
    n("glock", q, s(f), 1.6, 0.26 - 0.01 * i, hall=0.75, rel=1.1, human=0.004)
    n("harp", q - 12, s(f), 1.2, 0.24, hall=0.6, rel=0.8, human=0.004)
for a, q in [("vcT", 50), ("vlaT", 58)]:
    n(a, q, s(37060), 3.1, 0.18, hall=0.65, att=0.8, rel=0.2, shape=SOFT)

# ── the rule ────────────────────────────────────────────────────────────────
for f, q in [(37309, 50), (37341, 57), (37351, 62), (37363, 65)]:
    c("horn", [q, q + 7], s(f), 0.4 if q < 65 else 0.55, 0.46, hall=0.6, att=0.03, rel=0.3, shape=DOWN)
    n("tbn", q - 12, s(f), 0.4, 0.46, hall=0.55, att=0.03, rel=0.3, shape=DOWN)
for f, q in [(37399, 44), (37424, 39)]:
    F.hit(s(f), 0.66, -1, 38)
    c("tbn", [q, q + 6], s(f) + 0.01, 0.5, 0.56, hall=0.55, att=0.02, rel=0.4, shape=DOWN, voices=2)
for a, q in [("vcT", 50), ("vlaT", 57), ("vlnT", 65), ("cb", 38)]:
    n(a, q, s(37454), 2.1, 0.24, hall=0.65, att=0.6, rel=0.7, shape=SOFT)
low(s(37622), [(0.9, 38), (0.95, 39), (0.9, 38), (1.0, 36), (1.1, 38)], 0.34)
for f, q in [(37678, 74), (37721, 75), (37771, 72), (37790, 70), (37841, 74), (37872, 81), (37880, 80)]:
    n("harp", q, s(f), 1.4, 0.28, hall=0.55, rel=1.0)
    n("glock", q + 12, s(f), 1.4, 0.15, hall=0.7, rel=1.0)

# ── HIDE ────────────────────────────────────────────────────────────────────
for i in range(6):
    n("bsnS", [41, 48, 44, 48, 43, 47][i], s(37932) + i * 0.17, 0.16, 0.42, hall=0.4, rel=0.12, human=0.005)
for i in range(4):
    n("harp", [65, 72][i % 2], s(37984) + i * 0.09, 0.3, 0.22, hall=0.45, rel=0.2, human=0.002)
spin(s(38010), s(38076), 72)
c("bsn", [41, 47], s(38077), 0.5, 0.46, hall=0.45, att=0.03, rel=0.4, shape=DOWN)
n("timp", 41, s(38077), 0.9, 0.4, hall=0.45, rel=0.6, human=0)
hide = [41, None, 48, None, 44, 45, 46, None, 47, None, 48, None, 41, None, None, None]
tip = {0: 77, 2: 76, 4: 74, 5: 73, 6: 74, 8: 80, 10: 79, 12: 77}
for i in range(26):
    t = s(38098) + i * 0.134
    if i in (13, 14, 15):  # the lamp is right in front of the wardrobe
        continue
    q = hide[i % 16]
    if q:
        n("cbP", q, t, 0.2, 0.46, hall=0.4, rel=0.15, human=0.005)
        n("bsnS", q + 12, t, 0.13, 0.32, hall=0.4, rel=0.1, human=0.005)
    if i % 16 in tip:
        n("vlnP", tip[i % 16], t, 0.16, 0.36, hall=0.45, rel=0.12, human=0.005)
        n("clS", tip[i % 16] - 12, t, 0.12, 0.3, hall=0.45, rel=0.1, human=0.005)
for i, q in enumerate([77, 81, 84, 89]):  # three heads come out
    n("glock", q, s(38306) + i * 0.1, 1.1, 0.24, hall=0.65, rel=0.8, human=0)
    n("clS", q - 12, s(38306) + i * 0.1, 0.14, 0.32, hall=0.45, rel=0.12, human=0.003)
c("vlaP", [57, 60, 65], s(38306) + 0.46, 0.4, 0.4, hall=0.45, rel=0.3, human=0.002)
n("cbP", 41, s(38306) + 0.46, 0.4, 0.46, hall=0.45, rel=0.3, human=0.002)

# ── real recorded effects ───────────────────────────────────────────────────
F.bed("2443", s(35880), s(36244), -10, off=10, lp=1300, hp=70, fi=0.3, fo=0.3, hall=0.2)
F.shot("2358", s(35958), -13, d=0.9, lp=1800, hall=0.45, peak=False, speed=0.7)
F.bed("2118", s(35970), s(36160), -20, off=0.4, lp=1500, fi=0.8, fo=0.8, hall=0.25, speed=0.7)
for i, f in enumerate([35928, 35966, 36000, 36034]):
    F.shot("0243", s(f), -14 + i, d=0.5, lp=420, hall=0.45, peak=False)
F.shot("3061", s(36109), -12, d=0.8, lp=2600, hall=0.5)
F.bed("1157", s(36240), s(36470), -17, off=12, lp=700, fi=0.3, fo=0.8, hall=0.25)
for f in (36580, 36604, 36633, 36662, 36688):
    F.shot("1384", s(f), -19, off=0.3, d=0.9, lp=5200, hall=0.5, peak=False)
for f in (36716, 36744, 36766, 36790, 36818):
    F.shot("0446", s(f), -15, d=0.7, lp=4200, hall=0.35, speed=1.15)
F.shot("2106", s(36958), -17, d=1.3, lp=1800, hall=0.5, peak=False)
F.shot("2108", s(36988), -18, d=1.3, lp=1800, pan=0.2, hall=0.5, peak=False)
F.shot("0446", s(37002), -16, d=1.2, lp=2600, hall=0.45, speed=0.8)
for f in (37252, 37262, 37278):
    F.shot("1092", s(f), -15, d=0.35, lp=3600, hall=0.35)
for f in (37399, 37424):
    F.shot("1771", s(f), -11, d=1.0, lp=2000, hall=0.45, speed=0.8)
F.bed("1157", s(37290), s(37915), -19, off=2, lp=600, fi=0.6, fo=0.5, hall=0.3)
F.bed("3346", s(37915), F.dur - 0.1, -23, off=40, lp=700, fi=0.5, fo=0.4, hall=0.4)
for i in range(9):
    F.shot("1845", s(38098 + i * 23), -21, off=1.0 + 0.5 * i, d=0.42, lp=1800, pan=-0.6 + 0.14 * i, hall=0.3, peak=False)
F.shot("0305", s(38302), -19, d=0.8, lp=3600, hall=0.3, peak=False)

F.finish("p15", check=[(s(36112), s(36170), "A C# E"), (s(36262), s(36380), "D A F E"), (s(36500), s(36540), "D"), (s(37000), s(37040), "D Eb"), (s(37460), s(37560), "Dm"), (s(37640), s(37780), "D Eb"), (s(38100), s(38160), "F")], level=-9.0, fxlevel=11.0)
