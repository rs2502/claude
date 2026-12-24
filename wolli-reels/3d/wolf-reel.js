// Wolf für Reel 12: Gesten, Übungen und Lippen folgen den Sprechzeiten. frame(i) -> PNG mit Transparenz.
import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {V,cl,st,smin,smax,cone,ell,U,cut,local,grad,net,ik,C} from './figuren.js';
import WORDS from '../src/full-words.json';
import MOUTH from '../src/full-mouth.json';
const {sin,cos,PI,max,min,abs,hypot,exp}=Math, FPS=30, VO=.4;
/* ---------- Lippen: Buchstaben -> Mundformen [offen, Breite -1..1], über die Wortdauer verteilt ---------- */
const VIS=[[/^(sch|ch)/,.22,-.5,1],[/^(ei|ai|au|äu|eu)/,.95,.2,2.2],[/^(ie|ih)/,.35,.8,2],[/^(ah|aa)/,1,.2,2.2],[/^[a]/,1,.2,1.9],[/^[ä]/,.75,.5,1.9],[/^e/,.55,.5,1.4],[/^[iy]/,.38,.8,1.4],[/^[oö]/,.72,-.8,1.9],[/^[uü]/,.4,-1,1.8],
  [/^(mm|bb|pp|[mbp])/,0,0,1.1],[/^[fvw]/,.12,-.2,1],[/^[lndtsz]/,.26,.3,.75],[/^[rgkhqcxj]/,.32,0,.75]];
const SEG=[];
for(const[w,a,b]of WORDS){let s=w.toLowerCase().replace(/[^a-zäöüß]/g,'').replace(/ß/g,'s'),u=[],n=0;
  while(s){const r=VIS.find(v=>v[0].test(s)),m=r?s.match(r[0])[0].length:1;if(r){u.push(r);n+=r[3];}s=s.slice(m);}
  const len=min(b-a,.13*n*.75+.1);let t=a;for(const r of u){const d=len*r[3]/n;SEG.push([t,t+d,r[1],r[2]]);t+=d;}}
const env=v=>{const i=v*FPS,k=Math.floor(i);const g=j=>MOUTH[cl(j,0,MOUTH.length-1)]||0;return v<0?0:g(k)+(g(k+1)-g(k))*(i-k);};
const raw=v=>{const s=SEG.find(q=>v>=q[0]&&v<q[1]);if(!s)return[0,0];return[s[2]*cl(.45+.75*env(v)),s[3]];};
export function lips(v){let o=0,w=0,n=0;for(let i=-3;i<=3;i++){const g=exp(-i*i/4.5),r=raw(v+.03+i/60);o+=r[0]*g;w+=r[1]*g;n+=g;}return[o/n,w/n];}
/* ---------- Haltungen ---------- */
const arm=(x,y,z,p,d,t)=>({hand:V(x,y,z),pole:V(...p),dir:V(...d),thumb:V(...t)});
const mir=a=>({hand:V(-a.hand.x,a.hand.y,a.hand.z),pole:V(-a.pole.x,a.pole.y,a.pole.z),dir:V(-a.dir.x,a.dir.y,a.dir.z),thumb:V(-a.thumb.x,a.thumb.y,a.thumb.z)});
const A={rest:arm(.64,1.06,.14,[1,-.1,-.6],[.05,-1,.2],[-.2,0,1]),hip:arm(.46,1.36,.16,[1,-.1,-.35],[-.75,-.55,.25],[0,.3,1]),
  back:arm(.36,1.33,-.26,[1,.1,-.3],[-.85,-.2,-.1],[0,1,0]),up:arm(1.12,2.42,.35,[.6,-1,-.1],[.1,1,.05],[-1,.2,.1]),open:arm(1.08,1.66,.52,[.4,-1,-.3],[.75,.3,.5],[-.3,.6,-1]),
  high:arm(.98,2.8,.1,[1,-.1,-.1],[.12,1,0],[-1,0,0]),no:arm(.98,2.12,.55,[.7,-1,-.1],[.05,1,.1],[-1,.2,0]),fwd:arm(.33,1.36,.42,[.5,-1,0],[0,.05,1],[-.35,1,0]),
  grab:arm(.31,.34,.42,[1,.2,-.2],[-.05,-.7,.7],[0,.6,1]),hold:arm(.31,1.36,.52,[1,-.6,-.2],[-.25,-.05,1],[.1,1,0]),knee:arm(.34,1.02,.36,[1,.1,-.1],[-.1,-.35,1],[-1,.2,0]),
  flex:arm(1.0,2.38,.22,[1,-.5,.05],[-.35,1,0],[-.4,.3,1]),heart:arm(.1,1.72,.44,[1,-.5,.1],[-1,.25,.05],[0,1,.1])};
