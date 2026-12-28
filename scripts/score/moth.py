"""Moth (video 13): the whole soundtrack in one piece, global frames. Recorded orchestra, recorded effects, voice first.
MOTH = three glass notes E B F# (glockenspiel, high harp) over a held fifth, and the hum of a lamp. NELL = one cello: E G F# B, A F# E.
THE CITY = harp and pizzicato in G. THE STORY TELLER'S ATTIC = pizzicato, bassoon, clarinet: a puppet play.
A RED LAMP = one heavy clack and low brass, then a full second without any music. From nine in the evening a clock ticks, and stops dead on the roll of 1.
Silence belongs to the story: after every red lamp, in the ward when all lights die, on the roll of 1, when the wall swings open, and at the very end."""
import json, re
from mercy import DOWN, FLAT, SOFT, SWELL, UP, Mercy

SH = {int(a): (int(b), int(c)) for a, b, c in re.findall(r"^  (\d+): \{ a: (\d+), b: (\d+)", open("src/videos/moth/cues.ts", encoding="utf8").read(), re.M)}
A = lambda n, w=0: SH[n][0] + w
B = lambda n, w=0: SH[n][1] + w
F = Mercy(0, 34388, seed=13)
s, n, c = F.s, F.n, F.c
_bed = F.bed
F.bed = lambda i, a, b, g, **k: _bed(i, a, b, g + 4.5, **k)  # the air of each place, a little nearer


# ── the words of the piece ──
def moth(f, v=0.24, step=12, up=0, hall=0.78):
    """Moth: E B F#, cold glass"""
    for i, q in enumerate((88, 95, 90)):
        n("glock", q + up, s(f + i * step), 2.4, v * (0.9 if i else 1), hall=hall, rel=1.9, human=0); n("harp", q - 12 + up, s(f + i * step), 1.8, v * 0.8, hall=0.7, rel=1.4, human=0)


def hum(a, b, g=-19, sp=0.8, lp=1300):
    F.bed("2118", s(a), s(b), g, off=1.0, lp=lp, fi=0.5, fo=0.6, hall=0.15, speed=sp)


def glass(a, b, v=0.15, notes=(64, 71, 78)):
    F.pad(list(notes), a, b, v, att=0.9, rel=1.0, shape=SOFT)


def nell(f, step=36, v=0.32, k=7, ins="vc", up=0, hall=0.55):
    for i, q in enumerate((52, 55, 54, 59, 57, 54, 52)[:k]):
        n(ins, q + up, s(f + i * step), step / 60 * (2.0 if i == k - 1 else 1.12), v, hall=hall, att=0.12, rel=0.6, shape=SWELL)


