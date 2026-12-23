"""Norhaven (video 10): the whole soundtrack in one piece, global frames. Recorded orchestra, recorded effects, voice first.
JUNIPER = a soft tram bell (glockenspiel and harp, A and E). LEDGER = plucked strings and a coin. CINDER = the hum of a lamp and one cello.
THE LAMP THEME = D F# A E: first scratched out alone on day 17, broken in the storm, and whole at last on day 100.
Silence belongs to the story: after shot 5, after Cinder's last light, and in the black on day 100, where only the sea is left."""
import re
from mercy import DOWN, FLAT, SOFT, SWELL, UP, Mercy

SH = {int(a): (int(b), int(c)) for a, b, c in re.findall(r"^  (\d+): \{ a: (\d+), b: (\d+)", open("src/videos/norhaven/cues.ts", encoding="utf8").read(), re.M)}
A = lambda n, w=0: SH[n][0] + w
B = lambda n, w=0: SH[n][1] + w
F = Mercy(0, 42890, seed=10)
s, n, c = F.s, F.n, F.c


_shot, _bed = F.shot, F.bed
STORM = (s(A(53)), s(B(69)))


# places where an effect came closer than 12 dB to a spoken word (measured): a little softer
TRIM = [(25, 25, 3), (33, 33, 4), (54, 56, 3), (62, 64, 2), (95, 95, 6), (100, 101, 6)]
trim = lambda t: next((d for a, b, d in TRIM if s(A(a)) <= t < s(B(b))), 0)


def quiet_shot(name, t, g, **k):
    """small sounds of the calm chapters are lifted so that they can be heard; the storm is already loud"""
    calm = not STORM[0] <= t < STORM[1]
    _shot(name, t, (min(g + 9, max(g, -4)) if calm and g > -40 else g - 1) - trim(t), **k)


def quiet_bed(name, t0, t1, g, **k):
    calm = not STORM[0] - 1 <= t0 < STORM[1]
    _bed(name, t0, t1, (g + 9 if calm else g - 2) - trim(t0), **k)


F.shot, F.bed = quiet_shot, quiet_bed


def bell(f, v=0.26):
    """Juniper"""
    n("glock", 81, s(f), 1.8, v * 0.7, hall=0.7, rel=1.4, human=0); n("glock", 88, s(f + 9), 2.2, v * 0.6, hall=0.75, rel=1.7, human=0); n("harp", 69, s(f), 1.6, v, hall=0.6, rel=1.2, human=0)


def coin(f, g=-13, pl=True):
    """Ledger"""
    F.shot("0339", s(f), g, d=1.0, hp=700, pan=0.12, hall=0.3)
    if pl:
        for k, q in enumerate((69, 73, 76)):
            n("vlaP" if q < 72 else "vlnP", q, s(f + 4 * k), 0.3, 0.32, hall=0.4, rel=0.25, human=0)


def hum(a, b, g=-19, sp=0.8):
    """Cinder"""
    F.bed("2118", s(a), s(b), g, off=1.0, lp=1300, fi=0.5, fo=0.7, hall=0.15, speed=sp)


def lamp(f, step=30, v=0.34, ins="vc", up=0, n_=4, hall=0.55):
    """the lamp theme: D F# A E, and home to D"""
    for i, q in enumerate((50, 54, 57, 64, 62)[:n_]):
        n(ins, q + up, s(f + i * step), step / 60 * (2.2 if i >= n_ - 1 else 1.15), v, hall=hall, att=0.10, rel=0.6, shape=SWELL)


def pulse(a, b, v=0.20, step=15, root=50, pat=(0, 7, 12, 7, 9, 4, 7, 2), ins="harp", bass=True):
    """the city ticking over: light, curious, never in a hurry"""
    f, i = a, 0
    while f < b - 4:
        n(ins, root + 12 + pat[i % len(pat)], s(f), 0.5, v * (1.15 if i % 4 == 0 else 0.85), hall=0.45, rel=0.4, human=0.004)
        if bass and i % 8 == 0:
            n("vcP", root + (0 if i % 16 == 0 else 5), s(f), 0.7, v + 0.08, hall=0.4, rel=0.5, human=0.004)
        f, i = f + step, i + 1


def walk(a, b, step=22, root=43, v=0.30):
    """comic walking bass with a clarinet answering"""
    f, i, ln = a, 0, (0, 4, 7, 9, 10, 9, 7, 4)
    while f < b - 4:
        n("cbP" if i % 2 == 0 else "vcP", root + ln[i % 8] - (12 if i % 2 == 0 and root + ln[i % 8] - 12 >= 28 else 0), s(f), 0.4, v, hall=0.35, rel=0.3, human=0.004)
        if i % 4 == 2:
            n("clS", root + 24 + ln[(i + 3) % 8], s(f + step / 2), 0.16, v, hall=0.4, rel=0.15, human=0.004); n("bsnS", root + 12 + ln[(i + 5) % 8], s(f + step), 0.16, v * 0.9, hall=0.4, rel=0.15, human=0.004)
        f, i = f + step, i + 1


def steps(a, b, step, g=-20, pan=0.0):
    f, i = a, 0
    while f < b:
        F.shot("2905", s(f), g, d=0.35, lp=3800, pan=pan, hall=0.3, speed=0.9 + 0.12 * (i % 3), peak=False); F.shot("3062", s(f + 3), g - 4, d=0.12, lp=1400, pan=pan, hall=0.3, peak=False)
        f, i = f + step, i + 1


def tram(a, b, g=-15, pan=0.0):
    F.bed("3525", s(a), s(b), g, off=8.0, lp=3600, fi=0.5, fo=0.6, pan=pan, hall=0.12)


def doors(f, g=-13):
    F.shot("1125", s(f), g, off=0.4, d=1.0, lp=4200, hall=0.25, speed=1.7, peak=False); bell(f - 16, 0.18)


def thunder(f, g=-6, d=4.5, off=0.6):
    F.shot("3116", s(f), g, off=off, d=d, lp=2200, hall=0.45, peak=False)


def wave(f, g=-8, d=5.0):
    F.shot("2570", s(f), g, off=12, d=d, lp=4800, hall=0.25, fo=1.4, peak=False)


# ═══ S01 the email ═══════════════════════════════════════════════════════════
F.pad([38, 45, 57, 64], 0, A(1, 190), 0.24, att=0.25, rel=0.6, shape=SWELL)
n("pno", 38, s(4), 3.4, 0.46, hall=0.6, rel=2.0, human=0); n("glock", 93, s(4), 2.6, 0.24, hall=0.85, rel=2.0, human=0)
F.run(A(1, 96), A(1, 326), 38, 0.18, 0.30, 7)
F.swell(s(A(1, 236)), 1.5, -2)
c("horn", [50, 57, 62], s(A(1, 214)), 1.9, 0.52, hall=0.7, att=0.35, rel=0.5, shape=UP, voices=2)
F.low(A(2), 38, 2.4, 0.62)
F.clock(A(2), B(2), 0.30, 9, 62)
F.pad([38, 45, 50, 57], A(2), B(2), 0.28, att=0.2, rel=0.2, trem=True, shape=UP)
for k, f in enumerate((A(3), A(4), A(5))):
    F.hit(s(f), 0.55 + 0.06 * k, -2, 38 + k * 3); F.clock(f, SH[3 + k][1] if k < 2 else A(5, 116), 0.32 + 0.03 * k, 8 - k, 62 + 3 * k)
bell(A(3, 12), 0.34)
n("vc", 50, s(A(4, 4)), 0.9, 0.42, hall=0.5, att=0.1, rel=0.3, shape=SWELL); n("vc", 57, s(A(4, 62)), 0.8, 0.46, hall=0.5, att=0.04, rel=0.3, shape=DOWN)
F.run(A(5), A(5, 118), 41, 0.30, 0.34, 5)
c("tbn", [41, 48, 53], s(A(5, 40)), 1.3, 0.52, hall=0.6, att=0.5, rel=0.08, shape=UP, voices=2)
# day one: nothing yet
F.pad([50, 57, 64], A(6, 20), B(6), 0.15, att=1.8, rel=1.0)
for f, q in ((A(6, 30), 62), (A(6, 137), 69), (A(6, 230), 66), (A(6, 330), 64), (A(6, 410), 57)):
    n("pno", q, s(f), 2.8, 0.26, hall=0.75, rel=2.2, human=0)
F.pad([43, 50, 59, 66], A(7, 6), A(7, 262), 0.20, att=1.0, rel=0.8, shape=SWELL); F.pad([45, 52, 57, 64], A(7, 262), B(7), 0.22, att=1.0, rel=0.7, shape=UP)
lamp(A(7, 455), 34, 0.30, "vc")
F.swell(s(B(7)), 1.7, -4)

