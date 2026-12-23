/* ====== Le plateau en 3D ====== un studio de nuit aux néons, et Croc, le loup qui présente la soirée.
   Tout est dessiné par le code. La page parle au décor par window.DECOR ; sans WebGL, jeux.css affiche un fond fixe. */
import * as T from './vendor/three.js';
T.ColorManagement.enabled=false;
const V3=T.Vector3,C=x=>new T.Color(x),calme=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* couleurs du studio, et grande pièce au fond de la scène */
const MONDES={
  plateau0:['#12a4ff','#ff2f8e','porte'],quiz:['#1c7dff','#ffa21a','porte'],blindtest:['#ff3d2e','#a02bff','disque'],croquis:['#14d8b4','#2a7bff','cadres'],
  intrus:['#ff2a6d','#5a35ff','labyrinthe'],menteurs:['#ffab1f','#ff3f3f','masques'],connais:['#ff4f9a','#2fb7ff','duo'],quidenous:['#2fe07c','#ffc81f','couronne'],
  mot:['#29b6ff','#1fe0a0','cubes'],frise:['#8a5bff','#ffb04a','horloge']};
let R,comp,bloom,scene,cam,niveau=2,W=0,H=0,t0=performance.now(),tt=0,pret=false;
const U={a:{value:C('#12a4ff')},b:{value:C('#ff2f8e')},t:{value:0},pouls:{value:0}},but={a:C('#12a4ff'),b:C('#ff2f8e')};
const cv=document.createElement('canvas');cv.id='decor';cv.setAttribute('aria-hidden','true');

/* ---------- matières ---------- */
const BRUIT='float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}';
const lignes=(cote=0,op=1)=>new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{...U,c:{value:cote},op:{value:op}},
  vertexShader:'varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
  fragmentShader:`uniform vec3 a,b;uniform float t,c,op,pouls;varying vec3 w;void main(){float k=c<-.5?0.:c>.5?1.:smoothstep(-7.,7.,w.x);vec3 q=mix(a,b,k);float f=exp(-max(0.,-w.z-2.)*.022);float s=.55+.45*sin(w.z*.7+w.y*.9-t*1.6);gl_FragColor=vec4(q*(.8+1.1*s+pouls*.8)*f*op,1.);}`});
/* parois sombres piquées de petites lumières */
const paroi=()=>new T.ShaderMaterial({uniforms:U,vertexShader:'varying vec3 w,n;varying vec2 v;void main(){vec4 p=vec4(position,1.);mat4 m=modelMatrix;\n#ifdef USE_INSTANCING\nm=modelMatrix*instanceMatrix;\n#endif\np=m*p;w=p.xyz;n=normalize(mat3(m)*normal);v=uv;gl_Position=projectionMatrix*viewMatrix*p;}',
  fragmentShader:`uniform vec3 a,b;uniform float t;varying vec3 w,n;varying vec2 v;${BRUIT}void main(){float k=smoothstep(-7.,7.,w.x);vec3 q=mix(a,b,k);vec2 g=abs(n.x)>.5?w.zy:abs(n.y)>.5?w.xz:w.xy;g*=vec2(2.6,3.4);vec2 i=floor(g),f=fract(g);float r=h(i);float on=step(.86,r)*step(.12,f.x)*step(f.x,.88)*step(.32,f.y)*step(f.y,.62);on*=.6+.4*sin(t*(1.+r*3.)+r*40.);
   float prof=exp(-max(0.,-w.z-2.)*.045);vec3 o=vec3(.02,.022,.09)+q*.13*(1.-abs(n.x)*.35)+q*on*.95;o+=q*.26*smoothstep(4.,-3.,w.y);gl_FragColor=vec4(o*prof+mix(a,b,.5)*(1.-prof)*.16,1.);}`});
const lueur=(()=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'#fff');g.addColorStop(.25,'#ffffff80');g.addColorStop(1,'#fff0');x.fillStyle=g;x.fillRect(0,0,128,128);return new T.CanvasTexture(c)})();
const halo=(w,h,x,y,z,cote,o=.6)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:lueur,transparent:true,depthWrite:false,blending:T.AdditiveBlending,opacity:o,fog:false}));m.position.set(x,y,z);m.userData.cote=cote;halos.push(m);return m},halos=[];
const fil=(geo,m)=>new T.LineSegments(new T.EdgesGeometry(geo,20),m);
let graine=7;const hz=()=>{graine=(graine*16807)%2147483647;return graine/2147483647},en=(a,b)=>a+(b-a)*hz();

