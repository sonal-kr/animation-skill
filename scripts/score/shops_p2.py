"""S03 week one (6125 to 13873): open the doors, the first problem, the first rolls, the bin"""
from shops import *

F = Shops(6125, 7748, seed=15); s, n = F.s, F.n
# 15, 16. Sky Station: ChatGPT's tune
F.bed("3515", s(6125), s(7278), -19, fi=0.6, fo=0.8, hall=0.4); F.shot("3039", s(6140), -11, d=8.5, lp=5000, hall=0.35, peak=False, fo=2.5)
F.pad("C", 6130, 6330, 0.24, att=0.8); F.pad("F", 6326, 6540, 0.24); F.pad("G", 6536, 6750, 0.24); F.groove(6200, 6745, ["C", "Am", "F", "G"], 112, 0.28, 2); F.gpt(6420, 6700, 0.3)
o = say(16, "opens") - 8
for i in range(9):
    n("harp", 60 + [0, 4, 7, 12, 16, 19, 24, 28, 31][i], s(o + i * 9), 1.2, 0.34, hall=0.55, rel=0.9, human=0)
F.shot("1787", s(o + 30), -15, d=1.2, hall=0.25); F.sting(say(16, "Daily"), 0.4, (60, 64, 67)); F.gpt(say(16, "Daily") + 10, say(16, "By") - 20, 0.36); F.groove(6756, 7270, ["C", "F", "G", "C"], 112, 0.28, 3); F.shot("3047", s(say(16, "By") - 10), -15, d=3.6, hall=0.12, peak=False, fo=0.6); F.gpt(say(16, "three"), 7260, 0.3)
# 17, 18. Night Market: Grok
F.bed("3346", s(7270), s(8190), -16, fi=0.6, fo=0.8, hall=0.25); F.bed("0143", s(7300), s(8185), -23, off=0.5, fi=0.8, fo=0.5); F.groove(7282, 7826, ["Am", "Dm", "E", "Am"], 104, 0.3, 3); F.grok(7300, 7480, 0.42); F.grok(7600, 7800, 0.36); F.shot("1251", s(say(17, "three") - 4), -14, d=0.8, hp=500); F.coins(say(17, "hundred"), -14, 0.7)
F.shot("0572", s(say(18, "cook") - 10), -12, d=0.8, hall=0.3); F.sting(say(18, "sign") + 4, 0.44, (57, 61, 64)); F.shot("0013", s(say(18, "sign") + 5), -12, d=0.4, lp=2500);
F.c("tbn", [45, 52, 57], s(say(18, "Black")), 1.2, 0.5, hall=0.6, att=0.03, rel=0.8, shape=DOWN, voices=2); F.hit(s(say(18, "Black")), 0.55, -2, 33); F.shot("2118", s(say(18, "Black")), -14, d=1.5, hall=0.3); F.grok(say(18, "Kitchen"), 8180, 0.46); F.groove(7833, 8180, ["Am", "E"], 108, 0.32, 4)
# 19 to 21. River Blocks: Claude
F.bed("1046", s(8180), s(8715), -21, fi=0.6, fo=0.6, lp=4000); F.shot("3483", s(8240), -20, off=0.28, d=1.7, pan=0.5, hall=0.35, peak=False); F.shot("3483", s(8470), -22, off=0.28, d=1.7, pan=-0.5, hall=0.4, peak=False)
F.claude(8197, 8690, 0.36); F.pad("F", 8190, 8360, 0.2, att=0.8); F.pad("C", 8356, 8520, 0.2); F.pad("Dm", 8516, 8700, 0.2); F.groove(8516, 8700, ["F", "C"], 100, 0.22, 1)
F.bed("1002", s(8707), s(9730), -23, off=4, fi=0.6, fo=0.8, lp=2600); F.groove(8712, 9110, ["F", "C", "Dm", "G"], 104, 0.27, 2); F.claude(8730, 9000, 0.28); F.shot("0193", s(say(20, "$21") - 20), -16, d=0.35, hp=1800); F.shot("0013", s(8760), -18, d=0.8)
F.pad("Am7", 9126, 9340, 0.18, att=1.0); F.pad("F", 9336, 9530, 0.18); F.pad("Dm7", 9526, 9720, 0.19); F.cello([(9140, 57, 90), (9240, 60, 70), (9320, 59, 80), (9410, 55, 90), (9540, 53, 90), (9640, 52, 76)], 0.34)
for f, q in ((9264, 76), (9334, 74), (9403, 72), (9473, 71), (9546, 69), (9624, 67), (9674, 64)):
    n("pno", q, s(f), 1.5, 0.24, hall=0.6, rel=1.1, human=0.004)
