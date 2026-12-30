/* ====== La 3D des jeux de plateau ====== une base commune : le jeu apporte son décor, ses cases et ses règles, P3D fait le reste.
   Un seul canvas, gardé en vie d'un écran à l'autre. Un jeu met <div class="p3d"></div> là où il veut voir la scène, et après chaque
   render() le canvas est reposé dedans (P3D.poser, appelé par accueil.js). lib/three.js n'est chargé que quand un jeu en a besoin.

   const M=await P3D.monter('mon-jeu',{               null si la 3D est impossible ici : le jeu montre alors un plateau à plat
     boite:{x:[-5,5],z:[-4,4],h:1},                   ce que la vue d'ensemble doit contenir
     vue:{az:0,el:52,portrait:{az:0,el:64}},          l'angle de la vue d'ensemble, en degrés
     construire(THREE,scene,mat,M){},                 appelé une fois ; mat('#e4472b') donne une matière en aplat, toujours la même par encre
     image(t,dt,M){},                                 à chaque image, en secondes. Rend true si quelque chose bouge vraiment
     choisir(nom,objet){}, survol(nom|null){}         nom : le premier userData.nom trouvé en remontant depuis l'objet touché
   });
   M.scene, M.cam, M.racine                           tout ce qui est ajouté à M.racine disparaît avec le jeu
   M.ambiance('jour'|'soir'|'nuit'|{…},ms)            passe en douceur d'une lumière à l'autre (voir AMBIANCES)
   M.pions([{p:joueur,k:case,pos:[x,y,z]}],{taille})  pose ou retire les pions ; ceux d'une même case k s'écartent
   M.deplacer(id,[{k,pos}…],{pas:380,avance:0,saut:.5,surCase(i){}})   promesse ; avance : ms déjà écoulées
   M.des([3,5],{pos:[x,y,z],ms:1900,avance:0,ecart:1.1,taille:.62,surRebond(){}})   promesse ; M.sansDes() les range
   M.camera({cible:[x,y,z],dist,az,el},ms)            cadrage libre ; M.ensemble(ms,boite) : tout le plateau, ou la partie
                                                      contenue dans boite (même forme que la première), gardée jusqu'au prochain M.ensemble(ms,null)
   M.marges({g,d,h,b})                                en px, les bords cachés par des panneaux : la vue se centre dans ce qui reste
   M.anime(ms,f,{avance,facile})                      f(0→1) ; promesse
   M.ecran([x,y,z])                                   où tombe un point sur l'écran, en px dans le canvas
   M.fondre(groupe)                                   à la fin de construire : réunit ce qui ne bouge pas, pour les petites machines
   M.reveiller(ms)                                    redessine pendant ms, après avoir changé la scène à la main */