/* ---------- le studio ---------- */
function studio(){
  const G=new T.Group(),bo=new T.BoxGeometry(1,1,1),P=paroi(),blocs=[];
  // deux murs de blocs, et un plafond de dalles inclinées
  for(let s=-1;s<=1;s+=2)for(let z=2;z>-46;z-=3.1)for(let k=0;k<3;k++){const h=en(1.4,5.2);blocs.push([s*(8.4+en(0,3.4)+k*.5),-2+k*4.3+en(-.4,1),z+en(-1,1),en(2,4.5),h,en(1.4,2.9),0])}
  for(let z=-2;z>-44;z-=5)blocs.push([en(-6,6),9.2+en(0,2.5),z,en(4,9),.35,en(2,4),en(-.5,.5)]);
  const im=new T.InstancedMesh(bo,P,blocs.length),d=new T.Object3D(),e=new T.EdgesGeometry(bo),ep=e.attributes.position,L=[];
  blocs.forEach((b,i)=>{d.position.set(b[0],b[1],b[2]);d.scale.set(b[3],b[4],b[5]);d.rotation.set(0,0,b[6]);d.updateMatrix();im.setMatrixAt(i,d.matrix);if(i%3!==1)for(let j=0;j<ep.count;j++){const v=new V3().fromBufferAttribute(ep,j).applyMatrix4(d.matrix);L.push(v.x,v.y,v.z)}});
  G.add(im);const lg=new T.BufferGeometry();lg.setAttribute('position',new T.Float32BufferAttribute(L,3));G.add(new T.LineSegments(lg,lignes(0,.62)));
  // le sol : une piste laquée, des cercles et des rayons
  const sol=new T.Mesh(new T.PlaneGeometry(60,70),new T.ShaderMaterial({uniforms:U,vertexShader:'varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
    fragmentShader:`uniform vec3 a,b;uniform float t,pouls;varying vec3 w;float l(float x,float e){return smoothstep(e,0.,abs(fract(x-.5)-.5));}void main(){vec2 p=w.xz-vec2(0.,-9.);float r=length(p),an=atan(p.x,-p.y);vec3 q=mix(a,b,smoothstep(-6.,6.,w.x));float d=distance(w,cameraPosition),e=.012+.0022*d;
     float g=l(r*.5,e)*.75+l(an*5.0929,.012+.05/r)*.35;float vague=exp(-pow(fract(t*.11)*26.-r,2.)*.6);float ref=exp(-abs(w.x)*.34)*exp(-max(0.,-w.z-2.)*.03);
     vec3 o=vec3(.008,.012,.045)+q*g*(.7+vague*1.8+pouls)+q*(ref*.34+.07);gl_FragColor=vec4(o*exp(-d*.022),1.);}`}));
  sol.rotation.x=-Math.PI/2;sol.position.set(0,-3.1,-22);G.add(sol);
  G.add(halo(26,14,-9,1,-26,0,.95),halo(26,14,9,1,-26,1,.95),halo(26,22,0,2.5,-30,.5,.8));
  // projecteurs
  for(let i=0;i<6;i++){const g=new T.ConeGeometry(1.9,17,24,1,true);g.translate(0,-8.5,0);const m=new T.Mesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:{...U,k:{value:i%2}},vertexShader:'varying vec2 v;varying vec3 n,e;void main(){v=uv;n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);e=normalize(-p.xyz);gl_Position=projectionMatrix*p;}',fragmentShader:'uniform vec3 a,b;uniform float k,pouls;varying vec2 v;varying vec3 n,e;void main(){float f=pow(abs(dot(n,e)),1.6);gl_FragColor=vec4(mix(a,b,k)*f*v.y*v.y*(.3+pouls*.3),1.);}'}));
    m.position.set((i-2.5)*4.4,10,-13-(i%2)*4);faisceaux.push(m);G.add(m)}
  return G}
const faisceaux=[];

