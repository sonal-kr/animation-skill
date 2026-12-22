"""Mercy, Part 2 (frames 4676 to 10334): Ida. Rain, a promise, the first cure, the bell; a birthday; and the first price."""
import numpy as np
from orchestra import SR, load
from mercy import DOWN, SOFT, SWELL, UP, Mercy

F = Mercy(4676, 5658, seed=23)
s, n, c = F.s, F.n, F.c


def ring(f, g, pan=0.25, d=5.0):
    """the brass bell itself, turned so that its strongest partial is the note A"""
    x = load(F.fxdir + "/2113.mp3").mean(axis=1)[int(0.05 * SR): int(1.4 * SR)]
    sp = np.abs(np.fft.rfft(x * np.hanning(len(x)))); fr = np.fft.rfftfreq(len(x), 1 / SR); k = (fr > 300) & (fr < 4200)
    p = fr[k][np.argmax(sp[k])]; t = 440 * 2.0 ** round(np.log2(p / 440)); t = min((440 * 2.0 ** o for o in range(0, 4)), key=lambda q: abs(np.log2(q / p)))
    F.shot("2113", s(f), g, d=d, lp=9000, pan=pan, hall=0.45, speed=t / p, peak=False)
    return p


# 15. rain; a small breath; the cello that belongs to Bed Nine
F.pad([38, 45, 53, 57], 4680, 5140, 0.2, att=1.4, rel=1.0)
F.cello([(4700, 57, 56), (4760, 62, 50), (4814, 65, 70), (4896, 64, 40), (4940, 62, 60), (5010, 60, 44), (5060, 57, 74)], 0.36)
for i, f in enumerate(range(4690, 5130, 55)):
    n("harp", [81, 77, 74, 76, 72, 69, 74, 69][i % 8], s(f), 1.2, 0.17, hall=0.65, rel=1.0, human=0.01)
# 16. the bell waits: its own note, far away, never struck
F.pad([45, 52, 57], 5146, 5500, 0.18, att=1.2, rel=0.9)
for f in (5170, 5240, 5330, 5420):
    n("glock", 93, s(f), 2.2, 0.13, hall=0.8, rel=1.7, human=0)
F.pad([38, 50, 57, 64], 5290, 5620, 0.16, att=1.4, rel=1.0, trem=True)
n("vln", 81, s(5514), 1.6, 0.2, hall=0.7, att=0.6, rel=0.7, shape=SWELL)
# 17. "am I going to die"; Mercy's lullaby, one hand only
for f, q in ((5648, 69), (5680, 65), (5712, 64), (5738, 62)):
    n("pno", q, s(f), 1.7, 0.24, hall=0.6, rel=1.3, human=0)
F.pad([38, 45], 5640, 5790, 0.18, att=0.9, rel=0.7)
F.lullaby(5796, 5962, 34, 0.26, -5, full=False)
F.pad([41, 48, 57, 60], 5790, 5966, 0.22, att=0.8, rel=0.8)
# 18. the laboratory: glass and clockwork, then a held breath over the dish
F.clock(5984, 6300, 0.2, 15, 65)
F.pad([41, 53, 57, 60], 5980, 6300, 0.2, att=0.9, rel=0.6)
for i in range(18):
    n("glock", [84, 89, 93, 96, 91, 86][i % 6], s(5990 + i * 17), 0.5, 0.11, hall=0.7, rel=0.4, human=0.004)
F.climb(6215, 6300, 53, 9, 0.22)
F.pad([45, 52, 58], 6312, 6424, 0.2, att=0.8, rel=0.2, trem=True, shape=UP)
n("glock", 105, s(6424), 1.6, 0.24, hall=0.8, rel=1.2, human=0)
F.pad([41, 48, 53, 57, 65], 6426, 6572, 0.28, att=0.5, rel=0.7, shape=SWELL)
F.ticks(6432, 6560, 40, 0.09, 3)
# 19. Mercy plays the organ of glass
F.run(6576, 6756, 41, 0.18, 0.20, 7)
for i, f in enumerate(range(6580, 6756, 11)):
    n("harp", [65, 69, 72, 77, 74, 81, 77, 84][i % 8], s(f), 0.5, 0.26 + 0.006 * i, hall=0.5, rel=0.4, human=0.003)
