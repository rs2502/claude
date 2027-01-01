import subprocess,json,sys,numpy as np
raw=subprocess.run(['ffmpeg','-v','error','-i',sys.argv[1],'-ac','1','-ar','30000','-f','s16le','-'],capture_output=True,check=True).stdout
a=np.frombuffer(raw,np.int16)/32768
r=np.array([np.sqrt((a[i:i+1000]**2).mean()) for i in range(0,len(a)-999,1000)])
json.dump([round(float(min(1,x/np.percentile(r,97))),3) for x in r],open(sys.argv[2],'w'))