/* ---------- la grande pièce du fond, propre à chaque jeu ---------- */
const disqueLum=(r,cote)=>new T.Mesh(new T.CircleGeometry(r,64),new T.ShaderMaterial({uniforms:{...U,k:{value:cote}},side:T.DoubleSide,vertexShader:'varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`uniform vec3 a,b;uniform float t,k,pouls;varying vec2 v;void main(){float r=length(v),an=atan(v.y,v.x);vec3 q=mix(a,b,k);float s=.5+.5*sin(an*3.+r*9.-t*1.4);float s2=.5+.5*sin(an*7.-r*16.+t*2.1);vec3 o=mix(q*.7,mix(q*1.15,vec3(1.),.3),smoothstep(1.,.1,r)*(.45+.35*s));o+=q*s2*.22*smoothstep(.2,1.,r);o+=vec3(1.)*smoothstep(.93,1.,r)*.5;gl_FragColor=vec4(o*(.72+pouls*.4),1.);}`}));
function machine(r,cote){const g=new T.Group(),m=lignes(cote,1),P=paroi();
  for(const [a,b,z] of [[r*1.03,.05,.3],[r*1.12,.12,0],[r*1.34,.09,-.2],[r*1.42,.03,.15]]){const o=new T.TorusGeometry(a,b,6,64);g.add(Object.assign(new T.Mesh(o,b>.08?P:new T.MeshBasicMaterial({color:'#cfefff'})),{}));g.children.at(-1).position.z=z;if(b>.04)g.add(Object.assign(fil(new T.TorusGeometry(a,b*1.2,4,48),m)));}
  const n=28,b=new T.BoxGeometry(r*.13,r*.2,.7),ro=new T.Group();for(let i=0;i<n;i++){const x=new T.Group(),a=i/n*6.283;x.add(new T.Mesh(b,P),fil(b,m));x.position.set(Math.cos(a)*r*1.23,Math.sin(a)*r*1.23,.1);x.rotation.z=a-1.571;ro.add(x)}g.add(ro);g.userData.ro=ro;return g}
const etoile=Array.from({length:22},(_,i)=>{const k=i>>1,a=k/10*6.283,r=k%2?.4:.95;return i%2?Math.cos(a)*r:Math.sin(a)*r}),rond=(x,y,r)=>Array.from({length:42},(_,i)=>{const a=(i>>1)/20*6.283;return i%2?y+Math.sin(a)*r:x+Math.cos(a)*r});
const DESSINS=[[[-.7,-.8,-.7,.1,.7,.1,.7,-.8,-.7,-.8],[-.95,.1,0,.9,.95,.1],[-.2,-.8,-.2,-.25,.2,-.25,.2,-.8]],[etoile],[rond(0,0,.9),rond(-.32,.25,.12),rond(.32,.25,.12),[-.5,-.25,-.25,-.5,.25,-.5,.5,-.25]],[[.5,0,.1,.5,-.5,.45,-.9,0,-.5,-.45,.1,-.5,.5,0,1,.45,1,-.45,.5,0],rond(-.5,.12,.08)],[rond(-.4,-.45,.35),rond(.55,-.45,.35),[-.4,-.45,-.1,.3,.4,.3,.55,-.45,.05,-.45,-.1,.3],[.4,.3,.3,.6,.6,.6]],[[0,-.9,-.9,.1,-.8,.6,-.4,.8,0,.45,.4,.8,.8,.6,.9,.1,0,-.9]],[[0,-.95,0,0],rond(0,.45,.28),rond(-.45,.2,.2),rond(.45,.2,.2)]];
const PIECES={
  porte(g){const x=machine(3.5,-1),d=disqueLum(3.5,0);d.position.z=-.3;x.add(d);g.add(x);const y=machine(1.7,1),e=disqueLum(1.7,1);e.position.z=-.3;y.add(e);y.position.set(7.2,2.6,-3);y.rotation.y=-.5;g.add(y);const z=machine(1.3,1),f=disqueLum(1.3,1);f.position.z=-.3;z.add(f);z.position.set(-7.2,3.4,-4);z.rotation.y=.5;g.add(z);return t=>{x.userData.ro.rotation.z=t*.12;y.userData.ro.rotation.z=-t*.25;z.userData.ro.rotation.z=t*.3}},
  disque(g){const x=new T.Group(),m=lignes(-1,.9);x.add(new T.Mesh(new T.CircleGeometry(4,64),new T.MeshBasicMaterial({color:'#05040f'})));for(let r=1.7;r<4.05;r+=.19)x.add(fil(new T.RingGeometry(r,r+.004,80,1),lignes(-1,r>3.9?1.6:.3)));const d=disqueLum(1.25,1);d.position.z=.05;x.add(d);const br=new T.Mesh(new T.PlaneGeometry(.12,2.6),new T.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.28}));br.position.set(0,2.75,.03);x.add(br);x.position.y=.6;g.add(x);
    const B=[],bg=new T.BoxGeometry(.5,1,.5);bg.translate(0,.5,0);for(let i=0;i<26;i++){const s=i<13?-1:1,k=i%13,b=new T.Group();b.add(new T.Mesh(bg,paroi()),fil(bg,lignes(s,1.3)));b.position.set(s*(4.9+k*.68),-3.1,-k*.18+1);g.add(b);B.push(b)}
    return t=>{x.rotation.z=-t*.7;B.forEach((b,i)=>b.scale.y=.6+3.2*Math.pow(.5+.5*Math.sin(t*3.1+i*1.7)*Math.sin(t*1.7+i*.6),1.4))}},
  cadres(g){const F=[];for(let i=0;i<9;i++){const w=en(2,3.6),h=w*.72,c=new T.Group(),b=new T.BoxGeometry(w,h,.14);c.add(new T.Mesh(b,paroi()),fil(b,lignes(0,1.5)));const L=[];DESSINS[i%DESSINS.length].forEach(l=>{for(let k=0;k<l.length-2;k+=2)L.push(l[k]*h*.4,l[k+1]*h*.4,.1,l[k+2]*h*.4,l[k+3]*h*.4,.1)});const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(L,3));c.add(new T.LineSegments(q,lignes(i%2?1:-1,1.8)));c.position.set((i%3-1)*5+en(-.8,.8),-0.4+Math.floor(i/3)*2.7,en(-5,0));c.rotation.set(en(-.15,.15),en(-.4,.4),en(-.12,.12));g.add(c);F.push([c,en(0,6),c.position.y])}return t=>F.forEach(([c,p,y])=>{c.position.y=y+Math.sin(t*.6+p)*.22;c.rotation.z=Math.sin(t*.4+p)*.09})},
  labyrinthe(g){const b=new T.BoxGeometry(1.5,1,1.5),x=[];b.translate(0,.5,0);for(let i=-4;i<=4;i++)for(let k=0;k<4;k++){if(!i&&k<3)continue;const c=new T.Group(),h=en(1.2,5)+k*.8;c.add(new T.Mesh(b,paroi()),fil(b,lignes(0,1)));c.scale.y=h;c.position.set(i*1.95,-3.1,2-k*2.2);g.add(c);x.push([c,h,en(0,6)])}const d=disqueLum(1.6,0);d.position.set(0,2.4,-6);g.add(d);return t=>x.forEach(([c,h,p])=>c.scale.y=h*(1+.14*Math.sin(t*.7+p)))},
  masques(g){const F=[],tex=l=>{const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');x.font='700 210px Barlow Condensed,Arial Narrow,sans-serif';x.textAlign='center';x.textBaseline='middle';x.strokeStyle='#fff';x.lineWidth=7;x.shadowColor='#fff';x.shadowBlur=14;x.strokeText(l,128,136);return new T.CanvasTexture(c)};[...'?A&Q!ZÆ?K#'].forEach((l,i)=>{const m=new T.Mesh(new T.PlaneGeometry(3,3),new T.MeshBasicMaterial({map:tex(l),transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending}));m.scale.setScalar(i===0?2.3:en(.7,1.3));m.position.set(i===0?0:(i%2?-1:1)*(3+i*.55),i===0?1.4:en(-1,5),i===0?0:en(-4,2));m.userData.cote=i%2;halos.push(m);g.add(m);F.push([m,en(0,6),m.position.y])});return t=>F.forEach(([m,p,y])=>{m.position.y=y+Math.sin(t*.7+p)*.3;m.rotation.y=Math.sin(t*.5+p)*.5})},
  duo(g){const a=machine(2.5,-1),b=machine(2.5,1),d=disqueLum(2.5,0),e=disqueLum(2.5,1);d.position.z=e.position.z=-.3;a.add(d);b.add(e);a.position.x=-3.1;b.position.x=3.1;a.rotation.y=.25;b.rotation.y=-.25;g.add(a,b);return t=>{a.userData.ro.rotation.z=t*.2;b.userData.ro.rotation.z=-t*.2;a.position.y=Math.sin(t*.6)*.2;b.position.y=-a.position.y}},
  couronne(g){const x=new T.Group(),m=lignes(1,1.7),L=[],n=7;for(let i=0;i<n;i++){const p=(k,r,y)=>[Math.cos(k/n*6.283)*r,y,Math.sin(k/n*6.283)*r];const s=(a,b)=>L.push(...a,...b);s(p(i,2.6,-1),p(i+1,2.6,-1));s(p(i,2.7,-.5),p(i+1,2.7,-.5));s(p(i,2.6,-1),p(i,2.7,-.5));s(p(i,2.7,-.5),p(i+.5,3.2,1.6));s(p(i+.5,3.2,1.6),p(i+1,2.7,-.5));const o=new T.IcosahedronGeometry(.26,0),c=new T.Mesh(o,new T.MeshBasicMaterial({color:'#fff3c0'}));c.position.set(...p(i+.5,3.2,1.75));x.add(c)}const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(L,3));x.add(new T.LineSegments(q,m));x.position.y=2.4;x.rotation.x=.18;g.add(x);const d=machine(3.2,-1);d.rotation.x=-1.35;d.position.y=-1.6;g.add(d);return t=>{x.rotation.y=t*.35;x.position.y=2.4+Math.sin(t*.8)*.2;d.userData.ro.rotation.z=t*.2}},
  cubes(g){const b=new T.BoxGeometry(1.35,1.35,1.35),F=[];for(let i=0;i<30;i++){const c=new T.Group(),a=i/30*6.283*2,r=2.2+i*.17;c.add(new T.Mesh(b,paroi()),fil(b,lignes(i%3?-1:1,1.4)));c.position.set(Math.cos(a)*r*1.35,1.1+Math.sin(a)*r*.75,-i*.16);c.scale.setScalar(en(.5,1.05));g.add(c);F.push([c,en(0,6)])}const d=disqueLum(1.5,0);d.position.y=1.1;g.add(d);return t=>F.forEach(([c,p])=>{c.rotation.x=t*.3+p;c.rotation.y=t*.24+p})},
  horloge(g){const x=machine(3.6,-1),d=disqueLum(3.6,0);d.position.z=-.4;d.material.uniforms.k.value=.15;x.add(d);const A=[1.7,2.7].map((l,i)=>{const q=new T.PlaneGeometry(i?.13:.22,l);q.translate(0,l/2,0);const m=new T.Mesh(q,new T.MeshBasicMaterial({color:'#fff'}));m.position.z=.1+i*.05;x.add(m);return m});for(let i=0;i<12;i++){const m=new T.Mesh(new T.PlaneGeometry(.12,i%3?.3:.6),new T.MeshBasicMaterial({color:'#fff'})),a=i/12*6.283;m.position.set(Math.sin(a)*3.05,Math.cos(a)*3.05,.05);m.rotation.z=-a;x.add(m)}x.position.y=.5;g.add(x);return t=>{x.userData.ro.rotation.z=t*.1;A[1].rotation.z=-t*.5;A[0].rotation.z=-t*.5/12-1}}};
let piece=null,cleP='',anneau;
function poser(k){if(k===cleP)return;cleP=k;if(piece){scene.remove(piece.g);const v=piece.g;v.traverse(o=>{o.geometry&&o.geometry.dispose();const m=o.material;if(m&&m!==undefined){m.map&&m.map!==lueur&&m.map.dispose();m.dispose()}});for(let i=halos.length;i--;){let p=halos[i];while(p.parent)p=p.parent;if(p===v)halos.splice(i,1)}}
  graine=11+k.length*97;const g=new T.Group();piece={g,anime:PIECES[k](g)};g.position.set(0,1.2,-15);scene.add(g);anneau=1}

/* ---------- Croc, le présentateur : un loup en smoking, en hologramme ---------- */
const croc={g:new T.Group(),tete:new T.Group(),mach:new T.Group(),mains:[],yeux:[],oreilles:[],humeur:'neutre',jusqua:0,parle:0,cligne:2,x:0,y:0};
const holo=(o={})=>new T.ShaderMaterial({transparent:true,side:T.DoubleSide,vertexColors:true,uniforms:{...U,app:croc.app||(croc.app={value:0}),bas:{value:o.bas??-9}},
  vertexShader:'varying vec3 c,p,l;void main(){c=color;l=(modelMatrix*vec4(position,1.)).xyz;vec4 q=modelViewMatrix*vec4(position,1.);p=q.xyz;l.y=position.y;gl_Position=projectionMatrix*q;}',
  fragmentShader:`uniform vec3 a,b;uniform float t,app,bas;varying vec3 c,p,l;${BRUIT}void main(){vec3 n=normalize(cross(dFdx(p),dFdy(p)));vec3 e=normalize(-p);if(dot(n,e)<0.)n=-n;
   float k=max(0.,dot(n,normalize(vec3(-.5,.65,.75))));float r1=pow(1.-max(0.,dot(n,e)),2.2);float rg=max(0.,dot(n,normalize(vec3(-1.,.1,.12)))),rd=max(0.,dot(n,normalize(vec3(1.,.25,.05))));
   vec3 o=c*(.26+.62*k);o+=a*(rg*rg*.6+r1*.3)+b*(rd*rd*.65+r1*.2);float s=.93+.07*sin(gl_FragCoord.y*1.7+t*4.);o*=s;o+=a*.16*smoothstep(.035,0.,abs(fract(l.y*.22-t*.16)-.5)-.0);
   float f=smoothstep(bas,bas+.95,l.y);float g=h(floor(gl_FragCoord.xy/3.)+floor(t*9.));float al=step(g,f*1.25)*mix(.55,1.,f);if(h(floor(gl_FragCoord.xy/4.))>app)discard;if(al<.02)discard;o=o/(1.+max(0.,max(o.r,max(o.g,o.b))-.62)*.9);o+=a*(1.-f)*.7;gl_FragColor=vec4(o,al);}`});
/* une forme à facettes : [points], puis [couleur, a, b, c] ; le côté gauche est le miroir du droit */
function facettes(P,F,miroir=true,mat){const p=[],c=[];for(const [col,...n] of F){const q=C(col),tri=(m)=>n.forEach(k=>{const v=P[k];p.push(v[0]*m,v[1],v[2]);c.push(q.r,q.g,q.b)});tri(1);if(miroir)tri(-1)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));return new T.Mesh(g,mat||holo())}
const teinte=(g,col)=>{const n=g.toNonIndexed(),q=C(col),c=[];for(let i=0;i<n.attributes.position.count;i++)c.push(q.r,q.g,q.b);n.setAttribute('color',new T.Float32BufferAttribute(c,3));return n};
const solide=(g,col)=>new T.Mesh(teinte(g,col),holo());
function loup(){
  const N='#33468f',D='#233270',S='#1a2557',BL='#dfe9ff',B2='#b7c8f2',G='#5c74c4';
  const P={nt:[0,-.05,1.16],n:[0,-.2,1.2],ns:[.13,-.1,1.08],nb:[0,-.3,1.12],ms:[.19,-.26,.98],mt:[.17,.06,.66],m0:[0,.14,.68],lc:[.36,-.36,.34],b:[0,.27,.52],ie:[.13,.23,.52],oe:[.5,.4,.24],eb:[.36,.1,.4],br:[.3,.5,.4],f:[0,.62,.4],c:[0,.92,.02],cs:[.27,.86,.08],tp:[.62,.52,-.02],ck:[.66,.02,.1],ct:[.98,-.28,-.12],c2:[.8,-.6,-.1],jw:[.46,-.6,.12],k:[.5,-.1,-.6],kc:[0,.7,-.55],go:[0,-.42,.4]};
  const F=[['#0c1030','nt','n','ns'],['#0c1030','n','nb','ns'],['#141a45','ns','nb','ms'],[G,'nt','ns','mt'],[G,'nt','mt','m0'],[N,'m0','mt','ie'],[G,'m0','ie','b'],[BL,'ns','ms','mt'],[BL,'ms','lc','mt'],[B2,'mt','lc','eb'],[B2,'mt','eb','ie'],['#0a0e2a','ie','eb','oe'],[BL,'ie','oe','br'],[N,'b','ie','br'],[G,'b','br','f'],[N,'f','br','cs'],[D,'f','cs','c'],[N,'br','oe','tp'],[D,'br','tp','cs'],[BL,'eb','lc','ck'],[B2,'eb','ck','oe'],[N,'oe','ck','tp'],[N,'ck','ct','tp'],[BL,'lc','jw','ck'],[B2,'jw','c2','ck'],[B2,'ck','c2','ct'],[S,'tp','ct','k'],[S,'tp','k','cs'],[S,'cs','k','kc'],[S,'cs','kc','c'],[S,'ct','c2','k'],['#0a0e2a','nb','ms','go'],['#0a0e2a','ms','lc','go'],[S,'lc','jw','go']];
  const t=croc.tete;t.add(facettes(P,F));
  // mâchoire, langue et crocs
  const J={a:[0,-.5,.86],b:[.13,-.42,.9],c:[.31,-.43,.36],d:[.3,-.68,.22],e:[0,-.72,.5],f:[0,-.44,.4]};
  const m=facettes(J,[[BL,'a','b','e'],[BL,'b','c','e'],[B2,'c','d','e'],['#7a1238','b','c','f'],['#ff4f86','b','f','a']]);m.position.set(0,.45,-.3);const jg=croc.mach;jg.add(m);jg.position.set(0,-.45,.3);t.add(jg);
  t.add(facettes({a:[.12,-.29,1.0],b:[.19,-.28,.93],c:[.15,-.46,.95],d:[.24,-.31,.74],e:[.28,-.33,.62],f:[.26,-.42,.68]},[['#fff','a','b','c'],['#fff','d','e','f']]));
  // oreilles
  for(const s of [1,-1]){const o=new T.Group(),q=facettes({a:[-.17,0,.08],b:[.2,-.18,0],c:[.02,-.06,-.24],p:[.12,.82,-.06],ia:[-.1,.03,.09],ib:[.12,-.08,.05],ip:[.1,.62,.02]},[[N,'a','b','p'],[D,'b','c','p'],[S,'a','c','p'],['#ff5b9d','ia','ib','ip']],false);q.scale.x=s;o.add(q);o.position.set(s*.42,.74,.04);t.add(o);croc.oreilles.push([o,s])}
  // yeux d'ambre
  for(const s of [1,-1]){const o=new T.Group(),i=new T.Mesh(new T.CircleGeometry(.085,20),new T.MeshBasicMaterial({color:C('#ffc02e').multiplyScalar(1.5)})),p=new T.Mesh(new T.CircleGeometry(.036,14),new T.MeshBasicMaterial({color:'#160a00'})),l=new T.Mesh(new T.CircleGeometry(.018,8),new T.MeshBasicMaterial({color:'#fff'}));p.position.z=.012;l.position.set(.03,.03,.018);const r=new T.Group();r.add(p,l);o.add(i,r);o.position.set(s*.315,.265,.475);o.rotation.set(-.12,s*.42,0);t.add(o);croc.yeux.push([o,r,i])}
  // paupières et sourcils
  croc.sour=[1,-1].map(s=>{const m=facettes({a:[-.2,-.05,.02],b:[.2,.06,-.08],c:[.17,.14,-.06],d:[-.17,.05,.05]},[['#141c4c','a','b','c'],['#141c4c','a','c','d']],false);m.scale.x=s;m.position.set(s*.31,.42,.5);t.add(m);return[m,s]});
  // buste : smoking, plastron, nœud papillon
  const K={a:[0,-.62,.1],c:[.3,-.5,.02],e:[.42,-.72,.1],ep:[1.25,-1.2,-.1],eb:[1.45,-2.7,-.1],r:[.2,-1.0,.42],rb:[.1,-2.7,.6],pb:[0,-2.7,.62],pm:[0,-1.0,.44],l1:[.62,-1.35,.42],l2:[.44,-1.75,.56],t:[.95,-2.7,.38],d:[.9,-1.0,-.5],db:[1.1,-2.7,-.6]},no='#161a3d',n2='#20275a',rv='#ff2f7d';
  const bu=facettes(K,[['#f4f7ff','a','e','r'],['#f4f7ff','a','r','pm'],['#fff','pm','r','rb'],['#fff','pm','rb','pb'],['#c3d0f5','c','e','a'],[rv,'e','l1','r'],['#d11f63','r','l1','l2'],['#b01553','r','l2','rb'],[n2,'e','ep','l1'],[no,'l1','ep','t'],[no,'l1','t','l2'],[n2,'l2','t','rb'],[no,'ep','eb','t'],[no,'e','d','ep'],[n2,'c','d','e'],[no,'ep','d','eb'],[no,'d','db','eb']],true,holo({bas:-2.75}));
  const noeud=facettes({c:[0,-.93,.56],a:[.34,-.76,.5],b:[.34,-1.1,.5],m:[.3,-.93,.62]},[['#ffcf3a','c','a','m'],['#e59d12','c','m','b']]);bu.add(noeud);const ce=solide(new T.BoxGeometry(.13,.16,.12),'#ffe07a');ce.position.set(0,-.93,.58);bu.add(ce);croc.buste=bu;
  // cou
  const cou=solide(new T.CylinderGeometry(.36,.44,.6,7),B2);cou.position.set(0,-.62,-.12);croc.g.add(cou,bu,t);
  // gants blancs qui flottent
  for(const s of [1,-1]){const m=new T.Group(),pa=solide(new T.IcosahedronGeometry(.2,1),'#fff');pa.scale.set(1,1.05,.6);m.add(pa);const D=[];[[-.13,.2,.18],[-.045,.25,.06],[.045,.24,-.06],[.13,.18,-.2]].forEach(([x,l,r])=>{const d=new T.Group(),q=new T.CapsuleGeometry(.047,l,3,7);q.translate(0,l/2+.04,0);d.add(solide(q,'#f3f6ff'));d.position.set(x*s,.12,0);d.rotation.z=r*s;m.add(d);D.push(d)});const po=new T.Group(),q=new T.CapsuleGeometry(.052,.13,3,7);q.translate(0,.1,0);po.add(solide(q,'#f3f6ff'));po.position.set(-.15*s,-.02,.05);po.rotation.z=.95*s;m.add(po);const po2=solide(new T.CylinderGeometry(.15,.17,.11,9),'#ff2f7d');po2.position.y=-.21;m.add(po2);m.userData={s,D,po};croc.g.add(m);croc.mains.push(m)}
  // un micro dans la patte gauche
  const mi=new T.Group(),ma=solide(new T.CylinderGeometry(.055,.045,.5,9),'#20275a'),te=solide(new T.IcosahedronGeometry(.13,1),'#ffd45e');te.position.y=.33;mi.add(ma,te);mi.position.set(0,.05,.15);mi.rotation.x=.35;croc.mains[1].add(mi);
  // poussière de lumière sous le buste
  const n=140,p=[];for(let i=0;i<n;i++)p.push((Math.random()-.5)*2.7,-2.75+Math.random()*1.1,(Math.random()-.5)*1.2);const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));croc.pous=new T.Points(g,new T.PointsMaterial({size:.05,map:lueur,transparent:true,depthWrite:false,blending:T.AdditiveBlending,color:'#9fe4ff'}));croc.g.add(croc.pous);
  croc.g.visible=false;scene.add(croc.g)}
