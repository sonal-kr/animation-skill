"""Mercy, Part 5 (frames 18690 to 22940): Mara. Torches in the rain, the biggest night of all, two small lights on a dark Earth, a wheel that stops, and the bell."""
import numpy as np
from orchestra import SR, load
from mercy import DOWN, SOFT, SWELL, UP, Mercy

F = Mercy(18690, 4250, seed=41)
s, n, c = F.s, F.n, F.c


def ring(f, g, pan=0.25, d=5.0):
    """the brass bell itself, turned so that its strongest partial is the note A"""
    x = load(F.fxdir + "/2113.mp3").mean(axis=1)[int(0.05 * SR): int(1.4 * SR)]
    sp = np.abs(np.fft.rfft(x * np.hanning(len(x)))); fr = np.fft.rfftfreq(len(x), 1 / SR); k = (fr > 300) & (fr < 4200)
    p = fr[k][np.argmax(sp[k])]; t = min((440 * 2.0 ** o for o in range(0, 4)), key=lambda q: abs(np.log2(q / p)))
    F.shot("2113", s(f), g, d=d, lp=9000, pan=pan, hall=0.45, speed=t / p, peak=False)


# 50. the crowd
F.low(18700, 38, 2.6, 0.46)
F.pad([38, 45, 50, 53], 18700, 19060, 0.28, att=0.8, rel=0.6, trem=True, shape=SWELL)
F.clock(18720, 19050, 0.24, 18, 50)
c("horn", [50, 57], s(18890), 2.6, 0.44, hall=0.7, att=0.4, rel=0.8, shape=SWELL, voices=2)
F.low(18984, 36, 1.4, 0.42)
# 51. the stretcher; the bed
F.pad([38, 45, 57], 19062, 19340, 0.20, att=0.6, rel=0.8)
F.cello([(19080, 57, 40), (19124, 62, 54), (19186, 60, 40), (19230, 57, 90)], 0.36)
for f in range(19190, 19330, 44):
    n("cb", 33, s(f), 0.3, 0.34, hall=0.4, rel=0.25); n("cb", 33, s(f + 12), 0.3, 0.24, hall=0.4, rel=0.25)
# 52. everything at once; roll seven: good; nineteen hundred lights
F.run(19350, 19500, 38, 0.20, 0.22, 7)
F.pad([38, 50, 57, 62], 19346, 19510, 0.26, att=0.5, rel=0.3, shape=UP)
n("vlnP", 82, s(19556), 0.5, 0.46, hall=0.5, rel=0.4, human=0)
F.dice(19569, 19679, "good")
F.swell(s(19738), 1.2, -3)
F.hit(s(19741), 0.55, -2, 41)
F.strings([29, 41, 53, 60, 65, 69, 72, 77], s(19741), 4.0, 0.52, SWELL, att=0.15, rel=0.9)
c("horn", [60, 65, 69, 72], s(19745), 3.6, 0.55, hall=0.65, att=0.15, rel=0.9, shape=SWELL, voices=2)
c("tbn", [41, 53, 60], s(19750), 3.2, 0.44, hall=0.65, att=0.2, rel=0.8, shape=SWELL, voices=2)
F.ticks(19826, 19956, 190, 0.13, 45)
# 53. the last freezer: cold, few notes, wide apart
F.pad([38, 45, 52], 20010, 20540, 0.18, att=1.6, rel=1.2)
for i, f in enumerate(range(20030, 20530, 62)):
    n("glock", [100, 93, 96, 88, 98, 91, 95, 86][i % 8], s(f), 2.0, 0.10, hall=0.85, rel=1.7, human=0.01)
    n("harp", [57, 64, 60, 65, 57, 63, 60, 62][i % 8], s(f + 30), 1.6, 0.18, hall=0.7, rel=1.3, human=0.008)
