"""Mercy, Part 9 (frames 34296 to 38590): what it cost, and the last label. Glass and one low string for ten thousand dark lanterns; the warm chord with nothing in the middle for the smile; a held breath for the face in the glass. Then spring, still without the note A. It comes back with one match, and stays to the end."""
from mercy import DOWN, SOFT, SWELL, UP, Hollow

F = Hollow(34296, 4294, seed=61, keep=[(37924, 38700)])
s, n, c = F.s, F.n, F.c

# 87. ten thousand lanterns, all out
F.pad([38, 50], 34318, 34860, 0.20, att=2.2, rel=1.4)
F.fall(34360, 34600, 91, 14, 0.13)
F.ticks(34340, 34620, 12, 0.05, 81)
for f, q in ((34420, 74), (34512, 70), (34604, 67), (34690, 65), (34782, 62)):
    n("pno", q, s(f), 2.8, 0.22, hall=0.85, rel=2.0, human=0)
F.pad([43, 55, 58, 62], 34600, 34860, 0.18, att=1.4, rel=1.0, shape=SWELL)
# 88. twelve rolls; then his smile: warm, and nothing inside
F.clock(34876, 35110, 0.12, 30, 50)
F.pad([38, 45 - 2, 50], 34870, 35130, 0.16, att=1.0, rel=0.6)
F.pad([41, 48, 53, 60, 65], 35136, 35300, 0.22, att=0.8, rel=0.9, shape=SOFT)
for f, q in ((35200, 72), (35236, 70), (35268, 65)):
    n("pno", q, s(f), 1.6, 0.24, hall=0.75, rel=1.2, human=0)
# 89. what age would you stay: a music box, three ages, no answer
F.pad([46, 53, 58], 35310, 35770, 0.16, att=1.6, rel=0.9)
F.lullaby(35320, 35540, 44, 0.17, 0, full=False)
for f, q, ins in ((35566, 77, "fl"), (35620, 74, "cl"), (35664, 65, "bsn")):
    n(ins, q, s(f), 0.8, 0.28, hall=0.7, att=0.10, rel=0.5, shape=SWELL)
F.cello([(35690, 58, 60), (35750, 55, 40)], 0.26)
n("glock", 94, s(35742), 2.4, 0.12, hall=0.85, rel=2.0, human=0)
# 90. one small light, very far away
F.pad([50, 57 - 2, 62, 74], 35786, 35940, 0.20, att=0.9, rel=0.8, shape=UP)
n("vln", 86, s(35800), 2.0, 0.18, hall=0.9, att=0.9, rel=0.9, shape=SWELL)
n("glock", 98, s(35850), 2.0, 0.12, hall=0.9, rel=1.8, human=0)
# 91. forty years: the first spring music of the film, thin as paper
F.pad([41, 48, 53, 60], 35966, 36180, 0.22, att=1.2, rel=0.8)
F.climb(35970, 36090, 53, 12, 0.20)
F.lullaby(36020, 36180, 40, 0.22, 0, full=True)
n("ob", 72, s(36090), 1.1, 0.30, hall=0.65, att=0.12, rel=0.5, shape=SWELL)
F.pad([38, 50, 53, 58], 36186, 36345, 0.20, att=0.8, rel=0.7)
F.cello([(36200, 62, 50), (36264, 60, 44), (36316, 58, 90)], 0.36)
F.pad([41, 48, 55, 60], 36360, 36560, 0.18, att=1.0, rel=0.8)
for f, q in ((36404, 72), (36456, 77), (36512, 74)):
    n("harp", q, s(f), 1.6, 0.24, hall=0.6, rel=1.2, human=0); n("glock", q + 12, s(f), 1.2, 0.10, hall=0.75, rel=1.0, human=0)
# 92. the empty place: the wide chord of shot 81, warmer, its middle note still missing
F.pad([38, 45 - 2, 50, 57 - 2, 62, 67], 36566, 36790, 0.28, att=0.9, rel=0.9, shape=SWELL)
c("horn", [50, 55, 62], s(36590), 2.6, 0.36, hall=0.75, att=0.6, rel=0.9, shape=SWELL, voices=2)
F.pad([46, 53, 58, 65], 36796, 36975, 0.22, att=0.8, rel=0.8, shape=SWELL)
n("vln", 77, s(36862), 1.5, 0.28, hall=0.7, att=0.3, rel=0.7, shape=SWELL)
# 93. the rope: she waits for a note that does not come
F.pad([43, 50, 58], 36990, 37250, 0.20, att=1.0, rel=0.3, trem=True)
F.cello([(37010, 55, 54), (37070, 58, 60), (37136, 62, 80)], 0.32)
n("vln", 79, s(37200), 0.9, 0.18, hall=0.7, att=0.3, rel=0.12, shape=UP)
# 94. and Mercy does something nobody asked
F.pad([38, 50], 37350, 37600, 0.18, att=1.4, rel=0.8)
F.lullaby(37476, 37764, 36, 0.24, 0, full=True)
F.pad([41, 48, 53, 60], 37590, 37766, 0.22, att=0.9, rel=0.6, shape=UP)
F.pad([46, 53, 58, 62], 37766, 37890, 0.24, att=0.5, rel=0.12, shape=UP)
for i, f in enumerate(range(37776, 37868, 13)):
    n("harp", [70, 74, 77, 79, 82, 84, 86][i % 7], s(f), 0.8, 0.22, hall=0.55, rel=0.6, human=0)
