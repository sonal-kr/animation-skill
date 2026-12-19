"""Zombie Island, Part 3 (frames 4906 to 7634): how the game works. New theme THE GAME (harp and pizzicato clockwork, D dorian),
THE REFEREE (bare fifths, glockenspiel). Three throws: works / huge win / disaster. Returns: LEDGER, CINDER, THE DEAD, and a folk tune for the people."""
from film import DOWN, FLAT, SOFT, SWELL, UP, Film

F = Film(4906, 2728)
s, n, c, st = F.s, F.n, F.c, F.strings

# ── up through the clouds ───────────────────────────────────────────────────
st([33, 45, 52, 57, 62], 0, 1.1, 0.36, DOWN, att=0.05)
st([34, 46, 53, 58, 65, 70], s(4922), 1.5, 0.5, UP, att=0.5, rel=0.8)
for i, q in enumerate([46, 50, 53, 58, 62, 65, 70, 74, 77, 82, 86]):
    n("harp", q, s(4930) + i * 0.065, 2.0, 0.42, hall=0.5, rel=1.2)
F.swell(s(4976), 1.0, -4)
n("bd", 60, s(4978), 2.5, 0.4, hall=0.5, rel=1.4, human=0)

# ── eight turns: eight plucked steps round the rim ──────────────────────────
for i, q in enumerate([62, 64, 65, 67, 69, 71, 72, 74]):
    t = s(4995 + i * 7.5) + 0.06
    n("harp", q, t, 1.6, 0.5, hall=0.45, rel=1.0, human=0.003, pan=-0.5 + i * 0.14)
    n("vlnP", q, t, 0.5, 0.5, hall=0.4, rel=0.3, human=0.003, pan=-0.5 + i * 0.14)
    n("glock", q + 12, t, 1.4, 0.2, hall=0.55, rel=0.9, human=0.003, pan=-0.5 + i * 0.14)
st([38, 50, 57, 62], s(5052), 1.5, 0.36, SOFT, att=0.15, rel=0.9)

# ── THE GAME: a quiet clockwork that returns all through the part ───────────
def game(a, b, v=0.36, hi=True):
    """one bar = 8 steps of 0.24 s: harp and pizzicato, D dorian"""
    bass = [38, None, 45, None, 41, None, 45, None, 43, None, 47, None, 45, None, 40, None]
    top = [62, 69, 65, 69, 64, 69, 65, 69, 62, 71, 67, 71, 64, 69, 65, 64]
    i, t = 0, a
    while t < b:
        if bass[i % 16]:
            n("cbP" if bass[i % 16] < 42 else "vcP", bass[i % 16], t, 0.5, v + 0.08, hall=0.35, rel=0.3, human=0.004)
        n("vlaP" if top[i % 16] < 67 else "vlnP", top[i % 16], t, 0.35, v * (1 if i % 4 == 0 else 0.72), hall=0.4, rel=0.25, human=0.004)
        if hi and i % 8 == 4:
            n("clS", top[i % 16] + 12, t, 0.3, v * 0.7, hall=0.5, rel=0.2, human=0.005)
        i, t = i + 1, t + 0.24


game(s(5096), s(5360))
c("harp", [62, 65, 69], s(5172), 1.4, 0.46, hall=0.5, rel=0.9)  # Juniper's move
n("fl", 81, s(5172), 0.9, 0.42, hall=0.6, att=0.06, rel=0.5, shape=SOFT)
c("bsnS", [43, 55], s(5212), 0.4, 0.6, hall=0.45, rel=0.2)  # Ledger's
n("glock", 86, s(5212) + 0.05, 1.2, 0.3, hall=0.5, rel=0.8)
c("tbn", [38, 45], s(5252), 1.0, 0.46, hall=0.55, att=0.04, rel=0.7, shape=DOWN, voices=2)  # Cinder's
n("cl", 74, s(5291), 1.3, 0.36, hall=0.6, att=0.12, rel=0.6, shape=SWELL)

