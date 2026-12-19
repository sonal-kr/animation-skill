"""Zombie Island, Part 6 (frames 12820 to 15510): Cinder's first night, the first frozen person, night two.
New: THE SLEEPERS, the people's tune as a music box (glockenspiel and harp, half speed) with CINDER's low brass breathing under it. On night two it comes back with a wrong E flat.
PAUSED: the whole orchestra holds one icy chord and stops dead. Returns: CINDER (D against E flat), THE GAME clockwork, LEDGER's pizzicato walk."""
from film import DOWN, FLAT, SOFT, SWELL, UP, Film

F = Film(12820, 2690)
s, n, c, st = F.s, F.n, F.c, F.strings


def clock(a, b, root, v=0.32):
    i, t = 0, a
    while t < b:
        k = (t - a) / max(0.1, b - a)
        n("vcP" if i % 2 else "cbP", root + [0, 7, 0, 7][i % 4], t, 0.3, v + 0.1 * k, hall=0.35, rel=0.2, human=0.003)
        n("vlaP", root + [24, 19, 27, 19][i % 4], t + 0.11, 0.25, (v - 0.08) + 0.1 * k, hall=0.4, rel=0.2, human=0.003)
        i, t = i + 1, t + 0.22


def spin(a, b, top):
    t, g, i = a, 0.055, 0
    while t < b - 0.28:
        n("vlnS" if i % 2 else "vlaS", top - (i % 5), t, 0.12, 0.3, hall=0.4, rel=0.1, human=0.002)
        t, g, i = t + g, g * 1.17, i + 1


def box(t0, notes, step, v=0.34, low=True):
    """music box: (beats, pitch)"""
    t = t0
    for b, q in notes:
        if q:
            n("glock", q + 12, t, 1.6, v * 0.8, hall=0.6, rel=1.0, human=0.004)
            n("harp", q, t, 1.4, v, hall=0.5, rel=0.9, human=0.004)
            if low:
                n("harp", q - 15 if q % 12 in (0, 5, 9) else q - 16, t + step / 2, 1.1, v * 0.6, hall=0.5, rel=0.8, human=0.004)
        t += b * step


def cinder(t0, notes, v=0.5, deep=True):
    for d, q in notes:
        n("tbn", q, t0, d * 0.96, v, hall=0.55, att=0.1, rel=0.6, shape=SOFT, voices=2)
        if deep:
            n("tuba", q - 12 if q >= 41 else q, t0, d * 0.96, v * 0.85, hall=0.5, att=0.1, rel=0.6, shape=SOFT)
            n("cb", q - 12 if q >= 41 else q, t0, d, v * 0.8, hall=0.45, att=0.12, rel=0.6, shape=SOFT)
        t0 += d


# ── Ledger's gate falls behind us, CINDER does not ask ──────────────────────
st([43, 50, 59, 62], 0, 0.6, 0.26, DOWN, att=0.03, rel=0.6)
F.swell(s(12842), 0.35, -8)
c("tbn", [38, 45], s(12843), 0.62, 0.62, hall=0.55, att=0.03, rel=0.5, shape=DOWN, voices=2)
n("tuba", 26 + 12, s(12843), 0.62, 0.6, hall=0.5, att=0.03, rel=0.5, shape=DOWN)
F.hit(s(12881), 0.62, -1, 38)
c("tbn", [39, 46], s(12882), 0.85, 0.66, hall=0.55, att=0.03, rel=0.7, shape=DOWN, voices=2)
c("horn", [51, 58, 63], s(12882), 0.85, 0.5, hall=0.6, att=0.03, rel=0.7, shape=DOWN)
# across the water, the swarm comes out of the lamp
st([38, 50, 57, 62], s(12900), 2.3, 0.36, UP, att=0.4, rel=0.4)
i, t = 0, s(12934)
while t < s(13036):
    k = (t - s(12934)) / 1.7
    n("vlnS" if i % 2 else "vlaS", [62, 63, 69, 63, 65, 63, 70, 63][i % 8] + (12 if k > 0.5 and i % 2 else 0), t, 0.12, 0.26 + 0.14 * k, hall=0.4, rel=0.1, human=0.004)
    i, t = i + 1, t + 0.092
for a, q in [(12956, 50), (12997, 53)]:
    n("horn", q, s(a), 0.62, 0.48, hall=0.6, att=0.06, rel=0.5, shape=SOFT, voices=2)
F.swell(s(13036), 1.3, -5)