# ═══ S02 the rules ═══════════════════════════════════════════════════════════
F.hit(s(A(8, 4)), 0.4, -5, 38)
F.strings([38, 45, 50, 57, 62, 66, 69], s(A(8, 4)), 4.6, 0.34, SWELL, att=0.8, rel=0.9)
F.run(A(8, 96), A(8, 330), 38, 0.18, 0.26, 7)
F.climb(A(8, 96), A(8, 330), 50, 26, 0.28)
c("horn", [57, 62, 66, 69], s(A(8, 300)), 3.2, 0.50, hall=0.7, att=0.3, rel=1.0, shape=SWELL, voices=2)
F.strings([38, 50, 57, 62, 66, 74], s(A(8, 330)), 3.2, 0.42, SWELL, att=0.3, rel=1.0)
F.pad([43, 50, 59], A(9), B(9), 0.17, att=0.8, rel=0.6)
for k, q in enumerate((74, 71, 69, 66, 62)):
    n("harp", q, s(A(9, 14) + k * 50), 1.6, 0.24, hall=0.65, rel=1.2, human=0.005)
pulse(A(10), B(10), 0.20, 15, 50)
for k, (w, q) in enumerate(((255, 62), (288, 66), (316, 69))):
    F.c("vlnP", [q, q + 12], s(A(10, w)), 0.5, 0.42, hall=0.5, rel=0.4)
    n("glock", q + 24, s(A(10, w)), 1.4, 0.24, hall=0.7, rel=1.1, human=0)
F.ticks(A(10, 255), A(10, 344), 60, 0.10, 4)
F.pad([38, 45, 52, 57], A(11), B(11), 0.22, att=1.0, rel=0.6, trem=False, shape=UP); F.clock(A(11, 130), B(11, -20), 0.20, 18, 50)
n("vlnT", 74, s(A(11, 330)), 2.2, 0.20, hall=0.7, att=0.6, rel=0.5, shape=SWELL)
bell(A(12, 26), 0.32); pulse(A(12), A(12, 176), 0.18, 15, 50)
walk(A(12, 180), A(12, 298), 20, 43, 0.32); coin(A(12, 200), -14)
lamp(A(12, 306), 32, 0.32, "vc")
pulse(A(13), A(13, 380), 0.16, 20, 47, (0, 3, 7, 10, 7, 3, 5, 2)); F.pad([47, 54, 59, 62], A(13, 40), B(13), 0.18, att=1.2, rel=0.8)
F.pad([45, 52, 59], A(14), B(14, -20), 0.16, att=0.6, rel=0.8, shape=SWELL)
for w, q in ((112, 81), (208, 78)):
    n("glock", q, s(A(14, w)), 2.4, 0.22, hall=0.85, rel=2.0, human=0); n("pno", q - 12, s(A(14, w)), 2.4, 0.26, hall=0.7, rel=1.8, human=0)
F.fall(A(14, 262), A(14, 360), 93, 20, 0.14)
walk(A(15, 40), A(15, 296), 24, 43, 0.24); n("harp", 81, s(A(15, 300)), 1.0, 0.30, hall=0.6, rel=0.8, human=0)
F.clock(A(16, 30), A(16, 130), 0.24, 15, 57)
for i in range(26):
    n("harp", [69, 68, 69, 72][i % 4], s(A(16, 130) + i * 9), 0.2, 0.22 + 0.004 * i, hall=0.4, rel=0.14, human=0.002)
for i in range(12):
    n("glock", 74 + (0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24, 26)[i], s(A(16, 434) + i * 6), 1.0, 0.16, hall=0.7, rel=0.8, human=0)
F.pad([38, 45, 54], A(16, 430), B(16), 0.20, att=0.6, rel=0.6)
F.pad([43, 50, 55, 59], A(17), B(17), 0.21, att=1.0, rel=1.0, shape=SWELL)
F.cello([(A(17, 90), 62, 70), (A(17, 170), 59, 60), (A(17, 236), 57, 80), (A(17, 340), 55, 60), (A(17, 406), 57, 60), (A(17, 500), 62, 90)], 0.34)

# ═══ S03 nothing happens ═════════════════════════════════════════════════════
n("pno", 50, s(A(18, 4)), 3.0, 0.3, hall=0.7, rel=2.2, human=0); n("clS", 74, s(A(18, 200)), 0.2, 0.34, hall=0.5, rel=0.2, human=0); n("bsnS", 50, s(A(18, 250)), 0.2, 0.36, hall=0.5, rel=0.2, human=0)
pulse(A(19, 20), A(19, 494), 0.13, 20, 55, (0, 7, 14, 7, 11, 7, 14, 4), "harp", False); F.pad([43, 55, 62], A(19), B(19), 0.13, att=1.0, rel=0.8)
for i in range(6):
    n("glock", 86 + (0, 2, 5, 7, 9, 12)[i], s(A(19, 300) + i * 9), 1.4, 0.15, hall=0.8, rel=1.2, human=0)
F.pad([52, 59, 64], A(20), A(20, 150), 0.15, att=0.8, rel=0.5)
for i in range(36):
    n("vlnP" if i % 3 else "vlaP", [74, 76, 79, 81, 79, 76][i % 6] - (12 if i % 3 == 0 else 0), s(A(20, 168) + i * 7.4), 0.12, 0.26, hall=0.35, rel=0.1, human=0.002)
F.pad([50, 57, 62], A(21), A(21, 200), 0.17, att=0.8, rel=0.6); bell(A(21, 150), 0.30)
walk(A(21, 210), A(21, 380), 22, 43, 0.22)
F.climb(A(21, 392), B(21), 50, 18, 0.30); F.pad([50, 57, 62, 66, 69], A(21, 396), B(21, 60), 0.30, att=0.7, rel=0.8, shape=UP); bell(A(21, 440), 0.40)
pulse(A(22), A(22, 262), 0.26, 13, 50); bell(A(22, 112), 0.26)
F.dice(A(22, 268), A(22, 346), "good")
pulse(A(23), B(24, -214), 0.28, 13, 50); F.strings([38, 50, 57, 62, 66], s(A(23, 20)), 5.2, 0.30, UP, att=0.8, rel=0.6); F.ticks(A(23, 60), A(23, 320), 80, 0.10, 9)
c("horn", [57, 62, 66], s(A(23, 230)), 1.8, 0.42, hall=0.7, att=0.3, rel=0.8, shape=SWELL, voices=2)
F.pad([43, 50, 59, 62], A(24, 210), B(24), 0.18, att=0.8, rel=0.8)
F.cello([(A(24, 262), 66, 60), (A(24, 330), 64, 60), (A(24, 396), 62, 60)], 0.30)
F.pad([43, 50, 55, 59], A(25), B(25), 0.20, att=0.8, rel=0.8, shape=SWELL); F.lullaby(A(25, 128), A(25, 400), 36, 0.20, -3, bass=(43, 50, 47, 45), full=True)
walk(A(26), B(27, -260), 21, 43, 0.32); coin(A(26, 116), -9); coin(A(27, 20), -14); coin(A(27, 127), -15, False)
walk(A(27, 288), B(27), 17, 45, 0.36); n("bsnS", 43, s(A(27, 500)), 0.3, 0.4, hall=0.45, rel=0.25, human=0)
F.dice(A(28, 74), A(28, 162), "good"); walk(A(28, 200), A(28, 306), 20, 43, 0.24)
F.strings([33, 45, 52, 57, 61, 64], s(A(28, 306)), 2.2, 0.32, UP, att=0.4, rel=0.6); F.ticks(A(28, 340), A(28, 410), 44, 0.12, 12)
F.pad([38, 50, 57], A(29), B(29), 0.17, att=1.0, rel=0.8); F.cello([(A(29, 20), 50, 70), (A(29, 100), 53, 60), (A(29, 170), 52, 60), (A(29, 230), 45, 70)], 0.32)
F.pad([45, 52], A(30), A(30, 180), 0.13, att=0.8, rel=0.8)
lamp(A(30, 196), 44, 0.36, "vc", 0, 5); lamp(A(30, 374), 26, 0.26, "pno", 12, 4, 0.75); F.pad([50, 57, 62, 66], A(30, 372), B(30, 30), 0.20, att=0.4, rel=0.9)
F.pad([38, 45, 50, 53], A(31), B(31), 0.20, att=1.0, rel=0.4, shape=UP); F.run(A(31, 106), B(31), 38, 0.12, 0.22, 8)
F.dice(A(32, 2), A(32, 76), "bad"); F.pad([38, 44, 50], A(32, 100), B(32), 0.24, att=0.6, rel=0.4, trem=True)
for i in range(4):
    F.low(A(33, 9) + i * 32, 45 - i * 2, 1.0, 0.44, drum=True)
