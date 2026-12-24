// Wolli in 3D. render(t) ist rein zeitabhängig -> bildgenauer Export (render.js) und Live-Ansicht (HTML).
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
export const DUR = 8;
const EXPORT = location.hash === '#export';
const V = (x,y,z=0)=>new THREE.Vector3(x,y,z);
const r = new THREE.WebGLRenderer({antialias:true, preserveDrawingBuffer:EXPORT});
document.body.appendChild(r.domElement);
r.shadowMap.enabled = true; r.shadowMap.type = THREE.VSMShadowMap;
r.toneMapping = THREE.NeutralToneMapping; r.toneMappingExposure = 1;
const scene = new THREE.Scene(), BG = 0xf1f3ea;
scene.background = new THREE.Color(BG);
scene.environment = new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment(), .04).texture;
scene.environmentIntensity = .55;
const cam = new THREE.PerspectiveCamera(28, 9/16, .1, 100);
const key = new THREE.DirectionalLight(0xfff4e2, 1.9);
key.position.set(-4,8,7); key.castShadow = true;
key.shadow.mapSize.set(2048,2048); key.shadow.radius = 9; key.shadow.blurSamples = 20; key.shadow.bias=-.0006; key.shadow.normalBias=.03;
Object.assign(key.shadow.camera,{left:-4,right:4,top:5,bottom:-3,near:1,far:22});
scene.add(key);
const rim = new THREE.DirectionalLight(0xe8ffd0, 1.6); rim.position.set(5,5,-6); scene.add(rim);

const floor = new THREE.Mesh(new THREE.PlaneGeometry(200,200), new THREE.ShadowMaterial({color:0x33411a,opacity:.26}));
floor.rotation.x = -Math.PI/2; floor.receiveShadow = true; scene.add(floor);
// weicher Kontaktschatten
const cc = document.createElement('canvas'); cc.width = cc.height = 256;
{const g=cc.getContext('2d'), q=g.createRadialGradient(128,128,0,128,128,128);
 q.addColorStop(0,'rgba(40,52,18,.6)');q.addColorStop(.45,'rgba(40,52,18,.24)');q.addColorStop(1,'rgba(40,52,18,0)');g.fillStyle=q;g.fillRect(0,0,256,256);}
const contact = new THREE.Mesh(new THREE.PlaneGeometry(2.5,1.7), new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(cc),transparent:true,depthWrite:false}));
contact.rotation.x=-Math.PI/2; contact.position.y=.004; scene.add(contact);

const skinDef = {color:0x98c410, roughness:.42, clearcoat:.45, clearcoatRoughness:.3, sheen:.25, sheenColor:new THREE.Color(0xe6ff80)};
const skin = new THREE.MeshPhysicalMaterial(skinDef), bodyMat = new THREE.MeshPhysicalMaterial(skinDef);
const black = new THREE.MeshPhysicalMaterial({color:0x0b0b0b,roughness:.16,clearcoat:1});
const inside = new THREE.MeshStandardMaterial({color:0x160706,roughness:.8,side:THREE.BackSide,envMapIntensity:.2});
const red = new THREE.MeshPhysicalMaterial({color:0xf0483f,roughness:.35,clearcoat:.5});
const mesh=(g,m,p)=>{const o=new THREE.Mesh(g,m);o.castShadow=o.receiveShadow=true;p&&p.add(o);return o;};

const root = new THREE.Group(); scene.add(root);
const body = new THREE.Group(); root.add(body);
const FZ=.58, MT=-.09, MW=.25;            // Gesichtsebene, Mund-Oberkante, halbe Mundbreite
const mouthU = {value:.22};
bodyMat.onBeforeCompile = s=>{              // echte Mundöffnung in den Körper schneiden
  s.uniforms.uM = mouthU;
  s.vertexShader = s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vP;').replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position;');
  s.fragmentShader = s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vP;uniform float uM;')
   .replace('#include <clipping_planes_fragment>',`#include <clipping_planes_fragment>
    if(vP.z>.3 && vP.y<${MT.toFixed(3)} && length(vec2(vP.x/${MW},(vP.y-(${MT.toFixed(3)}))/uM))<1.) discard;`);
};
mesh(new RoundedBoxGeometry(1.82,1.92,FZ*2,14,.5), bodyMat, body);
const eyes=[-1,1].map(s=>{const g=new THREE.Group();g.position.set(.275*s,.13,FZ-.005);body.add(g);
  const e=mesh(new THREE.SphereGeometry(.093,40,28),black,g);e.scale.z=.5;e.castShadow=false;
  const h=mesh(new THREE.SphereGeometry(.021,16,12),new THREE.MeshBasicMaterial({color:0xffffff}),g);h.position.set(-.032,.036,.042);h.castShadow=false;return g;});
