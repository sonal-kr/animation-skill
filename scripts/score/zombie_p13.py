"""Zombie Island, Part 13 (frames 30966 to 33724): the beam and the cliff, the strongest wall, the night shift.
New: LURE (JUNIPER's four notes on solo clarinet and harp, answered late and low by the dead), PROCESSION (the dead's march in a slow three, led by the tune), NIGHT SHIFT (LEDGER's walk as a tired work song), then nothing at all.
Returns: THE WALL, JUNIPER in full when the lamp opens, the diary's harp."""
from film import DOWN, FLAT, SOFT, SWELL, UP, Film

F = Film(30966, 2758)
s, n, c, st = F.s, F.n, F.c, F.strings


def spin(a, b, top):
    t, g, i = a, 0.055, 0
    while t < b - 0.28:
        n("vlnS" if i % 2 else "vlaS", top - (i % 5), t, 0.12, 0.3, hall=0.4, rel=0.1, human=0.002)
        t, g, i = t + g, g * 1.17, i + 1


def low(t0, notes, v=0.5):
    for d, q in notes:
        n("tbn", q, t0, d * 0.96, v, hall=0.55, att=0.08, rel=0.6, shape=SOFT, voices=2)
        n("cb", q - 12 if q >= 41 else q, t0, d, v * 0.8, hall=0.45, att=0.1, rel=0.6, shape=SOFT)
        t0 += d


# ── eight hundred ───────────────────────────────────────────────────────────
F.swell(s(30980), 0.35, -9)
for i in range(16):
    t = s(30986) + i * 0.262
    n("cbP", [38, 38, 39, 38][i % 4], t, 0.4, 0.46, hall=0.45, rel=0.28, human=0.004)
    n("vcS", [50, 51, 50, 53][i % 4], t + 0.131, 0.14, 0.34, hall=0.45, rel=0.12, human=0.004)
    if i % 4 == 0:
        n("bd", 60, t, 0.8, 0.34, hall=0.45, rel=0.5, human=0)
        c("tbn", [38, 45], t, 0.7, 0.36 + 0.02 * i, hall=0.55, att=0.05, rel=0.4, shape=DOWN, voices=2)
n("horn", 50, s(31122), 0.8, 0.46, hall=0.6, att=0.04, rel=0.5, shape=DOWN, voices=2)
# ── LURE ────────────────────────────────────────────────────────────────────
for a, q in [("vcT", 50), ("vlaT", 57)]:
    n(a, q, s(31165), 4.6, 0.2, hall=0.6, att=0.8, rel=0.7, shape=SOFT)
for k, f in enumerate([31206, 31276, 31340]):
    for i, q in enumerate([74, 76, 77, 81]):
        if k == 2 and i > 2:
            break
        n("clS" if i < 3 else "cl", q, s(f) + i * 0.17, 0.2 if i < 3 else 0.5, 0.34, hall=0.6, rel=0.3, human=0.004)
        n("glock", q + 12, s(f) + i * 0.17, 1.2, 0.13, hall=0.7, rel=0.8, human=0)
    for i, q in enumerate([38, 39]):  # they answer
        n("cbP", q, s(f) + 0.78 + i * 0.2, 0.35, 0.42, hall=0.45, rel=0.25, human=0.004)
        n("vcS", q + 12, s(f) + 0.78 + i * 0.2, 0.14, 0.32, hall=0.45, rel=0.12, human=0.004)
for a, q in [("vlnT", 69), ("vlnT", 74), ("vlaT", 62), ("vcT", 45)]:  # up to the dark lamp
    n(a, q, s(31384), 1.9, 0.32, hall=0.6, att=0.8, rel=0.3, shape=UP)
for i in range(5):
    n("harp", [62, 69][i % 2], s(31480) + i * 0.2, 0.3, 0.26, hall=0.45, rel=0.2, human=0.002)
