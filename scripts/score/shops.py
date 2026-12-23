"""Three Shops (video 9): the musical language of the film, on top of film.py (recorded orchestra, real effects, voice first).
THE GAME = a light caper in A minor / C major: pizzicato walk, piano off-beats. CHATGPT = clarinet and glockenspiel, neat steps up. CLAUDE = piano and cello, careful pairs that look back.
GROK = bassoon and tuba, too big, always one note wrong. THE BRIDGE = horns: two notes that do not meet (week 1), closer every week, one chord on day 30. THE DIE = harp clockwork, a breath, the answer."""
import json, sys
from film import DOWN, FLAT, SOFT, SWELL, UP, Film

V = json.load(open("src/videos/three-shops/voice.json", encoding="utf8"))
SH = {n: (s, (V["shots"][i + 1][1] if i + 1 < len(V["shots"]) else V["end"])) for i, (n, s) in enumerate(V["shots"])}
_cl = lambda s: "".join(c for c in s.lower() if c.isalnum() or c == "$")


def a(n):
    return SH[n][0]


def b(n):
    return SH[n][1]


def say(n, w, k=0):
    q = [f for t, f in V["words"] if a(n) - 1 <= f < b(n) and _cl(t) == _cl(w)]
    if len(q) <= k:
        raise SystemExit(f"shot {n}: {w} not found")
    return q[k]


#        bass, three voices
CH = {"Am": (45, (57, 60, 64)), "F": (41, (57, 60, 65)), "C": (48, (55, 60, 64)), "G": (43, (55, 59, 62)), "Dm": (38, (57, 62, 65)), "Em": (40, (55, 59, 64)), "E": (40, (56, 59, 64)), "Bb": (46, (58, 62, 65)), "A": (45, (57, 61, 64)),
      "D": (38, (57, 62, 66)), "Gm": (43, (55, 58, 62)), "Bdim": (47, (59, 62, 65)), "Fm": (41, (56, 60, 65)), "Ab": (44, (56, 60, 63)), "Cm": (48, (55, 60, 63)), "Dm7": (38, (57, 60, 65)), "Am7": (45, (55, 60, 64)), "F7": (41, (57, 60, 63))}


