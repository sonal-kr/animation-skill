"""Zombie Island, Part 4 (frames 7634 to 10380). New colours: THE REAL ROAD (daylight, G major, oboe and strings like a travel film),
THE FUNGUS (a lullaby that goes wrong: flute, clarinet, harp in E minor with a B flat), THE RULES (a list in pizzicato),
UNDERWATER (the DEAD theme, slowed, under still strings), THREE TESTS (horn calls, D minor to F)."""
from film import DOWN, FLAT, SOFT, SWELL, UP, Film

F = Film(7634, 2746)
s, n, c, st = F.s, F.n, F.c, F.strings

# ── from the table into the water ───────────────────────────────────────────
st([38, 50, 57, 62], 0, 1.3, 0.32, SOFT, att=0.05, rel=0.8)
for i, q in enumerate([86, 81, 79, 74, 69, 67, 62, 57, 55, 50]):
    n("harp", q, s(7668) + i * 0.075, 1.8, 0.4, hall=0.5, rel=1.1)
F.swell(s(7718), 0.9, -6)
n("bd", 60, s(7720), 2.2, 0.35, hall=0.5, rel=1.3, human=0)

# ── THE REAL ROAD: daylight ─────────────────────────────────────────────────
st([43, 50, 59, 62, 67, 71], s(7736), 1.9, 0.46, [(0, 0.2), (0.35, 1), (1, 0.6)], att=0.5, rel=0.9)
st([40, 52, 59, 64, 67], s(7850), 1.7, 0.4, SOFT, att=0.3, rel=0.9)
st([36, 48, 55, 60, 64, 67], s(7948), 1.4, 0.4, SOFT, att=0.3, rel=0.8)
for f, q, d in [(7757, 74, 0.5), (7790, 71, 0.4), (7815, 67, 0.75), (7862, 69, 0.4), (7886, 71, 0.8), (7940, 67, 0.4), (7964, 64, 0.9)]:
    n("ob", q, s(f), d, 0.48, hall=0.5, att=0.05, rel=0.3, shape=FLAT)
    n("fl", q + 12, s(f), d, 0.3, hall=0.6, att=0.06, rel=0.35, shape=SOFT)
for i, q in enumerate([55, 59, 62, 67, 71, 74, 71, 67, 62, 59, 62, 67, 71, 74]):  # out, in, out, in: twice a day
    n("harp", q, s(8022 + i * 4.6), 1.1, 0.4, hall=0.45, rel=0.7, human=0.003)
    n("vlaP" if q < 67 else "vlnP", q, s(8022 + i * 4.6), 0.35, 0.36, hall=0.4, rel=0.25, human=0.003)
for i in range(14):  # a small car, very sure of itself
    t = s(8094) + i * 0.135
    if t > s(8196):
        break
    n("vcP", [43, 50][i % 2], t, 0.3, 0.42, hall=0.35, rel=0.2, human=0.004)
    if i % 4 == 2:
        c("clS", [67, 71], t, 0.2, 0.36, hall=0.4, rel=0.15)
for f, q in [(8168, 62), (8186, 61), (8204, 60), (8222, 59)]:  # and then it is not
    n("bsnS", q - 12, s(f), 0.3, 0.5, hall=0.4, rel=0.2, human=0.004)
n("bsn", 46, s(8238), 1.0, 0.42, hall=0.45, att=0.06, rel=0.5, shape=DOWN)
st([45, 52, 57, 60], s(8280), 1.6, 0.32, SOFT, att=0.4, rel=0.7)
n("cl", 69, s(8300), 1.2, 0.36, hall=0.55, att=0.12, rel=0.6, shape=SWELL)
F.swell(s(8390), 1.0, -6)

# ── THE FUNGUS: a lullaby that goes wrong ───────────────────────────────────
for a, q in [("cb", 40), ("vlaT", 55), ("vlnT", 71)]:
    n(a, q, s(8394), 4.4, 0.28, hall=0.6, att=1.0, rel=0.9, shape=SOFT)