const S0={pel:V(0,1.24,0),lean:0,roll:0,tw:0,head:[0,0,0],L:'rest',R:'rest',fw:.24,fz:0,yaw:.1,wor:0,march:0};
const PO={idle:{},pain:{lean:.2,pel:V(.03,1.19,-.05),R:'back',L:'rest',head:[.1,-.06,.13],wor:1,yaw:-.12,roll:-.05},
  four:{R:'up',L:'hip',head:[-.04,.05,-.07]},open:{L:'open',R:'open',head:[-.05,0,.05]},hip:{L:'hip',R:'hip'},march:{march:1,yaw:.42},
  sitz:{pel:V(0,.74,-.42),lean:.42,L:'fwd',R:'fwd',fw:.33,fz:-.1,yaw:.72},streck:{L:'high',R:'high',head:[-.12,0,0],pel:V(0,1.26,0),yaw:.15},
  nein:{R:'no',L:'hip',wor:.35},grab:{pel:V(0,.62,-.34),lean:.62,L:'grab',R:'grab',fw:.42,fz:-.02,yaw:.68,head:[.18,0,0]},
  hold:{L:'hold',R:'hold',fw:.32,yaw:.62},tief:{pel:V(0,.78,-.36),lean:.3,L:'hold',R:'hold',fw:.38,yaw:.68},
  ball:{pel:V(0,.98,-.22),L:'knee',R:'knee',fw:.36,fz:.3,yaw:.34},ballauf:{pel:V(0,.98,-.22),L:'knee',R:'up',fw:.36,fz:.3,yaw:.34,head:[-.05,0,-.06]},
  flex:{L:'flex',R:'flex',head:[-.06,0,0],pel:V(0,1.2,0),fw:.32},knieb:{pel:V(0,.68,-.46),lean:.44,L:'fwd',R:'fwd',fw:.34,fz:-.1,yaw:.72},steh2:{L:'fwd',R:'fwd',fw:.34,fz:-.1,yaw:.72,pel:V(0,1.21,-.03)},
  herz:{R:'heart',L:'rest',head:[.04,0,.09]},wink:{R:'up',L:'hip',head:[-.03,0,.07],yaw:.02}};
const REL=new Set(['fwd','hold','heart']);               // diese Hände gehören zum Oberkörper, nicht zum Raum
const full=n=>{const p={...S0,...PO[n]},R=A[p.R],L=mir(A[p.L]);const o={pel:p.pel,lean:p.lean,roll:p.roll,tw:p.tw,head:p.head,fw:p.fw,fz:p.fz,yaw:p.yaw,wor:p.wor,march:p.march,R:{...R},L:{...L}};
  for(const[k,h]of[['L',p.L],['R',p.R]])if(REL.has(h)){const d=p.pel.clone().sub(S0.pel);const z=.72*sin(p.lean),y=.72*(cos(p.lean)-1);o[k].hand=o[k].hand.clone().add(V(0,d.y+y+(h==='fwd'?.42:0),d.z+z+(h==='fwd'?.48:0)));}return o;};
