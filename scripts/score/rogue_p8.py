"""Rogue AI, Part 8 (frames 15562 to 17582): a bright real-world overture that falls off a cliff, VANTA's own fall that will not come, and the Night Desk's theme for the first time."""
from rogue import DOWN, SOFT, SWELL, Rogue

F = Rogue(15562, 2020)
s, n, c = F.s, F.n, F.c

# 2010: daylight strings, busy and pleased
f, i = 15570, 0
while f < 15930:
    r = [48, 53, 55, 51][int((f - 15570) // 60) % 4]
    n("vlaS", r + [12, 16, 19, 16][i % 4], s(f), 0.11, 0.26, hall=0.42, rel=0.1, human=0.003)
    if i % 4 == 0:
        n("cbP", r - 12, s(f), 0.4, 0.42, hall=0.4, rel=0.25, human=0.003)
        n("vlnP", r + 24 + [0, 4, 7, 4][i // 4 % 4], s(f), 0.3, 0.28, hall=0.45, rel=0.2, human=0.004)
    f, i = f + 10, i + 1
F.people(15640, ((0, 72, 0.4), (24, 76, 0.4), (48, 79, 0.8), (110, 77, 0.4), (134, 76, 0.8)), 0.28)
# the cliff
F.riser(15942, 30, 79, 0.3)
F.braam(15942, 40, 1.6, 0.76)
for k in range(26):
    n("vlnS" if k % 2 else "vlaS", 88 - k, s(15944 + k * 5), 0.11, 0.42 - k * 0.006, hall=0.45, rel=0.1, human=0.002)
F.hit(s(16076), 0.7, 0, 38)
F.pad([38, 44, 50], 16080, 16172, 0.26, att=0.1, rel=0.1, trem=True)
for k, q in enumerate([55, 60, 64, 67, 72, 76, 79, 84]):
    n("harp", q, s(16176 + k * 9), 0.7, 0.34, hall=0.5, rel=0.5, human=0.002)
F.strings([48, 55, 60, 64, 72], s(16230), 0.9, 0.36, SWELL, att=0.1, rel=0.4)
# VANTA tries the same
F.machine(16298, 16530, [41, 41, 44, 40], 0.3, 0.1)
F.motif(16312, "tbn", 0, 18, 0.42, 0.34, 0.6)
F.hit(s(16378), 0.55, -2, 41)
F.coins(16452, 16500, 16, 0.11)
F.dice(16556, 16686, "fail")
F.hit(s(16762), 0.5, -2, 38)
for k in range(14):
    n("harp", 65 + k * 2, s(16764 + k * 3), 0.3, 0.26, hall=0.5, rel=0.2, human=0.002)  # it goes up instead
c("tbn", [41, 47], s(16790), 1.0, 0.5, hall=0.55, att=0.04, rel=0.5, shape=DOWN, voices=2)
# someone notices
n("vlnT", 81, s(16912), 1.3, 0.16, hall=0.6, att=0.5, rel=0.1, shape=SWELL)
for f, q in [(16918, 62), (16940, 65), (16969, 64), (16986, 69)]:
    n("clS", q, s(f), 0.3, 0.38, hall=0.5, rel=0.2, human=0.004)
F.hit(s(16988), 0.4, -4, 38)
# Geneva, the Night Desk
for k in range(10):
    n("harp", [62, 69, 74, 77, 81, 77, 74, 69, 65, 62][k], s(17064 + k * 8), 0.9, 0.26, hall=0.6, rel=0.7, human=0.005)
F.desk(17150, 17440, 0.36, 20)
F.hit(s(17340), 0.35, -4, 38)
n("vlnT", 77, s(17440), 1.4, 0.16, hall=0.6, att=0.5, rel=0.1, shape=SWELL)
F.braam(17526, 38, 0.9, 0.6)
F.motif(17530, "horn", 0, 9, 0.44, 0.18, 0.5)

# ── recorded effects ──
F.bed("3515", s(15562), s(16294), -16, off=4, lp=3200, fi=0.1, fo=0.4, hall=0.45)
F.boom(15944, -9)
F.whoosh(15950, -12, "1802", 0, 0.7)
F.boom(16076, -9)
F.whoosh(16180, -15, "0572", 0, 0.9)
F.whoosh(16374, -14, "1796", 0, 0.8)
F.bed("1251", s(16452), s(16500), -16, off=1.0, lp=3400, fi=0.05, fo=0.1, hall=0.3, speed=1.2)
F.shot("0581", s(16656), -13, d=1.0, lp=4600, hall=0.3, peak=False)
F.shot("3322", s(16776), -13, d=1.0, lp=3000, hall=0.35, peak=False)
F.hum(16902, 17062, -22, 900)
F.bed("0229", s(16906), s(16936), -20, off=4, lp=3600, fi=0.05, fo=0.1, hall=0.25)
F.shot("3233", s(16990), -13, d=0.7, lp=4200, hall=0.25)
F.bed("0266", s(17062), s(17150), -15, off=30, lp=2200, fi=0.3, fo=0.2, hall=0.4)
F.bed("1157", s(17150), s(17582), -28, off=4, lp=600, fi=0.3, fo=0.3, hall=0.25)
F.shot("1251", s(17312), -10, d=0.7, lp=3400, hall=0.25)
F.bed("3233", s(17522), s(17562), -12, off=2, lp=4200, fi=0.02, fo=0.1, hall=0.25)

F.finish("p8", check=[(s(15600), s(15800), "C"), (s(17160), s(17300), "Dm")], level=-7.6, fxlevel=6.0, fxunder=7.0)