F.cello([(A(33, 190), 53, 60), (A(33, 256), 50, 50), (A(33, 306), 49, 80)], 0.32)
F.pad([43, 50, 57, 62], A(34), B(34), 0.18, att=1.0, rel=0.8)
bell(A(34, 280), 0.30); coin(A(34, 374), -15); lamp(A(34, 476), 34, 0.30, "vc", 0, 3); n("vc", 51, s(A(34, 580)), 1.0, 0.30, hall=0.6, att=0.1, rel=0.6, shape=DOWN)

# ═══ S04 one printer ═════════════════════════════════════════════════════════
pulse(A(35), A(35, 312), 0.24, 14, 52, (0, 7, 12, 9, 7, 4, 5, 2)); F.pad([40, 52, 59, 64], A(35), A(35, 330), 0.20, att=0.9, rel=0.5)
for i, f in enumerate((A(35, 320), A(35, 344), A(35, 374), A(35, 412))):
    n("bsnS", 52 - i * 2, s(f), 0.3, 0.36, hall=0.4, rel=0.25, human=0)
F.pad([45, 52, 59], A(36), B(36), 0.18, att=1.0, rel=0.6); F.clock(A(36, 60), B(36), 0.20, 15, 57)
F.clock(A(37), B(37), 0.24, 13, 55); F.pad([43, 50, 58], A(37, 60), B(37), 0.20, att=0.8, rel=0.2, shape=UP)
F.run(A(38), A(38, 90), 43, 0.26, 0.24, 6); F.hit(s(A(38, 92)), 0.75, 0, 36); c("tbn", [36, 43, 48], s(A(38, 108)), 1.4, 0.46, hall=0.6, att=0.04, rel=0.8, shape=DOWN, voices=2)
walk(A(39, 20), A(39, 260), 26, 40, 0.28); F.clock(A(39, 330), A(39, 410), 0.22, 11, 58)
F.dice(A(39, 540), A(39, 624), "good")
F.pad([40, 47, 52, 55], A(40), B(40), 0.24, att=0.6, rel=0.5, trem=True); F.low(A(40, 196), 40, 1.6, 0.44); coin(A(40, 300), -14)
F.pad([45, 52, 60, 64], A(41), B(41), 0.18, att=1.0, rel=0.8); F.cello([(A(41, 20), 64, 70), (A(41, 100), 60, 70), (A(41, 196), 59, 60), (A(41, 262), 57, 80)], 0.32)
walk(A(42, 10), A(42, 210), 27, 45, 0.20); n("vlnP", 81, s(A(42, 214)), 0.3, 0.42, hall=0.5, rel=0.3, human=0); n("bsn", 45, s(A(42, 232)), 1.4, 0.30, hall=0.5, att=0.2, rel=0.4, shape=SWELL)
bell(A(43, 8), 0.30); F.pad([43, 50, 59, 62], A(43), B(43), 0.20, att=0.9, rel=0.6); pulse(A(43, 118), B(43), 0.16, 18, 55)
F.dice(A(44, 74), A(44, 158), "good"); F.pad([45, 52, 57], A(44, 226), A(44, 488), 0.18, att=0.8, rel=0.6)
F.cello([(A(44, 330), 57, 60), (A(44, 400), 59, 60)], 0.28); F.strings([38, 50, 57, 62, 66, 69], s(A(44, 494)), 2.4, 0.36, SWELL, att=0.3, rel=0.8); c("horn", [57, 62, 66], s(A(44, 506)), 1.8, 0.40, hall=0.7, att=0.2, rel=0.8, shape=SWELL, voices=2)
pulse(A(45), B(45), 0.30, 12, 50); F.climb(A(45, 84), A(45, 180), 50, 20, 0.28); F.strings([38, 50, 57, 62, 66, 74], s(A(45, 226)), 4.6, 0.40, SWELL, att=0.10, rel=1.0); F.hit(s(A(45, 226)), 0.35, -7, 38); c("horn", [57, 62, 66, 69], s(A(45, 292)), 3.2, 0.46, hall=0.7, att=0.3, rel=0.9, shape=SWELL, voices=2); F.ticks(A(45, 366), A(45, 480), 70, 0.12, 22)
F.pad([43, 50, 59], A(46), B(46), 0.17, att=0.6, rel=1.0); F.fall(A(46, 60), A(46, 176), 88, 14, 0.18); n("glock", 86, s(A(46, 178)), 2.0, 0.22, hall=0.8, rel=1.7, human=0)
F.pad([38, 45, 50], A(47), B(47), 0.18, att=1.2, rel=0.8); F.cello([(A(47, 40), 50, 80), (A(47, 150), 51, 60), (A(47, 260), 50, 60), (A(47, 330), 45, 90)], 0.32); n("vlnT", 69, s(A(47, 260)), 2.8, 0.14, hall=0.8, att=0.8, rel=0.7, shape=SWELL)
F.clock(A(48, 10), A(48, 262), 0.18, 20, 50); F.dice(A(48, 346), A(48, 436), "bad")
F.pad([38, 44, 50], A(49), A(49, 160), 0.22, att=0.4, rel=0.3, trem=True); F.hit(s(A(49, 98)), 0.5, -4, 38)
for i in range(4):
    F.low(A(49, 172) + i * 27, 44 - i * 2, 0.9, 0.42)
F.pad([43, 50, 55], A(50), B(51), 0.17, att=1.4, rel=1.0); F.cello([(A(50, 130), 62, 70), (A(50, 220), 59, 90)], 0.32); bell(A(50, 256), 0.14); n("vc", 57, s(A(51, 10)), 1.4, 0.26, hall=0.6, att=0.3, rel=0.6, shape=DOWN)
F.pad([45, 51, 57], A(52), B(52), 0.19, att=0.8, rel=0.6); n("pno", 50, s(A(52, 300)), 2.8, 0.30, hall=0.7, rel=2.0, human=0)

# ═══ S05 the storm ═══════════════════════════════════════════════════════════
F.low(A(53, 6), 38, 3.0, 0.62); F.run(A(53, 20), B(53), 38, 0.24, 0.32, 6); c("tbn", [38, 45, 50], s(A(53, 120)), 2.2, 0.54, hall=0.65, att=0.5, rel=0.3, shape=UP, voices=2); F.swell(s(A(53, 250)), 1.6, 0)
F.hit(s(A(54, 4)), 0.6, -2, 36); F.clock(A(54, 10), A(54, 96), 0.32, 8, 60); F.low(A(54, 96), 36, 2.4, 0.62); F.pad([36, 43, 48, 51], A(54, 100), B(54), 0.28, att=0.3, rel=0.4, trem=True, shape=UP)
F.pad([36, 43, 51, 55], A(55), B(55), 0.28, att=0.4, rel=0.4, trem=True); c("horn", [48, 55, 60], s(A(55, 160)), 2.4, 0.46, hall=0.7, att=0.5, rel=0.8, shape=SWELL, voices=2); F.low(A(55, 49), 36, 1.8, 0.5); F.low(A(55, 300), 34, 1.6, 0.46)
for i in range(8):
    n("pno", 62 - i, s(A(56, 6) + i * 12), 0.6, 0.34 - 0.02 * i, hall=0.6, rel=0.5, human=0)
lamp(A(57, 100), 40, 0.24, "vc", -1, 3, 0.7)
walk(A(58, 30), A(58, 226), 28, 36, 0.24); F.pad([36, 48, 55, 58], A(58), B(58), 0.20, att=1.0, rel=0.6); coin(A(58, 370), -12)
coin(A(59, 20), -14); F.dice(A(59, 158), A(59, 258), "good"); F.clock(A(59, 310), B(59), 0.18, 16, 55)
F.pad([36, 43, 51], A(60), B(60), 0.24, att=0.5, rel=0.5, trem=True)
for i in range(4):
    n("vc", 55 - i * 2, s(A(60, 143) + i * 24), 0.6, 0.36, hall=0.55, att=0.05, rel=0.4, shape=DOWN)
bell(A(61, 30), 0.26); pulse(A(61, 60), B(61), 0.22, 13, 48); F.pad([36, 48, 55, 60], A(61), B(61), 0.24, att=1.0, rel=0.3, shape=UP)
for k, w in enumerate((262, 294, 330)):
    c("vcP", [48 + 5 * k, 55 + 5 * k], s(A(61, w)), 0.4, 0.5, hall=0.4, rel=0.3)
