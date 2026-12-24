// Zwei Charakter-Entwürfe: Wolli mit Körper und Wolf. Weiche Formen als Distanzfelder -> Netz -> three.js.
import * as THREE from 'three';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
const V=(x,y,z=0)=>new THREE.Vector3(x,y,z), {min,max,abs,sqrt,hypot,sin,cos,PI}=Math;
const cl=(x,a=0,b=1)=>min(b,max(a,x)), st=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x);};
const smin=(a,b,k)=>{const h=max(k-abs(a-b),0)/k;return min(a,b)-h*h*k*.25;}, smax=(a,b,k)=>-smin(-a,-b,k);
const cone=(a,b,r1,r2)=>{const bx=b.x-a.x,by=b.y-a.y,bz=b.z-a.z,l2=bx*bx+by*by+bz*bz,rr=r1-r2,a2=l2-rr*rr,il=1/l2;return(x,y,z)=>{ // exakter Rundkegel
  const X=x-a.x,Y=y-a.y,Z=z-a.z,q=X*bx+Y*by+Z*bz,z2=q-l2,ex=X*l2-bx*q,ey=Y*l2-by*q,ez=Z*l2-bz*q,x2=ex*ex+ey*ey+ez*ez,y2=q*q*l2,w=z2*z2*l2,k=Math.sign(rr)*rr*rr*x2;
  if(Math.sign(z2)*a2*w>k)return sqrt(x2+w)*il-r2;if(Math.sign(q)*a2*y2<k)return sqrt(x2+y2)*il-r1;return(sqrt(x2*a2*il)+q*rr)*il-r1;};};