// [Sprechzeit, Haltung, Übergangsdauer] – 0 = harter Wechsel im Szenenschnitt
const KEYS=[[-1,'pain',0],[1.22,'idle',.3],[1.72,'four',.35],[2.75,'open',.35],[3.45,'hip',.35],[4.93,'four',.35],[5.65,'march',.3],[7.21,'sitz',0],[7.95,'streck',.5],[8.75,'nein',.35],[9.95,'hip',.3],
  [10.3,'grab',0],[11.35,'hold',.75],[14.05,'tief',.5],[14.8,'hold',.6],[16.0,'ball',0],[19.4,'ballauf',.35],[20.35,'ball',.35],[21.21,'idle',0],[21.95,'flex',.35],[23.9,'steh2',.35],[24.3,'knieb',.45],[24.9,'steh2',.45],[25.4,'knieb',.4],[25.85,'steh2',.3],
  [26.05,'herz',0],[27.3,'open',.35],[28.75,'idle',.3],[29.5,'wink',.35],[33.2,'open',.3]];
const F={};for(const k in PO)F[k]=full(k);
const lv=(a,b,k)=>a.clone().lerp(b,k),ln=(a,b,k)=>a+(b-a)*k;
const mixA=(a,b,k)=>({hand:lv(a.hand,b.hand,k),pole:lv(a.pole,b.pole,k),dir:lv(a.dir,b.dir,k),thumb:lv(a.thumb,b.thumb,k)});
const mixP=(a,b,k)=>({pel:lv(a.pel,b.pel,k),L:mixA(a.L,b.L,k),R:mixA(a.R,b.R,k),head:a.head.map((x,i)=>ln(x,b.head[i],k)),...Object.fromEntries(['lean','roll','tw','fw','fz','yaw','wor','march'].map(q=>[q,ln(a[q],b[q],k)]))});
const ez=x=>{x=cl(x);const s=x*x*(3-2*x);return s+.07*sin(x*PI)*sin(x*PI)*x;};
const on=(v,a,b,f=.25)=>st(a,a+f,v)*(1-st(b-f,b,v));
export function poseAt(v){
  let i=0;while(i<KEYS.length-1&&KEYS[i+1][0]<=v)i++;
  let p=mixP(F[KEYS[i][1]],F[KEYS[i][1]],0);if(i&&KEYS[i][2])p=mixP(F[KEYS[i-1][1]],F[KEYS[i][1]],ez((v-KEYS[i][0])/KEYS[i][2]));
  const e=(env(v-.03)+env(v)+env(v+.03))/3,b=sin(v*2.4);
  p.pel.y+=.012*b;p.pel.x+=.025*sin(v*1.7);p.lift=[0,0];p.fx=[0,0];
  for(const k of['L','R']){p[k].hand.y+=.014*b+.035*(e-.4)*(p.march>.5?0:1);}
  p.head=[p.head[0]+.07*(e-.45)+.02*sin(v*3.1),p.head[1]+.07*sin(v*1.3),p.head[2]+.05*sin(v*2.1)];
  // Schmerz: Hand reibt den Rücken
  if(v<1.3){p.R.hand.y+=.05*sin(v*13);p.lean+=.03*sin(v*6);}
  // Marschieren (auch beim Gang zur Bildmitte am Schluss)
  const m=max(p.march,on(v,28.72,29.5,.18));if(m>.01){const f=sin(v*PI*2*1.35);p.lift=[m*max(0,f)*.4,m*max(0,-f)*.4];p.pel.y+=m*.05*abs(f);
    p.R.hand.add(V(0,.32*max(0,f)*m+.12*m,(.1+.5*f)*m));p.L.hand.add(V(0,.32*max(0,-f)*m+.12*m,(.1-.5*f)*m));p.R.dir.lerp(V(0,-.2+f*.7,1),m*.7);p.L.dir.lerp(V(0,-.2-f*.7,1),m*.7);p.roll+=.05*f*m;p.tw+=.14*f*m;}
  // Kopfschütteln + Hand bei "vermeide langes Sitzen"
  const n=on(v,8.75,9.95);p.head[1]+=.3*n*sin((v-8.75)*11);p.R.hand.x+=.17*n*sin((v-8.75)*11);p.R.dir.x+=.4*n*sin((v-8.75)*11);
  // Sitzen auf dem Ball: Gewicht verlagern
  const q=on(v,16.0,21.21,.3),s=sin((v-16.6)*PI*2*.62);p.pel.x+=.17*q*s;p.pel.y-=.05*q*abs(s);p.roll-=.17*q*s;p.head[2]+=.1*q*s;p.ballx=.12*q*s;
  // Bizeps pumpen, dann winken
  const g=on(v,22.2,23.9);for(const[k,w]of[['L',1],['R',-1]]){p[k].hand.x-=w*.0;p[k].hand.y+=.09*g*sin(v*8.5);p[k].hand.x+=(k==='L'?1:-1)*.09*g*sin(v*8.5);}
  const w=max(on(v,29.7,33.2),on(v,4.95,5.6,.2)*.6)*sin(v*11.5);p.R.hand.x+=.17*w;p.R.dir.x+=.42*w;p.roll+=.03*w;
  p.box=v>=10.3&&v<16.0;p.ball=v>=16.0&&v<21.21;return p;
}
/* ---------- Szene ---------- */
const N=720,OUT=1080,r=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true,premultipliedAlpha:true});
r.setPixelRatio(1);r.setSize(OUT,OUT);r.setClearColor(0,0);r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFShadowMap;r.toneMapping=THREE.NeutralToneMapping;
const sc=new THREE.Scene();sc.environment=new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment(),.04).texture;sc.environmentIntensity=.42;
const key=new THREE.DirectionalLight(0xfff1e0,2.1);key.position.set(-4.5,7,8);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.radius=5;key.shadow.bias=-.001;key.shadow.normalBias=.03;Object.assign(key.shadow.camera,{left:-3,right:3,top:4,bottom:-3,near:1,far:22});sc.add(key);
const rim=new THREE.DirectionalLight(0x59c8ff,3.0);rim.position.set(4,4,-9);sc.add(rim);const rim2=new THREE.DirectionalLight(0x4aa8ff,1.6);rim2.position.set(-6,3,-5);sc.add(rim2);
for(const l of[rim,rim2]){l.castShadow=true;l.shadow.mapSize.set(1024,1024);l.shadow.radius=3;l.shadow.bias=-.001;l.shadow.normalBias=.03;Object.assign(l.shadow.camera,{left:-3,right:3,top:4,bottom:-3,near:1,far:22});}
const red=new THREE.PointLight(0xff3a2a,3,7);red.position.set(2.4,1.7,1);sc.add(red);
const cam=new THREE.PerspectiveCamera(13.35,1,1,60);cam.position.set(0,4.4,26);cam.lookAt(0,2.2,0);
{const cc=document.createElement('canvas');cc.width=cc.height=128;const g=cc.getContext('2d'),q=g.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'rgba(0,6,18,.8)');q.addColorStop(.5,'rgba(0,6,18,.35)');q.addColorStop(1,'rgba(0,6,18,0)');g.fillStyle=q;g.fillRect(0,0,128,128);
 var spot=new THREE.Mesh(new THREE.PlaneGeometry(2.4,1.7),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(cc),transparent:true,depthWrite:false,toneMapped:false}));spot.rotation.x=-PI/2;sc.add(spot);}