for f in (6630, 6680):
    n("cl", 63, s(f), 0.22, 0.34, hall=0.5, att=0.02, rel=0.12); n("vlnP", 64, s(f), 0.2, 0.4, hall=0.4, rel=0.15, human=0)
c("harp", [65, 69, 72, 77, 81], s(6760), 1.6, 0.42, hall=0.6, rel=1.1, human=0)
n("glock", 93, s(6760), 1.6, 0.26, hall=0.75, rel=1.2, human=0)
F.pad([41, 53, 60, 69], 6758, 6812, 0.28, att=0.05, rel=0.6, shape=DOWN)
# 20. roll one: good
n("vlnP", 82, s(6916), 0.5, 0.46, hall=0.5, rel=0.4, human=0)
F.pad([38, 50], 6820, 6920, 0.16, att=0.6, rel=0.3)
F.dice(6925, 7035, "good")
F.ticks(7090, 7146, 26, 0.13, 9)
F.pad([53, 57, 60], 7088, 7166, 0.22, att=0.4, rel=0.5)
# 21. one breath, and the bell
F.pad([50, 57, 62], 7170, 7252, 0.22, att=0.9, rel=0.1, shape=UP)
F.swell(s(7258), 1.2, -3)
F.hit(s(7262), 0.55, -3, 45)
F.strings([33, 45, 52, 57, 61, 64, 69, 76], s(7262), 2.2, 0.46, SWELL, att=0.06, rel=0.5)
c("horn", [57, 61, 64, 69], s(7262), 2.1, 0.55, hall=0.65, att=0.05, rel=0.5, shape=SWELL, voices=2)
for i, (f, q) in enumerate(((7264, 81), (7280, 85), (7297, 88), (7315, 93), (7333, 88), (7351, 85), (7369, 88), (7386, 93))):
    n("fl", q - 12 if q > 90 else q, s(f), 0.3, 0.34, hall=0.6, att=0.03, rel=0.2, shape=DOWN); n("harp", q - 12, s(f), 0.8, 0.36, hall=0.55, rel=0.6, human=0)
n("vlnP", 57, s(7394), 0.4, 0.62, hall=0.4, rel=0.3, human=0)
F.pad([45, 57, 61, 64], 7400, 7470, 0.24, att=0.2, rel=1.0, shape=DOWN)
# 22. the red knot: the lullaby, both hands, very quiet; then the note it would like to hear again
F.lullaby(7470, 7700, 33, 0.24, 0, full=True)
F.pad([41, 48, 57], 7466, 7830, 0.18, att=1.0, rel=0.9)
F.cello([(7700, 60, 44), (7748, 65, 40), (7792, 69, 60)], 0.34)
n("glock", 93, s(7796), 2.2, 0.15, hall=0.8, rel=1.7, human=0)
# 23. ten years old, sunlight: oboe and pizzicato
F.pad([41, 48, 53, 57, 60], 7838, 8168, 0.26, att=0.7, rel=0.8)
for o, q, d in ((7848, 72, 0.5), (7884, 77, 0.9), (7950, 76, 0.4), (7980, 74, 0.4), (8010, 72, 0.9), (8076, 74, 0.4), (8106, 77, 0.9)):
    n("ob", q, s(o), d, 0.34, hall=0.6, att=0.07, rel=0.4, shape=SWELL)
for i, f in enumerate(range(7848, 8164, 30)):
    n("vcP", [41, 48, 46, 48, 45, 48, 43, 48][i % 8], s(f), 0.5, 0.34, hall=0.45, rel=0.35, human=0.004)
    n("harp", [65, 69, 72, 69, 70, 74, 72, 67][i % 8], s(f + 15), 0.6, 0.22, hall=0.5, rel=0.5, human=0.004)
# 24. every Rowe after her
F.pad([38, 45, 53, 57, 62], 8172, 8330, 0.26, att=0.5, rel=0.6)
F.pad([43, 50, 58, 62, 65], 8330, 8452, 0.28, att=0.5, rel=0.6)
F.climb(8180, 8330, 50, 12, 0.26)
c("horn", [57, 62, 65], s(8240), 2.6, 0.4, hall=0.7, att=0.4, rel=0.9, shape=SWELL, voices=2)
for f, q in ((8338, 77), (8364, 74), (8398, 77), (8424, 81)):
    n("vln", q, s(f), 0.55, 0.34, hall=0.6, att=0.07, rel=0.35, shape=SWELL, voices=2)
