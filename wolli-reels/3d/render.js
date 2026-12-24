// Ohne Argumente: MP4. Mit Zeiten: Standbilder out/s_<t>.jpg
const {chromium}=require('playwright'),fs=require('fs'),{spawn}=require('child_process');
(async()=>{
  const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
  const ts=process.argv.slice(2).map(Number), FPS=30, N=8*FPS;
  const open=async()=>{const p=await b.newPage();p.on('console',m=>m.type()=='error'&&console.log(m.text()));p.on('pageerror',e=>console.log(e.message));
    await p.goto('file://'+__dirname+'/out/wolli-3d.html#export');await p.waitForFunction('window.ready');return p;};
  const shot=async(p,t)=>Buffer.from((await p.evaluate(t=>frame(t),t)).split(',')[1],'base64');
  const p=await open();
  if(ts.length)for(const t of ts)fs.writeFileSync(`${__dirname}/out/s_${t}.jpg`,await shot(p,t));
  else{
    const ff=spawn('ffmpeg',['-y','-v','error','-f','image2pipe','-c:v','mjpeg','-r',FPS,'-i','-','-vf','scale=1080:1920:flags=lanczos:in_range=pc:out_range=tv,format=yuv420p','-c:v','libx264','-crf','15','-preset','slow','-movflags','+faststart',__dirname+'/out/wolli-3d.mp4'],{stdio:['pipe','inherit','inherit']});
    for(let i=0;i<N;i++){const d=await shot(p,i/FPS);if(!ff.stdin.write(d))await new Promise(r=>ff.stdin.once('drain',r));}
    ff.stdin.end();await new Promise(r=>ff.on('close',r));
  }
  await b.close();
})();
