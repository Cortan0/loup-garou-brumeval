/* ====== Les grands classiques : l'écran ====== un plateau, deux joueurs, et ce qu'il y a à faire. Le plateau existe en 3D (plateau3d.js) et à plat.
   Les pièces gardent leur identité d'un coup à l'autre (SUIVI), donc elles glissent, sautent ou se retournent au lieu de réapparaître.
   L'écran n'est redessiné en entier qu'au changement de partie : entre deux coups, maj() ne touche qu'à ce qui change. */
const DAMIER=(()=>{
  const G=v=>REGLES[v.jeu],D=v=>DESSINS[v.jeu],J=v=>JEUX[v.jeu],NAV=v=>v.jeu==='navale';
  const moi=v=>v.g.J.indexOf(v.moi),aMoi=v=>v.g.ph==='coup'&&moi(v)===v.g.E.t;
  const nom=(v,j)=>{const id=v.g.J[j];return ORDI(id)?ORDIS[+id.slice(5)]:id===v.moi?'Toi':esc(jp(id).name)};
  /* le camp dessiné en bas : le sien, ou le premier pour ceux qui regardent */
  const sens=v=>v.jeu==='quatre'||NAV(v)?0:Math.max(0,moi(v));
  const manette=v=>v.tele&&!v.ecran,petit=()=>Math.min(innerWidth,innerHeight)<600||innerWidth<820;
  const en3d=v=>P3D.dispo&&!manette(v)&&v.g.ph!=='place'&&(v.ecran||(ld('dm-vue')||(petit()?'plat':'3d'))==='3d');
  /* les deux mers : celle où l'on tire d'abord, puis la sienne */
  const mers=v=>moi(v)>=0?[1-moi(v),moi(v)]:[0,1];
  let X={},SUIVI={L:[]},ids=0,M3=null;

  /* ---------- où en sont les pièces ---------- */
  const type=p=>Math.abs(p),campDe=p=>p<0?1:0,cleP=g=>[g.serie,g.i].join('/');
  function suivre(v){const g=v.g,k=cleP(g);
    if(NAV(v)){SUIVI={cle:k,k:g.k,L:[],neuf:false};return}
    const b=g.E.b,L=SUIVI.L;if(SUIVI.cle===k&&SUIVI.k===g.k){SUIVI.L.forEach(o=>{delete o.ch;delete o.av});return}
    const faux=()=>{const vu={};for(const o of SUIVI.L){if(vu[o.c]||!b[o.c]||type(b[o.c])!==o.t||campDe(b[o.c])!==o.j)return true;vu[o.c]=1}return Object.keys(vu).length!==b.filter(Boolean).length};
    L.forEach(o=>{delete o.ch;delete o.av;delete o.tour});SUIVI.morts=[];SUIVI.joue=false;
    if(SUIVI.cle===k&&g.k===SUIVI.k+1&&g.D){const c=g.D,a=c.ch[0],z=c.ch[c.ch.length-1],o=c.ch.length>1&&L.find(o=>o.c===a);
      SUIVI.morts=L.filter(x=>c.pris.includes(x.c));SUIVI.L=L.filter(x=>!c.pris.includes(x.c));
      if(o){o.ch=c.ch;o.c=z;o.av=o.t;o.t=type(b[z])}else SUIVI.L.push({id:++ids,c:z,t:type(b[z]),j:campDe(b[z]),neuf:true});
      if(c.ro){const t=SUIVI.L.find(x=>x.c===c.ro[0]);if(t){t.ch=c.ro;t.c=c.ro[1]}}
      if(c.to)c.to.forEach(s=>{const x=SUIVI.L.find(x=>x.c===s);if(x){x.j=campDe(b[s]);x.tour=Math.max(Math.abs(s%8-z%8),Math.abs((s>>3)-(z>>3)))}});
      SUIVI.joue=true}
    if(SUIVI.cle!==k||faux()){SUIVI.L=[];b.forEach((p,c)=>{if(p)SUIVI.L.push({id:++ids,c,t:type(p),j:campDe(p)})});SUIVI.morts=[];SUIVI.joue=false}
    SUIVI.cle=k;SUIVI.k=g.k}
  /* la bataille navale n'a pas de pièces qui bougent : des bateaux et des tirs, case + 100 × mer */
  const flotte=v=>{const E=v.g.E,L=[];[0,1].forEach(j=>{(E.f[j]||[]).forEach((b,i)=>{if(b)L.push({id:'b'+j+i,bat:b,i,j,c:b[0]+j*100,coule:REGLES.navale.coule(b,E.tirs[j])})});E.tirs[j].forEach((x,s)=>{if(x)L.push({id:'t'+j+s,c:s+j*100,t:x===2?'feu':'eau',j})})});return L};

  /* ---------- choisir son coup ---------- ne vit que sur cet écran */
  const sel=v=>{const g=v.g,k=[cleP(g),g.k,g.ph].join('/');if(X.k!==k)X={k,flotte:X.flotte,fc:X.fc};return X};
  const coups=v=>{const x=sel(v);return x.L=x.L||(aMoi(v)?G(v).coups(v.g.E):[])};
  function jouer(v,c){const x=sel(v);if(x.parti)return;x.parti=true;x.s=null;x.P=x.promo=null;envoyer({t:'dmcoup',v:G(v).cle(c)});rafraichir()}
  function toucher(cell){const v=S.view;if(!v||!v.g||!J(v).classique)return;const x=sel(v);cell=+cell;
    if(v.g.ph==='place')return placer(v,cell);
    if(!aMoi(v)||x.parti)return;const L=coups(v);x.promo=null;
    if(NAV(v)){const s=cell-100*(1-moi(v)),c=s>=0&&s<100&&L.find(c=>c.ch[0]===s);if(c)jouer(v,c);return}
    if(x.P){const c=x.P.find(c=>c.pris[0]===cell);if(c)return jouer(v,c);x.P=null;x.s=null;return rafraichir()}
    /* un pion qu'on pose */
    if(L[0]&&L[0].ch.length===1){const C=L.filter(c=>v.jeu==='quatre'?c.ch[0]%7===cell%7:c.ch[0]===cell);if(!C.length)return;if(C.length>1){x.P=C;SFX.jouer('valide');return rafraichir()}return jouer(v,C[0])}
    if(x.s!=null){const p=x.prog,C=L.filter(c=>p.every((s,i)=>c.ch[i]===s)),T=C.filter(c=>c.ch.indexOf(cell,p.length)>=0);
      if(T.length){const F=T.filter(c=>c.ch[c.ch.length-1]===cell);
        if(F.length){if(F[0].pr){x.promo=F;return rafraichir()}if(F.length>1&&v.jeu==='moulin'){x.P=F;SFX.jouer('valide');return rafraichir()}return jouer(v,F[0])}
        if(T.length===1)return jouer(v,T[0]);x.prog=T[0].ch.slice(0,T[0].ch.indexOf(cell,p.length)+1);return rafraichir()}
      if(cell===x.s){x.s=null;return rafraichir()}}
    x.s=null;if(L.some(c=>c.ch[0]===cell)){x.s=cell;x.prog=[cell];SFX.jouer('tic')}else if(v.g.E.b[cell]&&campDe(v.g.E.b[cell])===v.g.E.t)x.non=v.jeu==='dames'&&L[0]&&L[0].pris.length?'prise':v.jeu==='echecs'&&REGLES.echecs.echec(v.g.E)?'echec':null;
    rafraichir()}
  /* ce qu'il faut souligner : case → classes */
  function marques(v){const x=sel(v),g=v.g,K={},m=(c,k)=>K[c]=(K[c]?K[c]+' ':'')+k,L=coups(v);
    if(NAV(v)){const j=1-moi(v);if(aMoi(v)&&!x.parti)L.forEach(c=>m(c.ch[0]+100*j,'tir'));if(g.D)m(g.D.ch[0]+100*(1-g.D.t),'der');return K}
    if(g.D){m(g.D.ch[0],'der');m(g.D.ch[g.D.ch.length-1],'der')}
    if(v.jeu==='echecs'&&(REGLES.echecs.echec(g.E)))m(g.E.b.indexOf(g.E.t?-6:6),'echec');
    if(g.E.li)g.E.li.forEach(c=>m(c,'gagne'));
    if(x.parti||!aMoi(v))return K;
    if(x.P){m(x.P[0].ch[x.P[0].ch.length-1],'sel');x.P.forEach(c=>m(c.pris[0],'prend'));return K}
    if(L[0]&&L[0].ch.length===1){L.forEach(c=>{if(!(K[c.ch[0]]||'').includes('but'))m(c.ch[0],'but')});return K}
    if(x.s==null){const T=new Set(L.map(c=>c.ch[0]));T.forEach(s=>m(s,v.jeu==='dames'&&L[0].pris.length?'peut doit':'peut'));return K}
    m(x.s,'sel');new Set(L.map(c=>c.ch[0])).forEach(s=>{if(s!==x.s)m(s,'peut')});
    const p=x.prog,C=L.filter(c=>p.every((s,i)=>c.ch[i]===s)),F=new Set(C.map(c=>c.ch[c.ch.length-1])),I=new Set(C.flatMap(c=>c.ch.slice(p.length,-1)));p.slice(1).forEach(s=>m(s,'sel'));
    F.forEach(s=>m(s,g.E.b[s]?'but plein':'but'));I.forEach(s=>{if(!F.has(s))m(s,'via')});return K}

  /* ---------- le plateau à plat ---------- */
  const PL={};
  const xy=(v,c)=>{const d=D(v),x=c%d.l,y=c/d.l|0;return sens(v)?[d.l-1-x,d.h-1-y]:[x,y]};
  const caseDit=(v,c)=>{const g=v.g;if(NAV(v)){const x=g.E.tirs[c/100|0][c%100];return REGLES.navale.nom(c%100)+(x===2?', touché':x?', à l’eau':'')}
    const p=g.E.b[c],n=G(v).nom(c);return n+(p?`, ${v.jeu==='echecs'?['','pion','cavalier','fou','tour','dame','roi'][type(p)]:v.jeu==='dames'&&type(p)===2?'dame':'pion'} ${['reversi','echecs','dames'].includes(v.jeu)?(campDe(p)^(v.jeu==='reversi')?'noir':'blanc'):J(v).camps[campDe(p)].toLowerCase().replace(/s$/,'')}`:'')};
  function plateau2(v,mer){const d=D(v),dec=mer!=null?mer*100:0,L=v.jeu==='moulin'?REGLES.moulin.PTS:Array.from({length:d.l*d.h},(_,i)=>i);
    return `<div class="klb kl-${v.jeu}" data-mer="${mer??''}" style="--l:${d.l};--h:${d.h}"><svg class="klf" viewBox="0 0 ${d.l*100} ${d.h*100}" aria-hidden="true">${d.fond(sens(v))}</svg><div class="klm"></div><div class="klo"></div>${d.devant?`<svg class="klf klv" viewBox="0 0 700 600" aria-hidden="true">${d.devant()}</svg>`:''}<div class="klk">${v.ecran?'':L.map(c=>{const[x,y]=xy(v,c);return `<button data-a="dmcase" data-v="${c+dec}" tabindex="-1" style="left:${x*100/d.l}%;top:${y*100/d.h}%"></button>`}).join('')}</div></div>`}
  /* la taille d'une case, en pixels entiers : tout le reste en découle */
  function mesurer(v){const z=$('.klz');if(!z)return;const w=z.clientWidth,h=z.clientHeight,d=D(v),B=[...z.querySelectorAll('.klb')],px=(b,c)=>b&&b.style.setProperty('--c',Math.max(14,Math.floor(c))+'px');
    if(B.length<2)return px(B[0],Math.min(w/d.l,(h-(NAV(v)?30:0))/d.h));
    if(w>h*1.15){const c=Math.min((w-34)/20,(h-44)/10);B.forEach(b=>px(b,c));z.classList.remove('haute')}else{z.classList.add('haute');px(B[0],Math.min(w/10,(h-70)*.64/10));px(B[1],Math.min(w/10,(h-70)*.36/10))}}
  const GLISSE=230;
  function plat(v){const K=marques(v),d=D(v),calm=calme();
    for(const b of document.querySelectorAll('.klb')){const mer=b.dataset.mer,dec=mer===''?0:mer*100,dans=c=>mer===''||(c/100|0)===+mer,zo=b.querySelector('.klo'),P=b.poses=b.poses||{};
      b.querySelector('.klm').innerHTML=Object.entries(K).filter(([c])=>dans(+c)).map(([c,k])=>{const[x,y]=xy(v,c-dec);return `<i class="${k}" style="left:${x*100/d.l}%;top:${y*100/d.h}%"></i>`}).join('');
      b.querySelectorAll('.klk button').forEach(z=>{const c=+z.dataset.v,k=K[c]||'',jouable=/peut|but|via|prend|tir|sel/.test(k)||v.g.ph==='place';z.className=k;z.tabIndex=jouable?0:-1;const t=caseDit(v,c);if(z.ariaT!==t){z.ariaT=t;z.setAttribute('aria-label',t)}});
      const bouger=(e,c)=>{const[x,y]=xy(v,c);e.style.transform=`translate(${x*100}%,${y*100}%)`};
      const L=NAV(v)?flotte(v).filter(o=>dans(o.c)):SUIVI.L,vus={};
      for(const o of L){vus[o.id]=1;let e=P[o.id];const neuf=!e;
        if(neuf){e=P[o.id]=document.createElement('div');e.className='klp';
          if(o.bat){const[c,s,n]=o.bat,[x,y]=xy(v,c);e.className='klp bat';e.innerHTML=`<svg viewBox="0 0 ${s===1?n*100:100} ${s===1?100:n*100}"><g ${s===1?'':'transform="translate(100 0) rotate(90)"'}>${DESSINS.bateau2(n,o.i,o.j)}</g></svg>`;e.style.width=(s===1?n:1)*100/d.l+'%';e.style.height=(s===1?1:n)*100/d.h+'%';e.style.left=x*100/d.l+'%';e.style.top=y*100/d.h+'%'}
          else{e.innerHTML=svgP(v,o.t,o.j);const der=v.g.D&&v.g.D.ch[v.g.D.ch.length-1]===o.c-dec;
            if((o.neuf||NAV(v)&&der)&&!calm){if(v.jeu==='quatre'){e.style.transition='none';e.style.transform=`translate(${o.c%7*100}%,-110%)`}else e.classList.add('pose')}}
          zo.appendChild(e)}
        if(o.bat){e.classList.toggle('coule',o.coule);continue}
        if(neuf&&v.jeu==='quatre'&&o.neuf&&!calm){void e.offsetWidth;const n=(o.c/7|0)+1;e.style.transition=`transform ${Math.round(150+n*62)}ms cubic-bezier(.5,0,.85,.6)`;bouger(e,o.c);setTimeout(()=>{SFX.jouer('tac');e.classList.add('rebond')},150+n*62)}
        else if(o.ch&&!calm&&e.vu!==v.g.k){e.vu=v.g.k;e.style.zIndex=5;o.ch.slice(1).forEach((c,i)=>setTimeout(()=>{bouger(e,c);if(o.ch.length>2&&i)SFX.jouer('tac')},i*(GLISSE+40)+(o.ch.length===2?0:10)));const fin=(o.ch.length-1)*(GLISSE+40);setTimeout(()=>{e.style.zIndex='';if(o.av&&o.av!==o.t){e.innerHTML=svgP(v,o.t,o.j);e.classList.add('pose')}},fin)}
        else if(!neuf&&o.tour&&e.vu!==v.g.k&&!calm){e.vu=v.g.k;const w=o.tour*70;e.classList.remove('tourne');setTimeout(()=>{void e.offsetWidth;e.classList.add('tourne')},w);setTimeout(()=>{e.innerHTML=svgP(v,o.t,o.j)},w+150)}
        else if(neuf||!o.ch&&!o.tour)bouger(e,o.c-(NAV(v)?dec:0));
        const l=o.t+'/'+o.j;if(e.look!==l){if(!neuf&&!o.tour&&!o.ch||calm&&!neuf)e.innerHTML=svgP(v,o.t,o.j);e.look=l}
        if(calm&&!NAV(v))bouger(e,o.c)}
      for(const id in P)if(!vus[id]){const e=P[id];delete P[id];if(calm||!SUIVI.joue||!SUIVI.morts.some(m=>m.id===+id)){e.remove();continue}
        const n=(v.g.D.ch.length-1)*(GLISSE+40);setTimeout(()=>e.classList.add('mort'),Math.max(90,n-90));setTimeout(()=>e.remove(),n+320)}}}
  const svgP=(v,t,j)=>`<svg viewBox="0 0 100 100">${D(v).piece(t,j)}</svg>`;

  /* ---------- le plateau en 3D ---------- */
  function pos3(v,c){const d=D(v);if(v.jeu==='quatre')return[c%7-3,5-(c/7|0)+.5,0];if(NAV(v)){const m=mers(v).indexOf(c/100|0),s=c%100;return[s%10-4.5+(m?5.9:-5.9),0,(s/10|0)-4.5]}const[x,y]=xy(v,c);return[x-(d.l-1)/2,0,y-(d.h-1)/2]}
  const texture=(T,svg,l,h,cb)=>{const n=window.TELE?80:128,c=document.createElement('canvas');c.width=l*n;c.height=h*n;const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=window.TELE?2:8;const i=new Image();i.onload=()=>{c.getContext('2d').drawImage(i,0,0,c.width,c.height);t.needsUpdate=true;cb()};i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${c.width}" height="${c.height}" viewBox="0 0 ${l*100} ${h*100}">${svg}</svg>`);return t};
  function def(v){const d=D(v),jeu=v.jeu,s=sens(v),nav=NAV(v),w=nav?11:d.l/2+.6,h=nav?5.2:d.debout?1:d.h/2+.6,moi0=mers(v)[0];
    return{boite:d.debout?{x:[-4,4],z:[-1,1],h:6.6}:{x:[-w,w],z:[-h,h],h:d.hauteur*1.35},vue:d.vue,
      construire(T,rac,mat,m){m.P2={};m.K2=new T.Group();rac.add(m.K2);const fixe=new T.Group();rac.add(fixe);
        if(nav)[0,1].forEach(k=>{const j=mers(v)[k],x=k?5.9:-5.9,c=DESSINS.maille(T,new T.BoxGeometry(10.7,.4,10.7),mat(j?'#f3b32a':'#e4472b')),p=new T.Mesh(new T.PlaneGeometry(10,10),new T.MeshLambertMaterial({map:texture(T,d.fond(),10,10,()=>m.reveiller(300))}));c.position.set(x,-.22,0);p.rotation.x=-Math.PI/2;p.position.set(x,.002,0);p.receiveShadow=true;fixe.add(c,p)});
        else d.socle(T,fixe,mat,m);
        if(m.dessus){m.dessus.material.map=texture(T,d.fond(s),d.l,d.h,()=>m.reveiller(300));m.dessus.material.needsUpdate=true}
        m.fondre(fixe);
        /* une case invisible par case, pour le doigt */
        const inv=mat('#000',{transparent:true,opacity:0,depthWrite:false}),pl=new T.PlaneGeometry(1,1),bx=new T.BoxGeometry(1,7.4,1);
        const N=nav?200:d.debout?7:d.l*d.h;for(let c=0;c<N;c++){if(jeu==='moulin'&&!REGLES.moulin.PTS.includes(c))continue;const o=new T.Mesh(d.debout?bx:pl,inv),p=pos3(v,c);if(d.debout)o.position.set(p[0],3.4,0);else{o.rotation.x=-Math.PI/2;o.position.set(p[0],.02,p[2])}o.userData={nom:c,transparent:1};rac.add(o)}},
      actif:c=>{const w=S.view;if(!w||!w.g||w.jeu!==jeu||!aMoi(w))return false;const K=marques(w);return d.debout?coups(w).some(x=>x.ch[0]%7===c%7):/peut|but|via|prend|tir/.test(K[c]||'')},
      choisir:c=>toucher(c)}}
  function marques3(v,m){const T=m.T,K=marques(v),g=m.K2,d=D(v),k=JSON.stringify(K);if(m.cleK===k)return;m.cleK=k;while(g.children.length)g.remove(g.children[0]);
    const tuile=(c,col,o=.8,t=.98)=>{const p=pos3(v,c),q=new T.Mesh(DESSINS.garder('tu'+t,()=>new T.PlaneGeometry(t,t)),m.mat(col,{transparent:true,opacity:o,depthWrite:false}));q.rotation.x=-Math.PI/2;q.position.set(p[0],.008+g.children.length*.0002,p[2]);q.receiveShadow=true;q.renderOrder=1;g.add(q)},
      rond=(c,r,col,y=.03,h=.03)=>{const p=pos3(v,c),q=new T.Mesh(DESSINS.garder('ro'+r+h,()=>new T.CylinderGeometry(r,r,h,24)),m.mat(col));q.position.set(p[0],y,p[2]);g.add(q)},
      anneau=(c,r,col,y=.04)=>{const p=pos3(v,c),q=new T.Mesh(DESSINS.garder('an3'+r,()=>new T.TorusGeometry(r,.04,8,32)),m.mat(col));q.rotation.x=Math.PI/2;q.position.set(p[0],y,p[2]);g.add(q)};
    for(const c in K){const k=K[c].split(' '),y=k.includes('x');
      if(d.debout){if(k.includes('gagne')){const p=pos3(v,c),q=new T.Mesh(DESSINS.garder('gq',()=>new T.TorusGeometry(.4,.05,8,32)),m.mat('#fffaf0'));q.position.set(p[0],p[1],.24);g.add(q)}
        if(k.includes('but')){const p=pos3(v,c),q=new T.Mesh(DESSINS.garder('fl',()=>new T.ConeGeometry(.2,.32,3)),m.mat(v.g.E.t?'#8fbcd3':'#f3b32a'));q.rotation.x=Math.PI;q.position.set(p[0],6.5,0);g.add(q)}continue}
      const rondes=v.jeu==='moulin';
      if(k.includes('echec'))tuile(c,'#e4472b',.95);else if(k.includes('sel'))rondes?anneau(c,.46,'#f3b32a',.05):tuile(c,'#f3b32a',1);else if(k.includes('der'))NAV(v)?anneau(c,.44,'#f3b32a'):rondes?anneau(c,.46,'#f6d27e',.02):tuile(c,'#f3b32a',.5);
      if(k.includes('doit'))anneau(c,.45,'#f3b32a');if(k.includes('prend'))anneau(c,.46,'#1c1b22',.06);
      if(k.includes('plein'))anneau(c,.44,'#e4472b',.05);else if(k.includes('but'))rond(c,rondes?.2:.15,v.jeu==='reversi'?'#f6d27e':v.g.E.t&&v.jeu!=='echecs'&&v.jeu!=='dames'?'#2f6db0':'#1c1b22');if(k.includes('via'))rond(c,.09,'#1c1b22')}
    /* le doigt passe au travers des repères */g.children.forEach(q=>q.userData.fantome=1);
    m.reveiller(300)}
  async function volume(v,neuf){if(!$('.klz .p3d'))return;const cle=['kl',v.jeu,sens(v),NAV(v)?mers(v)[0]:'',cleP(v.g)].join('/');X3=cle;
    const m=await P3D.monter(cle,def(v));if(!m||X3!==cle||!S.view||!S.view.g||S.view.jeu!==v.jeu)return;v=S.view;
    if(!m.pret){m.pret=true;m.ambiance({ciel:D(v).ciel,sol:D(v).ciel,force:2.05,ambiante:1.65,az:-32,el:56});if(m.dessus)m.dessus.userData.transparent=1}
    cadrer3(v,m);noms3(v,m);
    const T=m.T,P=m.P2,d=D(v),L=NAV(v)?flotte(v):SUIVI.L,vus={},der=v.g.D;
    for(const o of L){vus[o.id]=1;let e=P[o.id];const but=pos3(v,o.c),neuf=!e;
      const faire=()=>{const x=o.bat?DESSINS.bateau3(T,m,o.bat[2],o.i,o.j):d.forme(T,m,o.t,o.j);x.userData.nom=o.c;x.userData.look=o.t+'/'+o.j;if(o.bat&&o.bat[1]===10)x.rotation.y=-Math.PI/2;if(v.jeu==='echecs'&&o.t===2)x.rotation.y=(o.j===sens(v)?-.35:.35);m.racine.add(x);x.position.set(...but);return x};
      if(neuf){e=P[o.id]=faire();if(o.bat)e.position.y=0;
        if(SUIVI.joue&&o.neuf){if(d.debout){const h=6.9-but[1];m.anime(190+h*62,k=>{const c=k<.8?(k/.8)**2:1-Math.sin((k-.8)/.2*Math.PI)*.05;e.position.y=6.9-h*c},{facile:x=>x}).then(()=>SFX.jouer('tac'))}else m.anime(260,k=>{e.position.y=(1-k)*1.2},{facile:P3D.sortie})}
        else if(NAV(v)&&!o.bat&&der&&der.ch[0]+100*(1-der.t)===o.c)m.anime(420,(_,k)=>{e.position.y=(1-k)*(1-k)*4;e.scale.setScalar(.5+k*.5)},{facile:x=>x})}
      else if(o.bat){if(o.coule&&!e.userData.co){e.userData.co=1;m.anime(900,k=>{e.position.y=-.16*k;e.rotation.z=.09*k})}}
      else if(o.ch&&e.userData.k!==v.g.k){const ch=o.ch.map(c=>pos3(v,c)),n=ch.length-1,saute=v.jeu==='echecs'&&(o.av===2||v.g.D.pris.length)||n>1||v.jeu==='dames'&&v.g.D.pris.length,re=o;
        m.anime(Math.max(300,n*300),(_,k)=>{const s=k*n,i=Math.min(n-1,Math.floor(s)),q=P3D.doux(k>=1?1:s-i),a=ch[i],b=ch[i+1];e.position.set(a[0]+(b[0]-a[0])*q,(saute?.75:.12)*Math.sin(Math.min(1,k>=1?0:s-i)*Math.PI),a[2]+(b[2]-a[2])*q)},{facile:x=>x}).then(()=>{e.position.set(...ch[n]);if(re.t!==re.av&&P[re.id]===e){m.racine.remove(e);const y=P[re.id]=faire();y.userData.k=v.g.k;m.anime(300,k=>y.scale.setScalar(.6+.4*k))}})}
      else if(o.tour&&e.userData.k!==v.g.k&&e.userData.tourne){const c=e.userData.tourne,a=o.j?0:Math.PI,z=o.j?Math.PI:Math.PI*2;setTimeout(()=>m.anime(330,k=>{c.rotation.x=a+(z-a)*k;e.position.y=Math.sin(k*Math.PI)*.55}).then(()=>{c.rotation.x=o.j?Math.PI:0}),o.tour*70)}
      else if(!o.ch&&!o.tour){e.position.x=but[0];e.position.z=but[2]}
      e.userData.k=v.g.k;e.userData.nom=o.c}
    for(const id in P)if(!vus[id]){const e=P[id];delete P[id];const n=SUIVI.joue&&v.g.D?Math.max(1,v.g.D.ch.length-1):0;if(!n){m.racine.remove(e);continue}
      setTimeout(()=>{if(P3D.monde!==m)return;const y=e.position.y;m.anime(260,k=>{e.scale.setScalar(Math.max(.01,1-k));e.position.y=y+k*.6}).then(()=>m.racine.remove(e))},Math.max(150,n*300-140))}
    marques3(v,m);m.reveiller(500)}
  function noms3(v,m){const z=$('.klz .p3d');if(z)document.querySelectorAll('.klmer').forEach((e,i)=>{const p=m.ecran([i?5.9:-5.9,0,-5.5]);e.style.left=p.x+z.offsetLeft+'px';e.style.top=p.y+z.offsetTop+'px'})}
  /* le plateau entier dans la partie visible ; un jeu debout se regarde de face, à mi-hauteur */
  function cadrer3(v,m){const z=$('.klz .p3d');if(!z)return;const L=z.clientWidth,h=z.clientHeight,k=L+'/'+h;if(m.cadreK===k)return;m.cadreK=k;const haut=petit()?6:v.ecran?20:58;m.marges({g:16,d:16,h:haut,b:NAV(v)&&!petit()?30:14});
    if(D(v).debout){const a=(L-32)/(h-haut-14),t=.536*(h-haut-14)/h,d=Math.max(7.9/t,9.4/(t*a))+1.2;m.camera({cible:[0,3.1,0],dist:d/Math.max(1,1.35/a),az:L>h?-14:-8,el:13},0)}
    else m.ensemble(0)}
  let X3='';

  /* ---------- autour du plateau ---------- */
  const tetOrdi=n=>`<i class="klordi n${n}">${n===1?`<span>${visage('M')}</span><span>${visage('N')}</span>`:visage(n?'N':'M')}</i>`;
  /* ce que chacun a pris, ou ce qu'il lui reste */
  function butin(v,j){const g=v.g,E=g.E;if(g.ph==='place')return g.ok.includes(g.J[j])?'Flotte prête':'Place ses bateaux';
    if(v.jeu==='echecs'){const n=[0,8,2,2,2,1],L=[];for(let t=5;t;t--){let k=n[t]-E.b.filter(p=>p===(j?t:-t)).length;while(k-->0)L.push(`<svg viewBox="8 0 84 98">${DESSINS.echecs.piece(t,1-j)}</svg>`)}return L.length?`<span class="klpr">${L.join('')}</span>`:J(v).camps[j]}
    if(v.jeu==='dames'){const n=20-E.b.filter(p=>j?p>0:p<0).length;return `${J(v).camps[j]}${n?` · ${pl(n,'prise')}`:''}`}
    if(v.jeu==='moulin'){const n=9-E.m[1-j]-E.b.filter(p=>j?p>0:p<0).length;return `${E.m[j]?`Encore ${E.m[j]} à poser`:J(v).camps[j]}${n>0?` · ${pl(n,'prise')}`:''}`}
    if(NAV(v)){const F=E.f[1-j],T=E.tirs[1-j];const co=F?F.map((b,i)=>!!b&&REGLES.navale.coule(b,T)):[];return `<span class="klfl" role="img" aria-label="${co.filter(Boolean).length} bateaux coulés sur 5">${REGLES.navale.TAILLES.map((n,i)=>`<i class="${co[i]?'co':''}" style="--n:${n}"></i>`).join('')}</span>`}
    return J(v).camps[j]}
  function fiche(v,j){const g=v.g,id=g.J[j],E=g.E,la=g.ph==='coup'&&E.t===j,p=ORDI(id)?null:jp(id),n=v.jeu==='reversi'?REGLES.reversi.compte(E.b)[j]:null;
    return `<section class="klj ${la?'la':''} ${g.res?g.res.w===j?'gagne':g.res.w>=0?'perdu':'':''} ${p&&!p.on?'off':''}">${p?pav(p,64):tetOrdi(+id.slice(5))}<div><b>${nom(v,j)}</b><small>${butin(v,j)}</small></div>${n!=null?`<strong class="kln">${n}</strong>`:''}${g.T?`<strong class="${la?'chrono':'klt'}">${la?chronoTexte():fmt(g.T[j]/1000)}</strong>`:''}${la&&!g.T&&n==null?'<em aria-hidden="true"></em>':''}</section>`}
  const RAISON={mat:'Échec et mat',pat:'Pat : plus aucun coup permis',repetition:'Trois fois la même position',cinquante:'Cinquante coups sans prise',vingtcinq:'Vingt-cinq coups de dames sans prise',materiel:'Plus assez de pièces pour mater',finale:'Plus personne ne peut forcer la victoire',tout:'Plus une seule pièce en face',bloque:'Plus aucun coup possible en face',quatre:'Quatre à la suite',plein:'La grille est pleine',deux:'Plus que deux pions en face',flotte:'Toute la flotte est coulée',abandon:'Par abandon',temps:'Le temps est écoulé',absent:'L’autre joueur est parti',accord:'D’un commun accord'};
  function etat(v){const g=v.g,E=g.E,x=sel(v),m=moi(v),a=aMoi(v),autre=g.J[E.t],qui=ORDI(autre)?ORDIS[+autre.slice(5)]:esc(jp(autre).name);
    if(g.ph==='place'){if(m<0)return['Les flottes se cachent','Chacun place ses bateaux en secret.'];return g.ok.includes(v.moi)?['Flotte prête',`${nom(v,1-m)} place encore ses bateaux.`]:['Place ta flotte',petit()?'Touche un bateau, puis sa nouvelle case. Touche-le encore pour le tourner.':'Clique sur un bateau, puis sur sa nouvelle case. Reclique dessus pour le tourner.']}
    if(g.res){const w=g.res.w,r=v.jeu==='reversi'&&g.res.r==='compte'?REGLES.reversi.compte(E.b).sort((a,b)=>b-a).join(' à '):RAISON[g.res.r];return[w<0?'Partie nulle':g.J[w]===v.moi?'Tu gagnes !':ORDI(g.J[w])?`${ORDIS[+g.J[w].slice(5)]} ${g.J[w]==='ordi-1'?'l’emportent':'l’emporte'}`:`${esc(jp(g.J[w]).name)} gagne !`,r]}
    if(x.promo)return['Ton pion est arrivé','Il devient…'];
    if(x.P)return['Moulin !','Touche le pion adverse à retirer.'];
    if(!a){const d=g.D&&g.D.x,n=ORDI(autre);return[n?`${qui} ${autre==='ordi-1'?'réfléchissent':'réfléchit'}…`:`Au tour ${de(qui)}`,NAV(v)&&d&&g.D.t===E.t?(g.D.co?'Coulé ! Et ça continue.':'Touché ! Et ça continue.'):E.passe===m&&m>=0?'Tu n’avais aucun coup possible : tu passes.':m<0&&g.F.includes(v.moi)&&g.F.indexOf(v.moi)>1&&g.i<g.n?(g.F.indexOf(v.moi)===2?'Tu joues la prochaine partie.':'Regarde bien, ton tour viendra.'):'']}
    const L=coups(v);let s='';
    if(v.jeu==='echecs'){if(REGLES.echecs.echec(E))return['Échec au roi !','Mets ton roi à l’abri.'];s=g.k<2?'Touche une pièce pour voir où elle peut aller.':''}
    if(v.jeu==='dames'){if(L[0]&&L[0].pris.length)return[L[0].pris.length>1?`Rafle de ${L[0].pris.length} !`:'Tu dois prendre',x.non==='prise'?'Celle-ci ne peut pas prendre : joue une pièce entourée.':'Joue une des pièces entourées.'];s=g.k<2?'Touche un pion, puis sa case d’arrivée.':''}
    if(v.jeu==='reversi')s=E.passe===1-m?`${nom(v,1-m)} n’avait aucun coup : tu rejoues.`:'Les points montrent où tu peux poser.';
    if(v.jeu==='quatre')s='Touche une colonne pour y lâcher ton jeton.';
    if(v.jeu==='moulin')s=E.m[m]?'Pose un pion sur un point libre.':REGLES.moulin.vole(E,m)?'Plus que trois pions : tu peux voler partout !':'Fais glisser un pion le long d’un trait.';
    if(NAV(v))s=g.D&&g.D.t===m&&g.D.x?(g.D.co?'Coulé ! Tu rejoues.':'Touché ! Tu rejoues.'):g.D&&g.D.x===false?'À l’eau. À toi de tirer.':'Choisis une case de la mer d’en face.';
    return['À toi de jouer',s]}
  function actions(v){const g=v.g,x=sel(v),m=moi(v),b=(a,t,c='klbt',o='')=>`<button class="${c}" data-a="${a}" ${o}>${t}</button>`;
    if(g.ph==='place')return m>=0&&!g.ok.includes(v.moi)?b('dmpret','C’est prêt','btn')+b('dmmelange','Mélanger','btn b2'):'';
    if(g.res)return g.ph==='fin'?hote('again',g.seul?'Rejouer':'La revanche')+hote('lobby','Choisir un autre jeu','btn b2')+(v.host?'':`<p>${v.tele&&v.chef?esc(jp(v.chef).name):'L’hôte'} choisit la suite.</p>`):hote('next',g.i<g.n?'Partie suivante':'Voir les résultats');
    if(m<0||g.ph!=='coup')return '';
    if(x.promo)return `<div class="klpm">${x.promo.map((c,i)=>`<button data-a="dmpromo" data-v="${i}" aria-label="${['','','Cavalier','Fou','Tour','Dame'][c.pr]}"><svg viewBox="0 0 100 100">${DESSINS.echecs.piece(c.pr,m)}</svg></button>`).join('')}</div>`;
    if(g.nul===g.J[1-m])return `<p>${nom(v,1-m)} propose la nulle.</p>`+b('dmnulle','Accepter','btn')+b('dmnon','Refuser','btn b2');
    if(x.quitte)return '<p>Abandonner la partie ?</p>'+b('dmabandon','Oui, j’abandonne','btn')+b('dmreste','Non, je joue','btn b2');
    return (g.seul&&!NAV(v)&&g.ret>1&&aMoi(v)?b('dmretour','Reprendre mon coup'):'')+(J(v).nulle&&!g.seul&&!isBot(g.J[1-m])?b('dmnulle',g.nul===v.moi?'Nulle proposée':'Proposer la nulle','klbt',g.nul===v.moi?'disabled':''):'')+b('dmquitte','Abandonner')}
  const vues=v=>!P3D.dispo||v.tele||v.g.ph==='place'?'':`<button class="klbt" data-a="dmvue" aria-label="${en3d(v)?'Vue à plat':'Vue en 3D'}"><i>${en3d(v)?'Vue à plat':'Vue en 3D'}</i><em>${en3d(v)?'À plat':'En 3D'}</em></button>`;
  const notes=v=>{const N=v.g.N;if(!N.length)return '';const L=[];for(let i=0;i<N.length;i+=2)L.push(`<li><b>${i/2+1}</b><span>${N[i]}</span><span>${N[i+1]||''}</span></li>`);return L.join('')};
  const HAUT=v=>{const m=moi(v);return m<0?1:1-m};

  function morceaux(v){const h=HAUT(v),[t,s]=etat(v);return{klh:fiche(v,h),klq:fiche(v,1-h),kle:`<h1>${t}</h1>${s?`<p>${insec(s)}</p>`:''}`,kla:actions(v),klx:vues(v)+(v.g.n>1?`<b>Partie ${v.g.i}/${v.g.n}</b>`:''),kln:notes(v)}}
  function rafraichir(){const v=S.view;if(!v||!v.g||!$('#klh'))return;const P=morceaux(v);for(const k in P){const z=$('#'+k);if(z&&z.der!==P[k]){z.der=P[k];z.innerHTML=P[k];if(k==='kln')z.scrollTop=1e6}}
    if(v.g.ph==='place'&&moi(v)>=0)return dessinerFlotte(v);
    const c=$('.klz');if(c)c.classList.toggle('moi',aMoi(v));if($('.klz .p3d')&&P3D.dispo)volume(v);else plat(v)}
  function render(v){if(v.g.ph==='fin'&&v.g.n>1){const g=v.g,t=Math.max(...Object.values(g.scores)),W=v.players.filter(p=>g.scores[p.id]===t&&t>0);g.titre=W.length===1?W[0].id===v.moi?'Tu gagnes le tournoi !':`${esc(W[0].name)} gagne le tournoi !`:'Égalité au sommet !';return finPartie(v)}
    suivre(v);const g=v.g,P=morceaux(v),z=(k,cl='',t='div')=>`<${t} id="${k}" class="${cl}">${P[k]}</${t}>`,m=moi(v),d3=en3d(v),place=g.ph==='place';
    const B=NAV(v)?place?(m>=0?`<figure><figcaption>Ta mer</figcaption>${plateau2(v,m)}</figure>`:`<div class="klatt">${duo()}</div>`):mers(v).map(j=>`<figure><figcaption>${m<0?`La mer ${de(nom(v,j))}`:j===m?'Ta mer':`La mer ${de(nom(v,j))}`}</figcaption>${plateau2(v,j)}</figure>`).join(''):plateau2(v);
    return `<div class="kl kl-${v.jeu} ${g.res?'klfini':''} ${place?'place':''} ${d3?'':'aplat'}" style="--ciel2:${D(v).ciel}"><aside class="klc">${z('klh')}${z('klx','klx')}${z('kln','klno','ol')}<div class="klt2">${z('kle','kle')}${z('kla','kla')}</div>${z('klq')}</aside><div class="klz ${aMoi(v)?'moi':''}">${d3?`<div class="p3d"></div>${NAV(v)?`<p class="klmer g">La mer ${de(nom(v,mers(v)[0]))}</p><p class="klmer d">${m<0?`La mer ${de(nom(v,1))}`:'Ta mer'}</p>`:''}`:B}</div></div>`}
  function apres(v){if(!$('#klh'))return;mesurer(v);suivre(v);const P=morceaux(v);for(const k in P)$('#'+k).der=P[k];rafraichir();const n=$('#kln');n.scrollTop=1e6;X.sig=sig(v);
    /* la première image d'une 3D peut arriver un peu après */
    sonner(v)}
  const sig=v=>[v.jeu,cleP(v.g),v.g.ph,v.host,v.moi,SFX.on,SFX.voix,MUSIC.on,P3D.dispo,moi(v),en3d(v),v.players.map(p=>p.id+p.on+p.name+JSON.stringify(p.av)).join()].join('|');
  let sonK='';
  function sonner(v){const g=v.g,k=[cleP(g),g.k].join('/');if(k===sonK)return;const suite=sonK.split('/').slice(0,-1).join('/')===cleP(g);sonK=k;if(!suite||!g.D)return;
    const E=g.E;if(NAV(v))setTimeout(()=>SFX.jouer(g.D.x?(g.D.co?'annonce':'elimine'):'tic'),320);
    else if(v.jeu!=='quatre'){SFX.jouer('tac');if(g.D.pris.length)setTimeout(()=>SFX.jouer('elimine'),260)}
    const dire=(q,n)=>{const L=REPLIQUES[q];if(L&&!SFX.muet&&!g.res)DUO.plusTard(()=>DUO.dire(L[n%L.length]),500)};
    if(v.jeu==='echecs'&&!g.res&&REGLES.echecs.echec(E)&&g.k%3===0)dire('klechec',g.k);
    else if(v.jeu==='dames'&&g.D.pris.length>2)dire('klrafle',g.k);
    else if(v.jeu==='reversi'&&g.D.to&&g.D.to.length>8)dire('klrafle',g.k);
    else if(g.D.co)dire('klcoule',g.k)}
  function maj(v){if(!$('#klh')||X.sig!==sig(v))return false;suivre(v);if(S.dmk!==v.g.k)S.dmk=v.g.k;rafraichir();sonner(v);return true}

  /* ---------- la flotte ---------- on la compose sur son écran, puis on l'envoie */
  const maFlotte=v=>{const k=cleP(v.g);if(!X.flotte||X.fc!==k){X.fc=k;X.flotte=REGLES.navale.hasard();X.fs=null}return X.flotte};
  function dessinerFlotte(v){const g=v.g,m=moi(v),pret=g.ok.includes(v.moi),F=pret?g.E.f[m]:maFlotte(v),b=$('.klb');if(!b)return;
    plat({...v,g:{...g,E:{...g.E,f:[m?null:F,m?F:null],tirs:g.E.tirs}}});b.classList.toggle('fixe',pret);
    for(const id in b.poses){const i=+id.slice(2),e=b.poses[id],[c,s,n]=F[i];e.classList.toggle('sel',!pret&&X.fs===i);
      if(e.pose2!==c+'/'+s){e.pose2=c+'/'+s;e.innerHTML=`<svg viewBox="0 0 ${s===1?n*100:100} ${s===1?100:n*100}"><g ${s===1?'':'transform="translate(100 0) rotate(90)"'}>${DESSINS.bateau2(n,i,m)}</g></svg>`;e.style.width=(s===1?n:1)*10+'%';e.style.height=(s===1?1:n)*10+'%';e.style.left=c%10*10+'%';e.style.top=(c/10|0)*10+'%'}}}
  /* le bateau suit le doigt au plus près : on le ramène dans la grille, et on refuse ce qui chevauche */
  function poser(v,i,c,s){const N=REGLES.navale,F=maFlotte(v).map(x=>x.slice()),n=F[i][2];let x=c%10,y=c/10|0;if(s===1)x=Math.min(x,10-n);else y=Math.min(y,10-n);F[i]=[x+y*10,s,n];if(!N.valide(F))return false;X.flotte=F;return true}
  function placer(v,cell){if(moi(v)<0||v.g.ok.includes(v.moi))return;const c=cell%100,F=maFlotte(v),N=REGLES.navale,i=F.findIndex(b=>N.cases(b).includes(c));
    if(i>=0){if(X.fs===i){const[a,s,n]=F[i];/* il tourne autour de la case touchée, ou au plus près */const k=N.cases(F[i]).indexOf(c),t=s===1?10:1;let ok=false;for(const d of [k,0,1,2,3,4]){const q=c-d*t;if(q>=0&&(t===10||(q/10|0)===(c/10|0))&&(ok=poser(v,i,q,t)))break}SFX.jouer(ok?'valide':'tic')}else{X.fs=i;SFX.jouer('tic')}}
    else if(X.fs!=null)SFX.jouer(poser(v,X.fs,c,F[X.fs][1])?'valide':'tic');
    rafraichir()}

  /* ---------- glisser une pièce, sur le plateau à plat ---------- */
  let gl=null;const sous=(x,y)=>{const e=document.elementFromPoint(x,y);return e&&e.closest&&e.closest('[data-a=dmcase]')};
  document.addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('[data-a=dmcase]'),v=S.view;if(!b||!v||!v.g||e.button)return;const c=+b.dataset.v;
    if(v.g.ph==='place'){const i=X.flotte&&!v.g.ok.includes(v.moi)?X.flotte.findIndex(x=>REGLES.navale.cases(x).includes(c%100)):-1;if(i<0)return;const E=b.closest('.klb').poses;gl={e:Object.values(E).find((_,k)=>Object.keys(E)[k]==='b'+moi(v)+i),i,dc:c%100-X.flotte[i][0],x:e.clientX,y:e.clientY,b}}
    else if(!NAV(v)&&aMoi(v)&&coups(v).some(k=>k.ch.length>1&&k.ch[0]===c)){const o=SUIVI.L.find(o=>o.c===c);gl={e:o&&b.closest('.klb').poses[o.id],c,x:e.clientX,y:e.clientY,b}}});
  document.addEventListener('pointermove',e=>{if(!gl||!gl.e)return;const dx=e.clientX-gl.x,dy=e.clientY-gl.y;if(!gl.va){if(Math.hypot(dx,dy)<8)return;gl.va=true;gl.t=gl.e.style.transform;gl.e.classList.add('tenu');if(gl.c!=null&&X.s!==gl.c){X.s=gl.c;X.prog=[gl.c];X.P=X.promo=null;rafraichir()}}gl.e.style.transform=`translate(${dx}px,${dy}px) ${gl.t}`});
  const lache=e=>{const g=gl;gl=null;if(!g||!g.va)return;const z=e.type==='pointerup'&&sous(e.clientX,e.clientY),v=S.view;S.dmg=Date.now();g.e.classList.remove('tenu');g.e.style.transform=g.t;if(!v||!v.g)return;
    if(g.i!=null){if(z){X.fs=g.i;const c=+z.dataset.v%100-g.dc,s=X.flotte[g.i][1];SFX.jouer(c>=0&&c<100&&(s===10||(c/10|0)===((+z.dataset.v%100)/10|0))&&poser(v,g.i,c,s)?'valide':'tic')}return rafraichir()}
    if(z&&z!==g.b){const c=+z.dataset.v,k=SUIVI.L.find(o=>o.c===g.c);if(marques(v)[c]&&/but|via/.test(marques(v)[c])&&k&&g.e){/* la pièce est déjà arrivée : elle n'a pas à refaire le trajet */const[x,y]=xy(v,c);g.e.style.transition='none';g.e.style.transform=`translate(${x*100}%,${y*100}%)`;void g.e.offsetWidth;g.e.style.transition=''}toucher(c)}};
  document.addEventListener('pointerup',lache);document.addEventListener('pointercancel',lache);
  addEventListener('resize',()=>{const v=S.view;if(v&&v.g&&J(v).classique&&$('.klz')){mesurer(v);const m=P3D.monde;if(m&&m.K2)setTimeout(()=>{if(P3D.monde===m){cadrer3(v,m);noms3(v,m)}},120)}});

  DESSINS.bateau2=(n,i,j)=>DESSINS.navale.bateau(n,j?DESSINS.J:DESSINS.R,i);
  Object.assign(ACTIONS,{dmcase:c=>{if(Date.now()-(S.dmg||0)>80)toucher(c)},dmpromo:i=>{const v=S.view,x=sel(v);if(x.promo)jouer(v,x.promo[+i])},dmnulle:()=>envoyer({t:'dmnulle'}),dmnon:()=>envoyer({t:'dmnon'}),
    dmquitte(){X.quitte=true;rafraichir()},dmreste(){X.quitte=false;rafraichir()},dmabandon:()=>envoyer({t:'dmabandon'}),dmretour:()=>envoyer({t:'dmretour'}),
    dmmelange(){X.flotte=REGLES.navale.hasard();X.fs=null;SFX.jouer('valide');rafraichir()},dmpret(){SFX.jouer('valide');envoyer({t:'dmflotte',v:X.flotte})},
    dmvue(){sv('dm-vue',en3d(S.view)?'plat':'3d');render_()}});
  const render_=()=>APP.render();

  return{render,apres,maj,
    avant:v=>{if(P3D.dispo&&!manette(v)&&(v.ecran||!petit()||ld('dm-vue')==='3d'))P3D.charger().catch(()=>{})},
    ecran(v,g){if(g.ph==='place'||!g.res)return;const w=g.res.w,id=w>=0&&g.J[w],q=w<0?'klnulle':ORDI(id)?['klmidi','klduo','klminuit'][+id.slice(5)]:g.seul?'klbattu':g.ph==='fin'&&g.n>1?'victoire':'klgagne',L=REPLIQUES[q];if(L)DUO.plusTard(()=>DUO.dire(L[(g.k+g.i)%L.length]),1500)},
    bravo:(v,n)=>{const m=moi(v);return m<0?'Tu regardais. Et tu apprends !':n>200?'Tu gagnes la partie !':n?'Partie nulle.':'Perdu, cette fois.'},
    main(v,T){const g=v.g;if(moi(v)>=0)return '';const i=g.F.indexOf(v.moi);return T.attente(v,`${nom(v,0)} contre ${nom(v,1)}`,i===2&&g.i<g.n?'Regarde la télé. Tu joues la prochaine partie.':'Regarde la télé.')}};
})();