const ell=(c,r)=>(x,y,z)=>{const X=(x-c.x)/r.x,Y=(y-c.y)/r.y,Z=(z-c.z)/r.z,a=hypot(X,Y,Z),b=hypot(X/r.x,Y/r.y,Z/r.z);return b<1e-6?-min(r.x,r.y,r.z):a*(a-1)/b;};
const box=(h,r)=>(x,y,z)=>{const X=abs(x)-h.x+r,Y=abs(y)-h.y+r,Z=abs(z)-h.z+r;return hypot(max(X,0),max(Y,0),max(Z,0))+min(max(X,Y,Z),0)-r;};
const U=(k,...f)=>(x,y,z)=>{let d=f[0](x,y,z);for(let i=1;i<f.length;i++)d=smin(d,f[i](x,y,z),k);return d;};
const cut=(f,p,n,k=.03)=>(x,y,z)=>smax(f(x,y,z),(x-p.x)*n.x+(y-p.y)*n.y+(z-p.z)*n.z,k);
const local=(f,m)=>{const e=m.clone().invert().elements;return(x,y,z)=>f(e[0]*x+e[4]*y+e[8]*z+e[12],e[1]*x+e[5]*y+e[9]*z+e[13],e[2]*x+e[6]*y+e[10]*z+e[14]);};
const grad=(f,x,y,z,e=.004)=>V(f(x+e,y,z)-f(x-e,y,z),f(x,y+e,z)-f(x,y-e,z),f(x,y,z+e)-f(x,y,z-e)).normalize();
// Surface Nets
function net(f,lo,hi,s){
  const nx=Math.ceil((hi.x-lo.x)/s)+1,ny=Math.ceil((hi.y-lo.y)/s)+1,nz=Math.ceil((hi.z-lo.z)/s)+1,g=new Float32Array(nx*ny*nz),I=(i,j,k)=>i+nx*(j+ny*k);
  // grob überspringen: nur nahe der Oberfläche fein auswerten
  const B=4;for(let k=0;k<nz;k+=B)for(let j=0;j<ny;j+=B)for(let i=0;i<nx;i+=B){
    const d=f(lo.x+(i+1.5)*s,lo.y+(j+1.5)*s,lo.z+(k+1.5)*s),far=abs(d)>s*9;
    for(let c=k;c<min(nz,k+B);c++)for(let b=j;b<min(ny,j+B);b++)for(let a=i;a<min(nx,i+B);a++)g[I(a,b,c)]=far?d:f(lo.x+a*s,lo.y+b*s,lo.z+c*s);}
  const id=new Int32Array(nx*ny*nz).fill(-1),P=[],T=[];
  for(let k=0;k<nz-1;k++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){
    let n=0,X=0,Y=0,Z=0,m=0;const v=[];for(let c=0;c<8;c++){const q=g[I(i+(c&1),j+(c>>1&1),k+(c>>2))];v.push(q);if(q<0)m|=1<<c;}
    if(m===0||m===255)continue;
    for(let a=0;a<8;a++)for(const b of[1,2,4])if(!(a&b)){const c=a|b;if((v[a]<0)!==(v[c]<0)){const t=v[a]/(v[a]-v[c]);n++;X+=(a&1)+(b===1?t:0);Y+=(a>>1&1)+(b===2?t:0);Z+=(a>>2)+(b===4?t:0);}}
    let p=V(lo.x+(i+X/n)*s,lo.y+(j+Y/n)*s,lo.z+(k+Z/n)*s);
    for(let q=0;q<2;q++){const d=f(p.x,p.y,p.z);p.addScaledVector(grad(f,p.x,p.y,p.z),-cl(d,-s*.6,s*.6));}
    id[I(i,j,k)]=P.length/3;P.push(p.x,p.y,p.z);}
  const quad=(a,b,c,d,fl)=>{if(a<0||b<0||c<0||d<0)return;fl?T.push(a,c,b,a,d,c):T.push(a,b,c,a,c,d);};
  for(let k=1;k<nz-1;k++)for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const o=g[I(i,j,k)]<0;
    if(o!==(g[I(i+1,j,k)]<0))quad(id[I(i,j-1,k-1)],id[I(i,j,k-1)],id[I(i,j,k)],id[I(i,j-1,k)],!o);
    if(o!==(g[I(i,j+1,k)]<0))quad(id[I(i-1,j,k-1)],id[I(i-1,j,k)],id[I(i,j,k)],id[I(i,j,k-1)],!o);
    if(o!==(g[I(i,j,k+1)]<0))quad(id[I(i-1,j-1,k)],id[I(i,j-1,k)],id[I(i,j,k)],id[I(i-1,j,k)],!o);}
  return{P,T};
}
const C=h=>new THREE.Color(h);
const parts=[];                       // {f(world), ...}: für Umgebungsverdeckung
function solid(group,f,lo,hi,s,col,mat={},m4=null){
  const{P,T}=net(f,lo,hi,s),N=[],K=[];
  for(let i=0;i<P.length;i+=3){const n=grad(f,P[i],P[i+1],P[i+2]);N.push(n.x,n.y,n.z);const c=typeof col==='function'?col(P[i],P[i+1],P[i+2],n):col;K.push(c.r,c.g,c.b);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('color',new THREE.Float32BufferAttribute(K,3));g.setIndex(T);
  const o=new THREE.Mesh(g,new THREE.MeshPhysicalMaterial({vertexColors:true,shadowSide:THREE.DoubleSide,roughness:.5,clearcoat:.25,clearcoatRoughness:.4,...mat}));
  o.castShadow=o.receiveShadow=true;if(m4){o.matrixAutoUpdate=false;o.matrix.copy(m4);}group.add(o);parts.push({o,f:m4?local(f,m4):f});return o;
}
function ao(list){                     // weiche Schatten in Fugen aus den Distanzfeldern
  const all=(x,y,z)=>{let d=y;for(const p of list)d=min(d,p.f(x,y,z));return d;},p=V(0,0),n=V(0,0);
  for(const{o}of list){const a=o.geometry.attributes;for(let i=0;i<a.position.count;i++){
    p.fromBufferAttribute(a.position,i).applyMatrix4(o.matrix);n.fromBufferAttribute(a.normal,i).transformDirection(o.matrix);
    let q=0,w=1;for(const h of[.05,.11,.2,.34]){q+=w*max(0,h-all(p.x+n.x*h,p.y+n.y*h,p.z+n.z*h))/h;w*=.75;}
    const k=1-.62*cl(q/2.0);a.color.setXYZ(i,a.color.getX(i)*k,a.color.getY(i)*k,a.color.getZ(i)*k);}}
}
function ik(a,t,l1,l2,pole){const d=t.clone().sub(a);let L=min(d.length(),(l1+l2)*.998);d.normalize();const e=a.clone().addScaledVector(d,L),x=(L*L+l1*l1-l2*l2)/(2*L),h=sqrt(max(0,l1*l1-x*x)),p=pole.clone().addScaledVector(d,-pole.dot(d)).normalize();return[a.clone().addScaledVector(d,x).addScaledVector(p,h),e];}
const NAVY=C(0x1b2f52),BLACK=C(0x0c0c0e),LIME=C(0x98c410);

function figure(kind,pose){
  const G=new THREE.Group(),wolf=kind==='wolf',wir=kind==='wirbel',fing=wolf||wir,own=parts.length,s=window.fein?.0125:.017,hs=window.fein?.0085:.0125;
  const FUR=C(0x74859a),FURD=C(0x4a586b),CREAM=C(0xf4ead9),BONE=C(0xf4eddc),skin=wolf?FUR:wir?BONE:LIME;
  const {pel,lean}=pose, T=new THREE.Matrix4().makeRotationX(lean).setPosition(pel), tp=(x,y,z=0)=>V(x,y,z).applyMatrix4(T);
  const sk=[],cloth=[],pants=[],furC=[];
  const torso=(x,y,z)=>{const Z=z/.8;return .85*smin(cone(V(0,.0),V(0,.56),.29,.35)(x,y,Z),cone(V(-.3,.68),V(.3,.68),.15,.15)(x,y,Z),.18);};
  let shirt=[cut(torso,V(0,-.1),V(0,-1),.05)].map(f=>local(f,T));
  const shorts=[local((x,y,z)=>max(.85*cone(V(0,-.06),V(0,.02),.32,.3)(x,y,z/.84),y-.1),T)];
  const skinC=[];const paws=[];
  for(const S of[-1,1]){
    const A=S<0?pose.L:pose.R,sh=tp(.4*S,.68,0),[el,ha]=ik(sh,A.hand,.5,.47,A.pole);
    sk.push(U(.004,cone(sh,el,.125,.106),cone(el,ha,.106,wolf?.1:.088)));
    const ud=el.clone().sub(sh).normalize(),ce=sh.clone().addScaledVector(ud,.33);
    shirt.push(cut(cone(sh,el,.17,.19),ce,ud,.025));
    // Hand
    const d=(A.dir||ha.clone().sub(el)).clone().normalize(),th=A.thumb.clone().addScaledVector(d,-A.thumb.dot(d)).normalize(),nn=d.clone().cross(th);
    const M=new THREE.Matrix4().makeBasis(th,d,nn).setPosition(ha);
    paws.push(M);
    const fingers=fing?[-.085,0,.085].map(x=>cone(V(x,.12),V(x*1.75,.31-abs(x)*.45),.06,.052)):[ell(V(0,.17),V(.135,.18,.085))];
    const hf=U(fing?.03:.05,ell(V(0,.09),V(.135,.13,.09)),...fingers,cone(V(.08,.04,.02),V(.215,.14,.03),.056,.05));
    sk.push(local(hf,M));
    // Bein
    const hip=tp(.17*S,-.08,0),F=S<0?pose.fL:pose.fR,[kn,an]=ik(hip,F.at,.55,.53,F.pole);
    sk.push(U(.004,cone(hip,kn,.165,.128),cone(kn,an,.128,.108)));
    const ld=kn.clone().sub(hip).normalize(),le=hip.clone().addScaledVector(ld,.42);
    shorts.push(cut(cone(hip,kn,.205,.215),le,ld,.025));
    const FM=new THREE.Matrix4().makeRotationY(F.yaw).setPosition(V(an.x,-.035,an.z));
    const ff=wolf?U(.06,ell(V(0,.1,.12),V(.15,.1,.24)),...[-.09,0,.09].map(x=>ell(V(x,.075,.32-abs(x)*.4),V(.062,.07,.09))),cone(V(0,.12,0),V(0,.2,0),.11,.1))
      :U(.08,ell(V(0,.115,.12),V(.155,.115,.27)),cone(V(0,.12,0),V(0,.2,0),.11,.1));
    sk.push(cut(local(ff,FM),V(0,.002,0),V(0,-1,0),.02));
  }
  const nb=tp(0,.72,-.0),HM=new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...pose.head)); const up=V(0,wolf?.72:wir?.76:.86,wir?.06:.02).applyMatrix4(HM);
  const hc=tp(0,.84,0).add(up); HM.setPosition(hc);if(!wolf)HM.scale(wir?V(1.07,1.07,1.07):V(.86,.86,.86));
  sk.push(cone(nb,hc.clone().lerp(nb,.45),wolf?.2:.18,wolf?.22:.18));
  const lo=V(-1.5,-.1,-1.1),hi=V(1.5,3.1,1.45);
  const bodyF=U(.06,...sk);
  solid(G,bodyF,lo,hi,s,(x,y,z,n)=>{if(wir)return BONE.clone().lerp(C(0x5b8fca),st(.225,.21,y));if(!wolf)return LIME;let k=0;for(const M of paws){const q=M.elements;k=max(k,st(.3,.27,hypot(x-q[12]-q[4]*.21,y-q[13]-q[5]*.21,z-q[14]-q[6]*.21)));}k=max(k,st(.25,.2,y));return FUR.clone().lerp(CREAM,k);});
  solid(G,U(.05,...shirt),lo,hi,s,fing?C(0x9ccb12):C(0xf6f6f2),{roughness:.85,clearcoat:0,sheen:.4});
  solid(G,U(.05,...shorts),lo,hi,s,NAVY,{roughness:.85,clearcoat:0,sheen:.4});
  // Kragen
  const col=(x,y,z)=>{const X=hypot(x,z/.95)-(wolf?.215:.2),Y=y-.8;return hypot(X,Y)-.042;};
  solid(G,local(col,T),lo,hi,s,fing?C(0xffffff):NAVY,{roughness:.85,clearcoat:0});
  if(wolf){ // buschiger Schwanz
    const a=tp(0,-.02,-.22),b=a.clone().add(V(-.42,.0,-.36)),c=a.clone().add(V(-.8,.35,-.42)),e=a.clone().add(V(-.86,.82,-.34));
    solid(G,U(.12,cone(a,b,.09,.17),cone(b,c,.17,.2),cone(c,e,.2,.03)),V(-1.4,.1,-1.3),V(.4,2.4,.3),s,(x,y,z)=>FUR.clone().lerp(CREAM,st(c.y+.08,c.y+.16,y+.05*sin(x*40)+.05*sin(z*34))),{},null);
  }
  // ---- Kopf (lokale Koordinaten)
  const ball=(p,r,c,o={})=>{const m=new THREE.Mesh(new THREE.SphereGeometry(1,48,32),new THREE.MeshPhysicalMaterial({color:c,roughness:.18,clearcoat:1,...o}));m.scale.copy(r);m.position.copy(p);m.castShadow=false;m.receiveShadow=true;H.add(m);return m;};
  const H=new THREE.Group();H.matrixAutoUpdate=false;H.matrix.copy(HM);G.add(H);
  const mouthD=(w,h,t,zf)=>(x,y,z)=>{const e=ell(V(0,t),V(w,h,9))(x,y,0);return max(smax(e,y-t,.02),zf-z);};
  if(wir){ // Lendenwirbel: Körper mit Taille, Querfortsätze seitlich, Gelenkfortsätze oben, Dornfortsatz hinten, Bandscheibe als Mütze
    const drum=(c,h,r0,r1,k)=>(x,y,z)=>{const Y=y-c,q=hypot(x,z*1.22),t=cl(abs(Y)/h);return .8*smax(q-r0-(r1-r0)*t*t,abs(Y)-h,k);};
    const body=drum(-.03,.52,.565,.79,.22),arms=[];
    for(const S of[-1,1])arms.push(cone(V(.3*S,.1,-.45),V(.92*S,.2,-.4),.19,.105),ell(V(.99*S,.215,-.39),V(.15,.135,.12)),cone(V(.3*S,.2,-.5),V(.37*S,.66,-.6),.17,.12),cone(V(.26*S,0,-.5),V(.3*S,-.5,-.66),.16,.1));
    arms.push(cone(V(0,.05,-.6),V(0,-.12,-1.12),.2,.13),ell(V(0,-.16,-1.18),V(.12,.24,.15)));
    const base=U(.13,body,...arms),mth=mouthD(.215,.185,-.13,.2),hf=(x,y,z)=>smax(base(x,y,z),-mth(x,y,z),.022);
    const pit=(x,y,z)=>{const n=sin(x*31+1.3*sin(y*17))*sin(y*37+z*11)*sin(z*29+x*7);return st(.62,.85,n);};
    solid(G,hf,V(-1.25,-.95,-1.45),V(1.25,.95,.75),hs,(x,y,z)=>{if(z>.1&&mth(x,y,z)<.03&&base(x,y,z)<-.028)return C(0x1a0706);
      const face=z>.2&&abs(x)<.46&&abs(y)<.36?0:1;return BONE.clone().lerp(C(0xd2b48c),.5*st(.3,.5,abs(y+.03))*st(.75,.6,abs(x))+.4*pit(x,y,z)*face);},{roughness:.6,clearcoat:.12},HM);
    solid(G,drum(.6,.14,.72,.68,.2),V(-.9,.4,-.8),V(.9,.8,.8),hs,C(0x6f9fd0),{roughness:.28,clearcoat:.8,clearcoatRoughness:.2},HM);
    ball(V(0,-.285,.4),V(.12,.075,.08),0xf0483f,{roughness:.4,clearcoat:.4});
    const surf=(x,y)=>{let z=1;for(let i=0;i<80;i++){const d=base(x,y,z);if(d<.001)break;z-=d*.8;}return z;};
    for(const S of[-1,1]){const x=.2*S,y=.105,z=surf(x,y),q=ball(V(x,y,z-.008),V(.128,.155,.05),0xffffff);q.rotation.set(0,.28*S,-.05*S);
      const p=ball(V(x-.016*S,y-.004,z+.031),V(.084,.108,.022),0x101014);p.rotation.copy(q.rotation);
      ball(V(x-.016*S-.022,y+.038,z+.052),V(.026,.031,.007),0xffffff,{emissive:0xffffff,emissiveIntensity:.6});
      const br=[];for(let i=0;i<=10;i++){const u=i/10,bx=(.1+.2*u)*S,by=.315+.045*sin(u*PI)-.03*u;br.push(V(bx,by,surf(bx,by)+.008));}
      H.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(br),24,.021,12),new THREE.MeshPhysicalMaterial({color:0x7a5a38,roughness:.6})));}
  }else if(!wolf){
    const D=.52,mth=mouthD(.225,.2,-.09,D-.17),b=box(V(.8,.82,D),.4);
    solid(G,(x,y,z)=>smax(b(x,y,z),-mth(x,y,z),.022),V(-.9,-.9,-.62),V(.9,.9,.62),hs,(x,y,z)=>z>.2&&z<D-.028&&mth(x,y,z)<.03?C(0x1a0706):LIME,{},HM);
    for(const S of[-1,1]){ball(V(.245*S,.12,D),V(.083,.083,.04),0x0b0b0b);ball(V(.245*S-.028,.152,D+.036),V(.019,.019,.008),0xffffff,{emissive:0xffffff,emissiveIntensity:.6});}
    ball(V(0,-.265,D-.12),V(.13,.09,.09),0xf0483f,{roughness:.4,clearcoat:.4});
  }else{
    const mz=ell(V(0,-.17,.5),V(.3,.215,.37)),jaw=ell(V(0,-.3,.44),V(.225,.17,.3)),fs=[ell(V(0,0,0),V(.61,.55,.54)),mz,jaw,cone(V(0,.1,.36),V(0,-.05,.7),.15,.11)];
    const ears=[],inner=[];
    for(const S of[-1,1]){
      fs.push(cone(V(.36*S,-.12,.06),V(.7*S,-.2,-.02),.28,.075),cone(V(.34*S,-.24,.06),V(.6*S,-.43,0),.25,.075),cone(V(.22*S,-.34,.06),V(.36*S,-.57,.04),.2,.075));
      const e=(x,y,z)=>.62*cone(V(.36*S,.36,0),V(.5*S,.83,0),.235,.065)(x,y,(z+.04)/.6);
      const i=cone(V(.375*S,.42,.14),V(.49*S,.77,.115),.135,.03);ears.push((x,y,z)=>smax(e(x,y,z),-i(x,y,z),.03));inner.push(i);}
    fs.push(cone(V(0,.45,.12),V(.05,.7,.18),.13,.045),cone(V(-.1,.43,.12),V(-.16,.63,.17),.11,.04),cone(V(.12,.43,.1),V(.19,.6,.15),.1,.04));
    const mth=mouthD(.165,.15,-.27,.52),base=U(.09,...fs),e2=(x,y,z)=>min(ears[0](x,y,z),ears[1](x,y,z));
    const hf=(x,y,z)=>smax(smin(base(x,y,z),e2(x,y,z),.06),-mth(x,y,z),.02);
    const PINK=C(0xe9b7a6);
    solid(G,hf,V(-1,-.85,-.68),V(1,1.1,1),hs,(x,y,z)=>{
      if(z>.5&&mth(x,y,z)<.012&&hf(x,y,z+.03)>-.02&&base(x,y,z)<-.02)return C(0x1a0706);
      if(min(inner[0](x,y,z),inner[1](x,y,z))<.022&&z>0)return PINK;
      const ax=abs(x),w=.012*sin(x*60)+.012*sin(y*47);
      let c=st(.03,-.0,y+.10-.55*max(0,ax-.2)*(ax<.62?1:.6)+w)*st(-.12,-.02,z+.1*ax);
      c=max(c,st(.03,.0,ell(V(.27*Math.sign(x),.3,.42),V(.13,.055,.2))(x,y,z)));      // helle Brauenflecken
      c=max(c,st(.02,-.01,mz(x,y,z)-.015)*st(.07,.1,ax+max(0,-.02-y)*1.2));
      const d=st(.5,.75,y+.25*max(0,-z))+st(-.1,-.4,z)*.6;
      const f=FUR.clone().lerp(FURD,cl(d*.75));return f.lerp(CREAM,c);},{roughness:.62,clearcoat:.08},HM);
    ball(V(0,-.03,.86),V(.105,.075,.07),0x111114);ball(V(-.03,.005,.918),V(.03,.014,.01),0xffffff,{emissive:0xffffff,emissiveIntensity:.35});
    ball(V(0,-.385,.63),V(.095,.05,.1),0xf0605a,{roughness:.4,clearcoat:.4});
    const surf=(x,y)=>{let z=1.1;for(let i=0;i<60;i++){const d=hf(x,y,z);if(d<.001)break;z-=d*.7;}return z;};
    for(const S of[-1,1]){const x=.225*S,y=.115,z=surf(x,y),q=ball(V(x,y,z-.012),V(.122,.15,.05),0xffffff);q.rotation.set(-.12,.32*S,-.08*S);
      const p=ball(V(x-.018*S,y-.004,z+.026),V(.082,.106,.022),0x101014);p.rotation.copy(q.rotation);
      ball(V(x-.018*S-.022,y+.036,z+.046),V(.026,.031,.007),0xffffff,{emissive:0xffffff,emissiveIntensity:.6});
      const br=[];for(let i=0;i<=10;i++){const u=i/10,bx=(.13+.2*u)*S,by=.315+.05*sin(u*PI)-.045*u;br.push(V(bx,by,surf(bx,by)+.006));}
      const t=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(br),24,.022,12),new THREE.MeshPhysicalMaterial({color:0x2f3a49,roughness:.6}));H.add(t);}
  }
  ao(parts.slice(own));return G;
}
export {V,cl,st,smin,smax,cone,ell,box,U,cut,local,grad,net,ik,C};
const POSE={
  steh:{pel:V(0,1.24,0),lean:0,head:[.0,0,-.05],L:{hand:V(-.46,1.36,.16),pole:V(-1,-.1,-.35),thumb:V(0,.3,1),dir:V(.75,-.55,.25)},R:{hand:V(1.06,2.42,.3),pole:V(.6,-1,-.1),thumb:V(-1,.3,.1),dir:V(.12,1,.05)},
    fL:{at:V(-.24,.17,0),pole:V(-.2,0,1),yaw:-.38},fR:{at:V(.24,.17,0),pole:V(.2,0,1),yaw:.38}},
  beuge:{pel:V(0,.68,-.5),lean:.46,head:[.06,0,0],L:{hand:V(-.33,1.36,.9),pole:V(-.6,-1,0),thumb:V(.35,1,0)},R:{hand:V(.33,1.36,.9),pole:V(.6,-1,0),thumb:V(-.35,1,0)},
    fL:{at:V(-.36,.17,-.12),pole:V(-.45,0,1),yaw:-.35},fR:{at:V(.36,.17,-.12),pole:V(.45,0,1),yaw:.35}}};