n("vla", 58, s(20392), 1.9, 0.26, hall=0.65, att=0.6, rel=0.7, shape=SWELL)
# 54. two lights, far apart: one note each
F.pad([33, 45, 52, 59], 20540, 20960, 0.20, att=1.4, rel=1.0)
for f, q in ((20820, 81), (20893, 74)):
    n("pno", q, s(f), 2.6, 0.28, hall=0.8, rel=2.0, human=0); n("glock", q + 12, s(f), 2.4, 0.14, hall=0.85, rel=1.9, human=0)
n("vln", 76, s(20700), 3.2, 0.20, hall=0.75, att=1.0, rel=1.2, shape=SWELL)
# 55. thieves
F.clock(20962, 21400, 0.24, 13, 50)
F.pad([38, 44, 50], 20970, 21200, 0.22, att=0.8, rel=0.4, trem=True)
F.pad([39, 45, 51, 57], 21190, 21400, 0.28, att=0.7, rel=0.3, trem=True, shape=UP)
for f in (21180, 21296):
    F.low(f, 38, 1.0, 0.34, drum=False)
n("vlnP", 81, s(21446), 0.5, 0.46, hall=0.5, rel=0.4, human=0)
# 56. roll eight: the shortest breath, then it holds
F.dice(21490, 21600, "good")
F.hit(s(21640), 0.46, -5, 45)
F.pad([45, 52, 57, 61], 21644, 21760, 0.24, att=0.1, rel=1.0, shape=DOWN)
# 57. morning, no price; the bell again after two hundred years
F.pad([41, 48, 53, 57, 60], 21722, 22068, 0.26, att=0.9, rel=0.3, shape=SWELL)
F.lullaby(21770, 21960, 34, 0.24, 0, full=True)
for o, q, d in ((21886, 72, 0.5), (21920, 77, 0.8), (21976, 79, 0.4), (22004, 81, 0.9)):
    n("ob", q, s(o), d, 0.32, hall=0.6, att=0.07, rel=0.4, shape=SWELL)
F.swell(s(22066), 1.1, -3)
F.hit(s(22070), 0.5, -3, 45)
F.strings([33, 45, 52, 57, 61, 64, 69, 76, 81], s(22070), 1.9, 0.48, SWELL, att=0.06, rel=0.8)
c("horn", [57, 61, 64, 69], s(22070), 1.9, 0.56, hall=0.65, att=0.05, rel=0.7, shape=SWELL, voices=2)
for i, (f, q) in enumerate(((22072, 81), (22088, 85), (22105, 88), (22122, 93), (22140, 88), (22156, 85))):
    n("harp", q - 12, s(f), 0.8, 0.36, hall=0.55, rel=0.6, human=0); n("fl", q - 12 if q > 90 else q, s(f), 0.3, 0.32, hall=0.6, att=0.03, rel=0.2, shape=DOWN)
# 58. why has one lantern no name
F.pad([41, 48, 57, 60], 22186, 22600, 0.20, att=0.9, rel=0.8)
for i, f in enumerate(range(22196, 22410, 38)):
    n("harp", [77, 72, 74, 69, 72, 65][i % 6], s(f), 1.3, 0.20, hall=0.65, rel=1.0, human=0.006)
F.noname(22430, 0.30, 34)
F.cello([(22486, 57, 50), (22540, 58, 70)], 0.32)
# 59. pride; then the weather of the next chapter
F.pad([41, 48, 53, 60, 65, 69], 22616, 22816, 0.28, att=0.7, rel=0.4, shape=SWELL)
F.lullaby(22640, 22800, 34, 0.26, 5, full=True)
F.low(22824, 37, 1.5, 0.52)
F.pad([37, 44, 49, 55], 22826, 22938, 0.30, att=0.3, rel=0.3, trem=True)

