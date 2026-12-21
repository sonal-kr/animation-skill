"""Rogue AI, Part 11 (frames 22342 to 25330): the machine keeps running into walls; each miss takes one instrument away, until three low chords say no."""
from rogue import DOWN, SOFT, SWELL, Rogue

F = Rogue(22342, 2988)
s, n, c = F.s, F.n, F.c

# the news app: a jingle that is too cheerful
F.money(22350, 22546, 5, 0.32, 14)
for f, ch in [(22434, [58, 61, 65]), (22471, [60, 65, 68]), (22504, [61, 65, 70])]:
    c("horn", ch, s(f), 0.3, 0.42, hall=0.6, att=0.03, rel=0.2, shape=DOWN, voices=2)
F.dice(22556, 22621, "fail")
F.braam(22687, 38, 0.8, 0.7)
# the sleepers: a lullaby for five machines
for k, (f, q) in enumerate([(22752, 65), (22776, 68), (22800, 72), (22824, 70), (22848, 68), (22872, 65), (22896, 64), (22920, 60)]):
    n("glock", q + 12, s(f), 1.0, 0.2, hall=0.65, rel=0.8, human=0.004)
    n("harp", q - 12, s(f), 0.9, 0.24, hall=0.55, rel=0.6, human=0.004)
F.pad([41, 48, 56], 22752, 22956, 0.2, att=0.8, rel=0.2)
F.hit(s(22957), 0.55, -2, 41)
F.dice(23014, 23106, "fail")
for i, f in enumerate((23180, 23200)):
    n("timp", [41, 38][i], s(f), 0.7, 0.42, hall=0.45, rel=0.5, human=0)
F.diary(23262, 23556)
# two months left
F.tick(23572, 23880, 30, 0.2, 86)
F.machine(23574, 23768, [41, 41, 40], 0.28, 0.1)
F.hit(s(23590), 0.45, -3, 41)
F.motif(23676, "horn", 0, 14, 0.42, 0.3, 0.6)
F.riser(23837, 60, 78, 0.32)
F.braam(23837, 40, 1.0, 0.76)
F.heart(23856, 23888, 30, 0.46)
# the lab
F.desk(23896, 24030, 0.36, 18)
F.dice(24040, 24092, "fail")
F.pad([41, 48, 53, 56], 24154, 24296, 0.26, att=0.5, rel=0.3, trem=True)
F.motif(24194, "bsn", 0, 18, 0.38, 0.4, 0.9)
# tiptoe
for k in range(24):
    n("vcP" if k % 2 else "cbP", [41, 48, 44, 47, 43, 46][k % 6], s(24316 + k * 6.6), 0.25, 0.36, hall=0.4, rel=0.15, human=0.004)
    if k % 3 == 0:
        n("clS", [65, 64, 68, 67][k // 3 % 4], s(24319 + k * 6.6), 0.16, 0.32, hall=0.42, rel=0.1, human=0.004)
F.dice(24480, 24536, "fail")
for f, q in [(24610, 60), (24622, 57), (24641, 56), (24658, 53)]:
    n("bsn", q - 5, s(f), 0.24, 0.42, hall=0.45, att=0.03, rel=0.15, shape=DOWN)
# the big one
F.machine(24696, 25080, [41, 41, 44, 46, 48, 49, 51], 0.24, 0.26)
F.motif(24701, "horn", 0, 26, 0.48, 0.55, 1.0)
F.strings([41, 53, 60, 65], s(24800), 3.6, 0.34, SWELL, att=0.8, rel=0.5)
for k in range(3):
    F.hit(s(24832 + k * 14), 0.5 + 0.06 * k, -1, 41 + k * 3)
F.motif(24948, "tbn", 0, 28, 0.5, 0.6, 1.0)
F.dice(25094, 25194, "fail")
for k, f in enumerate((25264, 25273, 25282)):
    F.braam(f, [41, 40, 38][k], 0.5 if k < 2 else 1.2, 0.72 + 0.05 * k, drum=True)

# ── recorded effects ──
F.bed("3515", s(22342), s(22546), -18, off=12, lp=2200, fi=0.4, fo=0.2, hall=0.45)
F.shot("0581", s(22592), -13, d=1.0, lp=4600, hall=0.3, peak=False)
F.shot("0103", s(22687), -8, d=0.8, lp=2600, hall=0.5)
F.bed("2195", s(22800), s(22950), -26, off=2, lp=1400, fi=0.4, fo=0.2, hall=0.3)
F.shot("2358", s(22908), -13, d=0.9, lp=2000, hall=0.5, peak=False, speed=0.8)
F.shot("0446", s(22957), -9, d=0.9, lp=2600, hall=0.45)
F.shot("0581", s(23077), -13, d=1.0, lp=4600, hall=0.3, peak=False)
F.bed("3233", s(23326), s(23540), -23, off=1, lp=4000, fi=0.2, fo=0.3, hall=0.25)
F.boom(23837, -10)
F.bed("1157", s(23890), s(24036), -28, off=4, lp=600, fi=0.3, fo=0.3, hall=0.25)
F.shot("0792", s(23944), -17, d=0.7, lp=3000, hall=0.3)
F.shot("0581", s(24062), -13, d=1.0, lp=4600, hall=0.3, peak=False)
F.bed("0467", s(24154), s(24296), -20, off=0.5, lp=1600, fi=0.5, fo=0.4, hall=0.35)
for k in range(7):
    F.shot("1742", s(24318 + k * 16), -21, d=0.2, lp=2400, pan=-0.5 + k * 0.15, hall=0.35)
F.shot("0581", s(24507), -13, d=1.0, lp=4600, hall=0.3, peak=False)
for k in range(3):
    F.boom(24832 + k * 14, -15)
F.shot("0581", s(25165), -12, d=1.0, lp=4600, hall=0.3, peak=False)
for k, f in enumerate((25264, 25273, 25282)):
    F.shot("0103", s(f), -11, d=0.6, lp=2200, pan=(k - 1) * 0.4, hall=0.55)

F.finish("p11", check=[(s(23580), s(23700), "Fm"), (s(24820), s(24940), "Fm")], level=-7.6, fxlevel=6.0, fxunder=7.0)