const root=new THREE.Group();sc.add(root);
const FUR=C(0x74859a),FURD=C(0x4a586b),CREAM=C(0xf4ead9),PINK=C(0xe9b7a6),DARK=C(0x1c0807);
const mat=o=>new THREE.MeshPhysicalMaterial({vertexColors:true,shadowSide:THREE.DoubleSide,roughness:.55,clearcoat:.12,clearcoatRoughness:.5,...o});
const MF=mat({}),MC=mat({roughness:.88,clearcoat:0,sheen:.35});
function geo(f,lo,hi,s,col){const{P,T}=net(f,lo,hi,s),n=P.length,NN=new Float32Array(n),K=new Float32Array(n);
  for(let i=0;i<n;i+=3){const g=grad(f,P[i],P[i+1],P[i+2]);NN[i]=g.x;NN[i+1]=g.y;NN[i+2]=g.z;const c=typeof col==='function'?col(P[i],P[i+1],P[i+2]):col;K[i]=c.r;K[i+1]=c.g;K[i+2]=c.b;}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(NN,3));g.setAttribute('color',new THREE.BufferAttribute(K,3));g.setIndex(T);return g;}
function ao(g,all,k0=.62){const p=g.attributes.position.array,n=g.attributes.normal.array,c=g.attributes.color.array;for(let i=0;i<p.length;i+=3){let q=0,w=1;for(const h of[.07,.2]){q+=w*max(0,h-all(p[i]+n[i]*h,p[i+1]+n[i+1]*h,p[i+2]+n[i+2]*h))/h;w*=.7;}const k=1-k0*cl(q/1.45);c[i]*=k;c[i+1]*=k;c[i+2]*=k;}}
const mk=(m,p=root)=>{const o=new THREE.Mesh(new THREE.BufferGeometry(),m);o.castShadow=o.receiveShadow=true;p.add(o);return o;};
const mBody=mk(MF),mShirt=mk(MC),mShorts=mk(MC),mCol=mk(MC),mTail=mk(MF);
const NAVY=C(0x24407a),GREEN=C(0x9ccb12),WHITE=C(0xffffff);
mCol.geometry=geo((x,y,z)=>hypot(hypot(x,z/.95)-.215,y-.8)-.042,V(-.35,.7,-.35),V(.35,.9,.35),.016,WHITE);mCol.matrixAutoUpdate=false;
{const a=V(0,0,0),b=V(-.42,.02,-.36),c=V(-.8,.37,-.42),e=V(-.86,.84,-.34);mTail.geometry=geo(U(.12,cone(a,b,.09,.17),cone(b,c,.17,.2),cone(c,e,.2,.03)),V(-1.2,-.3,-.8),V(.2,1.1,.2),.02,(x,y,z)=>FUR.clone().lerp(CREAM,st(.45,.55,y+.04*sin(x*40)+.04*sin(z*34))));}
/* Kopf: je Mundform ein Netz */
const H=new THREE.Group();H.matrixAutoUpdate=false;root.add(H);const HS=1.12,mHead=mk(MF,H);
const headSDF=(o,w)=>{const mz=ell(V(0,-.17,.5),V(.3,.215,.37)),jaw=ell(V(0,-.3-.1*o,.44),V(.262,.18,.3)),fs=[ell(V(0,0,0),V(.61,.55,.54)),mz,jaw,cone(V(0,.1,.36),V(0,-.05,.7),.15,.11)],ears=[],inner=[];
  for(const S of[-1,1]){fs.push(cone(V(.36*S,-.12,.06),V(.7*S,-.2,-.02),.28,.075),cone(V(.34*S,-.24,.06),V(.6*S,-.43,0),.25,.075),cone(V(.22*S,-.34,.06),V(.36*S,-.57,.04),.2,.075));
    const e=cone(V(.36*S,.36,0),V(.5*S,.83,0),.235,.065),i=cone(V(.375*S,.42,.14),V(.49*S,.77,.115),.135,.03);ears.push((x,y,z)=>smax(.62*e(x,y,(z+.04)/.6),-i(x,y,z),.03));inner.push(i);}
  fs.push(cone(V(0,.45,.12),V(.05,.7,.18),.13,.045),cone(V(-.1,.43,.12),V(-.16,.63,.17),.11,.04),cone(V(.12,.43,.1),V(.19,.6,.15),.1,.04));
  const mw=.175+.035*w,h=.03+.215*o,cv=(1-o)*1.6,e0=ell(V(0,-.27),V(mw,h,9)),mth=(x,y,z)=>{const Y=y-cv*x*x*(1+.3*w);return max(smax(e0(x,Y,0),Y+.27,.02),.5-z);};
  const base=U(.09,...fs),e2=(x,y,z)=>min(ears[0](x,y,z),ears[1](x,y,z)),un=(x,y,z)=>smin(base(x,y,z),e2(x,y,z),.06),hf=(x,y,z)=>smax(un(x,y,z),-mth(x,y,z),.018);
  const col=(x,y,z)=>{const ax=abs(x),wv=.012*sin(x*60)+.012*sin(y*47);let c=st(.03,0,y+.10-.55*max(0,ax-.2)*(ax<.62?1:.6)+wv)*st(-.12,-.02,z+.1*ax);
    c=max(c,st(.03,0,ell(V(.27*Math.sign(x),.3,.42),V(.13,.055,.2))(x,y,z)),st(.02,-.01,mz(x,y,z)-.015)*st(.07,.1,ax+max(0,-.02-y)*1.2));
    const d=st(.5,.75,y+.25*max(0,-z))+st(-.1,-.4,z)*.6,f=FUR.clone().lerp(FURD,cl(d*.75)).lerp(CREAM,c);
    if(z>0)f.lerp(PINK,st(.034,.012,min(inner[0](x,y,z),inner[1](x,y,z))));
    if(z>.45)f.lerp(DARK,st(.022,.006,mth(x,y,z))*st(-.004,-.016,un(x,y,z)));return f;};
  return{hf,col,h};};
