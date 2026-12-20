"""Zombie Island, Part 16 (frames 38360 to 40780): the tin, the contracts, the radio, the label.
New: THE TIN (LEDGER's walk wound up like a key, harp ratchet; the lid opens on one held tritone), LAST POST (horn and low strings, LEDGER's theme marching away into the distance, one instrument fewer every bar), PLEA (THE PEOPLE's oboe over noise), THE STAMP (bureaucratic bassoons, one hammer), DEFENCE (CINDER's motif in major for the first time).
Returns: THE GAME (day 76), the dead's two notes, the dial's clockwork."""
from film import DOWN, FLAT, SOFT, SWELL, UP, Film

F = Film(38360, 2420)
s, n, c, st = F.s, F.n, F.c, F.strings


def spin(a, b, top):
    t, g, i = a, 0.055, 0
    while t < b - 0.28:
        n("vlnS" if i % 2 else "vlaS", top - (i % 5), t, 0.12, 0.3, hall=0.4, rel=0.1, human=0.002)
        t, g, i = t + g, g * 1.17, i + 1


# ── day 76 ──────────────────────────────────────────────────────────────────
F.hit(s(38410), 0.5, -3, 38)
for i, q in enumerate([62, 69, 74, 77]):
    n("harp", q, s(38401) + i * 0.1, 1.2, 0.34, hall=0.5, rel=0.6, human=0.002)
    n("glock", q + 12, s(38401) + i * 0.1, 1.1, 0.2, hall=0.65, rel=0.7, human=0)

# ── THE TIN ─────────────────────────────────────────────────────────────────
n("giant", 60, s(38468), 0.8, 0.5, hall=0.4, rel=0.4, human=0)
B = 0.25
for i in range(11):
    t = s(38476) + i * B
    n("cbP", [43, 50, 46, 50, 42, 50, 45, 50][i % 8], t, 0.35, 0.48, hall=0.38, rel=0.22, human=0.004)
    if i % 2:
        c("vlaP", [58, 62] if i % 8 < 4 else [57, 60], t, 0.25, 0.32, hall=0.42, rel=0.18, human=0.004)
    if i in (0, 2, 3, 4, 6, 8, 9):
        n("bsnS", {0: 55, 2: 58, 3: 57, 4: 55, 6: 62, 8: 60, 9: 61}[i], t, 0.2, 0.42, hall=0.4, rel=0.14, human=0.005)
t, g = s(38502), 0.17
while t < s(38606):  # the key winds, higher and tighter
    k = (t - s(38502)) / (s(38606) - s(38502))
    n("harp", 62 + int(k * 24), t, 0.12, 0.2 + 0.14 * k, hall=0.4, rel=0.08, human=0.001)
    t, g = t + g, max(0.06, g * 0.955)
for a, q in [("vcT", 43), ("vlaT", 49), ("cb", 43)]:
    n(a, q, s(38604), 1.7, 0.28, hall=0.6, att=0.3, rel=0.2, shape=SWELL)
spin(s(38632), s(38699), 74)
F.hit(s(38700), 0.66, 0, 38)
c("tbn", [38, 44, 50], s(38701), 1.0, 0.58, hall=0.6, att=0.03, rel=0.5, shape=DOWN, voices=2)
for a, q in [("vlaT", 62), ("vlaT", 63), ("vlnT", 74), ("vlnT", 75)]:  # they open their eyes
    n(a, q, s(38702), 1.25, 0.38, hall=0.55, att=0.2, rel=0.1, shape=UP)
F.hit(s(38778), 0.9, 1, 38)
c("horn", [62, 63, 68], s(38779), 0.9, 0.52, hall=0.6, att=0.02, rel=0.5, shape=DOWN, voices=2)
t, g = s(38802), 0.06
while t < s(38866):  # and the lid unwinds
    k = (t - s(38802)) / (s(38866) - s(38802))
    n("harp", 86 - int(k * 26), t, 0.12, 0.3, hall=0.4, rel=0.08, human=0.001)
    t, g = t + g, g * 1.05
F.hit(s(38868), 0.6, -2, 43)
for i in range(13):  # thirty-seven lamps
    n("vlnP", 84 - i, s(38872) + i * 0.065, 0.2, 0.3 - 0.012 * i, hall=0.55, rel=0.15, human=0.002)

# ── LAST POST ───────────────────────────────────────────────────────────────
n("giant", 60, s(38962), 0.7, 0.4, hall=0.4, rel=0.4, human=0)
for i in range(8):  # the days run out
    n("harp", 74 - i, s(38990) + i * 0.13, 0.2, 0.3, hall=0.45, rel=0.12, human=0.001)
    n("clS", 62 - i, s(38990) + i * 0.13, 0.1, 0.24, hall=0.45, rel=0.08, human=0.001)