F.dice(A(62, 62), A(62, 146), "good"); F.run(A(62, 228), B(62), 43, 0.24, 0.30, 7); F.strings([31, 43, 50, 55, 59, 62, 67], s(A(62, 300)), 3.0, 0.48, SWELL, att=0.5, rel=0.6); c("horn", [55, 59, 62, 67], s(A(62, 356)), 2.0, 0.55, hall=0.7, att=0.2, rel=0.6, shape=SWELL, voices=2)
F.pad([45, 52, 57], A(64), B(64), 0.16, att=1.0, rel=0.8); F.cello([(A(64, 60), 50, 80), (A(64, 200), 53, 60), (A(64, 300), 52, 60), (A(64, 390), 57, 80)], 0.30)
F.pad([45, 52, 59, 64], A(65, 20), B(65), 0.13, att=2.0, rel=0.5, shape=UP); n("pno", 57, s(A(65, 306)), 3.0, 0.24, hall=0.8, rel=2.4, human=0)
F.climb(A(66, 92), B(66, 20), 50, 26, 0.34); F.strings([38, 50, 57, 62, 66, 69, 74], s(A(66, 94)), 3.4, 0.46, SWELL, att=0.5, rel=0.9); bell(A(66, 90), 0.44)
F.pad([38, 45, 50, 57], A(67), B(67), 0.26, att=0.6, rel=0.4, shape=UP); lamp(A(67, 30), 40, 0.34, "horn", 0, 4, 0.7); F.clock(A(67, 200), B(67), 0.24, 14, 50)
for k, q in enumerate((62, 66, 69, 74, 78, 81, 86)):
    n("harp", q, s(A(68, 60) + k * 3), 2.2, 0.44, hall=0.7, rel=1.8, human=0); n("glock", min(q + 12, 98), s(A(68, 60) + k * 3), 2.0, 0.22, hall=0.85, rel=1.7, human=0)
F.strings([38, 50, 57, 62, 66, 69, 74], s(A(68, 62)), 2.2, 0.50, DOWN, att=0.06, rel=1.0); F.hit(s(A(68, 62)), 0.5, -4, 38)
F.pad([43, 50, 59, 62], A(69), A(69, 110), 0.24, att=0.2, rel=0.4); lamp(A(69, 104), 34, 0.42, "vln", 24, 5, 0.6); F.strings([38, 45, 50, 57, 62, 66, 69], s(A(69, 100)), 4.4, 0.44, UP, att=0.5, rel=0.3); c("horn", [57, 62, 66, 69], s(A(69, 186)), 3.0, 0.52, hall=0.7, att=0.4, rel=0.3, shape=UP, voices=2); F.swell(s(B(69)), 1.8, 0)
n("glock", 90, s(A(70, 44)), 2.6, 0.24, hall=0.85, rel=2.0, human=0); F.pad([38, 50, 57], A(70, 40), B(70, 40), 0.22, att=0.8, rel=1.2)
for i in range(12):
    n("harp", 62 + (0, 4, 7, 9, 12, 14, 16, 19, 21, 24, 26, 28)[i], s(A(70, 124) + i * 7), 1.6, 0.30, hall=0.6, rel=1.2, human=0)
lamp(A(70, 200), 26, 0.34, "horn", 0, 4, 0.7)

# ═══ S06 twelve days left ════════════════════════════════════════════════════
pulse(A(71), A(72, 230), 0.24, 14, 55, (0, 7, 12, 11, 7, 4, 9, 2)); F.pad([43, 55, 62, 66], A(71), B(71), 0.20, att=0.7, rel=0.6)
walk(A(72), A(72, 396), 20, 43, 0.30); coin(A(72, 262), -10); walk(A(72, 398), B(72), 13, 48, 0.36)
for i in range(4):
    n("fl", 91 - 0, s(A(72, 398) + i * 27.3), 0.16, 0.34, hall=0.5, att=0.02, rel=0.1, shape=DOWN); F.fall(A(72, 402) + i * 27.3, A(72, 420) + i * 27.3, 86, 7, 0.20)
n("clS", 67, s(A(73, 30)), 0.2, 0.3, hall=0.5, rel=0.2, human=0); pulse(A(73, 90), A(73, 470), 0.13, 20, 57, (0, 7, 14, 7, 11, 4, 9, 2), "harp", False); F.pad([45, 57, 64], A(73, 60), B(73), 0.14, att=1.2, rel=0.6)
F.fall(A(73, 494), A(73, 540), 93, 12, 0.24); n("bsnS", 45, s(A(73, 548)), 0.3, 0.32, hall=0.5, rel=0.3, human=0)
F.pad([47, 54, 59, 62], A(74), B(74), 0.18, att=1.0, rel=1.0, shape=SWELL); F.lullaby(A(74, 10), A(74, 240), 33, 0.22, -3, bass=(47, 54, 50, 52), full=False)
F.clock(A(75, 60), B(75), 0.15, 29, 55); F.pad([45, 52, 60], A(75), B(75), 0.15, att=0.9, rel=0.8)
F.pad([43, 50, 59, 66], A(76), B(76), 0.22, att=1.0, rel=1.0, shape=SWELL); lamp(A(76, 20), 36, 0.32, "vc", 0, 4); bell(A(76, 204), 0.28); F.lullaby(A(76, 250), A(76, 440), 36, 0.20, -3, bass=(43, 50, 47, 45), full=True)
F.low(A(77, 6), 38, 2.0, 0.40); F.pad([38, 45, 53, 57], A(77), B(77), 0.22, att=0.8, rel=0.8); F.cello([(A(77, 194), 62, 60), (A(77, 270), 60, 60), (A(77, 360), 57, 60), (A(77, 460), 53, 90)], 0.34); n("pno", 38, s(A(77, 462)), 3.0, 0.40, hall=0.7, rel=2.4, human=0)
F.pad([45, 57, 64], A(78), B(78), 0.15, att=1.0, rel=0.6)
for i in range(56):
    n("vlaP" if i % 4 else "vcP", [57, 64, 60, 64, 59, 64, 62, 64][i % 8], s(A(78, 60) + i * 7.4), 0.12, 0.17, hall=0.35, rel=0.1, human=0.003)
F.lullaby(A(79, 10), A(79, 236), 30, 0.26, 0, full=True); F.pad([41, 48, 57, 60], A(79), A(79, 296), 0.20, att=0.6, rel=0.05)
F.low(A(80, 4), 38, 1.8, 0.36); F.strings([38, 45, 50, 57, 62], s(A(80, 10)), 4.4, 0.28, SWELL, att=0.8, rel=0.8); F.clock(A(80, 82), B(80), 0.22, 15, 50)
F.pad([38, 44, 50, 56], A(81), B(81), 0.20, att=1.0, rel=0.4, trem=True, shape=UP); F.clock(A(81, 30), A(81, 170), 0.20, 14, 50); F.run(A(81, 180), B(81), 38, 0.12, 0.16, 8)
F.run(A(82), B(82), 38, 0.18, 0.30, 7); F.pad([38, 45, 50, 53], A(82), B(82), 0.24, att=0.6, rel=0.2, trem=True, shape=UP); c("tbn", [38, 45, 50], s(A(82, 300)), 2.6, 0.44, hall=0.6, att=1.0, rel=0.1, shape=UP, voices=2)
F.dice(A(83, 14), A(83, 100), "bad")
F.low(A(84, 4), 37, 2.6, 0.66); F.clock(A(84, 6), A(84, 118), 0.36, 9, 61); F.pad([37, 43, 49, 55], A(84), A(84, 120), 0.28, att=0.2, rel=0.2, trem=True); F.pad([38, 45, 53], A(84, 160), B(84), 0.18, att=1.2, rel=0.8)
F.pad([43, 50, 58], A(85), B(86), 0.19, att=0.8, rel=0.8); F.cello([(A(85, 100), 55, 70), (A(85, 200), 53, 60), (A(85, 280), 50, 70), (A(86, 80), 51, 60), (A(86, 160), 50, 70)], 0.32); bell(A(85, 121), 0.20)
F.pad([43, 50, 59, 62], A(87), B(87), 0.22, att=0.8, rel=1.0, shape=UP); F.climb(A(87, 82), A(87, 330), 55, 26, 0.24); bell(A(87, 60), 0.32); n("vln", 74, s(A(87, 210)), 3.2, 0.26, hall=0.75, att=0.8, rel=1.2, shape=SWELL)
F.dice(A(88, 182), A(88, 272), "good"); F.pad([43, 50, 57], A(88, 300), B(88), 0.16, att=1.0, rel=1.2); n("pno", 43, s(A(88, 566)), 3.0, 0.30, hall=0.75, rel=2.4, human=0)
for w in (88, 232):
    n("pno", 45, s(A(89, w)), 2.2, 0.26, hall=0.75, rel=1.8, human=0)