/* poses des gants : [x, y, z, rotation z, doigts pliés] pour chaque main (droite, gauche avec le micro) */
const POSES={neutre:[[.95,-1.55,.75,-.25,.5],[-.72,-1.25,.85,.25,1]],question:[[1.12,-.75,.7,-.35,'index'],[-.72,-1.15,.85,.25,1]],joie:[[1.25,-.2,.5,-.45,0],[-1.2,-.35,.5,.45,1]],triste:[[.4,.05,1.35,.95,.15],[-.8,-1.5,.8,.3,1]],accueil:[[1.3,-.55,.7,-.7,0],[-.72,-1.1,.85,.25,1]],pense:[[.36,-.72,1.02,.5,'index'],[-.8,-1.45,.8,.25,1]]};
function animerCroc(t,dt){
  const el=document.getElementById('croc'),r=el&&el.getBoundingClientRect(),vu=r&&r.width>10&&r.bottom>0;const c=croc,A=c.app;A.value+=((vu?1.02:0)-A.value)*Math.min(1,dt*(vu?3.5:7));c.g.visible=A.value>.02;if(!c.g.visible)return;
  if(vu){const d=4,hh=Math.tan(cam.fov*Math.PI/360)*d*2,px=hh/H,cx=(r.left+r.width/2-W/2)*px,cy=-(r.top+r.height/2-H/2)*px,e=r.height*px/4.35;c.g.position.set(cx,cy+e*.62,-d).applyMatrix4(cam.matrixWorld);c.g.scale.setScalar(e);c.g.lookAt(cam.position)}
  if(t>c.jusqua)c.humeur='neutre';const P=POSES[c.humeur]||POSES.neutre,k=Math.min(1,dt*6),pa=t<c.parle;
  c.x+=(souris.x*.35-c.x)*Math.min(1,dt*3);c.y+=(souris.y*.2-c.y)*Math.min(1,dt*3);
  c.tete.rotation.set(-c.y+Math.sin(t*1.1)*.025+(c.humeur==='triste'?.2:c.humeur==='joie'?-.12:0)+(pa?Math.sin(t*7)*.03:0),c.x*1.2+.3*c.cote+Math.sin(t*.5)*.07,Math.sin(t*.8)*.04+(c.humeur==='pense'||c.humeur==='question'?.12:0));
  c.tete.position.y=.05+Math.sin(t*1.6)*.02;c.buste.position.y=Math.sin(t*1.6)*.015;c.buste.rotation.y=.2*c.cote+c.x*.4;
  const ou=pa?.06+.24*Math.abs(Math.sin(t*11)*Math.sin(t*6.3+1)):c.humeur==='joie'?.2:.015;c.mach.rotation.x+=(ou-c.mach.rotation.x)*Math.min(1,dt*22);
  c.cligne-=dt;const f=c.cligne<0?Math.max(.08,Math.abs(c.cligne+.09)/.09):1;if(c.cligne<-.18)c.cligne=1.5+Math.random()*4;const pl=c.humeur==='triste'?.6:1;c.yeux.forEach(([o,r])=>{o.scale.y=Math.min(1,f)*pl;r.position.x=c.x*.07;r.position.y=c.y*.07});
  c.sour.forEach(([m,s])=>{const z=c.humeur==='triste'?-.4:c.humeur==='pense'&&s>0?.45:c.humeur==='joie'?.08:.0;m.rotation.z+=(z*s-m.rotation.z)*k;m.position.y+=((c.humeur==='joie'||c.humeur==='pense'&&s>0?.49:.42)-m.position.y)*k});
  c.oreilles.forEach(([o,s],i)=>{const z=(c.humeur==='triste'?-.75:c.humeur==='joie'?.08:-.05)*s+Math.max(0,Math.sin(t*.9+i*2.4)-.94)*2.2*s;o.rotation.z+=(z-o.rotation.z)*k});
  c.mains.forEach((m,i)=>{const [x,y,z,rz,pli]=P[i],b=Math.sin(t*1.7+i*2)*.05;const q=c.humeur==='joie'||c.humeur==='accueil'&&!i?Math.sin(t*9+i)*.09:pa?Math.sin(t*4.4+i)*.06:0;m.position.x+=(x+q-m.position.x)*k;m.position.y+=(y+b+Math.abs(q)-m.position.y)*k;m.position.z+=(z-m.position.z)*k;m.rotation.z+=(rz+q*2-m.rotation.z)*k;m.userData.D.forEach((d,j)=>{const v=pli==='index'?(j===1?0:1.75):+pli*1.7;d.rotation.x+=(v-d.rotation.x)*k})});
  const pp=c.pous.geometry.attributes.position;for(let i=0;i<pp.count;i++){let y=pp.getY(i)-dt*(.18+(i%7)*.05);if(y<-3.5)y=-2.3;pp.setY(i,y)}pp.needsUpdate=true}