# ── THE REFEREE: no side, no face ───────────────────────────────────────────
F.swell(s(5452), 1.3, -6)
for q, d in [(45, 0), (52, 0), (57, 0.2)]:
    n("vc" if q < 55 else "vla", q, s(5396) + d, 4.2, 0.34, hall=0.55, att=0.9, rel=0.9, shape=SOFT)
for q in (76, 81):
    n("vlnT", q, s(5420), 3.7, 0.24, hall=0.7, att=0.9, rel=0.8, shape=SWELL)
for f, q in [(5452, 93), (5470, 88), (5516, 86), (5545, 81), (5557, 88)]:
    n("glock", q, s(f), 2.0, 0.34, hall=0.65, rel=1.1, human=0.003)
for i, q in enumerate([69, 72, 76]):  # an odds plate over each AI
    t = s(5586 - 4 + i * 9) + 0.05
    n("harp", q, t, 1.2, 0.44, hall=0.5, rel=0.8, human=0.003)
    n("vlaP", q - 12, t, 0.5, 0.42, hall=0.4, rel=0.3, human=0.003)

# ── the die ─────────────────────────────────────────────────────────────────
t = s(5668)
i = 0
while t < s(5884):
    k = (t - s(5668)) / (s(5884) - s(5668))
    n("vcS", [45, 45, 46, 45][i % 4], t, 0.25, 0.26 + 0.3 * k, hall=0.35, rel=0.18, human=0.004)
    if k > 0.45:
        n("vlaS", [57, 57, 58, 57][i % 4], t, 0.2, 0.2 + 0.3 * k, hall=0.4, rel=0.18, human=0.004)
    t += 0.24 if k < 0.45 else 0.12
    i += 1
for a, q in [("vlaT", 57), ("vlnT", 70)]:
    n(a, q, s(5776), 1.85, 0.42, hall=0.5, att=0.5, rel=0.12, shape=UP)
F.swell(s(5890), 1.6, -5)
n("giant", 60, s(5892), 1.2, 0.4, hall=0.4, rel=0.6, human=0)
# it works
c("harp", [50, 57, 62, 66, 69, 74], s(5946), 2.0, 0.5, hall=0.5, rel=1.2)
st([38, 50, 57, 62, 66, 69], s(5946), 0.9, 0.5, DOWN, att=0.05, rel=0.7)
# second throw: huge win
for i, q in enumerate([57, 59, 60, 62, 64, 65, 67, 69, 71, 72]):
    n("vlnS" if q > 60 else "vlaS", q, s(6024) + i * 0.115, 0.22, 0.34 + 0.03 * i, hall=0.4, rel=0.18, human=0.004)
F.swell(s(6112), 1.2, -3)
F.hit(s(6112), 0.6, -1, 41)
c("horn", [53, 57, 60, 65], s(6112), 0.85, 0.72, hall=0.5, att=0.03, rel=0.7, voices=2, shape=[(0, 1), (1, 0.45)])
st([41, 53, 60, 65, 69, 77], s(6112), 0.9, 0.6, DOWN, att=0.04, rel=0.7)
for i, q in enumerate([77, 81, 84, 89]):
    n("glock", q, s(6112) + i * 0.07, 1.6, 0.36, hall=0.55, rel=0.9, human=0.002)
# third throw: disaster
for a, q in [("vcT", 38), ("vcT", 39), ("vlaT", 56), ("vlnT", 68)]:
    n(a, q, s(6172), 1.7, 0.5, hall=0.5, att=0.5, rel=0.1, shape=UP)
F.swell(s(6272), 1.5, 0)
F.hit(s(6274), 0.95, 1)
c("tbn", [38, 44, 51], s(6274), 1.0, 0.85, hall=0.5, att=0.02, rel=0.9, shape=DOWN, voices=2)
c("horn", [56, 63], s(6274), 0.9, 0.75, hall=0.5, att=0.02, rel=0.8, shape=DOWN, voices=2)
n("tuba", 33, s(6274), 1.1, 0.75, hall=0.5, att=0.02, rel=0.9, shape=DOWN)
n("gong", 60, s(6274), 3.5, 0.5, hall=0.6, rel=2.0, human=0)