const cavity = mesh(new THREE.SphereGeometry(1,40,20,0,Math.PI*2,0,Math.PI/2).rotateX(-Math.PI/2),inside,body); cavity.castShadow=false;
const tongue = mesh(new THREE.SphereGeometry(1,32,24),red,body); tongue.castShadow=false;
const lip = mesh(new THREE.BufferGeometry(),skin,body); lip.castShadow=false;

const ball=new THREE.SphereGeometry(1,40,28);
const limb=()=>mesh(new THREE.BufferGeometry(),skin);
function hand(){const g=new THREE.Group();const p=mesh(ball,skin,g);p.scale.set(.175,.235,.135);p.position.y=.13;
  const th=mesh(new THREE.CapsuleGeometry(.066,.15,10,20),skin,g);th.position.set(-.165,.1,.02);th.rotation.z=.55;return g;}
const arms=[-1,1].map(s=>{const t=limb(),h=hand();body.add(t,h);return{t,h};});
const legs=[-1,1].map(s=>{const t=limb(),f=new THREE.Group();const m=mesh(new THREE.CapsuleGeometry(.135,.2,14,28),skin,f);
  m.rotation.x=Math.PI/2;m.scale.set(1.08,1,.86);m.position.set(0,-.044,.12);f.rotation.order='YXZ';f.rotation.y=s*.95;f.position.set(.28*s,.16,0);root.add(t,f);return{t,f};});
function tube(o,pts,rad){const c=pts.length===3?new THREE.QuadraticBezierCurve3(...pts):new THREE.CatmullRomCurve3(pts,true);
  o.geometry.dispose();o.geometry=new THREE.TubeGeometry(c,pts.length===3?28:120,rad,20,pts.length!==3);return c;}

const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)), ss=(a,b,t)=>{t=cl((t-a)/(b-a));return t*t*t*(t*(t*6-15)+10);};
const win=(t,a,b,c,d)=>ss(a,b,t)*(1-ss(c,d,t));
const mix=(a,b,k)=>a.clone().lerp(b,k);
// Armposen: [Kontrollpunkt, Handgelenk], relativ zur Körpermitte
const P={rest:[V(1.14,-.2,.05),V(1.22,-.72,.12)],show:[V(1.14,-.16,.05),V(1.4,.22,.12)],
  wave:[V(1.28,-.12,.1),V(1.36,.5,.2)],front:[V(1.2,-.2,.5),V(1.1,-.22,1.15)],up:[V(1.35,.05,0),V(1.28,.82,.05)]};
