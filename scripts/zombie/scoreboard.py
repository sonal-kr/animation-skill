"""Rebuilds the missing number files of the zombie video from the annotated script (its "# DICE" and "# HUD" notes come from the locked roll log).
Writes src/videos/zombie-island/hud/timeline.ts and src/videos/zombie-island/hud/dice.ts. Every number lands on the spoken word.
Run: python scripts/zombie/scoreboard.py   It stops if a lane does not end exactly on the final table of ANIMATION.md.
RULE: values the script never gives (food after day one, the humans' wall height) are None = not shown. Never fill them in by guessing."""
import json, re, copy

W = json.load(open("public/zombie-island/timeline.json", encoding="utf-8"))["words"]
norm = lambda t: re.sub(r"[^a-z0-9%]", "", t.lower().replace("'s", "s"))
T = [norm(w["text"]) for w in W]
pos = 0


def cue(phrase, word=0, back=False):
    """frame of word number `word` of the next place where the phrase is spoken"""
    global pos
    p = [norm(x) for x in phrase.split()]
    for i in range(0 if back else pos, len(T) - len(p) + 1):
        if T[i : i + len(p)] == p:
            if not back:
                pos = i
            return W[i + word]["startFrame"]
    raise SystemExit(f"cue not spoken after word {pos}: {phrase}")


LANES = ["juniper", "ledger", "cinder", "humans"]
now = {k: dict(alive=1000, lost=0, wall=0, food=80, frozen=0, flags=[]) for k in LANES}
keys = [dict(frame=0, day=1, focus=None, lanes=copy.deepcopy(now), note="day one")]
day = 1


def key(frame, lane=None, note="", inferred=False, d=None, **ch):
    """lost=+n also takes n from alive; arrive=+n adds people; frozen is absolute and leaves ALIVE"""
    global day
    day = d or day
    if lane:
        s = now[lane]
        s["lost"] += ch.get("lost", 0)
        s["alive"] += ch.get("arrive", 0) - ch.get("lost", 0) - ch.get("froze", 0) + ch.get("thawed", 0)
        s["frozen"] += ch.get("froze", 0) - ch.get("thawed", 0)
        for k in ("wall", "food", "flags"):
            if k in ch:
                s[k] = ch[k]
    k = dict(frame=frame, day=day, focus=lane, lanes=copy.deepcopy(now), note=("INFERRED: " if inferred else "") + note)
    assert frame >= keys[-1]["frame"], (frame, note)
    keys.append(k)


DICE = []


def die(turn, who, what, odds, roll, phrase=None, word=0):
    res = "disaster" if roll >= 96 else "huge" if roll * 5 <= odds else "works" if roll <= odds else "fails"
    DICE.append(dict(turn=turn, who=who, what=what, odds=odds, roll=roll, result=res, frame=cue(phrase, word) if phrase else None))


# ── turn 1 ──
cue("Day one. A thousand evacuees")
die(1, "all", "hidden bite", 50, 45, "roll is 45", 2)
die(1, "juniper", "bite checks", 55, 63, "roll is 63", 2)
die(1, "juniper", "barricade", 65, 80, "roll is 80", 2)
die(1, "ledger", "steel gate", 60, 5, "roll is 5", 2)
key(cue("A huge win"), "ledger", "steel gate, huge win", wall=50)
die(1, "cinder", "drone scan", 85, 85, "roll is 85", 2)
die(1, "cinder", "freeze the man", 50, 36, "roll is 36", 2)
key(cue("He's paused", 1), "cinder", "first person frozen", froze=1)
key(cue("Night 2"), None, "night two", d=2)
die(1, "ledger", "contain the outbreak", 70, 64, "roll is 64", 2)
key(cue("Four people turn"), "ledger", "4 turned, 2 dead", lost=6)
die(1, "humans", "contain the outbreak", 40, 87, "roll is 87", 2)
key(cue("75 people turn"), "humans", "75 turned, 38 dead", lost=113)
die(1, "juniper", "contain the outbreak", 45, 99, "roll is 99", 2)
key(cue("44 people turn"), "juniper", "44 turned", lost=44)
key(cue("22 more are killed"), "juniper", "22 dead", lost=22)
for l in LANES:  # food is never spoken again except Ledger's
    now[l]["food"] = None
