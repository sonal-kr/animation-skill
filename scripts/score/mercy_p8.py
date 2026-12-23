"""Mercy, Part 8 (frames 30636 to 34296): midnight. A clock under a cello, a warm chord with nothing in the middle, no music at all for five words, cold strings for the tree, four steps up, and then nothing until the last flame."""
from mercy import DOWN, SOFT, SWELL, UP, Hollow

F = Hollow(30636, 3660, seed=59)
s, n, c = F.s, F.n, F.c

# 77. the job is nearly done
F.pad([38, 50, 53], 30644, 31060, 0.22, att=1.0, rel=0.8)
F.cello([(30664, 57 - 2, 50), (30720, 53, 46), (30772, 62, 60), (30838, 60, 60), (30904, 58, 60), (30974, 53, 84)], 0.36)
F.clock(30960, 31060, 0.14, 30, 50)
# 78. ten candles
F.pad([41, 48, 60], 31066, 31212, 0.18, att=0.6, rel=0.7)
for i, f in enumerate(range(31072, 31200, 13)):
    n("glock", [84, 89, 91, 88, 86, 84, 82, 86, 89, 96][i], s(f), 1.0, 0.13, hall=0.7, rel=0.8, human=0.004); n("harp", [72, 77, 79, 76, 74, 72, 70, 74, 77, 84][i], s(f), 0.9, 0.20, hall=0.55, rel=0.7, human=0.004)
# 79. the kiss; the smile: a warm chord whose middle is missing
F.pad([41, 48, 53, 60, 65], 31214, 31500, 0.24, att=0.9, rel=1.0, shape=SOFT)
F.lullaby(31222, 31470, 40, 0.24, 0, full=True)
F.pad([41, 48, 53], 31500, 31836, 0.20, att=1.2, rel=0.35)
n("vln", 77, s(31600), 3.6, 0.20, hall=0.75, att=1.2, rel=0.4, shape=SOFT)
for f, q in ((31516, 72), (31590, 70), (31676, 67), (31756, 65)):
    n("pno", q, s(f), 1.4, 0.24, hall=0.7, rel=1.0, human=0)
# 80. no music
# 81. the tree: five hundred years, very wide and cold
F.pad([38, 45 - 2, 50, 57 - 2, 62, 67], 32398, 32640, 0.30, att=0.9, rel=0.8, shape=SWELL)
c("horn", [50, 55, 62], s(32430), 3.0, 0.42, hall=0.75, att=0.7, rel=0.9, shape=SWELL, voices=2)
F.climb(32410, 32600, 50, 14, 0.20)
F.pad([34, 46, 53, 62], 32640, 32850, 0.24, att=0.7, rel=0.8, shape=SWELL)
n("ob", 77, s(32692), 0.8, 0.30, hall=0.7, att=0.1, rel=0.4, shape=SWELL); n("ob", 74, s(32748), 1.3, 0.28, hall=0.7, att=0.1, rel=0.6, shape=SWELL)
# 82. what would you do
F.pad([38, 44, 50, 53], 32860, 33296, 0.24, att=1.2, rel=0.6, trem=True)
F.clock(32868, 33290, 0.13, 30, 50)
F.cello([(32942, 50, 90), (33040, 53, 60), (33108, 58, 80), (33200, 56, 90)], 0.34)
# 83. twenty; then four prices, ten points each; sixty
F.pad([38, 45 - 2, 50], 33300, 33540, 0.22, att=0.6, rel=0.5)
n("vlnP", 74, s(33390), 0.5, 0.40, hall=0.5, rel=0.4, human=0)
for i, f in enumerate((33548, 33614, 33692, 33764)):
    r = [38, 41, 43, 46][i]
    n("pno", r, s(f), 1.8, 0.42, hall=0.6, rel=1.3, human=0); n("cb", r - 12 if r - 12 >= 28 else r, s(f), 1.0, 0.36, hall=0.5, att=0.03, rel=0.6, shape=DOWN)
    c("horn", [r + 12, r + 19, r + 24], s(f + 6), 1.0, 0.36 + 0.05 * i, hall=0.65, att=0.08, rel=0.5, shape=SWELL, voices=2)
    n("vlnP", 74 + i * 3, s(f + 30), 0.5, 0.36, hall=0.5, rel=0.4, human=0)
    n("harp", 74 + i * 3, s(f + 30), 1.0, 0.24, hall=0.55, rel=0.8, human=0)
