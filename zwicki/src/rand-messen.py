# edge.py video: distance of everything drawn from the screen edges, per steady stretch
import sys,subprocess,numpy as np
W,H,F=540,960,4
def run(f):
    r=subprocess.run(['ffmpeg','-v','error','-threads','1','-i',f,'-vf',f'fps={F},scale={W}:{H}','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout
    fr=np.frombuffer(r,np.uint8).reshape(-1,H,W,3).astype(np.int16); out=[]
    for i,a in enumerate(fr):
        s=np.concatenate([a[800:960:8,::8].reshape(-1,3),a[4:100:8,::8].reshape(-1,3)]).astype(float)
        m=s.mean(0); u=np.linalg.svd(s-m,full_matrices=False)[2][0]; t=(s-m)@u; lo,hi=np.percentile(t,[2,98])
        d=a.reshape(-1,3)-m; p=np.clip(d@u,lo-6,hi+6)[:,None]*u; fg=(np.abs(d-p).max(1)>26).reshape(H,W)
        z=fg[330:735]; c=np.where(z.sum(0)>=3)[0]; b=fg[450:735]; cb=np.where(b.sum(0)>=3)[0]
        low=np.where(fg[735:800].sum(1)>=3)[0]
        out.append((i/F,int(c[0]*2) if len(c) else 999,int(cb[-1]*2+2) if len(cb) else 0,int((735+low[-1])*2) if len(low) else 0))
    return out
if __name__=='__main__':
    o=run(sys.argv[1]); n=sys.argv[1].split('/')[-1][:14]
    # group equal stretches
    g=[]
    for t,l,r,b in o:
        if g and abs(g[-1][2]-l)<16 and abs(g[-1][3]-r)<16: g[-1][1]=t; g[-1][4]=max(b,g[-1][4]); g[-1][5]=min(l,g[-1][5]); g[-1][6]=max(r,g[-1][6])
        else: g.append([t,t,l,r,b,l,r])
    print(n,' | '.join(f"{a:.1f}-{e:.1f} L{x} R{y}"+(f" B{b}" if b>1480 else '') for a,e,l,r,b,x,y in g if e-a>=0.5 and (x<62 or y>945 or b>1480)))