# ── THE SLEEPERS ────────────────────────────────────────────────────────────
box(s(13046), [(1, 72), (0.5, 74), (1.5, 77), (0.5, 76), (1, 74), (1, 70), (1.5, 72), (0.5, 69), (1, 70), (1.5, 69)], 0.31)
n("cb", 38, s(13050), 2.6, 0.3, hall=0.45, att=0.5, rel=0.8, shape=SOFT)
n("tbn", 38, s(13050), 1.2, 0.26, hall=0.6, att=0.3, rel=0.7, shape=SOFT)
n("tbn", 39, s(13122), 1.3, 0.3, hall=0.6, att=0.3, rel=0.7, shape=SOFT)
for a, ch, v in [(13108, [46, 53, 58, 65], 0.28), (13158, [38, 50, 57, 62, 69], 0.4)]:  # the house opens: every bedroom at once
    st(ch, s(a), 1.05 if a == 13108 else 1.5, v, SOFT, att=0.3, rel=0.8)
c("horn", [57, 62], s(13160), 1.3, 0.42, hall=0.65, att=0.12, rel=0.9, shape=SOFT, voices=2)

# ── 85 ──────────────────────────────────────────────────────────────────────
clock(s(13256), s(13302), 38, 0.3)
n("glock", 86, s(13294), 1.2, 0.26, hall=0.6, rel=0.8, human=0.002)
spin(s(13306), s(13379), 70)
F.hit(s(13380), 0.5, -2, 38)
st([38, 50, 57, 64, 67], s(13381), 1.1, 0.34, DOWN, att=0.04, rel=0.5)  # neither yes nor no
for i, f in enumerate([13408, 13424, 13440]):
    n("vlaP", 69, s(f), 0.25, 0.34, hall=0.4, rel=0.18, human=0)
n("glock", 85, s(13457), 1.8, 0.36, hall=0.65, rel=1.1, human=0)
n("glock", 86, s(13459), 1.8, 0.36, hall=0.65, rel=1.1, human=0)
n("vlnP", 81, s(13457), 0.4, 0.4, hall=0.45, rel=0.25, human=0)

# ── the bite: the dead's two notes ──────────────────────────────────────────
for a, q in [("vcT", 38), ("vcT", 39), ("vlaT", 62), ("vlnT", 63), ("vlnT", 75)]:
    n(a, q, s(13528), 1.35, 0.42, hall=0.55, att=0.3, rel=0.4, shape=SWELL)
F.hit(s(13563), 0.55, -2, 38)

# ── CINDER at the bed, no cure ──────────────────────────────────────────────
cinder(s(13606), [(0.62, 38), (0.5, 39), (0.72, 38), (0.95, 41)], 0.5)
n("bsn", 51, s(13697), 0.35, 0.42, hall=0.5, att=0.05, rel=0.3, shape=DOWN)
n("bsn", 50, s(13711), 0.6, 0.42, hall=0.5, att=0.05, rel=0.5, shape=DOWN)
for i, q in enumerate([81, 86, 88, 93]):  # the snowflake
    n("glock", q, s(13724) + i * 0.07, 1.5, 0.26, hall=0.65, rel=1.0, human=0)
    n("harp", q - 12, s(13724) + i * 0.07, 1.2, 0.32, hall=0.5, rel=0.8, human=0)
F.swell(s(13768), 0.8, -5)

# ── it carries him to the fish factory: a slow walk ─────────────────────────
for i in range(5):
    t = s(13772) + i * 0.42
    n("cbP", [38, 45, 38, 45, 39][i], t, 0.6, 0.5, hall=0.4, rel=0.4, human=0.004)
    n("timp", [38, 45, 38, 45, 39][i], t, 0.8, 0.3, hall=0.45, rel=0.5, human=0)
    c("vcS", [50, 57] if i < 4 else [51, 58], t + 0.21, 0.2, 0.32, hall=0.4, rel=0.18, human=0.004)
for f, q, d in [(13776, 62, 0.42), (13801, 65, 0.42), (13826, 64, 0.42), (13851, 57, 0.75)]:
    n("horn", q, s(f), d, 0.5, hall=0.6, att=0.05, rel=0.45, shape=FLAT)
    n("vla", q, s(f), d, 0.36, hall=0.5, att=0.08, rel=0.45, shape=SOFT)
F.swell(s(13890), 1.0, -6)

