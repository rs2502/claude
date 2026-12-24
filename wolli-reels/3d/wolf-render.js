// node wolf-render.js <Zielordner> [Bilder, z.B. 10,50,90]  – 4 Browser parallel
const {chromium}=require('playwright'),fs=require('fs'),{execSync}=require('child_process');
const out=process.argv[2],L=process.argv[3]?process.argv[3].split(',').map(Number):[...Array(1020).keys()];process.chdir(__dirname);fs.mkdirSync(out,{recursive:true});fs.mkdirSync('out',{recursive:true});
execSync('npx esbuild wolf-reel.js --bundle --minify --format=iife --outfile=out/wr.js --log-level=error');fs.writeFileSync('out/wr.html','<!DOCTYPE html><meta charset=utf-8><body><script src=wr.js></script>');
let n=0;const t0=Date.now();
Promise.all([0,1,2,3].map(async()=>{const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']}),g=await b.newPage();g.setDefaultTimeout(0);g.on('pageerror',e=>console.log(e.message));
  await g.goto('file://'+__dirname+'/out/wr.html');await g.waitForFunction('window.ready');
  while(n<L.length){const i=L[n++];fs.writeFileSync(`${out}/${String(i).padStart(4,'0')}.png`,Buffer.from((await g.evaluate(i=>png(i),i)).split(',')[1],'base64'));if(n%100===0)console.log(n,((Date.now()-t0)/1000|0)+'s');}
  await b.close();})).then(()=>console.log('fertig',L.length,((Date.now()-t0)/1000).toFixed(1)+'s'));
