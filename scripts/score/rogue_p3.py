"""Rogue AI, Part 3 (frames 4740 to 7022): the true story played quietly on a piano, then day one with the machine running."""
from rogue import DOWN, SOFT, SWELL, Rogue

F = Rogue(4740, 2282)
s, n, c = F.s, F.n, F.c

# not science fiction
F.pad([41, 48, 53], 4750, 4960, 0.22, att=1.0, rel=0.3, trem=True)
for f, q in [(4766, 65), (4812, 68), (4860, 64), (4892, 67)]:
    n("harp", q + 12, s(f), 1.0, 0.24, hall=0.6, rel=0.8, human=0.005)
c("vlnS", [88, 89], s(4912), 0.12, 0.4, hall=0.5, rel=0.2)
F.hit(s(4990), 0.6, -1, 38)
F.hit(s(5030), 0.36, -4, 41)
# the captcha test: a plain piano line in D minor, a clock underneath
F.pad([38, 50, 57], 5040, 5360, 0.18, att=1.0, rel=0.6)
tune = [(5060, 62), (5100, 65), (5140, 64), (5180, 57), (5240, 62), (5272, 63), (5310, 62)]
for f, q in tune:
    n("pno", q, s(f), 1.3, 0.34, hall=0.55, rel=0.9, human=0.006)
for f in (5240, 5272):
    n("timp", 38, s(f), 0.6, 0.36, hall=0.45, rel=0.5, human=0)
F.tick(5150, 5900, 30, 0.11, 86)
for f, q in [(5370, 65), (5400, 69), (5440, 67), (5490, 62), (5520, 64), (5560, 65), (5600, 68)]:
    n("pno", q, s(f), 1.2, 0.32, hall=0.55, rel=0.8, human=0.006)
F.pad([38, 50, 56, 59], 5626, 5770, 0.24, att=0.8, rel=0.4, trem=True)
F.pad([38, 50, 57, 62], 5822, 5900, 0.26, att=0.1, rel=0.8)
for i, q in enumerate([74, 77, 81]):
    n("glock", q + 12, s(5822 + i * 4), 1.0, 0.22, hall=0.6, rel=0.7, human=0)
# remember that: VANTA's four notes, for the first time where they do not belong
F.motif(5900, "pno", 12, 16, 0.36, 0.5, 1.4)
# day one
F.riser(5992, 40, 77, 0.3)
F.braam(5992, 41, 1.3, 0.68)
F.machine(6022, 6430, [41, 41, 44, 46, 41, 48, 49, 40], 0.28, 0.16)
F.motif(6070, "horn", 0, 26, 0.42, 0.5, 0.9)
F.coins(6200, 6260, 14, 0.11)
F.motif(6296, "tbn", 0, 24, 0.4, 0.45, 0.8)
F.dice(6475, 6632, "fail")
for i, f in enumerate((6701, 6719, 6734)):
    n("timp", [41, 40, 38][i], s(f), 0.7, 0.42, hall=0.45, rel=0.5, human=0)
c("tbn", [40, 46], s(6799), 1.2, 0.5, hall=0.6, att=0.05, rel=0.6, shape=DOWN, voices=2)
for i in range(12):
    n("harp", 89 - i * 4, s(6810 + i * 4), 0.4, 0.3, hall=0.5, rel=0.3, human=0.003)
# people
F.pad([41, 53, 57, 60], 6908, 7022, 0.28, att=0.6, rel=0.3, shape=SWELL)
F.people(6930, ((0, 65, 0.5), (24, 69, 0.35), (44, 72, 0.9)), 0.34)

# ── recorded effects ──
F.bed("2118", s(4752), s(4912), -23, off=1, lp=1800, fi=0.6, fo=0.05, hall=0.3)
F.bed("0312", s(4912), s(4940), -18, off=1, lp=3600, fi=0.02, fo=0.1, hall=0.3)
F.boom(4990, -9)
F.shot("1251", s(5030), -11, d=0.6, lp=3000, hall=0.35)
F.hum(5140, 5362, -22, 900)
for f in (5240, 5272):
    F.shot("0134", s(f), -17, d=0.35, lp=2400, hall=0.4)
F.bed("0229", s(5364), s(5398), -15, off=2, lp=4600, fi=0.05, fo=0.1, hall=0.2)
F.shot("1742", s(5398), -10, d=0.3, lp=5000, hall=0.25)
F.bed("0229", s(5542), s(5584), -14, off=6, lp=4600, fi=0.03, fo=0.1, hall=0.2)
F.bed("0229", s(5676), s(5748), -18, off=9, lp=2600, fi=0.05, fo=0.1, hall=0.3)
F.shot("1742", s(5822), -9, d=0.3, lp=5000, hall=0.3)
F.shot("2358", s(5842), -14, d=0.8, lp=2000, hall=0.5, peak=False, speed=0.7)
F.boom(5993, -9)
F.whoosh(6194, -12, "1802", -0.3, 0.9)
F.bed("1251", s(6200), s(6240), -16, off=1.4, lp=3400, fi=0.05, fo=0.2, hall=0.3, speed=1.3)
for i, f in enumerate((6336, 6360, 6384, 6404)):
    F.whoosh(f, -18, "0572", [-0.4, 0.4][i % 2], 1.3)
F.boom(6806, -11)
F.shot("3322", s(6816), -14, d=0.9, lp=3000, hall=0.35, peak=False)
F.whoosh(6912, -15, "1796", 0, 0.8)
for i in range(8):
    F.shot("0011", s(6932 + i * 9), -22, d=0.25, lp=4600, pan=0.5 * (-1) ** i, hall=0.35)

F.finish("p3", check=[(s(5060), s(5230), "Dm"), (s(6030), s(6140), "Fm")], level=-7.6, fxlevel=6.0, fxunder=7.0)