F.hit(s(39058), 0.55, -3, 43)
B = 0.26
mar = [67, None, 70, 69, 67, None, 74, None, 72, None, 70, 69, 67]
for i in range(13):
    t, v = s(39084) + i * B, 1.0 - 0.065 * i
    n("cbP", [43, 50, 46, 50][i % 4], t, 0.35, 0.46 * v, hall=0.45 + 0.02 * i, rel=0.22, human=0.004)
    if i % 2 == 0 and i < 10:
        n("timp", 43, t, 0.4, 0.3 * v, hall=0.5, rel=0.3, human=0.002)
    if mar[i]:
        n("horn", mar[i] - 12, t, 0.24, 0.46 * v, hall=0.55 + 0.025 * i, att=0.03, rel=0.2, shape=DOWN, voices=2 if i < 6 else 1)
    if i < 7 and i % 4 == 0:
        c("tbn", [43, 50], t, 0.6, 0.36 * v, hall=0.55, att=0.04, rel=0.3, shape=DOWN)
n("cb", 43, s(39206), 0.7, 0.24, hall=0.6, att=0.1, rel=0.4, shape=SOFT)

# ── PLEA ────────────────────────────────────────────────────────────────────
for a, q in [("vcT", 45), ("vlaT", 53), ("vlaT", 57)]:
    n(a, q, s(39256), 4.6, 0.2, hall=0.6, att=0.8, rel=0.3, shape=SWELL)
for f, q, d in [(39265, 69, 0.5), (39300, 72, 0.4), (39323, 74, 0.35), (39340, 72, 0.5), (39373, 77, 0.6), (39412, 76, 0.4), (39439, 74, 0.3), (39460, 72, 0.6)]:
    n("ob", q, s(f), d, 0.34, hall=0.6, att=0.05, rel=0.25, shape=SOFT)
for i in range(3):
    n("harp", [57, 64][i % 2], s(39478) + i * 0.09, 0.3, 0.24, hall=0.45, rel=0.2, human=0.002)
spin(s(39490), s(39569), 76)
F.hit(s(39570), 0.55, -2, 45)
for a, q in [("vlnT", 88), ("vlnT", 89), ("vlaT", 75), ("vlaT", 76)]:  # noise
    n(a, q, s(39571), 1.9, 0.26, hall=0.5, att=0.05, rel=0.1, shape=FLAT)
c("tbn", [38, 39], s(39647), 0.6, 0.5, hall=0.6, att=0.03, rel=0.5, shape=DOWN, voices=2)

# ── THE STAMP ───────────────────────────────────────────────────────────────
F.swell(s(39694), 0.3, -9)
for i in range(18):
    t = s(39712) + i * 0.262
    if t > s(39990):
        break
    n("bsnS", [38, 45, 41, 45, 39, 46, 43, 46][i % 8], t, 0.16, 0.42, hall=0.42, rel=0.12, human=0.004)
    if i % 2:
        n("cbP", [38, 45, 41, 45, 39, 46, 43, 46][i % 8], t, 0.25, 0.4, hall=0.4, rel=0.18, human=0.004)
    if i % 8 in (2, 3, 5):
        n("clS", {2: 65, 3: 63, 5: 62}[i % 8], t, 0.14, 0.32, hall=0.45, rel=0.12, human=0.004)
for a, q in [("vlaT", 62), ("vlnT", 68), ("vcT", 50)]:  # it rises
    n(a, q, s(39944), 1.1, 0.36, hall=0.55, att=0.4, rel=0.05, shape=UP)
F.hit(s(40012), 0.95, 2, 38)
c("tbn", [38, 44, 50], s(40013), 1.1, 0.64, hall=0.6, att=0.02, rel=0.7, shape=DOWN, voices=2)
n("anvil", 60, s(40012), 0.8, 0.44, hall=0.5, rel=0.5, human=0)
for f, q in [(40067, 50), (40104, 49), (40127, 45)]:
    c("horn", [q, q + 7], s(f), 0.45, 0.36, hall=0.6, att=0.05, rel=0.4, shape=DOWN)

# ── DEFENCE ─────────────────────────────────────────────────────────────────
for f, q in [(40187, 50), (40228, 57), (40253, 54)]:
    c("tbn", [q - 12, q - 5], s(f), 0.7, 0.4, hall=0.6, att=0.06, rel=0.5, shape=DOWN, voices=2)
    n("horn", q, s(f), 0.7, 0.42, hall=0.6, att=0.05, rel=0.5, shape=DOWN)
