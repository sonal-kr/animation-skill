"""S04 week two (13873 to 20886): the man in the green jacket, the busy market, the promise"""
from shops import *

F = Shops(13873, 7013, seed=25); s, n = F.s, F.n


def green(x, y, v=0.36):
    """his own sly walk: low clarinet, half steps, always a little too close"""
    F.tune("clS", x, [(52, 1), (53, 1), (52, 1), (None, 1), (55, 1), (56, 1), (53, 2)] * max(1, int((y - x) / 120)), 15, v, stac=True)
    F.groove(x, y, [("D"), "Dm"][1:] + ["E"], 104, 0.24, 1)


F.bed("3515", s(13873), s(14462), -17, fi=0.5, fo=0.5, hall=0.35); F.shot("2561", s(14230), -20, d=4.0, hall=0.2, peak=False); green(13885, 14215); F.pad("Dm", 13880, 14220, 0.16, trem=True); F.shot("0011", s(14150), -15, d=0.5)
F.tense(14226, 14455, "E", 0.18, 24); F.shot("1384", s(say(33, "cracked") + 26), -14, d=0.5, hall=0.3); F.sting(say(33, "burned"), 0.36, (56, 59, 65))
F.bed("1002", s(14458), s(14706), -24, off=8, fi=0.3, fo=0.4, lp=2400); F.cello([(14470, 64, 40), (14512, 62, 40), (14556, 59, 56), (14640, 57, 50)], 0.4); green(14470, 14690, 0.28)
F.bed("3346", s(14700), s(15310), -18, off=30, fi=0.4, fo=0.5, hall=0.25); green(14720, 14860); F.shot("2205", s(say(35, "cold") + 6), -20, d=0.4, hall=0.2); F.tense(14866, 15110, "Dm", 0.18, 24); F.groove(15120, 15300, ["Dm", "E"], 112, 0.3, 3)
F.bed("2762", s(15305), s(15950), -19, off=40, fi=0.5, fo=0.6, hall=0.2); F.pad("Am", 15310, 15520, 0.18); F.groove(15390, 15930, ["Am", "F", "Dm", "E"], 100, 0.25, 2); green(15520, 15760, 0.26); F.coins(say(36, "$20-$100"), -16, 0.7); F.pad("E", 15780, 15940, 0.18, rel=0.4)
F.bed("3515", s(15946), s(16520), -20, off=20, fi=0.4, fo=0.6, hall=0.35); F.gpt(15960, 16140, 0.32); F.groove(15960, 16150, ["C", "F"], 108, 0.24, 2); F.coins(say(37, "everything") - 14, -14, 0.8); F.die(say(37, "roll") - 8, say(37, "thirty") + 14, "good"); F.gpt(say(37, "crowd"), 16510, 0.3)
F.bed("1002", s(16516), s(17094), -24, off=12, fi=0.4, fo=0.4, lp=2400); F.claude(16522, 16790, 0.32); F.groove(16522, 16800, ["F", "C", "Dm", "G"], 104, 0.24, 2); F.coins(say(38, "sixty"), -16, 0.6); F.shot("1742", s(say(38, "posts")), -16, d=0.2); F.die(say(38, "roll") - 8, say(38, "forty") + 12, "good"); F.pad("F", 17010, 17094, 0.22, rel=0.5)
F.bed("3346", s(17094), s(18710), -18, off=10, fi=0.5, fo=0.7, hall=0.25); F.grok(17102, 17520, 0.46); F.groove(17102, 17530, ["Am", "E", "Dm", "E"], 108, 0.3, 3); F.sting(say(39, "No"), 0.44, (57, 61, 64))
F.die(say(40, "roll") - 8, say(40, "83") + 4, "bad")
for i in range(12):
    F.shot("1742", s(say(40, "83") + 32 + i * 3.4), -19, d=0.12, hall=0.4, pan=-0.6 + 0.1 * i)
F.pad("Dm", 17914, 18190, 0.22, trem=True); F.cello([(17925, 57, 60), (17990, 60, 50), (18044, 56, 60), (18110, 53, 70)], 0.38)
F.groove(18205, 18370, ["Am", "E"], 112, 0.28, 2); F.rise(18300, 18384, 45, 0.3); F.hit(s(18384), 0.5, -3, 45); F.swell(s(18384), 0.9); F.groove(18384, 18700, ["Am", "F", "C", "E"], 124, 0.38, 4, True); F.grok(18390, 18690, 0.48); F.c("horn", [57, 60, 64], s(18384), 1.4, 0.44, hall=0.6, att=0.04, rel=0.9, shape=DOWN, voices=2); F.bed("0143", s(18205), s(18700), -18, off=1, fi=0.5, fo=0.5); F.shot("0812", s(18600), -19, d=2.0, hall=0.4, peak=False)
F.bed("1002", s(18708), s(19506), -20, off=2, fi=0.5, fo=0.7, lp=3000); F.groove(18720, 18965, ["F", "C", "Dm", "G"], 126, 0.33, 3); F.claude(18730, 18950, 0.32); F.sting(say(43, "$23"), 0.4, (56, 59, 65)); F.tense(18970, 19110, "Dm", 0.2, 16)
for w in (say(43, "wages"), say(43, "refund"), say(43, "ads")):
    F.coins(w, -14, 0.5); n("vcP", 45, s(w), 0.3, 0.4, hall=0.4, rel=0.3)
F.cello([(19300, 60, 60), (19366, 59, 40), (19410, 57, 50), (19470, 52, 40)], 0.38); F.pad("Am", 19300, 19500, 0.2)
F.bed("0370", s(19510), s(19880), -24, off=2, fi=0.5, fo=0.5, hall=0.3, lp=4500); F.gpt(19520, 19860, 0.36); F.groove(19515, 19870, ["C", "Am", "F", "G"], 116, 0.32, 4)
F.bed("0120", s(19884), s(20269), -24, off=1, lp=700, fi=0.4, fo=0.6); F.gpt(19900, 20090, 0.3); F.groove(19890, 20110, ["C", "G"], 112, 0.26, 3); F.pad("Am7", 20108, 20270, 0.18); F.n("glock", 88, s(say(45, "sends")), 1.4, 0.22, hall=0.7, rel=1.0, human=0)
# 46, 47. the promise: two notes, C and G, clean and bare. They come back broken in week three
F.bed("1046", s(20269), s(20886), -25, fi=0.6, fo=0.4, lp=2600); F.pad("C", 20274, 20540, 0.17, att=1.0, bass=False)
for f, q in ((20281, 72), (20347, 79), (20416, 72), (20501, 79)):
    n("pno", q, s(f), 2.0, 0.32, hall=0.65, rel=1.5, human=0); n("harp", q + 12, s(f), 1.6, 0.2, hall=0.6, rel=1.2, human=0)
F.pad("F", 20546, 20720, 0.18); F.claude(20560, 20700, 0.28); F.pad("Am7", 20716, 20884, 0.18, rel=0.3); n("pno", 72, s(20742), 2.0, 0.3, hall=0.65, rel=1.5, human=0); n("pno", 79, s(20806), 2.0, 0.32, hall=0.65, rel=1.5, human=0)
F.finish("p3", check=[(s(19520), s(19700), "C")], level=-9.0, fxlevel=18.0, fxunder=1.0)