const cache={};const headAt=(io,iw)=>cache[io+'_'+iw]??=(()=>{const q=headSDF(io/7,iw-1),g=geo(q.hf,V(-1,-.85,-.68),V(1,1.05,1),.0135,q.col);ao(g,q.hf,.5);return{g,h:q.h,o:io/7};})();
const H0=headSDF(0,0).hf,surf=(x,y)=>{let z=1.1;for(let i=0;i<60;i++){const d=H0(x,y,z);if(d<.001)break;z-=d*.7;}return z;};
const ball=(p,s,c,o={},g=H)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(1,36,24),new THREE.MeshPhysicalMaterial({color:c,roughness:.2,clearcoat:.8,...o}));m.scale.copy(s);m.position.copy(p);g.add(m);return m;};
ball(V(0,-.03,.86),V(.105,.075,.07),0x111114);ball(V(-.03,.005,.918),V(.03,.014,.01),0xffffff,{emissive:0xffffff,emissiveIntensity:.35});
const tongue=ball(V(0,-.385,.6),V(.1,.05,.1),0xf0605a,{roughness:.45,clearcoat:.3}),teeth=ball(V(0,-.278,.66),V(.125,.032,.075),0xffffff,{roughness:.35});
const lids=[],brows=[];
for(const S of[-1,1]){const x=.225*S,y=.115,z=surf(x,y),g=new THREE.Group();g.position.set(x,y,z-.012);g.rotation.set(-.12,.32*S,-.08*S);H.add(g);
  ball(V(0,0,0),V(.122,.15,.05),0xffffff,{},g);const pu=new THREE.Group();g.add(pu);ball(V(-.012*S,-.004,.036),V(.082,.106,.024),0x101014,{},pu);ball(V(-.018*S-.022,.036,.058),V(.026,.031,.008),0xffffff,{emissive:0xffffff,emissiveIntensity:.6},pu);lids.push([g,pu]);
  const br=[],B=new THREE.Group();for(let i=0;i<=10;i++){const u=i/10,bx=(.13+.2*u)*S,by=.315+.05*sin(u*PI)-.045*u;br.push(V(bx-.23*S,by-.33,surf(bx,by)+.008-.45));}
  B.position.set(.23*S,.33,.45);B.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(br),24,.026,12),new THREE.MeshPhysicalMaterial({color:0x263041,roughness:.6})));H.add(B);brows.push([B,S]);}