st([38, 50, 57, 62, 66], s(40292), 2.4, 0.26, SWELL, att=0.5, rel=0.5)
for i in range(16):  # a tag over every person
    n("glock", [74, 78, 81, 86, 90][i % 5] + (12 if i > 11 else 0), s(40304) + i * 0.045, 0.9, 0.16, hall=0.65, rel=0.6, human=0.004)
    n("harp", [62, 66, 69, 74, 78][i % 5], s(40304) + i * 0.045, 0.5, 0.22, hall=0.5, rel=0.4, human=0.004)
for f, q in [(40381, 69), (40398, 66), (40418, 74)]:
    n("horn", q - 12, s(f), 0.4, 0.4, hall=0.6, att=0.04, rel=0.3, shape=DOWN)
    n("harp", q, s(f), 0.8, 0.34, hall=0.5, rel=0.6, human=0)
for i in range(5):
    n("harp", [62, 69][i % 2], s(40474) + i * 0.16, 0.3, 0.24, hall=0.45, rel=0.2, human=0.002)
spin(s(40528), s(40613), 74)
for i, q in enumerate([74, 78, 81, 86]):
    n("glock", q, s(40614) + i * 0.05, 1.5, 0.28, hall=0.65, rel=1.0, human=0)
    n("harp", q - 12, s(40614) + i * 0.05, 1.3, 0.4, hall=0.5, rel=0.9, human=0)
st([50, 57, 62, 66, 69], s(40614), 1.0, 0.36, SWELL, att=0.05, rel=0.5)
for i in range(10):  # it peels
    n("vlnP", 66 + [0, 3, 5, 8, 12, 15, 17, 20, 24, 27][i], s(40692) + i * 0.055, 0.2, 0.36, hall=0.5, rel=0.14, human=0.002)
st([38, 50, 57, 62, 66, 74], s(40728), 0.8, 0.34, DOWN, att=0.04, rel=0.7)

# ── real recorded effects ───────────────────────────────────────────────────
F.bed("3346", s(38360), s(38468), -20, off=10, lp=1200, fi=0.2, fo=0.3, hall=0.3)
F.bed("2573", s(38468), s(38960), -19, off=6, lp=3000, fi=0.4, fo=0.4, hall=0.2)
for i in range(12):
    F.shot("1845", s(38474 + i * 16), -20, off=0.8 + 0.45 * i, d=0.42, lp=1600, pan=0.4 - 0.05 * i, hall=0.3, peak=False)
F.shot("2358", s(38500), -14, d=1.0, lp=2600, hall=0.4, peak=False, speed=0.6)
F.shot("2110", s(38704), -16, d=1.2, lp=1900, hall=0.5, peak=False)
F.shot("2107", s(38728), -17, d=1.3, lp=1900, pan=0.3, hall=0.5, peak=False)
F.shot("1776", s(38778), -7, d=1.4, lp=2200, hall=0.45, speed=0.7)
F.shot("1771", s(38868), -8, d=1.4, lp=1600, hall=0.5, speed=0.55)
F.bed("2443", s(38962), s(39246), -10, off=12, lp=1200, hp=70, fi=0.2, fo=0.3, hall=0.2)
F.shot("0792", s(39058), -15, loud=True, d=0.5, lp=1600, hall=0.35, speed=0.8)
for i in range(11):
    F.shot("3062", s(39090 + i * 13), -21, d=0.25, lp=2200, pan=0.1 + 0.06 * i, hall=0.4, speed=0.8)
F.shot("1787", s(39114), -15, d=1.2, lp=2600, hall=0.35)
F.bed("0312", s(39250), s(39569), -24, off=1, lp=3800, hp=300, fi=0.4, fo=0.05, hall=0.15)
F.bed("0312", s(39569), s(39694), -12, off=4, lp=5200, hp=250, fi=0.02, fo=0.2, hall=0.15)
F.bed("1157", s(39694), s(40780), -22, off=3, lp=500, fi=0.5, fo=0.4, hall=0.3)
F.shot("0792", s(40012), -4, loud=True, d=1.2, lp=1300, hall=0.5, speed=0.5)
F.bed("3545", s(40300), s(40470), -20, off=3, lp=2400, hp=200, fi=0.4, fo=0.4, hall=0.3)
F.shot("1251", s(40694), -13, off=0.5, d=0.8, lp=4600, hall=0.3, peak=False)

F.finish("p16", check=[(s(38480), s(38590), "Gm"), (s(38702), s(38770), "D Eb"), (s(39060), s(39080), "G"), (s(39280), s(39460), "F"), (s(39720), s(39930), "D Eb"), (s(40014), s(40060), "D Ab"), (s(40300), s(40410), "D F# A"), (s(40616), s(40670), "D F# A")], level=-9.0, fxlevel=12.5)
