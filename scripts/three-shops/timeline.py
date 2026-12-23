"""out/align9/words.json to public/three-shops/timeline.json (frames at 60 fps). With an argument: prints words from..to with frames and pauses."""
import json, sys
w = json.load(open('out/align9/words.json', encoding='utf8')); o, line, p = [], [], None
for x in w['words']:
    a, b = round(x['start'] * 60), round(x['end'] * 60); o.append({'text': x['text'].strip(), 'startFrame': a, 'endFrame': b})
    if p is not None and a - p > 14: line.append(f'|{a - p}|')
    line.append(f"{x['text'].strip()}@{a}"); p = b
json.dump({'fps': 60, 'durationInFrames': round(w['duration'] * 60), 'words': o}, open('public/three-shops/timeline.json', 'w', encoding='utf8'))
print(len(o), round(w['duration'] * 60)); print(' '.join(line))