spin(s(31524), s(31613), 74)
# the lamp opens
F.hit(s(31614), 0.72, 0, 38)
st([50, 57, 62, 66, 69, 74], s(31614), 1.6, 0.42, SWELL, att=0.06, rel=0.7)
c("horn", [62, 66], s(31614), 1.2, 0.5, hall=0.6, att=0.04, rel=0.7, shape=DOWN, voices=2)
for i, q in enumerate([74, 78, 81, 86, 90]):
    n("glock", q, s(31614) + i * 0.06, 1.8, 0.26, hall=0.7, rel=1.1, human=0)
    n("harp", q - 12, s(31614) + i * 0.06, 1.5, 0.4, hall=0.55, rel=0.9, human=0)
# PROCESSION: a slow three, the tune in front, the dead behind
B, t0 = 0.36, s(31694)
mel = {0: 74, 1: 76, 2: 77, 3: 81, 5: 79, 6: 77, 7: 76, 8: 74, 9: 76, 10: 77, 11: 82}
for i in range(13):
    t = t0 + i * B
    if i % 3 == 0:
        c("tbn", [38, 45], t, 0.8, 0.36, hall=0.55, att=0.05, rel=0.4, shape=DOWN, voices=2)
        n("bd", 60, t, 0.8, 0.3, hall=0.5, rel=0.5, human=0)
        n("cbP", 38, t, 0.5, 0.46, hall=0.45, rel=0.35, human=0.003)
    else:
        c("vcP", [50, 53] if i % 6 < 3 else [51, 55], t, 0.3, 0.36, hall=0.45, rel=0.2, human=0.005)
    if i in mel:
        n("cl", mel[i], t, 0.34, 0.36, hall=0.6, att=0.03, rel=0.25, shape=SOFT)
        n("harp", mel[i] - 12, t, 0.5, 0.26, hall=0.5, rel=0.4, human=0.004)
for i in range(12):  # one after another, over the edge
    f = 31888 + i * 9.5
    n("harp", [86, 82, 81, 77, 74, 70][i % 6] - (12 if i > 5 else 0), s(f), 0.5, 0.3, hall=0.6, rel=0.4, human=0.003)
    n("vlnP", [82, 81, 77, 74, 70, 69][i % 6] - (12 if i > 5 else 0), s(f) + 0.06, 0.4, 0.26, hall=0.6, rel=0.3, human=0.003)
n("bd", 60, s(31968), 1.2, 0.34, hall=0.5, rel=0.8, human=0)
# the diary: the tune will not resolve
for a, q in [("vcT", 50), ("vlaT", 57), ("vlnT", 65)]:
    n(a, q, s(32020), 4.2, 0.2, hall=0.65, att=0.8, rel=0.8, shape=SOFT)
for i, (f, q) in enumerate([(32084, 74), (32118, 77), (32168, 76), (32190, 74), (32230, 77), (32256, 75)]):
    n("harp", q, s(f), 1.4, 0.3, hall=0.55, rel=1.0)
    n("glock", q + 12, s(f), 1.4, 0.15, hall=0.7, rel=1.0)
n("cl", 63, s(32262), 0.7, 0.3, hall=0.6, att=0.1, rel=0.5, shape=SOFT)

