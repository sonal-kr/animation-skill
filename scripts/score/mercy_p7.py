"""Mercy, Part 7 (frames 27144 to 30636): the lantern with no name. A wave of years and glass, four players for four faces, a pen, the old bell note alive again in 2027, one high note that never ends, the worst roll, and a child's theme with a hole in it."""
from mercy import DOWN, SOFT, SWELL, UP, Hollow

F = Hollow(27144, 3492, seed=53, keep=[(28344, 29086)])
s, n, c = F.s, F.n, F.c

# 69. a hundred and sixty-seven years
F.run(27150, 27432, 38, 0.24, 0.34, 6)
F.pad([38, 45, 50, 57, 62], 27150, 27436, 0.28, att=0.8, rel=0.2, shape=UP)
F.low(27180, 38, 2.4, 0.42)
c("horn", [50, 57, 62, 65], s(27290), 2.3, 0.50, hall=0.7, att=0.5, rel=0.4, shape=UP, voices=2)
c("tbn", [38, 50, 57], s(27320), 1.8, 0.44, hall=0.65, att=0.4, rel=0.4, shape=UP, voices=2)
F.swell(s(27432), 1.8, -2)
F.ticks(27172, 27430, 330, 0.13, 71)
F.hit(s(27436), 0.42, -4, 38)
# 70. one flame in a very large dark
F.pad([38, 50], 27480, 27850, 0.16, att=1.8, rel=1.2)
for f, q in ((27520, 74), (27580, 77), (27660, 72), (27716, 70)):
    n("pno", q, s(f), 2.6, 0.24, hall=0.85, rel=2.0, human=0)
n("vln", 82, s(27770), 1.6, 0.20, hall=0.8, att=0.6, rel=0.9, shape=SWELL)
# 71. Ida, Nell, Theo, Mara: one instrument each; for you, nobody plays
F.pad([41, 48, 53], 27850, 28140, 0.18, att=0.9, rel=0.9)
for ins, f, q, d in (("ob", 27902, 77, 0.9), ("ob", 27950, 76, 0.5), ("fl", 28000, 79, 0.7), ("cl", 28046, 72, 0.6), ("vln", 28086, 74, 1.0)):
    n(ins, q, s(f), d, 0.32, hall=0.65, att=0.08, rel=0.4, shape=SWELL)
for i, f in enumerate((27902, 28000, 28046, 28086)):
    n("harp", [65, 67, 60, 62][i], s(f), 1.6, 0.24, hall=0.6, rel=1.2, human=0); n("glock", [89, 91, 84, 86][i], s(f), 1.4, 0.12, hall=0.75, rel=1.1, human=0)
