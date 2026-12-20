import json,sys
a,b=int(sys.argv[1]),int(sys.argv[2])
w=json.load(open('public/zombie-island/timeline.json',encoding='utf8'))['words'];p=None;o=[]
for x in w:
    if a<=x['startFrame']<b:
        if p and x['startFrame']-p>24:o.append(f"|{x['startFrame']-p}|")
        o.append(f"{x['text']}@{x['startFrame']}");p=x['endFrame']
print(' '.join(o))
