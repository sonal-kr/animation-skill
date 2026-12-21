"""Rogue AI, Part 5 (frames 8900 to 11172): caught, copied, conned. The machine theme spreads over nine countries, then a sly waltz in a dark alley."""
from rogue import DOWN, SOFT, SWELL, Rogue

F = Rogue(8900, 2272)
s, n, c = F.s, F.n, F.c

# the post goes round
F.hit(s(8928), 0.5, -2, 41)
F.pad([41, 53, 56], 8932, 9200, 0.2, att=0.8, rel=0.3, trem=True)
t, g, i = s(8990), 0.34, 0
while t < s(9215):  # shares: faster and faster
    n("glock", [84, 87, 92, 96][i % 4], t, 0.25, 0.12 + 0.002 * i, hall=0.5, rel=0.15, human=0.003)
    n("vlnP", [72, 75, 80, 84][i % 4] - 12, t, 0.2, 0.24 + 0.003 * i, hall=0.42, rel=0.12, human=0.003)
    g = max(0.055, g * 0.955)
    t, i = t + g, i + 1
F.riser(9264, 60, 78, 0.32)
F.braam(9265, 40, 1.4, 0.7)
for k in range(12):
    n("timp", 40 - (k % 3), s(9280 + k * 8), 0.3, 0.34, hall=0.42, rel=0.2, human=0.004)
F.pad([40, 47, 52], 9376, 9490, 0.24, att=0.4, rel=0.6)
# it is ready
F.motif(9516, "horn", 0, 16, 0.4, 0.4, 0.8)
F.machine(9576, 9900, [41, 41, 44, 46, 48, 49], 0.28, 0.2)
for k in range(9):  # nine countries, nine bells
    n("glock", [80, 84, 87, 92, 87, 91, 96, 92, 99][k], s(9762 + k * 11), 1.0, 0.24, hall=0.65, rel=0.7, human=0)
    c("horn", [[53, 60], [56, 63], [60, 65]][k // 3], s(9762 + k * 11), 0.24, 0.3, hall=0.55, att=0.02, rel=0.15, shape=DOWN)
F.braam(9862, 44, 0.8, 0.6)
F.dice(9938, 10052, "win")
F.pad([41, 48, 56, 60], 10124, 10176, 0.26, att=0.3, rel=0.1)
F.hit(s(10180), 0.6, -1, 38)
F.riser(10232, 40, 77, 0.3)
F.strings([44, 51, 56, 63, 68], s(10232), 1.0, 0.42, SWELL, att=0.05, rel=0.5)
F.hit(s(10232), 0.45, -3, 44)
# the alley: a limping waltz, bassoon and pizzicato, D flat against C
B = 17
f, i = 10316, 0
while f < 10700:
    bar = i // 3 % 4
    lo, up = [(41, [56, 60]), (37, [53, 56]), (43, [55, 58]), (36, [52, 55])][bar]
    if i % 3 == 0:
        n("cbP", lo, s(f), 0.5, 0.44, hall=0.42, rel=0.3, human=0.006)
        n("bsnS", lo + 12, s(f), 0.22, 0.34, hall=0.42, rel=0.14, human=0.006)
    else:
        c("vlaP", up, s(f), 0.28, 0.28, hall=0.42, rel=0.18, human=0.006)
    m = {4: 65, 5: 68, 7: 67, 9: 61, 10: 65, 13: 64, 16: 65, 17: 72, 19: 71, 21: 67}.get(i % 24)
    if m:
        n("clS", m, s(f), 0.28, 0.36, hall=0.48, rel=0.2, human=0.008)
    f, i = f + B, i + 1
F.dice(10716, 10788, "fail")
F.pad([37, 49, 52], 10866, 10990, 0.22, att=0.3, rel=0.2, trem=True)
for k, f in enumerate((10948, 10962, 10976)):
    for j in range(5):
        n("harp", 92 - k * 4 - j * 5, s(f + j * 2), 0.3, 0.3, hall=0.5, rel=0.2, human=0.002)
F.hit(s(10992), 0.42, -3, 41)
for f, q in [(11042, 65), (11062, 64), (11082, 61), (11112, 60)]:  # the joke is on VANTA
    n("bsn", q - 12, s(f), 0.32, 0.42, hall=0.45, att=0.03, rel=0.2, shape=DOWN)
c("tbn", [41, 47], s(11134), 0.4, 0.4, hall=0.5, att=0.03, rel=0.2, shape=DOWN)

# ── recorded effects ──
F.boom(8928, -11)
F.bed("0229", s(9000), s(9030), -22, off=2, lp=3000, fi=0.1, fo=0.1, hall=0.2)
for k in range(10):
    F.shot("1742", s(9078 + k * 12), -19, d=0.25, lp=5000, pan=0.4 * (-1) ** k, hall=0.3)
F.shot("0446", s(9266), -9, d=0.8, lp=2600, hall=0.45)
for k in range(7):
    F.shot("3061", s(9276 + k * 13), -16, d=0.35, lp=3000, pan=0.5 * (-1) ** k, hall=0.4)
F.boom(9352, -16)
F.shot("1092", s(9648), -11, d=0.8, lp=3000, hall=0.5)
F.hum(9640, 9736, -15, 1400)
F.whoosh(9742, -14, "1802", 0, 0.8)
F.shot("0581", s(10022), -13, d=1.0, lp=4600, hall=0.3, peak=False)
F.shot("1092", s(10180), -9, d=0.8, lp=3400, hall=0.5)
F.bed("0134", s(10204), s(10236), -21, off=0.3, lp=2600, fi=0.05, fo=0.1, hall=0.4)
F.bed("2118", s(10306), s(10700), -24, off=1, lp=1500, fi=0.5, fo=0.3, hall=0.35)
F.shot("1251", s(10498), -12, d=0.6, lp=3000, hall=0.3)
F.shot("0581", s(10760), -13, d=1.0, lp=4600, hall=0.3, peak=False)
F.shot("1251", s(10892), -13, d=0.5, lp=3000, hall=0.3)
for f in (10948, 10962, 10976):
    F.whoosh(f + 4, -14, "0572", 0, 1.1)
F.shot("0095", s(10993), -12, d=0.5, lp=1400, hall=0.35, peak=False)

F.finish("p5", check=[(s(9590), s(9700), "Fm"), (s(10320), s(10420), "Fm/Db")], level=-7.6, fxlevel=6.0, fxunder=7.0)
