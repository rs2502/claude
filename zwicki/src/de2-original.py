"""Deutsche Aufnahmen im Original (kein Tempo, keine Tonhöhe verändert). Nur stille Pausen werden gekürzt, und nur wenn die Folge sonst über 30 s käme.
Liest assets/de2-roh/zwicki-NN.mp3 und die Wortzeiten der früheren, um 6 % beschleunigten Fassung (de2-roh/words-106.json)."""
import json,os,re,subprocess
R='/home/user/claude/zwicki/';W=R+'assets/de2-roh/words-106.json';N='01 02 03 04 05 06 07 08 09 11'.split()
if not os.path.exists(W): json.dump({n:json.load(open(R+f'src/zwicki-{n}-de2-words.json')) for n in N},open(W,'w'),ensure_ascii=False)
old=json.load(open(W));LIMIT=29.95;TAIL=1.9;KEEP=.2
for n in N:
    raw=R+f'assets/de2-roh/zwicki-{n}.mp3';p=R+f'assets/zwicki-{n}-de2-vo.mp3';w=[[a,t*1.06] for a,t in old[n]]
    end=[t for a,t in w if a.lower().startswith('mir')][-1]+.42;need=.35+end+TAIL-LIMIT
    o=subprocess.run(['ffmpeg','-hide_banner','-i',raw,'-af','silencedetect=noise=-38dB:d=0.22','-f','null','-'],capture_output=True,text=True).stderr
    z=[(float(a),float(b)) for a,b in zip(re.findall(r'silence_start: ([\d.]+)',o),re.findall(r'silence_end: ([\d.]+)',o))];z=[(a,b) for a,b in z if .1<a and b<end-.3]
    free=sum(b-a-KEEP for a,b in z if b-a>KEEP);k=max(0,min(1,need/free)) if free else 0
    cut=[((a+b)/2-(b-a-KEEP)*k/2,(a+b)/2+(b-a-KEEP)*k/2) for a,b in z if k and b-a>KEEP]
    f=lambda t:t-sum(max(0,min(t,b)-a) for a,b in cut)
    if cut:
        s=[0]+[x for c in cut for x in c];seg=[(s[i],s[i+1] if i+1<len(s) else None) for i in range(0,len(s),2)]
        g=''.join(f"[0]atrim={a:.4f}{'' if b is None else f':{b:.4f}'},asetpts=PTS-STARTPTS[s{i}];" for i,(a,b) in enumerate(seg))+''.join(f'[s{i}]' for i in range(len(seg)))+f'concat=n={len(seg)}:v=0:a=1'
        subprocess.run(['ffmpeg','-v','error','-y','-i',raw,'-filter_complex',g,'-b:a','192k',p],check=True)
    else: open(p,'wb').write(open(raw,'rb').read())
    json.dump([[a,round(f(t),2)] for a,t in w],open(R+f'src/zwicki-{n}-de2-words.json','w'),ensure_ascii=False)
    subprocess.run(['python3','/home/user/claude/wolli-reels/src/mouth.py',p,R+f'src/zwicki-{n}-de2-mouth.json'],check=True,stdout=subprocess.DEVNULL)
    e=f(end);print(n,'nötig',round(need,2),'Pausen gekürzt',round(sum(b-a for a,b in cut),2),'von',round(free,2),'Ende',round(.35+e+min(TAIL,LIMIT-.35-e),2),'Ausklang',round(min(TAIL,LIMIT-.35-e),2))