lull = [(8396, 76), (8420, 71), (8437, 79), (8462, 78), (8488, 74), (8510, 71)]
for f, q in lull:
    n("harp", q - 12, s(f), 1.8, 0.4, hall=0.55, rel=1.1)
    n("glock", q, s(f), 1.8, 0.22, hall=0.65, rel=1.1)
n("fl", 83, s(8437), 1.2, 0.38, hall=0.65, att=0.12, rel=0.6, shape=SWELL)
for f, q in [(8540, 82), (8546, 76), (8552, 70)]:  # the spore lands: B flat
    n("glock", q, s(f), 2.0, 0.34, hall=0.65, rel=1.2, human=0.002)
n("cl", 70, s(8542), 1.3, 0.42, hall=0.55, att=0.08, rel=0.6, shape=SWELL)
for a, q in [("vcT", 46), ("vcT", 52), ("vlnT", 76), ("vlnT", 82)]:
    n(a, q, s(8556), 1.7, 0.36, hall=0.55, att=0.6, rel=0.5, shape=SWELL)
i, t = 0, s(8650)
while t < s(8772):  # the climb: the lullaby's notes, marching upwards
    k = (t - s(8650)) / (s(8772) - s(8650))
    q = [40, 46, 47, 52, 55, 58, 59, 64, 67, 70, 71, 76, 79, 82, 83, 88][min(15, int(k * 16))]
    n("vcS" if q < 55 else "vlaS" if q < 67 else "vlnS", q, t, 0.2, 0.34 + 0.22 * k, hall=0.4, rel=0.16, human=0.004)
    t += 0.127
    i += 1
F.swell(s(8778), 1.1, -5)
c("vcP", [40, 46], s(8779), 0.6, 0.7, hall=0.4, rel=0.4, human=0)  # the bite
n("giant", 60, s(8779), 1.0, 0.42, hall=0.4, rel=0.5, human=0)
n("cb", 40, s(8790), 2.6, 0.34, hall=0.5, att=0.4, rel=0.6, shape=SOFT)
for k, q in enumerate([52, 58, 59, 64, 70, 71]):  # the stalk grows, note over note
    n("vla" if q < 64 else "vln", q, s(8855 + k * 10), s(8936) - s(8855 + k * 10), 0.36, hall=0.5, att=0.25, rel=0.4, shape=UP, voices=1)
F.swell(s(8958), 1.2, -2)

# ── our zombies are simpler ─────────────────────────────────────────────────
n("bd", 60, s(8962), 2.0, 0.45, hall=0.5, rel=1.2, human=0)
st([38, 45], s(8966), 2.2, 0.36, SOFT, att=0.3, rel=0.9)
for f, q in [(8977, 62), (8999, 63), (9025, 62)]:
    n("pno", q, s(f), 1.6, 0.38, hall=0.5, rel=1.0)
n("vcP", 38, s(9080), 0.7, 0.55, hall=0.45, rel=0.4, human=0)  # one bite
n("vlnP", 75, s(9084), 0.4, 0.5, hall=0.45, rel=0.3, human=0)
for i in range(6):  # six hours go out, one by one
    t = s(9128 + (i + 1) * 11)
    n("vlnP", 74 - i * 2 - (1 if i > 3 else 0), t, 0.4, 0.46, hall=0.45, rel=0.3, human=0.002)
    n("glock", 86 - i * 2 - (1 if i > 3 else 0), t, 1.0, 0.24, hall=0.55, rel=0.6, human=0.002)
for a, q in [("vcT", 38), ("vcT", 39), ("vlaT", 57), ("vlnT", 69)]:
    n(a, q, s(9120), 1.35, 0.4, hall=0.5, att=0.5, rel=0.15, shape=UP)
c("tbn", [38, 44], s(9199), 1.0, 0.62, hall=0.55, att=0.03, rel=0.8, shape=DOWN, voices=2)
F.hit(s(9199), 0.6, 0)
n("vlnT", 75, s(9205), 1.1, 0.28, hall=0.6, att=0.1, rel=0.6, shape=DOWN)
# THE RULES, as a list
for f, q in [(9266, 50), (9290, 53), (9318, 51), (9336, 57)]:
    n("vcP", q, s(f), 0.5, 0.5, hall=0.4, rel=0.3, human=0.003)
    n("bsnS", q, s(f), 0.3, 0.42, hall=0.4, rel=0.2, human=0.003)