const Y=V(0,1,0);
export function pose(t){
  const T=t%DUR;
  const wave=win(T,.25,.7,2.2,2.6)+win(T,6.5,6.9,7.4,7.95);
  // Sprung mit Drehung 2.7–4.1
  const crouch=win(T,2.5,2.85,2.9,3.02)+win(T,3.86,3.95,3.98,4.35);
  const ht=cl((T-2.96)/.94), hop=4*ht*(1-ht)*1.05, air=T>2.96&&T<3.9?1:0;
  const spin=ss(2.92,3.94,T)*Math.PI*2;
  // zwei Kniebeugen 4.5–6.4
  const sq=T>4.5&&T<6.4?(1-Math.cos((T-4.5)/.95*Math.PI*2))/2:0, squatArms=win(T,4.35,4.8,6.05,6.5);
  const breathe=Math.sin(T/DUR*Math.PI*2*4)*.012;
  root.position.y=hop; root.rotation.y=spin;
  const by=1.83+breathe-.24*crouch-.42*sq;
  const st=1+.05*Math.sin(ht*Math.PI)*air-.07*crouch-.03*sq+breathe*.5;
  body.position.set(0,by,-.12*sq); body.scale.set(1/Math.sqrt(st),st,1/Math.sqrt(st));
  body.rotation.set(.1*sq+.05*crouch,0,.05*Math.sin(T*Math.PI*2*1.25)*wave);
  const wob=Math.sin(T*Math.PI*2*2.1)*wave;
  [-1,1].forEach((s,i)=>{
    let [c,h]=(s<0?P.rest:P.show).map(v=>v.clone());
    const to=(p,k)=>{c=mix(c,p[0],k);h=mix(h,p[1],k);};
    if(s>0){to(P.wave,cl(wave));h.x+=.24*wob;h.y-=.06*Math.abs(wob);}
    to(P.up,win(T,2.95,3.25,3.65,4.1)); to(P.front,squatArms);
    c.x*=s;h.x*=s;
    const cur=tube(arms[i].t,[V(.8*s,-.12,0),c,h],.112);
    arms[i].h.position.copy(h); arms[i].h.quaternion.setFromUnitVectors(Y,cur.getTangent(1));
    if(squatArms>0&&s<0)arms[i].h.quaternion.multiply(new THREE.Quaternion().setFromAxisAngle(Y,Math.PI*squatArms));
    const hip=V(.27*s,by-.86*st,-.12*sq), an=V(.28*s,.16,0), d=hip.distanceTo(an), L=.83;
    const k=Math.sqrt(Math.max(0,L*L-d*d)), mid=mix(hip,an,.5).add(V(.35*s*k,0,.95*k));
    tube(legs[i].t,[hip,mid,an],.115);
    legs[i].f.rotation.x=air*.5*Math.sin(ht*Math.PI);
  });
  // Mund und Augen
  const m=.215+.05*Math.abs(Math.sin(T*Math.PI*3))*cl(wave)+.07*Math.sin(ht*Math.PI)*air-.05*sq;
  mouthU.value=m;
  cavity.position.set(0,MT-m*.45,FZ-.004);cavity.scale.set(MW+.06,m*.8+.03,.3);
  tongue.position.set(0,MT-m*.93,FZ-.15);tongue.scale.set(.15,m*.5,.13);
  const pts=[];for(let j=0;j<=26;j++){const a=Math.PI+j/26*Math.PI;pts.push(V(Math.cos(a)*MW,MT+Math.sin(a)*m,FZ));}
  for(let j=1;j<9;j++)pts.push(V(MW-j/9*2*MW,MT,FZ));
  tube(lip,pts,.017);
  const bl=[1.5,4.3,6.6].reduce((a,b)=>Math.max(a,1-Math.abs(T-b)/.09),0);
  eyes.forEach(e=>e.scale.y=1-.92*cl(bl));
  contact.scale.setScalar(1-.35*hop); contact.material.opacity=1-.75*cl(hop);
  return T;
}
export function camera(T){
  const a=.62*Math.sin(T/DUR*Math.PI*2)-.0, d=13.6-1.2*Math.sin(T/DUR*Math.PI)**2;
  cam.position.set(Math.sin(a)*d,2.5,Math.cos(a)*d); cam.lookAt(.1,1.62,0);
}
if(EXPORT){
  r.setPixelRatio(1);r.setSize(1620,2880);
  window.frame=t=>{camera(pose(t));r.render(scene,cam);return r.domElement.toDataURL('image/jpeg',.96);};
  window.ready=true;
}else{
  const ctl=new OrbitControls(cam,r.domElement);ctl.enableDamping=true;ctl.enablePan=false;ctl.maxPolarAngle=1.55;ctl.minDistance=5;ctl.maxDistance=22;ctl.target.set(0,1.62,0);
  const size=()=>{const w=innerWidth,h=innerHeight;r.setPixelRatio(Math.min(devicePixelRatio,2));r.setSize(w,h);cam.aspect=w/h;cam.position.setLength(Math.max(9.5,7.6/cam.aspect));cam.updateProjectionMatrix();};
  cam.position.set(2.5,2.5,13);size();addEventListener('resize',size);
  const t0=performance.now();
  r.setAnimationLoop(()=>{pose((performance.now()-t0)/1000);ctl.update();r.render(scene,cam);});
}