window.shot=(pose,W,H,N,wer=['wolli','wolf'])=>{window.fein=W>1500;
  const r=new THREE.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setPixelRatio(1);r.setSize(W,H);
  r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFShadowMap;r.toneMapping=THREE.NeutralToneMapping;
  const sc=new THREE.Scene();sc.background=C(0xb7c6d0);sc.environment=new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment(),.04).texture;sc.environmentIntensity=.6;
  const key=new THREE.DirectionalLight(0xfff3e0,2.1);key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.bias=-.0008;key.shadow.normalBias=.025;Object.assign(key.shadow.camera,{left:-4.5,right:4.5,top:4.5,bottom:-3.5,near:1,far:24});sc.add(key);
  const rim=new THREE.DirectionalLight(0xdfeaff,1.5);rim.position.set(4,5,-6);sc.add(rim);
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(80,80),new THREE.ShadowMaterial({color:0x1c2a3a,opacity:.34}));fl.rotation.x=-PI/2;fl.receiveShadow=true;sc.add(fl);
  const cc=document.createElement('canvas');cc.width=cc.height=256;const g=cc.getContext('2d'),q=g.createRadialGradient(128,128,0,128,128,128);q.addColorStop(0,'rgba(24,36,52,.55)');q.addColorStop(.45,'rgba(24,36,52,.2)');q.addColorStop(1,'rgba(24,36,52,0)');g.fillStyle=q;g.fillRect(0,0,256,256);
  wer.forEach((k,i)=>{const S=i?1:-1,f=figure(k,POSE[pose]);f.position.x=1.42*S;if(k==='wirbel')f.scale.setScalar(.92);f.rotation.y=pose==='beuge'?1.02*-S:.2*-S;sc.add(f);
    const c=new THREE.Mesh(new THREE.PlaneGeometry(2.3,1.7),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(cc),transparent:true,depthWrite:false}));c.rotation.x=-PI/2;c.position.set(1.42*S,.003,0);sc.add(c);});
  const cam=new THREE.PerspectiveCamera(24,W/H,.1,60);cam.position.set(0,pose==='beuge'?2.1:2.5,11);cam.lookAt(.12,pose==='beuge'?1.4:1.72,0);
  const acc=new Float32Array(W*H*4),buf=new Uint8Array(W*H*4),gl=r.getContext();
  for(let i=0;i<N;i++){const a=i*2.39996,R=sqrt((i+.5)/N)*1.5;key.position.set(-4+R*cos(a),8+R*sin(a)*.5,7+R*sin(a));
    cam.setViewOffset(W,H,(i*.618)%1-.5,(i*.7549)%1-.5,W,H);r.render(sc,cam);gl.readPixels(0,0,W,H,gl.RGBA,gl.UNSIGNED_BYTE,buf);for(let j=0;j<acc.length;j++)acc[j]+=buf[j];}
  const o=document.createElement('canvas');o.width=W;o.height=H;const x=o.getContext('2d'),im=x.createImageData(W,H);
  for(let y=0;y<H;y++)for(let k=0;k<W*4;k++)im.data[y*W*4+k]=acc[(H-1-y)*W*4+k]/N;x.putImageData(im,0,0);return o.toDataURL('image/png');
};
window.ready=true;
