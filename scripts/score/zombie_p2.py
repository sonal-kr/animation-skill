"""Zombie Island, Part 2 (frames 2356 to 4906). New themes: LEDGER (sly pizzicato and bassoon, always on time), CINDER (low brass, D against E flat).
Returns: THE WALL is the first march; JUNIPER's rising D E F A, alone, under the dark lamp; ISLAND (piano D A F E) at the choice."""
from film import DOWN, FLAT, SOFT, SWELL, UP, Film

F = Film(2356, 2550)
s, n, c, st = F.s, F.n, F.c, F.strings

# ── out of the window (the last chord of Part 1 is still in the air) ────────
st([41, 53, 57, 64], 0, 1.0, 0.32, DOWN, att=0.05)
F.swell(s(2440), 0.9, -7)

# ── LEDGER: a company that runs like a clock ────────────────────────────────
B = 0.268  # one eighth; sixteen eighths a phrase
walk = [43, 50, 46, 50, 42, 50, 45, 50, 43, 50, 46, 53, 48, 51, 50, 42]
tune = {0: 67, 2: 70, 3: 69, 4: 66, 6: 69, 8: 67, 10: 74, 11: 72, 12: 70, 14: 69}
t0 = s(2399)
for i in range(38):
    t = t0 + i * B
    if t > s(3040):
        break
    quiet = 0.62 if t > s(2780) else 1.0
    n("cbP" if i % 2 == 0 else "vcP", walk[i % 16] - (0 if i % 2 else 0), t, 0.5, (0.52 if i % 4 == 0 else 0.36) * quiet, hall=0.35, rel=0.3, human=0.005)
    if i % 2:
        c("vlaP", [58, 62] if (i // 8) % 2 == 0 else [57, 60], t, 0.35, 0.3 * quiet, hall=0.4, rel=0.25, human=0.005)
    if i % 16 in tune:
        a = tune[i % 16]
        if t < s(2780):
            n("bsnS", a - 12, t, 0.4, 0.5, hall=0.4, rel=0.2, human=0.006)
            n("clS", a, t, 0.35, 0.42, hall=0.45, rel=0.2, human=0.006)
        else:
            n("clS", a, t, 0.35, 0.26, hall=0.5, rel=0.2, human=0.006)
# the contract unrolls: a long rising line in the cellos and violas
for k, q in enumerate([43, 46, 50, 55, 58, 62]):
    n("vc" if q < 55 else "vla", q, s(2530) + k * 0.42, 2.9 - k * 0.42, 0.42, hall=0.45, att=0.3, rel=0.5, shape=UP)
F.swell(s(2698), 1.4, -4)
F.hit(s(2698), 0.8, 0, 43)  # the seal
c("tbn", [43, 50, 55], s(2698), 0.7, 0.75, hall=0.5, att=0.02, rel=0.7, shape=DOWN)
c("horn", [58, 62], s(2698), 0.7, 0.65, hall=0.5, att=0.02, rel=0.7, shape=DOWN, voices=2)
n("bsn", 43, s(2796), 2.2, 0.4, hall=0.45, att=0.1, rel=0.6, shape=SOFT)
for i, q in enumerate([67, 70, 74, 79, 82]):  # five price tags, five plucked notes
    t = s(3004 + i * 7) + 0.05
    n("harp", q, t, 1.0, 0.45, hall=0.45, rel=0.6, human=0.003)
    n("vlnP", q, t, 0.5, 0.45, hall=0.4, rel=0.3, human=0.003)

# ── over the water to CINDER ────────────────────────────────────────────────
for a, q in [("vcT", 38), ("vlaT", 57), ("vlnT", 69)]:
    n(a, q, s(3056), 1.9, 0.5, hall=0.5, att=0.6, rel=0.5, shape=UP)
F.swell(s(3172), 1.8, -1)
F.hit(s(3172), 0.6)
c("tbn", [38, 45], s(3172), 1.7, 0.5, hall=0.55, att=0.15, rel=0.9, shape=SOFT, voices=2)
n("tuba", 33, s(3172), 1.7, 0.45, hall=0.5, att=0.15, rel=0.9, shape=SOFT)
st([38], s(3172), 5.6, 0.36, FLAT, att=0.5)
for f, low, hi, v in [(3221, [38, 45], [62], 0.6), (3299, [39, 46], [63], 0.64), (3339, [41, 48], [65], 0.7), (3360, [38, 44], [68], 0.82)]:  # four lines of the rule
    t = s(f)
    F.hit(t, v, 0)
    n("anvil", 60, t, 1.4, v, hall=0.5, rel=0.8, human=0)
    c("tbn", low, t, 0.85, v, hall=0.5, att=0.02, rel=0.8, shape=DOWN, voices=2)
    c("horn", hi, t, 0.85, v * 0.9, hall=0.5, att=0.02, rel=0.8, shape=DOWN, voices=2)
n("gong", 60, s(3360), 3.2, 0.5, hall=0.6, rel=2.0, human=0)
for a, q in [("vlaT", 50), ("vlaT", 51), ("vlnT", 62), ("vlnT", 63)]:  # everything else is negotiable
    n(a, q, s(3400), 2.5, 0.45, hall=0.5, att=0.5, rel=0.25, shape=UP)
for f, v in [(3432, 0.5), (3454, 0.55), (3478, 0.65)]:
    n("bd", 60, s(f), 2, v, hall=0.45, rel=1.0, human=0)
F.swell(s(3552), 1.5, -2)

# ── the freezer: high, still, almost nothing ────────────────────────────────
n("cb", 33, s(3556), 3.5, 0.3, hall=0.5, att=0.6, rel=0.5, shape=SOFT)
for q, d in [(76, 0), (77, 0.9), (84, 1.6)]:
    n("vlnT", q, s(3566) + d, 3.3 - d, 0.26, hall=0.7, att=0.9, rel=0.5, shape=SWELL)
for f, q, v in [(3590, 86, 0.4), (3632, 81, 0.42), (3656, 77, 0.36), (3674, 76, 0.36), (3712, 74, 0.42), (3734, 69, 0.36)]:
    n("glock", q, s(f), 2.2, v, hall=0.7, rel=1.2, human=0.004)
    n("pno", q - 12, s(f), 2.0, v * 0.6, hall=0.65, rel=1.0, human=0.004)

# ── the strongest wall: a march that loses its light ────────────────────────
t = s(3781)
F.hit(t, 0.85, 1)
n("anvil", 60, t, 1.6, 0.9, hall=0.5, rel=1.0, human=0)
for i in range(22):
    u = s(3800) + i * 0.13
    if u > s(3972):
        break
    n("vcS", [38, 38, 45, 38, 41, 38, 45, 43][i % 8], u, 0.3, 0.42 + 0.014 * i, hall=0.35, rel=0.2, human=0.005)
    if i > 5:
        n("vlaS", [62, 62, 69, 62, 65, 62, 69, 67][i % 8], u, 0.25, 0.4 + 0.012 * i, hall=0.4, rel=0.2, human=0.005)
for i in range(4):  # plates slam up, two by two
    u = s(3820 + i * 13 + 5)
    n("anvil", 60, u, 1.0, 0.5 + 0.08 * i, hall=0.45, rel=0.5, human=0)
    n("giant", 60, u, 1.2, 0.55 + 0.08 * i, hall=0.4, rel=0.6, human=0)
for f, q, d in [(3820, 50, 0.45), (3848, 57, 0.5), (3878, 62, 0.5), (3908, 65, 1.0)]:
    n("horn", q, s(f), d, 0.75, hall=0.5, att=0.04, rel=0.4, voices=3, shape=FLAT)
    n("tbn", q - 12, s(f), d, 0.65, hall=0.5, att=0.04, rel=0.4, voices=2, shape=FLAT)
st([34, 46, 53, 62, 65, 70], s(3908), 1.15, 0.65, [(0, 1), (1, 0.5)], att=0.06, rel=0.7)
F.swell(s(3908), 1.2, -3)
F.hit(s(3908), 0.75)
for f, v in [(3990, 0.7), (4014, 0.78), (4044, 0.9)]:  # three blows on the gate
    F.hit(s(f), v, 0)
    n("anvil", 60, s(f), 1.6, v * 0.8, hall=0.55, rel=1.0, human=0)
for f, q, d in [(3982, 69, 0.5), (4010, 67, 0.5), (4040, 65, 0.5), (4068, 64, 0.8), (4096, 62, 0.7)]:  # lights going out: a line that only goes down
    n("vln", q, s(f), d, 0.55, hall=0.5, att=0.08, rel=0.4, shape=SOFT)
    n("vla", q - 9 if q != 64 else 57, s(f), d, 0.45, hall=0.5, att=0.1, rel=0.4, shape=SOFT)
    n("vc", q - 24, s(f), d, 0.5, hall=0.45, att=0.1, rel=0.4, shape=SOFT)

# ── the lamp it was told to leave dark: JUNIPER, alone ──────────────────────
n("cb", 38, s(4122), 4.2, 0.28, hall=0.5, att=0.9, rel=0.8, shape=SOFT)
for a, q in [("vlaT", 53), ("vlaT", 57)]:
    n(a, q, s(4150), 3.7, 0.22, hall=0.6, att=1.2, rel=0.6, shape=SWELL)
for f, q, v in [(4136, 62, 0.34), (4170, 64, 0.32), (4204, 65, 0.36), (4248, 69, 0.44), (4318, 65, 0.32), (4355, 62, 0.36)]:
    n("pno", q, s(f), 2.4, v, hall=0.6, rel=1.3, human=0.01)
for i, q in enumerate([81, 86, 89, 93]):  # the glimmer in the glass
    n("harp", q, s(4248) + 0.05 + i * 0.09, 1.6, 0.26, hall=0.65, rel=1.0)
for i in range(8):
    n("giant", 60, s(4150) + i * 0.5, 0.8, 0.14 if i % 2 else 0.2, hall=0.35, rel=0.4, human=0.004)

# ── day 120: the sun, the carrier, a seat for everyone ──────────────────────
F.swell(s(4446), 1.0, -4)
st([34, 46, 53, 58, 62, 70], s(4412), 2.0, 0.55, [(0, 0.2), (0.4, 1), (1, 0.6)], att=0.4, rel=0.9)
st([41, 48, 57, 60, 65, 69], s(4516), 1.7, 0.52, SOFT, att=0.2, rel=0.8)
st([36, 48, 55, 60, 64, 67], s(4606), 1.5, 0.5, SOFT, att=0.2, rel=0.8)
for f, q, d in [(4426, 65, 0.75), (4472, 70, 0.75), (4516, 69, 0.9), (4572, 65, 0.6), (4606, 67, 1.2)]:
    n("horn", q - 12, s(f), d, 0.55, hall=0.55, att=0.1, rel=0.6, voices=2, shape=SOFT)
    n("vln", q + 5 if q == 65 else q + 4 if q == 70 else q + 3 if q == 69 else q + 5, s(f), d, 0.48, hall=0.5, att=0.12, rel=0.6, shape=SOFT)
for i in range(20):  # twenty seats light up
    n("harp", [53, 57, 60, 65, 69, 72, 77, 81][i % 8] + (12 if i >= 16 else 0), s(4541 + i * 3.4), 1.2, 0.24 + 0.006 * i, hall=0.5, rel=0.8, human=0.003)

# ── pick an island ──────────────────────────────────────────────────────────
F.swell(s(4690), 1.0, -5)
st([38, 50, 57, 62], s(4688), 1.8, 0.4, SOFT, att=0.3, rel=0.9)
n("fl", 81, s(4682), 1.0, 0.45, hall=0.6, att=0.08, rel=0.6, shape=SOFT)  # Juniper
c("bsnS", [43, 55], s(4694), 0.5, 0.55, hall=0.5, rel=0.3)  # Ledger
c("vcP", [43, 50], s(4694), 0.5, 0.55, hall=0.5, rel=0.3)
c("tbn", [38, 45], s(4706), 1.2, 0.5, hall=0.55, att=0.03, rel=0.8, shape=DOWN, voices=2)  # Cinder
for t, ns, v in [(s(4716), [50, 74], 0.46), (s(4750), [69], 0.36), (s(4780), [46, 77], 0.44), (s(4812), [76], 0.36), (s(4842), [43, 70], 0.44), (s(4872), [69], 0.42)]:
    for q in ns:
        n("pno", q, t, 2.4, v, hall=0.5, rel=1.3)
st([34, 53, 57, 62], s(4780), 1.1, 0.36, SOFT, att=0.4, rel=0.8)
st([33, 45, 52, 57, 62], s(4842), 2.4, 0.4, SWELL, att=0.4, rel=1.2)

# ── real recorded effects ───────────────────────────────────────────────────
F.bed("2443", 0, s(2500), -7, off=14, lp=1600, fo=0.8)
F.bed("1046", s(2400), s(2510), -4, off=10, lp=5000, fi=0.4, fo=0.7)
F.bed("3346", s(2500), s(3075), -8, off=12, lp=1400, fi=0.7, fo=0.7, hall=0.35)
F.shot("1251", s(2540), -21, off=0.5, d=2.8, lp=5200, hall=0.35, peak=False)  # the paper runs out
F.shot("3061", s(2698), -13, d=1.2, lp=1500, hall=0.5)  # the seal
F.bed("1046", s(3060), s(3180), -3, off=30, lp=4500, fi=0.4, fo=0.8)
F.bed("2443", s(3150), s(3550), -4, off=50, lp=2600, hp=110, fi=0.8, fo=0.6)
F.bed("2570", s(3160), s(3545), -6, off=20, lp=2200, fi=0.8, fo=0.6)
for f, g, o, p in [(3432, -15, 0, -0.4), (3454, -15, 4, -0.1), (3478, -14, 9, 0.15)]:
    F.shot("1022", s(f), g, off=o, d=1.6, lp=4200, pan=p, hall=0.4)  # three words break
F.shot("2205", s(3538), -12, d=1.8, lp=6500, hall=0.45)  # ice over the lens
F.shot("2206", s(3600), -18, d=1.8, lp=6000, pan=0.3, hall=0.6)
F.bed("0467", s(3556), s(3776), -8, off=0.2, lp=700, fi=0.5, fo=0.1, hall=0.3)
for i, f in enumerate([3652, 3652, 3657, 3662, 3668]):
    if i:
        F.shot("3062", s(f), -27, d=0.8, lp=2400, pan=-0.5 + i * 0.25, hall=0.5)
F.shot("2358", s(3781), -9, d=2.0, lp=3600, hall=0.5)  # the shutter
for i in range(4):
    F.shot("1771", s(3825 + i * 13), -19 + i, d=1.1, lp=2200, pan=-0.3 + i * 0.2, hall=0.5, speed=0.7)
for i, f in enumerate([3990, 4014, 4044]):
    F.shot("1771", s(f), -13 + i, d=1.6, lp=900, hall=0.6, speed=0.5)
F.bed("3202", s(3850), s(4110), -6, off=5, lp=1800, fi=0.8, fo=0.6, speed=0.7)
F.shot("2106", s(3930), -19, d=2.4, lp=1900, pan=-0.4, hall=0.5, speed=0.8, peak=False)
F.shot("2108", s(4030), -18, d=2.0, lp=1900, pan=0.4, hall=0.5, speed=0.78, peak=False)
for f, p in [(4030, 0.4), (4050, 0.6), (4066, -0.4), (4078, -0.6), (4092, -0.1), (4098, 0.1)]:
    F.shot("3061", s(f), -23, d=0.7, lp=2600, pan=p, hall=0.5)  # floodlights die
F.bed("2570", s(4116), s(4240), -2, off=40, lp=2600, fi=0.3, fo=0.6)
F.shot("2107", s(4130), -20, d=2.2, lp=1600, pan=0.3, hall=0.6, speed=0.78, peak=False)
F.bed("2443", s(4220), s(4420), -6, off=30, lp=700, fi=0.4, fo=0.5)
F.bed("1046", s(4430), F.dur - 0.3, 0, off=34, lp=6500, fi=0.8, fo=0.8)
F.bed("0263", s(4470), s(4680), -9, off=6, lp=900, fi=1.0, fo=1.0, pan=0.3, hall=0.4)  # helicopters, far off
F.shot("3507", s(4508), -25, d=3.4, lp=800, pan=0.2, hall=0.8, speed=0.88, peak=False)

F.finish("p2", check=[(s(2540), s(2690), "Gm walking"), (s(3221), s(3290), "D5"), (s(3299), s(3336), "Eb5"), (s(3600), s(3760), "A / E F C high"), (s(3910), s(3970), "Bb"), (s(4160), s(4300), "Dm alone"), (s(4430), s(4510), "Bb"), (s(4520), s(4600), "F"), (s(4610), s(4680), "C"), (s(4790), s(4838), "Bbmaj7"), (s(4850), s(4904), "Asus4")])
