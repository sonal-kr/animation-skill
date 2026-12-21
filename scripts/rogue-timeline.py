"""out/align7/words.json (whisper) to public/rogue-ai/timeline.json (frames at 60 fps); prints the words with frames and pauses."""
import json
w = json.load(open('out/align7/words.json', encoding='utf8'))
o, line, p = [], [], None
for x in w['words']:
    a, b = round(x['start'] * 60), round(x['end'] * 60)
    o.append({'text': x['text'], 'startFrame': a, 'endFrame': b})
    if p is not None and a - p > 20: line.append(f'|{a - p}|')
    line.append(f"{x['text']}@{a}"); p = b
json.dump({'fps': 60, 'durationInFrames': round(w['duration'] * 60), 'words': o}, open('public/rogue-ai/timeline.json', 'w', encoding='utf8'))
print(' '.join(line))