# ── the strongest wall ──────────────────────────────────────────────────────
n("giant", 60, s(32300), 0.8, 0.5, hall=0.4, rel=0.4, human=0)
for i in range(17):  # THE WALL: LEDGER's march, proud
    t = s(32312) + i * 0.262
    n("cbP", [43, 50, 46, 50][i % 4], t, 0.4, 0.46, hall=0.4, rel=0.25, human=0.004)
    if i % 2 == 0:
        n("timp", 43, t, 0.4, 0.32, hall=0.45, rel=0.3, human=0.002)
    if i % 4 == 0:
        c("horn", [[55, 62], [58, 62], [57, 60], [55, 62], [55, 62]][i // 4], t, 0.8, 0.46, hall=0.55, att=0.03, rel=0.35, shape=DOWN, voices=2)
        c("tbn", [43, 50], t, 0.8, 0.4, hall=0.5, att=0.03, rel=0.35, shape=DOWN)
for i in range(4):
    n("harp", [55, 62][i % 2], s(32514) + i * 0.22, 0.3, 0.26, hall=0.45, rel=0.2, human=0.002)
for f in (32572, 32604, 32632):
    n("giant", 60, s(f), 0.7, 0.4, hall=0.45, rel=0.5, human=0)
spin(s(32574), s(32650), 74)
c("tbn", [43, 49, 55], s(32651), 0.9, 0.6, hall=0.55, att=0.03, rel=0.5, shape=DOWN, voices=2)  # 93
c("horn", [61, 62], s(32651), 0.9, 0.46, hall=0.6, att=0.04, rel=0.5, shape=DOWN, voices=2)
for a, q in [("vlaT", 61), ("vlaT", 62), ("vcT", 43)]:
    n(a, q, s(32676), 1.1, 0.4, hall=0.5, att=0.3, rel=0.15, shape=UP)
F.hit(s(32752), 0.95, 2, 38)  # it breaks
c("tbn", [38, 44, 50], s(32753), 1.6, 0.72, hall=0.6, att=0.02, rel=0.8, shape=DOWN, voices=2)
n("anvil", 60, s(32753), 1.2, 0.5, hall=0.5, rel=0.7, human=0)
for i in range(13):  # lanterns go out
    n("vlnP", 86 - i, s(32796) + i * 0.034, 0.16, 0.26, hall=0.5, rel=0.12, human=0.002)
for a, q in [("vlaT", 62), ("vlaT", 63), ("vlnT", 74), ("vlnT", 75)]:  # and eyes open
    n(a, q, s(32866), 1.4, 0.36, hall=0.6, att=0.3, rel=0.4, shape=SWELL)
F.swell(s(32956), 0.3, -10)

# ── NIGHT SHIFT ─────────────────────────────────────────────────────────────
B = 0.4
work = {0: 55, 1: 58, 2: 57, 3: 55, 5: 62, 6: 60, 7: 58, 8: 57, 9: 55, 10: 50, 12: 54}
for i in range(14):
    t = s(32968) + i * B
    n("cbP" if i % 2 == 0 else "vcP", [43, 50, 46, 50, 48, 55, 50, 50][i % 8], t, 0.4, 0.4, hall=0.4, rel=0.28, human=0.006)
    if i % 4 == 2:
        n("anvil", 60, t, 0.3, 0.12, hall=0.5, rel=0.3, human=0.004)
    if i in work:
        n("bsn", work[i], t, 0.36, 0.36, hall=0.45, att=0.04, rel=0.2, shape=SOFT)
for a, q in [("cb", 38), ("vcT", 38), ("vcT", 39)]:  # the water
    n(a, q, s(33276), 3.2, 0.32, hall=0.6, att=1.0, rel=0.5, shape=UP)
for i in range(4):
    n("cbP", [38, 39][i % 2], s(33290) + i * 0.3, 0.4, 0.4, hall=0.45, rel=0.3, human=0.003)
spin(s(33332), s(33388), 73)
for f, v in [(33389, 0.6), (33456, 0.9)]:
    F.hit(s(f), v, 1, 38)
c("tbn", [38, 44, 50], s(33457), 1.4, 0.68, hall=0.6, att=0.02, rel=0.7, shape=DOWN, voices=2)
c("horn", [62, 63, 68], s(33457), 1.4, 0.52, hall=0.6, att=0.03, rel=0.7, shape=DOWN)
t, g, i = s(33462), 0.09, 0
while t < s(33542):  # window by window
    n("vlaS", 69 - i, t, 0.1, 0.34, hall=0.45, rel=0.1, human=0.003)
    n("vcS", 57 - i, t, 0.1, 0.34, hall=0.45, rel=0.1, human=0.003)
    t, i = t + g, min(i + 1, 19)
# 188: the music is gone. One low string, one bell.
n("glock", 74, s(33560), 2.0, 0.2, hall=0.8, rel=1.6, human=0)
n("cb", 38, s(33600), 1.9, 0.2, hall=0.7, att=0.6, rel=0.6, shape=SOFT)

# ── real recorded effects ───────────────────────────────────────────────────
F.bed("2443", s(30966), s(32300), -10, off=10, lp=1300, hp=70, fi=0.5, fo=0.3, hall=0.2)
F.bed("3202", s(30984), s(31190), -10, off=12, lp=1400, fi=0.4, fo=0.5, speed=0.8)
for f, k, p in [(31040, "2107", -0.3), (31150, "2110", 0.3), (31262, "2112", -0.1), (31720, "2109", 0.2), (31850, "2106", -0.3)]:
    F.shot(k, s(f), -20, d=1.2, lp=2000, pan=p, hall=0.45, peak=False)
F.shot("3062", s(31214), -22, d=0.4, lp=4200, hall=0.3)
F.shot("3061", s(31418), -16, d=0.5, lp=3600, hall=0.5)
F.shot("1092", s(31613), -13, d=0.7, lp=3200, hall=0.5)
for i, f in enumerate([31912, 31934, 31950, 31966, 31980, 31996]):
    F.shot("1519", s(f + 20), -17 - i % 2, d=1.0, lp=2200, pan=-0.3 + 0.12 * i, hall=0.45, speed=1.1 + 0.05 * (i % 3))
F.bed("0266", s(31790), s(32300), -13, off=14, lp=1800, fi=0.6, fo=0.4, hall=0.2)
F.shot("2358", s(32286), -14, d=0.6, lp=2400, hall=0.4, peak=False)
F.bed("2443", s(32300), s(32956), -9, off=30, lp=1100, hp=70, fi=0.2, fo=0.3, hall=0.2)
for f, g in [(32572, -14), (32604, -13), (32632, -12), (32650, -9), (32690, -12), (32716, -11)]:
    F.shot("1771", s(f), g, d=1.2, lp=1300, hall=0.5, speed=0.6)
F.shot("1771", s(32752), -4, d=2.0, lp=1500, hall=0.55, speed=0.42)
F.shot("2358", s(32750), -8, d=0.9, lp=1800, hall=0.5, peak=False, speed=0.6)
for f, k, p in [(32770, "2107", -0.2), (32876, "2108", 0.2)]:
    F.shot(k, s(f), -17, d=1.4, lp=2200, pan=p, hall=0.45, peak=False)
F.bed("0266", s(32956), F.dur - 0.2, -13, off=20, lp=1600, fi=0.5, fo=0.6, hall=0.2)
F.bed("3346", s(32960), s(33462), -19, off=24, lp=1100, fi=0.5, fo=0.2, hall=0.35)
for i, f in enumerate([33392, 33412, 33430, 33446]):
    F.shot("1519", s(f), -17, d=0.8, lp=2400, pan=-0.2 + 0.15 * i, hall=0.35, speed=1.15)
F.shot("1771", s(33456), -7, d=1.6, lp=1400, hall=0.55, speed=0.5)
for i, f in enumerate([33462, 33476, 33492, 33506, 33521]):
    F.shot("1092", s(f), -15, d=0.4, lp=3600, pan=-0.3 + 0.15 * i, hall=0.35)
F.shot("2110", s(33480), -17, d=1.3, lp=1900, hall=0.5, peak=False)

F.finish("p13", check=[(s(31000), s(31100), "D A"), (s(31210), s(31260), "Dm"), (s(31620), s(31680), "D F#"), (s(31700), s(31780), "Dm"), (s(32320), s(32440), "Gm"), (s(32755), s(32790), "D Ab"), (s(32970), s(33100), "Gm"), (s(33460), s(33480), "D Ab")], level=-9.0, fxlevel=2.0)
