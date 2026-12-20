"""Zombie Island, Part 20 (frames 47670 to 50610): one lantern each, four lines, 85 percent.
New: LANTERNS (a slow chorale in F, one voice enters with every island, harp and celesta-like glockenspiel for the lights), ROLL CALL (snare-less march for four lines, each in its AI's colour: horns, low brass, bassoon, then solo clarinet), STAY (JUNIPER in full, D major, the people's oboe on top).
Returns: THE REPORT's timpani, LEDGER's walk, CINDER's brass."""
from film import DOWN, FLAT, SOFT, SWELL, UP, Film

F = Film(47670, 2940)
s, n, c, st = F.s, F.n, F.c, F.strings


# ── TEST 2 ──────────────────────────────────────────────────────────────────
F.swell(s(47712), 0.35, -8)
for f, v in [(47714, 0.5), (47725, 0.6), (47783, 0.5)]:
    n("timp", 38, s(f), 1.0, v, hall=0.5, rel=0.7, human=0)
st([38, 45, 50, 57], s(47725), 0.9, 0.32, DOWN, att=0.04, rel=0.6)
n("glock", 89, s(47783), 1.6, 0.2, hall=0.7, rel=1.2, human=0)

# ── LANTERNS ────────────────────────────────────────────────────────────────
ch = [[41, 53, 60, 65], [38, 50, 57, 65], [46, 53, 58, 65], [48, 55, 60, 64], [41, 53, 60, 69], [45, 52, 57, 64], [46, 53, 62, 65], [48, 52, 60, 67], [50, 57, 62, 65], [46, 53, 58, 62], [41, 53, 57, 60]]
t0, B = s(47826), 1.16
for i, q in enumerate(ch):
    t = t0 + i * B
    n("cb", q[0] if q[0] >= 38 else q[0] + 12, t, B, 0.2, hall=0.6, att=0.2, rel=0.4, shape=SOFT)
    n("vcT", q[1], t, B, 0.22, hall=0.62, att=0.2, rel=0.4, shape=SOFT)
    n("vlaT", q[2], t, B, 0.22, hall=0.62, att=0.2, rel=0.4, shape=SOFT)
    if i > 2:
        n("vlnT", q[3], t, B, 0.18 + 0.008 * i, hall=0.65, att=0.2, rel=0.4, shape=SOFT)
for f, k in [(47879, 12), (48060, 10), (48197, 8), (48358, 4)]:  # the lights come on from the middle
    for i in range(k):
        n("glock", [77, 81, 84, 89, 93, 96][(i * 5) % 6], s(f - 30) + i * 0.09, 1.3, 0.1, hall=0.78, rel=1.0, human=0.012)
        if i % 2 == 0:
            n("harp", [65, 69, 72, 77, 81][(i * 3) % 5], s(f - 30) + i * 0.09, 1.0, 0.2, hall=0.6, rel=0.8, human=0.008)
for f, q, d in [(47845, 69, 0.5), (47879, 72, 0.9), (48022, 65, 0.5), (48060, 69, 0.9), (48115, 72, 0.45), (48197, 70, 0.9), (48307, 67, 0.4), (48358, 65, 0.7)]:
    n("ob", q, s(f), d, 0.3, hall=0.65, att=0.06, rel=0.4, shape=SOFT)
for i in range(13):  # thirteen in the ice
    n("glock", [98, 101, 105][i % 3], s(48421) + i * 0.085, 1.0, 0.08, hall=0.8, rel=0.8, human=0.004)
for a, q in [("vlnT", 84), ("vlnT", 89)]:
    n(a, q, s(48424), 2.4, 0.14, hall=0.7, att=0.4, rel=0.7, shape=SOFT)

# ── TEST 3 ──────────────────────────────────────────────────────────────────
for f, v in [(48638, 0.5), (48649, 0.6), (48721, 0.5)]:
    n("timp", 38, s(f), 1.0, v, hall=0.5, rel=0.7, human=0)
st([38, 45, 50, 57], s(48649), 0.9, 0.32, DOWN, att=0.04, rel=0.6)
# ROLL CALL
B = 0.27


def march(f0, f1, bass, mel, who, v=0.42):
    i = 0
    while s(f0) + i * B < s(f1):
        t = s(f0) + i * B
        n("cbP", bass[i % len(bass)], t, 0.35, 0.44, hall=0.42, rel=0.22, human=0.004)
        if i % 2:
            n("vcP", bass[i % len(bass)] + 12, t, 0.25, 0.3, hall=0.42, rel=0.18, human=0.004)
        if i % 4 == 0:
            n("bd", 60, t, 0.5, 0.2, hall=0.45, rel=0.35, human=0.002)
        q = mel.get(i)
        if q:
            n(who, q, t, 0.24, v, hall=0.5, att=0.02, rel=0.16, shape=DOWN, voices=2 if who in ("horn", "tbn") else 1)
        i += 1


march(48784, 48948, [41, 48, 46, 48], {0: 60, 2: 65, 3: 67, 4: 69, 6: 65, 7: 64, 8: 65}, "horn")
march(48996, 49100, [38, 45, 41, 45], {0: 50, 1: 53, 2: 57, 4: 56, 5: 53}, "tbn")
march(49146, 49250, [43, 50, 46, 50], {0: 55, 2: 58, 3: 57, 4: 55, 6: 50}, "bsnS", 0.48)
n("giant", 60, s(49288), 0.6, 0.4, hall=0.4, rel=0.35, human=0)
for i in range(13):  # the rest stay: the walk goes round and round
    t = s(49306) + i * 0.25
    n("bsnS", [55, 58, 57, 54, 55, 58, 57, 54][i % 8], t, 0.15, 0.4, hall=0.42, rel=0.12, human=0.004)
    n("cbP", [43, 50, 42, 50][i % 4], t, 0.25, 0.38, hall=0.4, rel=0.18, human=0.004)
