// thickest letter stroke near the middle of the hook word -> `focus` for ZoomThrough: node focus.cjs FERSEN
const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
(async()=>{const w=process.argv[2],b=await chromium.launch(),p=await b.newPage({viewport:{width:1080,height:1920}});
const f=n=>fs.readFileSync(path.join(__dirname,'../fonts',n)).toString('base64');
for(const [n,file,t] of [['dunkel','OpenSansItalic.ttf',`<text x="70" y="433" transform="rotate(-4 70 433)" style="font:italic 800 150px F">${w}-</text>`],['hell','Montserrat.ttf',`<text x="540" y="837" text-anchor="middle" style="font:900 ${Math.min(260,900/(w.length*.74))}px F;letter-spacing:${-.04*Math.min(260,900/(w.length*.74))}px">${w}</text>`]]){
await p.setContent(`<style>@font-face{font-family:F;font-weight:100 900;font-style:${n=='dunkel'?'italic':'normal'};src:url(data:font/ttf;base64,${f(file)})}body{margin:0}</style><svg width=1080 height=1920>${t}</svg>`);await p.evaluate(()=>document.fonts.ready);
const png=(await p.screenshot()).toString('base64');
console.log(n,await p.evaluate(async s=>{const i=new Image();i.src='data:image/png;base64,'+s;await i.decode();const c=document.createElement('canvas');c.width=1080;c.height=1920;const x=c.getContext('2d');x.drawImage(i,0,0);const d=x.getImageData(0,0,1080,1920).data,ink=(a,b)=>d[(b*1080+a)*4]<100;
let L=1080,R=0;for(let y=200;y<900;y++)for(let a=0;a<1080;a++)if(ink(a,y)){L=Math.min(L,a);R=Math.max(R,a)}
const m=(L+R)/2;let best=[0];for(let y=250;y<880;y+=2)for(let a=L;a<R;a+=2){if(!ink(a,y))continue;let r=0;for(;r<40;r++){let ok=1;for(let k=0;k<16;k++){const q=k*Math.PI/8;if(!ink(Math.round(a+r*Math.cos(q)),Math.round(y+r*Math.sin(q)))){ok=0;break}}if(!ok)break}const s=r-Math.abs(a-m)/60;if(s>best[0])best=[s,a,y,r]}return {focus:[best[1],best[2]],radius:best[3],word:[L,R]}},png))}
await b.close()})();
