"""S06 week four (27984 to 35483): the offer, price fixing, seventeen dollars, one pan, ten dollars short, eighty-one, the van"""
from shops import *

F = Shops(27984, 7499, seed=45); s, n = F.s, F.n
F.bed("0266", s(27984), s(28500), -18, off=30, lp=2600, fi=0.6, fo=0.6); F.shot("2573", s(28060), -21, d=3.0, hall=0.5, peak=False, fo=1.0); F.bridge(27990, 28490, 4, 0.42); F.pad("F", 28310, 28490, 0.26, shape=UP, rel=0.5)
F.groove(28500, 29110, ["F", "C", "Dm", "G"], 104, 0.27, 2)
for i in range(3):
    F.shot("1251", s(say(65, "three") - 4 + i * 10), -17, off=0.1 * i, d=0.4, hp=600); n("glock", 77 + i * 4, s(say(65, "three") + 4 + i * 10), 0.9, 0.2, hall=0.6, rel=0.7, human=0)
for w in (say(65, "Coffee"), say(65, "clean"), say(65, "hot")):
    F.sting(w, 0.34, (57, 60, 65))
F.coins(say(65, "spend"), -13, 1.2); F.pad("Dm", 28930, 29115, 0.2, trem=True)
# 66, 67. on the footbridge
F.bed("1046", s(29120), s(29990), -22, fi=0.6, fo=0.7, lp=2600); F.pad("Cm", 29130, 29360, 0.18, trem=True); F.gpt(29210, 29330, 0.24, -12)
for f, q in ((29377, 72), (29422, 78), (29480, 72), (29516, 78)):
    n("pno", q, s(f), 1.6, 0.3, hall=0.6, rel=1.2, human=0)
F.tense(29556, 29890, "Bdim", 0.2, 22); F.pad("F", 29904, 29990, 0.3, att=0.1, rel=0.8); F.c("horn", [53, 60], s(say(67, "no")), 1.4, 0.4, hall=0.6, att=0.05, rel=1.0, shape=DOWN, voices=2); F.shot("2118", s(29990), -20, d=0.6)
F.bed("0126", s(29992), s(30680), -28, fi=0.6, fo=0.5, lp=2200); F.groove(30004, 30160, ["Am", "E"], 100, 0.24, 1); F.groove(30176, 30480, ["Dm", "Am", "Dm", "E"], 104, 0.28, 2)
for i in range(4):
    F.shot("1742", s(30194 + i * 74), -18, d=0.2, hall=0.2)
F.groove(30492, 30670, ["F", "C"], 108, 0.28, 3); F.claude(30500, 30660, 0.32)
# 69. seventeen dollars, as in the first shot
F.bed("2762", s(30677), s(31210), -23, lp=1500, fi=0.5, fo=0.6, hall=0.3); F.grok(30690, 30800, 0.32)
for w in (say(69, "rent"), say(69, "ads"), say(69, "$200")):
    F.shot("1251", s(w - 14), -16, d=0.4, hp=600); n("vcP", 45, s(w), 0.3, 0.42, hall=0.4, rel=0.3)
F.tense(31040, 31200, "Am", 0.2, 26); F.shot("0792", s(say(69, "$17") - 60), -11, d=1.0, hall=0.2); F.coins(say(69, "$17"), -13, 0.4); F.cello([(31064, 57, 50), (31126, 53, 80)], 0.36)
# 70, 71. one robot, one pan
F.pad("Dm7", 31210, 31400, 0.17, att=1.0); F.tune("bsn", 31349, [(57, 2), (60, 1), (59, 1), (57, 2), (52, 2), (53, 2)], 20, 0.38, hall=0.55); F.pad("E", 31560, 31650, 0.18)
F.tense(31656, 31925, "Dm", 0.26, 16); F.rise(31740, 31930, 38, 0.26)
for i in range(10):
    F.shot("1251", s(31670 + i * 20), -23, off=0.06 * i, d=0.3, hp=900)