const P3D=(()=>{
  let lib=null,R=null,toile=null,M=null,echec=false,boucle=0,avant=0,eveil=0,lent=0,images=0,niveau=0,ombre=0,taille='';
  const TV=!!window.TELE,RAD=Math.PI/180,dehors=()=>/[?&]plat\b/.test(location.search);
  const AMBIANCES={
    jour:{ciel:'#b5d6dc',sol:'#f2e6cd',soleil:'#fff1d6',force:2.15,haut:'#ffffff',bas:'#e9cfa4',ambiante:1.6,az:-38,el:52},
    soir:{ciel:'#f2b49c',sol:'#f0c9a0',soleil:'#ffb066',force:2.6,haut:'#ffdcc4',bas:'#b56a5a',ambiante:1.45,az:-68,el:28},
    nuit:{ciel:'#16233f',sol:'#24406b',soleil:'#a9c8ff',force:1.5,haut:'#86a6d8',bas:'#3a4070',ambiante:1.6,az:42,el:48}};
  const possible=()=>{if(echec||dehors())return false;try{const c=document.createElement('canvas');return !!(window.WebGLRenderingContext&&(c.getContext('webgl2')||c.getContext('webgl')))}catch(e){return false}};
  let peut=null;const dispo=()=>peut===null?peut=possible():peut&&!echec;
  const charger=()=>lib=lib||new Promise((ok,non)=>{const s=document.createElement('script');s.src='lib/three.js?v=48';s.onload=()=>ok(window.THREE);s.onerror=()=>{lib=null;non(new Error('three.js introuvable'))};document.head.appendChild(s)});
  const doux=k=>k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2,sortie=k=>1-Math.pow(1-k,3);

  /* ---------- le dessin ---------- */
  function preparer(T){
    if(R)return;
    R=new T.WebGLRenderer({antialias:!TV,powerPreference:'high-performance'});
    R.shadowMap.enabled=true;R.shadowMap.autoUpdate=false;R.shadowMap.type=T.PCFSoftShadowMap;toile=R.domElement;toile.className='p3dc';toile.setAttribute('aria-hidden','true');
    toile.addEventListener('webglcontextlost',e=>{e.preventDefault();rate()});
    ecouter(T)}
  function rate(){if(echec)return;echec=true;arreter();if(M){M=null}if(toile&&toile.parentNode)toile.parentNode.removeChild(toile);APP.render()}
  function mesurer(){
    const z=toile.parentNode;if(!z||!z.isConnected)return false;const l=z.clientWidth,h=z.clientHeight;if(!l||!h)return false;
    const r=Math.min(window.devicePixelRatio||1,TV?1:[2,1.5,1.1,.8][niveau]),k=[l,h,r].join();
    if(k!==taille){taille=k;R.setPixelRatio(r);R.setSize(l,h,false);M.l=l;M.h=h;M.cam.aspect=l/h;if(M.libre)cadrer();else M.ensemble(0);reveiller(300)}return true}
  function dessiner(t){
    boucle=0;if(!M||!toile.isConnected||document.hidden)return;
    const brut=(t-avant)/1000,dt=Math.min(.1,brut);
    /* au repos, un téléphone ou une télé n'a pas besoin de soixante images par seconde */
    if(t>eveil&&!M.films.length&&t-avant<(TV?66:30))return relancer();
    const actif=M.films.length>0||M.main;
    avant=t;if(!mesurer())return;/* caché : poser() ou un changement de taille relancera */
    M.films=M.films.filter(f=>f(t));
    const vit=M.def.image?M.def.image(t/1000,dt,M):false;tourner(dt);
    /* les ombres coûtent autant que tout le reste de l'image : on les refait à chaque image quand un pion ou un dé bouge,
       et une fois sur quatre quand seul le décor remue. Une petite machine se contente d'une fois sur deux et d'une sur huit. */
    if(--ombre<=0||!R.shadowMap.enabled){ombre=(actif?1:4)*(niveau>1||TV?2:1);R.shadowMap.needsUpdate=true}
    R.render(M.scene,M.cam);
    /* une machine trop lente perd en finesse, puis perd les ombres : on vise quarante images par seconde quand ça bouge, vingt-deux au repos */
    if(!LOCAL&&niveau<3&&brut<1){images++;lent+=Math.min(4,brut/(actif?.025:TV?.09:.045));if(images>=40||lent>60){if(lent/images>1){niveau++;taille='';if(niveau===3){R.shadowMap.enabled=false;M.scene.traverse(o=>{if(o.material)[].concat(o.material).forEach(m=>{m.needsUpdate=true})})}}images=lent=0}}
    if(M.films.length||t<eveil||vit&&!calme())relancer()}
  const relancer=()=>{if(!boucle)boucle=requestAnimationFrame(dessiner)};
  const arreter=()=>{if(boucle)cancelAnimationFrame(boucle);boucle=0};
  function reveiller(ms=200){eveil=Math.max(eveil,performance.now()+ms);ombre=0;relancer()}
  document.addEventListener('visibilitychange',()=>{if(!document.hidden&&M)reveiller()});addEventListener('resize',()=>{if(M)reveiller(400)});

  /* ---------- la caméra ---------- */
  function cadrer(){
    const c=M.cam,v=M.v,az=(v.az+M.tour)*RAD,el=v.el*RAD,m=M.bords;
    c.position.set(v.x+Math.sin(az)*Math.cos(el)*v.dist,v.y+Math.sin(el)*v.dist,v.z+Math.cos(az)*Math.cos(el)*v.dist);c.lookAt(v.x,v.y,v.z);
    const dx=(m.g-m.d)/2,dy=(m.h-m.b)/2;if(dx||dy)c.setViewOffset(M.l,M.h,-dx,-dy,M.l,M.h);else c.clearViewOffset();c.updateProjectionMatrix();c.updateMatrixWorld()}
  /* la distance à laquelle toute la boîte tient dans la partie visible */
  function recul(T,az,el){
    const b=M.cadre||M.def.boite,m=M.bords,c=new T.PerspectiveCamera(M.cam.fov,M.l/M.h,.1,500),lx=Math.max(.2,1-(m.g+m.d)/M.l),ly=Math.max(.2,1-(m.h+m.b)/M.h),
      X=(b.x[0]+b.x[1])/2,Z=(b.z[0]+b.z[1])/2,P=[];for(const x of b.x)for(const z of b.z)for(const y of [0,b.h||0])P.push(new T.Vector3(x,y,z));
    /* la perspective fait paraître le bord proche plus grand : on règle aussi le point visé, en profondeur */
    let bon={dist:1e9,z:Z};for(let d=0;d<=8;d++){const z=Z+(b.z[1]-b.z[0])*(d-2)*.035;let bas=2,haut=200;for(let i=0;i<22;i++){const k=(bas+haut)/2;
        c.position.set(X+Math.sin(az)*Math.cos(el)*k,Math.sin(el)*k,z+Math.cos(az)*Math.cos(el)*k);c.lookAt(X,0,z);c.updateMatrixWorld();
        if(P.every(p=>{const q=p.clone().project(c);return Math.abs(q.x)<=lx&&Math.abs(q.y)<=ly&&q.z<1}))haut=k;else bas=k}
      if(haut<bon.dist)bon={dist:haut,z}}
    return{x:X,y:0,z:bon.z,dist:bon.dist}}
  function tourner(dt){if(M.main||Math.abs(M.tour)<.05)return;/* la vue tournée au doigt revient d'elle-même */if(performance.now()-M.lache<2500)return reveiller(100);M.tour*=Math.exp(-dt*2.5);cadrer();reveiller(60)}

  /* ---------- le doigt et la souris ---------- */
  function ecouter(T){
    const ray=new T.Raycaster(),p=new T.Vector2();let d=null,sur=null;
    const nom=e=>{const r=toile.getBoundingClientRect(),k=r.width/M.l||1;p.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2);ray.setFromCamera(p,M.cam);
      for(const x of ray.intersectObjects(M.scene.children,true)){if(x.object.userData.fantome)continue;for(let o=x.object;o;o=o.parent){if(!o.visible)break;if(o.userData.nom!=null)return[o.userData.nom,o]}if(!x.object.userData.transparent)return null}return null};
    toile.addEventListener('pointerdown',e=>{d={x:e.clientX,y:e.clientY,t:M?M.tour:0,id:e.pointerId,bouge:false}});
    toile.addEventListener('pointermove',e=>{if(!M)return;
      if(d&&d.id===e.pointerId){const x=e.clientX-d.x;if(Math.hypot(x,e.clientY-d.y)>9)d.bouge=true;if(d.bouge&&!M.def.fixe){M.main=true;M.tour=Math.max(-55,Math.min(55,d.t-x*.22));cadrer();reveiller()}return}
      if(e.pointerType==='mouse'){const n=nom(e),k=n?n[0]:null;if(k!==sur){sur=k;toile.style.cursor=k!=null&&(!M.def.actif||M.def.actif(k))?'pointer':'';if(M.def.survol)M.def.survol(k);reveiller()}}});
    const fin=e=>{if(!d||d.id!==e.pointerId)return;const b=d.bouge;d=null;if(!M)return;if(M.main){M.main=false;M.lache=performance.now();reveiller()}if(!b&&e.type==='pointerup'&&M.def.choisir){const n=nom(e);if(n)M.def.choisir(...n)}};
    addEventListener('pointerup',fin);addEventListener('pointercancel',fin)}

  /* ---------- les objets communs ---------- */
  /* un cube aux arêtes rondes, chaque face garde son image */
  function cube(T,n,r,s=5){const g=new T.BoxGeometry(n,n,n,s,s,s),P=g.attributes.position,N=g.attributes.normal,v=new T.Vector3(),c=new T.Vector3(),h=n/2-r;
    for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i);c.set(Math.max(-h,Math.min(h,v.x)),Math.max(-h,Math.min(h,v.y)),Math.max(-h,Math.min(h,v.z)));v.sub(c).normalize();N.setXYZ(i,v.x,v.y,v.z);P.setXYZ(i,c.x+v.x*r,c.y+v.y*r,c.z+v.z*r)}return g}
  /* une image dessinée au canvas, posée sur une matière. f(ctx,l,h) ; elle est redessinée quand les polices arrivent */
  function image(T,l,h,f){const c=document.createElement('canvas');c.width=l;c.height=h;const x=c.getContext('2d'),t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=TV?2:8;
    const d=()=>{x.clearRect(0,0,l,h);x.save();f(x,l,h);x.restore();t.needsUpdate=true;reveiller()};d();
    if(document.fonts&&document.fonts.load)Promise.all([document.fonts.load('900 40px Anybody'),document.fonts.load('800 40px "Bricolage Grotesque"')]).then(d,()=>{});return t}
  const POINTS=[[],[[0,0]],[[-1,-1],[1,1]],[[-1,-1],[0,0],[1,1]],[[-1,-1],[1,-1],[-1,1],[1,1]],[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]];
  /* les faces d'un cube de three.js, dans l'ordre +x −x +y −y +z −z : deux faces opposées font toujours sept */
  const FACES=[1,6,2,5,3,4];
  function de(T,n,fond,encre){const o=new T.Mesh(cube(T,n,n*.16),FACES.map(v=>new T.MeshLambertMaterial({map:image(T,128,128,(x,l)=>{x.fillStyle=fond;x.fillRect(0,0,l,l);x.fillStyle=encre;for(const[a,b]of POINTS[v]){x.beginPath();x.arc(l/2+a*l*.235,l/2+b*l*.235,l*.1,0,7);x.fill()}})})));o.castShadow=true;return o}
  /* l'orientation qui met la valeur sur le dessus, un peu tournée pour ne pas avoir l'air rangée */
  function pose(T,v,tour){const q=new T.Quaternion(),H=new T.Vector3(0,1,0),n=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]][FACES.indexOf(v)];q.setFromUnitVectors(new T.Vector3(...n),H);if(n[1]===-1)q.setFromAxisAngle(new T.Vector3(1,0,0),Math.PI);return new T.Quaternion().setFromAxisAngle(H,tour).multiply(q)}
  /* le personnage du joueur, imprimé sur du carton et découpé */
  function carton(p,ok){const L=296,HT=400,k=1.3,c=document.createElement('canvas');c.width=Math.round((L+40)*k);c.height=Math.round((HT+24)*k);
    const im=new Image(),svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${L*k}" height="${HT*k}" viewBox="-24 -62 ${L} ${HT}">${dessin(p,1)}</svg>`;
    im.onload=()=>{const x=c.getContext('2d'),a=document.createElement('canvas');a.width=c.width;a.height=c.height;const y=a.getContext('2d');y.drawImage(im,20*k,24*k,L*k,HT*k);y.globalCompositeOperation='source-in';y.fillStyle='#fffaf0';y.fillRect(0,0,a.width,a.height);
      for(let i=0;i<20;i++)x.drawImage(a,Math.cos(i*Math.PI/10)*11*k,Math.sin(i*Math.PI/10)*11*k);x.drawImage(im,20*k,24*k,L*k,HT*k);ok(c)};
    im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg.replace(/<image href=/g,'<image xmlns:xlink="http://www.w3.org/1999/xlink" href='))}
  function pion(T,p,t){const g=new T.Group(),o=encre(p),cor=new T.Group();g.add(cor);
    const socle=new T.Mesh(new T.CylinderGeometry(.3,.35,.12,28),M.mat(o.p));socle.position.y=.06;const bord=new T.Mesh(new T.CylinderGeometry(.355,.37,.05,28),M.mat('#fffaf0'));bord.position.y=.025;
    [socle,bord].forEach(x=>{x.castShadow=x.receiveShadow=true;cor.add(x)});g.scale.setScalar(t);
    const plan=new T.Group();plan.position.y=.1;cor.add(plan);g.userData={pion:p.id,corps:cor,plan};
    carton(p,c=>{const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=TV?2:8;const h=1.28,l=h*c.width/c.height,G=new T.PlaneGeometry(l,h);G.translate(0,h/2,0);
      /* l'épaisseur du carton : quelques tranches crème entre les deux faces */
      const face=new T.MeshLambertMaterial({map:tx,alphaTest:.5}),dos=new T.MeshLambertMaterial({map:tx,alphaTest:.5,side:T.BackSide}),tranche=new T.MeshLambertMaterial({alphaMap:null,map:tx,alphaTest:.5,side:T.DoubleSide});
      tranche.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n diffuseColor.rgb=vec3(.86,.78,.62);')};
      const N=TV?2:5;for(let i=0;i<=N;i++){const m=new T.Mesh(G,i===N?face:i?tranche:dos);m.position.z=(i/N-.5)*.09;m.castShadow=i===0;plan.add(m)}reveiller(300)});
    return g}
  /* plusieurs pions sur une case : en rond, serrés */
  const ecarts=(n,i,t)=>n<2?[0,0]:n===2?[(i-.5)*.62*t,0]:(a=>[Math.cos(a)*.42*t*(n>5?1.25:1),Math.sin(a)*.42*t*(n>5?1.25:1)])(i/n*Math.PI*2+Math.PI/2);

  /* ---------- un plateau ---------- */
  function monde(T,cle,def){
    const scene=new T.Scene(),mats={},films=[];
    const m=M={cle,def,scene,T,racine:new T.Group(),cam:new T.PerspectiveCamera(30,1.5,.5,220),films,v:{x:0,y:0,z:0,dist:20,az:0,el:50},bords:{g:0,d:0,h:0,b:0},tour:0,main:false,lache:0,libre:false,l:800,h:500,P:{},taillePion:1};
    scene.add(m.racine);
    m.mat=(c,o)=>{const k=c+(o?JSON.stringify(o):'');return mats[k]=mats[k]||new T.MeshLambertMaterial(Object.assign({color:c},o))};
    const sol=new T.DirectionalLight('#fff',2.5),ciel=new T.HemisphereLight('#fff','#ddd',1.7);sol.castShadow=true;const b=def.boite,r=Math.hypot(b.x[1]-b.x[0],b.z[1]-b.z[0])/2+1,o=(b.x[0]+b.x[1])/2,oz=(b.z[0]+b.z[1])/2;
    sol.shadow.mapSize.set(TV?1024:2048,TV?1024:2048);Object.assign(sol.shadow.camera,{left:-r,right:r,top:r,bottom:-r,near:1,far:r*5});sol.shadow.bias=-.0006;sol.shadow.normalBias=.03;sol.target.position.set(o,0,oz);scene.add(sol,sol.target,ciel);scene.background=new T.Color();scene.fog=new T.Fog('#fff',60,200);
    const A={};const poserA=a=>{Object.assign(A,a);scene.background.set(a.ciel);scene.fog.color.set(a.ciel);sol.color.set(a.soleil);sol.intensity=a.force;ciel.color.set(a.haut);ciel.groundColor.set(a.bas);ciel.intensity=a.ambiante;
      const z=a.az*RAD,e=a.el*RAD;sol.position.set(o+Math.sin(z)*Math.cos(e)*r*2.4,Math.sin(e)*r*2.4,oz+Math.cos(z)*Math.cos(e)*r*2.4)};
    m.lumiere=A;m.soleil=sol;
    m.anime=(ms,f,{avance=0,facile=doux}={})=>new Promise(ok=>{const t0=performance.now()-avance;if(calme()&&ms>0&&!f.vital){f(1);reveiller();return ok()}if(ms<=0||avance>=ms){f(1);reveiller();return ok()}
      m.films.push(t=>{const k=Math.max(0,Math.min(1,(t-t0)/ms));f(facile(k),k);if(k>=1){ok();return false}return M===m});reveiller()});
    let jA=0;m.ambiance=(a,ms=0)=>{const n=typeof a==='string'?AMBIANCES[a]:Object.assign({},AMBIANCES.jour,a),d=Object.assign({},A),j=++jA;m.nomA=a;if(!ms||!d.ciel)return poserA(n),reveiller();const c=(x,y,k)=>'#'+new T.Color(x).lerp(new T.Color(y),k).getHexString();
      return m.anime(ms,k=>{if(j!==jA)return;const e={};for(const i in n)e[i]=typeof n[i]==='number'?d[i]+(n[i]-d[i])*k:c(d[i],n[i],k);poserA(e)})};
    let jC=0;const aller=(n,ms)=>{const d=Object.assign({},m.v),j=++jC;if(!ms){Object.assign(m.v,n);cadrer();return reveiller(),Promise.resolve()}return m.anime(ms,k=>{if(j!==jC)return;for(const i in n)m.v[i]=d[i]+(n[i]-d[i])*k;cadrer()})};
    m.camera=(o,ms=900)=>{m.libre=true;const n={};if(o.cible)[n.x,n.y,n.z]=o.cible;for(const k of ['dist','az','el'])if(o[k]!=null)n[k]=o[k];
      /* dist : la distance pour un écran large ; plus loin quand la vue est étroite */if(n.dist)n.dist*=Math.max(1,1.35/((m.l-m.bords.g-m.bords.d)/(m.h-m.bords.h-m.bords.b)));return aller(n,ms)};
    m.ensemble=(ms=900,cadre)=>{m.libre=false;if(cadre!==undefined)m.cadre=cadre;const haut=(m.l-m.bords.g-m.bords.d)<(m.h-m.bords.h-m.bords.b),v=Object.assign({az:0,el:52},def.vue,haut&&def.vue&&def.vue.portrait),az=v.az,el=v.el;return aller(Object.assign(recul(T,az*RAD,el*RAD),{az,el}),ms)};
    m.marges=b=>{const n=Object.assign({g:0,d:0,h:0,b:0},b);if(['g','d','h','b'].every(k=>n[k]===m.bords[k]))return;m.bords=n;if(m.libre)cadrer();else m.ensemble(0)};
    m.ecran=p=>{const q=new T.Vector3(...p).project(m.cam);return{x:(q.x+1)/2*m.l,y:(1-q.y)/2*m.h,devant:q.z<1}};
    m.reveiller=reveiller;m.image=(l,h,f)=>image(T,l,h,f);m.cube=(n,r,s)=>cube(T,n,r,s);
    /* réunit en un seul objet tout ce qui est immobile et de la même matière : dix fois moins de travail pour une télé.
       Ne touche pas à ce qui a un nom (userData.nom), une image, ou userData.vif */
    /* un bloc dont plusieurs faces ont la même matière : ces faces se dessinent ensemble, en un seul ordre au lieu d'un par face */
    const grouper=o=>{const g=o.geometry,L=o.material;if(!Array.isArray(L)||!g.index||g.groups.length<2||new Set(L).size===L.length)return;
      const U=[...new Set(g.groups.map(x=>L[x.materialIndex]))],A=g.index.array,B=new A.constructor(A.length),R=[];let i=0;
      U.forEach((u,k)=>{const d=i;for(const x of g.groups)if(L[x.materialIndex]===u){B.set(A.subarray(x.start,x.start+x.count),i);i+=x.count}R.push([d,i-d,k])});
      if(i!==A.length)return;g.setIndex(new T.BufferAttribute(B,1));g.clearGroups();R.forEach(r=>g.addGroup(...r));o.material=U};
    m.fondre=(G=m.racine)=>{G.traverse(o=>{if(o.isMesh)grouper(o)});G.updateMatrixWorld(true);const L={},inv=new T.Matrix4().copy(G.matrixWorld).invert(),voir=o=>{if(o.userData.nom!=null||o.userData.vif||o.userData.pion)return;
        if(o.isMesh&&!Array.isArray(o.material)&&!o.material.map&&o.visible)(L[o.material.uuid+o.castShadow+o.receiveShadow]=L[o.material.uuid+o.castShadow+o.receiveShadow]||[]).push(o);o.children.slice().forEach(voir)};G.children.slice().forEach(voir);
      for(const k in L){const O=L[k];if(O.length<2)continue;const P=[],N=[];for(const o of O){const g=(o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()).applyMatrix4(new T.Matrix4().multiplyMatrices(inv,o.matrixWorld));P.push(g.attributes.position.array);N.push(g.attributes.normal.array)}
        const n=P.reduce((s,a)=>s+a.length,0),p=new Float32Array(n),q=new Float32Array(n);let i=0;P.forEach((a,j)=>{p.set(a,i);q.set(N[j],i);i+=a.length});
        const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(q,3));const f=new T.Mesh(g,O[0].material);f.castShadow=O[0].castShadow;f.receiveShadow=O[0].receiveShadow;
        O.forEach(o=>{if(o.children.length){o.geometry=new T.BufferGeometry()}else o.parent.remove(o)});G.add(f)}};
    /* ---------- pions ---------- */
    const place=(id,pos,e,ms)=>{const g=m.P[id],a=g.position.clone(),z=new T.Vector3(pos[0]+e[0],pos[1],pos[2]+e[1]);if(a.distanceTo(z)<.001)return;if(!ms)g.position.copy(z),reveiller();else m.anime(ms,k=>{if(!g.userData.marche)g.position.lerpVectors(a,z,k)})};
    m.pions=(L,{taille=1,ms=300}={})=>{const s=L.map(x=>x.p.id);m.taillePion=taille;for(const id in m.P)if(!s.includes(id)){m.racine.remove(m.P[id]);delete m.P[id]}
      const C={};L.forEach(x=>(C[x.k]=C[x.k]||[]).push(x));
      for(const x of L){const id=x.p.id,look=JSON.stringify(x.p.av)+(x.p.ph?'p':''),e=ecarts(C[x.k].length,C[x.k].indexOf(x),taille);let neuf=false;
        if(m.P[id]&&m.P[id].userData.look!==look){const o=m.P[id];m.racine.remove(o);const g=pion(T,x.p,taille);g.position.copy(o.position);g.userData.look=look;m.P[id]=g;m.racine.add(g)}
        if(!m.P[id]){const g=m.P[id]=pion(T,x.p,taille);g.userData.look=look;m.racine.add(g);neuf=true}
        if(!m.P[id].userData.marche)place(id,x.pos,e,neuf?0:ms);m.P[id].userData.k=x.k}reveiller()};
    m.deplacer=(id,C,{pas=380,avance=0,saut=.5,surCase}={})=>{const g=m.P[id];if(!g||!C.length)return Promise.resolve();const u=g.userData,D=[g.position.clone(),...C.map(c=>new T.Vector3(...c.pos))],j=u.marche={};let vu=-1;
      const f=(_,k)=>{if(u.marche!==j)return;const s=k*C.length,i=Math.min(C.length-1,Math.floor(s)),q=k>=1?1:s-i,e=Math.min(1,q/.86),a=doux(e)*.5+e*.5;g.position.lerpVectors(D[i],D[i+1],a);g.position.y+=Math.sin(e*Math.PI)*saut;
        /* il s'écrase un peu à l'arrivée */const z=q>.86?Math.sin((q-.86)/.14*Math.PI)*.12:0;u.corps.scale.set(1+z,1-z,1+z);u.corps.rotation.z=Math.sin(e*Math.PI)*.12*Math.sign(D[i].x-D[i+1].x||1);
        const n=k>=1?C.length-1:q>=.86?i:i-1;while(vu<n){vu++;u.k=C[vu].k;if(surCase&&(avance<=0||performance.now()>t0+vu*pas))surCase(vu)}},t0=performance.now()-avance;f.vital=true;
      return m.anime(C.length*pas,f,{avance,facile:x=>x}).then(()=>{if(u.marche===j){u.marche=null;u.corps.scale.set(1,1,1);u.corps.rotation.z=0}})};
    /* ---------- dés ---------- */
    m.sansDes=()=>{if(m.D){m.D.forEach(d=>m.racine.remove(d));m.D=null;reveiller()}};
    m.des=(V,{pos=[0,0,0],ms=1900,avance=0,ecart=1.1,taille=.62,couleurs=[['#fffaf0','#1c1b22'],['#e4472b','#fffaf0']],surRebond}={})=>{m.sansDes();
      const D=m.D=V.map((v,i)=>{const d=m.modeleDe&&m.modeleDe[i]&&m.modeleDe[i].userData.t===taille?m.modeleDe[i]:de(T,taille,...couleurs[i%couleurs.length]);d.userData={t:taille};(m.modeleDe=m.modeleDe||[])[i]=d;d.scale.setScalar(1);m.racine.add(d);return d});
      const az=m.v.az*RAD,cx=Math.cos(az),cz=-Math.sin(az),fx=Math.sin(az),fz=Math.cos(az),
        J=V.map((v,i)=>{const x=(i-(V.length-1)/2)*ecart,fin=new T.Vector3(pos[0]+cx*x,pos[1]+taille/2,pos[2]+cz*x+(i%2?.25:-.1)),dep=fin.clone().add(new T.Vector3(cx*(-3.4-i)+fx*3.2,3.2,cz*(-3.4-i)+fz*3.2));return{fin,dep,q:pose(T,v,(i?-.35:.28)+az+(v*.13)),axe:new T.Vector3(.6+i*.3,.35,-1).normalize(),dec:i*.09,n:0}});
      const f=(_,k)=>{D.forEach((d,i)=>{const j=J[i],e=Math.max(0,Math.min(1,(k-j.dec)/(1-J[J.length-1].dec))),s=sortie(e);d.position.lerpVectors(j.dep,j.fin,s);
          /* trois rebonds de plus en plus bas */const B=[[0,.34,0],[.34,.62,1.5],[.62,.82,.6],[.82,.95,.18]];let h=0,n=0;for(const[a,b,ht]of B){if(e>=a&&e<b){const u=(e-a)/(b-a);h=ht?4*ht*u*(1-u):3.2*(1-u*u)}if(e>=b)n++}
          d.position.y=j.fin.y+h;while(j.n<n){j.n++;if(surRebond&&j.n<4&&avance<=0)surRebond(j.n)}
          d.quaternion.setFromAxisAngle(j.axe,(1-Math.min(1,e/.95))**1.6*17).multiply(j.q)})};
      return m.anime(ms,f,{avance,facile:x=>x})};
    poserA(AMBIANCES.jour);def.construire(T,m.racine,m.mat,m);
    m.anime(1,()=>{});return m}
  return{AMBIANCES,charger,get dispo(){return dispo()},get monde(){return M},doux,sortie,
    monter(cle,def){if(M&&M.cle===cle){return Promise.resolve(M)}if(!dispo())return Promise.resolve(null);
      return charger().then(T=>{if(M&&M.cle===cle)return M;preparer(T);if(M)liberer();taille='';const m=monde(T,cle,Object.assign({},def,{image:(t,dt,w)=>{for(const id in w.P){const g=w.P[id];g.userData.plan.rotation.y=Math.atan2(w.cam.position.x-g.position.x,w.cam.position.z-g.position.z)*.8}return def.image?def.image(t,dt,w):false}}));poser();return m}).catch(e=>{console.error(e);echec=true;APP.render();return null})},
    poser,quitter(){if(M){liberer();M=null}},reveiller};
  function poser(){const z=$('.p3d');if(!z){if(toile&&toile.parentNode)toile.parentNode.removeChild(toile);return}if(!M||!toile)return;if(toile.parentNode!==z)z.insertBefore(toile,z.firstChild);mesurer();avant=0;ombre=0;reveiller(400)}
  function liberer(){arreter();M.scene.traverse(o=>{if(o.geometry)o.geometry.dispose();[].concat(o.material||[]).forEach(m=>{if(m.map)m.map.dispose();m.dispose()})});if(toile.parentNode)toile.parentNode.removeChild(toile)}
})();