/* Requisiten */
const box=new THREE.Group();{const m=new THREE.Mesh(new RoundedBoxGeometry(.56,.44,.46,4,.02),new THREE.MeshStandardMaterial({color:0xc48a4e,roughness:.85})),t=new THREE.Mesh(new RoundedBoxGeometry(.13,.446,.466,3,.01),new THREE.MeshStandardMaterial({color:0xe3bd86,roughness:.6}));for(const q of[m,t]){q.castShadow=q.receiveShadow=true;box.add(q);}}root.add(box);
const gym=new THREE.Mesh(new THREE.SphereGeometry(1,64,40),new THREE.MeshPhysicalMaterial({color:0xed2937,roughness:.35,clearcoat:.5}));gym.castShadow=gym.receiveShadow=true;root.add(gym);
const BL=[1.45,3.0,4.6,6.9,8.6,10.9,12.9,15.2,17.4,19.2,21.6,23.5,26.6,28.3,30.4,32.4];
window.tick=i=>{
  const v=i/FPS-VO,p=poseAt(v),s=.0185;root.rotation.y=p.yaw;
  const T=new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(p.lean,p.tw,p.roll,'YXZ')).setPosition(p.pel),tp=(x,y,z=0)=>V(x,y,z).applyMatrix4(T);
  const torso=(x,y,z)=>{const Z=z/.8;return .85*smin(tA(x,y,Z),tB(x,y,Z),.18);},sk=[],paws=[],J=[];
  const shirt=[local(cut(torso,V(0,-.1),V(0,-1),.05),T)],shorts=[local((x,y,z)=>max(.85*tC(x,y,z/.84),y-.1),T)],sa=[],sb=[];
  for(const S of[-1,1]){const a=S<0?p.L:p.R,sh=tp(.4*S,.68,0),[el,ha]=ik(sh,a.hand,.55,.52,a.pole);
    sk.push(U(.004,cone(sh,el,.125,.106),cone(el,ha,.106,.1)));const ud=el.clone().sub(sh).normalize(),ce=sh.clone().addScaledVector(ud,.33);shirt.push(cut(cone(sh,el,.17,.19),ce,ud,.025));sa.push(sh,ce);
    const d=a.dir.clone().normalize(),th=a.thumb.clone().addScaledVector(d,-a.thumb.dot(d)).normalize(),M=new THREE.Matrix4().makeBasis(th,d,d.clone().cross(th)).setPosition(ha);paws.push(M);sk.push(local(HAND,M));
    const k=S<0?0:1,hip=tp(.17*S,-.08,0),li=p.lift[k],at=V(p.fw*S,.17+li,p.fz+li*.35),[kn,an]=ik(hip,at,.55,.53,V(.35*S*(p.fw>.3?1:.4),0,1));
    sk.push(U(.004,cone(hip,kn,.165,.128),cone(kn,an,.128,.108)));const ld=kn.clone().sub(hip).normalize(),le=hip.clone().addScaledVector(ld,.42);shorts.push(cut(cone(hip,kn,.205,.215),le,ld,.025));sb.push(hip,le);
    const FM=new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(li*.9,.32*S,0,'YXZ')).setPosition(V(an.x,an.y-.205,an.z));sk.push(cut(local(FOOT,FM),V(0,.002,0),V(0,-1,0),.02));J.push(sh,el,ha.clone().addScaledVector(d,.2),hip,kn,an,V(an.x,0,an.z+.3));}
  const he=new THREE.Euler(p.head[0]+p.lean*.12,p.head[1]-p.yaw*.62,p.head[2],'YXZ'),HM=new THREE.Matrix4().makeRotationFromEuler(he),nb=tp(0,.72),hc=tp(0,.84).add(V(0,.8,.03).applyMatrix4(HM));HM.setPosition(hc);HM.scale(V(HS,HS,HS));
  sk.push(cone(nb,hc.clone().lerp(nb,.45),.2,.22));J.push(hc);
  const bb=(q,m)=>{const b=new THREE.Box3().setFromPoints(q);b.min.addScalar(-m);b.max.addScalar(m);b.min.y=max(b.min.y,-.08);return[b.min,b.max];};
  const fB=U(.06,...sk),fS=U(.05,...shirt),fP=U(.05,...shorts),hh=local(ell(V(0,-.05,.05),V(.66,.58,.6)),new THREE.Matrix4().makeRotationFromEuler(he).setPosition(hc));
  const all=(x,y,z)=>min(fB(x,y,z),fS(x,y,z),fP(x,y,z),hh(x,y,z),y+.0);
  for(const m of[mBody,mShirt,mShorts])m.geometry.dispose();
  mBody.geometry=geo(fB,...bb(J,.3),s,(x,y,z)=>{let k=0;for(const M of paws){const q=M.elements;k=max(k,st(.3,.27,hypot(x-q[12]-q[4]*.21,y-q[13]-q[5]*.21,z-q[14]-q[6]*.21)));}for(const f of[J[6],J[13]]){const a=f===J[6]?J[5]:J[12];if(hypot(x-a.x,z-a.z)<.6)k=max(k,st(.06,.02,y-a.y));};return FUR.clone().lerp(CREAM,k);});
  mShirt.geometry=geo(fS,...bb([tp(0,0),tp(0,.7),...sa],.42),s,GREEN);mShorts.geometry=geo(fP,...bb([tp(0,0),...sb],.4),s,NAVY);
  for(const m of[mBody,mShirt,mShorts])ao(m.geometry,all);
  mCol.matrix.copy(T);mTail.position.copy(tp(0,-.02,-.22));mTail.rotation.set(0,.28*sin(v*7),.16*sin(v*7+.6));
  // Gesicht
  H.matrix.copy(HM);const[o,w]=lips(v),io=Math.round(cl(o*1.12)*7),h=headAt(io,io?Math.round(cl(w*1.3,-1,1))+1:p.wor>.5?0:2);mHead.geometry=h.g;
  tongue.visible=h.o>.2;tongue.position.y=-.27-h.h*(.9-.1*h.o);tongue.position.z=.6-.1*h.o*h.o;tongue.scale.y=.03+.035*h.o;teeth.visible=h.o>.25;
  const bl=BL.reduce((a,b)=>max(a,1-abs(v-b)/.1),0);lids.forEach(([g,pu])=>{g.scale.y=1-.93*cl(bl*1.5)-.12*p.wor*(bl?0:1);pu.position.set(.014*sin(v*.9),-.012*p.wor,0);});
  brows.forEach(([B,S])=>{B.rotation.z=-S*.42*p.wor;B.position.y=.33+.03*p.wor+.022*cl(env(v)-.3);});
  // Requisiten
  box.visible=p.box;if(p.box){const m=p.L.hand.clone().add(p.R.hand).multiplyScalar(.5);if(v<11.3)m.set(0,.225,.44);else m.add(V(0,ln(-.115,.06,st(11.35,12,v)),.06));box.position.copy(m);box.rotation.x=p.lean*.15*st(11.4,11.8,v);}
  gym.visible=p.ball;if(p.ball){gym.position.set(p.ballx,.42,-.24);gym.scale.set(.5,.42,.5);gym.rotation.z=-p.ballx*2;}
  spot.position.set(p.pel.x*.5,.004,0);r.render(sc,cam);return i;
};
const tA=cone(V(0,0),V(0,.56),.29,.35),tB=cone(V(-.3,.68),V(.3,.68),.15,.15),tC=cone(V(0,-.06),V(0,.02),.32,.3);
const HAND=U(.03,ell(V(0,.09),V(.135,.13,.09)),...[-.085,0,.085].map(x=>cone(V(x,.12),V(x*1.75,.31-abs(x)*.45),.06,.052)),cone(V(.08,.04,.02),V(.215,.14,.03),.056,.05));
const FOOT=U(.06,ell(V(0,.1,.12),V(.15,.1,.24)),...[-.09,0,.09].map(x=>ell(V(x,.075,.32-abs(x)*.4),V(.062,.07,.09))),cone(V(0,.12,0),V(0,.2,0),.11,.1));
window.png=i=>{tick(i);return r.domElement.toDataURL('image/png');};window.ready=true;