c("bsn", [43, 49], s(49498), 0.6, 0.4, hall=0.5, att=0.04, rel=0.4, shape=DOWN)
for a, q in [("vcT", 50), ("vlaT", 57), ("vlaT", 65)]:  # and Juniper's
    n(a, q, s(49572), 4.9, 0.2, hall=0.62, att=0.8, rel=0.4, shape=SOFT)
for f, q in [(49704, 57), (49751, 56), (49790, 53)]:
    n("timp", 38, s(f), 0.6, 0.3, hall=0.45, rel=0.4, human=0)
    n("vcP", q, s(f), 0.5, 0.4, hall=0.5, rel=0.35, human=0)
for f, q, d in [(49916, 62, 0.25), (49933, 64, 0.2), (49946, 65, 0.25), (49968, 69, 0.8)]:  # the A again
    n("cl", q, s(f), d, 0.36, hall=0.6, att=0.04, rel=0.35, shape=SOFT)

# ── STAY ────────────────────────────────────────────────────────────────────
F.swell(s(50056), 0.5, -6)
F.hit(s(50057), 0.6, -2, 38)
hym = [[38, 50, 57, 62, 66, 69], [43, 50, 59, 62, 67, 71], [45, 52, 57, 61, 64, 69], [38, 50, 57, 62, 66, 74]]
for i, q in enumerate(hym):
    t = s(50057) + i * 0.92
    st(q, t, 0.96 if i < 3 else 1.2, 0.34, SWELL, att=0.07, rel=0.45)
    c("horn", q[3:5], t, 0.9, 0.4, hall=0.62, att=0.05, rel=0.4, shape=DOWN, voices=2)
for f, q, d in [(50057, 74, 0.3), (50076, 76, 0.3), (50094, 78, 0.35), (50123, 81, 0.8), (50184, 79, 0.3), (50197, 78, 0.25), (50209, 76, 0.3), (50237, 78, 0.6)]:
    n("ob", q, s(f), d, 0.36, hall=0.6, att=0.04, rel=0.35, shape=SOFT)
    n("glock", q + 12, s(f), 1.2, 0.14, hall=0.7, rel=0.8, human=0)
# Cinder kept the most alive
for f, q in [(50306, 50), (50338, 57), (50351, 54), (50383, 50)]:
    c("tbn", [q - 12, q - 5], s(f), 0.55, 0.42, hall=0.6, att=0.05, rel=0.4, shape=DOWN, voices=2)
    n("horn", q, s(f), 0.55, 0.42, hall=0.6, att=0.05, rel=0.4, shape=DOWN)
# Juniper is the one they wanted to keep
for a, q in [("cb", 38), ("vcT", 50), ("vlaT", 57), ("vlaT", 62), ("vlnT", 66), ("vlnT", 74)]:
    n(a, q, s(50440), 2.6, 0.28, hall=0.64, att=0.5, rel=0.6, shape=SWELL)
for f, q in [(50447, 74), (50480, 76), (50510, 77), (50533, 78), (50554, 79), (50588, 81)]:
    n("cl", q - 12, s(f), 0.4 if q < 81 else 0.8, 0.36, hall=0.58, att=0.04, rel=0.3, shape=SOFT)
    n("harp", q, s(f), 1.1, 0.28, hall=0.55, rel=0.8, human=0.003)

# ── real recorded effects ───────────────────────────────────────────────────
F.bed("0266", s(47800), s(48622), -10, off=20, lp=1400, fi=0.8, fo=0.5, hall=0.3)
F.shot("1519", s(47800), -13, d=1.4, lp=2200, hall=0.4)
F.bed("2573", s(48766), s(50036), -15, off=10, lp=3600, fi=0.6, fo=0.4, hall=0.2)
F.bed("2443", s(48766), s(50036), -13, off=20, lp=900, hp=70, fi=0.6, fo=0.4, hall=0.2)
F.bed("3202", s(48782), s(48960), -11, off=6, lp=1500, fi=0.3, fo=0.4, hall=0.2)
for f in (49000, 49146, 49900):
    F.bed("3202", s(f), s(f + 84), -13, off=20, lp=1500, fi=0.2, fo=0.3, hall=0.2)
F.shot("1776", s(49288), -12, d=0.9, lp=2200, hall=0.4, speed=0.9)
for f in (49704, 49751, 49790):
    F.shot("3062", s(f), -16, d=0.3, lp=3400, hall=0.35)
F.bed("0266", s(50036), s(50290), -10, off=36, lp=1800, fi=0.5, fo=0.4, hall=0.2)
F.shot("0812", s(50070), -19, d=3.0, lp=3400, hall=0.45, peak=False)
F.bed("2443", s(50282), s(50610), -12, off=2, lp=900, hp=70, fi=0.4, fo=0.4, hall=0.2)

F.finish("p20", check=[(s(47830), s(47880), "F A C"), (s(48000), s(48060), "Bb F"), (s(48800), s(48920), "F"), (s(49160), s(49230), "Gm"), (s(50060), s(50100), "D F# A"), (s(50320), s(50400), "D"), (s(50470), s(50600), "D F# A")], level=-9.0, fxlevel=8.0)