# ── locked ──────────────────────────────────────────────────────────────────
for i, q in enumerate([50, 48, 45]):
    n("vcP", q, s(6362 + i * 11), 0.6, 0.5, hall=0.45, rel=0.4, human=0.003)
    n("bsnS", q, s(6362 + i * 11), 0.35, 0.5, hall=0.45, rel=0.2, human=0.003)
n("anvil", 60, s(6390), 1.4, 0.55, hall=0.55, rel=0.9, human=0)
n("bd", 60, s(6390), 2.0, 0.6, hall=0.45, rel=1.1, human=0)
n("tuba", 38, s(6390), 0.9, 0.5, hall=0.5, att=0.03, rel=0.7, shape=DOWN)
for f, q in [(6446, 62), (6456, 61), (6466, 62), (6476, 61)]:  # somebody pulls at the drawer
    n("bsnS", q, s(f), 0.22, 0.42, hall=0.4, rel=0.15, human=0.003)
n("vcP", 38, s(6490), 0.8, 0.6, hall=0.45, rel=0.5, human=0)

# ── one throw, four hordes ──────────────────────────────────────────────────
i, t = 0, s(6540)
while t < s(6702):
    k = (t - s(6540)) / (s(6702) - s(6540))
    n("vcS", [38, 38, 39, 38, 38, 41, 39, 38][i % 8], t, 0.28, 0.34 + 0.45 * k, hall=0.35, rel=0.18, human=0.005)
    n("cb", [38, 38, 39, 38, 38, 41, 39, 38][i % 8], t, 0.11, 0.3 + 0.4 * k, hall=0.3, att=0.01, rel=0.1, human=0.005, gain=-4)
    if k > 0.4:
        n("vlnS", [74, 74, 75, 74, 74, 77, 75, 74][i % 8], t, 0.22, 0.25 + 0.4 * k, hall=0.4, rel=0.18, human=0.005)
    t += 0.24 if k < 0.4 else 0.12
    i += 1
for f, v in [(6606, 0.5), (6626, 0.4), (6646, 0.5), (6666, 0.55), (6682, 0.6), (6694, 0.65)]:
    n("giant", 60, s(f), 1.2, v, hall=0.4, rel=0.6, human=0.003)
c("tbn", [38, 45], s(6630), 1.25, 0.6, hall=0.5, att=0.3, rel=0.15, shape=UP, voices=2)
F.swell(s(6706), 1.6, -1)
F.hit(s(6707), 0.95, 1)
c("tbn", [38, 45, 50], s(6707), 0.8, 0.85, hall=0.5, att=0.02, rel=0.8, shape=DOWN, voices=2)
c("horn", [57, 62], s(6707), 0.8, 0.8, hall=0.5, att=0.02, rel=0.8, shape=DOWN, voices=2)
st([38, 50, 57, 62, 69, 74], s(6707), 0.8, 0.7, DOWN, att=0.03, rel=0.8)

# ── the fourth place: people ────────────────────────────────────────────────
n("cl", 57, s(6786), 1.3, 0.4, hall=0.6, att=0.15, rel=0.6, shape=SOFT)
n("vcP", 41, s(6862), 0.8, 0.45, hall=0.45, rel=0.5)
n("vcP", 41, s(6896), 0.8, 0.4, hall=0.45, rel=0.5)
st([41, 53, 60], s(6952), 2.6, 0.34, SOFT, att=0.4, rel=0.8)
st([46, 53, 62], s(7106), 1.0, 0.34, SOFT, att=0.3, rel=0.8)
for f, q, d in [(6950, 65, 0.3), (6968, 69, 0.3), (6986, 72, 0.6), (7020, 74, 0.28), (7036, 72, 0.28), (7052, 69, 0.55), (7084, 70, 0.3), (7102, 67, 0.3), (7118, 65, 0.8)]:
    n("ob", q, s(f), d, 0.45, hall=0.5, att=0.04, rel=0.25, shape=FLAT)
    n("harp", q - 12, s(f), 0.9, 0.36, hall=0.45, rel=0.6)