st([50, 57], s(9336), 0.8, 0.3, SOFT, att=0.1, rel=0.5)
n("fl", 86, s(9338), 0.8, 0.34, hall=0.65, att=0.08, rel=0.5, shape=SOFT)
i, t = 0, s(9379)
while t < s(9470):  # they walk
    k = (t - s(9379)) / (s(9470) - s(9379))
    n("vcS", [38, 38, 39, 38][i % 4], t, 0.3, 0.5 - 0.25 * k, hall=0.35, rel=0.2, human=0.005)
    n("cb", [38, 38, 39, 38][i % 4], t, 0.14, 0.45 - 0.25 * k, hall=0.3, att=0.01, rel=0.12, human=0.005, gain=-4)
    if i % 2 == 0:
        n("giant", 60, t, 1.0, 0.5 - 0.28 * k, hall=0.4, rel=0.5, human=0.003)
    t += 0.25
    i += 1
for i, q in enumerate([74, 69, 65, 62, 57, 53, 50, 45]):  # the water closes over them
    n("harp", q, s(9448) + i * 0.085, 1.6, 0.38, hall=0.55, rel=1.1)
# underwater: still strings, and the DEAD theme far too slow
st([50, 57, 62, 69], s(9490), 2.9, 0.28, SOFT, att=0.8, rel=0.9)
for i, q in enumerate([38, 39, 38, 41, 39]):
    n("cb", q, s(9552) + i * 0.46, 0.5, 0.36, hall=0.5, att=0.08, rel=0.3, shape=SOFT)
    n("tuba", q - 5 if q - 5 > 33 else q, s(9552) + i * 0.46, 0.45, 0.24, hall=0.55, att=0.08, rel=0.3, shape=SOFT)
F.swell(s(9682), 1.1, -5)

# ── THREE TESTS ─────────────────────────────────────────────────────────────
F.hit(s(9706), 0.5, -1)
for i, (q, h) in enumerate([(50, 57), (53, 60), (57, 65)]):  # three badges land
    t = s(9706 + i * 11)
    n("anvil", 60, t, 1.0, 0.38, hall=0.5, rel=0.6, human=0)
    n("horn", h, t, 1.25 - i * 0.18, 0.6, hall=0.55, att=0.04, rel=0.7, voices=2, shape=[(0, 1), (1, 0.4)])
    n("vcP", q, t, 0.6, 0.55, hall=0.4, rel=0.4, human=0)
st([38, 50, 57, 62, 65], s(9764), 1.2, 0.42, SOFT, att=0.1, rel=0.8)
# test one: the wall (low, a question left open)
for i in range(8):
    n("cbP" if i % 2 == 0 else "vcP", [38, 45, 39, 45, 38, 45, 36, 45][i], s(9846) + i * 0.24, 0.45, 0.4, hall=0.35, rel=0.3, human=0.004)
n("cl", 63, s(9916), 1.0, 0.4, hall=0.55, att=0.1, rel=0.5, shape=SWELL)
c("tbn", [39, 46], s(9918), 0.7, 0.4, hall=0.55, att=0.08, rel=0.5, shape=SOFT, voices=2)
# test two: lives (the numbers run down in the violins)
for i in range(13):
    n("vlnS", [81, 79, 77, 76, 74, 72, 70, 69, 67, 65, 64, 62, 60][i], s(10004) + i * 0.085, 0.18, 0.36, hall=0.4, rel=0.15, human=0.003)
c("harp", [53, 60, 65], s(10068), 1.6, 0.42, hall=0.5, rel=1.0)
n("ob", 72, s(10068), 0.8, 0.38, hall=0.55, att=0.06, rel=0.5, shape=SOFT)
# test three: the carrier
for q, f in [(46, 10130), (53, 10147), (58, 10163), (62, 10189)]:
    n("horn", q, s(f), s(10262) - s(f), 0.44, hall=0.6, att=0.1, rel=0.7, voices=2, shape=SOFT)