# ── minus thirty ────────────────────────────────────────────────────────────
F.hit(s(13917), 0.5, -3, 38)
for a, q in [("vlnT", 86), ("vlnT", 87), ("vlaT", 74)]:
    n(a, q, s(13922), 1.7, 0.32, hall=0.6, att=0.3, rel=0.8, shape=UP)
for i, q in enumerate([93, 91, 88, 86, 84, 81, 79, 76, 74]):  # the thermometer falls
    n("glock", q, s(13928 + i * 5.6), 0.9, 0.22, hall=0.6, rel=0.6, human=0)
    n("vlnP", q - 12, s(13928 + i * 5.6), 0.3, 0.28, hall=0.45, rel=0.2, human=0)
n("gong", 60, s(13981), 1.8, 0.28, hall=0.6, rel=1.0, human=0)
c("tbn", [38, 45], s(13981), 0.8, 0.46, hall=0.55, att=0.05, rel=0.7, shape=DOWN, voices=2)

# ── 36 ──────────────────────────────────────────────────────────────────────
clock(s(14004), s(14160), 38, 0.26)
n("glock", 86, s(14039), 1.2, 0.26, hall=0.6, rel=0.8, human=0.002)
st([38, 50, 57], s(14080), 1.5, 0.24, SOFT, att=0.4, rel=0.5)
spin(s(14168), s(14232), 69)
for i, q in enumerate([74, 77, 81, 84]):
    n("glock", q + 12, s(14234) + i * 0.06, 1.7, 0.28, hall=0.65, rel=1.1, human=0)
    n("harp", q, s(14234) + i * 0.06, 1.5, 0.4, hall=0.5, rel=0.9, human=0)
st([46, 53, 58, 65, 69], s(14235), 1.2, 0.36, SOFT, att=0.12, rel=0.8)  # a calm chord that should not be calm
c("horn", [58, 65], s(14235), 1.0, 0.4, hall=0.6, att=0.08, rel=0.8, shape=DOWN)

# ── DEAD, ZOMBIE, PAUSED ────────────────────────────────────────────────────
for k in range(4):
    n("vcP", [50, 49, 48, 47][k], s(14310) + k * 0.075, 0.3, 0.38, hall=0.4, rel=0.2, human=0)
n("timp", 38, s(14328), 1.2, 0.5, hall=0.45, rel=0.7, human=0)
c("bsn", [44, 50], s(14329), 0.55, 0.42, hall=0.45, att=0.03, rel=0.4, shape=DOWN)
for k in range(4):
    n("vlaP", [62, 63, 65, 66][k], s(14387) + k * 0.075, 0.3, 0.38, hall=0.4, rel=0.2, human=0)
n("timp", 39, s(14405), 1.2, 0.5, hall=0.45, rel=0.7, human=0)
for a, q in [("vcT", 38), ("vlaT", 63)]:
    n(a, q, s(14404), 0.6, 0.4, hall=0.5, att=0.05, rel=0.35, shape=DOWN)
F.swell(s(14478), 0.7, -4)
for q in [50, 62, 69, 74, 81, 86]:  # everything holds, then stops
    n("vc" if q < 55 else "vla" if q < 64 else "vln", q, s(14479), 0.62, 0.46, hall=0.2, att=0.02, rel=0.06, shape=FLAT)
for q in [93, 98]:
    n("glock", q, s(14479), 1.6, 0.34, hall=0.65, rel=1.0, human=0)
n("bd", 60, s(14479), 1.0, 0.5, hall=0.35, rel=0.6, human=0)

# ── CINDER's diary ──────────────────────────────────────────────────────────
cinder(s(14552), [(0.75, 38), (0.75, 39), (1.1, 38), (0.75, 41), (1.2, 38)], 0.36, deep=False)
n("cb", 38, s(14552), 4.4, 0.32, hall=0.45, att=0.5, rel=0.8, shape=SOFT)
for f, q in [(14600, 74), (14645, 75), (14690, 74), (14736, 77), (14764, 74)]:
    n("harp", q, s(f), 1.6, 0.3, hall=0.55, rel=1.0)
    n("glock", q + 12, s(f), 1.6, 0.18, hall=0.65, rel=1.0)
F.swell(s(14833), 0.9, -6)