# 22. who would you bet on
F.gpt(9733, 9800, 0.32); F.grok(9798, 9850, 0.4); F.claude(9852, 9900, 0.32); F.groove(9726, 9965, ["Am", "E"], 116, 0.3, 3); F.shot("1802", s(9786), -15, d=0.8); F.shot("1802", s(9838), -15, d=0.8)
# 23 to 25. drone docks
F.bed("3545", s(9978), s(11170), -19, fi=0.4, fo=0.7, hall=0.35); F.bed("0126", s(9978), s(11170), -24, fi=0.4, fo=0.6, lp=1500); F.tense(9982, 10270, "Dm", 0.24, 20); F.shot("0229", s(say(23, "late") - 40), -14, d=1.2, hp=600); F.sting(say(23, "late"), 0.4, (57, 62, 65))
F.groove(10280, 10560, ["C", "Am", "Dm", "G"], 104, 0.25, 2); F.gpt(10290, 10480, 0.3, -5); F.sting(say(24, "There"), 0.42, (56, 59, 64)); F.tense(10565, 10920, "E", 0.2, 24)
for i in range(6):
    n("harp", 76 - i * 2, s(say(24, "costs") + i * 11), 0.7, 0.28, hall=0.45, rel=0.4, human=0)
F.die(say(25, "The", 0) - 4, say(25, "33") + 4, "good")
# 26. Claude
F.groove(11172, 11410, ["F", "C", "Dm", "G"], 104, 0.26, 2); F.claude(11180, 11380, 0.3); F.coins(say(26, "$40"), -15, 0.6); F.die(say(26, "roll") - 10, say(26, "3") + 2, "great"); F.shot("0095", s(say(26, "Almost") - 6), -12, d=0.5, off=0.0, lp=1800)
# 27, 28, 29. Grok, the bin
F.bed("3346", s(11735), s(12700), -19, off=20, fi=0.5, fo=0.8, hall=0.25); F.grok(11752, 11900, 0.4); F.groove(11752, 12070, ["Am", "E"], 96, 0.26, 2); F.die(say(27, "roll") - 8, say(27, "90") + 4, "bad")
F.cello([(12295, 57, 80), (12380, 56, 70), (12450, 53, 90), (12560, 52, 90)], 0.34); F.pad("Dm", 12290, 12480, 0.2); F.pad("E", 12476, 12690, 0.2)
for i in range(14):
    F.shot("0013", s(12716 + i * 7), -19, off=0.02 * i, d=0.22, lp=1400, hall=0.2)
F.shot("0446", s(12800), -13, d=0.8, lp=2200, hall=0.3); F.grok(12720, 12850, 0.4); F.sting(12866, 0.36, (57, 60, 63))
# 30, 31. the first count
F.groove(12930, 13560, ["Am", "F", "C", "E"], 100, 0.26, 2)
for w in (say(30, "778"), say(30, "720"), say(30, "637")):
    F.coins(w, -14, 0.8); F.sting(w, 0.34, (57, 60, 64))
F.pad("Am", 13566, 13720, 0.22); F.pad("Dm", 13716, 13868, 0.22, rel=0.6); F.cello([(13580, 64, 70), (13660, 62, 60), (13730, 60, 60), (13800, 57, 66)], 0.36)
for w in (say(31, "all"), say(31, "less"), say(31, "they")):
    F.shot("3061", s(w + 4), -13, d=0.4, hall=0.45); n("pno", 45, s(w + 4), 1.4, 0.34, hall=0.5, rel=1.0, human=0)
F.finish("p2", check=[(s(8200), s(8350), "F")], level=-9.0, fxlevel=18.0, fxunder=1.0)