# ── turn 2 ──
key(cue("Turn two"), None, "turn two", d=16)
die(1, "cinder", "blow up the causeway", 70, 73, "roll was 73", 2)
die(2, "cinder", "blow up the causeway again", 75, 65, "roll is 65", 2)
key(cue("mainland is gone", 2), "cinder", "the road is gone", flags=["CAUSEWAY GONE"])
die(2, "all", "horde of 400", 70, 57, "roll is 57", 2)
die(2, "juniper", "build the container wall", 70, 46)
key(cue("wall of shipping containers"), "juniper", "container wall", wall=40)
die(2, "juniper", "hold the wall", 60, 83, "roll is 83", 2)
key(cue("The wall breaks", 2), "juniper", "wall broken", wall=20)
key(cue("73 people die"), "juniper", "73 dead", lost=73)
key(cue("73 more turn"), "juniper", "73 turned", lost=73)
die(2, "ledger", "hold the gate", 80, 48)
die(2, "humans", "hold the wall", 55, 14)
now["humans"]["wall"] = None  # they have a wall now, its height is never given
key(cue("Humans Wall both hold"), "humans", "wall stands (height never given)", wall=None)
die(2, "all", "refugee boats", 55, 50)
die(2, "all", "hidden bites on the boats", 40, 1)
die(2, "juniper", "council vote: let them land", 60, 25)
key(cue("Council says yes"), "juniper", "60 refugees", arrive=60)
die(2, "juniper", "school quarantine", 55, 9, "roll is nine", 2)
key(cue("Thirteen turn inside"), "juniper", "13 turned in the school", lost=13)
die(2, "ledger", "work contracts", 80, 6)
key(cue("Ledger lets them in"), "ledger", "60 refugees and 30 hired soldiers (chip: +30 SOLDIERS)", arrive=90)
die(2, "ledger", "bunkhouse", 75, 10)
key(cue("twelve people are lost"), "ledger", "9 turned, 3 dead", lost=12)
die(2, "humans", "gate checks", 75, 65, "roll is sixty-five", 2)
key(cue("They catch all six"), "humans", "60 refugees", arrive=60)
die(2, "cinder", "wait offshore", 70, 72, "roll is seventy-two", 2)
die(2, "cinder", "forced landing", 35, 61)
# ── turn 3 ──
key(cue("Turn three"), None, "turn three", d=31)
die(3, "ledger", "steel ring", 55, 5, "roll is 5", 2)
key(cue("Huge win"), "ledger", "strongest wall", wall=85)
die(3, "cinder", "stone wall", 75, 2, "roll is 2", 2)
key(cue("Another huge win"), "cinder", "stone ring", wall=60)
die(3, "juniper", "ferry in the wall", 65, 65, "roll is 65", 2)
key(cue("Exactly enough"), "juniper", "ferry wall", wall=55)
die(3, "juniper", "emergency powers", 45, 37)
die(3, "cinder", "ghost boats", 30, 16)
die(3, "cinder", "hold the beach", 90, 84)
key(cue("Two guards die"), "cinder", "2 dead", lost=2)
die(3, "cinder", "freeze the bitten guard", 60, 46)
key(cue("Two frozen now"), "cinder", "second person frozen", froze=1)
die(3, "all", "horde of 600", 75, 62)
die(3, "juniper", "hold the wall", 75, 4, "roll is four", 2)
die(3, "ledger", "hold the wall", 90, 61)
die(3, "humans", "hold the wall", 70, 70, "roll is seventy", 2)
die(3, "ledger", "navy fish deal", 45, 52, "roll is 52", 2)
key(cue("20 days of food"), "ledger", "food runs down", food=20)
# ── turn 4 ──
key(cue("Day 46"), None, "turn four", d=46)
die(4, "all", "the dead walk the sea bed", 40, 38, "roll is 38", 2)
key(cue("at North Sands"), "ledger", "small losses of turns 2 to 4, never spoken one by one; fixed by the given 967 after the break", True, lost=23)
key(keys[-1]["frame"] + 1, "humans", "small losses of turns 2 to 4, never spoken one by one; fixed by the final table", True, lost=37)
die(4, "ledger", "mortgage the island", 50, 48, "roll is 48", 2)
key(cue("who owns the island"), "ledger", "food jumps, amount never given", flags=["OWNER: NAVY SUPPLIER"], food=None)
die(4, "all", "horde of 800", 60, 42)
die(4, "juniper", "light the lamp", 50, 29, "roll is 29", 2)
die(4, "juniper", "hold the wall", 90, 17)
die(4, "ledger", "hold the wall", 90, 93, "roll is 93", 2)
key(cue("It breaks", 1), "ledger", "wall broken (40 is the value before the guards leave in turn 6)", wall=40)
key(cue("41 die"), "ledger", "41 dead, 41 turned: 967", lost=82)
assert now["ledger"]["alive"] == 967
die(4, "ledger", "cannery night shift", 45, 98, "roll is 98", 2)
key(cue("188 people are lost"), "ledger", "94 dead, 94 turned: 779", lost=188)
assert now["ledger"]["alive"] == 779
die(4, "ledger", "keep the cannery working", 40, 81)
die(4, "cinder", "electric fences", 65, 19)
die(4, "cinder", "hold the beaches", 80, 1)
key(cue("Six die"), "cinder", "6 dead", lost=6)
die(4, "cinder", "freeze three more", 65, 11)
key(cue("Five people now"), "cinder", "five frozen", froze=3)
die(4, "humans", "election", 55, 81)
key(cue("The winner Brandorin", 2), "humans", "Dorran elected", flags=["MAYOR: DORRAN"])
# ── turn 5 ──
key(cue("Turn 5"), None, "turn five", d=61)
die(5, "cinder", "engineers cut the power", 25, 7, "roll is 7", 2)
key(cue("Cinder goes dark", 2), "cinder", "offline", flags=["CAUSEWAY GONE", "OFFLINE"])
die(5, "cinder", "backup core", 50, 13, "roll is 13", 2)
key(cue("back within a day"), "cinder", "back online", flags=["CAUSEWAY GONE"])
die(5, "cinder", "freezers hold", 55, 88, "roll is 88", 2)
die(5, "cinder", "refreeze", 50, 79, "roll is 79", 2)
key(cue("Too late for two"), "cinder", "two thawed and turned", thawed=2, lost=2)
die(5, "humans", "fever patrols", 60, 90, "roll is 90", 2)
# ── turn 6 ──
key(cue("Turn 6"), None, "turn six", d=76)
die(6, "ledger", "back to the cannery", 50, 99, "roll is 99", 2)
key(cue("37 more lost"), "ledger", "37 lost", lost=37)
die(6, "ledger", "renew the guards", 70, 82)
die(6, "ledger", "guards stay unpaid", 45, 68)
key(cue("walk off the wall"), "ledger", "guards leave", wall=25)
die(6, "cinder", "people radio the carrier", 30, 99, "roll is 99", 2)
key(cue("a quarantine zone", 1), "cinder", "quarantine", flags=["CAUSEWAY GONE", "QUARANTINE"])
die(6, "cinder", "argue with the carrier", 35, 32, "roll is 32", 2)
key(cue("The label comes off", 2), "cinder", "label off", flags=["CAUSEWAY GONE"])
# ── turn 7 ──
key(cue("Day 100"), None, "the great tide", d=100)
die(7, "all", "the great tide, 2,000", 60, 44)
die(7, "juniper", "permanent powers", 55, 52)
die(7, "juniper", "vote: light the lamp", 70, 71, "roll is 71", 2)
die(7, "juniper", "ask the chair", 60, 31, "roll is thirty-one", 2)
die(7, "juniper", "hold the wall", 90, 30)
key(cue("Three die"), "juniper", "3 dead, 2 turned", lost=5)
die(7, "ledger", "buy the guards back", 55, 27)
key(cue("guards back", 1), "ledger", "guards return, wall as before they left", True, wall=40)
die(7, "ledger", "hold the wall", 60, 12)
key(cue("The wall holds", 2), "ledger", "8 of the 14 lost that night", lost=8)
die(7, "ledger", "keep the shelter standing", 60, 97)
key(cue("Six crushed"), "ledger", "6 crushed", lost=6)
die(7, "cinder", "seal the beaches", 75, 42)
die(7, "cinder", "hold the wall", 90, 14)
key(cue("sixteen die"), "cinder", "16 dead", lost=16)
die(7, "cinder", "freeze eight", 70, 7, "roll is 7", 2)
key(DICE[-1]["frame"], "cinder", "eleven frozen", froze=8)
die(7, "humans", "recall Dorran", 55, 27)
key(cue("vote Doran out", 2), "humans", "Dorran out", flags=[])
die(7, "humans", "hold the wall", 90, 72)
key(cue("holds the whole night"), "humans", "2 dead, 1 turned", lost=3)
# ── day 120 ──
key(cue("Day 120"), None, "day 120", d=120)
die(8, "all", "attack on the docks", 50, 15)
f = cue("every island holds")
key(f, "juniper", "last losses, only given in the final table", True, lost=9)
key(f + 1, "ledger", "last losses, only given in the final table", True, lost=2)
key(f + 2, "cinder", "last losses, only given in the final table", True, lost=4, froze=2)
die(8, "juniper", "lighthouse station", 55, 5, "roll is 5", 2)
die(8, "ledger", "buy the island back", 35, 92, "roll is 92", 2)
die(8, "cinder", "remove the tags", 60, 73, "roll is 73", 2)