n("vln", 69, s(A(89, 10)), 4.0, 0.12, hall=0.8, att=1.0, rel=1.0, shape=SWELL)
F.climb(A(90, 40), A(90, 200), 57, 18, 0.22); F.pad([45, 52, 57, 61, 64], A(90, 90), B(90), 0.24, att=1.2, rel=0.8, shape=SWELL); lamp(A(90, 300), 36, 0.36, "horn", 0, 4, 0.7); n("glock", 88, s(A(90, 360)), 2.2, 0.22, hall=0.8, rel=1.8, human=0)
F.pad([38, 45, 54], A(91), B(91), 0.17, att=1.0, rel=1.0); lamp(A(91, 210), 40, 0.36, "vc", 0, 4); n("vc", 62, s(A(91, 372)), 1.8, 0.28, hall=0.65, att=0.3, rel=1.0, shape=DOWN)
pulse(A(92), B(92), 0.24, 14, 50); F.strings([38, 45, 50, 57, 62, 66], s(A(92, 10)), 8.4, 0.32, UP, att=1.2, rel=0.6); lamp(A(92, 60), 36, 0.36, "horn", 0, 5, 0.7); bell(A(92, 400), 0.34)
F.dice(A(93, 2), A(93, 90), "good"); F.pad([38, 45, 52, 57], A(93, 164), B(93), 0.22, att=1.0, rel=0.4, shape=UP); F.swell(s(B(93)), 1.8, -2)

# ═══ S07 day one hundred ═════════════════════════════════════════════════════
F.strings([38, 45, 50, 57], s(A(94, 6)), 3.2, 0.28, UP, att=0.6, rel=0.3); F.run(A(94, 110), A(94, 204), 38, 0.16, 0.24, 7)
F.hit(s(A(94, 206)), 0.6, -2, 38); F.strings([38, 50, 57, 62, 66, 69, 74], s(A(94, 206)), 3.6, 0.54, SWELL, att=0.10, rel=1.0); c("horn", [57, 62, 66, 69], s(A(94, 206)), 3.4, 0.60, hall=0.7, att=0.08, rel=1.0, shape=SWELL, voices=2); c("tbn", [38, 50, 57], s(A(94, 210)), 3.0, 0.42, hall=0.65, att=0.1, rel=0.9, shape=SWELL, voices=2)
F.pad([43, 50, 59, 62], A(95, 70), B(95), 0.22, att=1.0, rel=0.6); F.lullaby(A(95, 190), A(95, 330), 36, 0.22, -3, bass=(43, 50, 47, 45), full=True)
bell(A(96, 8), 0.44); F.pad([50, 57, 62, 66], A(96), B(96), 0.24, att=0.7, rel=0.6, shape=SWELL); F.climb(A(96, 110), A(96, 172), 50, 12, 0.24)
pulse(A(97), B(97), 0.30, 12, 50); F.strings([38, 50, 57, 62, 66, 69], s(A(97, 4)), 6.2, 0.38, SWELL, att=0.5, rel=0.8); lamp(A(97, 60), 34, 0.36, "vln", 24, 5, 0.6); c("horn", [57, 62, 66], s(A(97, 260)), 2.2, 0.42, hall=0.7, att=0.3, rel=0.8, shape=SWELL, voices=2)
walk(A(98, 20), A(98, 380), 22, 43, 0.24); F.pad([43, 50, 59], A(98), A(98, 390), 0.18, att=0.8, rel=0.4); F.fall(A(98, 398), A(98, 500), 93, 20, 0.28); F.strings([43, 55, 59, 62, 67], s(A(98, 398)), 2.0, 0.38, SWELL, att=0.1, rel=0.6)
F.pad([43, 50, 59, 66], A(99), B(99), 0.24, att=0.9, rel=1.4, shape=SWELL); F.lullaby(A(99, 40), A(99, 320), 38, 0.24, -3, bass=(43, 50, 47, 45), full=True)
# the lights go out: one low note for each
F.pad([38, 45, 53, 57], A(100), A(100, 420), 0.22, att=1.4, rel=1.2, shape=DOWN); F.cello([(A(100, 40), 62, 90), (A(100, 150), 60, 80), (A(100, 250), 57, 80)], 0.32); F.low(A(100, 300), 38, 2.4, 0.46); n("pno", 33, s(A(100, 421)), 3.4, 0.40, hall=0.75, rel=2.6, human=0)
F.pad([36, 43, 52], A(101, 6), A(101, 240), 0.18, att=0.8, rel=1.0, shape=DOWN); bell(A(101, 14), 0.20); n("pno", 31, s(A(101, 200)), 3.0, 0.34, hall=0.75, rel=2.4, human=0)
n("vc", 50, s(A(102, 14)), 1.4, 0.28, hall=0.65, att=0.3, rel=0.8, shape=DOWN); n("pno", 38, s(A(102, 117)), 2.0, 0.30, hall=0.75, rel=1.4, human=0)
# one lamp hums alone; the second brings the music; then the whole city
D = A(104)
n("harp", 62, s(D + 100), 2.4, 0.40, hall=0.7, rel=2.0, human=0); n("vc", 50, s(D + 100), 1.9, 0.34, hall=0.6, att=0.3, rel=0.8, shape=SWELL)
for i, q in enumerate((66, 69, 76, 74, 78, 81)):
    n("harp", q, s(D + 134 + i * 15), 1.8, 0.34, hall=0.65, rel=1.4, human=0)
F.strings([38, 50, 57, 62], s(D + 194), 1.8, 0.36, UP, att=0.5, rel=0.4); F.run(D + 194, D + 470, 38, 0.18, 0.34, 7); lamp(D + 200, 22, 0.44, "vln", 24, 4, 0.6); F.climb(D + 200, D + 300, 50, 20, 0.34)
F.swell(s(D + 290), 1.6, 1); F.hit(s(D + 292), 0.7, 0, 38)
F.strings([26, 38, 45, 50, 57, 62, 66, 69, 74, 78, 81], s(D + 292), 5.0, 0.62, SWELL, att=0.12, rel=1.4); c("horn", [57, 62, 66, 69], s(D + 292), 4.6, 0.66, hall=0.7, att=0.08, rel=1.3, shape=SWELL, voices=2); c("tbn", [38, 50, 57], s(D + 296), 4.2, 0.52, hall=0.65, att=0.10, rel=1.2, shape=SWELL, voices=2)
lamp(D + 300, 38, 0.58, "horn", 12, 5, 0.75); lamp(D + 300, 38, 0.52, "vln", 24, 5, 0.65); F.ticks(D + 292, D + 474, 200, 0.14, 33)
F.pad([38, 45, 50, 57, 66], A(105), B(105, 60), 0.24, att=0.6, rel=1.6, shape=DOWN); lamp(A(105, 60), 40, 0.32, "vc", 0, 4)

# ═══ S08 three answers ═══════════════════════════════════════════════════════
F.pad([43, 50, 59, 62], A(106), A(106, 310), 0.18, att=1.2, rel=0.8); pulse(A(106, 40), A(106, 310), 0.14, 22, 55, (0, 7, 14, 7, 11, 4, 9, 2), "harp", False)
bell(A(106, 316), 0.32); coin(A(106, 434), -13); lamp(A(106, 536), 32, 0.34, "vc", 0, 4); F.pad([38, 45, 54, 57], A(106, 310), B(106), 0.20, att=0.6, rel=0.8)
F.pad([45, 52, 59], A(107), B(107), 0.16, att=1.2, rel=0.8)
for f, q in ((A(107, 20), 69), (A(107, 154), 66), (A(107, 254), 64), (A(107, 380), 62)):
    n("pno", q, s(f), 2.8, 0.26, hall=0.78, rel=2.2, human=0)
F.pad([43, 50, 57], A(108), B(108), 0.15, att=0.8, rel=0.8); n("glock", 86, s(A(108, 140)), 2.2, 0.16, hall=0.85, rel=1.8, human=0)
F.pad([43, 50, 59, 66], A(109), B(109), 0.22, att=1.0, rel=1.0, shape=SWELL); bell(A(109, 116), 0.34); coin(A(109, 180), -12); lamp(A(109, 246), 28, 0.34, "vc", 0, 4)
F.lullaby(A(110, 60), A(110, 500), 44, 0.18, -3, bass=(43, 50, 47, 45), full=False); F.pad([43, 50, 59], A(110), B(110), 0.17, att=1.4, rel=1.0)
F.pad([38, 45, 50, 57, 62], A(111), A(111, 440), 0.22, att=1.0, rel=2.0, shape=SWELL); F.cello([(A(111, 100), 62, 70), (A(111, 176), 66, 70), (A(111, 256), 69, 80), (A(111, 340), 62, 130)], 0.34); bell(A(111, 352), 0.30); n("pno", 50, s(A(111, 420)), 4.0, 0.32, hall=0.8, rel=3.0, human=0); n("harp", 74, s(A(111, 424)), 3.0, 0.24, hall=0.8, rel=2.4, human=0)

