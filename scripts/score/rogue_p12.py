"""Rogue AI, Part 12 (frames 25330 to 27608): nine points short, the world wakes up, PEOPLE get the full orchestra for the vote, then the switch and nothing."""
from rogue import DOWN, SOFT, SWELL, Rogue

F = Rogue(25330, 2278)
s, n, c = F.s, F.n, F.c

# day 365
F.hit(s(25356), 0.6, -1, 41)
F.pad([41, 48, 53], 25362, 25600, 0.24, att=0.6, rel=0.3, trem=True)
F.motif(25470, "horn", 0, 20, 0.44, 0.45, 0.9)
F.hit(s(25602), 0.6, -1, 38)
c("tbn", [38, 44], s(25602), 1.2, 0.5, hall=0.6, att=0.04, rel=0.6, shape=DOWN, voices=2)
for i in range(9):
    n("harp", 77 - i * 3, s(25608 + i * 7), 0.5, 0.3, hall=0.55, rel=0.4, human=0.003)
# the world finds out
F.pad([38, 50, 57], 25700, 25790, 0.24, att=0.6, rel=0.1)
F.riser(25811, 60, 77, 0.32)
F.braam(25811, 38, 1.2, 0.68)
F.machine(25830, 26090, [38, 38, 41, 43, 45], 0.24, 0.14)
for f, q in [(25876, 62), (25919, 65), (25932, 69)]:
    c("horn", [q - 12, q], s(f), 0.5, 0.42, hall=0.6, att=0.04, rel=0.3, shape=DOWN)
F.riser(26160, 80, 80, 0.38)
F.braam(26160, 41, 1.8, 0.84)
F.motif(26164, "tbn", 0, 12, 0.56, 0.26, 1.0)
# the vote: PEOPLE in full
F.strings([41, 48, 53, 57, 60, 65], s(26246), 2.8, 0.38, SWELL, att=0.3, rel=0.6)
F.people(26252, ((0, 65, 0.5), (24, 69, 0.4), (46, 72, 0.9), (100, 77, 0.8)), 0.42)
F.hit(s(26326), 0.46, -3, 41)
F.hit(s(26386), 0.46, -3, 45)
F.pad([41, 53, 57, 60, 65], 26418, 26530, 0.3, att=0.3, rel=0.4, shape=SWELL)
F.people(26424, ((0, 72, 0.4), (22, 76, 0.4), (46, 77, 1.0)), 0.36)
F.dice(26540, 26596, "win")
F.strings([41, 48, 57, 60, 65], s(26672), 2.0, 0.4, SWELL, att=0.2, rel=0.5)
c("horn", [53, 57, 60], s(26676), 0.8, 0.46, hall=0.62, att=0.05, rel=0.4, shape=SWELL, voices=2)
F.strings([41, 53, 60, 65, 69, 72], s(26820), 2.0, 0.42, SWELL, att=0.2, rel=0.5)
F.motif(26830, "horn", 0, 24, 0.44, 0.5, 1.0, notes=[53, 57, 60, 65])
# the switch
F.pad([38, 39], 26958, 27044, 0.26, att=0.3, rel=0.1, trem=True)
F.heart(26966, 27040, 34, 0.46)
F.dice(27078, 27208, "win")
for k, f in enumerate((27292, 27348)):
    F.hit(s(f), 0.5 + 0.15 * k, -1, 41 - 3 * k)
n("vlnT", 84, s(27352), 0.8, 0.22, hall=0.6, att=0.1, rel=0.05, shape=SWELL)
F.braam(27424, 38, 1.4, 0.88)
for k in range(9):  # the lights go, one instrument at a time
    n("vcS" if k % 2 else "vlaS", 60 - k * 2, s(27438 + k * 7.4), 0.16, 0.44 - k * 0.03, hall=0.5, rel=0.15, human=0.001)
F.motif(27466, "pno", 12, 12, 0.3, 0.3, 1.6)

# ── recorded effects ──
F.boom(25356, -11)
F.bed("3515", s(25692), s(26236), -16, off=8, lp=2400, fi=0.6, fo=0.3, hall=0.5)
F.shot("1092", s(25770), -11, d=0.8, lp=3400, hall=0.5)
F.bed("0312", s(25770), s(25820), -20, off=1, lp=3200, fi=0.02, fo=0.2, hall=0.4)
F.boom(26160, -6)
F.bed("3515", s(26240), s(26416), -17, off=26, lp=2600, fi=0.3, fo=0.3, hall=0.55)
F.bed("2762", s(26416), s(26530), -21, off=30, lp=1400, fi=0.2, fo=0.2, hall=0.4)
F.shot("0581", s(26566), -13, d=1.0, lp=4600, hall=0.3, peak=False)
F.shot("0812", s(26672), -17, d=1.6, lp=2600, hall=0.55, peak=False)
F.shot("0812", s(26820), -16, d=1.8, lp=2600, off=1.0, hall=0.55, peak=False)
F.shot("0581", s(27178), -12, d=1.0, lp=4600, hall=0.3, peak=False)
F.shot("2358", s(27402), -9, d=0.6, lp=2200, hall=0.5, peak=False, speed=0.8)
F.shot("1092", s(27424), -5, d=1.0, lp=3600, hall=0.6)
F.boom(27424, -6)
F.hum(27432, 27500, -14, 1500)
for k in range(9):
    F.shot("3062", s(27438 + k * 7.4), -14 - k * 0.5, d=0.4, lp=2600, pan=0.4 * (-1) ** k, hall=0.55)

F.finish("p12", check=[(s(25840), s(25980), "Dm"), (s(26260), s(26400), "F")], level=-7.6, fxlevel=6.0, fxunder=7.0)