croc.cote=1;
const souris={x:0,y:0};addEventListener('pointermove',e=>{souris.x=e.clientX/innerWidth*2-1;souris.y=1-e.clientY/innerHeight*2});

/* ---------- étincelles et confettis ---------- */
let etin,conf,CF=[],nC=0;
function poussieres(){const n=260,p=[];for(let i=0;i<n;i++)p.push((Math.random()-.5)*26,Math.random()*13-3,-Math.random()*34);const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));etin=new T.Points(g,new T.PointsMaterial({size:.13,map:lueur,transparent:true,depthWrite:false,blending:T.AdditiveBlending,color:'#bfe6ff',opacity:.8}));scene.add(etin);
  nC=240;conf=new T.InstancedMesh(new T.BoxGeometry(.2,.32,.05),new T.MeshBasicMaterial({color:'#fff'}),nC);const co=['#fff13b','#ff5a1f','#3dff6e','#ff2f8e','#28d7ff','#b36bff'];for(let i=0;i<nC;i++){conf.setColorAt(i,C(co[i%6]).multiplyScalar(1.15));CF.push({v:new V3(),p:new V3(0,-99,0),r:new V3(),s:0})}conf.frustumCulled=false;conf.visible=false;scene.add(conf)}
const OB=new T.Object3D();let finC=0;
function animerConf(t,dt){if(!conf.visible)return;CF.forEach((c,i)=>{c.v.y-=dt*3.4;c.v.multiplyScalar(1-dt*.9);c.p.addScaledVector(c.v,dt);OB.position.copy(c.p);OB.rotation.set(c.r.x+t*c.s,c.r.y+t*c.s*.7,c.r.z);OB.updateMatrix();conf.setMatrixAt(i,OB.matrix)});conf.instanceMatrix.needsUpdate=true;if(t>finC)conf.visible=false}
function fete(fort){if(!pret||calme)return;const n=fort?nC:90;CF.forEach((c,i)=>{if(i>=n){c.p.set(0,-99,0);return}const s=i%2?1:-1;c.p.set(s*en(5,8),en(-2.5,-1),en(-7,-3));c.v.set(-s*en(1,8),en(6,13),en(-1,3));c.r.set(en(0,6),en(0,6),en(0,6));c.s=en(2,8)});conf.visible=true;finC=tt+6}

