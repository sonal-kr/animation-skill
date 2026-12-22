"""Mercy, Part 3 (frames 10334 to 15090): Nell. Winter glass, a cure that hunts too well, a silence, an empty classroom, and the first Ida's last night."""
from mercy import DOWN, SOFT, SWELL, UP, Mercy

F = Mercy(10334, 4756, seed=31)
s, n, c = F.s, F.n, F.c

# 30. frost: high glass, the cello of Bed Nine, and Ida's old tune when we see who she is
F.pad([38, 45, 57, 64], 10340, 10790, 0.18, att=1.4, rel=1.0)
for i, f in enumerate(range(10350, 10760, 46)):
    n("glock", [93, 88, 91, 86, 89, 84, 86, 81, 84][i % 9], s(f), 1.6, 0.10, hall=0.8, rel=1.4, human=0.01)
    n("harp", [81, 76, 79, 74, 77, 72, 74, 69, 72][i % 9], s(f + 23), 1.2, 0.15, hall=0.65, rel=1.0, human=0.01)
F.cello([(10566, 62, 60), (10636, 65, 40), (10690, 64, 70), (10776, 60, 46), (10830, 62, 60), (10900, 65, 44)], 0.34)
F.pad([41, 48, 57, 60, 65], 10900, 11020, 0.24, att=0.7, rel=0.9, shape=SWELL)
for o, q, d in ((10944, 72, 0.5), (10974, 77, 1.0)):
    n("ob", q, s(o), d, 0.32, hall=0.65, att=0.07, rel=0.5, shape=SWELL)
# 31. one cure for every virus; roll three
F.climb(11034, 11180, 53, 11, 0.22)
F.pad([41, 53, 57, 60], 11030, 11200, 0.22, att=0.8, rel=0.5)
F.clock(11196, 11250, 0.22, 15, 62)
n("vlnP", 82, s(11244), 0.5, 0.44, hall=0.5, rel=0.4, human=0)
F.dice(11254, 11364, "bad")
n("vlnP", 50, s(11370), 0.5, 0.66, hall=0.5, rel=0.4, human=0)
F.ticks(11432, 11504, 60, 0.12, 21)
F.pad([43, 50, 58], 11428, 11530, 0.22, att=0.3, rel=0.4)
# 32. the cost; roll four
F.pad([38, 45, 53], 11526, 11620, 0.20, att=0.5, rel=0.3)
n("vlnP", 81, s(11602), 0.5, 0.44, hall=0.5, rel=0.4, human=0)
F.dice(11616, 11726, "bad")
n("vlnP", 49, s(11732), 0.5, 0.7, hall=0.5, rel=0.4, human=0)
F.pad([38, 44, 50], 11734, 11800, 0.22, att=0.2, rel=0.5, trem=True)
# 33. the garden inside: warm, slow, under water; harp and low clarinet
F.pad([41, 48, 57, 60, 64], 11796, 12150, 0.24, att=1.2, rel=1.0)
for i, f in enumerate(range(11806, 12140, 28)):
    n("harp", [65, 72, 76, 79, 77, 72, 69, 64][i % 8], s(f), 1.6, 0.20, hall=0.7, rel=1.3, human=0.008)
n("cl", 57, s(11930), 1.5, 0.30, hall=0.65, att=0.2, rel=0.6, shape=SWELL)
n("cl", 60, s(12040), 1.4, 0.30, hall=0.65, att=0.2, rel=0.6, shape=SWELL)
# 34. the root that holds everything
F.pad([41, 48, 57, 60, 65, 69], 12150, 12516, 0.28, att=1.0, rel=0.8, shape=SWELL)
c("horn", [53, 60, 65], s(12200), 3.2, 0.36, hall=0.7, att=0.6, rel=0.9, shape=SWELL, voices=2)
for i, f in enumerate(range(12170, 12500, 22)):
    n("harp", [65, 69, 72, 77, 81, 77, 72, 69][i % 8], s(f), 1.2, 0.22, hall=0.65, rel=1.0, human=0.006)
n("vln", 81, s(12330), 2.4, 0.26, hall=0.7, att=0.7, rel=0.8, shape=SWELL, voices=2)
# 35. threads, tidy and quick; then they turn
F.run(12522, 12700, 41, 0.16, 0.12, 7)
F.pad([41, 48, 56, 63], 12690, 12780, 0.26, att=0.4, rel=0.10, trem=True, shape=UP)
F.pad([38, 44, 50], 12700, 12786, 0.30, att=0.3, rel=0.10, trem=True, shape=UP)
# 36. NO MUSIC. Only the room.
# 37. the classroom nobody came to: one toy-like line that never finds its end
for i, (f, q) in enumerate(((13226, 77), (13250, 76), (13274, 72), (13306, 74), (13340, 77), (13366, 81), (13398, 79))):
    n("glock", q + 12, s(f), 1.0, 0.13, hall=0.75, rel=0.8, human=0)
    n("pno", q, s(f), 1.2, 0.20, hall=0.65, rel=0.9, human=0)