# ── NIGHT 2: the music box has a wrong note ─────────────────────────────────
F.hit(s(14851), 0.6, -1, 38)
c("tbn", [38, 45], s(14851), 0.9, 0.52, hall=0.55, att=0.03, rel=0.7, shape=DOWN, voices=2)
box(s(14878), [(1, 72), (0.5, 74), (1.5, 77), (0.5, 75), (1, 74), (1, 70), (1.5, 75)], 0.34, 0.3, low=False)
for a, q in [(14923, 62), (14935, 67), (14951, 65)]:  # three islands
    n("horn", q, s(a), 1.5, 0.4, hall=0.65, att=0.05, rel=0.9, shape=SOFT)
st([38, 45, 50, 57], s(14930), 1.7, 0.28, SOFT, att=0.4, rel=0.5)
for a, q in [("vcT", 38), ("vcT", 39), ("vlaT", 62), ("vlnT", 63)]:
    n(a, q, s(15000), 0.86, 0.34, hall=0.5, att=0.5, rel=0.05, shape=UP)
F.hit(s(15052), 0.85, 0, 38)  # three pairs of eyes
n("giant", 60, s(15052), 1.5, 0.6, hall=0.5, rel=0.9, human=0)
for a, q in [("vlnT", 74), ("vlnT", 75), ("vlnT", 80), ("vlaT", 62), ("vlaT", 63), ("vcT", 38), ("vcT", 44)]:
    n(a, q, s(15053), 1.25, 0.5, hall=0.55, att=0.03, rel=0.5, shape=DOWN)
c("horn", [51, 56], s(15084), 0.8, 0.5, hall=0.6, att=0.1, rel=0.6, shape=SWELL)
F.swell(s(15138), 0.7, -4)