st([46, 53, 62, 65], s(10147), 1.9, 0.34, SOFT, att=0.4, rel=0.8)
st([45, 52, 57, 62, 64], s(10275), 1.9, 0.36, SWELL, att=0.3, rel=1.0)
for f, q in [(10280, 74), (10304, 69), (10328, 76)]:
    n("pno", q, s(f), 2.0, 0.4, hall=0.5, rel=1.2)

# ── real recorded effects ───────────────────────────────────────────────────
F.bed("2443", 0, s(7722), -10, off=30, lp=420, fi=0.1, fo=0.3, hall=0.3)
F.shot("1519", s(7706), -17, d=1.6, lp=3600, hall=0.35)  # the lens goes under
F.bed("1046", s(7706), s(7752), -2, off=12, lp=420, fi=0.2, fo=0.2)
F.bed("2573", s(7742), s(8380), -6, off=14, lp=7000, fi=0.4, fo=0.5)  # gulls over the real harbour sands
F.bed("0266", s(7940), s(8110), 0, off=10, lp=5000, fi=0.6, fo=0.8)
F.bed("1046", s(8150), s(8390), -2, off=30, lp=5500, fi=0.8, fo=0.5)
F.shot("2987", s(8092), -15, off=5.63, d=1.25, lp=4200, pan=0.15, hall=0.12, fo=0.55, peak=False)  # passes the lens at 8129
for i in range(6):
    F.shot("3061", s(8168 + i * 33), -29, d=0.2, lp=5000, pan=0.15, hall=0.1, fo=0.08)  # hazard lights
F.shot("1251", s(8366), -22, off=1, d=1.0, lp=4200, hall=0.3, peak=False)  # a leaf goes by
F.bed("2715", s(8384), s(8962), -4, off=15, lp=8000, fi=0.4, fo=0.4, hall=0.25)
F.bed("3002", s(8384), s(8962), -8, off=3, lp=7000, fi=0.6, fo=0.4, hall=0.25)
F.shot("2205", s(8779), -24, d=0.5, lp=5200, pan=0.1, hall=0.3)  # jaws
F.bed("2443", s(8956), s(9450), -5, off=60 - 22, lp=1500, hp=80, fi=0.5, fo=0.8)
F.bed("1046", s(8956), s(9690), -5, off=4, lp=2600, fi=0.5, fo=0.5)
F.shot("2106", s(9208), -17, d=2.0, lp=2200, hall=0.45, speed=0.82, peak=False)
for i in range(3):
    F.shot("2703", s(9274 + i * 26), -16 - i, d=3.0, lp=4600, pan=0.4, hall=0.5)  # the noise they follow
F.shot("2108", s(9330), -22, d=2.0, lp=1800, pan=-0.3, hall=0.5, speed=0.8, peak=False)
F.bed("3202", s(9376), s(9470), -1, off=5, lp=2400, fi=0.1, fo=0.5, speed=0.72)
F.bed("0266", s(9420), s(9540), 0, off=20, lp=3200, fi=0.6, fo=0.9)
F.bed("1046", s(9540), s(9720), -3, off=44, lp=360, fi=0.6, fo=0.4)  # ears under water
F.bed("2443", s(9690), F.dur - 0.2, -10, off=30, lp=420, fi=0.5, fo=0.8, hall=0.3)
F.bed("0467", s(9690), F.dur - 0.2, -13, off=0.2, lp=260, fi=0.6, fo=0.8, hall=0.3)
for i in range(3):
    F.shot("3062", s(9707 + i * 11), -19, d=0.7, lp=2400, pan=-0.3 + i * 0.3, hall=0.5)
F.shot("1022", s(9912), -22, off=4, d=1.0, lp=3000, pan=-0.2, hall=0.4)  # two bricks fall

F.finish("p4", check=[(s(7745), s(7840), "G"), (s(7860), s(7940), "Em"), (s(7955), s(8015), "C"), (s(8400), s(8520), "Em"), (s(8560), s(8640), "Em + Bb"), (s(8970), s(9060), "D"), (s(9205), s(9250), "D Ab"), (s(9500), s(9620), "Dm still"), (s(9770), s(9830), "Dm"), (s(10150), s(10250), "Bb"), (s(10290), s(10370), "A sus")])
