# Setzt das vorhandene wolli-3d.mp4 in das fertige dunkle Reel ein (reiner Videoschnitt, kein 3D-Rendern).
# python3 einsetzen.py out.mp4 [t1 t2 ...]  -> mit Zeiten nur Prüfbilder
import sys,re,subprocess,numpy as np,cv2
from multiprocessing import Pool
from scipy.ndimage import binary_fill_holes
cv2.setNumThreads(1)
B=__file__.rsplit('/',1)[0]+'/..' if '/' in __file__ else '..'
W,H,FPS=1080,1920,30
src=open(B+'/src/WolliFull.tsx').read()
VO=float(re.search(r'\bVO = ([\d.]+)',src).group(1))
A=np.array([[float(a),float(b)] for a,b in re.findall(r'\[\s*(-?[\d.]+),\s*(-?[\d.]+)\s*\]',re.search(r'ANCHORS[^=]*=\s*\[(.*?)\];',src,re.S).group(1))])
at=lambda s:float(np.interp(s,A[:,0],A[:,1]))+VO
CUT=[at(x) for x in(1.2,4.85,7.25,10.66,16.92,22.34,27.32)]+[34.0]; END=at(30.36)
def frames(p):
    o=subprocess.Popen(['ffmpeg','-v','error','-i',p,'-f','rawvideo','-pix_fmt','bgr24','-'],stdout=subprocess.PIPE)
    while True:
        b=o.stdout.read(W*H*3)
        if len(b)<W*H*3:return
        yield np.frombuffer(b,np.uint8).reshape(H,W,3)
def cutout(f):                               # 3D-Figur freistellen, Schatten weglassen
    g=f.astype(np.float32); bg=np.median(g[:60].reshape(-1,3),0)
    sat=g.max(2)-g.min(2); a=np.clip((sat-38)/60,0,1); a=np.maximum(a,np.clip((95-g.max(2))/40,0,1))
    a=np.maximum(a,np.clip((g[...,1]-bg[1]-1)/3,0,1)*np.clip((sat-12)/10,0,1))   # heller Glanz gehört zur Figur
    n,l,st,_=cv2.connectedComponentsWithStats((a>.35).astype(np.uint8))
    k=l==1+np.argmax(st[1:,4]); loch=(binary_fill_holes(k)&~k).astype(np.uint8); n,l,st,_=cv2.connectedComponentsWithStats(loch)
    for j in range(1,n):                     # Löcher füllen, aber Lücken zwischen Arm und Körper offen lassen
        if st[j,4]<60 or np.abs(np.median(g[l==j],0)-bg).max()>9: k|=l==j
    a=np.where(cv2.erode(k.astype(np.uint8),np.ones((5,5)))>0,1,a*cv2.dilate(k.astype(np.uint8),np.ones((3,3))))
    a=a.astype(np.float32); c=(g-(1-a[...,None])*bg)/np.maximum(a[...,None],.15)
    return cv2.resize(np.dstack([np.clip(c,0,255)*a[...,None],a]),None,fx=SC,fy=SC,interpolation=cv2.INTER_AREA)
SC=.485; AX,AY=513*SC,1424*SC                 # Fußpunkt der Figur im 3D-Clip
tj=CUT[1]+.35                                # Sprung liegt in der Szene "Tipp 1"
r=(tj-2.5)/2                                 # vor/zurück winken, bis der Sprung drankommt
key=[(0,0),(2.4,2.4),(2.4+r,2.4-r),(tj,2.5)]
t=tj+4.0
key+=[(t,6.5),(t+1.5,8.0),(t+5.1,4.4),(t+11.1,10.4),(t+17.1,4.4),(t+23.1,10.4),(t+29.1,4.4)]
kt,kT=zip(*key)
def init():
    global RGBA,bgI,spine
    RGBA=np.load('/tmp/claude-0/s/754451628032/scratchpad/cut.npy',mmap_mode='r')
    bgI=cv2.imread(B+'/assets/bg-v2.jpg').astype(np.float32)
    s=cv2.resize(cv2.imread(B+'/anatomie/12_ruecken-lws.webp',-1),(W,H),interpolation=cv2.INTER_AREA).astype(np.float32)
    if s.shape[2]==3: s=np.dstack([s,np.full((H,W),255,np.float32)])
    spine=s