def promise(f, step=44, v=0.24, k=8, up=0):
    """the promise: the same notes, turned to major, on a small piano"""
    for i, q in enumerate((64, 68, 66, 71, 69, 66, 68, 64)[:k]):
        n("pno", q + 12 + up, s(f + i * step), 2.2, v, hall=0.6, rel=1.6, human=0.006)
        if i % 2 == 0:
            n("pno", (40, 47, 45, 40)[i // 2 % 4] + 12 + up, s(f + i * step), 2.6, v * 0.75, hall=0.55, rel=1.8, human=0.006)


def city(a, b, v=0.18, step=15, root=43, pat=(0, 7, 12, 16, 12, 7, 14, 7), bass=True, roots=(0, 0, 5, 7)):
    f, i = a, 0
    while f < b - 4:
        r = root + roots[(i // 16) % len(roots)]
        n("harp", r + 12 + pat[i % 8], s(f), 0.6, v * (1.2 if i % 4 == 0 else 0.85), hall=0.5, rel=0.5, human=0.004)
        if bass and i % 8 == 0:
            n("vcP", r + (0 if i % 16 == 0 else 7), s(f), 0.7, v + 0.1, hall=0.4, rel=0.5, human=0.004); n("cbP", max(28, r - 12), s(f), 0.7, v + 0.06, hall=0.4, rel=0.5, human=0.004)
        f, i = f + step, i + 1


def puppets(a, b, step=20, root=40, v=0.26, ans=True, minor=True):
    """walking puppets: plucked bass, a bassoon that asks, a clarinet that answers"""
    f, i, ln = a, 0, (0, 3, 7, 10, 12, 10, 7, 3) if minor else (0, 4, 7, 9, 12, 9, 7, 4)
    while f < b - 6:
        n("vcP", root + 12 + ln[i % 8], s(f), 0.4, v, hall=0.4, rel=0.3, human=0.004)
        if i % 4 == 0:
            n("cbP", root - 12 + ln[i % 8] if root - 12 >= 28 else root, s(f), 0.5, v, hall=0.4, rel=0.3, human=0.004)
        if ans and i % 8 in (2, 3):
            n("bsnS", root + 12 + ln[(i + 3) % 8], s(f), 0.16, v * 0.9, hall=0.45, rel=0.15, human=0.004)
        if ans and i % 8 in (6, 7):
            n("clS", root + 24 + ln[(i + 5) % 8], s(f), 0.16, v * 0.85, hall=0.5, rel=0.15, human=0.004)
        f, i = f + step, i + 1


def tick(a, b, step=30, v=0.16):
    """the clock of the last hours: wood and a plucked string, always on time"""
    f, i = a, 0
    while f < b:
        n("vlaP" if i % 2 else "vcP", 64 if i % 2 else 52, s(f), 0.14, v, hall=0.35, rel=0.12, human=0)
        F.shot("0007", s(f), -27 if i % 2 else -25, off=0.9 + 0.0 * i, d=0.30, hp=900, lp=5200, hall=0.12, peak=True, speed=1.0 if i % 2 else 0.92)
        f, i = f + step, i + 1


def red(f, k=0.72):
    """one red lamp"""
    F.shot("3061", s(f), -5, d=0.7, lp=2600, hall=0.45, speed=0.72, peak=True); F.shot("1092", s(f), -7, d=1.0, lp=2200, hall=0.5, speed=0.8, peak=True); F.low(f, 40, 1.0, k); n("anvil", 60, s(f), 0.8, 0.28, hall=0.5, rel=0.6, human=0)


def steps(a, b, step, g=-21, pan=0.0, lp=2600):
    f, i = a, 0
    while f < b:
        F.shot("1845", s(f), g - (i % 2), off=0.42 + 0.02 * (i % 3), d=0.32, lp=lp, pan=pan, hall=0.25, speed=0.94 + 0.05 * (i % 3), peak=False); f, i = f + step, i + 1


def die(ask, start, hit, res, tail=True):
    """a small bell when the odds are named, clockwork while it rolls, one breath of nothing, the answer"""
    n("glock", 83, s(ask), 1.4, 0.15, hall=0.7, rel=1.1, human=0); F.shot("0581", s(start + 10), -17, d=min(1.4, (hit - start) / 60), lp=4600, hall=0.3, peak=False); F.dice(start, hit, res)


def tunnel(f, up=True, g=-12):
    """through a light into another place"""
    F.shot("1802", s(f), g - 3, d=1.9, lp=3600, hall=0.6, speed=0.85, peak=True); F.swell(s(f), 0.8, -9)
    for i in range(7):
        n("harp", 64 + [0, 2, 7, 11, 14, 19, 23][i if up else 6 - i], s(f - 14 + i * 4), 0.7, 0.16, hall=0.7, rel=0.8, human=0)


sea = lambda a, b, g=-24, off=5: F.bed("0266", s(a), s(b), g, off=off, lp=3600, fi=0.8, fo=0.8)
gulls = lambda a, b, g=-25, off=2: F.bed("2573", s(a), s(b), g, off=off, hp=500, lp=6500, fi=0.8, fo=0.9)
wind = lambda a, b, g=-25, off=8, lp=1500: F.bed("0147", s(a), s(b), g, off=off, lp=lp, fi=0.8, fo=0.8)
wings = lambda f, g=-22, d=0.7: F.shot("0013", s(f), g, off=0.3, d=d, hp=900, lp=7000, hall=0.4, speed=1.7, peak=False)

# ═══ S01 the day told backwards ══════════════════════════════════════════════
hum(0, B(2), -17); moth(6, 0.30); glass(0, A(1, 150), 0.17); n("pno", 40, s(4), 3.6, 0.40, hall=0.6, rel=2.0, human=0)
F.pad([40, 47, 55, 59], A(1, 150), B(1), 0.24, att=0.8, rel=0.4, shape=UP); n("glock", 88, s(A(1, 239)), 2.0, 0.22, hall=0.8, rel=1.6, human=0)
n("vc", 47, s(A(2, 10)), 1.0, 0.32, hall=0.6, att=0.2, rel=0.5, shape=SWELL); n("vc", 52, s(A(2, 64)), 1.4, 0.34, hall=0.6, att=0.12, rel=0.8, shape=SWELL); wings(A(2, 70), -20, 0.9)
tunnel(A(3)); F.run(A(3, 10), B(3), 40, 0.24, 0.30, 7); F.shot("3538", s(A(3, 20)), -17, off=1.5, d=3.0, lp=3200, hall=0.3, peak=False)
F.hit(s(A(4)), 0.55, -3, 40); F.run(A(4, 6), A(4, 100), 41, 0.28, 0.28, 7); F.shot("2358", s(A(4, 100)), -12, off=0.2, d=1.2, lp=2400, hall=0.5, speed=0.7, peak=False); F.low(A(4, 103), 41, 1.0, 0.55); F.shot("0359", s(A(4, 106)), -18, d=0.8, lp=2600, hall=0.5, peak=False)
for i, q in enumerate((76, 83, 80, 83)):
    n("glock", q, s(A(5, 12) + i * 20), 1.4, 0.18, hall=0.7, rel=1.1, human=0)
F.pad([52, 59, 64], A(5, 8), A(5, 95), 0.18, att=0.4, rel=0.4); n("vlnT", 77, s(A(5, 96)), 1.0, 0.24, hall=0.6, att=0.4, rel=0.2, shape=UP); F.shot("0026", s(A(5, 73)), -20, d=0.3, lp=4200, hall=0.2)
F.hit(s(A(6)), 0.5, -4, 40); F.clock(A(6, 20), A(6, 150), 0.26, 10, 64); F.pad([40, 41, 52], A(6, 30), B(6, -30), 0.24, att=0.6, rel=0.3, trem=True, shape=UP); steps(A(6), A(6, 240), 32, -22); F.shot("0581", s(A(6, 135)), -17, d=1.1, lp=4600, hall=0.4, peak=False)
hum(A(7), B(7), -19); F.pad([40, 47, 54, 59], A(7, 6), A(7, 230), 0.20, att=0.9, rel=0.8); nell(A(7, 120), 32, 0.28, 4)
F.climb(A(7, 235), B(7), 52, 14, 0.26); F.swell(s(B(7)), 1.8, -4); c("horn", [52, 59, 64], s(A(7, 292)), 1.5, 0.42, hall=0.7, att=0.4, rel=0.5, shape=UP, voices=2)

# ═══ S02 the city, the deal ══════════════════════════════════════════════════
F.hit(s(A(8)), 0.5, -4, 43); city(A(8), B(9), 0.21, 12, 43); F.strings([43, 50, 55, 59, 62, 67, 71], s(A(8)), 5.2, 0.38, SWELL, att=0.5, rel=1.0); c("horn", [55, 59, 62], s(A(8, 40)), 2.6, 0.44, hall=0.7, att=0.4, rel=0.8, shape=SWELL, voices=2)
for i, q in enumerate((74, 79, 83, 81, 79, 74, 76, 71)):
    n("fl", q, s(A(8, 110) + i * 26), 0.62, 0.34, hall=0.6, att=0.06, rel=0.4, shape=SWELL)
F.strings([48, 55, 60, 64, 67, 72], s(A(9)), 3.0, 0.32, SWELL, att=0.5, rel=0.9); moth(A(9, 78), 0.30); F.climb(A(9, 118), A(9, 330), 43, 18, 0.24); F.strings([43, 50, 59, 62, 67, 74], s(A(9, 214)), 3.2, 0.42, SWELL, att=0.4, rel=0.9); F.swell(s(A(9, 310)), 1.4, -6)
gulls(A(8), B(9, -40), -21); sea(A(8), B(9), -23); F.bed("3545", s(A(8, 40)), s(A(9, 60)), -27, off=3, lp=2600, fi=0.8, fo=0.8); steps(A(9, 330), A(10, 30), 24, -24)
F.pad([43, 50, 59], A(10, 10), A(10, 150), 0.18, att=0.8, rel=0.6); n("harp", 67, s(A(10, 105)), 1.6, 0.24, hall=0.6, rel=1.2, human=0)
F.pad([40, 47, 54], A(10, 158), B(10), 0.16, att=0.8, rel=0.6); moth(A(10, 200), 0.30, 11); hum(A(10, 196), B(10), -17); wings(A(10, 288), -22, 1.0)
F.pad([48, 55, 59, 64], A(11, 6), A(11, 230), 0.17, att=1.0, rel=0.8); nell(A(11, 30), 30, 0.30, 7); sea(A(11, 60), B(12), -25, 20)
F.clock(A(11, 248), B(11, -50), 0.18, 20, 57); F.pad([45, 52, 57], A(11, 240), B(11), 0.18, att=0.8, rel=0.6, shape=UP); F.shot("0193", s(A(11, 475)), -21, d=0.8, hp=700, hall=0.3)
for k in range(3):
    n("pno", 76, s(A(12, 26 + 26 * k)), 1.2, 0.22, hall=0.65, rel=0.9, human=0); F.shot("0026", s(A(12, 26 + 26 * k)), -20, d=0.25, lp=4200, hall=0.25)
F.pad([40, 47, 52], A(12, 74), B(12), 0.20, att=0.8, rel=0.5, shape=UP); n("vlnT", 71, s(A(12, 150)), 2.0, 0.20, hall=0.6, att=0.8, rel=0.3, shape=UP)
F.clock(A(13), B(13, -14), 0.30, 7, 64); F.run(A(13, 20), B(13), 40, 0.16, 0.24, 7); F.shot("3116", s(A(13, 40)), -17, off=0.6, d=3.2, lp=1700, hall=0.5, peak=False)
F.hit(s(A(14)), 0.4, -6, 40); puppets(A(14, 10), B(14), 24, 40, 0.22, False); F.pad([40, 47, 55], A(14, 6), B(14), 0.18, att=0.8, rel=0.6)
for k in range(3):
    f = A(14, (110, 187, 283)[k]); F.shot("3062", s(f + 24), -16, d=0.35, hp=300, lp=4600, hall=0.3); n("anvil", 60, s(f + 24), 0.6, 0.10, hall=0.6, rel=0.5, human=0)
F.pad([43, 50, 58], A(15), A(15, 140), 0.18, att=0.4, rel=0.4); n("bsn", 43, s(A(15, 16)), 1.6, 0.34, hall=0.5, att=0.1, rel=0.4, shape=SWELL)
F.pad([45, 52, 60], A(15, 142), B(15), 0.18, att=0.4, rel=0.4); F.clock(A(15, 226), B(15, -20), 0.20, 14, 57)
for w in (239, 263, 296):
    F.shot("0026", s(A(15, w)), -18, d=0.25, lp=4600, hall=0.2)
nell(A(16, 20), 32, 0.36, 7); F.pad([40, 47, 55, 59], A(16, 16), B(16), 0.17, att=0.9, rel=0.6); hum(A(16, 60), B(16), -20)
tunnel(A(17, -22), False, -14); puppets(A(17, 10), A(17, 440), 22, 40, 0.28); F.pad([40, 52, 55], A(17, 290), A(17, 430), 0.14, att=0.6, rel=0.4, trem=True, shape=UP)
F.hit(s(A(17, 328)), 0.34, -7, 40); puppets(A(17, 445), A(17, 640), 18, 43, 0.26, True, False)
for i, q in enumerate((67, 71, 74, 79, 78, 74, 71, 74, 67)):
    n("cl", q, s(A(17, 616) + i * 14), 0.36, 0.36, hall=0.55, att=0.03, rel=0.2, shape=DOWN)
n("glock", 91, s(A(17, 690)), 1.6, 0.24, hall=0.75, rel=1.3, human=0)
puppets(A(18), B(18), 26, 38, 0.24); n("vlaT", 62, s(A(18, 60)), 1.6, 0.26, hall=0.6, att=0.6, rel=0.3, shape=UP); F.pad([38, 45], A(18, 60), B(18), 0.2, att=0.6, rel=0.3)
puppets(A(19), B(19), 20, 40, 0.26)
for k in range(3):
    F.shot("3062", s(A(19, 90 + 62 + 152 * k)), -18, d=0.3, lp=3600, hall=0.35); n("clS", 76 - 2 * k, s(A(19, 90 + 72 + 152 * k)), 0.16, 0.40, hall=0.5, rel=0.15, human=0); n("clS", 71 - 2 * k, s(A(19, 90 + 80 + 152 * k)), 0.16, 0.40, hall=0.5, rel=0.15, human=0)
F.pad([40, 47, 52, 55], A(19, 418), B(19), 0.22, att=0.5, rel=0.6, shape=UP); F.low(A(19, 439), 40, 1.6, 0.42)
F.pad([45, 52, 57, 64], A(20, 6), A(20, 285), 0.17, att=1.0, rel=0.8); moth(A(20, 53), 0.24); n("harp", 81, s(A(20, 289)), 1.6, 0.28, hall=0.65, rel=1.2, human=0); F.climb(A(20, 289), B(20), 45, 12, 0.24); F.shot("3322", s(A(20, 285)), -25, off=1, d=5.0, lp=5200, hall=0.2, peak=False)
F.dice(A(21, 20), A(21, 112), "good"); F.dice(A(21, 128), A(21, 197), "bad"); F.shot("0581", s(A(21, 34)), -17, d=1.1, lp=4600, hall=0.3, peak=False); F.shot("0581", s(A(21, 138)), -17, d=0.9, lp=4600, hall=0.3, peak=False)
F.shot("1802", s(A(22, -2)), -17, d=1.6, lp=3000, hall=0.6, speed=0.8, peak=True); F.pad([40, 41, 47], A(22, 8), A(22, 300), 0.20, att=0.8, rel=0.3, trem=True); n("vc", 52, s(A(22, 128)), 1.8, 0.34, hall=0.6, att=0.3, rel=0.5, shape=SWELL)
for k in range(5):
    F.shot("3061", s(A(22, 312) + k * 11), -14 + k, d=0.45, lp=2400, pan=-0.4 + 0.2 * k, hall=0.45, speed=0.75); n("tbn", 40 + k, s(A(22, 312) + k * 11), 0.4, 0.40 + 0.05 * k, hall=0.5, att=0.02, rel=0.3, shape=DOWN)
F.low(A(22, 366), 40, 1.8, 0.66); F.clock(A(22, 400), A(22, 500), 0.26, 10, 64); F.strings([40, 47, 52, 59], s(A(22, 510)), 1.8, 0.34, UP, att=0.5, rel=0.3); hum(A(22, 520), B(22), -18)
for w in (545, 562, 579):
    F.shot("3062", s(A(22, w)), -15, d=0.3, hp=300, lp=4600, hall=0.3)

# ═══ S03 seven in the morning to noon ════════════════════════════════════════
tunnel(A(23), True, -10); F.shot("2470", s(A(23, 24)), -14, off=0.5, d=3.2, lp=3200, hall=0.45, peak=False); F.hit(s(A(23, 10)), 0.4, -6, 43); city(A(23, 30), A(24, 200), 0.19, 13, 43); F.strings([43, 50, 55, 59, 62], s(A(23, 30)), 3.4, 0.30, SWELL, att=0.8, rel=0.8)
puppets(A(23, 180), A(24, 200), 26, 43, 0.20, True, False); F.bed("3538", s(A(23, 170)), s(A(24, 220)), -20, off=2.0, lp=2800, fi=1.0, fo=0.8)
die(A(24, 230), A(24, 316), A(24, 362), "good"); moth(A(24, 420), 0.26, 9); F.run(A(24, 400), B(24), 43, 0.18, 0.22, 7); F.shot("3539", s(A(24, 440)), -15, off=1.0, d=2.6, lp=3000, hall=0.3, peak=False)
city(A(25), B(25), 0.21, 13, 43, roots=(0, 5, 7, 0)); F.strings([43, 55, 59, 62, 67], s(A(25)), 4.6, 0.32, SWELL, att=0.5, rel=0.9); F.bed("3525", s(A(25, 60)), s(A(25, 290)), -18, off=8, lp=3400, fi=0.6, fo=0.4); F.shot("2153", s(A(25, 30)), -22, d=0.8, hp=500, hall=0.3)
for i, q in enumerate((79, 78, 74, 71, 74, 76, 74)):
    n("ob", q, s(A(25, 92) + i * 24), 0.55, 0.34, hall=0.6, att=0.05, rel=0.3, shape=SWELL)
F.pad([40, 43, 47], A(25, 230), B(25), 0.24, att=0.6, rel=0.3, trem=True, shape=UP); wind(B(25, -40), A(26, 60), -20, 10, 2400)
F.hit(s(A(26)), 0.35, -7, 40); puppets(A(26, 6), B(26), 22, 40, 0.24, False); steps(A(26, 20), A(26, 165), 27, -20); F.bed("3515", s(A(26, 40)), s(B(26)), -27, off=6, lp=2600, fi=0.5, fo=0.3); F.shot("1125", s(A(26, 176)), -18, off=0.4, d=0.9, lp=4200, hall=0.4, speed=1.6, peak=False)
F.bed("1126", s(A(27)), s(A(27, 114)), -17, off=0.5, lp=1800, fi=0.2, fo=0.05, speed=0.7); F.climb(A(27, 6), A(27, 108), 40, 12, 0.24, "vcP"); F.shot("2358", s(A(27, 117)), -9, off=0.2, d=1.3, lp=2600, hall=0.6, speed=0.7, peak=False); F.low(A(27, 117), 41, 1.2, 0.6); F.shot("0359", s(A(27, 128)), -18, d=0.7, lp=2600, hall=0.6, peak=False)
moth(A(28, 10), 0.28); hum(A(28), B(28), -18); F.pad([40, 47], A(28, 60), A(28, 420), 0.18, att=1.0, rel=0.6)
for k, (w, q) in enumerate(((126, 41), (206, 43), (249, 44), (303, 46))):
    n("vc", q, s(A(28, w)), 1.5, 0.36, hall=0.6, att=0.25, rel=0.5, shape=SWELL); n("vlnT", q + 36, s(A(28, w)), 1.2, 0.13, hall=0.7, att=0.4, rel=0.3, shape=SWELL)
F.bed("0243", s(A(28, 200)), s(A(28, 470)), -14, off=0.5, lp=420, fi=0.8, fo=0.4); F.low(A(28, 422), 40, 1.8, 0.56)
tunnel(A(29, -4), False, -14); puppets(A(29, 8), A(29, 300), 22, 40, 0.27); puppets(A(29, 318), A(29, 440), 26, 38, 0.24, False); F.pad([38, 45, 50], A(29, 425), B(29), 0.20, att=0.6, rel=0.5, trem=True, shape=UP)
for i, q in enumerate((62, 65, 63, 58)):
    n("bsn", q - 12, s(A(29, 447) + i * 24), 0.5, 0.38, hall=0.5, att=0.05, rel=0.25, shape=DOWN)
for i in range(8):
    n("tbn", (40, 41, 43, 44, 46, 47, 49, 50)[i], s(A(30, 10) + i * 12), 0.3, 0.36 + 0.03 * i, hall=0.5, att=0.02, rel=0.2, shape=DOWN)
F.low(A(30, 202), 38, 2.0, 0.62); F.strings([38, 45, 53, 57], s(A(30, 150)), 1.4, 0.34, UP, att=0.4, rel=0.2); puppets(A(30, 260), B(30, -20), 24, 40, 0.24); moth(A(30, 458), 0.22)
tunnel(A(31, 2), True, -14); die(A(31, 20), A(31, 126), A(31, 185), "disaster"); F.shot("1643", s(A(31, 188)), -10, d=1.1, lp=6000, hall=0.4, peak=True); F.swell(s(A(31, 290)), 1.2, -5)
F.pad([40, 41, 47, 53], A(31, 268), B(31), 0.24, att=0.3, rel=0.3, trem=True, shape=UP); wind(A(31, 236), A(31, 330), -18, 12, 2600)
puppets(A(32), B(32), 21, 43, 0.26, True, False); F.bed("3346", s(A(32)), s(B(32)), -20, off=8, lp=3600, fi=0.4, fo=0.4); F.bed("0312", s(A(32, 30)), s(A(32, 262)), -19, off=1, hp=900, lp=4200, fi=0.2, fo=0.1); F.shot("0627", s(A(32, 52)), -20, d=0.4, lp=4200, hall=0.2)
F.pad([40, 47, 52], A(33, 4), A(33, 236), 0.22, att=0.5, rel=0.15, trem=True, shape=UP); n("vc", 47, s(A(33, 100)), 1.4, 0.34, hall=0.6, att=0.3, rel=0.4, shape=SWELL)
red(A(33, 253), 0.62); red(A(33, 276), 0.76)

# ═══ S04 the harbour, the boy, the trams ═════════════════════════════════════
tunnel(A(34), True, -11); F.shot("3507", s(A(34, 20)), -13, off=0.3, d=3.6, lp=1800, hall=0.5, fo=1.2, peak=False); gulls(A(34), B(36), -19, 6); sea(A(34), B(38), -21, 30); F.strings([43, 50, 55, 62, 67], s(A(34, 6)), 4.4, 0.36, SWELL, att=0.5, rel=0.9); city(A(34, 40), B(35), 0.20, 12, 45, (0, 7, 12, 15, 12, 7, 14, 7))
c("horn", [57, 60, 64], s(A(34, 170)), 2.4, 0.46, hall=0.7, att=0.4, rel=0.7, shape=SWELL, voices=2); F.clock(A(35), B(35), 0.24, 12, 57); F.pad([45, 52, 57, 60], A(35, 6), B(35), 0.22, att=0.6, rel=0.5, shape=UP)
F.shot("3507", s(A(35, 300)), -17, off=0.5, d=2.4, lp=1500, hall=0.6, fo=1.0, speed=0.85, peak=False)
F.run(A(36, 8), A(36, 215), 45, 0.20, 0.26, 7)
for k in range(17):
    n("glock", [93, 88, 95, 90][k % 4], s(A(36, 66) + k * 9.5), 0.4, 0.13 + 0.004 * k, hall=0.6, rel=0.35, human=0, pan=-0.6 + 0.075 * k)
moth(A(36, 224), 0.28, 9); hum(A(36, 60), A(37, 10), -18, 0.9, 2200); F.pad([45, 52, 59, 64], A(36, 222), B(36), 0.26, att=0.5, rel=0.3, trem=True, shape=UP); F.swell(s(A(36, 388)), 1.4, -5)
die(A(37, 23), A(37, 134), A(37, 185), "bad"); F.shot("1519", s(A(37, 214) + 54), -13, d=1.6, lp=3600, hall=0.3, peak=True)
puppets(A(38), B(38, -40), 20, 45, 0.26, True, False); F.bed("3548", s(A(38, 190)), s(B(38)), -17, off=3, lp=3000, fi=0.8, fo=0.3); F.shot("0261", s(A(38, 240)), -19, off=0.4, d=1.6, lp=2000, hall=0.5, peak=False)
red(A(39, 22), 0.74); F.shot("2118", s(A(39, 22)), -15, d=0.6, lp=2600, hall=0.3); F.pad([40, 47, 54], A(39, 92), A(39, 235), 0.19, att=0.7, rel=0.6); nell(A(39, 100), 30, 0.26, 3); moth(A(39, 245), 0.25); F.climb(A(39, 240), B(39), 52, 10, 0.22)
city(A(40), A(41, 60), 0.18, 15, 40, (0, 7, 12, 16, 12, 7, 14, 7), roots=(0, 0, 5, 0)); F.strings([52, 59, 64, 68], s(A(40, 6)), 4.6, 0.26, SWELL, att=0.8, rel=1.0); F.bed("0370", s(A(40)), s(A(41, 40)), -27, off=5, lp=3600, fi=0.6, fo=0.8); steps(A(40), A(40, 150), 26, -25)
for i, q in enumerate((76, 80, 78, 83, 81, 78, 80)):
    n("fl", q, s(A(40, 60) + i * 28), 0.62, 0.30, hall=0.6, att=0.06, rel=0.4, shape=SWELL)
F.pad([52, 59, 64], A(41, 60), B(41), 0.16, att=1.2, rel=0.9); promise(A(41, 40), 40, 0.22, 8); moth(A(41, 100), 0.20); hum(A(41, 90), B(43), -21, 0.75, 1000); n("vc", 49, s(A(41, 345)), 1.8, 0.28, hall=0.6, att=0.3, rel=0.7, shape=SWELL); promise(A(41, 400), 34, 0.20, 3)
n("cl", 71, s(A(42, 26)), 0.9, 0.30, hall=0.6, att=0.1, rel=0.4, shape=SWELL); n("cl", 76, s(A(42, 86)), 1.1, 0.30, hall=0.6, att=0.1, rel=0.5, shape=SWELL); F.pad([49, 56, 61], A(42, 120), B(42), 0.15, att=0.8, rel=0.6); sea(A(41), B(43), -26, 12)
n("pno", 76, s(A(43, 9)), 2.0, 0.22, hall=0.65, rel=1.5, human=0); F.pad([45, 52, 57, 64], A(43, 60), B(43), 0.17, att=1.0, rel=0.7); n("vc", 52, s(A(43, 160)), 1.6, 0.28, hall=0.6, att=0.25, rel=0.6, shape=SWELL)
die(A(44, 27), A(44, 138), A(44, 206), "good"); F.shot("3062", s(A(44, 204)), -21, d=0.25, lp=3600, hall=0.2)
F.pad([52, 59, 64, 68], A(45, 12), A(45, 380), 0.17, att=1.0, rel=0.8); promise(A(45, 66), 40, 0.25, 8); hum(A(45), B(45), -20, 0.8, 1200); n("vln", 80, s(A(45, 262)), 2.2, 0.22, hall=0.75, att=0.5, rel=1.0, shape=SWELL); moth(A(45, 340), 0.26); moth(A(45, 395), 0.22, 10, -12)
tunnel(A(46), True, -13); F.pad([40, 47, 52], A(46, 20), A(46, 300), 0.20, att=0.8, rel=0.5); puppets(A(46, 140), A(46, 312), 24, 40, 0.24); steps(A(46, 30), A(46, 130), 34, -23); n("horn", 52, s(A(46, 92)), 1.6, 0.34, hall=0.7, att=0.3, rel=0.6, shape=SWELL)
F.strings([40, 47, 52, 55], s(A(46, 300)), 0.7, 0.36, UP, att=0.3, rel=0.08); F.shot("3061", s(A(46, 340)), -7, d=0.8, lp=2200, hall=0.55, speed=0.65); F.low(A(46, 341), 40, 1.6, 0.6); F.bed("0467", s(A(46, 345)), s(B(46)), -16, off=0.3, lp=1600, fi=0.05, fo=0.9, speed=0.7)
F.pad([45, 52, 60], A(47, 4), A(47, 236), 0.20, att=0.6, rel=0.5, shape=DOWN)
for k in range(10):
    n("vcP", 64 - 2 * k, s(A(47, 60) + k * 14), 0.4, 0.30, hall=0.5, rel=0.3, human=0); F.shot("3061", s(A(47, 60) + k * 14), -19, d=0.3, lp=2000, pan=-0.5 + 0.1 * k, hall=0.5, speed=0.8)
moth(A(47, 246), 0.30); hum(A(47, 246), A(48, 250), -20)
die(A(48, 18), A(48, 102), A(48, 174), "good"); F.run(A(48, 194), A(48, 244), 45, 0.30, 0.2, 6); F.shot("0026", s(A(48, 249)), -11, d=0.4, lp=4600, hall=0.3); c("horn", [57, 61, 64], s(A(48, 246)), 1.0, 0.44, hall=0.6, att=0.05, rel=0.5, shape=DOWN, voices=2)
nell(A(49, 6), 38, 0.34, 7); F.strings([45, 52, 57, 60, 64], s(A(49)), 5.0, 0.28, SWELL, att=0.8, rel=0.9); F.bed("3515", s(A(49)), s(B(49)), -20, off=14, lp=2200, fi=0.6, fo=0.8)
for k in range(14):
    F.shot("1845", s(A(49, 10) + k * 21), -23, off=0.4 + 0.05 * (k % 5), d=0.35, lp=2200, pan=-0.5 + 0.08 * k, hall=0.35, peak=False)
F.pad([40, 47, 53], A(49, 250), B(49), 0.24, att=0.4, rel=0.5, trem=True, shape=UP)

# ═══ S05 nine at night: the clock starts ═════════════════════════════════════
F.bed("1019", s(A(50, 10)), s(A(52, 20)), -17, off=4, lp=5200, fi=1.4, fo=0.4); F.bed("0263", s(A(50, 20)), s(A(50, 330)), -19, off=2, lp=1700, fi=1.2, fo=1.4); F.shot("3116", s(A(50, 60)), -11, off=0.6, d=4.6, lp=2200, hall=0.45, peak=False)
F.pad([40, 47, 52, 55], A(50, 10), B(50), 0.22, att=1.0, rel=0.6); tick(A(50, 96), A(52, 90), 30, 0.17); n("vc", 47, s(A(50, 190)), 2.0, 0.34, hall=0.6, att=0.3, rel=0.5, shape=SWELL); n("vc", 46, s(A(50, 300)), 2.0, 0.34, hall=0.6, att=0.3, rel=0.5, shape=SWELL)
F.run(A(51, 20), A(51, 330), 40, 0.16, 0.34, 8); moth(A(51, 40), 0.22); hum(A(51, 20), B(51), -20, 1.1, 3000); F.pad([40, 41, 47], A(51, 110), A(51, 334), 0.22, att=0.8, rel=0.1, trem=True, shape=UP); F.low(A(51, 338), 40, 1.4, 0.56); F.shot("3116", s(A(51, 240)), -14, off=1.0, d=3.0, lp=1800, hall=0.45, peak=False)
F.pad([52, 59, 64], A(52, 6), B(52), 0.13, att=1.0, rel=0.7); F.shot("0894", s(A(52, 100)), -26, off=6, d=1.2, lp=4200, hall=0.25, peak=False)
for i, q in enumerate((88, 87, 83, 80)):
    n("glock", q - 5, s(A(52, 90) + i * 22), 1.4, 0.13, hall=0.75, rel=1.1, human=0)
n("vc", 45, s(A(52, 215)), 1.4, 0.32, hall=0.6, att=0.3, rel=0.4, shape=SWELL); tick(A(53, 0), A(53, 60), 30, 0.15)
die(A(53, 78), A(53, 158), A(53, 205), "bad")
F.pad([40, 41, 52, 53], A(54, 0), A(54, 118), 0.26, att=0.1, rel=0.05, trem=True, shape=UP); F.bed("2118", s(A(54)), s(A(54, 124)), -10, off=1, lp=3000, fi=0.4, fo=0.02, speed=1.1); F.shot("1092", s(A(54, 125)), -5, d=0.9, lp=1700, hall=0.7, speed=0.65)
F.shot("0467", s(A(55, 30)), -13, d=1.4, lp=1700, hall=0.4, speed=0.8, peak=False)
for k in range(12):
    F.shot("0026", s(A(55, 76) + k * 15), -21, d=0.25, lp=3600, pan=-0.6 + 0.1 * k, hall=0.4); n("harp", 64 + [0, 3, 7, 10, 12, 15, 19, 22, 24, 22, 19, 15][k], s(A(55, 76) + k * 15), 1.3, 0.19, hall=0.65, rel=1.0, human=0)
F.pad([48, 55, 60, 64], A(55, 90), B(55), 0.19, att=1.4, rel=0.8); nell(A(55, 150), 38, 0.30, 7); tick(A(55, 290), A(56, 70), 30, 0.13)
red(A(56, 108), 0.78); F.bed("1019", s(A(56)), s(B(57, -20)), -21, off=30, lp=3600, fi=0.5, fo=0.8); F.pad([40, 47], A(56, 190), B(56), 0.20, att=0.7, rel=0.5); n("vlnT", 76, s(A(56, 250)), 1.7, 0.16, hall=0.6, att=0.8, rel=0.4, shape=UP); tick(A(56, 180), A(57, 300), 30, 0.14)
hum(A(57), B(57), -20, 0.7, 900); moth(A(57, 64), 0.24, 14); F.pad([40, 47, 54], A(57, 90), B(57, -60), 0.16, att=1.0, rel=0.9); n("vc", 52, s(A(57, 250)), 2.2, 0.24, hall=0.6, att=0.4, rel=1.0, shape=SWELL)

# ═══ S06 midnight ════════════════════════════════════════════════════════════
sea(A(58), A(63, 250), -22, 16); steps(A(58, 10), A(59, 90), 47, -18); steps(A(60, 20), A(61, 10), 43, -19); steps(A(61, 30), A(62, 0), 33, -21); tick(A(58, 0), A(63, 240), 30, 0.12)
n("pno", 40, s(A(58, 10)), 3.4, 0.34, hall=0.65, rel=2.2, human=0); nell(A(58, 64), 36, 0.34, 4); F.pad([40, 47, 55], A(58, 30), A(59, 100), 0.17, att=1.2, rel=0.6); moth(A(59, 90), 0.30); hum(A(59, 85), A(64, 0), -21, 0.8, 1100)
f, i = A(60, 0), 0
while f < A(61, 100):
    n("harp", (52, 59, 64, 66, 71, 66, 64, 59)[i % 8], s(f), 0.9, 0.17, hall=0.6, rel=0.7, human=0.005); f, i = f + 21.5, i + 1
F.pad([52, 59, 66], A(60, 6), A(61, 110), 0.14, att=1.2, rel=0.8); n("glock", 95, s(A(60, 208)), 1.4, 0.18, hall=0.8, rel=1.1, human=0); n("glock", 90, s(A(60, 250)), 1.4, 0.18, hall=0.8, rel=1.1, human=0)
for w, ch, q in ((129, [41, 48, 53], 77), (181, [43, 50, 55], 79), (225, [44, 51, 56], 80), (293, [40, 47, 54], 78)):
    F.pad(ch, A(61, w - 14), A(61, w + 40), 0.19, att=0.3, rel=0.6, shape=SWELL); n("glock", q, s(A(61, w)), 1.8, 0.16, hall=0.85, rel=1.5, human=0); F.shot("1384", s(A(61, w)), -24, off=0.3 * (w % 5), d=0.5, hp=500, hall=0.5, peak=False)
n("vc", 59, s(A(62, 20)), 1.0, 0.30, hall=0.6, att=0.15, rel=0.5, shape=SWELL); n("vc", 57, s(A(62, 66)), 1.4, 0.28, hall=0.6, att=0.15, rel=0.8, shape=SWELL)
F.strings([40, 52, 59, 64, 68], s(A(63, 6)), 4.0, 0.30, SWELL, att=0.8, rel=1.0); nell(A(63, 20), 34, 0.36, 7, "vln", 24, 0.7); n("horn", 52, s(A(63, 60)), 2.2, 0.30, hall=0.75, att=0.5, rel=0.8, shape=SWELL)
tunnel(A(64, -3), False, -16)
for i in range(13):
    f = A(64, 30) + i * 40; n("bsn" if i % 2 == 0 else "cl", (52, 71, 51, 69, 50, 67, 48, 66, 47, 64, 48, 66, 52)[i], s(f), 0.62, 0.30, hall=0.55, att=0.08, rel=0.35, shape=SWELL); n("vcP", (40, 47)[i % 2], s(f), 0.6, 0.28, hall=0.45, rel=0.5, human=0)
F.pad([52, 55, 59], A(64, 230), B(64, -10), 0.15, att=1.4, rel=0.6)
tunnel(A(65, -2), True, -17); hum(A(65, 5), A(66, 40), -20, 0.8, 1200); sea(A(65), A(66, 60), -24, 40); F.bed("0312", s(A(65, 60)), s(A(65, 340)), -25, off=3, hp=1200, lp=3800, fi=0.6, fo=0.3); tick(A(65, 0), A(66, 0), 30, 0.17); F.pad([40, 41, 47], A(65, 190), A(66, 60), 0.24, att=1.0, rel=0.3, trem=True, shape=UP); F.bed("0243", s(A(65, 100)), s(A(67, 24)), -11, off=0.5, lp=420, fi=1.0, fo=0.1); n("glock", 83, s(A(65, 373)), 1.4, 0.15, hall=0.7, rel=1.1, human=0); n("vc", 41, s(A(65, 278)), 1.7, 0.36, hall=0.6, att=0.3, rel=0.4, shape=SWELL)
F.shot("2697", s(A(66, 14)), -16, off=0.5, d=1.9, hp=700, hall=0.5, peak=False); F.clock(A(66, 0), A(67, 18), 0.20, 9, 64); F.run(A(66, 50), A(67, 20), 40, 0.16, 0.30, 7)
F.shot("1384", s(22196), -10, off=0.2, d=0.7, lp=5200, hall=0.6, peak=True)
# the roll of 1: nothing at all, then every lamp in the bay
one = A(67, 96)
moth(one, 0.40, 9)
F.climb(one + 24, one + 150, 40, 22, 0.34); F.swell(s(one + 74), 1.1, -2); F.strings([40, 47, 52, 59, 64, 68, 71, 76], s(one + 74), 4.6, 0.52, SWELL, att=0.35, rel=1.4); c("horn", [52, 59, 64, 68], s(one + 74), 3.4, 0.62, hall=0.75, att=0.2, rel=1.2, shape=SWELL, voices=2); F.hit(s(one + 74), 0.55, -3, 40); F.fall(one + 110, one + 230, 95, 20, 0.17)
sea(one + 20, A(70), -23, 8); nell(A(69, 14), 34, 0.36, 7); F.strings([45, 52, 57, 61], s(A(69, 100)), 3.0, 0.24, SWELL, att=0.8, rel=1.0); F.shot("3062", s(A(69, 71)), -15, d=0.3, lp=4600, hall=0.2); steps(A(69, 110), B(69), 43, -21)
puppets(A(70, 0), B(70, -10), 28, 40, 0.20, False); F.pad([40, 47], A(70, 8), B(70), 0.18, att=0.8, rel=0.5)
for w in (176, 184, 192, 224, 232):
    F.shot("0095", s(A(70, w)), -17 if w < 200 else -21, off=0.15, d=0.22, lp=3200, pan=-0.2, hall=0.4, peak=False)
steps(A(70, 20), A(70, 160), 36, -22); n("clS", 64, s(A(70, 204)), 0.18, 0.32, hall=0.5, rel=0.15, human=0); n("clS", 67, s(A(70, 216)), 0.18, 0.32, hall=0.5, rel=0.15, human=0)
F.pad([52, 59], A(71, 0), A(71, 210), 0.15, att=0.9, rel=0.4); steps(A(71, 0), A(71, 80), 38, -23); promise(A(71, 76), 38, 0.18, 3); n("vlnT", 78, s(A(71, 206)), 1.5, 0.22, hall=0.6, att=0.5, rel=0.1, shape=UP); hum(A(71, 160), B(72), -20, 0.75, 900)
F.pad([40, 41, 53], A(72, 14), A(72, 168), 0.18, att=1.0, rel=0.2, trem=True, shape=UP); F.bed("0243", s(A(72, 60)), s(A(72, 290)), -13, off=0.5, lp=400, fi=0.6, fo=0.3); n("vc", 47, s(A(72, 190)), 1.6, 0.26, hall=0.6, att=0.4, rel=0.4, shape=SWELL)
F.shot("0026", s(A(73, 40)), -19, d=0.25, lp=4200, hall=0.2); die(A(73, 19), A(73, 113), A(73, 180), "bad"); steps(A(73, 118), A(73, 215), 36, -23); F.shot("0305", s(A(73, 246)), -20, off=0.4, d=0.9, lp=3200, hall=0.3, peak=False); promise(A(73, 262), 26, 0.18, 2)
tunnel(A(74, -3), False, -18); hum(A(74), B(75), -19, 0.8, 1300); F.pad([40, 47, 54], A(74, 8), A(75, 90), 0.18, att=1.0, rel=1.2); n("horn", 52, s(A(74, 92)), 1.8, 0.28, hall=0.75, att=0.4, rel=0.8, shape=SWELL); F.climb(A(74, 176), A(74, 280), 52, 9, 0.22); wings(A(74, 190), -18, 1.2)
n("glock", 88, s(A(75, 133)), 2.4, 0.18, hall=0.85, rel=2.0, human=0); n("pno", 40, s(A(75, 141)), 3.0, 0.24, hall=0.7, rel=2.4, human=0)

# ═══ S07 six o'clock ═════════════════════════════════════════════════════════
F.pad([40, 47, 52], A(76, 4), A(80, 0), 0.20, att=1.0, rel=0.4); F.clock(A(76, 70), A(77, 20), 0.20, 15, 52); n("horn", 47, s(A(76, 86)), 1.8, 0.34, hall=0.7, att=0.3, rel=0.6, shape=SWELL)
for w, q in ((A(77, 30), 40), (A(78, 26), 43)):
    F.shot("3062", s(w + 4), -10, d=0.4, hp=200, lp=3600, hall=0.4, speed=0.7); F.shot("0359", s(w + 14), -19, d=0.5, lp=2600, hall=0.4, peak=False); n("tbn", q, s(w + 4), 1.1, 0.42, hall=0.6, att=0.04, rel=0.5, shape=DOWN); n("cb", q - 12, s(w + 4), 1.3, 0.42, hall=0.5, att=0.05, rel=0.5, shape=DOWN)
nell(A(79, 26), 30, 0.32, 4); F.strings([40, 47, 52, 54], s(A(79, 90)), 1.0, 0.30, UP, att=0.4, rel=0.06)
# nothing happens
hum(A(80), A(81), -21, 0.7, 900); F.bed("2118", s(A(80, 40)), s(A(80, 150)), -15, off=3, lp=2600, fi=0.3, fo=0.6, speed=1.05); F.pad([52, 59, 64], A(80, 130), A(80, 262), 0.17, att=0.8, rel=0.8); nell(A(80, 150), 32, 0.30, 7, "vc")
n("vc", 41, s(A(80, 300)), 1.8, 0.28, hall=0.6, att=0.5, rel=0.6, shape=SWELL)
F.clock(A(81, 8), A(81, 60), 0.16, 26, 52); F.shot("2358", s(A(81, 52)), -8, off=0.15, d=2.6, lp=1900, hall=0.6, speed=0.55, peak=False); F.shot("0303", s(A(81, 60)), -13, off=0.3, d=2.4, lp=1700, hall=0.6, speed=0.6, peak=False)
# behind the wall: only air, then one low note for each word
wind(A(82), B(82), -21, 30, 1200)
for w, q in ((89, 41), (144, 40), (204, 39)):
    n("vc", q, s(A(82, w)), 1.6, 0.34, hall=0.65, att=0.15, rel=0.7, shape=DOWN); n("pno", q, s(A(82, w)), 2.2, 0.24, hall=0.65, rel=1.6, human=0)
F.shot("0359", s(A(82, 120)), -25, off=0.4, d=0.6, lp=2000, hall=0.6, speed=0.8, peak=False)
F.pad([40, 47, 55, 59], A(83, 6), A(83, 130), 0.17, att=0.9, rel=0.6); city(A(83, 135), B(83), 0.13, 20, 43, bass=False); moth(A(83, 108), 0.20); F.pad([43, 50, 59], A(83, 135), B(83), 0.13, att=0.8, rel=0.7); hum(A(83), B(84), -20, 0.8, 1200)
n("vc", 52, s(A(84, 30)), 1.8, 0.30, hall=0.6, att=0.3, rel=0.7, shape=SWELL); F.pad([40, 47, 54], A(84, 4), B(84), 0.15, att=0.7, rel=0.4)
F.pad([40, 41, 52], A(85, 6), A(85, 340), 0.22, att=1.0, rel=0.1, trem=True, shape=UP); F.clock(A(85, 100), A(85, 340), 0.18, 20, 52); F.bed("2118", s(A(85, 60)), s(A(85, 350)), -18, off=6, lp=700, fi=0.8, fo=0.1, speed=0.6); n("tbn", 41, s(A(85, 204)), 1.6, 0.36, hall=0.65, att=0.3, rel=0.4, shape=SWELL); F.low(A(85, 345), 40, 1.4, 0.5)
puppets(A(86, 20), A(86, 390), 21, 40, 0.27); F.pad([52, 55, 59], A(86, 225), A(86, 350), 0.13, att=0.8, rel=0.5); n("clS", 76, s(A(86, 433)), 0.2, 0.36, hall=0.5, rel=0.15, human=0); n("bsnS", 52, s(A(86, 451)), 0.2, 0.36, hall=0.5, rel=0.15, human=0)
F.pad([38, 45, 50, 53], A(87, 6), A(87, 104), 0.28, att=0.5, rel=0.1, trem=True, shape=UP); F.low(A(87, 106), 38, 1.8, 0.68)
tunnel(A(88), False, -17); hum(A(88), B(89), -20, 0.75, 1000); F.pad([52, 59, 66], A(88, 14), B(88), 0.16, att=1.0, rel=0.9); moth(A(88, 24), 0.24, 14); n("vln", 83, s(A(88, 140)), 2.2, 0.18, hall=0.8, att=0.6, rel=1.0, shape=SWELL); n("vln", 78, s(A(88, 229)), 1.6, 0.18, hall=0.8, att=0.4, rel=1.0, shape=SWELL)
F.pad([45, 52, 60], A(89, 8), B(89), 0.17, att=0.8, rel=0.7); nell(A(89, 90), 36, 0.30, 5)

# ═══ S08 the truth ═══════════════════════════════════════════════════════════
F.pad([40, 47, 54], A(90, 8), B(90), 0.17, att=1.0, rel=0.8); n("vc", 52, s(A(90, 144)), 1.6, 0.30, hall=0.6, att=0.3, rel=0.5, shape=SWELL); n("vc", 47, s(A(90, 224)), 2.2, 0.32, hall=0.6, att=0.3, rel=0.7, shape=SWELL); steps(A(90, 130), A(90, 320), 36, -23); hum(A(90), B(91), -23, 0.75, 900)
n("pno", 64, s(A(91, 10)), 2.4, 0.22, hall=0.65, rel=1.8, human=0); F.pad([45, 52, 57], A(91, 60), A(91, 190), 0.17, att=0.7, rel=0.5); F.pad([44, 51, 56], A(91, 196), A(91, 330), 0.18, att=0.6, rel=0.5); F.pad([40, 47, 53], A(91, 336), B(91), 0.20, att=0.6, rel=0.6, trem=True)
puppets(A(92, 8), A(92, 90), 24, 40, 0.20, False); F.shot("0359", s(A(92, 60)), -22, off=0.3, d=0.7, lp=2600, hall=0.4, peak=False); F.climb(A(92, 60), A(92, 146), 40, 9, 0.22)
F.shot("3061", s(28946), -5, d=0.8, lp=2600, hall=0.5, speed=0.7); F.shot("0134", s(28946), -14, d=0.5, lp=4200, hall=0.4); F.low(28947, 40, 2.0, 0.6); F.bed("0467", s(28950), s(A(97, 40)), -21, off=0.3, lp=900, fi=0.3, fo=1.4, speed=0.75)
F.pad([40, 47, 52, 56], A(93, 40), B(93), 0.24, att=1.0, rel=0.5); c("horn", [52, 56, 59], s(A(93, 120)), 2.6, 0.42, hall=0.7, att=0.5, rel=0.8, shape=SWELL, voices=2); F.clock(A(93, 40), A(94, 20), 0.22, 15, 52)
for w, q in ((A(94, 34), 40), (A(94, 123), 45)):
    F.shot("3062", s(w + 4), -8, d=0.4, hp=200, lp=3600, hall=0.4, speed=0.65); F.shot("1092", s(w + 14), -15, d=0.6, lp=1700, hall=0.5, speed=0.8); F.low(w + 6, q, 1.1, 0.54)
F.pad([40, 47, 55], A(95, 6), A(95, 230), 0.18, att=0.9, rel=0.5, trem=True); nell(A(95, 24), 40, 0.30, 4); n("vlaT", 57, s(A(95, 169)), 1.4, 0.22, hall=0.6, att=0.4, rel=0.3, shape=SWELL); n("vlaT", 58, s(A(95, 256)), 1.6, 0.22, hall=0.6, att=0.4, rel=0.3, shape=SWELL)
F.pad([45, 52, 57, 61], A(95, 342), A(95, 466), 0.19, att=0.6, rel=0.4); F.bed("0243", s(A(95, 440)), s(A(96, 60)), -12, off=0.5, lp=420, fi=0.5, fo=0.2)
n("vln", 76, s(A(95, 476)), 1.2, 0.16, hall=0.8, att=0.5, rel=0.4, shape=SWELL)
F.shot("3062", s(A(96, 40)), -12, d=0.35, hp=300, lp=4600, hall=0.4); F.strings([40, 47, 52, 59, 64, 68], s(A(96, 50)), 3.0, 0.38, SWELL, att=0.6, rel=1.0); nell(A(96, 56), 32, 0.40, 4, "vln", 24, 0.7); c("horn", [52, 59, 64], s(A(96, 134)), 1.8, 0.42, hall=0.75, att=0.4, rel=0.9, shape=SWELL, voices=2)
moth(A(97, 31), 0.32, 12); F.pad([40, 47, 56, 64], A(97, 20), A(97, 230), 0.18, att=1.0, rel=0.6); hum(A(97), B(97, 0), -20, 0.8, 1200); n("cl", 71, s(A(97, 127)), 1.0, 0.26, hall=0.6, att=0.15, rel=0.5, shape=SWELL)
n("glock", 88, s(A(97, 288)), 2.2, 0.26, hall=0.85, rel=1.8, human=0); F.pad([40, 47, 53], A(97, 330), A(97, 462), 0.22, att=0.6, rel=0.15, trem=True, shape=UP); n("vc", 41, s(A(97, 383)), 1.4, 0.32, hall=0.6, att=0.3, rel=0.3, shape=SWELL)
tunnel(A(98, 4), True, -13); puppets(A(98, 10), A(98, 118), 21, 43, 0.24, True, False); wind(A(98, 20), B(99), -22, 14, 2200); die(A(98, 135), A(98, 250), A(98, 286), "disaster"); F.shot("1022", s(A(99, 26)), -12, off=0.2, d=1.4, lp=2600, hall=0.5, peak=False); gulls(A(99, 16), A(99, 330), -19, 9)
n("bsn", 50, s(A(99, 34)), 0.9, 0.34, hall=0.5, att=0.08, rel=0.4, shape=DOWN); F.pad([38, 45, 50], A(99, 96), A(99, 300), 0.20, att=0.8, rel=0.5); F.low(A(99, 251), 38, 1.4, 0.44)
F.run(A(99, 320), A(100, 90), 43, 0.18, 0.30, 7); F.strings([43, 50, 55, 59, 62, 67], s(A(100, 30)), 4.0, 0.36, SWELL, att=0.8, rel=1.0); city(A(100, 60), A(100, 300), 0.18, 14, 43); sea(A(99, 330), A(101, 420), -20, 50); gulls(A(100, 60), A(100, 330), -22, 20); F.shot("3507", s(A(100, 130)), -17, off=0.3, d=3.2, lp=1600, hall=0.6, fo=1.0, peak=False)
F.pad([45, 52, 57, 64], A(100, 318), B(100), 0.18, att=1.0, rel=0.9); n("fl", 76, s(A(100, 340)), 1.6, 0.24, hall=0.7, att=0.2, rel=0.8, shape=SWELL)
F.pad([40, 47, 55], A(101, 20), A(101, 140), 0.18, att=0.8, rel=0.3); F.low(A(101, 142), 40, 0.9, 0.36, False); F.low(A(101, 226), 41, 0.9, 0.36, False); F.shot("0572", s(A(101, 150)), -20, d=0.8, lp=2600, hall=0.5, speed=0.7, peak=False); F.shot("0572", s(A(101, 234)), -20, d=0.8, lp=2600, hall=0.5, speed=0.7, peak=False)
F.strings([40, 47, 52, 59, 64, 68], s(A(101, 262)), 4.0, 0.36, SWELL, att=0.8, rel=1.0); promise(A(101, 376), 34, 0.28, 4); c("horn", [52, 56, 59, 64], s(A(101, 440)), 1.6, 0.46, hall=0.75, att=0.35, rel=0.7, shape=SWELL, voices=2); moth(A(101, 455), 0.28, 10)
tunnel(A(102, 4), True, -15); F.pad([40, 47, 52], A(102, 20), A(102, 190), 0.20, att=0.8, rel=0.2); F.clock(A(102, 47), A(102, 200), 0.22, 15, 52); F.bed("0243", s(A(102, 60)), s(A(102, 240)), -13, off=0.5, lp=420, fi=0.4, fo=0.3); n("vlnT", 76, s(A(102, 165)), 0.7, 0.2, hall=0.6, att=0.3, rel=0.05, shape=UP); hum(A(102), B(102), -22, 0.75, 1000); n("pno", 64, s(A(102, 262)), 2.0, 0.22, hall=0.65, rel=1.6, human=0)
F.shot("1802", s(A(103, 5)), -18, d=1.6, lp=2600, hall=0.6, speed=0.8, peak=True); F.pad([52, 59, 64], A(103, 14), B(103), 0.15, att=1.0, rel=0.8); promise(A(103, 95), 40, 0.24, 8); hum(A(103, 10), B(103), -22, 0.75, 900)
sea(A(104, 0), A(105, 60), -23, 22); nell(A(104, 30), 38, 0.34, 7); F.strings([40, 52, 59, 64], s(A(104, 170)), 3.4, 0.24, SWELL, att=0.9, rel=0.9); steps(A(104, 60), A(104, 300), 43, -26); moth(A(104, 310), 0.24, 14); F.strings([40, 47, 56, 64, 71], s(A(104, 350)), 3.0, 0.28, SWELL, att=0.6, rel=1.2); wind(A(104, 330), A(105, 60), -23, 5, 1800)
puppets(A(105, 10), A(105, 90), 27, 40, 0.18, False); F.pad([40, 47], A(105, 60), A(105, 240), 0.14, att=0.8, rel=0.8); steps(A(105, 90), A(105, 135), 34, -21); F.shot("0627", s(A(105, 191)), -17, d=0.4, lp=2600, hall=0.25); F.shot("0026", s(33822), -14, d=0.3, lp=4200, hall=0.25)
n("pno", 52, s(A(106, 10)), 3.0, 0.22, hall=0.7, rel=2.4, human=0); n("pno", 64, s(A(106, 119)), 2.4, 0.20, hall=0.7, rel=2.0, human=0)
# now there are two
F.shot("0026", s(34092), -15, d=0.3, lp=4600, hall=0.3); moth(34093, 0.32, 10); moth(34130, 0.24, 10, -12); hum(34092, 34288, -15, 0.8, 1500)
wings(34110, -18, 1.0); F.shot("3061", s(34288), -14, d=0.5, lp=1500, hall=0.6, speed=0.7)

F.finish("moth", check=[(s(A(8, 10)), s(A(8, 200)), "G major"), (s(one + 80), s(one + 200), "E major")], level=-9.4, fxlevel=5.0, fxunder=4.0)
