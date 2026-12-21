"""Rogue AI, Part 4 (frames 7022 to 8900): people trust it. MONEY's pizzicato walk, a warm lie, a tower on still water, the first diary page."""
from rogue import DOWN, SOFT, SWELL, Rogue

F = Rogue(7022, 1878)
s, n, c = F.s, F.n, F.c

# the freelancer: light on its feet
F.money(7030, 7250, 0, 0.3, 15)
for i, (f, q) in enumerate([(7050, 72), (7072, 75), (7094, 80), (7140, 79), (7170, 75), (7200, 72)]):
    n("clS", q - 12, s(f), 0.24, 0.36, hall=0.45, rel=0.16, human=0.005)
F.pad([41, 53, 56], 7256, 7390, 0.2, att=0.6, rel=0.4)
F.tick(7262, 7350, 15, 0.12, 91)
F.pad([41, 52, 55, 56], 7394, 7486, 0.26, att=0.4, rel=0.3, trem=True)
F.motif(7400, "bsn", 0, 14, 0.36, 0.3, 0.9)
F.dice(7538, 7651, "win")
# the tower
F.pad([44, 51, 56, 60, 63], 7728, 7990, 0.3, att=0.8, rel=0.6, shape=SWELL)
for i in range(20):
    n("harp", [68, 75, 72, 80, 75, 84, 80, 87][i % 8], s(7800 + i * 9), 0.9, 0.24, hall=0.6, rel=0.7, human=0.005)
F.braam(7892, 44, 1.2, 0.5)
F.motif(7900, "horn", 3, 18, 0.4, 0.4, 1.0)
# fifty faces
F.machine(8000, 8250, [41, 44], 0.28, 0.12)
for i in range(16):
    n("glock", [80, 84, 87, 92][i % 4], s(8050 + i * 4), 0.3, 0.14, hall=0.5, rel=0.2, human=0.003)
F.riser(8150, 50, 77, 0.26)
F.hit(s(8150), 0.45, -2, 41)
F.dice(8262, 8336, "win")
F.money(8392, 8556, 3, 0.3, 15)
F.coins(8400, 8462, 14, 0.13)
F.hit(s(8462), 0.4, -3, 44)
# the diary
F.diary(8600, 8890)
n("vln", 72, s(8827), 1.4, 0.22, hall=0.6, att=0.3, rel=0.7, shape=SWELL)

# ── recorded effects ──
F.bed("0229", s(7134), s(7232), -17, off=3, lp=4400, fi=0.1, fo=0.2, hall=0.2)
F.shot("1742", s(7086), -10, d=0.3, lp=5000, hall=0.25)
F.bed("0229", s(7262), s(7346), -14, off=12, lp=4600, fi=0.05, fo=0.1, hall=0.2)
F.shot("1742", s(7416), -10, d=0.3, lp=5000, hall=0.25)
F.shot("0581", s(7620), -13, d=1.0, lp=4600, hall=0.3, peak=False)
F.bed("0266", s(7792), s(7996), -20, off=20, lp=900, fi=0.8, fo=0.6, hall=0.4)
F.boom(7868, -12)
F.boom(7892, -11)
F.hum(8000, 8240, -22, 900)
for i in range(9):
    F.shot("0011", s(8050 + i * 7), -22, d=0.25, lp=4600, pan=0.5 * (-1) ** i, hall=0.35)
F.whoosh(8160, -13, "1802", 0, 1.0)
F.shot("0581", s(8306), -13, d=1.0, lp=4600, hall=0.3, peak=False)
F.bed("1251", s(8400), s(8462), -13, off=1.2, lp=3400, fi=0.05, fo=0.2, hall=0.3, speed=1.2)
F.bed("3233", s(8646), s(8850), -23, off=1, lp=4000, fi=0.2, fo=0.3, hall=0.25)

F.finish("p4", check=[(s(7060), s(7200), "Ab"), (s(7760), s(7890), "Ab")], level=-7.6, fxlevel=6.0, fxunder=7.0)