c("horn", [53, 60], s(7018), 0.9, 0.4, hall=0.6, att=0.06, rel=0.6, shape=SOFT)

# ── the scoreboard ──────────────────────────────────────────────────────────
F.swell(s(7196), 1.0, -7)
game(s(7180), s(7610), 0.32)
st([38, 50, 57, 64], s(7180), 3.2, 0.3, SOFT, att=0.6, rel=0.9)
st([43, 50, 59, 62], s(7372), 2.0, 0.28, SOFT, att=0.5, rel=0.8)
st([45, 52, 60, 64], s(7490), 2.3, 0.3, SOFT, att=0.4, rel=0.9)
for f, q in [(7332, 74), (7396, 62), (7455, 69), (7545, 72)]:  # four rows
    n("glock", q + 12, s(f), 1.8, 0.36, hall=0.55, rel=1.0, human=0.002)
    n("harp", q, s(f), 1.4, 0.46, hall=0.5, rel=0.9, human=0.002)

# ── real recorded effects ───────────────────────────────────────────────────
F.bed("2443", s(4990), F.dur - 0.2, -10, off=30, lp=420, fi=0.8, fo=0.8, hall=0.3)  # the air of a big stone room
F.bed("0467", s(4990), F.dur - 0.2, -13, off=0.2, lp=260, fi=1.0, fo=0.8, hall=0.3)
F.bed("1046", 0, s(4965), -2, off=40, lp=6000, fi=0.1, fo=0.6)
F.bed("2443", s(4915), s(5015), -2, off=20, lp=2600, hp=90, fi=0.4, fo=0.6)
for i, f in enumerate([5176, 5216]):
    F.shot("3062", s(f), -22, d=0.6, lp=1800, pan=-0.3, hall=0.4)
F.shot("3233", s(5300), -24, d=1.1, lp=5000, pan=0.2, hall=0.3, peak=False)
F.shot("3061", s(5318), -20, d=0.7, lp=3000, hall=0.4)
F.shot("3233", s(5516), -23, off=2, d=1.6, lp=5000, hall=0.4, peak=False)
for a, b in [(5776, 5892), (6022, 6094), (6184, 6256), (6548, 6606)]:  # the die: a fall, two knocks, it settles
    F.shot("0581", s(a + 16), -14, loud=True, d=min(1.5, (b - a) / 60), lp=5200, hall=0.35)
for i in range(3):
    F.shot("0792", s(6362 + i * 11), -16, loud=True, d=0.8, lp=3600, pan=-0.35 + i * 0.35, hall=0.5)
    F.shot("3062", s(6386 + i * 5), -15, d=0.8, lp=3200, pan=-0.35 + i * 0.35, hall=0.55)
F.shot("0792", s(6452), -19, loud=True, d=0.9, lp=2600, hall=0.45, peak=False)
F.bed("3202", s(6606), s(6712), -3, off=5, lp=2200, fi=0.4, fo=0.1, speed=0.72)
F.shot("2106", s(6640), -20, d=1.4, lp=1800, pan=0.3, hall=0.5, speed=0.8, peak=False)
F.shot("1771", s(6707), -16, d=1.4, lp=1000, hall=0.6, speed=0.55)
F.bed("3346", s(6940), s(7160), -9, off=40, lp=1700, fi=0.6, fo=0.8, hall=0.35)
F.shot("1251", s(7010), -25, off=0.5, d=0.9, lp=5000, pan=0.2, hall=0.3, peak=False)

F.finish("p3", check=[(s(5060), s(5090), "Dm"), (s(5110), s(5340), "D dorian"), (s(5430), s(5570), "A fifths"), (s(5948), s(5995), "D major"), (s(6114), s(6165), "F"), (s(6276), s(6330), "D Ab Eb"), (s(6560), s(6690), "D pedal"), (s(6709), s(6750), "D"), (s(6960), s(7090), "F"), (s(7200), s(7350), "Dm9"), (s(7500), s(7600), "Am")])