F.pad([41, 48, 53, 60], 33548, 33700, 0.24, att=0.6, rel=0.3, shape=UP)
F.pad([46, 53, 58, 65, 70], 33700, 33908, 0.32, att=0.5, rel=0.15, shape=UP)
F.run(33776, 33904, 46, 0.18, 0.20, 7)
# 84 to 86. no music

# ── recorded effects ──
F.bed("2443", s(30636), s(31842), -20, off=6, lp=1500, fi=0.4, fo=0.4, hall=0.4)
F.bed("0007", s(30944), s(31066), -8, off=1.0, lp=5200, fi=0.1, fo=0.2, hall=0.3)
F.bed("0007", s(31066), s(31842), -24, off=3.0, lp=2600, fi=0.2, fo=0.3, hall=0.45)
F.shot("0013", s(31236), -14, off=0.2, d=0.9, lp=3000, hall=0.2, peak=False)
F.shot("0013", s(31340), -16, off=0.9, d=0.8, lp=3000, hall=0.2, peak=False)
F.bed("0007", s(31842), s(32390), -26, off=2.0, lp=1800, fi=0.3, fo=0.3, hall=0.6)
F.bed("2443", s(31842), s(32390), -24, off=30, lp=1100, fi=0.4, fo=0.3, hall=0.5)
F.shot("2195", s(32050), -18, off=0.4, d=1.6, lp=3400, hall=0.15, speed=1.3, peak=False)
F.shot("2195", s(32352), -18, off=0.4, d=1.4, lp=3400, hall=0.15, speed=1.3, peak=False)
F.bed("2443", s(32390), s(32850), -10, off=14, lp=2600, fi=0.3, fo=0.4, hall=0.25)
F.bed("0266", s(32390), s(32850), -19, off=50, lp=1400, fi=0.4, fo=0.4, hall=0.3)
F.shot("2205", s(32560), -18, d=1.2, lp=3600, hall=0.4, peak=False)
F.bed("0007", s(32850), s(33296), -20, off=0.5, lp=3000, fi=0.2, fo=0.3, hall=0.4)
for i in range(6):
    F.shot("0243", s(32880 + 66 * i), -10, d=0.8, lp=500, hall=0.15, peak=False)
for i in range(9):
    F.shot("0193", s(32872 + 21 * i), -28, off=0.4 + 0.3 * (i % 5), d=0.12, hp=3400, hall=0.15, peak=False)
F.shot("0229", s(33548), -11, off=0.5, d=0.18, lp=3200, hall=0.15, peak=False)
F.shot("0013", s(33614), -12, off=0.2, d=0.35, lp=2600, hall=0.15, peak=False)
F.shot("1251", s(33692), -14, off=0.6, d=0.35, lp=4600, hall=0.15, peak=False)
F.shot("1251", s(33764), -13, off=1.6, d=0.4, lp=5200, hall=0.15, peak=False)
F.bed("0007", s(33920), s(34190), -17, off=1.0, lp=3400, fi=0.2, fo=0.05, hall=0.4)
F.shot("0581", s(33942), -7, d=1.7, lp=3000, hall=0.25, peak=False)
F.shot("0243", s(34060), -9, d=0.8, lp=500, hall=0.15, peak=False)
F.shot("0243", s(34122), -9, d=0.8, lp=500, hall=0.15, peak=False)
F.shot("0013", s(34112), -13, off=0.2, d=0.9, lp=2800, hall=0.2, peak=False)
F.bed("3322", s(34188), s(34246), -21, off=1.0, lp=3400, fi=0.1, fo=0.1, hall=0.2)
n("glock", 96, s(34248), 0.3, 0.20, hall=0.8, rel=0.25, human=0)

F.finish("p8", check=[], level=-7.6, fxlevel=6.0, fxunder=2.0)
print("notes A left out:", F.lost)
