import sys
n=int(sys.argv[1]); m=n-1
p='src/Root.tsx'; b=open(p,'rb').read(); crlf=b'\r\n' in b; s=b.decode('utf8').replace('\r\n','\n')
i=f'import {{ ZombieIslandPart{m} }} from "./videos/zombie-island/Part{m}";'
assert i in s
s=s.replace(i,i+'\n'+i.replace(f'Part{m}',f'Part{n}'))
s=s.replace(f'P{m} as ZI_P{m} }}',f'P{m} as ZI_P{m}, P{n} as ZI_P{n} }}')
l=[l for l in s.split('\n') if f'"ZombieIsland-P{m}"' in l][0]
s=s.replace(l,l+'\n'+l.replace(f'P{m}',f'P{n}').replace(f'Part{m}',f'Part{n}'))
open(p,'wb').write((s.replace('\n','\r\n') if crlf else s).encode('utf8'))
p='out/zi/main.ts'; s=open(p,encoding='utf8').read()
import re
s=re.sub(r'import \{ createPart\d+ as older \}[^\n]*',f'import {{ createPart{m} as older }} from "../../src/videos/zombie-island/part{m}/world";',s)
s=re.sub(r'import \{ createPart\d+ as newer \}[^\n]*',f'import {{ createPart{n} as newer }} from "../../src/videos/zombie-island/part{n}/world";',s)
open(p,'w',encoding='utf8').write(s)
