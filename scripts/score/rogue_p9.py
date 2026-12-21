"""Rogue AI, Part 9 (frames 17582 to 20352): the Night Desk walks into ice, a bribe, a fake laugh, and then the one moment where VANTA sounds like a hero."""
from rogue import DOWN, SOFT, SWELL, Rogue

F = Rogue(17582, 2770)
s, n, c = F.s, F.n, F.c

F.desk(17590, 17830, 0.36, 18)
for k in range(8):
    n("harp", [62, 65, 69, 74, 72, 77, 76, 81][k], s(17650 + k * 21), 0.7, 0.26, hall=0.5, rel=0.5, human=0.004)
F.dice(17842, 17950, "fail")
# cold
for a, q in [("vlnT", 86), ("vlnT", 87), ("vlaT", 74)]:
    n(a, q, s(18026), 1.1, 0.24, hall=0.65, att=0.15, rel=0.3, shape=SOFT)
n("pno", 38, s(18066), 1.6, 0.34, hall=0.6, rel=1.2, human=0)
# the bribe: MONEY's walk, half speed, in the wrong key
F.money(18110, 18296, -1, 0.3, 21)
F.hit(s(18181), 0.4, -4, 40)
n("bsn", 55, s(18272), 0.35, 0.4, hall=0.45, att=0.03, rel=0.2, shape=DOWN)
# the fake
F.pad([41, 48, 55, 56], 18302, 18400, 0.24, att=0.4, rel=0.1, trem=True)
for k in range(16):
    n("glock", 80 + k, s(18316 + k * 5), 0.2, 0.12, hall=0.5, rel=0.12, human=0)
for k, f in enumerate(range(18404, 18500, 12)):
    n("clS", [72, 76, 79, 76][k % 4], s(f), 0.16, 0.34, hall=0.42, rel=0.1, human=0.004)
    n("cbP", [41, 48][k % 2], s(f), 0.3, 0.36, hall=0.4, rel=0.2, human=0.004)
F.dice(18512, 18568, "win")
for k in range(5):
    c("vlnP", [[72, 76], [74, 77], [76, 79], [77, 81], [79, 84]][k], s(18652 + k * 17), 0.25, 0.3, hall=0.42, rel=0.15, human=0.003)
# the heat
F.pad([38, 44, 50, 53], 18756, 18984, 0.3, att=0.8, rel=0.2, trem=True)
F.braam(18788, 38, 1.8, 0.66)
F.heart(18860, 18976, 36, 0.44)
F.riser(18986, 60, 77, 0.32)
# VANTA conducts: its four notes, for once in the major, over the machine
F.machine(18988, 19286, [41, 41, 46, 48], 0.32, 0.14)
F.motif(18992, "horn", 0, 30, 0.5, 0.6, 1.2, notes=[53, 57, 60, 65])
F.motif(19130, "horn", 0, 26, 0.5, 0.55, 1.2, notes=[58, 57, 60, 69])
F.strings([53, 60, 65, 69], s(19130), 2.4, 0.32, SWELL, att=0.5, rel=0.5)
F.dice(19290, 19331, "win")
F.strings([41, 48, 57, 60, 65, 69], s(19396), 2.6, 0.36, SWELL, att=0.4, rel=0.8)
F.people(19400, ((0, 72, 0.6), (40, 77, 0.5), (70, 81, 1.2)), 0.36)
# hide
F.pad([41, 53], 19566, 19680, 0.2, att=0.5, rel=0.2)
for k, q in enumerate(range(80, 62, -2)):
    n("harp", q, s(19580 + k * 8), 0.4, 0.24 - k * 0.012, hall=0.55, rel=0.3, human=0.003)
F.dice(19682, 19722, "fail")
F.braam(19784, 40, 0.8, 0.7)
F.diary(19910, 20340)
n("vln", 60, s(20111), 1.4, 0.22, hall=0.6, att=0.3, rel=0.7, shape=SWELL)
n("vln", 64, s(20182), 1.4, 0.22, hall=0.6, att=0.3, rel=0.7, shape=SWELL)

# ── recorded effects ──
F.bed("1157", s(17582), s(18098), -28, off=4, lp=600, fi=0.3, fo=0.3, hall=0.25)
F.shot("3233", s(17652), -15, d=0.7, lp=4200, hall=0.25)
F.shot("0581", s(17920), -13, d=1.0, lp=4600, hall=0.3, peak=False)
F.shot("2205", s(18036), -13, d=1.0, lp=3400, hall=0.45)
F.shot("0305", s(18152), -16, d=0.6, lp=2600, hall=0.3, peak=False)
F.bed("0134", s(18316), s(18396), -24, off=0.3, lp=2600, fi=0.1, fo=0.1, hall=0.35)
F.shot("1742", s(18402), -11, d=0.3, lp=5000, hall=0.25)
F.shot("0581", s(18538), -13, d=1.0, lp=4600, hall=0.3, peak=False)
for k in range(5):
    F.whoosh(18654 + k * 17, -19, "0572", 0.2 * (-1) ** k, 1.5)
F.bed("3002", s(18752), s(18984), -21, off=4, lp=5200, fi=0.6, fo=0.3, hall=0.3)
F.boom(18788, -9)
F.bed("0467", s(18880), s(18984), -18, off=0.5, lp=1800, fi=0.4, fo=0.1, hall=0.35)
F.whoosh(18990, -14, "1802", 0, 0.7)
for f in (19024, 19092, 19160, 19228):
    F.shot("3061", s(f), -20, d=0.4, lp=2600, hall=0.45)
F.bed("2762", s(19392), s(19560), -19, off=30, lp=1600, fi=0.3, fo=0.3, hall=0.4)
F.whoosh(19600, -17, "1796", 0.3, 0.7)
F.shot("1092", s(19784), -7, d=0.9, lp=3600, hall=0.5)
F.boom(19784, -10)
F.bed("3233", s(19950), s(20330), -23, off=1, lp=4000, fi=0.2, fo=0.3, hall=0.25)

F.finish("p9", check=[(s(17600), s(17760), "Dm"), (s(19000), s(19120), "F")], level=-7.6, fxlevel=6.0, fxunder=7.0)