n("glock", 94, s(28150), 2.6, 0.10, hall=0.9, rel=2.2, human=0)
# 72. the word
F.pad([34, 46, 53, 58], 28240, 28350, 0.22, att=0.5, rel=0.8, shape=SWELL)
n("pno", 46, s(28284), 2.4, 0.34, hall=0.7, rel=1.8, human=0)
# 73. 2027: the hall is alive, the bell note is still there
F.pad([41, 48, 53, 57, 60], 28356, 28850, 0.18, att=1.0, rel=0.9)
F.lullaby(28370, 28840, 38, 0.22, 0, full=True)
F.noname(28780, 0.26, 32)
F.pad([38, 45, 53], 28856, 29086, 0.18, att=0.7, rel=0.7)
F.cello([(28880, 57, 60), (28946, 58, 50), (29002, 57, 80)], 0.30)
# 74. four hundred years of work
for i, f in enumerate(range(29092, 29372, 9)):
    k = (f - 29092) / 280
    n("clS", [62, 65, 67, 70, 67, 65][i % 6] + (12 if i % 12 > 8 else 0), s(f), 0.12, 0.20 + 0.12 * k, hall=0.45, rel=0.1, human=0.002)
    if i % 2 == 0:
        n("bsnS", [38, 43, 41, 46][(i // 2) % 4], s(f), 0.14, 0.24 + 0.10 * k, hall=0.45, rel=0.1, human=0.002)
F.pad([38, 43, 50, 58, 62], 29100, 29376, 0.24, att=1.2, rel=0.4, shape=UP)
F.swell(s(29374), 1.2, -5)
F.pad([43, 50, 58, 65, 70], 29380, 29512, 0.24, att=0.4, rel=0.6, shape=SWELL)
n("glock", 94, s(29448), 2.2, 0.16, hall=0.8, rel=1.8, human=0)
for i, f in enumerate(range(29516, 29578, 10)):
    n("harp", [82, 79, 77, 74, 72, 70, 67][i], s(f), 0.8, 0.24, hall=0.55, rel=0.6, human=0)
n("vln", 94, s(29581), 3.0, 0.24, hall=0.85, att=0.02, rel=0.5, shape=SOFT); n("vln", 89, s(29581), 3.0, 0.16, hall=0.85, att=0.02, rel=0.5, shape=SOFT)
n("glock", 98, s(29580), 2.4, 0.18, hall=0.85, rel=2.0, human=0)
# 75. the slowest roll there is
F.clock(29782, 29822, 0.18, 20, 50)
n("vlnP", 82, s(29814), 0.5, 0.40, hall=0.5, rel=0.4, human=0)
t = 29828
g = 13.0
i = 0
while t < 29968:
    n("harp", [68, 67, 68, 72][i % 4], s(t), 0.22, 0.24 + 0.004 * i, hall=0.45, rel=0.16, human=0.002)
    g = g * 0.95 if t < 29900 else g * 1.16
    t, i = t + max(5, g), i + 1
F.hit(s(29994), 0.80, 0, 38)
c("tbn", [38, 39, 44], s(29994), 1.5, 0.56, hall=0.65, att=0.02, rel=0.7, shape=DOWN, voices=2)
F.low(30088, 34, 1.6, 0.44)
# 76. her theme, slow, with the hole in it
F.pad([41, 48, 53, 60], 30196, 30640, 0.17, att=1.3, rel=0.6)
F.lullaby(30214, 30600, 46, 0.24, 0, full=False)
F.cello([(30420, 53, 60), (30486, 60, 60), (30552, 58, 80)], 0.30)

# ── recorded effects ──
F.bed("2443", s(27160), s(27460), -13, off=2, lp=2600, fi=0.8, fo=0.6, hall=0.4)
F.shot("1022", s(27300), -6, d=3.0, lp=1600, hall=0.5)
F.shot("2205", s(27252), -10, d=1.4, lp=3200, hall=0.5, peak=False)
F.shot("2207", s(27352), -10, d=1.4, lp=3200, hall=0.5, peak=False)
F.bed("2443", s(27460), s(27850), -20, off=12, lp=1300, fi=0.5, fo=0.8, hall=0.5)
F.bed("3322", s(27700), s(28344), -27, off=1.0, lp=3000, fi=1.0, fo=0.2, hall=0.2)
F.bed("3233", s(28242), s(28314), -9, off=0.6, lp=6500, fi=0.03, fo=0.05, hall=0.12)
F.bed("3515", s(28344), s(29086), -24, off=8, lp=1100, fi=0.3, fo=0.5, hall=0.6)
F.shot("3233", s(28480), -22, off=1.0, d=0.2, lp=5000, hall=0.15, peak=False)
F.shot("1742", s(28919), -12, d=0.3, lp=3600, hall=0.25, peak=False)
F.shot("0013", s(28950), -17, off=0.2, d=0.8, lp=3000, hall=0.2, peak=False)
for i, f in enumerate(range(29100, 29370, 13)):
    F.shot("0193", s(f), -21 + 1.5 * ((i * 7) % 3), off=0.3 + 0.37 * (i % 6), d=0.22, hp=1800, pan=-0.5 + 1.0 * ((i * 5) % 7) / 6, hall=0.35, peak=False)
F.bed("0150", s(29090), s(29500), -21, off=0.4, lp=2400, fi=0.4, fo=0.5, hall=0.25)
for f in (29160, 29262, 29330):
    F.shot("2206", s(f), -17, off=0.1, d=0.5, hp=900, lp=5200, hall=0.35, peak=False)
F.shot("1384", s(29580), -7, off=0.4, d=0.5, lp=5200, hall=0.4)
F.bed("0007", s(29504), s(29580), -12, off=1.0, lp=3600, fi=0.1, fo=0.02, hall=0.25, speed=1.6)
F.shot("0581", s(29838), -10, d=2.4, lp=4400, hall=0.25, speed=0.72, peak=False)
F.bed("2443", s(30020), s(30636), -19, off=20, lp=1400, fi=0.8, fo=0.4, hall=0.4)
F.shot("2195", s(30350), -16, off=0.4, d=1.9, lp=3200, hall=0.2, speed=1.25, peak=False)

F.finish("p7", check=[(s(27200), s(27430), "D")], level=-7.6, fxlevel=6.0, fxunder=2.0)
print("notes A left out:", F.lost)
