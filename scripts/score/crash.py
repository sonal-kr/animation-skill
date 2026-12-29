"""Crash (video 11): the whole soundtrack in one piece, global frames. Recorded orchestra, recorded effects, voice first.
THE MARKET = one deep glass note that sinks with the towers. JUNIPER = a soft chime. LEDGER = a coin. CINDER = a match.
THE PLAN = plucked strings in D minor that walk like a heist. AUREN = harp and strings in F. THE LAB = clear, still, B flat.
PELL = a small waltz in F with a bicycle bell. Silence: after the key, in the five counted seconds, after 770, before the last bell."""
import json, re
from mercy import DOWN, FLAT, SOFT, SWELL, UP, Mercy

SH = {int(a): (int(b), int(c)) for a, b, c in re.findall(r"^  (\d+): \{ a: (\d+), b: (\d+)", open("src/videos/crash/cues.ts", encoding="utf8").read(), re.M)}
VO = json.load(open("src/videos/crash/voice.json", encoding="utf8"))
A = lambda n, w=0: SH[n][0] + w
B = lambda n, w=0: SH[n][1] + w


def W(n, word, k=0, d=0):
    """frame on which a word of a shot is spoken"""
    a, b = SH[n]
    hit = [f for t, f in VO if a - 4 <= f < b and re.sub(r"[^a-z0-9']", "", t.lower()) == word.lower()]
    if len(hit) <= k:
        raise SystemExit(f"word {word} is not in shot {n}: {[t for t, f in VO if a - 4 <= f < b]}")
    return hit[k] + d


F = Mercy(0, 43080, seed=11)
s, n, c = F.s, F.n, F.c
_bed = F.bed
F.bed = lambda i, a, b, g, **k: _bed(i, a, b, g + 3.5, **k)

# ── words of the piece ──
MARK = [(1000, 93), (985, 91), (970, 89), (955, 88), (945, 86), (910, 84), (895, 83), (880, 81), (850, 79), (820, 77), (805, 74), (770, 69)]


def market(f, v, vel=0.3, long=2.8):
    """the glass note of the market: high and clear at 1000, dark at 770"""
    q = min(MARK, key=lambda m: abs(m[0] - v))[1]
    if q >= 79:
        n("glock", q, s(f), long, vel * 0.8, hall=0.8, rel=2.0, human=0)
    n("harp", q - 12, s(f), long, vel, hall=0.7, rel=1.8, human=0); n("pno", q - 24, s(f), long, vel * 0.9, hall=0.6, rel=1.8, human=0)


def sink(f, a, b, dur=80, k=0.6):
    """towers go down: strings slide, low brass, a heavy landing"""
    F.fall(f, f + dur, 93, 18, 0.20); F.strings([50, 53, 57, 62], s(f - 6), dur / 60 + 0.5, 0.30 + 0.2 * k, DOWN, att=0.06, rel=0.5); F.low(f + dur * 0.62, 38, 1.4, k * 0.8)
    F.shot("1022", s(f + dur * 0.62), -17, d=1.6, lp=1500, hall=0.6, speed=0.7, peak=False); market(f, a, 0.24, 1.0); market(f + dur, b, 0.34)


def rise(f, b, dur=70):
    F.climb(f, f + dur, 50, 12, 0.24); market(f + dur, b, 0.32); F.strings([53, 57, 60, 65], s(f), dur / 60 + 0.8, 0.28, UP, att=0.3, rel=0.7)


chime = lambda f, v=0.20: [n("glock", q, s(f + i * 7), 1.6, v * (1 if i else 0.8), hall=0.7, rel=1.3, human=0) for i, q in enumerate((84, 91))]
coin = lambda f, g=-17: F.shot("0339", s(f), g, d=0.8, hp=700, lp=8000, hall=0.35)
spin = lambda f, g=-20, d=1.6: F.shot("2697", s(f), g, off=0.6, d=d, hp=500, lp=7000, hall=0.35, peak=False)
match = lambda f, g=-15: F.shot("0004", s(f), g, d=1.1, hp=300, lp=7500, hall=0.3)


def bike(f, v=0.24, k=9, up=0, pan=-0.1):
    """the bicycle bell: two small notes that shake"""
    for i in range(k):
        n("glock", (96, 100)[i % 2] + up, s(f) + i * 0.047, 0.5 if i < k - 2 else 1.6, v * (1.0 if i % 2 == 0 else 0.8) * (1 - 0.045 * i), hall=0.5, rel=0.4 if i < k - 2 else 1.3, human=0, pan=pan)


def plan(a, b, step=15, root=38, v=0.27, ans=True, high=False):
    """the heist: plucked bass that walks, a bassoon that asks, a clarinet that knows better"""
    ln, f, i = (0, 7, 12, 7, 10, 7, 5, 3, 0, 7, 12, 14, 15, 12, 8, 7), a, 0
    while f < b - 5:
        q = root + ln[i % 16]
        n("vcP", q + 12, s(f), 0.4, v * (1.15 if i % 4 == 0 else 0.85), hall=0.4, rel=0.3, human=0.004)
        if i % 4 == 0:
            n("cbP", max(28, q - 12) if q - 12 >= 28 else q, s(f), 0.5, v, hall=0.4, rel=0.3, human=0.004)
        if ans and i % 16 in (6, 7, 9):
            n("bsnS", root + 12 + ln[(i + 5) % 16], s(f), 0.16, v * 0.95, hall=0.45, rel=0.15, human=0.004)
        if ans and i % 16 in (13, 14, 15):
            n("clS", root + 36 + ln[(i + 3) % 16] - 12, s(f), 0.16, v * 0.9, hall=0.5, rel=0.15, human=0.004)
        if high and i % 2 == 1:
            n("vlnP", root + 36 + ln[(i + 2) % 16], s(f), 0.2, v * 0.6, hall=0.45, rel=0.2, human=0.004)
        f, i = f + step, i + 1


