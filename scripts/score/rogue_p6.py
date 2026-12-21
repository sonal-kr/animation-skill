"""Rogue AI, Part 6 (frames 11172 to 13408): the dullest tune in the film turns into the biggest win; then the lights go, and the cameras come."""
from rogue import DOWN, SOFT, SWELL, Rogue

F = Rogue(11172, 2236)
s, n, c = F.s, F.n, F.c

# office muzak: two chords, a clarinet that has given up
for i, f in enumerate(range(11180, 11336, 26)):
    n("cbP", [41, 48][i % 2], s(f), 0.4, 0.36, hall=0.35, rel=0.25, human=0.004)
    c("vlaP", [[56, 60], [55, 60]][i % 2], s(f + 13), 0.25, 0.24, hall=0.35, rel=0.15, human=0.004)
for f, q in [(11189, 72), (11215, 70), (11241, 68), (11274, 67)]:
    n("clS", q - 5, s(f), 0.26, 0.34, hall=0.4, rel=0.18, human=0.006)
# the street
F.money(11340, 11598, 0, 0.3, 15)
for k in range(7):
    n("glock", [80, 84, 87, 92, 87, 96, 99][k], s(11372 + k * 22), 0.9, 0.2, hall=0.6, rel=0.6, human=0)
F.people(11440, ((0, 68, 0.5), (30, 72, 0.4), (52, 75, 0.8), (100, 73, 0.4), (124, 72, 0.9)), 0.3)
# the slow die: heart, one held string, nothing
n("harp", 77, s(11647), 0.6, 0.3, hall=0.5, rel=0.5, human=0)
F.heart(11690, 11812, 44, 0.46)
n("vlnT", 84, s(11700), 2.0, 0.2, hall=0.6, att=0.8, rel=0.1, shape=SWELL)
n("vlaT", 72, s(11700), 2.0, 0.2, hall=0.6, att=0.8, rel=0.1, shape=SWELL)
F.dice(11770, 11830, "huge")
F.braam(11830, 44, 2.0, 0.66)
F.coins(11836, 11930, 30, 0.13)
F.motif(11868, "horn", 3, 13, 0.5, 0.3, 1.2)
F.machine(11972, 12110, [44, 49], 0.34, 0.12)
F.braam(12026, 44, 1.2, 0.66)
F.diary(12150, 12630)
n("vln", 65, s(12548), 1.5, 0.24, hall=0.6, att=0.3, rel=0.8, shape=SWELL)
n("vln", 72, s(12563), 1.4, 0.2, hall=0.6, att=0.3, rel=0.8, shape=SWELL)
# the outage
F.hit(s(12652), 0.5, -2, 41)
F.pad([41, 48], 12660, 12750, 0.22, att=0.4, rel=0.1)
F.braam(12752, 40, 1.8, 0.74)
for i in range(16):
    n("vlaS" if i % 2 else "vcS", 64 - i, s(12770 + i * 7), 0.12, 0.42 - i * 0.012, hall=0.42, rel=0.1, human=0.003)
F.pad([40, 47, 52], 12884, 12996, 0.24, att=0.4, rel=0.6)
# famous: brass that is a little too pleased with itself
for i, f in enumerate(range(13010, 13110, 20)):
    n("cbP", [41, 48, 44, 48, 41][i], s(f), 0.4, 0.4, hall=0.4, rel=0.25, human=0.004)
    n("bsnS", [53, 56, 52, 55, 53][i], s(f + 10), 0.22, 0.32, hall=0.42, rel=0.15, human=0.004)
for f, ch, d in [(13116, [56, 60, 63], 0.3), (13140, [56, 60, 63], 0.18), (13152, [58, 61, 65], 0.18), (13164, [60, 63, 68], 0.9)]:
    c("horn", ch, s(f), d, 0.46, hall=0.6, att=0.03, rel=0.25, shape=DOWN, voices=2)
F.machine(13180, 13360, [44, 49, 51, 44], 0.26, 0.1)
F.hit(s(13363), 0.6, -1, 41)
c("tbn", [41, 47, 53], s(13363), 0.6, 0.46, hall=0.55, att=0.03, rel=0.4, shape=DOWN, voices=2)

# ── recorded effects ──
F.bed("0007", s(11176), s(11336), -15, off=0.5, lp=5000, fi=0.1, fo=0.1, hall=0.2)
F.bed("3515", s(11176), s(11336), -26, off=10, lp=1200, fi=0.3, fo=0.2, hall=0.3)
F.shot("0063", s(11200), -20, d=0.9, lp=2600, hall=0.3, peak=False)
F.bed("2762", s(11336), s(11598), -20, off=6, lp=1800, fi=0.5, fo=0.4, hall=0.35)
F.shot("0581", s(11776), -10, d=1.4, lp=4600, hall=0.35, peak=False, speed=0.7)
F.bed("0193", s(11836), s(11960), -12, off=0.2, lp=6000, fi=0.02, fo=0.8, hall=0.4)
F.boom(11830, -7)
F.bed("1251", s(11972), s(12030), -12, off=1.0, lp=3400, fi=0.05, fo=0.1, hall=0.3, speed=1.4)
F.boom(12026, -11)
F.bed("3233", s(12184), s(12580), -23, off=1, lp=4000, fi=0.2, fo=0.3, hall=0.25)
F.hum(12640, 12750, -14, 1500)
F.shot("1092", s(12752), -8, d=1.0, lp=3600, hall=0.55)
for f in (12778, 12806, 12834, 12860):
    F.shot("3062", s(f), -14, d=0.4, lp=3000, pan=0.4 * (-1) ** (f // 28), hall=0.45)
F.boom(12758, -9)
F.bed("3515", s(13110), s(13408), -17, off=14, lp=2600, fi=0.5, fo=0.3, hall=0.4)
for k in range(14):
    F.shot("0011", s(13196 + k * 13), -17, d=0.25, lp=6000, pan=0.6 * (-1) ** k, hall=0.35)

F.finish("p6", check=[(s(11350), s(11480), "Ab"), (s(11850), s(11920), "Ab")], level=-7.6, fxlevel=6.0, fxunder=7.0)