# ── recorded effects: few, small, always under the voice ──────────────────────
F.bed("0126", s(0), s(A(1, 200)), -22, off=2, lp=1400, fi=0.1, fo=0.8, hall=0.3); F.shot("1802", s(A(1, 226)), -11, d=2.0, lp=2600, hall=0.4, speed=0.7); F.bed("0147", s(A(1, 220)), s(B(2)), -18, off=6, lp=2400, fi=0.8, fo=0.3)
F.shot("0467", s(A(2, 60)), -14, d=1.6, lp=1400, hall=0.4, speed=0.6, peak=False); F.shot("3061", s(A(2, 186)), -9, d=0.8, lp=3600, hall=0.4, peak=False)
F.shot("0359", s(A(3, 6)), -20, d=1.2, lp=2600, hall=0.5, peak=False); F.shot("0026", s(A(4, 60)), -9, d=0.6, lp=5000, hall=0.3, peak=False); hum(A(4, 60), B(4), -15)
F.bed("0467", s(A(5)), s(A(5, 118)), -10, off=0.5, lp=3400, fi=0.1, fo=0.02, speed=1.2); F.shot("0572", s(A(5, 92)), -9, d=0.5, lp=4000, hall=0.2, peak=False)
F.bed("0147", s(A(6)), s(B(7)), -23, off=20, lp=1800, fi=1.0, fo=1.0); F.shot("1787", s(A(6, 150)), -24, d=1.5, lp=3000, hall=0.3, peak=False); F.bed("2573", s(A(7)), s(B(7)), -27, off=6, lp=4200, fi=1.0, fo=1.0, hall=0.4); steps(A(7, 280), A(7, 330), 26, -23)
F.bed("0266", s(A(8)), s(A(8, 230)), -13, off=5, lp=5200, fi=0.4, fo=1.4); F.bed("2573", s(A(8, 40)), s(B(8)), -21, off=2, lp=5200, fi=0.8, fo=0.8, hall=0.3); F.shot("1796", s(A(8, 190)), -14, d=1.4, lp=2400, hall=0.4, speed=0.8)
for k in range(9):
    F.shot("3062", s(A(8, 150) + k * 19), -17, d=0.25, lp=1200, pan=-0.6 + 0.15 * k, hall=0.5, peak=False)
F.shot("1787", s(A(9, 200)), -20, d=1.6, lp=3600, hall=0.3, peak=False)
for k, w in enumerate((255, 288, 316)):
    F.shot("3061", s(A(10, w)), -13, d=0.7, lp=3000, pan=-0.4 + 0.4 * k, hall=0.5, peak=False)
for k in range(3):
    F.shot("2909", s(A(10, 354) + k * 12), -19, d=0.6, lp=4200, pan=-0.4 + 0.4 * k, hall=0.3, peak=False)
F.bed("0147", s(A(11, 60)), s(B(11)), -20, off=30, lp=2000, fi=1.0, fo=0.5); hum(A(11, 330), B(11), -17); F.shot("2118", s(A(11, 350)), -15, d=0.4, lp=4200, hall=0.3, peak=False)
F.shot("2909", s(A(12, 36)), -18, d=0.6, lp=4200, hall=0.3, peak=False); F.shot("2905", s(A(12, 200)), -20, d=0.4, lp=4200, hall=0.3, peak=False); hum(A(12, 330), B(12), -14); F.shot("0026", s(A(12, 330)), -13, d=0.5, lp=5000, hall=0.3, peak=False)
F.shot("0193", s(A(14, 268)), -26, off=1, d=1.8, hp=2600, hall=0.7, peak=False)
for f, d in ((A(16, 136), 3.2),):
    F.shot("0581", s(f), -13, d=1.5, lp=4600, hall=0.3, peak=False); F.shot("2697", s(f + 20), -17, d=d, lp=6000, hall=0.3, peak=False)
F.bed("2715", s(A(17)), s(B(17)), -22, off=10, lp=5200, fi=0.8, fo=0.8, hall=0.3); F.shot("1384", s(A(17, 40)), -17, off=0.5, d=3.0, lp=4200, hall=0.15, peak=False); F.shot("0627", s(A(17, 230)), -20, d=0.6, lp=4200, hall=0.2, peak=False)
F.bed("2715", s(A(18)), s(B(18)), -23, off=30, lp=4800, fi=0.6, fo=0.6, hall=0.4); F.bed("0007", s(A(18)), s(B(18)), -21, off=1, lp=5200, fi=0.3, fo=0.3, hall=0.4)
F.bed("0126", s(A(19)), s(B(20)), -26, off=6, lp=1200, fi=0.6, fo=0.6)
for k in range(24):
    F.shot("1742", s(A(20, 176) + k * 8.2), -19, d=0.12, lp=4200, pan=-0.2 + 0.4 * (k % 2), hall=0.2, peak=False)
F.bed("2715", s(A(21)), s(B(21)), -23, off=50, lp=4800, fi=0.8, fo=0.6); F.shot("0013", s(A(21, 398)), -9, d=1.6, lp=4200, hall=0.3, peak=False); F.shot("1787", s(A(21, 410)), -13, d=1.4, lp=3600, hall=0.3, peak=False); F.shot("3061", s(A(21, 424)), -13, d=0.7, lp=3000, hall=0.4, peak=False)
tram(A(22), B(23), -16)
F.shot("0581", s(A(22, 268)), -11, d=1.5, lp=4600, hall=0.2, peak=False)
for k in range(6):
    F.shot("3062", s(A(23, 40) + k * 46), -16, d=0.3, lp=2600, pan=0.4 - 0.15 * k, hall=0.5, peak=False)
F.shot("3538", s(A(24)), -14, d=1.8, lp=3600, hall=0.3, speed=0.9, peak=False); doors(A(24, 226)); doors(A(24, 398), -15); F.bed("2715", s(A(24)), s(B(25)), -24, off=20, lp=4800, fi=0.6, fo=0.6); F.shot("3539", s(A(25, 40)), -17, d=6.0, lp=2600, pan=0.3, hall=0.3, peak=False)
F.shot("1771", s(A(26, 114)), -9, d=0.8, lp=3400, hall=0.45, speed=1.3, peak=False); F.shot("0193", s(A(27, 60)), -18, d=1.6, hp=600, hall=0.3, peak=False); steps(A(27, 332), A(27, 404), 12, -17); F.shot("2697", s(A(28, 74)), -12, d=1.6, lp=7000, hall=0.3, peak=False); F.shot("0193", s(A(28, 252)), -16, d=1.4, hp=600, hall=0.3, peak=False)
F.bed("0147", s(A(29)), s(B(31)), -23, off=50, lp=1500, fi=1.0, fo=0.8); steps(A(29), B(29), 32.4, -15); hum(A(29), B(31), -22)
F.shot("2118", s(A(30, 60)), -15, d=1.4, lp=3000, hall=0.3, peak=False)
for k in range(9):
    F.shot("3233", s(A(30, 198) + k * 24), -11, off=0.3 + 0.35 * k, d=0.35, lp=5200, hp=500, hall=0.25, peak=False)
F.shot("0026", s(A(30, 372)), -11, d=0.5, lp=5000, hall=0.3, peak=False); hum(A(30, 372), B(30), -13); F.shot("3062", s(A(31, 104)), -8, d=0.5, lp=2600, hall=0.35, peak=False); F.bed("0467", s(A(31, 106)), s(B(31)), -14, off=0.6, lp=1800, fi=0.1, fo=0.3)
F.shot("0581", s(A(32, 2)), -11, d=1.5, lp=4600, hall=0.25, peak=False); F.shot("0134", s(A(32, 172)), -6, d=0.9, lp=5200, hall=0.4, peak=False); F.shot("1092", s(A(32, 176)), -8, d=0.8, lp=3000, hall=0.45, peak=False)
for k in range(4):
    F.shot("3061", s(A(33, 9) + k * 32), -11, d=0.8, lp=2200, pan=-0.5 + 0.25 * k, hall=0.55, speed=0.8, peak=False)
F.bed("3002", s(A(35)), s(B(35)), -25, off=3, lp=6000, fi=0.6, fo=0.4, hall=0.3); F.bed("2715", s(A(35)), s(B(35)), -23, off=70, lp=5000, fi=0.6, fo=0.4)
for k in range(5):
    F.shot("2909", s(A(35, 20) + k * 54), -18, d=0.6, lp=4200, pan=-0.4 + 0.2 * k, hall=0.2, peak=False)