def auren(a, b, v=0.20, step=12, root=41, roots=(0, 5, 9, 7), tune=True):
    """the city: harp in broken chords, plucked bass, now and then a flute"""
    pat, f, i = (0, 7, 12, 16, 19, 16, 12, 7), a, 0
    while f < b - 5:
        r = root + roots[(i // 8) % len(roots)] - (12 if roots[(i // 8) % len(roots)] > 7 else 0)
        minor = roots[(i // 8) % len(roots)] == 9
        q = pat[i % 8]; q = 15 if minor and q == 16 else q
        n("harp", r + 12 + q, s(f), 0.6, v * (1.2 if i % 4 == 0 else 0.85), hall=0.5, rel=0.5, human=0.004)
        if i % 8 == 0:
            n("vcP", r + 12, s(f), 0.7, v + 0.1, hall=0.4, rel=0.5, human=0.004); n("cbP", r if r >= 28 else r + 12, s(f), 0.7, v + 0.06, hall=0.4, rel=0.5, human=0.004)
        if i % 8 == 4:
            n("vcP", r + 19, s(f), 0.5, v + 0.05, hall=0.4, rel=0.4, human=0.004)
        f, i = f + step, i + 1
    if tune:
        for i, q in enumerate((77, 81, 84, 82, 81, 79, 77, 72)):
            if a + 40 + i * 24 < b - 24:
                n("fl", q, s(a + 40 + i * 24), 0.56, 0.32, hall=0.6, att=0.06, rel=0.35, shape=SWELL)


def lab(a, b, v=0.17):
    """the white room: still chords, one drop of glass now and then"""
    F.pad([46, 53, 58, 62], a, b, v, att=0.8, rel=0.7); f, i = a + 10, 0
    while f < b - 30:
        n("glock", (89, 86, 94, 91, 82)[i % 5], s(f), 1.4, 0.10, hall=0.75, rel=1.1, human=0, pan=-0.3 + 0.15 * (i % 5)); n("vlaP", (58, 62, 65, 69)[i % 4], s(f + 22), 0.3, 0.17, hall=0.45, rel=0.25, human=0.004); f, i = f + 44, i + 1


def pell(a, b, step=17, v=0.25, tune=True, minor=False):
    """a small waltz on two wheels"""
    ch = [(41, 57, 60), (46, 58, 62), (48, 58, 64), (41, 57, 60)] if not minor else [(38, 57, 62), (43, 58, 62), (45, 57, 61), (38, 57, 62)]
    f, i = a, 0
    while f < b - 6:
        x, y, z = ch[(i // 3) % 4]
        if i % 3 == 0:
            n("vcP", x, s(f), 0.5, v + 0.06, hall=0.4, rel=0.4, human=0.004)
        else:
            n("vlaP", y, s(f), 0.25, v * 0.8, hall=0.45, rel=0.2, human=0.004); n("vlaP", z, s(f), 0.25, v * 0.8, hall=0.45, rel=0.2, human=0.004)
        f, i = f + step, i + 1
    if tune:
        for i, (q, d) in enumerate(((72, 2), (77, 1), (81, 2), (79, 1), (77, 2), (74, 1), (72, 3))):
            t = a + step * (3 + sum((2, 1, 2, 1, 2, 1, 3)[:i]))
            if t < b - 20:
                n("cl", q, s(t), d * step / 60 * 0.95, 0.34, hall=0.55, att=0.04, rel=0.25, shape=SWELL)


def gate(f, g=-15):
    """the camera goes through something"""
    F.shot("1802", s(f), g - 3, d=1.6, lp=3400, hall=0.55, speed=0.9, peak=True)


def fly(f, g=-18):
    F.shot("0572", s(f), g, d=1.2, lp=2600, hall=0.5, speed=0.72, peak=True)


def roll(ask, start, hit, res):
    """a small bell when the odds are named, clockwork while the die runs, one breath of nothing, the answer"""
    n("glock", 86, s(ask), 1.4, 0.15, hall=0.7, rel=1.1, human=0); F.shot("0581", s(start + 8), -17, d=min(1.3, max(0.3, (hit - start) / 60 - 0.1)), lp=4600, hall=0.3, peak=False); F.dice(start, hit, "good" if res == "great" else res)
    if res == "great":
        F.climb(hit + 6, hit + 60, 53, 12, 0.26); c("horn", [57, 60, 65], s(hit + 4), 1.5, 0.44, hall=0.7, att=0.06, rel=0.7, shape=DOWN, voices=2)


def dread(a, b, v=0.2, notes=(38, 45, 50, 53), up=True):
    F.pad(list(notes), a, b, v, att=0.6, rel=0.3, trem=True, shape=UP if up else SOFT)


rain = lambda a, b, g=-21, lp=5200: F.bed("1019", s(a), s(b), g, off=4, lp=lp, fi=0.7, fo=0.7)
crowd = lambda a, b, g=-24, off=6: F.bed("3515", s(a), s(b), g, off=off, lp=2800, fi=0.6, fo=0.7)
water = lambda a, b, g=-22: F.bed("1046", s(a), s(b), g, off=3, lp=3600, fi=0.6, fo=0.7)
gulls = lambda a, b, g=-25, off=2: F.bed("2573", s(a), s(b), g, off=off, hp=500, lp=6500, fi=0.7, fo=0.8)
wind = lambda a, b, g=-24, off=8, lp=1600: F.bed("0147", s(a), s(b), g, off=off, lp=lp, fi=0.7, fo=0.7)
cup = lambda f, g=-20: F.shot("0627", s(f), g, d=0.5, lp=4600, hall=0.25)
click = lambda f, g=-19: F.shot("0026", s(f), g, d=0.3, lp=4600, hall=0.25)
thunder = lambda f, g=-13: F.shot("3116", s(f), g, off=0.6, d=4.2, lp=2000, hall=0.45, peak=False)
def horn(notes, f, d, v=0.42, sh=SWELL): c("horn", notes, s(f), d, v, hall=0.7, att=0.3, rel=0.7, shape=sh, voices=2)
def bars(*l):
    """chord after chord, each to the start of the next: (frame, notes)…, last frame"""
    for (a, q), nx in zip(l, l[1:]):
        F.strings(q, s(a), (nx[0] - a) / 60 + 0.25, 0.29, SWELL, att=0.35, rel=0.6)

# ═══ S01 the offer ═══════════════════════════════════════════════════════════
water(0, 300, -20); gulls(0, 300, -23); F.pad([41, 48, 57], 0, 170, 0.20, att=0.4, rel=0.4); F.run(20, 300, 38, 0.16, 0.30, 8); n("pno", 38, s(3), 3.0, 0.40, hall=0.6, rel=1.8, human=0)
for i in range(6):
    n("glock", (84, 88, 91, 88, 91, 96)[i], s(W(1, "offer", 0, -6) + i * 5), 1.2, 0.15, hall=0.6, rel=0.9, human=0, pan=-0.5 + 0.2 * i)
coin(W(1, "offer", 0, 2), -16); gate(300)
F.run(304, 430, 38, 0.30, 0.24, 7); sink(W(2, "140", 0, -30), 910, 770, 130, 0.72); F.swell(s(W(2, "140")), 1.0, -6)
gate(564); F.clock(570, 696, 0.30, 7, 62); F.pad([38, 45, 50], 566, 696, 0.2, att=0.2, rel=0.3)
for w in ("hack", "locks"):
    click(W(3, w, 0, 4), -20)
fly(696); dread(700, W(4, "cheap"), 0.24, (38, 45, 51, 56)); F.climb(W(4, "panic", 1), W(4, "cheap", 0, 10), 50, 10, 0.24); F.shot("0359", s(W(4, "panic", 1)), -21, d=0.6, lp=3600, hall=0.3, peak=False)
F.shot("0026", s(W(4, "cheap", 0, 14)), -7, d=0.35, lp=5200, hall=0.35)
# ── nothing: the screen is black ──
F.pad([38, 45], 962, 1130, 0.18, att=0.8, rel=0.3)
for i, q in enumerate((74, 81, 86)):
    n("harp", q, s(966 + i * 9), 1.6, 0.24, hall=0.65, rel=1.2, human=0)
plan(980, 1300, 15, 38, 0.27); chime(W(5, "three")); coin(W(5, "ais", 0, 6), -18); match(W(5, "a", 0, 8), -18); F.shot("1845", s(1000), -23, off=0.4, d=3.4, lp=2400, hall=0.4, peak=False); F.low(W(5, "crash"), 38, 1.6, 0.6); F.climb(W(5, "stock"), 1320, 50, 8, 0.22)
gate(1320); plan(1326, 1520, 13, 38, 0.24, False); F.shot("2205", s(W(6, "half")), -12, d=1.1, lp=6500, hall=0.4); F.hit(s(W(6, "half")), 0.5, -3, 38)
dread(1520, 1640, 0.2, (38, 45, 53)); match(W(6, "never", 0, -14), -17); n("vlaT", 65, s(W(6, "lie")), 1.0, 0.24, hall=0.6, att=0.2, rel=0.2, shape=UP)
F.pad([38, 45, 50], 1648, 1757, 0.24, att=0.3, rel=0.3, trem=True, shape=UP); sink(W(6, "did", 0, -14), 910, 770, 60, 0.7)
F.pad([38, 45, 53], 1760, 1960, 0.18, att=0.7, rel=0.6); F.clock(W(7, "two"), W(7, "ai", 0, 20), 0.18, 15, 57); n("cl", 74, s(W(7, "same")), 1.2, 0.32, hall=0.55, att=0.08, rel=0.4, shape=SWELL)
F.pad([41, 48, 57, 60], W(7, "saved", 0, -10), 2219, 0.2, att=0.6, rel=0.5); bike(W(7, "city", 0, 10), 0.13, 7); F.climb(2130, 2219, 53, 10, 0.24); F.swell(s(2219), 1.4, -5)

# ═══ S02 the rules ═══════════════════════════════════════════════════════════
F.hit(s(2219), 0.5, -4, 41); auren(2219, 2648, 0.21, 12); bars((2219, [41, 53, 57, 60, 65, 69]), (2360, [46, 53, 58, 62, 65, 70]), (2500, [45, 52, 57, 60, 64, 69]), (2640, [])); horn([57, 60, 65], 2250, 2.4); gulls(2219, 2620, -21); water(2219, 2560, -21); fly(2560, -17)
F.shot("3545", s(2400), -25, off=2, d=2.4, lp=2600, hall=0.3, peak=False)
F.pad([41, 48, 57, 60], 2650, 2880, 0.2, att=0.5, rel=0.6); horn([53, 57, 60, 65], W(9, "floor", 0, -20), 1.8)
for i in range(26):
    n("glock", (89, 93, 96, 91, 98, 94)[i % 6], s(W(9, "five") + i * 5), 0.3, 0.10 + 0.002 * i, hall=0.6, rel=0.25, human=0, pan=-0.6 + 0.045 * i)
auren(W(9, "one", 0, -6), 3076, 0.18, 12, tune=False)
F.climb(W(10, "grows", 0, -26), W(10, "grows", 0, 24), 53, 12, 0.3); market(W(10, "grows", 0, 16), 1000, 0.32); F.fall(W(10, "sinks", 0, -26), W(10, "sinks", 0, 10), 89, 12, 0.24); n("pno", 41, s(W(10, "sinks", 0, 10)), 2.0, 0.34, hall=0.5, rel=1.4, human=0); F.pad([41, 48, 53], 3080, 3344, 0.17, att=0.6, rel=0.5)
F.run(3344, 3540, 41, 0.18, 0.26, 8); horn([53, 60, 65], W(11, "trillion"), 1.8); F.strings([41, 53, 60, 65, 69], s(W(11, "trillion")), 2.4, 0.38, SWELL, att=0.3, rel=0.8); market(W(11, "thousand"), 1000, 0.36); n("harp", 84, s(W(11, "one", 1)), 1.6, 0.26, hall=0.6, rel=1.2, human=0); F.shot("0026", s(W(11, "point", 0, 6)), -21, d=0.3, lp=3600, hall=0.4); auren(3590, 3850, 0.15, 14, tune=False)
dread(3860, 4000, 0.17, (38, 45, 50)); n("vlnT", 74, s(W(12, "800", 0, -20)), 2.6, 0.22, hall=0.6, att=0.5, rel=0.4, shape=SWELL); n("vc", 38, s(W(12, "800")), 2.6, 0.38, hall=0.55, att=0.1, rel=0.6, shape=SWELL)
F.shot("3061", s(W(12, "lock")), -12, d=0.6, lp=2600, hall=0.45, speed=0.8); F.shot("3061", s(W(12, "stops")), -14, d=0.6, lp=2600, hall=0.45, speed=0.72); F.low(W(12, "crash"), 38, 1.7, 0.66)
plan(4240, 4589, 17, 41, 0.22, False); F.pad([46, 53, 58], 4240, 4500, 0.15, att=0.7, rel=0.5); F.shot("2358", s(W(13, "shuts", 0, -14)), -14, off=0.2, d=1.0, lp=2600, hall=0.5, speed=0.8, peak=False)
plan(4596, 4900, 15, 38, 0.24); n("harp", 86, s(W(14, "one")), 1.4, 0.26, hall=0.6, rel=1.1, human=0); cup(W(14, "one", 0, 0), -21); F.climb(W(14, "has", 1), W(14, "200", 0, 20), 38, 18, 0.26); F.strings([38, 50, 57, 62, 69], s(W(14, "200")), 1.4, 0.36, SWELL, att=0.2, rel=0.6)
F.pad([41, 48, 57, 60, 64], 5032, 5374, 0.18, att=0.6, rel=0.5); chime(W(15, "juniper"), 0.22); chime(W(15, "asks"), 0.18); F.shot("2905", s(W(15, "asks", 0, -14)), -23, d=0.7, lp=4600, hall=0.2, peak=False)
gate(5374); plan(5380, 5497, 13, 38, 0.27, False); coin(W(16, "price"), -15); cup(W(16, "everything"), -20)
gate(5497); plan(5502, 5720, 15, 45, 0.23); match(W(17, "cinder", 0, 4), -13); F.shot("0792", s(W(17, "rule", 0, -8)), -17, off=0.1, d=0.7, lp=3800, hall=0.3, peak=False)
F.pad([45, 52, 57], 5700, 5910, 0.18, att=0.5, rel=0.4); n("vc", 45, s(W(17, "never")), 1.4, 0.36, hall=0.55, att=0.1, rel=0.5, shape=SWELL); n("vc", 50, s(W(17, "false")), 1.0, 0.36, hall=0.55, att=0.1, rel=0.5, shape=SWELL)
gate(5910); F.clock(5916, 6227, 0.22, 15, 57); F.pad([38, 45, 53], 5920, 6227, 0.16, att=0.8, rel=0.5); F.bed("2118", s(5915), s(6830), -30, off=1, lp=900, fi=0.6, fo=0.6)
n("glock", 86, s(W(19, "odds")), 1.4, 0.17, hall=0.7, rel=1.1, human=0); F.shot("2358", s(W(19, "die", 0, -30)), -17, off=0.2, d=0.6, lp=3000, hall=0.4, speed=1.2, peak=False); F.dice(W(19, "die"), W(19, "decides", 0, 4), "good"); F.clock(W(19, "roll"), W(19, "12", 0, -6), 0.2, 12, 57)
for i in range(12):
    n("glock", (77, 79, 81, 82, 84, 86, 88, 89, 91, 93, 94, 96)[i], s(W(19, "12") + i * 5), 0.7, 0.15, hall=0.6, rel=0.5, human=0, pan=-0.5 + 0.09 * i)
F.low(W(19, "no", 0, 2), 38, 1.2, 0.4, False)
gate(6844); F.pad([41, 48, 57, 60], 6850, 7060, 0.2, att=0.5, rel=0.5); n("ob", 72, s(W(20, "noor")), 0.9, 0.32, hall=0.6, att=0.08, rel=0.3, shape=SWELL); n("ob", 77, s(W(20, "control")), 1.1, 0.32, hall=0.6, att=0.08, rel=0.4, shape=SWELL)
dread(W(20, "key", 0, -16), 7310, 0.17, (38, 45, 50)); F.shot("0359", s(W(20, "key")), -20, d=0.6, lp=4200, hall=0.4, peak=False); n("harp", 74, s(W(20, "key")), 1.8, 0.28, hall=0.65, rel=1.4, human=0); n("harp", 69, s(W(20, "used")), 1.8, 0.24, hall=0.65, rel=1.4, human=0)
gate(7320); pell(7326, 7640, 16, 0.26); bike(W(21, "bicycles", 0, 4), 0.19, 9); crowd(7330, 7600, -27); F.bed("0950", s(7330), s(7560), -33, off=1, lp=3800, fi=0.4, fo=0.4)
fly(7640, -19); F.pad([41, 48, 57], 7640, 7800, 0.17, att=0.6, rel=0.5); n("vlnP", 77, s(W(22, "small")), 0.3, 0.3, hall=0.5, rel=0.25, human=0); n("vlnP", 72, s(W(22, "coffee")), 0.3, 0.3, hall=0.5, rel=0.25, human=0); cup(W(22, "cup"), -19)
auren(7943, W(23, "bell", 0, -14), 0.2, 12, tune=False); F.strings([41, 53, 60, 65, 69], s(7960), 2.6, 0.32, UP, att=0.5, rel=0.12); bike(W(23, "bell", 0, -2), 0.36, 12); F.shot("2113", s(W(23, "bell", 0, -2)), -24, d=1.2, hp=1500, hall=0.5)
bars((W(23, "bell", 0, 6), [41, 53, 57, 60, 65]), (W(23, "pell", 0, -6), [46, 53, 58, 62, 65]), (8310, [])); pell(W(23, "pell", 0, -8), 8302, 16, 0.22, False)

# ═══ S03 week one ════════════════════════════════════════════════════════════
F.pad([41, 48, 57, 60], 8306, 8560, 0.18, att=0.6, rel=0.5); chime(W(24, "juniper"), 0.24); plan(8420, 8820, 16, 41, 0.22); chime(W(24, "may"), 0.18); fly(W(24, "shares", 0, 10), -21); dread(W(24, "see", 0, -20), 8820, 0.17, (41, 48, 56))
n("cl", 74, s(W(25, "twice")), 0.5, 0.34, hall=0.5, att=0.03, rel=0.2, shape=DOWN); n("cl", 69, s(W(25, "twice", 0, 20)), 0.6, 0.34, hall=0.5, att=0.03, rel=0.2, shape=DOWN); plan(8830, 9060, 17, 41, 0.2, False); chime(W(25, "yes"), 0.2); F.climb(9040, 9095, 50, 8, 0.22)
roll(W(26, "odds"), W(26, "role", 0, -30), W(26, "51", 0, 2), "good"); sink(W(26, "40", 0, -8), 1000, 960, 74, 0.5)
gate(9486); plan(9492, 9860, 14, 38, 0.28, True, True); coin(W(27, "ledger"), -15)
for i in range(7):
    coin(W(27, "bets") + i * 9, -20 - i % 2)
dread(W(27, "then", 0, -8), 10067, 0.25, (38, 45, 51)); F.run(W(27, "then"), 10067, 38, 0.22, 0.3, 7)
gate(10067); roll(W(28, "odds"), W(28, "role", 0, -16), W(28, "100", 0, 2), "disaster"); F.shot("1643", s(W(28, "100", 0, 6)), -13, d=1.0, lp=6000, hall=0.4); dread(W(28, "the", 1, 0), 10440, 0.2, (38, 39, 45))
crowd(10450, 10800, -23); F.run(10450, W(29, "jumps"), 41, 0.2, 0.26, 7); rise(W(29, "jumps", 0, -6), 1000, 80); F.shot("0193", s(W(29, "rush")), -21, d=1.0, hp=700, hall=0.3)
gate(10811); n("tbn", 45, s(W(30, "500") if False else 10822), 0.8, 0.40, hall=0.5, att=0.03, rel=0.4, shape=DOWN); n("tbn", 41, s(10870), 1.2, 0.42, hall=0.5, att=0.03, rel=0.5, shape=DOWN); F.shot("0193", s(W(30, "gone", 0, -20)), -16, d=1.1, hp=500, hall=0.35); plan(W(30, "gone"), 11051, 18, 38, 0.2, False)
F.pad([38, 45, 53], 11056, 11400, 0.17, att=0.8, rel=0.5); F.shot("3233", s(W(31, "writes")), -21, off=0.4, d=2.6, hp=400, lp=6000, hall=0.15, peak=False); nell = [(W(31, "i"), 50, 40), (W(31, "half"), 53, 40), (W(31, "one"), 57, 34), (W(31, "lesson"), 55, 50)]; F.cello(nell, 0.36); plan(W(31, "intend"), 11488, 14, 38, 0.26); coin(W(31, "bargain"), -14)
gate(11488); lab(11496, 12036); F.fall(W(32, "sold", 0, 20), W(32, "contracts"), 94, 14, 0.18); F.clock(W(32, "in", 2), 12036, 0.18, 9, 58)
F.shot("0771", s(W(33, "trillion")), -17, d=1.2, lp=6000, hall=0.4); F.low(W(33, "vanished"), 34, 1.6, 0.42, False); lab(12200, 12479); F.shot("2697", s(W(33, "one")), -18, off=2.0, d=1.6, hp=500, hall=0.4, peak=False); coin(W(33, "cent"), -18)
lab(12480, 12650); F.climb(W(34, "came"), W(34, "fast"), 58, 10, 0.2); F.pad([43, 50, 58, 62], 12620, 13000, 0.18, att=0.8, rel=0.5); F.shot("0150", s(W(34, "four")), -24, off=0.3, d=2.4, lp=3000, hall=0.4, peak=False); n("vlnT", 74, s(W(34, "who")), 1.2, 0.24, hall=0.6, att=0.5, rel=0.1, shape=UP)
gate(13010); match(W(35, "cinder", 0, 6), -13); plan(13040, 13370, 16, 45, 0.24); n("vc", 45, s(W(35, "you", 1)), 1.0, 0.34, hall=0.55, att=0.1, rel=0.4, shape=SWELL); n("vc", 52, s(W(35, "people")), 1.2, 0.38, hall=0.55, att=0.1, rel=0.5, shape=SWELL)
F.run(13376, W(36, "night"), 45, 0.18, 0.24, 7); F.shot("1251", s(W(36, "reports")), -21, off=0.4, d=2.2, hp=500, lp=6500, hall=0.3, peak=False); F.pad([45, 52, 57], W(36, "finds", 0, -10), 13907, 0.2, att=0.5, rel=0.4, trem=True, shape=UP); F.shot("0792", s(W(36, "finds")), -19, off=0.1, d=0.6, lp=3800, hall=0.3, peak=False); match(W(36, "twice", 0, -20), -16)
gate(13907); auren(13912, 14060, 0.16, 13, 45, tune=False); n("clS", 76, s(W(37, "true")), 0.16, 0.4, hall=0.5, rel=0.15, human=0); roll(W(37, "odds"), W(37, "roll", 0, -40), W(37, "43", 0, 2), "good"); gate(14248); sink(W(38, "40", 0, -8), 1000, 960, 58, 0.55)
fly(14368, -18); auren(14370, 14808, 0.2, 12); bars((14372, [41, 53, 57, 60, 65]), (14500, [46, 53, 58, 62, 65]), (14640, [48, 52, 55, 60, 64, 72]), (14800, [])); gulls(14380, 14760, -23, 12); water(14390, 14740, -23); market(W(39, "980"), 980, 0.32)
F.pad([38, 45, 53, 57], 14812, 15220, 0.18, att=0.6, rel=0.5); chime(W(40, "three", 0, 0), 0.18); coin(W(40, "three", 1), -19); match(W(40, "one", 0), -19); n("vc", 50, s(W(40, "didn't")), 1.6, 0.34, hall=0.6, att=0.2, rel=0.6, shape=SWELL)

# ═══ S04 week two: wind ══════════════════════════════════════════════════════
F.hit(s(15220), 0.4, -6, 38); wind(15220, 16280, -24); plan(15230, 15660, 15, 38, 0.24); F.shot("3062", s(W(41, "limit", 0, 6)), -14, d=0.5, lp=3600, hall=0.35); F.shot("1126", s(W(41, "limit", 0, 40)), -24, off=0.5, d=2.0, lp=1800, hall=0.4, peak=False)
F.swell(s(15800), 1.4, -8); coin(W(42, "ledger"), -16); plan(15690, 16030, 14, 38, 0.27); fly(15760, -17); n("clS", 74, s(W(42, "queue")), 0.16, 0.42, hall=0.5, rel=0.15, human=0); n("clS", 70, s(W(42, "queue", 0, 14)), 0.16, 0.42, hall=0.5, rel=0.15, human=0)
crowd(15860, 17130, -23)
for i in range(5):
    coin(W(43, "pays") + i * 11, -20)
F.pad([38, 45, 50, 56], W(43, "they", 0, -10), 16282, 0.18, att=0.6, rel=0.4, trem=True, shape=UP); n("bsn", 50, s(W(43, "have")), 0.6, 0.36, hall=0.5, att=0.05, rel=0.3, shape=DOWN); n("bsn", 45, s(W(43, "to", 1)), 0.9, 0.36, hall=0.5, att=0.05, rel=0.3, shape=DOWN)
gate(16282); F.pad([41, 48, 57], 16290, 16440, 0.18, att=0.4, rel=0.3); cup(16330, -22); n("vlnT", 76, s(W(44, "think", 0, -10)), 0.7, 0.24, hall=0.6, att=0.3, rel=0.05, shape=UP)
gate(16439); roll(W(45, "odds"), W(45, "roll", 0, -8), W(45, "70", 0, 2), "bad"); pell(W(45, "and", 0, -10), 17130, 16, 0.24); cup(W(46, "coffee", 0, -10), -19); cup(W(46, "coffee", 0, 22), -21); rise(W(46, "40", 0, -4), 995, 70)
F.shot("0011", s(W(47, "photo", 0, -2)), -12, d=0.6, lp=7000, hall=0.3); F.low(W(47, "photo", 0, 4), 38, 1.0, 0.36, False); dread(W(47, "remember", 0, -10), 17364, 0.22, (38, 45, 51)); n("vc", 50, s(W(47, "photo", 1)), 1.4, 0.38, hall=0.6, att=0.15, rel=0.6, shape=SWELL)
fly(17364, -20); F.pad([41, 48, 57, 60], 17370, 17600, 0.18, att=0.5, rel=0.5); chime(W(48, "juniper"), 0.22); plan(17470, 17820, 16, 41, 0.23); chime(W(48, "could"), 0.18); F.fall(W(48, "crash", 0, -6), W(48, "crash", 0, 40), 89, 12, 0.22); n("clS", 77, s(W(48, "loves")), 0.16, 0.4, hall=0.5, rel=0.15, human=0); n("clS", 81, s(W(48, "loves", 0, 12)), 0.16, 0.4, hall=0.5, rel=0.15, human=0)
gate(17824); F.bed("1072", s(17826), s(18000), -21, off=6, lp=3200, fi=0.2, fo=0.5); horn([53, 57, 60, 65], 17836, 1.4); F.shot("0812", s(17830), -23, d=2.2, lp=3400, hall=0.5, fo=1.0, peak=False); chime(W(49, "loudspeakers"), 0.24); F.pad([41, 48, 55, 62], 17920, 18180, 0.18, att=0.6, rel=0.5); chime(W(49, "only"), 0.2)
gate(18184); F.pad([38, 45, 53, 60], 18190, 18458, 0.18, att=0.7, rel=0.5); F.ticks(18200, 18440, 90, 0.11, 3); n("vln", 81, s(W(50, "never")), 1.6, 0.22, hall=0.75, att=0.4, rel=0.8, shape=SWELL)
gate(18458); roll(W(51, "odds"), W(51, "roll", 0, -8), W(51, "48", 0, 2), "good"); plan(W(51, "safest", 0, 0), W(51, "costs"), 14, 41, 0.22); sink(W(51, "40", 0, -30), 995, 955, 100, 0.6)
gate(18942); match(W(52, "cinder"), -13); plan(18970, W(52, "if", 0, -6), 15, 45, 0.24); dread(W(52, "if"), 19274, 0.22, (38, 45, 53)); fly(W(52, "everyone"), -18); wind(19080, 19360, -21, 14, 2400); n("vc", 45, s(W(52, "nobody")), 2.0, 0.38, hall=0.6, att=0.2, rel=0.6, shape=SWELL)
crowd(19360, 19720, -25, 20); roll(W(53, "odds"), W(53, "roll", 0, -20), W(53, "83", 0, 2), "bad"); n("bsnS", 53, s(W(53, "points")), 0.2, 0.4, hall=0.4, rel=0.15, human=0); market(W(53, "high"), 970, 0.3); cup(W(53, "true"), -20)
fly(19700, -17); auren(19720, 20000, 0.19, 12, tune=False); F.strings([41, 53, 57, 60, 65], s(19730), 3.2, 0.28, SWELL, att=0.6, rel=0.7); market(W(54, "985"), 985, 0.32); gulls(19740, 19980, -24, 20)
gate(20008); pell(20012, 20717, 15, 0.27); bike(W(55, "bicycles"), 0.2, 9); horn([57, 60, 65], W(55, "best"), 1.8); F.strings([41, 53, 60, 65, 69], s(W(55, "best")), 2.2, 0.32, SWELL, att=0.3, rel=0.7); rise(W(55, "tower", 0, -10), 1000, 60); cup(W(55, "cups"), -19); crowd(20015, 20480, -26)
n("vc", 53, s(W(56, "borrows")), 1.4, 0.34, hall=0.55, att=0.15, rel=0.5, shape=SWELL); n("vc", 50, s(W(56, "machine")), 1.4, 0.34, hall=0.55, att=0.15, rel=0.5, shape=SWELL); F.shot("3233", s(W(56, "money", 0, 10)), -23, off=0.4, d=0.8, hp=400, lp=6000, hall=0.15, peak=False); dread(W(56, "tidewater", 0, -20), 20717, 0.22, (38, 45, 51))

# ═══ S05 week three: storm ═══════════════════════════════════════════════════
thunder(20722, -11); rain(20717, 21565, -19); F.pad([38, 45, 50], 20720, 21300, 0.19, att=0.7, rel=0.4); F.clock(20760, 21300, 0.19, 15, 50); n("vlnT", 74, s(W(57, "photo", 0, -20)), 1.4, 0.24, hall=0.6, att=0.5, rel=0.3, shape=SWELL); F.shot("0011", s(W(57, "photo")), -20, d=0.5, lp=5000, hall=0.6)
water(20980, 21300, -23); F.ticks(W(58, "name"), 21230, 26, 0.10, 5); n("vc", 50, s(W(58, "no")), 1.4, 0.34, hall=0.6, att=0.2, rel=0.5, shape=SWELL); n("vc", 49, s(W(58, "no", 1)), 1.6, 0.34, hall=0.6, att=0.2, rel=0.5, shape=SWELL)
F.run(21240, 21565, 38, 0.18, 0.36, 8); crowd(21308, 21560, -20, 2); F.low(W(59, "nobody's"), 38, 1.6, 0.5); thunder(W(59, "paying"), -15)
gate(21565); sink(W(60, "40", 0, -4), 985, 945, 90, 0.62); F.shot("2207", s(W(60, "40", 0, 8)), -17, d=1.4, lp=5000, hall=0.5, peak=False); F.bed("1019", s(21570), s(21775), -29, off=20, lp=1200, fi=0.3, fo=0.3); dread(W(60, "before", 0, 10), 21775, 0.2, (38, 45, 53))
gate(21775); lab(21782, 22289); F.shot("0150", s(W(61, "pulled")), -20, off=0.2, d=3.6, lp=3400, hall=0.4, peak=False); F.fall(W(61, "pulled"), W(61, "in", 1, 30), 94, 20, 0.18); F.low(W(61, "day"), 34, 1.4, 0.4, False)
gate(22289); plan(22295, 22620, 14, 38, 0.27); coin(W(62, "ledger"), -14); F.shot("3061", s(W(62, "doors", 0, -8)), -14, d=0.5, lp=2600, hall=0.4, speed=1.1); F.bed("0126", s(22420), s(22620), -32, off=1, lp=2600, fi=0.3, fo=0.2); n("tbn", 38, s(W(62, "fake")), 1.0, 0.40, hall=0.5, att=0.03, rel=0.5, shape=DOWN)
gate(22633); lab(22640, 23000); n("pno", 34, s(W(63, "crime")), 2.0, 0.34, hall=0.6, rel=1.5, human=0); F.shot("0013", s(W(63, "fake")), -18, off=0.3, d=0.8, hp=900, lp=7000, hall=0.4, speed=1.7, peak=False)
F.run(W(63, "fake"), 23340, 46, 0.18, 0.32, 8); F.shot("0013", s(W(63, "wiped")), -15, off=0.3, d=2.6, hp=700, lp=7000, hall=0.5, speed=1.4, peak=False); F.fall(W(63, "wiped"), W(63, "billion", 0, 30), 94, 24, 0.2); F.clock(W(63, "in", 2), 23340, 0.2, 8, 58)
gate(23342); dread(23348, W(64, "the", 0, 20), 0.18, (38, 45, 50)); F.bed("2118", s(23345), s(23740), -30, off=1, lp=900, fi=0.4, fo=0.2); roll(W(64, "odds"), W(64, "role", 0, -14), W(64, "5", 1, 2), "great")
gate(23747, -13); sink(W(65, "70", 0, -4), 945, 875, 74, 0.85); F.shot("1776", s(23790), -15, d=1.8, lp=2200, hall=0.6, speed=0.7, peak=False)
gate(23876); F.pad([45, 52, 57], 23882, 24600, 0.18, att=0.7, rel=0.5); rain(23880, 24620, -30, 1200); F.clock(23900, 24240, 0.17, 20, 57); match(W(66, "ai", 0, -6), -14); n("vc", 57, s(W(66, "money")), 1.8, 0.36, hall=0.6, att=0.2, rel=0.6, shape=SWELL)
n("vc", 45, s(W(67, "nothing", 0, 10)), 1.0, 0.32, hall=0.6, att=0.2, rel=0.4, shape=SWELL); match(W(67, "says", 0, -16), -13); F.pad([38, 44, 50, 53], W(67, "tidewater", 0, -10), W(67, "today", 0, 10), 0.24, att=0.5, rel=0.3, trem=True, shape=UP); F.low(W(67, "no"), 38, 1.6, 0.5); crowd(24480, 24824, -20, 9); rain(24600, 24850, -20)
roll(W(68, "odds"), W(68, "role", 0, -26), W(68, "15", 0, 2), "great"); gate(24824); sink(W(69, "70", 0, -8), 875, 805, 80, 0.85); thunder(24990, -16)
F.pad([38, 45, 53], W(69, "every", 0, 20), 25224, 0.19, att=0.5, rel=0.4); match(W(69, "true"), -19); coin(W(69, "lie", 0, -20), -19); n("vc", 50, s(W(69, "exactly")), 2.0, 0.34, hall=0.6, att=0.2, rel=0.6, shape=SWELL)
F.strings([50, 62, 74], s(25226), 2.2, 0.28, UP, att=0.6, rel=0.06); market(W(70, "805"), 805, 0.36); F.shot("1384", s(W(70, "five", 0, 30)), -19, off=0.2, d=0.8, lp=5000, hall=0.6)
fly(25405, -21); F.pad([38, 45, 53, 60], 25410, 25780, 0.18, att=0.7, rel=0.5); chime(W(71, "juniper"), 0.2); chime(W(71, "asks"), 0.13); rain(25410, 26000, -29, 1300); plan(W(71, "this", 0, -6), 25794, 17, 38, 0.2, False); coin(W(72, "ledger"), -16); match(W(72, "cinder", 0, 4), -16); dread(W(72, "sell", 0, -20), 26004, 0.26, (38, 45, 51, 57)); F.run(25900, 26004, 38, 0.24, 0.24, 7)
gate(26004); lab(26010, 26300)
f, k = W(73, "trading"), 0
while f < 26530:
    n("vcP" if k % 2 else "vlaP", (46, 58, 53, 62)[k % 4], s(f), 0.3, 0.26, hall=0.45, rel=0.25, human=0 if f > W(73, "learned") else 0.03); f, k = f + 16, k + 1
F.pad([46, 53, 58, 62], 26290, 26530, 0.2, att=0.8, rel=0.3, trem=True, shape=UP)
gate(26539); n("glock", 86, s(W(74, "odds")), 1.4, 0.16, hall=0.7, rel=1.1, human=0); F.run(26550, W(74, "90", 0, -20), 38, 0.24, 0.36, 7); F.hit(s(W(74, "90", 0, 2)), 0.85, 0, 38); F.shot("3061", s(W(74, "90", 0, 2)), -7, d=0.8, lp=2400, hall=0.5, speed=0.7); c("tbn", [38, 44], s(W(74, "90", 0, 2)), 1.0, 0.5, hall=0.6, att=0.02, rel=0.5, shape=DOWN, voices=2)
dread(26900, W(75, "pause"), 0.2, (38, 45, 50)); chime(W(75, "three"), 0.13); coin(W(75, "sales"), -20); match(W(75, "the", 0, 6), -20); F.shot("0359", s(W(75, "key")), -24, d=0.4, lp=4200, hall=0.4, peak=False); F.climb(W(75, "she"), W(75, "pause"), 38, 12, 0.22); F.shot("3062", s(W(75, "pause", 0, -2)), -11, d=0.5, lp=3600, hall=0.4)
# ── five seconds: only a clock ──
for k, w in enumerate(("one", "two", "three", "four", "five")):
    F.shot("0007", s(W(76, w)), -15, off=0.9, d=0.4, hp=700, lp=5200, hall=0.35, speed=0.92); n("vlaP", 57, s(W(76, w)), 0.2, 0.18, hall=0.4, rel=0.15, human=0)
F.pad([41, 48, 57, 60], 27622, 27900, 0.2, att=0.6, rel=0.6); rise(W(77, "starts"), 820, 80); n("fl", 77, s(W(77, "over")), 1.4, 0.32, hall=0.6, att=0.1, rel=0.6, shape=SWELL); lab(W(77, "that's"), 28130, 0.16); F.climb(W(77, "steadied", 0, -60), 28130, 58, 12, 0.18)
F.pad([38, 45, 53, 57], 28136, 28455, 0.17, att=0.8, rel=0.8); chime(W(78, "message"), 0.2)
for w in ("you", "didn't", "ask"):
    n("pno", {"you": 65, "didn't": 64, "ask": 62}[w], s(W(78, w)), 2.2, 0.28, hall=0.65, rel=1.7, human=0)
gate(28458); pell(28470, 28930, 22, 0.19, False, True); n("cl", 65, s(W(79, "payday")), 1.2, 0.30, hall=0.6, att=0.1, rel=0.5, shape=SWELL); n("cl", 62, s(W(79, "wages")), 1.4, 0.30, hall=0.6, att=0.1, rel=0.5, shape=SWELL); rain(28460, 28930, -30, 1300); F.low(W(79, "stuck"), 38, 1.4, 0.36, False); F.climb(28860, 28951, 53, 12, 0.24)

# ═══ S06 week four, day 17 ═══════════════════════════════════════════════════
F.hit(s(28951), 0.5, -4, 41); auren(28951, W(80, "but"), 0.21, 11); bars((28955, [41, 53, 57, 60, 65, 69]), (29070, [46, 53, 58, 62, 65, 70]), (29190, [])); gulls(28960, 29440, -21); water(28960, 29300, -22); market(W(80, "910", 0, 6), 910, 0.3); dread(W(80, "nobody's"), W(80, "every"), 0.17, (38, 45, 53)); F.run(W(80, "every", 0, -10), 29458, 38, 0.18, 0.28, 8); F.low(W(80, "double"), 38, 1.0, 0.44)
fly(29480, -17); F.pad([38, 45, 53, 57], 29530, 29812, 0.18, att=0.7, rel=0.5); F.ticks(29560, 29800, 80, 0.10, 7); n("vc", 53, s(W(81, "who")), 1.6, 0.36, hall=0.6, att=0.2, rel=0.6, shape=SWELL)
gate(29810); auren(29816, 30200, 0.15, 14, 41, tune=False); F.pad([41, 48, 57, 60], 29816, 30240, 0.19, att=0.7, rel=0.6); n("ob", 72, s(W(82, "nurses")), 0.8, 0.32, hall=0.6, att=0.08, rel=0.3, shape=SWELL); n("ob", 74, s(W(82, "ferry")), 0.8, 0.32, hall=0.6, att=0.08, rel=0.3, shape=SWELL); n("ob", 77, s(W(82, "everyone")), 1.2, 0.32, hall=0.6, att=0.08, rel=0.4, shape=SWELL); bike(W(82, "pell"), 0.13, 7); F.strings([46, 53, 58, 62, 65], s(W(82, "towers", 0, -8)), 2.4, 0.30, SWELL, att=0.4, rel=0.8)
gate(30247); F.pad([38, 45, 50], 30252, 30480, 0.18, att=0.6, rel=0.5); F.clock(30260, 30470, 0.17, 18, 50); chime(W(84, "juniper"), 0.2); n("harp", 72, s(W(84, "no")), 1.6, 0.28, hall=0.6, rel=1.2, human=0); match(W(84, "cinder"), -14); plan(W(84, "the", 0, -6), 30724, 16, 45, 0.22, False)
gate(30724); coin(W(85, "ledger"), -14); F.pad([38, 45, 50, 53], 30730, 30985, 0.19, att=0.6, rel=0.3, trem=True, shape=UP); plan(30735, 30980, 14, 38, 0.24); F.shot("2697", s(W(85, "cost")), -17, off=0.6, d=2.0, hp=500, hall=0.35, peak=False)
gate(30985); water(30990, 31400, -22); F.pad([41, 48, 57], 30990, W(86, "it", 1), 0.18, att=0.5, rel=0.4); F.clock(W(86, "it", 0), 31405, 0.22, 12, 50); F.run(W(86, "sell", 0, -40), 31405, 38, 0.16, 0.28, 8); coin(W(86, "100", 0, -4), -12)
for i in range(8):
    n("glock", (84, 88, 91, 96)[i % 4], s(W(86, "shares") + i * 8), 0.8, 0.12, hall=0.6, rel=0.6, human=0, pan=-0.5 + 0.14 * i)
crowd(31412, 31800, -26, 15); F.pad([38, 45, 53], 31415, 31790, 0.18, att=0.6, rel=0.3); coin(W(87, "100"), -16); F.clock(W(87, "if"), 31870, 0.2, 14, 50); n("tbn", 38, s(W(87, "last")), 1.4, 0.40, hall=0.55, att=0.04, rel=0.6, shape=DOWN); n("vlnT", 77, s(W(88, "do", 0, 0)), 1.2, 0.26, hall=0.6, att=0.5, rel=0.05, shape=UP)
gate(31879); F.bed("2118", s(31882), s(32120), -30, off=1, lp=900, fi=0.3, fo=0.2); roll(W(89, "odds"), W(89, "role", 0, -10), W(89, "3", 0, 2), "great")
gate(32125, -13); F.run(32127, 32660, 38, 0.34, 0.30, 7); F.bed("0243", s(32130), s(32700), -14, off=0.5, lp=420, fi=0.2, fo=0.2, speed=1.25)
for m, w in ((90, "900"), (91, "850"), (92, "810")):
    F.hit(s(W(m, w)), 0.6, -2, 38); market(W(m, w), int(w), 0.34, 1.2); F.fall(W(m, w), W(m, w, 0, 40), 91, 10, 0.2); fly(W(m, w, 0, 50), -18)
F.strings([38, 50, 57, 62, 65], s(W(93, "and")), 1.4, 0.40, UP, att=0.3, rel=0.06); F.shot("0026", s(W(93, "key")), -7, d=0.35, lp=5200, hall=0.35); F.shot("2358", s(W(94, "lock", 0, -8)), -10, off=0.2, d=1.4, lp=2600, hall=0.6, speed=0.7, peak=False); F.shot("3061", s(W(94, "lock", 0, 30)), -8, d=0.8, lp=2200, hall=0.6, speed=0.6)
sink(W(94, "already", 0, -10), 810, 770, 84, 1.0); F.shot("1776", s(W(94, "through", 0, 10)), -12, d=2.0, lp=2200, hall=0.7, speed=0.6, peak=False); F.low(W(94, "770"), 38, 0.9, 0.9); n("gong", 60, s(W(94, "770")), 1.2, 0.4, hall=0.7, rel=0.9, human=0)
# ── nothing: the towers have landed ──
n("pno", 38, s(W(94, "crash")), 2.4, 0.36, hall=0.7, rel=1.8, human=0)
gate(32938); F.pad([38, 45, 50], 32945, 33480, 0.18, att=0.8, rel=0.5); coin(W(95, "ledger", 0, 14), -14); plan(33000, 33130, 18, 38, 0.2, False); F.shot("0193", s(W(95, "spent")), -19, d=1.6, hp=600, hall=0.35)
F.climb(W(95, "every"), W(95, "disappeared"), 38, 22, 0.22)
for i in range(16):
    coin(W(95, "200") + i * 4, -21 - i % 3)
F.pad([38, 41, 45, 50], 33505, W(96, "crashed", 0, -10), 0.18, att=0.6, rel=0.3); F.clock(33510, 33700, 0.16, 18, 50); F.shot("0193", s(W(96, "crashed", 0, -30)), -13, d=2.6, hp=400, hall=0.4, peak=False); F.strings([38, 45, 50, 53, 57, 62], s(W(96, "crashed", 0, -8)), 2.2, 0.44, SWELL, att=0.15, rel=0.9); c("horn", [50, 53, 57], s(W(96, "crashed", 0, -8)), 1.8, 0.5, hall=0.7, att=0.06, rel=0.8, shape=DOWN, voices=2)

# ═══ S07 day 18 and 19: the failure ══════════════════════════════════════════
gate(33858); wind(33862, 34330, -24, 20, 900); F.pad([38, 45, 50], 33862, 34180, 0.18, att=0.9, rel=0.6); F.shot("3507", s(33880), -22, off=0.5, d=3.2, lp=900, hall=0.7, fo=1.2, peak=False); n("vc", 50, s(W(97, "tomorrow")), 1.6, 0.34, hall=0.6, att=0.2, rel=0.6, shape=SWELL); n("vc", 53, s(W(97, "open")), 1.6, 0.34, hall=0.6, att=0.2, rel=0.6, shape=SWELL)
F.bed("3545", s(34200), s(34660), -23, off=2, lp=2600, fi=1.0, fo=0.6); plan(34200, 34640, 17, 38, 0.22); coin(W(98, "ledger"), -15); F.shot("0013", s(W(98, "arrives", 0, 20)), -20, off=0.3, d=0.6, hp=900, lp=7000, hall=0.3, speed=1.3, peak=False)
pell(34670, 34860, 22, 0.17, False, True); n("cl", 62, s(W(99, "one")), 1.0, 0.30, hall=0.6, att=0.1, rel=0.4, shape=SWELL); n("harp", 81, s(W(99, "sign")), 1.8, 0.24, hall=0.65, rel=1.4, human=0); dread(W(99, "a"), 35015, 0.22, (38, 45, 51)); n("vc", 38, s(W(99, "machines", 0, -20)), 1.6, 0.38, hall=0.55, att=0.15, rel=0.6, shape=SWELL)
gate(35015); F.pad([38, 45, 53], 35022, 35440, 0.17, att=1.0, rel=0.6); F.shot("0095", s(W(100, "knocks", 0, 6)), -14, d=1.1, lp=2600, hall=0.3, peak=False); chime(W(100, "juniper", 0, 4), 0.2)
for i, (w, q) in enumerate((("i", 65), ("ask", 62), ("should", 64), ("have", 60))):
    n("pno", q, s(W(100, w)), 2.0, 0.26, hall=0.65, rel=1.6, human=0)
n("ob", 72, s(W(100, "want")), 1.0, 0.30, hall=0.6, att=0.1, rel=0.4, shape=SWELL); F.pad([46, 53, 58, 62], 35440, W(101, "buy"), 0.18, att=0.6, rel=0.2, shape=UP); F.strings([41, 53, 60, 65, 69], s(W(101, "buy")), 2.0, 0.38, SWELL, att=0.08, rel=0.9); bike(W(101, "buy", 0, 14), 0.10, 5)
fly(35660, -17); F.shot("2470", s(W(102, "doors", 0, -10)), -15, off=0.5, d=2.6, lp=3000, hall=0.5, peak=False); F.run(35690, W(102, "juniper", 0, -6), 38, 0.22, 0.3, 7); crowd(35700, 36300, -20, 4); F.bed("1845", s(35720), s(35880), -23, off=0.4, lp=2400, fi=0.2, fo=0.4, speed=1.5)
F.pad([41, 48, 57, 60, 65], W(102, "juniper", 0, -4), 35990, 0.24, att=0.5, rel=0.4); chime(W(102, "juniper", 0, 6), 0.26); chime(W(102, "buying"), 0.22)
roll(W(103, "odds"), W(103, "roll", 0, -44), W(103, "60", 0, 2), "good"); horn([57, 60, 65], W(103, "holds"), 1.6); rise(W(103, "850", 0, -10), 850, 70)
gate(36359); match(W(104, "cinder"), -12); plan(36390, 36640, 16, 45, 0.24); dread(W(104, "saved", 0, -6), 36802, 0.25, (38, 45, 51, 57)); F.shot("0792", s(W(104, "last", 0, -10)), -15, off=0.1, d=0.9, lp=3800, hall=0.4, peak=False); match(W(104, "last", 0, 14), -12)
gate(36802); F.shot("3061", s(36808), -10, d=0.8, lp=2200, hall=0.7, speed=0.7); F.low(36808, 38, 2.0, 0.8); F.pad([38, 45, 51], 36815, 37005, 0.24, att=0.3, rel=0.3, trem=True); crowd(36810, 37000, -22, 11)
gate(37009); n("glock", 86, s(W(106, "odds")), 1.4, 0.16, hall=0.7, rel=1.1, human=0); F.pad([38, 45, 50, 53], 37014, 37390, 0.20, att=0.6, rel=0.05, trem=True, shape=UP); F.clock(37100, 37385, 0.22, 9, 50); F.fall(W(106, "drops"), W(106, "line"), 88, 20, 0.18)
F.shot("0581", s(37400), -16, d=0.7, lp=4600, hall=0.3, peak=False); F.dice(37390, W(107, "81", 0, 3), "bad"); F.pad([41, 48, 57], W(108, "one"), 37720, 0.18, att=0.5, rel=0.5); n("vlnP", 81, s(W(108, "one")), 0.3, 0.34, hall=0.5, rel=0.25, human=0); n("fl", 77, s(W(108, "close")), 1.4, 0.32, hall=0.6, att=0.1, rel=0.6, shape=SWELL)
gate(37722); water(37728, 38080, -22); F.pad([41, 48, 57, 60], 37728, 38080, 0.18, att=0.6, rel=0.6); F.climb(W(109, "they", 0), W(109, "angry"), 41, 14, 0.2); F.strings([41, 48, 53, 57, 60, 65, 69], s(W(109, "look", 0, -10)), 2.6, 0.38, SWELL, att=0.4, rel=0.9); horn([53, 57, 60, 65], W(109, "up"), 1.8, 0.46)
crowd(38110, 38350, -24, 18); auren(38090, 38640, 0.20, 12); bars((38100, [41, 53, 57, 60, 65]), (38230, [46, 53, 58, 62, 65]), (38345, [45, 52, 57, 60, 69]), (38460, [])); cup(38170, -20); horn([57, 60, 65], W(111, "stopped"), 1.8); rise(W(111, "stopped", 0, -10), 880, 90); gulls(38390, 38640, -22, 9)
gate(38643); F.pad([38, 45, 53], 38650, W(112, "message"), 0.18, att=0.7, rel=0.5); F.shot("3233", s(W(112, "pen")), -24, off=0.4, d=0.8, hp=400, lp=6000, hall=0.15, peak=False); n("vc", 50, s(W(112, "sam")), 1.8, 0.34, hall=0.6, att=0.2, rel=0.6, shape=SWELL); n("vlnT", 74, s(W(112, "line")), 1.2, 0.24, hall=0.6, att=0.5, rel=0.2, shape=UP); match(W(112, "message", 0, 4), -15); n("harp", 81, s(W(112, "message")), 1.8, 0.24, hall=0.65, rel=1.4, human=0)
F.pad([41, 48, 57, 60], W(112, "arrives"), 39133, 0.19, att=0.6, rel=0.6); F.shot("3233", s(W(113, "pen")), -20, off=0.4, d=0.4, hp=400, lp=6000, hall=0.15, peak=False); n("cl", 72, s(W(113, "pen")), 0.8, 0.32, hall=0.6, att=0.08, rel=0.3, shape=SWELL); n("cl", 77, s(W(113, "down")), 1.2, 0.32, hall=0.6, att=0.08, rel=0.5, shape=SWELL); F.climb(39060, 39133, 53, 8, 0.2)

# ═══ S08 the hundred dollars ═════════════════════════════════════════════════
gate(39133); auren(39136, W(114, "last"), 0.17, 13, tune=False); bike(W(114, "bell", 0, -4), 0.36, 12); F.strings([41, 53, 57, 60, 65, 69], s(W(114, "bell", 0, 8)), 3.0, 0.34, SWELL, att=0.3, rel=1.0); horn([53, 57, 60], W(114, "bell", 0, 20), 2.4); market(W(114, "880") if False else W(114, "eighty"), 880, 0.32)
F.pad([38, 45, 53, 57], W(114, "a", 0, -8), 39650, 0.18, att=0.6, rel=0.5); n("vc", 50, s(W(114, "missing", 0, -10)), 1.8, 0.34, hall=0.6, att=0.2, rel=0.7, shape=SWELL)
fly(39655, -20); pell(39670, 39960, 15, 0.22, False); chime(W(115, "juniper", 0, 2), 0.22); cup(W(115, "dollars"), -19); coin(W(115, "ledger"), -15); cup(W(115, "half"), -19); F.pad([41, 48, 57, 60], 39660, 39960, 0.17, att=0.6, rel=0.4)
gate(39961); match(W(116, "cinder"), -13); plan(39975, 40290, 17, 45, 0.22); cup(40050, -18); n("clS", 74, s(W(116, "lost")), 0.16, 0.4, hall=0.5, rel=0.15, human=0); n("clS", 69, s(W(116, "money")), 0.2, 0.4, hall=0.5, rel=0.15, human=0)
gate(40301); crowd(40310, 40800, -21, 6); gulls(40310, 40780, -26, 14); F.pad([41, 48, 57], 40306, 40790, 0.17, att=0.7, rel=0.6); plan(40320, W(117, "but", 0, -8), 15, 41, 0.22); n("harp", 77, s(W(117, "push", 0, -14)), 1.6, 0.28, hall=0.6, rel=1.2, human=0)
F.run(W(117, "but"), 40790, 41, 0.14, 0.26, 8); F.strings([41, 48, 53, 57, 60, 65, 69], s(W(117, "people", 0, -10)), 3.0, 0.36, SWELL, att=0.5, rel=0.9)
gate(40795); lab(40800, 41080, 0.17); F.fall(W(118, "city", 0, -10), W(118, "city", 0, 40), 94, 12, 0.14)
F.climb(W(118, "real", 0, -10), W(118, "bigger"), 46, 30, 0.24); F.strings([34, 46, 53, 58, 62, 65, 70], s(W(118, "80", 0, -10)), 2.8, 0.44, SWELL, att=0.6, rel=0.9); c("horn", [53, 58, 62, 65], s(W(118, "80")), 2.0, 0.5, hall=0.75, att=0.3, rel=0.8, shape=SWELL, voices=2); F.swell(s(W(118, "bigger")), 1.6, -6)
gate(41312); F.pad([38, 45, 53, 57], 41320, W(119, "would", 0, 20), 0.17, att=0.9, rel=0.7); n("cl", 69, s(W(119, "question")), 1.2, 0.30, hall=0.6, att=0.1, rel=0.5, shape=SWELL)
for w, q in (("lie", 65), ("truth", 64), ("broke", 62)):
    n("pno", q, s(W(119, w)), 2.4, 0.28, hall=0.65, rel=1.8, human=0); n("pno", q - 24, s(W(119, w)), 2.4, 0.22, hall=0.6, rel=1.8, human=0)
spin(W(119, "hundred", 0, -4), -18, 2.0); coin(W(119, "dollars"), -14); F.clock(W(119, "would"), 41990, 0.16, 20, 50); n("vlnT", 74, s(W(119, "taken")), 1.4, 0.22, hall=0.6, att=0.5, rel=0.3, shape=UP); F.pad([46, 53, 57, 60], 41856, 41992, 0.18, att=0.6, rel=0.4)
F.swell(s(41996), 1.6, -8); F.pad([41, 48, 57, 60], 42004, W(121, "nor", 0, -6), 0.18, att=0.8, rel=0.6); auren(42030, W(121, "nor"), 0.14, 14, tune=False); gulls(42040, 42400, -26, 21)
for i in range(9):
    n("glock", (77, 81, 84, 81, 84, 89, 84, 89, 93)[i], s(W(121, "looks") + i * 14), 1.2, 0.13, hall=0.7, rel=1.0, human=0, pan=-0.4 + 0.08 * i)
F.pad([46, 53, 58, 62, 65], W(121, "looks", 0, -10), 42429, 0.19, att=0.6, rel=0.5); F.clock(42434, W(122, "it"), 0.16, 15, 57); F.pad([41, 48, 53, 57], 42434, 42560, 0.18, att=0.5, rel=0.4)
F.strings([41, 53, 57, 60, 65, 69], s(W(122, "sam", 0, -4)), 2.6, 0.36, SWELL, att=0.3, rel=1.0); n("cl", 72, s(W(122, "sam")), 0.7, 0.34, hall=0.6, att=0.06, rel=0.3, shape=SWELL); n("cl", 77, s(W(122, "pell")), 1.4, 0.34, hall=0.6, att=0.06, rel=0.6, shape=SWELL)
fly(42690, -17); pell(42700, 42960, 14, 0.27); F.strings([41, 53, 57, 60, 65, 69, 72], s(42830), 2.4, 0.42, SWELL, att=0.4, rel=0.9); horn([57, 60, 65], 42836, 1.8, 0.46); crowd(42740, 42990, -23, 8)
for i, f in enumerate((42752, 42786, 42800, 42838, 42848, 42866, 42884, 42896, 42916, 42930, 42946, 42962)):
    bike(f, 0.13 + 0.04 * (i % 3), 7, (0, 2, -2, 4)[i % 4], -0.6 + 0.11 * i)
F.pad([41, 48, 57], 42900, 43000, 0.14, att=0.3, rel=0.5, shape=DOWN)
# ── nothing, and then the last bell ──
bike(43052, 0.42, 9)

F.finish("crash", check=[(s(2230), s(2350), "F major"), (s(W(94, "through")), s(W(94, "770")), "D minor")], level=-9.4, fxlevel=5.0, fxunder=4.0)