def over(bg,fg,M,blur):
    f=cv2.warpAffine(fg,M,(W,H),flags=cv2.INTER_LINEAR)
    if blur>.3:f=cv2.GaussianBlur(f,(0,0),blur)
    return bg*(1-f[...,3:])+f[...,:3]
def comp(job):
    i,f=job; t=i/FPS; f=f.astype(np.float32); z=1;blur=0
    if t>=CUT[0]:
        j=max(n for n in range(7) if t>=CUT[n]); st=t-CUT[j]; e=lambda d:1-(1-min(1,st/d))**3
        z=1+.03*st/(CUT[j+1]-CUT[j])+.04*(1-e(.25)); blur=20*(1-e(.2))
    q=np.clip((t-END+.4)/.6,0,1); q=4*q**3 if q<.5 else 1-(-2*q+2)**3/2
    p=bgI; dx=int(1000*q)
    sp=np.zeros_like(spine); sp[:,dx:]=spine[:,:W-dx]; al=sp[...,3:]/255; p=p*(1-al)+sp[...,:3]*al
    M=np.float32([[z,0,430*(1-z)],[0,z,1100*(1-z)]])
    p=cv2.warpAffine(p,M,(W,H),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
    if blur>.3:p=cv2.GaussianBlur(p,(0,0),blur)
    # alten 2D-Wolli wegnehmen: Rechteck + alles, was grün an ihm hängt
    m=np.zeros((H,W),np.uint8); cx=int(430+110*q); m[876:1296,max(0,cx-330):cx+330]=1
    b,g,r_=f[...,0],f[...,1],f[...,2]; lime=((g>110)&(g-b>70)&(g-r_>8)).astype(np.uint8); lime[1296:]=0; lime[:640]=0
    if t>END: lime[:850]=0
    n,l=cv2.connectedComponents(cv2.dilate(lime,np.ones((13,13),np.uint8))); ids=np.unique(l[1000:1060,cx-60:cx+60]); 
    c=np.isin(l,ids[ids>0]).astype(np.uint8); m|=cv2.dilate(c,np.ones((27+int(blur*2),)*2,np.uint8))
    m=cv2.GaussianBlur(m.astype(np.float32),(0,0),2)[...,None]; o=f*(1-m)+p*m
    T=np.interp(t,kt,kT); fr=int(round(T*FPS))%240
    G=np.float32([[z,0,z*(cx-AX)+430*(1-z)],[0,z,z*(1284-AY)+1100*(1-z)]])
    return i,np.clip(over(o,RGBA[fr],G,blur),0,255).astype(np.uint8)
if __name__=='__main__':
    C='/tmp/claude-0/s/754451628032/scratchpad/cut.npy'
    with Pool(4) as p: np.save(C,np.stack(p.map(cutout,frames(B+'/output/wolli-3d.mp4'),4)).astype(np.float32))
    R=B+'/output/12_ruecken-lws_dunkel.mp4'; ts=[int(float(x)*FPS) for x in sys.argv[2:]]
    print('Schnitte',[round(x,2) for x in CUT],'Ende',round(END,2),'Sprung',round(tj,2))
    if ts:
        with Pool(4,init) as p:
            r=p.map(comp,[(i,f) for i,f in enumerate(frames(R)) if i in ts],1)
        n=6; im=[cv2.resize(x[1],(300,533),interpolation=cv2.INTER_AREA) for x in r]
        while len(im)%n: im.append(im[0]*0)
        cv2.imwrite(sys.argv[1],np.vstack([np.hstack(im[k:k+n]) for k in range(0,len(im),n)]));sys.exit()
    ff=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','bgr24','-s','1080x1920','-r','30','-i','-','-i',R,'-map','0:v','-map','1:a','-c:a','copy','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:v','libx264','-crf','17','-preset','fast','-movflags','+faststart',sys.argv[1]],stdin=subprocess.PIPE)
    it=enumerate(frames(R))
    with Pool(4,init) as p:
        while True:
            c=[x for _,x in zip(range(32),it)]
            if not c:break
            for _,o in p.map(comp,c,2): ff.stdin.write(o.tobytes())
    ff.stdin.close();ff.wait()
