"""Mercy, Part 6 (frames 22940 to 27144): Jonah. A cello and the sea, a tide that leaves a room, one slow music box for one photograph, disaster, a cheerful tune with nothing in it, silence, and a lullaby that has lost a note."""
from mercy import DOWN, SOFT, SWELL, UP, Hollow

F = Hollow(22940, 4204, seed=47, keep=[(22940, 26100)])
s, n, c = F.s, F.n, F.c

# 60. he sits, he cannot get up
F.pad([38, 45, 50], 22960, 23626, 0.22, att=1.4, rel=1.0)
F.cello([(23030, 57, 62), (23098, 53, 50), (23152, 52, 84), (23270, 57, 40), (23314, 60, 50), (23368, 58, 44), (23416, 53, 96), (23520, 50, 100)], 0.38)
for f, q in ((23256, 38), (23450, 34)):
    n("cb", q, s(f), 2.6, 0.30, hall=0.5, att=0.5, rel=1.2, shape=SWELL)
# 61. grey water: two notes that never move; roll nine: good; the colour comes back
F.pad([41, 48, 55], 23634, 23860, 0.22, att=0.8, rel=0.6)
for i, f in enumerate(range(23650, 23850, 50)):
    n("glock", [91, 86, 88, 84][i], s(f), 2.0, 0.08, hall=0.85, rel=1.7, human=0.01)
n("vlnP", 82, s(23892), 0.5, 0.44, hall=0.5, rel=0.4, human=0)
F.dice(23890, 24000, "good")
F.pad([41, 48, 53, 57, 60, 65], 24056, 24256, 0.30, att=0.7, rel=0.8, shape=SWELL)
F.climb(24066, 24180, 53, 15, 0.26)
for f, q, d in ((24124, 77, 0.7), (24166, 81, 0.5), (24196, 84, 1.0)):
    n("ob", q, s(f), d, 0.32, hall=0.6, att=0.08, rel=0.4, shape=SWELL)
F.ticks(24070, 24142, 34, 0.12, 61)
# 62. a music box for one picture; the question without an answer
F.pad([38, 45, 53], 24268, 24700, 0.16, att=1.6, rel=1.2)
for i, f in enumerate(range(24290, 24780, 46)):
    q = [81, 77, 79, 76, 77, 74, 76, 72, 74, 69, 72][i]
    n("glock", q + 12, s(f), 1.8, 0.13, hall=0.75, rel=1.5, human=0.006); n("harp", q, s(f + 2), 1.4, 0.17, hall=0.6, rel=1.1, human=0.006)
F.noname(24536, 0.26, 30)
F.pad([34, 46, 53, 58], 24700, 25226, 0.18, att=1.4, rel=0.8)
F.cello([(24790, 62, 60), (24860, 60, 50), (24920, 58, 70), (25000, 57, 90), (25100, 55, 60), (25164, 52, 60)], 0.34)
# 63. roll ten: disaster; half a second of nothing
F.clock(25262, 25344, 0.20, 16, 50)
n("vlnP", 81, s(25292), 0.5, 0.44, hall=0.5, rel=0.4, human=0)
F.dice(25347, 25457, "disaster")
F.low(25520, 37, 0.95, 0.44)
# 64. the only time it moves fast
F.run(25582, 25690, 38, 0.34, 0.34, 5)
F.pad([38, 45, 50, 56], 25582, 25692, 0.34, att=0.2, rel=0.2, trem=True, shape=UP)
F.swell(s(25688), 1.2, -3)
F.hit(s(25690), 0.62, -2, 38)
c("tbn", [38, 45, 50, 54], s(25690), 2.0, 0.56, hall=0.65, att=0.05, rel=0.6, shape=SWELL, voices=2)
c("horn", [57, 62, 66, 69], s(25694), 1.9, 0.52, hall=0.65, att=0.1, rel=0.6, shape=SWELL, voices=2)
F.strings([38, 50, 57, 62, 66, 69, 74], s(25692), 2.1, 0.46, SWELL, att=0.1, rel=0.5)
F.fall(25730, 25822, 93, 20, 0.17)
# 65. he feels fine: a small tune that smiles all the time
P = [53, 60, 57, 60, 55, 60, 58, 60]
for i, f in enumerate(range(25872, 26092, 14)):
    n("vcP" if P[i % 8] < 56 else "vlaP", P[i % 8], s(f), 0.16, 0.34, hall=0.4, rel=0.14, human=0.003)
for f, q, d in ((25900, 77, 9), (25914, 79, 9), (25928, 81, 9), (25942, 84, 20), (25970, 82, 9), (25984, 81, 9), (25998, 79, 9), (26012, 77, 20), (26040, 79, 9), (26054, 81, 9), (26068, 84, 16)):
    n("fl", q, s(f), d / 60, 0.30, hall=0.5, att=0.02, rel=0.10, shape=DOWN); n("clS", q - 12, s(f), 0.12, 0.26, hall=0.45, rel=0.1)
    n("glock", q + 12 if q < 82 else q, s(f), 0.3, 0.09, hall=0.55, rel=0.25, human=0)
# 66. no music
# 67. four minutes, dry as a list; then only grass
for i, f in enumerate(range(26388, 26486, 14)):
    n("vcP", [43, 50, 46, 50, 41, 48, 43][i % 7], s(f), 0.16, 0.32, hall=0.35, rel=0.12, human=0.003)
for i, f in enumerate((26388, 26416, 26444, 26472)):
    n("bsnS", [55, 58, 53, 55][i], s(f), 0.14, 0.30, hall=0.4, rel=0.1)