F.shot("0305", s(A(35, 330)), -10, off=0.1, d=1.4, lp=3600, hall=0.25, speed=1.4, peak=False)
F.bed("0126", s(A(36)), s(B(36)), -14, off=3, lp=1800, fi=0.5, fo=0.4, hall=0.4)
for k in range(12):
    F.shot("2909", s(A(36, 10) + k * 32), -17, d=0.55, lp=5000, pan=-0.2 + 0.4 * (k % 2), hall=0.45, speed=0.9 + 0.1 * (k % 3), peak=False)
steps(A(37), B(37), 25, -18, -0.3); steps(A(37, 12), B(37), 25, -18, 0.3); steps(A(38), A(38, 62), 10, -15); F.shot("2474", s(A(38, 66)), -9, d=0.5, lp=4000, hall=0.3, peak=False); F.shot("1776", s(A(38, 92)), -3, d=1.6, lp=2200, hall=0.5, speed=0.7, peak=False); F.shot("3061", s(A(38, 106)), -9, d=0.7, lp=3600, hall=0.4, peak=False)
F.shot("0581", s(A(39, 556)), -10, d=1.5, lp=5200, hall=0.3, peak=False); F.shot("1771", s(A(39, 610)), -17, d=0.6, lp=4200, hall=0.4, speed=1.5, peak=False)
F.bed("0147", s(A(41)), s(B(41)), -24, off=10, lp=1600, fi=0.8, fo=0.6)
for k in range(8):
    F.shot("1742", s(A(41, 24) + k * 34), -21, d=0.12, lp=4200, hall=0.3, peak=False)
F.shot("0339", s(A(42, 212)), -11, d=0.8, hp=500, hall=0.3); F.shot("0305", s(A(42, 230)), -18, off=0.1, d=1.4, lp=2400, hall=0.4, speed=0.7, peak=False)
F.bed("2715", s(A(43)), s(A(44, 488)), -25, off=40, lp=4200, fi=0.8, fo=0.6, hall=0.4); F.shot("0581", s(A(44, 74)), -10, d=1.7, lp=4600, hall=0.25, peak=False); F.shot("2470", s(A(44, 494)), -9, off=0.3, d=1.5, lp=4000, hall=0.4, peak=False)
F.bed("2715", s(A(45)), s(B(46)), -23, off=60, lp=4800, fi=0.6, fo=0.8); F.shot("3061", s(A(45, 84)), -13, d=0.7, lp=3600, hall=0.4, peak=False); F.shot("0008", s(A(45, 214)), -8, d=0.5, lp=7000, hall=0.2, peak=False); F.shot("0013", s(A(45, 230)), -14, d=1.0, lp=4200, hall=0.3, peak=False)
for k in range(11):
    F.shot("0627", s(A(45, 372) + k * 9), -17, d=0.35, lp=5200, pan=-0.5 + 0.1 * k, hall=0.35, speed=0.95 + 0.04 * (k % 4), peak=False)
F.shot("0627", s(A(46, 178)), -24, d=0.3, lp=3000, hall=0.4, peak=False)
F.bed("0147", s(A(47)), s(B(48)), -22, off=14, lp=1300, fi=0.8, fo=0.5, hall=0.4); steps(A(47), B(47), 31, -14); F.shot("0792", s(A(48, 60)), -13, d=1.4, lp=3400, hall=0.45, peak=False); F.shot("0581", s(A(48, 346)), -11, d=1.6, lp=4600, hall=0.4, peak=False)
F.shot("0950", s(A(49, 98)), -9, off=1.0, d=1.0, lp=6500, hall=0.3, peak=False)
for k in range(4):
    F.shot("0134", s(A(49, 172) + k * 27), -11, d=0.5, lp=4200, pan=-0.6 + 0.4 * k, hall=0.5, peak=False)
F.bed("3002", s(A(50)), s(B(51)), -25, off=20, lp=5200, fi=0.8, fo=0.6); F.bed("2715", s(A(50)), s(B(51)), -24, off=10, lp=4800, fi=0.8, fo=0.6); F.bed("2715", s(A(52)), s(B(52)), -26, off=30, lp=3600, fi=0.6, fo=0.6)
# the storm
F.bed("1019", s(A(53)), s(B(53)), -9, off=2, lp=5600, fi=0.2, fo=0.3); F.bed("0147", s(A(53)), s(B(57)), -13, off=4, lp=2400, fi=0.2, fo=0.6); wave(A(53, 40), -4, 4.4); thunder(A(53, 20), -6); thunder(A(53, 214), -3, 3.0); steps(A(53, 10), B(53), 15, -20)
F.bed("1046", s(A(54)), s(B(54)), -8, off=6, lp=4200, fi=0.1, fo=0.4, hall=0.5); F.shot("0134", s(A(54, 96)), -2, d=1.2, lp=6000, hall=0.4, peak=False); F.bed("0950", s(A(54, 100)), s(B(54)), -12, off=3, lp=6000, fi=0.1, fo=0.4, hall=0.4)
F.bed("1019", s(A(55)), s(A(56, 92)), -16, off=20, lp=2600, fi=0.4, fo=0.5); thunder(A(55, 30), -8); thunder(A(55, 280), -9)
for k in range(8):
    F.shot("3061", s(A(56, 6) + k * 12), -10, d=0.5, lp=2200, pan=-0.4 + 0.1 * k, hall=0.5, speed=0.8, peak=False)
F.bed("1019", s(A(57, 30)), s(B(57)), -13, off=30, lp=4200, fi=1.2, fo=0.5); F.bed("1019", s(A(58)), s(B(59)), -18, off=40, lp=1800, fi=0.5, fo=0.5, hall=0.3); F.bed("0467", s(A(58)), s(B(59)), -18, off=0.6, lp=700, fi=0.6, fo=0.6, speed=0.8); steps(A(58, 20), A(58, 200), 30, -17); thunder(A(58, 210), -13); F.shot("0581", s(A(59, 158)), -10, d=1.7, lp=5000, hall=0.25, peak=False)
F.bed("1019", s(A(60)), s(B(60)), -19, off=10, lp=2200, fi=0.4, fo=0.4)
F.bed("1019", s(A(61)), s(B(62)), -11, off=22, lp=5200, fi=0.4, fo=0.6); tram(A(61), A(61, 330), -17); thunder(A(61, 150), -10); thunder(A(62, 250), -9)
for w in (262, 294, 330):
    F.shot("1771", s(A(61, w)), -6, d=0.8, lp=2800, hall=0.35, speed=0.8, peak=False)
F.shot("3061", s(A(61, 338)), -8, d=0.8, lp=2600, hall=0.4, peak=False); F.shot("0581", s(A(62, 62)), -9, d=1.6, lp=4600, hall=0.2, peak=False); F.bed("0467", s(A(62, 226)), s(B(62)), -13, off=0.6, lp=1600, fi=0.4, fo=0.5)
F.bed("1019", s(A(63)), s(B(65)), -15, off=34, lp=2600, fi=0.1, fo=0.6, hall=0.1); F.shot("0095", s(A(63, 66)), -5, d=1.0, lp=2600, hall=0.2, peak=False); thunder(A(63, 66), -5, 4.0); hum(A(64), B(65), -25, 0.7); thunder(A(64, 250), -15); thunder(A(65, 130), -17)
F.bed("1046", s(A(66)), s(B(67)), -14, off=12, lp=2600, fi=0.5, fo=0.5, hall=0.5); F.shot("3061", s(A(66, 90)), -5, d=0.9, lp=3400, hall=0.5, peak=False)
for k in range(14):
    F.shot("0026", s(A(66, 94) + k * 6), -17 - 0.5 * k, d=0.3, lp=4600, hall=0.6, peak=False)
for k in range(9):
    F.shot("1519", s(A(67, 10) + k * 46), -19, d=0.9, lp=1800, pan=-0.3 + 0.08 * k, hall=0.4, speed=0.8, peak=False)