# 25. bigger: the wave
F.swell(s(8472), 1.0, -2)
F.hit(s(8474), 0.62, -2, 38)
F.run(8470, 8690, 38, 0.26, 0.22, 7)
F.strings([26, 38, 50, 57, 62, 65, 69, 74], s(8474), 3.7, 0.5, SWELL, att=0.2, rel=0.6)
c("tbn", [50, 57, 62], s(8480), 2.0, 0.5, hall=0.65, att=0.2, rel=0.6, shape=SWELL, voices=2)
c("horn", [62, 65, 69], s(8500), 3.0, 0.55, hall=0.65, att=0.3, rel=0.6, shape=SWELL, voices=2)
F.ticks(8602, 8700, 110, 0.13, 5)
# 26. roll two: bad
F.clock(8718, 8900, 0.22, 15, 62)
F.pad([38, 45, 53], 8716, 8900, 0.2, att=0.6, rel=0.4)
n("vlnP", 81, s(8872), 0.5, 0.46, hall=0.5, rel=0.4, human=0)
F.dice(8907, 9017, "bad")
n("vlnP", 50, s(9023), 0.5, 0.7, hall=0.5, rel=0.4, human=0)
F.pad([38, 44, 50], 9026, 9122, 0.26, att=0.2, rel=0.6, trem=True)
# 27. the school yard: a happy tune that loses its breath
tune = ((9134, 72, 0.25), (9152, 77, 0.25), (9170, 76, 0.25), (9188, 77, 0.5), (9224, 81, 0.25), (9242, 79, 0.25), (9260, 77, 0.6), (9306, 74, 0.25), (9324, 77, 0.25), (9342, 76, 0.6), (9396, 74, 0.4), (9440, 72, 0.4), (9500, 70, 0.6), (9580, 69, 0.9))
for i, (o, q, d) in enumerate(tune):
    v = 0.34 if o < 9390 else 0.24
    n("fl" if i % 2 else "ob", q, s(o), d, v, hall=0.55, att=0.04, rel=0.25, shape=SWELL)
for i, f in enumerate(range(9134, 9390, 18)):
    n("vcP" if i % 2 == 0 else "vlaP", [41, 60, 48, 60, 46, 62, 48, 58][i % 8], s(f), 0.25, 0.32, hall=0.42, rel=0.2, human=0.004)
F.pad([41, 48, 57, 60], 9130, 9400, 0.2, att=0.6, rel=0.8)
F.pad([38, 45, 52, 57], 9396, 9540, 0.2, att=0.7, rel=0.6)
F.pad([38, 44, 50, 56], 9536, 9660, 0.22, att=0.6, rel=0.5, trem=True)
# 28. everything has stopped
F.pad([38, 45, 50], 9660, 9830, 0.22, att=0.6, rel=0.8)
F.cello([(9672, 62, 50), (9726, 60, 40), (9770, 57, 62)], 0.36)
# 29. seven hundred lights come back
F.ticks(9846, 9966, 80, 0.12, 13)
F.pad([41, 48, 56, 60, 63], 9836, 10000, 0.28, att=0.8, rel=0.8, shape=SWELL)
F.low(9840, 41, 2.2, 0.36, drum=False)
F.lullaby(10020, 10160, 38, 0.22, -5, full=False)
F.pad([38, 45, 53], 10010, 10230, 0.2, att=1.0, rel=0.8)
F.noname(10176, 0.3, 30)
F.low(10240, 38, 1.2, 0.34, drum=False)
F.pad([38, 45], 10240, 10334, 0.2, att=0.5, rel=0.3)

# ── recorded effects ──
F.bed("1019", s(4676), s(5650), -9, off=2, lp=5200, fi=1.0, fo=1.5, hall=0.25)
F.bed("1019", s(5650), s(5966), -14, off=30, lp=2600, fi=0.8, fo=0.4, hall=0.3)
F.shot("1423", s(5022), -17, d=0.8, lp=5200, hall=0.35, peak=False)
F.shot("1425", s(5060), -18, d=0.6, lp=5000, hall=0.35, peak=False)
F.bed("0007", s(5300), s(5600), -13, off=1.0, lp=1800, fi=0.6, fo=0.6, hall=0.5)
F.bed("0150", s(5970), s(6320), -14, off=4, lp=2600, fi=0.5, fo=0.5, hall=0.35)
F.shot("1384", s(6424), -9, off=0.4, d=0.6, lp=5000, hall=0.4, peak=False)
for i, f in enumerate(range(6582, 6752, 21)):
    F.shot("3062", s(f), -21, d=0.25, lp=2600, pan=-0.3 + 0.08 * i, hall=0.3)
