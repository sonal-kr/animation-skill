"""shots.json + timeline.json to src/videos/three-shops/voice.json: [shot starts], [word, frame]"""
import json
S = json.load(open('scripts/three-shops/shots.json', encoding='utf8')); W = json.load(open('public/three-shops/timeline.json', encoding='utf8'))['words']
FIX = {13: 5326, 61: 26705, 73: 32479}; END = 41920
st = []; prev = None
for q in S:
    if q['a'] is None: continue
    a = FIX.get(q['n'], q['a']); e = max([w['endFrame'] for w in W if w['endFrame'] <= a + 2] or [0])
    s = 0 if not st else max(e + 2, a - 12) if a - e > 4 else a
    st.append([q['n'], s, a])
json.dump({'shots': [[n, s] for n, s, a in st], 'end': END, 'words': [[w['text'].strip().replace('\ufffd', ''), w['startFrame']] for w in W]}, open('src/videos/three-shops/voice.json', 'w', encoding='utf8'), ensure_ascii=True)
for i, (n, s, a) in enumerate(st): print(n, s, round(((st[i + 1][1] if i + 1 < len(st) else END) - s) / 60, 1), end=' | ')