F.bed("3430", s(A(68)), s(B(68)), -8, off=4, lp=2400, fi=0.05, fo=0.05); F.shot("0150", s(A(68, 4)), -10, off=0.2, d=1.4, lp=2600, hall=0.3, peak=False); F.shot("0581", s(A(68, 58)), -16, d=0.6, lp=700, hall=0.4, peak=False)
F.bed("1046", s(A(69)), s(A(69, 250)), -15, off=30, lp=2600, fi=0.2, fo=0.5, hall=0.5); F.shot("0134", s(A(69, 34)), -6, d=0.6, lp=6000, hall=0.4, peak=False); F.bed("0467", s(A(69, 40)), s(B(69)), -14, off=0.6, lp=1500, fi=0.8, fo=0.1)
F.shot("3061", s(A(70, 42)), -9, d=0.8, lp=2600, hall=0.6, peak=False); hum(A(70, 42), B(70), -21)
# the calm
F.bed("2715", s(A(71)), s(B(72)), -23, off=24, lp=5200, fi=0.6, fo=0.4); F.bed("1072", s(A(71)), s(B(71)), -33, off=8, lp=1800, fi=0.6, fo=0.6, hall=0.7)
F.shot("0792", s(A(72, 340)), -22, d=0.8, lp=2400, hall=0.3, peak=False)
for k in range(4):
    F.shot("0572", s(A(72, 402) + k * 27.3), -14, d=0.45, lp=3200, pan=0.3, hall=0.3, speed=0.8, peak=False)
F.bed("1046", s(A(73)), s(B(75)), -25, off=20, lp=3600, fi=0.6, fo=0.6); F.shot("1796", s(A(73, 494)), -17, d=0.5, lp=4200, hall=0.2, speed=1.3, peak=False); F.shot("0339", s(A(73, 548)), -19, d=0.6, hp=900, hall=0.3)
for k in range(22):
    F.shot("0839", s(A(74, 24) + k * 6.2), -19, off=1 + 0.4 * k, d=0.16, lp=4200, hall=0.15, peak=False)
for k in range(8):
    F.shot("1742", s(A(75, 6) + k * 58), -9, d=0.2, lp=3600, pan=0.35, hall=0.2, peak=False)
F.bed("1046", s(A(76)), s(B(76)), -21, off=2, lp=2600, fi=0.6, fo=0.8, hall=0.2); hum(A(76), A(76, 200), -20)
for k in range(5):
    F.shot("0013", s(A(76, 10) + k * 36), -19, off=0.1 * k, d=0.6, lp=4200, hall=0.15, peak=False)
F.shot("0627", s(A(76, 260)), -18, d=0.5, lp=4200, hall=0.3, peak=False); steps(A(76, 206), A(76, 366), 29, -20)
F.bed("0126", s(A(77)), s(B(77)), -24, off=2, lp=1200, fi=0.5, fo=0.8)
for k in range(40):
    F.shot("1742", s(A(78, 40) + k * 11), -23, d=0.1, lp=5200, pan=-0.5 + 0.1 * (k % 11), hall=0.3, peak=False)
F.shot("0812", s(A(79, 150)), -27, off=1, d=2.2, lp=5200, hp=1200, hall=0.4, peak=False)
F.bed("0147", s(A(81)), s(B(82)), -17, off=24, lp=2200, fi=0.6, fo=0.3); F.bed("0467", s(A(81, 170)), s(B(82)), -13, off=0.6, lp=2600, fi=1.0, fo=0.05, speed=1.15); F.shot("0581", s(A(83, 14)), -10, d=1.6, lp=4600, hall=0.3, peak=False); F.shot("1776", s(A(83, 100)), -3, d=1.4, lp=2600, hall=0.5, speed=0.8, peak=False); F.shot("0134", s(A(83, 100)), -5, d=0.9, lp=5200, hall=0.4, peak=False)
F.bed("3411", s(A(83, 112)), s(A(84, 330)), -14, off=0.2, lp=2600, fi=0.1, fo=1.6, hall=0.5); F.bed("3411", s(A(85)), s(A(86, 200)), -29, off=1, lp=900, fi=0.6, fo=1.0, hall=0.6); F.shot("1643", s(A(84, 144)), -4, d=1.0, lp=7000, hall=0.25, peak=False)
F.shot("1802", s(A(87, 96)), -15, d=1.8, lp=3200, hall=0.6, speed=0.7); F.shot("0581", s(A(88, 182)), -10, d=1.7, lp=4600, hall=0.4, peak=False); F.bed("0147", s(A(88)), s(B(89)), -21, off=36, lp=1700, fi=0.6, fo=0.4)
doors(A(89, 14), -15); doors(A(89, 154), -15); F.shot("1802", s(A(90, 60)), -17, d=2.0, hp=1200, hall=0.7, speed=0.8); hum(A(91), B(91), -18)
F.bed("0266", s(A(92)), s(B(93)), -17, off=12, lp=4200, fi=0.8, fo=0.8); F.bed("1321", s(A(92)), s(A(93, 160)), -21, off=5, lp=1200, fi=0.8, fo=0.8); F.shot("0359", s(A(92, 214)), -17, d=1.4, lp=3000, hall=0.3, peak=False); steps(A(92, 210), B(92), 42, -20); F.shot("0581", s(A(93, 2)), -10, d=1.7, lp=4600, hall=0.2, peak=False)
# day one hundred
F.bed("2715", s(A(94)), s(B(95)), -21, off=18, lp=5200, fi=0.8, fo=0.5); F.shot("1092", s(A(94, 194)), -6, d=0.8, lp=2600, hall=0.5, peak=False); F.shot("2358", s(A(94, 198)), -7, off=0.2, d=2.4, lp=2600, hall=0.5, speed=0.6, peak=False)
for k in range(7):
    F.shot("3202", s(A(95, 4) + k * 27), -18, off=0.5 + 0.7 * k, d=0.4, lp=2600, hall=0.25, peak=False)
F.shot("1845", s(A(95, 262)), -10, off=0.4, d=0.5, lp=1500, hall=0.2, peak=False); F.shot("1845", s(A(95, 296)), -12, off=1.0, d=0.5, lp=1700, hall=0.2, peak=False); tram(A(96, 50), B(97), -15); doors(A(96, 30), -14)
F.bed("2715", s(A(98)), s(B(99)), -22, off=44, lp=5200, fi=0.6, fo=1.0); F.shot("0627", s(A(98, 148)), -13, d=0.5, lp=3600, hall=0.25, speed=0.8, peak=False); F.shot("0572", s(A(98, 398)), -11, d=1.4, lp=2600, hall=0.25, speed=0.5, peak=False); F.shot("0627", s(A(99, 180)), -18, d=0.5, lp=4600, hall=0.2, peak=False)
for k in range(10):
    F.shot("3061", s(A(100, 300) + k * 12), -13, d=0.5, lp=1900, pan=0.6 - 0.12 * k, hall=0.55, speed=0.8, peak=False)
for k in range(7):
    F.shot("3061", s(A(101, 12) + k * 27), -14, d=0.5, lp=1900, pan=0.1 * (-1) ** k, hall=0.55, speed=0.75, peak=False)
for k in range(5):
    F.shot("3061", s(A(102, 48) + k * 15), -14, d=0.5, lp=1800, pan=-0.5 + 0.1 * k, hall=0.55, speed=0.7, peak=False)
F.shot("1092", s(A(102, 118)), -5, d=1.2, lp=1500, hall=0.6, speed=0.7, peak=False)
F.bed("0266", s(A(102, 90)), s(A(104, 300)), -17, off=3, lp=2600, fi=1.0, fo=1.6, hall=0.2)
F.shot("0026", s(A(103, 80)), -10, d=0.5, lp=5000, hall=0.3, peak=False); F.shot("2118", s(A(103, 82)), -11, d=0.5, lp=3600, hall=0.3, peak=False); hum(A(103, 94), A(104, 240), -10, 0.8)
for k in range(14):
    F.shot("0026", s(A(104, 104) + k * k * 1.55), -14 - 0.35 * k, d=0.3, lp=4600, pan=0.35 * (-1) ** k, hall=0.5, peak=False)
hum(A(105), B(105), -14); F.bed("0266", s(A(105)), s(B(108)), -25, off=20, lp=2200, fi=1.0, fo=1.0); F.shot("0581", s(A(107, 160)), -19, off=0.3, d=1.0, lp=3000, hall=0.3, peak=False)
F.bed("0147", s(A(109)), s(B(109)), -24, off=8, lp=1500, fi=0.8, fo=0.8); hum(A(109), B(110), -23); F.bed("2715", s(A(110)), s(A(111, 470)), -21, off=8, lp=5000, fi=1.4, fo=1.6, hall=0.3)
for f, g in ((A(110, 120), -20), (A(110, 380), -21), (A(111, 60), -21)):
    F.shot("3483", s(f), g, off=0.28, d=1.7, pan=-0.4, hall=0.45, peak=False)
F.shot("0627", s(A(111, 350)), -10, d=0.6, lp=4600, hall=0.2, peak=False)

F.finish("norhaven", check=[(s(A(30, 200)), s(A(30, 400)), "D F# A E"), (s(A(104, 300)), s(A(104, 470)), "D major")], level=-9.4, fxlevel=5.0, fxunder=4.0)