# ── recorded effects ──
F.bed("1019", s(18690), s(19178), -7, off=2, lp=6500, fi=0.6, fo=0.5, hall=0.25)
F.bed("3515", s(18690), s(19070), -13, off=20, lp=2200, fi=0.6, fo=0.8, hall=0.4)
F.bed("0987", s(18690), s(19060), -15, off=4, lp=4200, fi=0.5, fo=0.5, hall=0.2)
F.shot("3116", s(18720), -8, off=1.0, d=6.0, lp=1600, hall=0.5, peak=False)
F.shot("0303", s(19060), -9, d=1.2, lp=3200, hall=0.4, speed=0.7, peak=False)
for i, f in enumerate(range(19068, 19176, 17)):
    F.shot("0839", s(f), -15, off=1.0 + 0.55 * i, d=0.3, lp=2400, hall=0.25, peak=False)
F.bed("1019", s(19178), s(19345), -15, off=30, lp=2200, fi=0.3, fo=0.6, hall=0.3)
F.shot("0243", s(19200), -9, d=0.8, lp=600, hall=0.2, peak=False)
F.shot("0243", s(19262), -9, d=0.8, lp=600, hall=0.2, peak=False)
F.shot("0581", s(19580), -10, d=1.7, lp=4600, hall=0.25, peak=False)
F.shot("1802", s(19830), -9, d=2.2, lp=2000, hall=0.55, speed=0.45)
F.bed("1157", s(20004), s(20534), -14, off=3, lp=900, fi=0.6, fo=0.6, hall=0.4)
for i, f in enumerate((20090, 20250, 20410, 21010, 21130)):
    F.shot(["2205", "2207", "2206"][i % 3], s(f), -16, d=1.2, lp=5200, pan=-0.4 + 0.2 * i, hall=0.5, peak=False)
F.bed("1157", s(20954), s(21710), -15, off=12, lp=800, fi=0.4, fo=0.4, hall=0.4)
for i, f in enumerate(range(20972, 21160, 27)):
    F.shot("1845", s(f), -17 + i * 0.6, off=0.4 + 0.6 * (i % 7), d=0.3, lp=1500, pan=-0.5 + 0.1 * i, hall=0.5, peak=False)
F.bed("2358", s(21176), s(21398), -11, off=0.2, lp=2200, fi=0.2, fo=0.2, hall=0.45, speed=0.55)
for i, f in enumerate(range(21190, 21396, 34)):
    F.shot("3062", s(f), -17, d=0.3, lp=2600, hall=0.4, peak=False)
F.shot("0581", s(21501), -10, d=1.7, lp=4200, hall=0.3, peak=False)
F.shot("1776", s(21640), -5, d=1.4, lp=2600, hall=0.5, speed=0.7, peak=False)
F.shot("0446", s(21642), -10, off=0.3, d=1.0, lp=1600, hall=0.45, peak=False)
F.bed("2715", s(21712), s(22600), -15, off=50, lp=4200, fi=0.8, fo=0.6, hall=0.35)
for f, g in ((21760, -14), (21900, -17), (22300, -18)):
    F.shot("3483", s(f), g, off=0.28, d=1.7, pan=-0.5, hall=0.4, peak=False)
for i, f in enumerate((22078, 22097, 22116, 22135, 22154)):
    ring(f, -5 if i % 2 == 0 else -8, d=6.0 if i == 4 else 2.4)
F.bed("0193", s(22120), s(22190), -22, off=1.0, lp=7000, hp=1500, fi=0.2, fo=0.6, hall=0.6, speed=1.2)
F.shot("0305", s(22350), -20, off=0.1, d=0.9, lp=2400, hall=0.4, speed=0.8, peak=False)
F.bed("1019", s(22812), s(22940), -10, off=44, lp=4200, fi=0.5, fo=0.2, hall=0.3)
F.shot("3116", s(22842), -4, off=0.6, d=1.6, lp=2200, hall=0.5, peak=False)

F.finish("p5", check=[(s(19745), s(19960), "F"), (s(22072), s(22160), "A")], level=-7.6, fxlevel=6.0, fxunder=2.0)
