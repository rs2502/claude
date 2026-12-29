# mouth envelope (RMS per video frame, 30 fps, 0..1): python3 mouth.py vo.mp3 mouth.json
import array,json,math,subprocess,sys
a=array.array('h',subprocess.run(['ffmpeg','-v','error','-i',sys.argv[1],'-f','s16le','-ac','1','-ar','24000','-'],capture_output=True,check=True).stdout)
r=[math.sqrt(sum(x*x for x in a[i:i+800])/len(a[i:i+800])) for i in range(0,len(a),800)]
top=sorted(r)[int(len(r)*.98)]
json.dump([round(min(1,v/top),3) for v in r],open(sys.argv[2],'w'))
print(len(r))
