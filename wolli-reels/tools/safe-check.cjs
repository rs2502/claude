// Safe Zone nachmessen: node safe-check.cjs <bundle> Dunkel01 [Dunkel02 ...]  (Kompositionen "Safe01" ... aus src/start/safe-index.tsx)
const {selectComposition,renderFrames}=require('/root/claude-video-effects/node_modules/@remotion/renderer');
(async()=>{const [,,serveUrl,...ids]=process.argv;
await Promise.all(ids.map(async id=>{const m={};const o={serveUrl,browserExecutable:'/opt/pw-browsers/chromium',timeoutInMilliseconds:1800000,logLevel:'error'};
const composition=await selectComposition({...o,id});
await renderFrames({...o,composition,inputProps:{},imageFormat:'none',outputDir:null,everyNthFrame:3,concurrency:2,onStart:()=>{},onFrameUpdate:()=>{},
onBrowserLog:l=>{const i=l.text.indexOf('SAFE|');if(i<0)return;const [,r,f,a,n,w]=l.text.slice(i).split('|');const k=a+' '+n,v=w.split(',').map(Number);const e=m[k]??={von:1e9,bis:0,max:[0,0,0,0]};e.von=Math.min(e.von,+f);e.bis=Math.max(e.bis,+f);e.max=e.max.map((x,i)=>Math.max(x,v[i]));}});
console.log(`== ${id}: ${Object.keys(m).length} Ausreisser (links,rechts,oben,unten in px)`);for(const [k,e] of Object.entries(m))console.log(`  ${k} | Bild ${e.von}-${e.bis} | ${e.max.join(',')}`);}));process.exit(0);})().catch(e=>{console.log(e);process.exit(1)});
