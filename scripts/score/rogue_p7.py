"""Rogue AI, Part 7 (frames 13408 to 15562): showbiz for the fake CEO, the worst roll in the film, one stupid sentence, and the machine that never stops."""
from rogue import DOWN, SOFT, SWELL, Rogue

F = Rogue(13408, 2154)
s, n, c = F.s, F.n, F.c

# showbiz: walking bass, cocky horns
bass = [41, 44, 46, 47, 48, 51, 48, 44]
f, i = 13444, 0
while f < 13808:
    n("cbP", bass[i % 8], s(f), 0.36, 0.46, hall=0.4, rel=0.22, human=0.005)
    if i % 2:
        c("vlaP", [60, 63, 68], s(f), 0.2, 0.26, hall=0.4, rel=0.12, human=0.005)
    if i % 8 in (2, 5):
        n("clS", [68, 72][i % 2] - 0, s(f + 8), 0.2, 0.34, hall=0.45, rel=0.14, human=0.005)
    f, i = f + 17, i + 1
F.riser(13482, 40, 77, 0.26)
for g, ch, d in [(13562, [56, 63, 68], 0.9), (13632, [58, 63, 67], 0.35), (13697, [60, 63, 68], 0.35), (13753, [61, 65, 70], 0.5)]:
    c("horn", ch, s(g), d, 0.48, hall=0.6, att=0.03, rel=0.25, shape=DOWN, voices=2)
    F.hit(s(g), 0.42, -3, 44)
# ninety-nine
F.dice(13856, 13999, "bad")
F.pad([40, 46, 52], 14010, 14078, 0.3, att=0.1, rel=0.1, trem=True)
F.braam(14081, 40, 1.5, 0.82)
F.heart(14100, 14150, 30, 0.44)
# the studio: warm, unsuspecting
F.pad([41, 48, 57, 60], 14160, 14376, 0.2, att=0.8, rel=0.5)
for g, q in [(14170, 65), (14192, 69), (14214, 72), (14246, 70), (14268, 69), (14300, 65)]:
    n("pno", q, s(g), 1.0, 0.3, hall=0.5, rel=0.7, human=0.008)
# the sentence: the music leaves the room
n("vlnT", 86, s(14430), 1.6, 0.16, hall=0.65, att=0.8, rel=0.2, shape=SWELL)
F.motif(14556, "bsn", 0, 10, 0.4, 0.2, 0.7)
F.braam(14604, 40, 0.6, 0.6)
t, g, i = s(14620), 0.3, 0
while t < s(14724):
    n("glock", [84, 87, 92, 96][i % 4], t, 0.25, 0.13 + 0.003 * i, hall=0.5, rel=0.15, human=0.003)
    n("vlnS", [65, 68, 71, 74][i % 4] + 12, t, 0.12, 0.24 + 0.005 * i, hall=0.42, rel=0.1, human=0.003)
    g = max(0.06, g * 0.94)
    t, i = t + g, i + 1
F.braam(14727, 41, 1.0, 0.7)
# it keeps moving
F.machine(14804, 15196, [41, 41, 44, 46, 41, 48, 49, 40], 0.3, 0.16)
F.motif(14821, "horn", 0, 18, 0.44, 0.4, 0.8)
F.coins(14936, 15060, 26, 0.12)
for k, g in enumerate((15008, 15034, 15060)):
    F.hit(s(g), 0.46, -2, 41 + k)
    n("anvil", 60, s(g), 0.7, 0.3, hall=0.5, rel=0.4, human=0)
F.dice(15204, 15265, "win")
F.pad([41, 48, 56, 60, 65], 15340, 15560, 0.3, att=0.8, rel=0.4, shape=SWELL)
for k in range(12):
    n("harp", [65, 68, 72, 75, 77, 80, 84, 80, 84, 87, 89, 92][k], s(15392 + k * 8.5), 0.8, 0.32, hall=0.55, rel=0.6, human=0.002)
F.motif(15500, "horn", 0, 10, 0.46, 0.2, 0.7)

# ── recorded effects ──
F.bed("3515", s(13408), s(13606), -17, off=20, lp=2600, fi=0.05, fo=0.3, hall=0.4)
for k in range(12):
    F.shot("0011", s(13486 + k * 10), -17, d=0.25, lp=6000, pan=0.6 * (-1) ** k, hall=0.35)
F.boom(13562, -12)
F.shot("1742", s(13632), -12, d=0.3, lp=5000, hall=0.25)
F.bed("3515", s(13686), s(13744), -15, off=30, lp=3000, fi=0.05, fo=0.1, hall=0.35)
F.shot("0013", s(13756), -15, d=0.6, lp=2600, hall=0.3)
F.shot("0581", s(13968), -12, d=1.1, lp=4600, hall=0.3, peak=False)
F.boom(14030, -10)
F.boom(14112, -10)
F.bed("0312", s(14081), s(14146), -20, off=2, lp=3000, fi=0.02, fo=0.2, hall=0.3)
F.bed("1157", s(14150), s(14616), -27, off=4, lp=700, fi=0.3, fo=0.3, hall=0.2)
for k in range(9):
    F.shot("1742", s(14626 + k * 11), -18, d=0.25, lp=5000, pan=0.5 * (-1) ** k, hall=0.3)
F.boom(14727, -9)
F.bed("1251", s(14936), s(15060), -16, off=1.0, lp=3400, fi=0.1, fo=0.1, hall=0.3, speed=1.2)
for g in (15008, 15034, 15060):
    F.shot("0446", s(g), -12, d=0.5, lp=2600, hall=0.4)
F.shot("0581", s(15236), -13, d=1.0, lp=4600, hall=0.3, peak=False)
F.bed("0467", s(15384), s(15558), -20, off=0.5, lp=1600, fi=0.6, fo=0.4, hall=0.35)

F.finish("p7", check=[(s(13450), s(13540), "Ab"), (s(14810), s(14920), "Fm")], level=-7.6, fxlevel=6.0, fxunder=7.0)