/* ---------- marche générale ---------- */
let monde='plateau0',elan=0,lent=0,image=0,dern=0;
function taille(){W=innerWidth;H=innerHeight;const dp=Math.min(devicePixelRatio||1,niveau===2?1.5:niveau===1?1.15:.8);R.setPixelRatio(dp);R.setSize(W,H,false);comp.setPixelRatio(dp);comp.setSize(W,H);bloom.setSize(W*dp/2,H*dp/2);cam.aspect=W/H;cam.fov=W<H?62:46;cam.updateProjectionMatrix()}
function arreter(){pret=false;cv.remove();R.dispose();document.documentElement.classList.remove('en3d')}
function tour(){if(!pret)return;requestAnimationFrame(tour);if(document.hidden)return;const n=performance.now();if(n-dern<(niveau?15:30))return;const dt=Math.min(.05,(n-dern)/1000);
  // si l'appareil peine, on allège au lieu de saccader
  if(dern&&n-dern<900&&tt>.6&&!DECOR.fige){lent+=n-dern;image++;if(lent>2200){const m=lent/image;lent=image=0;if(niveau>0&&m>33){niveau--;taille()}else if(!niveau&&m>90)return arreter()}}dern=n;
  tt+=dt;const t=calme?6:tt;U.t.value=t;U.a.value.lerp(but.a,Math.min(1,dt*3));U.b.value.lerp(but.b,Math.min(1,dt*3));U.pouls.value*=Math.exp(-dt*2.6);elan*=Math.exp(-dt*2.2);
  halos.forEach(h=>h.material.color.copy(U.a.value).lerp(U.b.value,h.userData.cote));
  cam.position.set(Math.sin(t*.13)*.7+souris.x*.35,.9+Math.sin(t*.17)*.25+souris.y*.18,7.2+elan*7);cam.lookAt(0,1.3,-14);cam.updateMatrixWorld();
  faisceaux.forEach((f,i)=>{f.rotation.z=Math.sin(t*.45+i*1.3)*.42;f.rotation.x=Math.sin(t*.33+i*2.1)*.2});
  if(piece)piece.anime(t);const p=etin.geometry.attributes.position;for(let i=0;i<p.count;i++){let z=p.getZ(i)+dt*(.5+elan*22);if(z>6)z=-30;p.setZ(i,z);p.setY(i,p.getY(i)+Math.sin(t+i)*.002)}p.needsUpdate=true;
  animerCroc(t,dt);animerConf(tt,dt);if(niveau>0)comp.render();else R.render(scene,cam);
  // sur téléphone, Croc est recopié par-dessus ses sous-titres
  const v=document.getElementById('crocv');if(v&&v.offsetWidth){const r=v.getBoundingClientRect(),k=cv.width/W;v.getContext('2d').drawImage(cv,r.left*k,r.top*k,r.width*k,r.height*k,0,0,v.width,v.height)}}