F.pad([43, 50, 58, 62], 26488, 26580, 0.22, att=0.5, rel=0.7, shape=SWELL)
# 68. the lullaby comes back, and one note of it does not
F.pad([41, 48, 53, 60], 26590, 26950, 0.18, att=1.4, rel=1.0)
F.lullaby(26600, 26930, 42, 0.22, 0, full=False)
F.pad([34, 41, 53], 26950, 27140, 0.22, att=0.8, rel=0.8, shape=SWELL)
for f, q in ((26970, 70), (27032, 70), (27100, 65)):
    n("pno", q, s(f), 2.6, 0.26, hall=0.75, rel=1.9, human=0)
n("cb", 34, s(27030), 1.9, 0.34, hall=0.5, att=0.5, rel=0.9, shape=SWELL)

# ── recorded effects ──
F.bed("1019", s(22940), s(23630), -11, off=4, lp=3600, fi=0.4, fo=0.4, hall=0.3)
F.bed("0266", s(22940), s(23630), -17, off=6, lp=1500, fi=0.8, fo=0.6, hall=0.4)
F.shot("3116", s(22964), -5, off=0.8, d=5.0, lp=1900, hall=0.5, peak=False)
F.shot("3116", s(23440), -13, off=2.4, d=4.0, lp=900, hall=0.6, peak=False)
for i, f in enumerate((23262, 23318, 23372, 23428)):
    F.shot("1384", s(f), -15, off=0.4 + 1.1 * i, d=0.4, lp=4200, hall=0.45, pan=0.2)
F.bed("0266", s(23632), s(23860), -15, off=20, lp=700, fi=0.4, fo=0.3, hall=0.6)
F.bed("0150", s(23632), s(23860), -21, off=0.5, lp=900, fi=0.4, fo=0.3, hall=0.5)
F.shot("0581", s(23901), -10, d=1.7, lp=4600, hall=0.25, peak=False)
F.bed("0150", s(24040), s(24150), -8, off=1.5, lp=2200, fi=0.1, fo=0.5, hall=0.4, speed=0.8)
F.bed("0266", s(24040), s(24160), -11, off=30, lp=1800, fi=0.1, fo=0.7, hall=0.4)
F.bed("2715", s(24110), s(24252), -17, off=30, lp=4200, fi=0.6, fo=0.3, hall=0.3)
F.bed("1019", s(24252), s(25582), -16, off=26, lp=1900, fi=0.3, fo=0.4, hall=0.4)
F.shot("1251", s(24300), -19, off=0.6, d=0.8, lp=4200, hall=0.2, peak=False)
for f in (24620, 24980):
    F.shot("2195", s(f), -17, off=0.4, d=1.9, lp=2400, hall=0.2, peak=False)
F.shot("0581", s(25358), -9, d=1.7, lp=4600, hall=0.25, peak=False)
F.shot("0572", s(25600), -8, d=1.6, lp=3600, hall=0.4)
F.shot("1802", s(25650), -7, d=2.0, lp=3000, hall=0.4, speed=0.8)
F.bed("2443", s(25690), s(25830), -13, off=3, lp=2400, fi=0.1, fo=0.4, hall=0.3)
F.bed("2715", s(25830), s(26100), -16, off=52, lp=4600, fi=0.5, fo=0.2, hall=0.3)
for f, g in ((25852, -14), (25990, -16)):
    F.shot("3483", s(f), g, off=0.28, d=1.7, pan=-0.5, hall=0.4, peak=False)
F.shot("0013", s(25872), -13, off=0.2, d=0.8, lp=3200, hall=0.2, peak=False)
for i, f in enumerate(range(25981, 26098, 18)):
    F.shot("1845", s(f), -12, off=0.4 + 0.6 * (i % 7), d=0.3, lp=2200, pan=-0.2 + 0.1 * i, hall=0.45, peak=False)
F.bed("3322", s(26100), s(26372), -17, off=1.0, hp=1800, lp=8000, fi=0.05, fo=0.25, hall=0.12)
F.bed("0312", s(26100), s(26372), -25, off=2.0, hp=400, lp=2600, fi=0.1, fo=0.25, hall=0.15, pan=-0.4)
F.bed("2715", s(26100), s(26372), -18, off=70, lp=5200, fi=0.1, fo=0.25, hall=0.15)
F.shot("3483", s(26130), -17, off=0.28, d=1.7, pan=0.5, hall=0.25, peak=False)
F.shot("1251", s(26243), -9, off=0.6, d=0.5, lp=5200, hall=0.12, peak=False)
F.shot("0193", s(26245), -24, off=1.0, d=0.25, hp=2600, hall=0.1, peak=False)
F.bed("0266", s(26372), s(26572), -14, off=44, lp=2600, fi=0.2, fo=0.5, hall=0.3)
F.shot("2573", s(26380), -17, off=2.0, d=3.0, hall=0.3, peak=False)
for i, f in enumerate(range(26478, 26524, 11)):
    F.shot("3202", s(f), -15, off=1.0 + 0.5 * i, d=0.28, lp=3000, hall=0.2, peak=False)
F.bed("1787", s(26500), s(26572), -16, off=2, lp=3600, fi=0.3, fo=0.4, hall=0.2)
F.bed("2715", s(26572), s(27144), -22, off=90, lp=2600, fi=0.8, fo=0.8, hall=0.4)
F.bed("0007", s(26940), s(27144), -22, off=1.0, lp=2400, fi=0.6, fo=0.3, hall=0.5)

F.finish("p6", check=[(s(24120), s(24250), "F")], level=-7.6, fxlevel=6.0, fxunder=2.0)
print("notes A left out:", F.lost)