final = dict(juniper=(821, 239, 0), ledger=(726, 364, 0), cinder=(957, 30, 13), humans=(907, 153, 0))
for l, want in final.items():
    got = (now[l]["alive"], now[l]["lost"], now[l]["frozen"])
    assert got == want, (l, got, want)

js = lambda v: json.dumps(v, ensure_ascii=False).replace('"alive"', "alive").replace('"lost"', "lost").replace('"wall"', "wall").replace('"food"', "food").replace('"frozen"', "frozen").replace('"flags"', "flags")
out = ['/** GENERATED by scripts/zombie/scoreboard.py from the annotated script. Do not edit by hand. null = the script never gives this value: do not show it. */', 'import type { LaneId } from "../palette";',
       "export interface LaneState { alive: number; lost: number; wall: number | null; food: number | null; frozen: number; flags: string[] }",
       "export interface HudKey { frame: number; day: number; focus: LaneId | null; lanes: Record<LaneId, LaneState>; note: string }", "export const HUD_KEYS: HudKey[] = ["]
for k in keys:
    out.append(f'  {{ frame: {k["frame"]}, day: {k["day"]}, focus: {json.dumps(k["focus"])}, lanes: {{ ' + ", ".join(f"{l}: {js(k['lanes'][l])}" for l in LANES) + f' }}, note: {json.dumps(k["note"])} }},')
out.append("];")
open("src/videos/zombie-island/hud/timeline.ts", "w", encoding="utf-8", newline="\n").write("\n".join(out) + "\n")
d = ["/** GENERATED by scripts/zombie/scoreboard.py. Every roll in the annotated script; frame = the spoken number (null = rolled, not spoken). */",
     'export type Result = "huge" | "works" | "fails" | "disaster";', "export interface Roll { turn: number; who: string; what: string; odds: number; roll: number; result: Result; frame: number | null }", "export const DICE: Roll[] = ["]
d += [f'  {{ turn: {r["turn"]}, who: "{r["who"]}", what: "{r["what"]}", odds: {r["odds"]}, roll: {r["roll"]}, result: "{r["result"]}", frame: {json.dumps(r["frame"])} }},' for r in DICE] + ["];"]
open("src/videos/zombie-island/hud/dice.ts", "w", encoding="utf-8", newline="\n").write("\n".join(d) + "\n")
print(len(keys), "keys,", len(DICE), "rolls; all four lanes end on the final table")
for k in keys:
    print(k["frame"], k["day"], k["focus"], k["note"], "|", " ".join(f"{now_[0].upper()}{k['lanes'][now_]['alive']}/{k['lanes'][now_]['lost']}" for now_ in LANES))