class Shops(Film):
    def pad(self, ch, x, y, v=0.22, att=0.7, rel=0.9, trem=False, shape=SOFT, up=0, bass=True):
        r, t = CH[ch] if isinstance(ch, str) else ch
        d = (y - x) / 60
        for q in ((r,) if bass else ()) + tuple(k + up for k in t):
            fam = "cb" if q < 40 else "vc" if q < 55 else "vla" if q < 64 else "vln"
            self.n(fam + "T" if trem and fam != "cb" else fam, q, self.s(x), d, v, hall=0.48, att=min(att, d / 3), rel=rel, shape=shape, voices=2 if q > 54 else 1)

    def groove(self, x, y, chords, bpm=108, v=0.3, level=2, drum=False, seed=0):
        """the game itself. level 1 = bass and off-beats, 2 = + piano figure, 3 = + spiccato, 4 = + glockenspiel and drum"""
        e = 1800 / bpm
        f, i = x, 0
        while f < y - 5:
            c = CH[chords[(i // 8) % len(chords)]]
            r, t = c
            k = i % 8
            if k in (0, 4):
                self.n("cbP" if r < 43 else "vcP", r if k == 0 else r + 7 - (12 if r + 7 > 52 else 0), self.s(f), 0.42, v + 0.10, hall=0.35, rel=0.3, human=0.004)
            if k in (0, 3, 6) and level >= 2:
                self.n("pno", r + (0 if k == 0 else 12), self.s(f), 0.22, v * 0.75, hall=0.35, rel=0.2, human=0.004)
            if k % 2 == 1:
                for q in t:
                    self.n("vlaP" if q < 62 else "vlnP", q, self.s(f), 0.18, v * 0.72, hall=0.4, rel=0.16, human=0.005)
            if level >= 3:
                self.n("vcS", r + (12 if k % 4 == 2 else 0), self.s(f), 0.11, v * 0.85, hall=0.35, rel=0.09, human=0.003)
                self.n("vlaS", t[(i + seed) % 3], self.s(f + e / 2), 0.1, v * 0.55, hall=0.4, rel=0.08, human=0.003)
            if level >= 4 and k in (2, 5, 7):
                self.n("glock", t[(i * 2 + seed) % 3] + 24, self.s(f), 0.5, v * 0.34, hall=0.6, rel=0.4, human=0.003)
            if (drum or level >= 4) and k in (0, 4):
                self.n("bd", 60, self.s(f), 0.7, v * (0.9 if k == 0 else 0.55), hall=0.25, rel=0.4, gain=-5, human=0)
            f, i = f + e, i + 1

    def tune(self, ins, x, seq, step, v=0.36, hall=0.42, dbl=None, stac=False):
        """seq = [(note or None, length in steps)]"""
        f = x
        for q, l in seq:
            if q is not None:
                self.n(ins, q, self.s(f), (0.13 if stac else l * step / 60 * 0.92), v, hall=hall, att=0.02 if stac else 0.05, rel=0.12 if stac else 0.25, shape=None if stac else SOFT, human=0.006)
                if dbl:
                    self.n(dbl, q + 12, self.s(f), 0.5, v * 0.36, hall=0.6, rel=0.4, human=0.004)
            f += l * step
        return f

    def gpt(self, x, y, v=0.34, up=0):
        st, f = 16, x
        P = [[(72, 1), (76, 1), (79, 1), (84, 2), (83, 1), (79, 2)], [(77, 1), (81, 1), (84, 1), (83, 1), (81, 1), (79, 3)]]
        i = 0
        while f + st * 8 <= y + 20:
            self.tune("clS", f, [(q + up, l) for q, l in P[i % 2]], st, v, dbl="glock", stac=True)
            f, i = f + st * 8, i + 1

    def claude(self, x, y, v=0.32, low=False):
        st, f, i = 19, x, 0
        P = [[(69, 2), (72, 1), (71, 1), (67, 4)], [(65, 2), (69, 1), (67, 1), (64, 4)], [(69, 2), (74, 1), (72, 1), (71, 2), (67, 2)], [(65, 1), (67, 1), (69, 2), (64, 4)]]
        while f + st * 7 <= y + 20:
            self.tune("pno", f, [(q - (12 if low else 0), l) for q, l in P[i % 4]], st, v, hall=0.5)
            f, i = f + st * 8, i + 1

    def grok(self, x, y, v=0.42):
        st, f, i = 15, x, 0
        P = [[(45, 1), (52, 1), (57, 1), (56, 1), (57, 2), (None, 2)], [(45, 1), (53, 1), (59, 1), (57, 1), (54, 1), (51, 3)]]
        while f + st * 7 <= y + 20:
            self.tune("bsnS", f, P[i % 2], st, v, stac=True)
            self.n("tuba", 33, self.s(f), 0.22, v * 0.8, hall=0.4, att=0.01, rel=0.15)
            self.n("tuba", 40, self.s(f + st * 4), 0.2, v * 0.7, hall=0.4, att=0.01, rel=0.15)
            f, i = f + st * 8, i + 1

    def bridge(self, x, y, week, v=0.36):
        """two calls across the water. The gap between them closes: a seventh, a fifth, a third, then one chord"""
        A, B = {1: (50, 60), 2: (50, 57), 3: (50, 56), 4: (50, 54), 5: (50, 50)}[week]
        m = (y - x) / 60
        self.pad((38, (50, 57)), x, y, 0.18, att=1.4, rel=1.2)
        self.n("horn", A, self.s(x + 14), min(2.6, m * 0.4), v, hall=0.75, att=0.14, rel=1.0, shape=SWELL, voices=2, pan=-0.6)
        if week < 5:
            self.n("horn", B, self.s(x + 14 + (y - x) * 0.40), min(2.6, m * 0.4), v * 0.9, hall=0.8, att=0.14, rel=1.0, shape=SWELL, voices=2, pan=0.6)
        else:
            self.pad((38, (57, 62, 66, 69, 74)), x + 60, y, 0.42, att=0.8, rel=1.4, shape=UP)
            self.c("horn", [50, 57, 62], self.s(x + 66), 3.0, 0.5, hall=0.7, att=0.10, rel=1.2, shape=SWELL, voices=2)
            for i, q in enumerate((62, 66, 69, 74, 78, 81, 86)):
                self.n("harp", q, self.s(x + 64 + i * 4), 1.8, 0.36, hall=0.6, rel=1.2, human=0)

    def tense(self, x, y, ch="Dm", v=0.2, step=22):
        self.pad(ch, x, y, v, att=0.9, rel=0.5, trem=True, shape=UP)
        f, i = x, 0
        while f < y - 8:
            self.n("vcP" if i % 2 == 0 else "vlaP", CH[ch][0] + (0 if i % 2 == 0 else 13 if i % 8 == 7 else 12), self.s(f), 0.16, v + 0.08, hall=0.4, rel=0.14, human=0.003)
            f, i = f + step, i + 1

    def storm(self, x, y, v=0.34):
        self.pad("Dm", x, y, v * 0.8, att=0.5, rel=0.9, trem=True, shape=SWELL)
        self.pad((26 + 12, (50, 56)), x, y, v * 0.7, att=0.6, rel=0.9)
        f, i = x + 20, 0
        while f < y - 20:
            self.n("timp", 38 if i % 3 else 45, self.s(f), 0.8, v * (0.7 + 0.3 * (i % 2)), hall=0.5, rel=0.6, gain=-4, human=0.01)
            f, i = f + (34 if i % 2 else 21), i + 1

    def cello(self, seq, v=0.36, ins="vc", hall=0.5):
        for f, q, d in seq:
            self.n(ins, q, self.s(f), d / 60, v, hall=hall, att=0.12, rel=0.45, shape=SWELL)

    def rise(self, x, y, root=45, v=0.3):
        n = max(8, int((y - x) / 8))
        for i in range(n):
            k = i / n
            self.n("vcS", root + [0, 7, 12, 7][i % 4] + (12 if k > 0.6 else 0), self.s(x + (y - x) * k), 0.11, v * (0.6 + 0.8 * k), hall=0.4, rel=0.1, human=0.003)
            if k > 0.3:
                self.n("vlnS", root + 24 + [0, 3, 7, 12][i % 4], self.s(x + (y - x) * (k + 0.5 / n)), 0.1, v * (0.4 + 0.6 * k), hall=0.45, rel=0.1, human=0.003)

    def die(self, t0, t1, res):
        """clockwork that quickens, one breath of nothing, then GREAT, GOOD or BAD exactly when the die lands"""
        self.shot("0581", self.s(t0 + 4), -9, d=(t1 - t0) / 60 + 0.1, hall=0.25, fo=0.12, peak=False)
        t, e, g, i = self.s(t0 - 10), self.s(t1), 0.16, 0
        while t < e - 0.26:
            self.n("harp", [69, 68, 69, 72][i % 4], t, 0.2, 0.26 + 0.006 * i, hall=0.4, rel=0.13, human=0.002)
            t, g, i = t + g, max(0.07, g * 0.94), i + 1
        if res == "bad":
            self.shot("1022", e, -20, d=0.5, lp=2600, hall=0.3)
            self.hit(e + 0.03, 0.5, -2, 33)
            self.c("tbn", [45, 51], e + 0.05, 1.0, 0.44, hall=0.55, att=0.02, rel=0.6, shape=DOWN, voices=2)
            self.n("vlnP", 58, e + 0.06, 0.2, 0.5, hall=0.4, rel=0.2)
            for k, q in enumerate((64, 62, 60, 57)):
                self.n("bsnS", q - 12, e + 0.5 + k * 0.17, 0.13, 0.34, hall=0.4, rel=0.12)
        else:
            top = (64, 69, 73, 76, 81, 85) if res == "great" else (64, 69, 72, 76)
            for k, q in enumerate(top):
                self.n("harp", q, e + k * 0.05, 1.5, 0.4, hall=0.55, rel=1.0, human=0)
                self.n("glock", q + 12, e + k * 0.05, 1.1, 0.2 if res == "great" else 0.14, hall=0.7, rel=0.9, human=0)
            self.pad("A" if res == "great" else "Am7", t1, t1 + (130 if res == "great" else 80), 0.34 if res == "great" else 0.24, att=0.04, rel=1.0, shape=DOWN)
            if res == "great":
                self.swell(e + 0.02, 0.9, 1)
                self.c("horn", [57, 64], e, 1.4, 0.4, hall=0.65, att=0.03, rel=0.9, shape=DOWN, voices=2)

    def coins(self, f, g=-15, d=0.9, off=0.0):
        self.shot("0193", self.s(f), g, off=off, d=d, hall=0.2, hp=500)

    def sting(self, f, v=0.4, q=(57, 64, 69)):
        self.c("vlnP", [x + 12 for x in q], self.s(f), 0.3, v, hall=0.45, rel=0.3)
        self.c("vcP", [q[0] - 12], self.s(f), 0.5, v, hall=0.4, rel=0.4)


__all__ = ["Shops", "SH", "a", "b", "say", "CH", "DOWN", "FLAT", "SOFT", "SWELL", "UP"]