const DECOR=window.DECOR={fige:false,
  monde(k){k=MONDES[k]?k:'plateau0';if(!pret){monde=k;return}if(k===monde&&piece)return;monde=k;const m=MONDES[k];but.a.set(m[0]);but.b.set(m[1]);if(!calme)elan=1;poser(m[2])},
  pouls(f=1){U.pouls.value=calme?0:f},fete,
  croc(h,s,cote){if(!pret)return;croc.humeur=h||'neutre';croc.jusqua=tt+5;if(s)croc.parle=tt+s;if(cote!=null)croc.cote=cote},
  get actif(){return pret}};
try{
  /* sans carte graphique, un rendu 3D bloquerait la page : on garde le fond fixe (?local sert aux essais) */
  R=new T.WebGLRenderer({canvas:cv,antialias:false,failIfMajorPerformanceCaveat:!/[?&]local/.test(location.search),powerPreference:'high-performance'});R.outputColorSpace=T.LinearSRGBColorSpace;R.setClearColor('#03041a');
  scene=new T.Scene();cam=new T.PerspectiveCamera(46,1,.1,90);if((navigator.hardwareConcurrency||8)<=4||matchMedia('(pointer:coarse)').matches)niveau=1;
  comp=new T.EffectComposer(R);comp.addPass(new T.RenderPass(scene,cam));bloom=new T.UnrealBloomPass(new T.Vector2(256,256),.55,.6,.72);comp.addPass(bloom);comp.addPass(new T.OutputPass());
  scene.add(studio());poussieres();loup();document.body.prepend(cv);taille();addEventListener('resize',taille);pret=true;const m=monde;monde='';DECOR.monde(m);U.a.value.copy(but.a);U.b.value.copy(but.b);elan=0;
  cv.addEventListener('webglcontextlost',arreter);document.documentElement.classList.add('en3d');tour();window.dispatchEvent(new Event('decor'))
}catch(e){console.info('Décor fixe :',e.message);cv.remove()}
