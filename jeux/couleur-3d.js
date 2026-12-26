/* ====== Le quartier des imprimeurs ====== le plateau de « Haut en couleur » en 3D, posé sur la base commune P3D (plateau3d.js).
   QUARTIER.suivre(v) est appelé après chaque affichage : il regarde où en est la partie et joue ce qui manque (dés, trajet, encre gagnée…). */
const QUARTIER=(()=>{
  const PAS=1.5,H0=.16,ENCRE='#1c1b22',PAPIER='#fffaf0',CR='#f2e6cd';
  const ou=k=>{const{c,r}=PLAN.C[k];return[(c-4)*PAS,H0,(r-3)*PAS]},xz=(c,r)=>[(c-4)*PAS,(r-3)*PAS];
  const formes=s=>[...s.matchAll(/ d="([^"]+)"/g)].map(m=>new Path2D(m[1]));
  /* les autres cases : une étoile, Midi et Minuit, le tramway, la presse */
  const SIGNE={
    '?':'<path d="M50 6L62 36 94 38 69 58 78 90 50 72 22 90 31 58 6 38 38 36Z"/>',
    M:'<path d="M50 8A42 42 0 1 0 50 92Z"/>',
    T:'<path d="M20 14H80V70H20ZM30 26V46H46V26ZM54 26V46H70V26ZM26 76H40V90H26ZM60 76H74V90H60Z" fill-rule="evenodd"/>',
    P:'<path d="M12 12H88V34H12ZM30 42H70V92H30ZM38 52V60H62V52ZM38 68V76H62V68Z" fill-rule="evenodd"/>'};
  const FOND={'?':PAPIER,M:'#f3b32a',T:'#5c93c4',P:ENCRE},genre=k=>{const t=PLAN.C[k].k;return t[0]==='A'?+t[1]:/\d/.test(t)?+t:t};
  let M=null,fait='',X={},jeton=0;

  function construire(T,s,mat,m){
    const boite=(l,h,p,c,x,y,z,o={})=>{const b=new T.Mesh(new T.BoxGeometry(l,h,p),mat(c));b.position.set(x,y+h/2,z);b.castShadow=!o.plat;b.receiveShadow=true;(o.dans||s).add(b);return b},
      tube=(r1,r2,h,c,x,y,z,o={})=>{const b=new T.Mesh(new T.CylinderGeometry(r1,r2,h,o.n||24),mat(c));b.position.set(x,y+h/2,z);b.castShadow=!o.plat;b.receiveShadow=true;(o.dans||s).add(b);return b},
      boule=(r,c,x,y,z,o={})=>{const b=new T.Mesh(new T.SphereGeometry(r,20,14,0,Math.PI*2,0,o.demi?Math.PI/2:Math.PI),mat(c));b.position.set(x,y,z);b.castShadow=true;(o.dans||s).add(b);return b},
      groupe=(x,z,vif)=>{const g=new T.Group();g.position.set(x,0,z);if(vif)g.userData.vif=1;s.add(g);return g},
      lampe=mat('#fff3c4',{emissive:'#ffcf6b',emissiveIntensity:.15});
    X={lampe,tours:[],flottent:[],cases:{},T};

    /* le socle : une grande feuille épaisse, bordée d'encre */
    boite(17.4,.34,12.6,ENCRE,0,-.5,-.35);boite(17,.3,12.2,CR,0,-.3,-.35);
    /* les rues */
    const rue=(c1,r1,c2,r2)=>{const[x1,z1]=xz(c1,r1),[x2,z2]=xz(c2,r2);boite(x2-x1+1.42,.07,z2-z1+1.42,'#cdbd9b',(x1+x2)/2,0,(z1+z2)/2,{plat:1})};
    rue(0,0,8,0);rue(0,3,8,3);rue(0,6,8,6);rue(0,0,0,6);rue(8,0,8,6);rue(3,0,3,3);rue(5,3,5,6);
    /* les quatre pâtés de maisons */
    const pate=(c1,c2,r1,r2,c)=>{const[x1,z1]=xz(c1,r1),[x2,z2]=xz(c2,r2);boite(x2-x1+1.3,.13,z2-z1+1.3,c,(x1+x2)/2,0,(z1+z2)/2)};
    pate(1,2,1,2,'#bcd9c0');pate(4,7,1,2,'#f6d27e');pate(1,4,4,5,'#b5d6dc');pate(6,7,4,5,'#bcd9c0');

    /* ---------- les cases ---------- */
    const dessus=(g,at)=>m.image(256,256,(x,l)=>{const fam=typeof g==='number'?FAMILLES[g]:null,fond=fam?fam.c:FOND[g],enc=fam?fam.t:g==='P'?'#f3b32a':ENCRE;
      x.fillStyle=fond;x.fillRect(0,0,l,l);if(g==='M'){x.fillStyle='#24406b';x.beginPath();x.moveTo(l,0);x.lineTo(l,l);x.lineTo(0,l);x.fill()}
      if(at){x.strokeStyle=PAPIER;x.lineWidth=20;x.strokeRect(16,16,l-32,l-32)}
      const t=at?1.45:1.62;x.translate(l/2-50*t,l/2-50*t);x.scale(t,t);x.fillStyle=enc;
      if(g==='M'){x.fillStyle='#e4472b';x.beginPath();x.arc(28,34,22,0,7);x.fill();x.fillStyle=CR;x.beginPath();x.arc(74,68,22,0,7);x.fill();x.fillStyle='#24406b';x.beginPath();x.arc(83,61,18,0,7);x.fill()}
      else if(g==='?'){x.fill(formes(SIGNE[g])[0]);[...FAMILLES].forEach((f,i)=>{const a=i*Math.PI/3-Math.PI/2;x.fillStyle=f.c;x.beginPath();x.arc(50+Math.cos(a)*15,52+Math.sin(a)*15,6.5,0,7);x.fill()})}
      else formes(fam?PICTOS[g]:SIGNE[g]).forEach(p=>x.fill(p,'evenodd'))});
    const T0={},fonce=c=>'#'+new T.Color(c).multiplyScalar(.72).getHexString();
    for(const k of PLAN.L){const g=genre(k),at=PLAN.C[k].k[0]==='A',P=g==='P',n=P?1.5:at?1.42:1.18,h=P?.2:at?.2:H0-.02,[x,,z]=ou(k),cle=g+(at?'a':''),fam=typeof g==='number'?FAMILLES[g].c:FOND[g];
      const cote=mat(fonce(fam)),haut=new T.MeshLambertMaterial({map:T0[cle]=T0[cle]||dessus(g,at)});
      const c=new T.Mesh(new T.BoxGeometry(n,h,n),[cote,cote,haut,cote,cote,cote]);c.position.set(x,.03+h/2,z);c.receiveShadow=c.castShadow=true;c.userData.nom=k;s.add(c);X.cases[k]={o:c,y:c.position.y,m:haut}}

    /* ---------- les six ateliers ---------- chacun dans son encre, avec son enseigne */
    const enseigne=(i,x,y,z,t,o)=>{const e=new T.Mesh(new T.BoxGeometry(t,t,.1),[0,0,0,0,1,0].map(f=>f?new T.MeshLambertMaterial({map:m.image(160,160,(q,l)=>{q.fillStyle=PAPIER;q.fillRect(0,0,l,l);q.translate(20,20);q.scale(1.2,1.2);q.fillStyle=i===3||i===4||i===5?ENCRE:FAMILLES[i].c;formes(PICTOS[i]).forEach(p=>q.fill(p,'evenodd'))})}):mat(PAPIER)));e.position.set(x,y,z);e.castShadow=true;o.add(e)},
      fen=(x,y,z,l,h,o)=>{const f=new T.Mesh(new T.BoxGeometry(l,h,.06),lampe);f.position.set(x,y,z);o.add(f)};
    {/* Ailleurs : l'agence de voyages, un globe sur le toit et une montgolfière */
      const g=groupe(-6,-6.1),c=FAMILLES[0].c;boite(2.2,1.1,1,c,0,0,0,{dans:g});boite(2.4,.14,1.2,PAPIER,0,1.1,0,{dans:g});fen(-.72,.55,.52,.4,.5,g);fen(.72,.55,.52,.4,.5,g);enseigne(0,0,.62,.55,.66,g);
      tube(.12,.2,.2,ENCRE,0,1.24,0,{dans:g});const gl=new T.Group();gl.userData.vif=1;gl.position.set(0,1.86,0);gl.rotation.z=.4;g.add(gl);boule(.44,'#1d4e89',0,0,0,{dans:gl});for(const[a,b,r]of [[.3,.5,.2],[2.2,.1,.24],[4,-.5,.2],[3.2,.8,.16],[5.4,.3,.17]]){const t=boule(r,'#1f7a5c',Math.cos(a)*Math.cos(b)*.32,Math.sin(b)*.32,Math.sin(a)*Math.cos(b)*.32,{dans:gl})}X.tours.push([gl,'y',.5]);
      const mg=groupe(-7.6,-3.4,1);boule(.62,c,0,1.5,0,{dans:mg}).scale.y=1.12;tube(.42,.16,.42,'#f3b32a',0,.72,0,{dans:mg});boite(.26,.2,.26,'#8a5636',0,.38,0,{dans:mg});X.flottent.push([mg,1.1,.18,.7])}
    {/* Autrefois : un temple */
      const g=groupe(1.5,-6.1),c=FAMILLES[1].c;boite(2.4,.16,1.3,PAPIER,0,0,0,{dans:g});boite(2.2,.12,1.15,CR,0,.16,0,{dans:g});boite(1.6,.92,.6,c,0,.28,-.12,{dans:g});for(const x of [-.9,-.45,.45,.9])tube(.11,.13,.92,PAPIER,x,.28,.38,{dans:g,n:12});boite(2.3,.16,1.2,PAPIER,0,1.2,0,{dans:g});
      const f=new T.Shape();f.moveTo(-1.2,0);f.lineTo(0,.6);f.lineTo(1.2,0);const t=new T.Mesh(new T.ExtrudeGeometry(f,{depth:1.1,bevelEnabled:false}),mat(c));t.position.set(0,1.36,-.55);t.castShadow=true;g.add(t);enseigne(1,0,.72,.34,.62,g)}
    {/* À l'écran : un cinéma, sa grande toile et sa bobine */
      const g=groupe(7.7,-3.1);g.rotation.y=-Math.PI/2;const c=FAMILLES[2].c;boite(2.1,1.35,.9,c,0,0,0,{dans:g});boite(2.3,.34,.36,PAPIER,0,.72,.52,{dans:g});for(let i=0;i<7;i++){const b=boule(.055,'#f3b32a',-.96+i*.32,.7,.7,{dans:g});b.material=lampe}fen(-.5,.34,.47,.5,.5,g);fen(.5,.34,.47,.5,.5,g);enseigne(2,0,1.74,.3,.76,g);
      const b=new T.Group();b.userData.vif=1;b.position.set(.62,1.72,-.1);g.add(b);const d=tube(.42,.42,.12,ENCRE,0,-.06,0,{dans:b});for(let i=0;i<5;i++){tube(.1,.1,.14,CR,Math.cos(i*1.257)*.24,-.07,Math.sin(i*1.257)*.24,{dans:b,n:12})}b.rotation.x=Math.PI/2;X.tours.push([b,'y',.8])}
    {/* Sur scène : un petit théâtre, rideaux ouverts */
      const[x,z]=xz(6.15,5),g=groupe(x,z),c=FAMILLES[3].c;g.rotation.y=-.75;boite(1.5,.2,1.1,'#b93620',0,.13,0,{dans:g});boite(1.5,1.15,.16,c,0,.13,-.5,{dans:g});for(const k of [-1,1]){boite(.24,1.15,.9,c,k*.72,.13,-.1,{dans:g});for(let i=0;i<3;i++)tube(.08,.1,.86,'#e4472b',k*(.56-i*.12),.33,.22,{dans:g,n:10})}boite(1.7,.24,1.1,'#e4472b',0,1.22,-.02,{dans:g});enseigne(3,0,1.62,.3,.6,g)}
    {/* Terre et ciel : un observatoire */
      const g=groupe(7.75,2.95),c=FAMILLES[4].c;g.rotation.y=-Math.PI/2;tube(.86,.9,.8,c,0,0,0,{dans:g});tube(.95,.95,.1,PAPIER,0,.8,0,{dans:g});const d=new T.Group();d.userData.vif=1;d.position.y=.9;g.add(d);boule(.82,PAPIER,0,0,0,{dans:d,demi:1});boite(.26,.76,.5,ENCRE,0,.1,.5,{dans:d});const l=tube(.13,.17,1,'#e4472b',0,.2,.62,{dans:d});l.rotation.x=.9;X.tours.push([d,'y',.16]);enseigne(4,0,.46,.92,.56,g)}
    {/* Bon vivant : un café, son store rayé et sa terrasse */
      const g=groupe(-7.7,1.5);g.rotation.y=Math.PI/2;const c=FAMILLES[5].c;boite(2.1,1.15,.9,c,0,0,0,{dans:g});boite(2.24,.12,1,PAPIER,0,1.15,0,{dans:g});for(let i=0;i<8;i++){const b=boite(.265,.06,.56,i%2?PAPIER:'#e4472b',-.927+i*.265,.76,.66,{dans:g});b.rotation.x=.42}fen(-.55,.36,.47,.62,.44,g);fen(.55,.36,.47,.62,.44,g);enseigne(5,0,1.62,.1,.66,g);tube(.05,.05,.5,ENCRE,-.62,1.27,-.1,{dans:g,n:8})}

    /* ---------- la presse ---------- deux flasques, trois cylindres qui tournent, et le papier qui passe */
    {const g=groupe(.4,-2.2);const N='#2b2a33';for(const k of [-1,1]){boite(.2,1.5,1.5,N,k*1.35,.13,0,{dans:g});const r=tube(.34,.34,.14,'#e4472b',k*1.5,.98,.1,{dans:g});r.rotation.z=Math.PI/2}
      boite(2.9,.2,1.7,ENCRE,0,.13,0,{dans:g});boite(2.9,.14,.5,'#f3b32a',0,1.56,-.2,{dans:g});
      [['#e4472b',.36,.92,.3],['#1d4e89',.36,.98,-.42],[PAPIER,.26,.46,.02]].forEach(([c,r,y,z],i)=>{const o=new T.Group();o.userData.vif=1;o.position.set(0,y+.13,z);g.add(o);const q=tube(r,r,2.46,c,0,-1.23,0,{dans:o});const l=boite(.1,2.3,.1,i===2?ENCRE:PAPIER,r-.02,-1.15,0,{dans:o});o.rotation.z=Math.PI/2;X.tours.push([o,'x',i%2?-1.4:1.4]);(X.rouleaux=X.rouleaux||[]).push(X.tours[X.tours.length-1])});
      const p=boite(1.9,.03,1.3,PAPIER,0,.62,.98,{dans:g});p.rotation.x=.42;for(let i=0;i<4;i++)boite(1.1,.05,.8,i%2?CR:PAPIER,2.35+i*.03,.13+i*.05,.3,{dans:g});
      X.presse=g}
    /* ---------- le décor ---------- */
    const arbre=(x,z,t,c)=>{tube(.06*t,.08*t,.4*t,'#8a5636',x,.12,z,{n:8});const a=tube(0,.42*t,.95*t,c,x,.42*t,z,{n:9})},rond=(x,z,t,c)=>{tube(.05*t,.07*t,.5*t,'#8a5636',x,.12,z,{n:8});boule(.36*t,c,x,.85*t,z)};
    /* le square */{const[x,z]=xz(1.5,1.5);tube(.72,.76,.16,PAPIER,x,.13,z);tube(.6,.6,.03,'#5c93c4',x,.28,z,{plat:1});tube(.09,.13,.5,PAPIER,x,.2,z,{n:12});boule(.16,'#f3b32a',x,.78,z)}
    arbre(-5.2,-3.3,1,'#1f7a5c');arbre(-2.65,-3.25,1.15,'#17614a');rond(-5.1,-1.25,1,'#1f7a5c');rond(-2.75,-1.2,.9,'#e4472b');arbre(-3.9,-3.55,.75,'#1f7a5c');
    /* la colonne d'affiches */{const[x,z]=xz(6.5,1.35);tube(.44,.5,.16,ENCRE,x,.13,z);const c=new T.Mesh(new T.CylinderGeometry(.38,.38,1.25,28,1,true),new T.MeshLambertMaterial({map:m.image(512,256,(q,l,h)=>{const C=['#e4472b','#f2e6cd','#1d4e89','#f3b32a'];C.forEach((c,i)=>{q.fillStyle=c;q.fillRect(i*l/4,0,l/4,h);q.fillStyle=C[(i+2)%4];q.beginPath();q.arc((i+.5)*l/4,h*.36,40,0,7);q.fill();q.fillStyle=i%2?ENCRE:CR;q.font='900 34px Anybody,sans-serif';q.textAlign='center';q.fillText(['MIDI','BAL','NUIT','JOUR'][i],(i+.5)*l/4,h*.8)})})}));c.position.set(x,.91,z);c.castShadow=true;s.add(c);tube(.5,.44,.1,'#1f7a5c',x,1.52,z);boule(.36,'#1f7a5c',x,1.6,z,{demi:1})}
    arbre(5.05,-1.25,.8,'#1f7a5c');rond(2.6,-3.35,.8,'#1f7a5c');rond(5.1,-3.3,.9,'#e4472b');
    /* les barils d'encre */[[3.05,-1.25,0],[3.5,-1.1,2],[3.25,-1.62,4]].forEach(([x,z,i])=>{tube(.2,.2,.44,FAMILLES[i].c,x,.13,z,{n:16});tube(.21,.21,.05,ENCRE,x,.3,z,{n:16})});
    rond(4.95,1.35,.9,'#1f7a5c');arbre(4.75,3.35,.9,'#17614a');rond(3.05,1.3,.8,'#e4472b');
    /* la piste des dés */{const[x,z]=xz(2.5,4.5);boite(5.5,.1,2.45,'#1d4e89',x,.13,z,{plat:1});for(const k of [-1,1]){boite(5.7,.2,.12,PAPIER,x,.13,z+k*1.27);boite(.12,.2,2.6,PAPIER,x+k*2.8,.13,z)}X.piste=[x,.23,z]}
    /* les réverbères */for(const[c,r]of [[1.05,.55],[6.95,.55],[2.42,3.52],[5.6,2.45],[.5,6.62],[7.5,6.62]]){const[x,z]=xz(c,r);tube(.035,.05,.95,ENCRE,x,0,z,{n:8});const b=boule(.12,'#fff3c4',x,1.02,z);b.material=lampe;b.castShadow=false}
    /* des affiches qui sèchent sur un fil, au fond */{const g=groupe(-2.2,-6.1);for(const x of [-2.1,2.1])tube(.05,.06,1.7,ENCRE,x,0,0,{dans:g,n:8});boite(4.2,.03,.03,ENCRE,0,1.62,0,{dans:g});['#f3b32a','#1d4e89','#f2b49c','#1f7a5c','#e4472b'].forEach((c,i)=>{const a=new T.Group();a.userData.vif=1;a.position.set(-1.6+i*.8,1.62,0);g.add(a);const f=boite(.6,.82,.03,c,0,-.84,0,{dans:a});const d=tube(.17,.17,.02,i%2?'#f3b32a':PAPIER,0,0,0,{dans:a});d.rotation.x=Math.PI/2;d.position.set(0,-.42,.03);X.linge=(X.linge||[]);X.linge.push([a,i])})}
    /* Midi et Minuit, en carton, veillent sur le quartier */
    const astre=(q,c,x)=>{const g=groupe(x,-6.35,1),t=m.image(300,300,(z,l)=>{z.fillStyle=c;z.beginPath();z.arc(150,150,148,0,7);z.fill()});const f=new T.Mesh(new T.CylinderGeometry(.92,.92,.12,40),[mat(PAPIER),new T.MeshLambertMaterial({map:t}),mat(PAPIER)]);f.rotation.set(Math.PI/2,Math.PI/2,0,'YXZ');f.rotation.set(Math.PI/2,0,0);f.castShadow=true;g.add(f);
      const im=new Image();im.onload=()=>{const k=document.createElement('canvas');k.width=k.height=300;const y=k.getContext('2d');y.fillStyle=c;y.fillRect(0,0,300,300);y.drawImage(im,0,0,300,300);const u=new T.CanvasTexture(k);u.colorSpace=T.SRGBColorSpace;const p=new T.Mesh(new T.CircleGeometry(.9,40),new T.MeshLambertMaterial({map:u}));p.position.z=.07;g.add(p);m.reveiller(300)};
      im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="-6 -6 212 212" color="${ENCRE}" fill="${ENCRE}">${VISAGE[q].replace(/<path class="ouvre"[^>]*>/,'')}</svg>`);tube(.05,.05,1.5,ENCRE,0,-1.9,-.02,{dans:g,n:8});X.flottent.push([g,2,.07,1.3+x*.01]);return g};
    X.midi=astre('M','#f3b32a',4.35);X.minuit=astre('N','#b5d6dc',6.5);
    /* le tramway, garé à son terminus */
    {const g=groupe(0,0,1);X.tram=g;const c='#e4472b';boite(1.25,.5,.62,c,0,.14,0,{dans:g});boite(1.25,.3,.6,PAPIER,0,.64,0,{dans:g});boite(1.35,.1,.7,c,0,.94,0,{dans:g});for(const x of [-.42,0,.42])for(const z of [-.31,.31]){const f=new T.Mesh(new T.BoxGeometry(.28,.22,.03),lampe);f.position.set(x,.8,z);g.add(f)}for(const x of [-.38,.38])boite(.24,.16,.66,ENCRE,x,.02,0,{dans:g});tube(.03,.03,.3,ENCRE,0,1.04,0,{dans:g,n:6});garer()}
    /* les repères des cases où l'on peut aller */
    X.fleche=new T.Group();{const o=mat(ENCRE);const b=new T.Mesh(new T.SphereGeometry(.19,18,14),o),c=new T.Mesh(new T.ConeGeometry(.165,.36,18),o),l=new T.Mesh(new T.SphereGeometry(.05,8,6),mat(PAPIER));b.position.y=.34;c.position.y=.6;l.position.set(-.09,.38,.15);b.castShadow=true;X.fleche.add(b,c,l)}
    X.anneau=new T.Mesh(new T.RingGeometry(.62,.78,4,1,Math.PI/4),new T.MeshBasicMaterial({color:'#fffaf0',side:T.DoubleSide}));X.anneau.rotation.x=-Math.PI/2;
    m.fondre();
    X.reperes=[];X.gouttes=[]}
  function garer(){X.tram.position.set(-7.55,0,4.5);X.tram.rotation.y=Math.PI/2}

  function image(t,dt){
    for(const[o,a,v]of X.tours)o.rotation[a]+=v*dt*(X.vite&&X.rouleaux.some(r=>r[0]===o)?6:1);
    for(const[o,y,h,v]of X.flottent)o.position.y=y+Math.sin(t*v)*h;
    X.linge.forEach(([a,i])=>a.rotation.x=Math.sin(t*1.3+i*.9)*.09);
    X.reperes.forEach(([f,o,k],i)=>{f.position.y=.22+Math.abs(Math.sin(t*3.2+i*.5))*.2;const c=X.cases[k];c.o.position.y=c.y+.1});
    X.gouttes=X.gouttes.filter(g=>{g.v.y-=9*dt;g.o.position.addScaledVector(g.v,dt);if(g.o.position.y<.12){g.o.position.y=.12;g.v.set(0,0,0);g.t-=dt;g.o.scale.set(g.s*1.9,g.s*.18,g.s*1.9);if(g.t<0){M.racine.remove(g.o);return false}}return true});
    return true}
  /* une giclée d'encre */
  function gicler(p,c,n=26){const T=X.T,G=X.goutte=X.goutte||new T.SphereGeometry(.13,8,6);for(let i=0;i<n;i++){const o=new T.Mesh(G,M.mat(c)),a=Math.random()*6.28,r=.8+Math.random()*2.1,s=.6+Math.random()*.9;o.position.set(p[0],p[1]+.7,p[2]);o.scale.setScalar(s);M.racine.add(o);X.gouttes.push({o,s,t:2.5+Math.random()*2,v:new T.Vector3(Math.cos(a)*r,3+Math.random()*2.6,Math.sin(a)*r)})}M.reveiller(6000)}
  function reperes(L){/* les cases hors de portée passent dans l'ombre */for(const k in X.cases)X.cases[k].m.color.set(L.length&&!L.includes(k)?'#8f8a80':'#ffffff');for(const[f,o,k]of X.reperes){M.racine.remove(f);M.racine.remove(o);X.cases[k].o.position.y=X.cases[k].y}X.reperes=L.map(k=>{const[x,y,z]=ou(k),f=X.fleche.clone(),o=X.anneau.clone();f.position.set(x,y,z);o.position.set(x,y+.14,z);o.scale.setScalar(PLAN.C[k].k[0]==='A'?1.22:1.04);M.racine.add(f,o);return[f,o,k]})}

  /* l'affiche du gagnant sort de la presse, face à la caméra */
  function affiche(v){const T=X.T,p=jp(v.g.w);X.feuille=new T.Group();const c=M.image(450,600,()=>{}),m=new T.Mesh(new T.PlaneGeometry(2.7,3.6),new T.MeshBasicMaterial({map:c,side:T.DoubleSide}));X.feuille.add(m);M.racine.add(X.feuille);
    imprimer(p,v.g.P[v.g.w].e,k=>{const x=c.image.getContext('2d');x.drawImage(k,0,0,450,600);c.needsUpdate=true;M.reveiller(300)});
    const f=k=>{const m=Math.min(1,k*1.7),r=Math.max(0,(k-.5)*2);X.feuille.position.set(.4,.8+m*1.1+r*.5,-1+m*.9+r*.7);X.feuille.scale.setScalar(.35+.65*Math.min(1,k*1.25));X.feuille.rotation.x=-1.2+Math.min(1,k*1.4)*.95;X.feuille.rotation.y=(1-k)*.5};return M.anime(3200,f,{avance:v.g.dur-(S.fin-Date.now())})}
  /* l'affiche d'un joueur en image : le dessin, puis le nom par-dessus (une police de la page n'entre pas dans une image) */
  function imprimer(p,e,ok){const c=document.createElement('canvas');c.width=900;c.height=1200;const x=c.getContext('2d'),im=new Image();im.onload=()=>{x.drawImage(im,0,0,900,1200);let t=150;x.textAlign='center';x.fillStyle=CR;do{x.font=`900 ${t}px Anybody,"Arial Black",sans-serif`;t-=6}while(x.measureText(p.name).width>800&&t>40);x.fillText(p.name,450,1130);ok(c)};
    im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(affichette(p,e,1).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="900" height="1200" '))}

  const def={boite:{x:[-8.7,8.7],z:[-6.3,5.4],h:1.1},vue:{az:0,el:50,portrait:{az:0,el:58}},construire,image,
    actif:k=>!!(S.view&&S.view.g&&S.view.g.ph==='chemin'&&S.view.g.s===S.view.moi&&S.view.g.R&&S.view.g.R.includes(k)),
    choisir:k=>{if(def.actif(k)){SFX.jouer('valide');envoyer({t:'case',v:k})}}};

  /* où regarder : tout le quartier, le pion qui joue, ou la presse */
  function cadrage(v,ms){const g=v.g,P=g.P[g.s],p=P&&ou(P.c);
    if(g.ph==='question'||g.ph==='reveal')return M.camera({cible:[p[0]*.94,.55,p[2]-.35],dist:9.5,az:p[0]>5?-24:p[0]<-5?24:-14,el:34},ms);
    if(g.ph==='presse')return M.camera({cible:[.3,.7,-1.6],dist:9,az:-16,el:32},ms);
    if(g.ph==='affiche')return M.camera({cible:[.4,1.75,-.6],dist:10.5,az:0,el:20},ms);
    if((g.ph==='marche'||g.ph==='trajet')&&g.de){const a=ou(g.de);return M.camera({cible:[(a[0]+p[0])/2*.85,.2,(a[2]+p[2])/2*.8],dist:15.5,az:0,el:46},ms)}
    /* au téléphone, le quartier entier serait minuscule : on s'approche de ce qui compte */
    if(M.l<M.h&&M.l<700&&p&&['lancer','des','chemin'].includes(g.ph)){const L=[P.c,...(g.ph==='chemin'?g.R:[])].map(ou);if(g.ph!=='chemin')L.push(ou('1,6'),ou('4,3'));const X=L.map(q=>q[0]),Z=L.map(q=>q[2]);return M.ensemble(ms,{x:[Math.min(...X)-1,Math.max(...X)+1],z:[Math.min(...Z)-1.6,Math.max(...Z)+1],h:.6})}
    return M.ensemble(ms,null)}

  async function suivre(v){
    const g=v.g;if(!$('.p3d')||!P3D.dispo)return;const j=++jeton;
    const m=await P3D.monter('couleur',def);if(!m||j!==jeton||!S.view||S.view.jeu!=='couleur'||!S.view.g)return;const premier=M!==m;M=m;
    const z=$('.p3d');if(!z)return;
    /* les bords cachés par les panneaux, mesurés sans leurs animations d'arrivée */
    const L=z.clientWidth,HT=z.clientHeight,b={g:0,d:0,h:v.ecran?6:50,b:0};
    for(const e of z.parentNode.querySelectorAll('[data-bord]')){if(!e.offsetWidth||z.parentNode.className.indexOf('fixe')>=0)continue;const k=e.dataset.bord==='b'?'b':e.offsetWidth>L*.6?'h':'g';
      b[k]=Math.max(b[k],k==='b'?e.offsetHeight+12:k==='h'?e.offsetTop+e.offsetHeight:e.offsetLeft+e.offsetWidth)}
    M.marges(b);
    const quand=[v.code,g.i,g.ph,g.nq].join('|'),neuf=quand!==fait||premier;fait=quand;
    const passe=g.dur&&S.fin?Math.max(0,g.dur-(S.fin-Date.now())):0,debut=premier&&passe>800,marche=neuf&&(g.ph==='marche'||g.ph==='trajet');
    M.pions(v.players.filter(p=>g.P[p.id]&&(p.on||p.partie)).map(p=>{const k=marche&&p.id===g.s?g.de:g.P[p.id].c;return{p,k,pos:ou(k)}}),{taille:.92});
    if(!neuf)return;
    M.ambiance(g.mode==='minuit'?'nuit':g.mode==='finale'?'soir':'jour',premier?0:1100);X.lampe.emissiveIntensity=g.mode==='minuit'?1.1:g.mode==='finale'?.7:.15;
    X.vite=g.mode==='finale';reperes(g.ph==='chemin'?g.R||[]:[]);
    if(X.feuille&&g.ph!=='affiche'){M.racine.remove(X.feuille);X.feuille=null}
    if(!['des','chemin'].includes(g.ph))M.sansDes();
    cadrage(v,premier?0:g.ph==='affiche'?1600:1000);
    const pose={pos:X.piste,taille:.8,ecart:1.5,couleurs:[['#fffaf0','#1c1b22'],['#e4472b','#fffaf0']]};
    if(g.ph==='des')M.des(g.d,Object.assign({ms:2000,avance:passe,surRebond:n=>SFX.jouer(n%2?'tac':'tic')},pose));
    if(g.ph==='chemin'&&!M.D)M.des(g.d,Object.assign({ms:0},pose));
    if(g.ph==='marche')M.deplacer(g.s,g.ch.map(k=>({k,pos:ou(k)})),{pas:380,avance:passe,saut:.55,surCase:i=>SFX.jouer(i===g.ch.length-1?'valide':'tic')});
    if(g.ph==='trajet')tram(g,passe);
    if(g.ph==='affiche'){affiche(v);gicler([-.6,.6,-1.2],'#e4472b',14);gicler([1.4,.6,-1.2],'#f3b32a',14);gicler([.4,.6,-1.2],'#1d4e89',14)}
    if(g.ph==='reveal'&&!debut){const att=calme()?0:SUSPENSE.couleur;setTimeout(()=>{if(fait!==quand||P3D.monde!==M)return;for(const id in g.bilan){const E=g.bilan[id].e;E.forEach(i=>gicler(ou(g.P[id].c),FAMILLES[i].c))}
        if(g.rep[g.s]===g.bon&&M.P[g.s]){const c=M.P[g.s].userData.corps;M.anime(900,(_,k)=>{c.position.y=Math.abs(Math.sin(k*Math.PI*2))*.5*(1-k*.5)})}},att)}}
  /* le tramway vient chercher le pion et file jusqu'à l'atelier */
  function tram(g,avance){const T=X.T,C=[g.de,...PLAN.route(g.de,g.P[g.s].c)].map(k=>new T.Vector3(...ou(k))),p=M.P[g.s];if(!p)return;const n=C.length-1,u=p.userData,j=u.marche={},e0=p.position.clone();SFX.jouer('rideau');
    const f=(_,k)=>{const q=P3D.doux(Math.max(0,Math.min(1,(k-.16)/.68)))*n,i=Math.min(n-1,Math.floor(q)),a=C[i],b=C[i+1],w=X.tram;w.position.lerpVectors(a,b,q-i);w.position.y=.12;const cap=Math.atan2(-(b.z-a.z),b.x-a.x);w.rotation.y=cap;
        const monte=Math.min(1,k/.14),descend=Math.max(0,(k-.88)/.12);if(u.marche!==j)return;p.position.set(w.position.x,H0,w.position.z);p.position.y=H0+1*Math.min(1,monte)*(1-descend);if(k<.14)p.position.lerpVectors(e0,new T.Vector3(C[0].x,H0+1,C[0].z),monte);if(k>=1){u.marche=null;garer();p.position.copy(C[n])}};f.vital=true;
    M.anime(2500,f,{avance,facile:x=>x})}
  return{suivre,ou,imprimer}
})();
