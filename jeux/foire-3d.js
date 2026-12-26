/* ====== Faites vos stands : le plateau en 3D ====== tout est modelé ici, en aplats d'encre : les cases, les dix-huit stands,
   le soleil, la lune et la grande place. FOIRE3D ne connaît que la géométrie ; foire-vues.js lui dit quoi montrer. */
const FOIRE3D=(()=>{
  const R='#e4472b',B='#1d4e89',J='#f3b32a',N='#1c1b22',V='#1f7a5c',P='#f2e6cd',O='#f2b49c',C='#b5d6dc',Bo='#8a5a34',Bl='#fffaf0',Vc='#6fae7a',Gr='#8b8a95';
  /* le huit : deux anneaux de treize cases, et la grande place au croisement */
  const CX=11,RI=7.6,RE=12.4,RP=8.75,RS=11,BORD=31*Math.PI/180,PAS=(2*Math.PI-2*BORD)/13;
  const angle=c=>{const k=(c-1)%13,a=BORD+PAS*(k+.5);return c>13?Math.PI+a:a};
  const polaire=(c,r)=>{const a=angle(c);return{x:(c>13?CX:-CX)+r*Math.cos(a),z:r*Math.sin(a)}};
  /* où marche un pion, où se dresse un stand */
  const pas=c=>c?polaire(c,RP):{x:0,z:0},socle=c=>polaire(c,RS);
  let T=null,MAT=null,LUEUR=null;

  /* ---------- un petit atelier de modelage : des formes simples, fondues en un seul maillage coloré ---------- */
  function atelier(){const pos=[],nor=[],col=[],m=new T.Matrix4(),q=new T.Quaternion(),e=new T.Euler(),k=new T.Color();
    const A={pose(geo,c,x=0,y=0,z=0,rx=0,ry=0,rz=0,sx=1,sy=sx,sz=sx){const g=geo.index?geo.toNonIndexed():geo;m.compose(new T.Vector3(x,y,z),q.setFromEuler(e.set(rx,ry,rz)),new T.Vector3(sx,sy,sz));g.applyMatrix4(m);
        const p=g.attributes.position.array,n=g.attributes.normal.array;k.set(c);for(let i=0;i<p.length;i+=3){pos.push(p[i],p[i+1],p[i+2]);nor.push(n[i],n[i+1],n[i+2]);col.push(k.r,k.g,k.b)}g.dispose();return A},
      boite:(c,w,h,d,x,y,z,rx,ry,rz)=>A.pose(new T.BoxGeometry(w,h,d),c,x,y,z,rx,ry,rz),
      cyl:(c,r1,r2,h,x,y,z,rx,ry,rz,s=14,ouvert)=>A.pose(new T.CylinderGeometry(r1,r2,h,s,1,!!ouvert),c,x,y,z,rx,ry,rz),
      cone:(c,r,h,x,y,z,s=14,rx,ry,rz)=>A.pose(new T.ConeGeometry(r,h,s),c,x,y,z,rx,ry,rz),
      boule:(c,r,x,y,z,sx=1,sy=sx,sz=sx)=>A.pose(new T.SphereGeometry(r,14,10),c,x,y,z,0,0,0,sx,sy,sz),
      anneau:(c,r,t,x,y,z,rx=0,ry=0,rz=0,arc=Math.PI*2)=>A.pose(new T.TorusGeometry(r,t,6,26,arc),c,x,y,z,rx,ry,rz),
      tube:(c,L,t,n=40,ferme=false)=>A.pose(new T.TubeGeometry(new T.CatmullRomCurve3(L.map(p=>new T.Vector3(...p)),ferme),n,t,6,ferme),c),
      barre(c,a,b,t){const u=new T.Vector3(...a),w=new T.Vector3(...b),d=w.clone().sub(u),l=d.length(),g=new T.CylinderGeometry(t,t,l,6);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.normalize()));const mi=u.add(w).multiplyScalar(.5);return A.pose(g,c,mi.x,mi.y,mi.z)},
      /* un toit rayé, en pointe : des quartiers de deux couleurs */
      toit(c1,c2,r,h,x,y,z,n=12,ex=0){for(let i=0;i<n;i++){const g=new T.ConeGeometry(r,h,1,1,!ex,i*2*Math.PI/n,2*Math.PI/n);A.pose(g,i%2?c1:c2,x,y,z)}return A},
      /* un auvent rayé, incliné vers l'avant */
      auvent(c1,c2,w,d,x,y,z,n=6){for(let i=0;i<n;i++){A.boite(i%2?c1:c2,w/n,.08,d,x-w/2+w/n*(i+.5),y,z,.42);A.boite(i%2?c1:c2,w/n,.26,.06,x-w/2+w/n*(i+.5),y-.32-d*.2,z+d*.46)}return A},
      /* une baraque : comptoir, fond, poteaux, auvent */
      baraque(c1,c2,mur=P,w=3){A.boite(mur,w,1,.9,0,.5,.55);A.boite(c1,w+.12,.14,1.1,0,1.05,.55);A.boite(mur,w,2.5,.16,0,1.25,-.75);for(const s of[-1,1]){A.boite(c1,.14,2.6,.14,s*(w/2-.07),1.3,.95);A.boite(mur,.12,2.5,1.5,s*(w/2-.06),1.25,-.05)}return A.auvent(c1,c2,w+.3,1.9,0,2.72,.25)},
      fini(mat=MAT){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.computeBoundingSphere();const o=new T.Mesh(g,mat);o.castShadow=o.receiveShadow=true;return o}};
    return A}
  /* {t} n'est pas un objet : c'est ce qui l'anime */
  const groupe=(...L)=>{const g=new T.Group();L.forEach(o=>{if(o.t)g.userData.anime=o.t;else g.add(o)});return g};
  const place=(o,x,y,z)=>{o.position.set(x,y,z);return o};

  /* ---------- les stands ---------- chacun rend un groupe d'environ 3 × 3, tourné vers +z. anime(t) : ce qui bouge, t en secondes */
  const STAND={
    barbapapa(){const a=atelier().baraque(O,Bl);for(const[x,c]of[[-.95,'#ef8fa0'],[-.3,Bl],[.35,'#ef8fa0'],[1,C]]){a.cyl(Bl,.04,.04,.7,x,1.45,.6);a.boule(c,.3,x,1.95,.6,1,1.15)}
      const b=atelier();b.cyl(Bl,.09,.05,1.2,0,.4,0);b.boule('#ef8fa0',.75,0,1.45,0,1,1.05);b.boule('#f7a9b5',.55,.42,1.8,.1);b.boule('#f7a9b5',.5,-.4,1.85,-.1);b.boule('#ef8fa0',.45,.02,2.25,0);
      const o=place(b.fini(),0,2.75,-.1);return groupe(a.fini(),o,{t:t=>{o.rotation.y=t*.6}})},
    pommes(){const a=atelier().baraque(R,P);for(const x of[-1,-.5,0,.5,1]){a.cyl(Bl,.035,.035,.5,x,1.65,.6);a.boule('#c22f1d',.23,x,1.38,.6)}
      const b=atelier();b.boule('#c22f1d',.85,0,.8,0,1,.94);b.cyl(Bl,.09,.09,1.1,0,1.9,0);b.cyl('#8e2a24',.62,.5,.25,0,.1,0);const o=place(b.fini(),0,2.95,-.2);return groupe(a.fini(),o,{t:t=>{o.rotation.z=Math.sin(t*1.3)*.1}})},
    gaufres(){const a=atelier().baraque(J,Bl);const b=atelier();b.boite('#d98f3a',1.9,1.5,.3,0,0,0);for(let i=-1;i<=1;i++)for(let k=-1;k<=1;k++)b.boite('#a9642a',.42,.3,.06,i*.58,k*.44,.16);b.boule(Bl,.34,.1,.85,.05,1.5,.8);b.boule('#c22f1d',.15,.1,1.18,.05);
      for(const x of[-.8,0,.8])a.boite('#d98f3a',.5,.12,.4,x,1.19,.6);const o=place(b.fini(),0,3.95,-.2);return groupe(a.fini(),o,{t:t=>{o.position.y=3.95+Math.sin(t*2)*.07}})},
    canards(){const a=atelier();a.cyl(V,1.75,1.75,.6,0,.3,0,0,0,0,24);a.cyl(Bl,1.8,1.8,.12,0,.62,0,0,0,0,24);a.cyl('#5fa9c4',1.5,1.5,.1,0,.66,0,0,0,0,24);for(let i=0;i<4;i++){const u=i*Math.PI/2+.78;a.cyl(Bl,.07,.07,3,1.6*Math.cos(u),1.6,1.6*Math.sin(u))}a.toit(V,Bl,2.15,1.1,0,3.6,0);a.boule(J,.2,0,4.25,0);
      const b=atelier();for(let i=0;i<6;i++){const u=i*Math.PI/3,x=1.08*Math.cos(u),z=1.08*Math.sin(u);b.boule(J,.25,x,.85,z,1.15,.8,1.15);b.boule(J,.16,x-.18*Math.sin(u),1.12,z+.18*Math.cos(u));b.boule(R,.07,x-.36*Math.sin(u),1.1,z+.36*Math.cos(u))}const o=b.fini();return groupe(a.fini(),o,{t:t=>{o.rotation.y=-t*.5}})},
    chamboule(){const a=atelier().baraque(V,P);a.boite(Bo,2.2,.1,.5,0,1.5,-.4);for(const[x,y]of[[-.45,0],[0,0],[.45,0],[-.22,1],[.22,1],[0,2]])a.cyl([R,J,B][y],.19,.19,.4,x,1.76+y*.41,-.4);const b=atelier();for(const[x,y]of[[-.5,0],[.5,0],[0,1]]){b.cyl(R,.45,.45,.9,x,y*.92,0);b.cyl(Bl,.46,.46,.3,x,y*.92,0)}const o=place(b.fini(),0,3.35,-.2);return groupe(a.fini(),o,{t:t=>{const k=t%5;o.rotation.z=k<.8?Math.sin(k*20)*.06*(1-k/.8):0}})},
    ballons(){const a=atelier().baraque(V,J);const c=[R,J,B,O,C];for(let i=0;i<5;i++)for(let k=0;k<2;k++)a.boule(c[(i+k*2)%5],.22,-1+i*.5,1.45+k*.5,-.55,1,1.15);const b=atelier();[[-.7,1.2,0],[0,1.75,2],[.7,1.25,1],[-.3,.75,3],[.4,.7,4]].forEach(([x,y,i])=>{b.boule(c[i],.46,x,y,0,1,1.15);b.barre(N,[x,y-.5,0],[0,-.6,0],.018)});const o=place(b.fini(),0,3.5,-.2);return groupe(a.fini(),o,{t:t=>{o.rotation.z=Math.sin(t*1.1)*.09;o.rotation.x=Math.cos(t*.9)*.05}})},
    carrousel(){const a=atelier();a.cyl(R,1.8,1.9,.3,0,.15,0,0,0,0,24);const b=atelier();b.cyl(P,.4,.4,2.4,0,1.5,0);b.toit(J,R,2.05,1.25,0,3.3,0,14);b.cyl(P,2.0,2.0,.3,0,2.68,0,0,0,0,28,true);b.boule(J,.22,0,4.05,0);const ch=[];for(let i=0;i<5;i++){const u=i*2*Math.PI/5,c=[Bl,B,O,V,Bl][i];b.cyl(J,.04,.04,2.4,1.35*Math.cos(u),1.5,1.35*Math.sin(u));const h=atelier();h.boule(c,.3,0,0,0,.7,.8,1.35);h.boite(c,.16,.5,.2,0,.3,.33,.4);h.boite(c,.16,.18,.34,0,.52,.5);for(const[x,z]of[[-.1,.25],[.1,.25],[-.1,-.25],[.1,-.25]])h.cyl(c,.045,.045,.42,x,-.35,z);const o=h.fini();o.position.set(1.35*Math.cos(u),1.2,1.35*Math.sin(u));o.rotation.y=-u;ch.push(o)}
      const m=groupe(b.fini(),...ch);return groupe(a.fini(),m,{t:t=>{m.rotation.y=t*.7;ch.forEach((o,i)=>o.position.y=1.2+Math.sin(t*2.4+i*2.5)*.22)}})},
    autos(){const a=atelier();a.boite(N,3.4,.25,3,0,.12,0);a.boite(J,3.5,.18,.16,0,.3,1.5);a.boite(J,3.5,.18,.16,0,.3,-1.5);for(const x of[-1,1])for(const z of[-1,1])a.cyl(Bl,.08,.08,2.5,x*1.6,1.4,z*1.4);a.boite(R,3.6,.3,3.2,0,2.75,0);a.boite(J,3.62,.1,3.22,0,2.75,0);a.boite(Bl,2.6,.7,.12,0,3.25,1.4);for(let i=0;i<5;i++)a.boule([R,B,V,J,R][i],.2,-1+i*.5,3.25,1.48);
      const auto=c=>{const b=atelier();b.boite(N,.95,.18,1.25,0,.12,0);b.boule(c,.5,0,.3,0,.85,.5,1.15);b.boite(Bl,.4,.3,.12,0,.58,-.2);b.barre(Gr,[0,.4,-.45],[0,2.2,-.45],.025);return b.fini()},L=[auto(R),auto(B),auto(V)];
      return groupe(a.fini(),...L,{t:t=>L.forEach((o,i)=>{const u=t*.9+i*2.1;o.position.set(Math.cos(u)*1.0,.25,Math.sin(u*2)*.62);o.rotation.y=Math.atan2(-Math.sin(u),Math.cos(u*2)*1.24)})})},
    chaises(){const a=atelier();a.cyl(J,1.1,1.3,.35,0,.17,0);a.cyl(R,.28,.36,4,0,2.2,0);const b=atelier();b.toit(J,Bl,1.7,.9,0,4.65,0,12);b.cyl(R,1.72,1.5,.34,0,4.05,0,0,0,0,24);b.boule(R,.2,0,5.2,0);for(let i=0;i<8;i++){const u=i*Math.PI/4,x=Math.cos(u),z=Math.sin(u);b.barre(N,[1.55*x,4,1.55*z],[2.15*x,1.95,2.15*z],.02);b.boite([R,B,V,J][i%4],.4,.1,.4,2.15*x,1.9,2.15*z,0,-u);b.boite([R,B,V,J][i%4],.08,.42,.4,2.32*x,2.1,2.32*z,0,-u)}const o=b.fini();o.scale.set(.86,1,.86);return groupe(a.fini(),o,{t:t=>{o.rotation.y=-t*1.1}})},
    voyante(){const a=atelier();a.toit('#7a3558',J,1.75,2.4,0,2.75,0,10);a.cyl('#7a3558',1.6,1.75,1.6,0,.8,0,0,0,0,20);a.boite(N,.95,1.35,.2,0,.68,1.65);a.boule(J,.16,0,4.05,0);a.cyl(J,.5,.7,.35,0,.18,2.15);const b=atelier();b.boule('#a9e0e8',.42,0,0,0);const o=place(b.fini(LUEUR),0,.75,2.15);return groupe(a.fini(),o,{t:t=>{o.scale.setScalar(1+Math.sin(t*2.2)*.07)}})},
    glaces(){const a=atelier();a.boite(B,3.2,2.6,2,0,1.3,-.2);a.boite(N,.9,1.5,.1,0,.75,.82);const F=[[-1.1,.5],[1.1,.5]];for(const[x]of F){a.boite(J,.85,1.7,.1,x,1.2,.84);a.boite('#d9f2f5',.65,1.5,.12,x,1.2,.86);a.boite(Bl,.1,1.3,.13,x-.12,1.2,.87,0,0,-.35)}a.boite(J,3.4,.2,2.2,0,2.7,-.2);for(let i=0;i<5;i++)a.pose(new T.OctahedronGeometry(.42+(i===2?.25:0)),['#d9f2f5',C,'#d9f2f5',C,'#d9f2f5'][i],-1.3+i*.65,3.15+(i===2?.35:0),0,0,i);const b=atelier();b.pose(new T.OctahedronGeometry(.5),'#d9f2f5');const o=place(b.fini(LUEUR),0,4.75,0);return groupe(a.fini(),o,{t:t=>{o.rotation.y=t}})},
    fantome(){const a=atelier();a.boite('#3b3a47',3.3,2.4,1.9,0,1.2,-.4);a.boite('#3b3a47',1,1.5,1,-1,3.1,-.5);a.cone('#7a3558',.85,1.2,-1,4.4,-.5,4,0,.785);a.cone('#7a3558',.7,1,1.05,2.9,-.5,4,0,.785);a.cyl(N,.62,.62,.12,0,1.05,.56,1.571);a.boite(N,1.24,1.1,.12,0,.55,.56);a.boite(J,.3,.4,.1,-1,3.2,.02);a.boite(J,.3,.4,.1,1.1,1.7,.57);a.boite(J,.3,.4,.1,-1.15,1.7,.57);for(const z of[1.05,1.55])a.boite(Gr,3.4,.07,.08,0,.05,z);
      const b=atelier();b.boule(Bl,.5,0,.35,0,1,1.15);b.cyl(Bl,.5,.62,.6,0,0,0);b.boule(N,.09,-.17,.45,.45);b.boule(N,.09,.17,.45,.45);b.boule(N,.1,0,.18,.5,1,1.5);const o=b.fini(),w=atelier();w.boite(R,.95,.5,.7,0,.35,0);w.boite(J,.97,.1,.72,0,.5,0);w.cyl(N,.16,.16,.8,-.28,.14,0,1.571);w.cyl(N,.16,.16,.8,.28,.14,0,1.571);const x=place(w.fini(),0,0,1.3);return groupe(a.fini(),o,x,{t:t=>{o.position.set(1.05,3.75+Math.sin(t*1.5)*.3,-.3);o.rotation.y=Math.sin(t*.8)*.5;x.position.x=Math.sin(t*.7)*1.1}})},
    jongleurs(){const a=atelier();a.cyl(R,1.6,1.7,.4,0,.2,0,0,0,0,24);a.cyl(J,1.62,1.62,.1,0,.42,0,0,0,0,24);const H=(x,c,d)=>{a.cyl(c,.2,.34,.9,x,1.35,0);a.cyl(N,.12,.12,.55,x-.13,.72,0);a.cyl(N,.12,.12,.55,x+.13,.72,0);a.boule(O,.27,x,2.05,0);a.cone(d,.2,.42,x,2.45,0);a.barre(c,[x-.22,1.65,0],[x-.62,1.95,.25],.08);a.barre(c,[x+.22,1.65,0],[x+.62,1.95,.25],.08)};H(-.72,B,J);H(.72,V,R);const M=[R,J,B,V,Bl,O].map(c=>{const b=atelier();b.boule(c,.17,0,0,0);return b.fini()});
      return groupe(a.fini(),...M,{t:t=>M.forEach((o,i)=>{const s=i<3?-.72:.72,u=(t*.75+i/3)%1,q=(u*2)%1,g=u<.5?1:-1;o.position.set(s-g*.62+g*1.24*q,2.05+Math.sin(q*Math.PI)*1.7,.28)})})},
    trapeze(){const a=atelier();for(const s of[-1,1]){a.barre(R,[s*1.6,0,.9],[s*1.3,4.4,0],.09);a.barre(R,[s*1.6,0,-.9],[s*1.3,4.4,0],.09)}a.barre(J,[-1.4,4.4,0],[1.4,4.4,0],.09);a.boite(Bl,2.5,.08,1.5,0,.75,0);for(const s of[-1,1])for(const z of[-1,1])a.barre(N,[s*1.25,.75,z*.75],[s*1.5,0,z*.85],.04);const b=atelier();for(const s of[-1,1])b.barre(N,[s*.35,0,0],[s*.35,-1.7,0],.022);b.barre(J,[-.5,-1.7,0],[.5,-1.7,0],.05);b.cyl(B,.24,.16,.85,0,-2.35,0);b.barre(O,[-.18,-2,0],[-.3,-1.7,0],.06);b.barre(O,[.18,-2,0],[.3,-1.7,0],.06);b.boule(O,.22,0,-1.75,.12);b.barre(B,[-.09,-2.7,0],[-.12,-3.2,.1],.08);b.barre(B,[.09,-2.7,0],[.12,-3.2,.1],.08);const o=place(b.fini(),0,4.4,0);return groupe(a.fini(),o,{t:t=>{o.rotation.x=Math.sin(t*1.8)*.62}})},
    chapiteau(){const a=atelier();a.cyl(P,1.75,1.75,1.5,0,.75,0,0,0,0,24);for(let i=0;i<12;i+=1){const u=i*Math.PI/6;if(i%2)a.boite(R,.72,1.5,.1,1.74*Math.sin(u),.75,1.74*Math.cos(u),0,u)}a.toit(R,P,2.15,1.9,0,2.45,0,14);a.boite(N,.95,1.2,.12,0,.6,1.76);a.cyl(Bo,.06,.06,1.3,0,3.9,0);const b=atelier();b.boite(J,.95,.5,.04,.5,0,0);const o=place(b.fini(),0,4.3,0);return groupe(a.fini(),o,{t:t=>{o.rotation.y=Math.sin(t*2)*.4}})},
    roue(){const a=atelier();for(const z of[-.5,.5]){a.barre(P,[-1.3,0,z*1.5],[0,2.75,z],.09);a.barre(P,[1.3,0,z*1.5],[0,2.75,z],.09)}a.boite(R,3,.25,1.8,0,.12,0);const b=atelier();for(const z of[-.32,.32]){b.anneau(B,1.95,.07,0,0,z);for(let i=0;i<8;i++){const u=i*Math.PI/4;b.barre(P,[0,0,z],[1.95*Math.cos(u),1.95*Math.sin(u),z],.03)}}b.cyl(J,.26,.26,1.15,0,0,0,1.571);const r=b.fini(),L=Array.from({length:8},(_,i)=>{const n=atelier();n.boule([R,J,V,O][i%4],.32,0,-.35,0,1,.75);n.barre(N,[0,0,0],[0,-.2,0],.03);return n.fini()}),m=place(groupe(r,...L),0,2.75,0);return groupe(a.fini(),m,{t:t=>{r.rotation.z=t*.35;L.forEach((o,i)=>{const u=t*.35+i*Math.PI/4;o.position.set(1.95*Math.cos(u),1.95*Math.sin(u),0)})}})},
    huit(){const a=atelier(),L=[[-1.6,.6,.9],[-1.7,1.6,-.2],[-1.1,3.7,-.9],[-.3,2.6,-.7],[.2,1,-.1],[.8,2.4,.5],[1.5,2.9,-.1],[1.6,1.4,-.9],[.6,.7,-1.1],[-.3,1.5,.2],[.4,1.6,1.1],[1.2,.6,1.2],[0,.45,1.3]],c=new T.CatmullRomCurve3(L.map(p=>new T.Vector3(...p)),true);a.tube(R,L,.09,90,true);for(let i=0;i<16;i++){const p=c.getPointAt(i/16);a.barre(P,[p.x,0,p.z],[p.x,p.y,p.z],.045)}a.boite(B,3.6,.15,3,0,.07,0);const W=[0,1,2].map(i=>{const b=atelier();b.boite(i?B:J,.36,.3,.52,0,.2,0);b.boule(O,.12,0,.45,0);return b.fini()}),v=new T.Vector3();
      return groupe(a.fini(),...W,{t:t=>W.forEach((o,i)=>{const s=((t*.13-i*.035)%1+1)%1;c.getPointAt(s,o.position);c.getPointAt((s+.01)%1,v);o.parent&&o.lookAt(o.parent.localToWorld(v))})})},
    feu(){const a=atelier();a.boite(B,3,.5,2,0,.25,0);a.boite(J,3.05,.12,2.05,0,.5,0);[[-1,R],[-.35,J],[.35,Bl],[1,O]].forEach(([x,c],i)=>{const h=1.3+(i%2)*.4;a.cyl(c,.2,.2,h,x,.5+h/2,.1);a.cone(N,.28,.5,x,.75+h,.1)});const E=[[R,-.8,4.1],[J,.75,4.7],[C,0,3.6]].map(([c,x,y])=>{const b=atelier();for(let i=0;i<26;i++){const k=i/25,f=Math.acos(1-2*k),u=i*2.4;const d=[Math.sin(f)*Math.cos(u),Math.cos(f),Math.sin(f)*Math.sin(u)];b.barre(c,d.map(n=>n*.45),d.map(n=>n),.035);b.boule(c,.07,d[0],d[1],d[2])}return place(b.fini(LUEUR),x,y,0)});return groupe(a.fini(),...E,{t:t=>E.forEach((o,i)=>{const u=(t*.45+i*.37)%1;o.scale.setScalar(Math.max(.01,u<.35?Math.sin(u/.35*1.57):Math.max(0,1-(u-.35)*2.2)))})})}};
  /* ---------- le plateau ---------- */
  const TAU=Math.PI*2,ECH=.9;let D=null;
  /* un dessin SVG posé sur une matière */
  function decalque(svg,l,h,ok){const c=document.createElement('canvas');c.width=l;c.height=h;const t=new T.CanvasTexture(c),i=new Image();t.colorSpace=T.SRGBColorSpace;t.anisotropy=window.TELE?2:8;
    i.onload=()=>{c.getContext('2d').drawImage(i,0,0,l,h);t.needsUpdate=true;P3D.reveiller(300);if(ok)ok()};i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);return t}
  const aplat=(tx,l,h,o)=>{const m=new T.Mesh(new T.PlaneGeometry(l,h).rotateX(-Math.PI/2),new T.MeshLambertMaterial(Object.assign({map:tx,transparent:true},o)));m.receiveShadow=true;return m};
  /* une case : un quartier d'anneau épais */
  function quartier(c,h){const a=angle(c),d=PAS/2-.018,s=new T.Shape(),x=c>13?CX:-CX;s.absarc(x,0,RE,-(a-d),-(a+d),true);s.absarc(x,0,RI,-(a+d),-(a-d),false);s.closePath();return new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:true,bevelThickness:.06,bevelSize:.06,bevelSegments:2,curveSegments:10}).rotateX(-Math.PI/2)}
  const FONDS={midi:[J,N],minuit:[N,P],quiz:[P,R],controle:[Gr,Bl],panne:[N,J]};
  const EMBLEME={quiz:x=>{x.font='900 210px Anybody,sans-serif';x.fillText('?',128,150)},controle:x=>{x.font='900 100px Anybody,sans-serif';x.fillText('10 %',128,138)},
    panne:x=>{x.beginPath();[[150,20],[70,150],[122,150],[100,240],[190,100],[134,100]].forEach(p=>x.lineTo(...p));x.fill()}};
  function etiquette(M,c,K,f){return M.image(320,128,(x,l,h)=>{x.fillStyle=f[2];x.textAlign='center';x.textBaseline='middle';x.font='800 37px "Bricolage Grotesque",sans-serif';const L=K.n.length>11&&K.n.includes(' ')?(i=>[K.n.slice(0,i),K.n.slice(i+1)])(K.n.lastIndexOf(' ')):[K.n];
      L.forEach((t,i)=>{const w=x.measureText(t).width;x.save();x.translate(l/2,h/2-(L.length-1)*19-19+i*36);x.scale(Math.min(1,300/w),1);x.fillText(t,0,0);x.restore()});x.font='900 38px Anybody,sans-serif';x.fillText(K.p,l/2,h/2+(L.length>1?46:26))})}
  function construire(three,racine,mat,M){T=three;MAT=new T.MeshLambertMaterial({vertexColors:true});LUEUR=new T.MeshBasicMaterial({vertexColors:true});
    M.scene.fog.near=95;M.scene.fog.far=260;
    const d=D={M,S:{},plats:[],anime:[],portrait:null,badges:{},cibles:[]};
    const sol=new T.Mesh(new T.CircleGeometry(90,48).rotateX(-Math.PI/2),d.sol=new T.MeshLambertMaterial({color:P}));sol.position.y=-.35;sol.receiveShadow=true;racine.add(sol);
    /* l'herbe sous chaque boucle, le disque du soleil et celui de la lune, avec leur visage */
    const visages=[['M',J,-CX],['N','#8fbcd3',CX]].map(([q,c,x],i)=>{
      const rond=new T.Mesh(new T.CylinderGeometry(RE+.7,RE+.9,.3,72),mat(i?'#2f6296':'#f6d27e'));rond.position.set(x,-.2,0);rond.receiveShadow=true;racine.add(rond);
      const a=atelier();a.cyl(c,5,5.1,.5,0,.2,0,0,0,0,56);if(!i)for(let k=0;k<16;k++){const u=k*TAU/16;a.pose(new T.ConeGeometry(.95,1.7,3),R,6.1*Math.cos(u),.02,6.1*Math.sin(u),0,-u,-Math.PI/2,.22,1,1)}else for(let k=0;k<11;k++){const u=k*TAU/11+.3;a.pose(new T.OctahedronGeometry(.42),P,6.2*Math.cos(u),.25,6.2*Math.sin(u),0,u,0,1,.5,1)}
      const g=new T.Group();g.position.x=x;const corps=a.fini(d['mat'+i]=new T.MeshLambertMaterial({vertexColors:true}));g.add(corps);
      const v=aplat(decalque(`<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 200 200" color="#1c1b22" fill="#1c1b22"><style>.ouvre{display:none}</style>${VISAGE[q]}</svg>`,512,512),7.6,7.6);v.position.y=.47;g.add(v);d.plats.push([v,null]);racine.add(g);return g});
    /* les cases */
    FOIRE.CASES.forEach((K,c)=>{if(!c)return;const f=K.t==='stand'?FOIRE.FAM[K.f]:[K.n,...FONDS[K.t]],o=new T.Mesh(quartier(c,.34),mat(f[1]));o.castShadow=o.receiveShadow=true;o.userData.nom=c;racine.add(o);
      if(K.t==='stand'){const e=aplat(etiquette(M,c,K,f),3.2,1.28),p=polaire(c,8.5);e.position.set(p.x,.42,p.z);racine.add(e);d.plats.push([e,c])}
      else{const p=polaire(c,10.2),svg=K.t==='midi'||K.t==='minuit',tx=svg?decalque(`<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 200 200" color="#1c1b22" fill="#1c1b22"><style>.ouvre{display:none}</style><circle cx="100" cy="100" r="98" fill="${K.t==='midi'?R:'#b5d6dc'}"/>${K.t==='midi'?'<circle cx="100" cy="100" r="84" fill="#f6d27e"/>':''}${VISAGE[K.t==='midi'?'M':'N']}</svg>`,256,256):M.image(256,256,x=>{x.fillStyle=f[2];x.textAlign='center';x.textBaseline='middle';EMBLEME[K.t](x)});
        const e=aplat(tx,2.9,2.9);e.position.set(p.x,.42,p.z);racine.add(e);d.plats.push([e,null])}});
    /* la grande place : un damier rond, et la caisse avec son horloge moitié soleil, moitié lune */
    {const a=atelier();a.cyl(P,4.7,4.8,.4,0,.14,0,0,0,0,48);a.cyl(R,4.3,4.3,.06,0,.35,0,0,0,0,48);a.cyl(P,3.7,3.7,.06,0,.37,0,0,0,0,48);for(let k=0;k<12;k++){const u=k*TAU/12;a.cyl(k%2?J:B,.34,.34,.06,4*Math.cos(u),.38,4*Math.sin(u),0,0,0,16)}
      const o=a.fini();o.userData.nom=0;racine.add(o);
      const e=aplat(M.image(512,300,(x,l,h)=>{x.fillStyle=N;x.textAlign='center';x.textBaseline='middle';x.font='900 92px Anybody,sans-serif';x.fillText('Faites vos',l/2,h/2-42,l-20);x.fillText('stands',l/2,h/2+44,l-20)}),5.4,3.16);e.position.y=.42;racine.add(e);d.plats.push([e,null]);const g=new T.Group(),k=atelier();k.boite(B,2.2,1.9,1.5,0,1.3,0);k.boite(P,1.5,.85,.1,0,1.6,.75);k.boite(N,1.2,.6,.12,0,1.65,.76);k.boite(J,2.4,.16,1.8,0,1.12,.12);k.auvent(R,Bl,2.6,1.1,0,2.55,.45);k.boite(P,1.9,.25,1.3,0,2.4,-.1);k.cyl(N,.95,.95,.3,0,3.5,0,Math.PI/2,0,0,28);g.add(k.fini());
      const h=atelier();h.pose(new T.CylinderGeometry(.8,.8,.34,28,1,false,0,Math.PI),J,0,0,0,Math.PI/2);h.pose(new T.CylinderGeometry(.8,.8,.34,28,1,false,Math.PI,Math.PI),C,0,0,0,Math.PI/2);h.barre(N,[0,0,.2],[0,.6,.2],.05);h.barre(N,[0,0,.2],[.4,0,.2],.05);d.horloge=h.fini();d.horloge.position.set(0,3.5,.02);g.add(d.horloge);g.position.set(0,.3,-2.9);d.caisse=g;racine.add(g)}
    /* autour : des arbres en carton et des guirlandes de fanions */
    {const a=atelier();let g=7;const al=()=>(g=g*16807%2147483647)/2147483647;for(let i=0;i<74;i++){const u=al()*TAU,m=i%2?1:-1,r=RE+2.4+al()*9,x=m*CX+r*Math.cos(u),z=r*Math.sin(u);if(Math.hypot(x+m*CX,z)<RE+1.8||Math.abs(z)>19||Math.abs(x)<2&&z>0)continue;const h=1.1+al()*1.3;a.cyl(Bo,.13,.16,.8,x,0,z,0,0,0,6);if(al()<.6){a.cone(V,.85*h*.7,h*1.5,x,.3+h*.8,z,9);a.cone('#2b8f6d',.62*h*.7,h*1.1,x,.5+h*1.4,z,9)}else a.boule(al()<.5?Vc:V,h*.62,x,.4+h*.62,z)}racine.add(a.fini())}
    for(const c of FOIRE.STANDS){const g=new T.Group(),p=socle(c);g.position.set(p.x,.36,p.z);g.userData.nom=c;racine.add(g);d.S[c]={g,k:''};terrain(c)}
    for(let i=0;i<2;i++){const o=new T.Mesh(new T.TorusGeometry(1.9,.16,8,40).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:i?C:J}));o.visible=false;racine.add(o);d.cibles.push(o)}
    orienter(0)}
  /* un terrain à vendre : une pancarte à la couleur de la famille */
  function terrain(c){const s=D.S[c],K=FOIRE.CASES[c],f=FOIRE.FAM[K.f];vider(s);const a=atelier();a.cyl('#d9c49a',1.55,1.6,.08,0,.04,0,0,0,0,24);a.cyl(Bo,.08,.08,1.5,0,.75,0,0,0,0,6);a.boite(Bl,1.8,.95,.1,0,1.55,.02);const o=a.fini();s.g.add(o);
    const t=new T.Mesh(new T.PlaneGeometry(1.7,.85),new T.MeshLambertMaterial({map:D.M.image(170,85,(x,l,h)=>{x.fillStyle=f[1];x.fillRect(0,0,l,h);x.fillStyle=f[2];x.textAlign='center';x.textBaseline='middle';x.font='900 46px Anybody,sans-serif';x.fillText(K.p,l/2,h/2+3)})}));t.position.set(0,1.55,.08);s.g.add(t)}
  function vider(s){while(s.g.children.length){const o=s.g.children[0];s.g.remove(o);o.traverse(x=>{if(x.geometry)x.geometry.dispose();if(x.material&&x.material!==MAT&&x.material!==LUEUR&&x.material.map&&!x.userData.garde){x.material.map.dispose();x.material.dispose()}})}s.anime=null}
  /* le propriétaire et ses ampoules, sur une bulle au-dessus du stand */
  function bulle(p,l,max){const o=encre(p),pts=[0,1,2].map(i=>`<circle cx="${72+i*56}" cy="222" r="21" fill="${i<l?'#ffd95a':'#1c1b22'}" stroke="#1c1b22" stroke-width="8"/>${i<l?`<circle cx="${66+i*56}" cy="215" r="6" fill="#fffaf0"/>`:''}`).join('');
    const svg=`<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="256" height="256" viewBox="0 0 256 256"><circle cx="128" cy="100" r="98" fill="${o.p}"/><circle cx="128" cy="100" r="98" fill="none" stroke="#fffaf0" stroke-width="8"/><clipPath id="r"><circle cx="128" cy="100" r="86"/></clipPath><circle cx="128" cy="100" r="86" fill="#f2e6cd"/><g clip-path="url(#r)"><svg x="34" y="14" width="188" height="188" viewBox="-22 -58 290 290">${dessin(p,1)}</svg></g>${pts}</svg>`;
    const m=new T.Sprite(new T.SpriteMaterial({map:decalque(svg,256,256)}));m.scale.set(2.1,2.1,1);m.userData.fantome=true;return m}
  /* la hauteur de chaque modèle, pour poser la bulle juste au-dessus */
  const HAUT={};const hauteur=(m,o)=>HAUT[m]=HAUT[m]||new T.Box3().setFromObject(o).max.y;
  function eclairer(g,off){g.traverse(o=>{if(o.isMesh&&(o.material===MAT||o.material===LUEUR||o.userData.eteint)){if(off){o.userData.vrai=o.userData.vrai||o.material;o.material=D.nuitMat=D.nuitMat||new T.MeshLambertMaterial({vertexColors:true,color:'#4a4d5c'});o.userData.eteint=true}}})}
  function batir(c,s,p,l,neuf){const e=D.S[c];vider(e);const o=encre(p),b=new T.Mesh(new T.CylinderGeometry(1.95,2.05,.16,36),D.M.mat(o.p));b.receiveShadow=true;b.position.y=.06;e.g.add(b);
    const m=STAND[FOIRE.CASES[c].m]();hauteur(FOIRE.CASES[c].m,m);m.scale.setScalar(ECH);m.position.y=.14;e.g.add(m);e.anime=s.off?null:m.userData.anime;if(e.anime)e.anime(c);
    /* les ampoules : une guirlande allumée par niveau */
    if(l&&!s.off){const a=atelier();for(let k=0;k<l*9;k++){const u=k*TAU/(l*9);a.boule('#ffd95a',.13,1.98*Math.cos(u),.2,1.98*Math.sin(u))}e.g.add(a.fini(LUEUR))}
    if(s.off)eclairer(m,true);const h=bulle(p,l);h.position.y=.14+hauteur(FOIRE.CASES[c].m,m)*ECH+1.1;e.g.add(h);
    if(neuf)D.M.anime(700,k=>{const z=k<1?1+Math.sin(k*Math.PI*2.5)*.22*(1-k):1;m.scale.set(ECH*z*Math.min(1,k*1.6+.05),ECH*(2-z)*Math.min(1,k*1.6+.05),ECH*z*Math.min(1,k*1.6+.05))},{facile:x=>x});
    face(e.g)}
  const face=g=>{g.rotation.y=D.portrait?Math.PI/2:0};
  /* tout ce qui se lit se tourne vers la caméra, à l'horizontale ou à la verticale */
  function orienter(por){if(D.portrait===por)return;D.portrait=por;const az=por?Math.PI/2:0;D.plats.forEach(([o,c])=>{let r=az;if(c){/* le nom suit le bord de sa case, toujours à l'endroit */const a=angle(c);r=Math.PI/2-a;let e=(r-az)%TAU;if(e>Math.PI)e-=TAU;if(e<-Math.PI)e+=TAU;if(Math.abs(e)>Math.PI/2+.01)r+=Math.PI}o.rotation.y=r});for(const c in D.S)face(D.S[c].g);D.caisse.rotation.y=az;const q=por?{x:-2.9,z:0}:{x:0,z:-2.9};D.caisse.position.set(q.x,.3,q.z)}
  /* met les stands à jour d'après l'état de la partie */
  function montrer(v,joueur){const g=v.g;for(const c of FOIRE.STANDS){const s=g.S[c],e=D.S[c],p=s&&joueur(s.p),l=s?FOIRE.niveau(g,c):0,k=s&&p?[s.p,l,!!s.off,JSON.stringify(p.av)].join():'';if(k===e.k)continue;const neuf=!!D.vu&&(!e.k||e.p!==s?.p||l>e.l);e.k=k;e.p=s&&s.p;e.l=l;if(k)batir(+c,s,p,l,neuf);else terrain(+c);D.M.reveiller(400)}D.vu=true}
  const cibler=L=>{D.cibles.forEach((o,i)=>{const c=L[i];o.visible=c!=null;if(c!=null){const p=pas(c);o.position.set(p.x,.6,p.z)}});P3D.reveiller(300)};
  function image(t,dt,M){const L=M.lumiere;D.sol.color.set(L.sol);
    /* la vue en hauteur montre le huit debout */
    orienter(Math.abs(M.v.az)>45?1:0);
    for(const c in D.S){const e=D.S[c];if(e.anime)e.anime(t+c*1.7)}
    D.horloge.rotation.z=(D.horloge.rotation.z*.94)+(D.nuit?Math.PI:0)*.06;
    D.cibles.forEach((o,i)=>{if(o.visible)o.scale.setScalar(1+Math.sin(t*5+i)*.08)});return true}
  /* le côté qui rapporte double brille, l'autre pâlit */
  function heure(nuit,final){D.nuit=nuit;[0,1].forEach(i=>D['mat'+i].color.set(final||i===(nuit?1:0)?'#ffffff':'#b4b8c2'))}
  return{CX,RI,RE,RP,PAS,angle,pas,socle,polaire,construire,image,montrer,cibler,heure,BOITE:{x:[-23.7,23.7],z:[-12.8,12.8],h:2.5}}
})();