# ── LEDGER's guards: the walk at double speed ───────────────────────────────
B = 0.15
for i in range(26):
    t = s(15144) + i * B
    if t > s(15286):
        break
    n("cbP" if i % 2 == 0 else "vcP", [43, 50, 46, 50, 42, 50, 45, 50][i % 8], t, 0.35, 0.46 if i % 4 == 0 else 0.34, hall=0.35, rel=0.22, human=0.004)
    if i % 2:
        n("vlaS", [62, 58, 62, 57][(i // 2) % 4], t, 0.12, 0.32, hall=0.4, rel=0.1, human=0.004)
    if i in (4, 6, 7, 12, 14, 15):
        n("bsnS", {4: 55, 6: 58, 7: 57, 12: 55, 14: 62, 15: 60}[i], t, 0.25, 0.42, hall=0.4, rel=0.16, human=0.005)
spin(s(15252), s(15323), 74)
n("timp", 43, s(15325), 1.3, 0.55, hall=0.45, rel=0.8, human=0)
c("horn", [55, 58, 62], s(15325), 0.95, 0.54, hall=0.55, att=0.03, rel=0.7, shape=DOWN)
st([43, 50, 58, 62], s(15326), 0.95, 0.36, DOWN, att=0.05, rel=0.6)
for i, q in enumerate([51, 50, 46, 43]):  # four lanterns
    t = s(15402 + i * 13)
    n("vcP", q, t, 0.5, 0.5, hall=0.45, rel=0.35, human=0)
    n("tbn", q - 12 if q > 48 else q, t, 0.4, 0.42, hall=0.55, att=0.03, rel=0.35, shape=DOWN)
    n("glock", q + 36, t, 1.2, 0.22, hall=0.6, rel=0.8, human=0)
st([43, 50, 55, 58], s(15454), 1.1, 0.32, SOFT, att=0.25, rel=0.5)
n("bsn", 55, s(15486), 0.5, 0.36, hall=0.5, att=0.08, rel=0.4, shape=SOFT)

# ── real recorded effects ───────────────────────────────────────────────────
F.bed("2443", 0, s(13042), -6, off=20, lp=1500, hp=80, fi=0.05, fo=0.3)
F.bed("1046", s(12850), s(12985), -6, off=30, lp=3000, fi=0.5, fo=0.5)
F.bed("3545", s(12945), s(13044), -9, off=3, lp=3600, hp=140, fi=0.9, fo=0.2, hall=0.35)  # the swarm
F.shot("0013", s(13036), -19, off=0.3, d=1.1, lp=5200, hall=0.25, peak=False)
F.bed("3548", s(13040), s(13290), -17, off=2, lp=2400, hp=160, fi=0.2, fo=0.6, pan=-0.1, hall=0.25)  # small rotors in quiet rooms
F.bed("2195", s(13044), s(13600), -15, off=6, lp=1800, fi=0.4, fo=0.5, hall=0.2)  # people breathing in their sleep
F.bed("2443", s(13040), s(13770), -20, off=44, lp=420, fi=0.3, fo=0.2, hall=0.3)
F.bed("3548", s(13290), s(13610), -19, off=4, lp=1600, hp=160, fi=0.4, fo=0.5, hall=0.2)
F.shot("1251", s(13540), -25, off=0.4, d=0.7, lp=5000, hall=0.15, peak=False)
F.shot("2358", s(13616), -27, d=0.8, lp=900, hall=0.4, peak=False, speed=0.8)  # something heavy leans over the bed
F.shot("2207", s(13714), -22, d=0.7, hall=0.3)
F.shot("0013", s(13766), -15, off=1.2, d=1.3, lp=4200, hall=0.3, peak=False)
F.bed("1046", s(13772), s(13890), -6, off=50, lp=3400, fi=0.2, fo=0.3)
F.bed("1845", s(13774), s(13886), -4, off=0.3, lp=1500, fi=0.05, fo=0.2, speed=0.72)  # heavy steps on planks
F.bed("2118", s(13800), s(13888), -14, off=1, lp=3500, fi=0.4, fo=0.2, pan=0.1)
F.shot("2358", s(13832), -19, d=1.0, lp=2600, hall=0.35, peak=False)
F.bed("1157", s(13888), s(14834), -13, off=3, lp=900, fi=0.4, fo=0.4, hall=0.25)  # the cold store hums
F.shot("0446", s(13917), -13, d=1.4, lp=3800, hall=0.4)
F.shot("2205", s(13944), -18, d=1.6, hp=200, hall=0.35, peak=False)
F.shot("2206", s(13984), -19, d=1.4, hp=200, hall=0.35, peak=False)
for f in range(14012, 14226, 33):  # his heart, until 36
    F.shot("0243", s(f), -18, d=0.8, lp=420, hall=0.15)
F.shot("2207", s(14236), -17, d=0.8, hall=0.4)
F.shot("3061", s(14328), -21, d=0.3, lp=3200, pan=0.1, hall=0.3)
F.shot("3061", s(14405), -21, d=0.3, lp=3200, pan=0.2, hall=0.3)
F.shot("3062", s(14478), -17, d=0.6, lp=2600, pan=0.15, hall=0.35)
F.shot("2205", s(14486), -16, d=1.6, off=0.4, hp=160, hall=0.4, peak=False)
F.shot("2206", s(14812), -17, d=1.2, hp=200, hall=0.35, peak=False)
F.bed("2443", s(14835), s(15141), -13, off=8, lp=700, fi=0.3, fo=0.3, hall=0.3)
F.bed("2195", s(14850), s(15046), -13, off=40, lp=1500, fi=0.4, fo=0.1, hall=0.25)
F.shot("2107", s(15052), -15, d=1.5, lp=2600, hall=0.45, peak=False)
F.shot("2110", s(15084), -18, d=1.3, lp=2200, pan=-0.3, hall=0.45, peak=False)
F.shot("0013", s(15134), -18, off=0.3, d=1.1, lp=4800, hall=0.25, peak=False)
F.bed("2443", s(15141), F.dur - 0.2, -8, off=20, lp=1500, hp=80, fi=0.2, fo=0.8)
F.bed("1254", s(15146), s(15240), -1, off=2, lp=3000, fi=0.05, fo=0.3)  # boots on the street
F.shot("2108", s(15216), -19, d=1.4, lp=2300, hall=0.4, peak=False)
F.shot("1771", s(15326), -21, d=0.9, lp=1800, hall=0.4, speed=0.9)
for i in range(4):
    F.shot("3061", s(15402 + i * 13), -24, d=0.25, lp=2400, pan=-0.4 + 0.25 * i, hall=0.4)
F.shot("2111", s(15436), -21, d=1.2, lp=2000, pan=-0.3, hall=0.45, peak=False)

F.finish("p6", check=[(s(12884), s(12925), "Eb"), (s(13055), s(13110), "F/Dm"), (s(13165), s(13230), "Dm"), (s(13535), s(13600), "D Eb"), (s(13780), s(13850), "Dm"), (s(14240), s(14300), "Bb"), (s(14482), s(14510), "D A"), (s(14560), s(14790), "Dm"), (s(15060), s(15120), "cluster"), (s(15150), s(15240), "Gm"), (s(15330), s(15380), "Gm")], level=-9.1, fxlevel=2.0)