F.die(say(71, "The") - 6, say(71, "48") + 4, "good")
# 72. the crew eats
F.bed("0143", s(32070), s(32210), -19, off=1, fi=0.3, fo=0.4); F.groove(32078, 32206, ["Am", "F"], 120, 0.32, 3); F.bed("0266", s(32200), s(32480), -18, off=12, lp=2400, fi=0.4, fo=0.6); F.pad("C", 32206, 32340, 0.34, att=0.5); F.pad("G", 32336, 32476, 0.34, rel=0.7); F.grok(32296, 32470, 0.44); F.c("horn", [55, 60, 64], s(32215), 2.2, 0.44, hall=0.7, att=0.12, rel=1.0, shape=SWELL, voices=2); F.coins(say(72, "back"), -15, 0.9); F.shot("2573", s(32250), -23, d=2.0, hall=0.5, peak=False, fo=0.8)
# 73. ChatGPT, again
F.groove(32486, 32700, ["C", "Am", "F", "G"], 112, 0.28, 2); F.gpt(32500, 32660, 0.34); F.shot("3233", s(say(73, "signs")), -16, d=0.8, peak=False); F.die(say(73, "roll") - 12, say(73, "5") + 4, "great"); F.shot("0812", s(say(73, "They") + 4), -10, d=3.2, hall=0.3, peak=False, fo=1.0); F.gpt(say(73, "They"), 33010, 0.36, 5); F.coins(say(73, "900"), -14, 1.0)
# 74 to 77. ten dollars short
F.bed("1002", s(33020), s(34530), -25, off=6, fi=0.6, fo=1.0, lp=1800); F.claude(33036, 33130, 0.3); F.groove(33040, 33440, ["F", "C", "Dm", "G"], 100, 0.23, 1)
for w in (say(74, "rent"), say(74, "ads"), say(74, "$40")):
    F.coins(w - 10, -14, 0.6)
F.pad("Am7", 33440, 33620, 0.17); F.cello([(33461, 60, 50), (33505, 57, 90)], 0.34); F.tense(33630, 34060, "Dm", 0.17, 28); n("glock", 88, s(say(75, "rule") + 10), 1.6, 0.2, hall=0.75, rel=1.2, human=0); F.pad("F", 33770, 34000, 0.17)
F.tense(34070, 34290, "E", 0.24, 18); n("pno", 40, s(34127), 1.8, 0.42, hall=0.5, rel=1.4, human=0); F.shot("3061", s(say(76, "80") - 2), -13, d=0.3, hall=0.4); n("harp", 68, s(say(76, "They're")), 0.8, 0.34, hall=0.5, rel=0.5, human=0); n("harp", 64, s(say(76, "80")), 1.2, 0.38, hall=0.5, rel=0.9, human=0)
F.die(say(77, "The") - 20, say(77, "81") - 22, "bad"); F.cello([(34440, 53, 40), (34478, 52, 50)], 0.42)
# 78, 79. opening day, forty minutes late
F.bed("3515", s(34530), s(35020), -14, fi=0.4, fo=0.6, hall=0.25); F.c("horn", [50, 57, 62], s(34538), 2.0, 0.46, hall=0.7, att=0.06, rel=1.0, shape=DOWN, voices=2); F.pad("D", 34536, 34740, 0.34, att=0.2); F.groove(34600, 34745, ["D", "G"], 116, 0.32, 4); F.tense(34750, 35010, "Dm", 0.28, 14)
F.cello([(35030, 57, 50), (35086, 56, 50), (35140, 53, 50), (35200, 52, 60), (35264, 50, 60), (35330, 49, 50), (35387, 45, 90)], 0.42); F.pad("Dm", 35020, 35240, 0.2); F.pad("E", 35236, 35470, 0.2, rel=0.8); F.shot("2195", s(35034), -21, d=1.6, hall=0.1, peak=False); F.shot("3233", s(say(79, "half") - 10), -14, d=0.6, peak=False); F.coins(say(79, "$300"), -14, 0.8)
F.finish("p5", check=[(s(32220), s(32330), "C")], level=-9.0, fxlevel=18.0, fxunder=1.0)