F.pad([41, 48, 55, 60], 13240, 13540, 0.18, att=1.2, rel=0.9)
n("vln", 79, s(13440), 1.5, 0.18, hall=0.75, att=0.6, rel=0.7, shape=SWELL)
# 38. a son; then the bed again
F.lullaby(13552, 13716, 34, 0.26, 0, full=True)
F.pad([41, 48, 57, 60], 13546, 13724, 0.22, att=0.6, rel=0.7)
F.pad([38, 45, 53, 57], 13724, 13880, 0.20, att=0.6, rel=0.8)
F.cello([(13736, 57, 50), (13792, 62, 74)], 0.34)
# 39. heart, lungs, blood: three soft questions, no answer; the morning note is hers
F.pad([38, 45, 57], 13880, 14160, 0.18, att=0.9, rel=0.8)
for f, q in ((13984, 69), (14028, 67), (14075, 65)):
    n("harp", q, s(f), 1.4, 0.26, hall=0.65, rel=1.1, human=0); n("glock", q + 24, s(f + 4), 1.4, 0.10, hall=0.8, rel=1.2, human=0)
F.lullaby(14136, 14262, 42, 0.20, -5, full=False)
F.pad([41, 48, 53, 60], 14160, 14296, 0.22, att=1.0, rel=1.4)
n("glock", 93, s(14296), 3.0, 0.16, hall=0.85, rel=2.4, human=0)
n("harp", 81, s(14296), 2.6, 0.22, hall=0.75, rel=2.0, human=0)
# 40. "Nothing, really."
F.cello([(14370, 57, 54), (14430, 60, 40), (14478, 57, 70)], 0.32)
F.pad([38, 45, 53], 14360, 14660, 0.18, att=0.9, rel=0.9)
for f, q in ((14600, 69), (14626, 65), (14652, 62)):
    n("pno", q, s(f), 1.6, 0.20, hall=0.65, rel=1.3, human=0)
# 41. the lantern with no name
F.pad([38, 45, 57, 64], 14680, 14960, 0.20, att=1.0, rel=0.8)
F.noname(14760, 0.30, 34)
F.noname(14900, 0.26, 34)
F.pad([38, 45, 53, 58], 14950, 15088, 0.26, att=0.8, rel=0.5, shape=SWELL)
F.low(15012, 38, 1.0, 0.32, drum=False)

# ── recorded effects ──
F.bed("2443", s(10336), s(11020), -17, off=4, lp=1500, fi=1.0, fo=0.8, hall=0.3)
F.shot("2207", s(10352), -18, d=0.7, lp=6000, hall=0.4, peak=False)
F.shot("0581", s(11265), -10, d=1.7, lp=4600, hall=0.25, peak=False)
F.shot("0013", s(11370), -10, off=3.0, d=0.3, lp=2600, hall=0.3)
F.shot("0581", s(11627), -10, d=1.7, lp=4600, hall=0.25, peak=False)
F.shot("0013", s(11732), -10, off=3.0, d=0.3, lp=2600, hall=0.3)
F.bed("0150", s(11794), s(12520), -13, off=2, lp=900, fi=0.6, fo=0.5, hall=0.45, speed=0.6)
for i, f in enumerate(range(12190, 12500, 62)):
    F.shot("0243", s(f), -12, d=0.8, lp=500, hall=0.3, peak=False)
F.bed("0266", s(12524), s(12790), -12, off=8, lp=2600, hp=500, fi=0.3, fo=0.05, hall=0.4, speed=1.4)
F.bed("2443", s(12806), s(13206), -13, off=22, lp=1100, fi=0.8, fo=0.6, hall=0.3)
F.shot("2195", s(12960), -17, off=6.0, d=2.4, lp=2400, hall=0.3, speed=1.25, peak=False)
F.shot("0013", s(12990), -14, off=5.0, d=0.5, lp=3000, hall=0.2, peak=False)
F.bed("2715", s(13210), s(13536), -14, off=12, lp=3600, fi=0.4, fo=0.4, hall=0.3)
F.bed("0007", s(13210), s(13536), -13, off=0.5, lp=2400, fi=0.3, fo=0.3, hall=0.4)
F.bed("0150", s(13410), s(13534), -14, off=8, lp=3000, fi=0.2, fo=0.2, hall=0.2)
F.shot("0894", s(13556), -9, off=5.5, d=2.3, lp=5200, hall=0.25, peak=False)
for i, f in enumerate((13984, 14028, 14075)):
    F.shot("0243", s(f), [-9, -11, -13][i], d=0.8, lp=700, hall=0.25, peak=False)
F.bed("2195", s(13870), s(14220), -20, off=20, lp=1700, fi=0.6, fo=0.9, hall=0.25, speed=1.1)
F.shot("3483", s(14312), -17, off=0.28, d=1.7, pan=-0.6, hall=0.5, peak=False)
for i, f in enumerate((14600, 14619, 14638, 14655)):
    F.shot("1845", s(f), -17 - 2 * i, off=0.4 + 0.7 * i, d=0.3, lp=1800, pan=0.2 + 0.18 * i, hall=0.4, peak=False)
F.bed("2358", s(14672), s(14800), -16, off=0.4, lp=900, fi=0.4, fo=0.5, hall=0.5, speed=0.45)

F.finish("p3", check=[(s(12170), s(12480), "F"), (s(13560), s(13700), "F")], level=-7.6, fxlevel=6.0, fxunder=2.0)