F.shot("0581", s(6936), -10, d=1.7, lp=4600, hall=0.25, peak=False)
F.shot("3062", s(6914), -16, d=0.3, lp=3000, hall=0.25)
F.bed("1019", s(6800), s(7300), -13, off=12, lp=3600, fi=0.5, fo=1.2, hall=0.3)
F.shot("2195", s(7186), -13, off=0.2, d=1.0, lp=3200, hall=0.3, speed=1.5, peak=False)
for i, f in enumerate((7271, 7289, 7307, 7325, 7343, 7361, 7379)):
    p = ring(f, -5 if i % 2 == 0 else -8, d=6.0 if i == 6 else 2.4)
print(f"bell partial {p:.0f} Hz, turned to A")
F.shot("1660", s(7330), -13, d=1.6, lp=6000, pan=0.2, hall=0.4, peak=False)
F.shot("0013", s(7394), -7, d=0.5, lp=3000, pan=0.25, hall=0.3)
F.shot("1660", s(7402), -9, off=1.6, d=1.4, lp=6000, pan=0.2, hall=0.4, peak=False)
F.bed("0013", s(7470), s(7700), -15, off=2.0, lp=2600, fi=0.3, fo=0.4, hall=0.25)
F.bed("0266", s(7835), s(8460), -9, off=6, lp=2400, fi=0.6, fo=0.6, hall=0.3)
for f, g in ((7860, -14), (8040, -17), (8230, -16)):
    F.shot("3483", s(f), g, off=0.28, d=1.7, pan=-0.4, hall=0.35, peak=False)
for i, f in enumerate(range(7996, 8150, 22)):
    F.shot("3233", s(f), -15, off=0.3 + 0.4 * (i % 4), d=0.35, lp=3600, hall=0.15, peak=False)
for i, f in enumerate(range(8342, 8440, 22)):
    F.shot("3233", s(f), -15, off=0.5 + 0.4 * (i % 4), d=0.35, lp=3600, hall=0.15, peak=False)
F.shot("1802", s(8470), -7, d=2.2, lp=2200, hall=0.55, speed=0.5)
F.bed("0266", s(8460), s(8600), -6, off=20, lp=2600, fi=0.2, fo=0.3, hall=0.4, speed=1.3)
F.shot("0581", s(8918), -10, off=0.0, d=1.7, lp=4600, hall=0.25, peak=False)
F.shot("0013", s(9023), -10, off=3.0, d=0.3, lp=2600, hall=0.3)
F.bed("1072", s(9120), s(9400), -7, off=4, lp=6500, fi=0.3, fo=0.8, hall=0.25)
F.bed("0370", s(9120), s(9400), -12, off=3, lp=6000, fi=0.4, fo=0.8, hall=0.25)
F.bed("1072", s(9395), s(9660), -18, off=30, lp=1800, fi=0.6, fo=0.8, hall=0.4)
F.shot("3483", s(9150), -17, off=0.28, d=1.7, pan=0.5, hall=0.35, peak=False)
F.shot("1423", s(9428), -9, d=0.85, lp=6500, hall=0.2, peak=False)
F.shot("1425", s(9494), -10, d=0.7, lp=6500, hall=0.2, peak=False)
F.shot("1423", s(9560), -10, off=1.5, d=1.1, lp=6000, pan=-0.2, hall=0.2, peak=False)
F.bed("0266", s(9655), s(9830), -13, off=12, lp=1600, fi=0.4, fo=0.6, hall=0.3)
F.shot("1425", s(9700), -15, d=0.7, lp=4200, pan=0.4, hall=0.35, peak=False)
F.shot("1425", s(9772), -18, d=0.7, lp=3400, pan=-0.5, hall=0.45, speed=0.92, peak=False)
F.bed("2358", s(9996), s(10120), -13, off=0.4, lp=900, fi=0.4, fo=0.5, hall=0.5, speed=0.45)

F.finish("p2", check=[(s(7262), s(7380), "A"), (s(7840), s(7980), "F"), (s(8480), s(8680), "Dm")], level=-7.6, fxlevel=6.0, fxunder=2.0)