# the match: a breath of nothing, then the note that has been missing for a hundred and sixty-seven years
F.bell(37930, 0.42, low=True)
F.pad([41, 48, 53, 57, 60, 65, 69], 37932, 38130, 0.34, att=0.5, rel=1.0, shape=SWELL)
c("horn", [53, 57, 60, 65], s(37934), 2.4, 0.44, hall=0.7, att=0.4, rel=1.0, shape=SWELL, voices=2)
n("vln", 81, s(37960), 2.6, 0.34, hall=0.65, att=0.5, rel=0.9, shape=SWELL, voices=3)
F.lullaby(37966, 38300, 38, 0.24, 0, full=True)
# 95. the one holding the cure: no name, asked once more
F.pad([38, 45, 53, 57], 38130, 38320, 0.24, att=0.7, rel=0.7)
F.cello([(38086, 57, 46), (38140, 58, 50), (38200, 57, 40), (38246, 53, 70)], 0.38)
F.noname(38196, 0.22, 34)
# 96. and answered: A, F. Mercy
F.pad([34, 46, 53, 58, 62, 65], 38322, 38410, 0.26, att=0.4, rel=0.5, shape=UP)
F.pad([29, 41, 48, 53, 57, 60, 65, 69], 38414, 38470, 0.36, att=0.10, rel=1.6, shape=DOWN)
n("pno", 81, s(38416), 2.6, 0.32, hall=0.8, rel=2.0, human=0); n("pno", 77, s(38430), 2.6, 0.30, hall=0.8, rel=2.0, human=0)
F.bell(38448, 0.30)

# ── recorded effects ──
F.bed("2443", s(34300), s(35780), -17, off=8, lp=1700, fi=1.4, fo=0.8, hall=0.45)
F.bed("0266", s(34596), s(35300), -26, off=44, lp=900, fi=1.0, fo=0.8, hall=0.5)
for i, f in enumerate((34400, 34530, 34700)):
    F.shot(["2205", "2207", "2206"][i], s(f), -21, d=1.2, lp=3600, pan=-0.4 + 0.4 * i, hall=0.6, peak=False)
F.shot("0581", s(34884), -22, off=0.9, d=0.7, lp=2200, hall=0.5, peak=False)
F.shot("2195", s(35300), -24, off=0.4, d=1.9, lp=2200, hall=0.3, peak=False)
F.shot("2195", s(35480), -24, off=0.4, d=1.9, lp=2200, hall=0.3, peak=False)
F.bed("2715", s(35952), s(37340), -16, off=30, lp=5200, fi=1.0, fo=1.0, hall=0.3)
F.bed("0266", s(35952), s(37340), -22, off=20, lp=1500, fi=1.0, fo=1.0, hall=0.4)
for f, g, p in ((35990, -11, -0.5), (36240, -17, -0.5), (36600, -9, 0.3), (36790, -14, -0.4), (37020, -18, -0.6)):
    F.shot("3483", s(f), g, off=0.28, d=1.7, pan=p, hall=0.4, peak=False)
F.shot("2195", s(36256), -17, off=0.4, d=1.9, lp=2400, hall=0.25, speed=0.8, peak=False)
F.shot("0013", s(36856), -20, off=0.2, d=0.5, lp=2400, hall=0.2, peak=False)
F.shot("1845", s(37090), -21, off=0.4, d=0.3, lp=1200, hall=0.3, peak=False)
F.shot("1787", s(37262), -19, off=0, d=0.9, lp=1800, hall=0.3, peak=False)
F.shot("0305", s(37300), -27, off=0.1, d=0.8, lp=1500, hall=0.5, speed=0.7, peak=False)
F.bed("2443", s(37340), s(38440), -23, off=20, lp=1300, fi=0.8, fo=0.03, hall=0.4)
F.bed("1020", s(37400), s(38440), -27, off=3, lp=5200, fi=1.6, fo=0.03, hall=0.4)
F.bed("2358", s(37560), s(37650), -21, off=0.4, lp=900, fi=0.3, fo=0.4, hall=0.5, speed=0.5)
F.shot("0193", s(37646), -23, off=1.0, d=0.6, hp=2200, lp=7000, hall=0.4, peak=False)
F.shot("0193", s(37706), -26, off=2.2, d=0.6, hp=2200, lp=7000, hall=0.4, peak=False)
F.shot("1251", s(37772), -19, off=0.6, d=0.5, lp=4200, hall=0.2, peak=False)
F.shot("0013", s(37826), -20, off=3.0, d=0.4, lp=3400, hall=0.2, peak=False)
F.shot("0004", s(37878), -8, d=1.2, lp=7500, hall=0.25, loud=True)
F.bed("3322", s(37912), s(38440), -24, off=1.0, lp=3400, fi=0.4, fo=0.03, hall=0.2)
F.shot("1251", s(38330), -21, off=1.6, d=0.5, lp=3600, hall=0.2, peak=False)

F.finish("p9", check=[], level=-7.6, fxlevel=6.0, fxunder=2.0)
print("notes A left out:", F.lost)
