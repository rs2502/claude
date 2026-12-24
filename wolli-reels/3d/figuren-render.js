// node figuren-render.js [Breite] [Samples] [wolli|wirbel]  -> out/figuren_steh.png, out/figuren_beuge.png
const {chromium}=require('playwright'),fs=require('fs'),{execSync}=require('child_process');
const W=+process.argv[2]||2400,N=+process.argv[3]||24,H=Math.round(W*.7),K=process.argv[4]||'wolli',ZIEL=K==='wirbel'?'../output/figuren-vergleich-wirbel.png':'../output/figuren-vergleich.png';process.chdir(__dirname);
execSync('npx esbuild figuren.js --bundle --minify --format=iife --outfile=out/fig.js --log-level=error');
fs.writeFileSync('out/fig.html','<!DOCTYPE html><meta charset=utf-8><body><script src=fig.js></script>');
Promise.all(['steh','beuge'].map(async p=>{const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
  const g=await b.newPage();g.setDefaultTimeout(0);g.on('pageerror',e=>console.log(e.message));g.on('console',m=>m.type()=='error'&&console.log(m.text()));
  await g.goto('file://'+__dirname+'/out/fig.html');await g.waitForFunction('window.ready');
  fs.writeFileSync(`out/figuren_${p}.png`,Buffer.from((await g.evaluate(([p,W,H,N,K])=>shot(p,W,H,N,[K,'wolf']),[p,W,H,N,K])).split(',')[1],'base64'));await b.close();})).then(async()=>{ // Vergleichsbild mit Beschriftung
  const b=await chromium.launch(),g=await b.newPage({viewport:{width:1080,height:1560},deviceScaleFactor:2});
  fs.writeFileSync('out/vergleich.html',`<!DOCTYPE html><meta charset=utf-8><style>@font-face{font-family:M;src:url(../../fonts/Montserrat.ttf);font-weight:100 900}*{margin:0}body{width:1080px;height:1560px;background:#b7c6d0;font-family:M;color:#1b2f52;position:relative;overflow:hidden}img{position:absolute;left:0;width:1080px}.n{position:absolute;top:40px;width:540px;text-align:center;font-weight:800;font-size:40px;letter-spacing:-.5px}</style><img src=figuren_beuge.png style="top:830px"><img src=figuren_steh.png style="top:105px"><div class=n style="left:20px">${K==='wirbel'?'Wirbel':'Wolli mit Körper'}</div><div class=n style="left:500px">Wolf</div>`);
  await g.goto('file://'+__dirname+'/out/vergleich.html');await g.waitForTimeout(500);await g.screenshot({path:ZIEL});await b.close();});
