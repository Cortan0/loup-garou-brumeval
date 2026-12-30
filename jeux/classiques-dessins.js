/* ====== Les grands classiques : les dessins ====== pour chaque jeu, le plateau et les pièces, à plat (SVG) et en 3D (formes simples).
   Tout est dessiné ici, rien n'est repris d'un jeu de pièces existant. L'unité est la case.
   DESSINS[jeu] : l, h la taille ; fond(sens) le plateau ; devant() ce qui passe par-dessus les pièces ; piece(type,camp) ; ciel la couleur autour ;
   en 3D : socle(T,s,mat,m), forme(T,m,type,camp) un groupe posé sur y=0. */
const DESSINS=(()=>{
  const CR='#f2e6cd',PA='#fffaf0',N='#1c1b22',R='#e4472b',J='#f3b32a',B='#1d4e89',C='#b5d6dc',V='#1f7a5c',O='#f2b49c';
  const cases=(l,h,a,b)=>{let d='';for(let y=0;y<h;y++)for(let x=0;x<l;x++)if((x+y)%2)d+=`M${x*100} ${y*100}h100v100h-100z`;return `<path fill="${a}" d="M0 0H${l*100}V${h*100}H0Z"/><path fill="${b}" d="${d}"/>`};
  const txt=(x,y,t,c,s=22)=>`<text x="${x}" y="${y}" font-family="Bricolage Grotesque,Arial,sans-serif" font-weight="800" font-size="${s}" fill="${c}">${t}</text>`;
  /* ---------- les pièces d'échecs ---------- */
  const SOCLE='M20 94V84Q20 77 29 77H71Q80 77 80 84V94Z',CORPS={
    1:'M50 18A16 16 0 0 1 60 47H67V56H60Q62 70 71 79H29Q38 70 40 56H33V47H40A16 16 0 0 1 50 18Z',
    2:'M29 79Q30 62 45 51Q46 46 41 46Q34 53 26 55Q17 55 15 47Q18 35 28 27Q29 16 35 7Q42 11 45 17Q76 19 79 51Q80 67 73 79Z',
    3:'M50 6A8 8 0 0 1 55 20Q71 33 71 47Q71 57 61 62L67 79H33L39 62Q29 57 29 47Q29 33 45 20A8 8 0 0 1 50 6Z',
    4:'M25 14H38V24H44V14H56V24H62V14H75V37L66 45V68L73 79H27L34 68V45L25 37Z',
    5:'M10 27L31 47L31 16L45 42L50 9L55 42L69 16L69 47L90 27L77 67L72 79H28L23 67Z',
    6:'M45 3H55V11H63V20H55V30Q64 22 73 25Q88 30 85 46Q82 59 70 66L73 79H27L30 66Q18 59 15 46Q12 30 27 25Q36 22 45 30V20H37V11H45Z'},
    PLUS={1:'',2:c=>`<circle cx="37" cy="33" r="4.500" fill="${c}"/><path d="M52 25Q68 31 69 52" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`,3:c=>`<path d="M57 30L47 45M39 65H61" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`,4:c=>`<path d="M36 45H64M36 68H64" stroke="${c}" stroke-width="6"/>`,
      5:c=>`<path d="M27 67H73" stroke="${c}" stroke-width="7"/><circle cx="50" cy="55" r="5" fill="${c}"/>`,6:c=>`<path d="M31 66H69M50 38V55" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`};
  const echec=(t,j)=>{const f=j?N:PA,k=j?J:R;return `<g stroke="${j?PA:N}" stroke-width="${j?3.5:5}" stroke-linejoin="round" fill="${f}"><path d="${CORPS[t]}"/><path d="${SOCLE}"/></g>${PLUS[t]?PLUS[t](k):''}<path d="M29 86H71" stroke="${k}" stroke-width="5"/>`};
  /* un disque épais, vu de haut, un peu de côté */
  const disque=(f,ombre,bord,dans='')=>`<circle cx="50" cy="55" r="40" fill="${ombre}"/><circle cx="50" cy="49" r="40" fill="${f}" stroke="${bord}" stroke-width="3"/>${dans}`;
  const couronne=(c,y=0)=>`<path transform="translate(0 ${y})" d="M28 36L40 47 50 28 60 47 72 36 67 65H33Z" fill="${c}"/>`;
  const VIS=(q,s)=>`<g transform="translate(50 49) scale(${s}) translate(-100 -100)" fill="${N}" color="${N}" class="vis">${VISAGE[q].replace(/<path class="ouvre"[^>]*>/,'')}</g>`;
  const RAIE=12;
  /* le cadre du jeu à la verticale : une planche percée */
  const trous=()=>{let d='M0 0H700V600H0Z';for(let y=0;y<6;y++)for(let x=0;x<7;x++)d+=`M${x*100+10} ${y*100+50}a40 40 0 1 0 80 0a40 40 0 1 0-80 0Z`;return d};
  /* les bateaux, à l'horizontale, l'avant à gauche ; un dessin par longueur */
  const bateau=(n,c,k)=>{const L=n*100,f=c,s=c===R?'#a83019':'#c4861a';return `<path d="M8 50Q${n>2?38:30} 16 ${n>2?82:66} 16H${L-22}Q${L-8} 16 ${L-8} 30V70Q${L-8} 84 ${L-22} 84H${n>2?82:66}Q${n>2?38:30} 84 8 50Z" fill="${N}"/><path d="M20 50Q44 26 84 26H${L-26}Q${L-18} 26 ${L-18} 34V66Q${L-18} 74 ${L-26} 74H84Q44 74 20 50Z" fill="${f}"/>`+
    (n===5?`<path d="M96 36H${L-34}V46H96ZM96 54H${L-34}V64H96Z" fill="${s}"/><path d="M250 30h90v18h-90z" fill="${PA}"/>`:n===4?`<path d="M150 34H270V66H150Z" fill="${PA}"/><circle cx="110" cy="50" r="13" fill="${N}"/><circle cx="318" cy="50" r="13" fill="${N}"/><circle cx="200" cy="50" r="11" fill="${s}"/>`:
      n===3?(k===2?`<ellipse cx="160" cy="50" rx="56" ry="13" fill="${s}"/><circle cx="160" cy="50" r="12" fill="${PA}"/>`:`<path d="M120 34H200V66H120Z" fill="${PA}"/><circle cx="232" cy="50" r="12" fill="${N}"/>`):`<path d="M92 36H142V64H92Z" fill="${PA}"/>`)};
  const LIG=REGLES.moulin.LI,PTS=REGLES.moulin.PTS;

  /* ---------- de quoi modeler ---------- */
  /* un tracé SVG (M L H V Q Z en absolu) devient une forme de three.js, y vers le haut */
  const tracer=(T,d,k,x0,y0)=>{const s=new T.Shape(),n=d.match(/[A-Z]|-?\d*\.?\d+/g);let i=0,c='',x=0,y=0;const X=v=>(v-x0)*k,Y=v=>(y0-v)*k;
    while(i<n.length){if(/[A-Z]/.test(n[i]))c=n[i++];if(c==='Z')continue;if(c==='H'){x=+n[i++];s.lineTo(X(x),Y(y))}else if(c==='V'){y=+n[i++];s.lineTo(X(x),Y(y))}
      else if(c==='Q'){const a=+n[i++],b=+n[i++];x=+n[i++];y=+n[i++];s.quadraticCurveTo(X(a),Y(b),X(x),Y(y))}else{x=+n[i++];y=+n[i++];c==='M'?s.moveTo(X(x),Y(y)):s.lineTo(X(x),Y(y));if(c==='M')c='L'}}return s};
  const maille=(T,g,mat)=>{const m=new T.Mesh(g,mat);m.castShadow=m.receiveShadow=true;return m};
  const G={},garder=(k,f)=>G[k]=G[k]||f(),tour=(T,k,P)=>garder(k,()=>new T.LatheGeometry(P.map(([a,b])=>new T.Vector2(a,b)),window.TELE?20:32));
  const PIED=[[0,0],[.36,0],[.36,.07],[.33,.11],[.29,.13],[.29,.17],[.24,.2]];
  const PROFIL={1:[...PIED,[.15,.32],[.12,.44],[.2,.47],[.2,.51],[.1,.53]],3:[...PIED,[.15,.36],[.11,.6],[.21,.64],[.21,.68],[.12,.7],[.18,.8],[.17,.9],[.09,1.03],[.03,1.08],[.06,1.12],[.05,1.17],[0,1.19]],
    4:[...PIED,[.2,.34],[.18,.6],[.26,.66],[.26,.84],[.18,.84],[.18,.76],[0,.76]],5:[...PIED,[.17,.4],[.12,.78],[.23,.83],[.23,.87],[.13,.9],[.17,1.02],[.27,1.17],[.2,1.15],[.1,1.2],[0,1.22]],6:[...PIED,[.17,.42],[.13,.84],[.25,.89],[.25,.94],[.14,.97],[.18,1.08],[.24,1.2],[.18,1.26],[0,1.3]]};
  function echec3(T,m,t,j){const g=new T.Group(),f=m.mat(j?'#2a2932':PA),k=m.mat(j?J:R),pose=(geo,mat,x=0,y=0,z=0)=>{const o=maille(T,geo,mat);o.position.set(x,y,z);g.add(o);return o};
    if(t===2){pose(tour(T,'e2',[...PIED,[.26,.24],[0,.24]]),f);const c=pose(garder('cheval',()=>{const x=new T.ExtrudeGeometry(tracer(T,CORPS[2],.0118,50,80),{depth:.17,bevelEnabled:true,bevelSize:.03,bevelThickness:.045,bevelSegments:2,curveSegments:8});x.translate(0,0,-.085);return x}),f,0,.21);c.rotation.y=j?-.6:.6;
        const o=garder('oeil',()=>new T.SphereGeometry(.035,10,8));[-1,1].forEach(z=>{const y=maille(T,o,k);y.position.set(-.155,.555,z*.125);c.add(y)})}
    else pose(tour(T,'e'+t,PROFIL[t]),f);
    pose(garder('bague',()=>new T.TorusGeometry(.295,.026,8,window.TELE?20:36)),k,0,.15).rotation.x=Math.PI/2;
    if(t===1)pose(garder('b1',()=>new T.SphereGeometry(.17,20,14)),f,0,.64);
    if(t===4)for(let i=0;i<4;i++){const a=i*Math.PI/2+Math.PI/4;pose(garder('crenau',()=>new T.BoxGeometry(.12,.1,.12)),f,Math.cos(a)*.21,.88,Math.sin(a)*.21).rotation.y=-a}
    if(t===3)pose(garder('b3',()=>new T.SphereGeometry(.06,12,8)),k,0,1.17);
    if(t===5){for(let i=0;i<8;i++){const a=i*Math.PI/4;pose(garder('b5',()=>new T.SphereGeometry(.05,10,8)),k,Math.cos(a)*.24,1.2,Math.sin(a)*.24)}pose(garder('b55',()=>new T.SphereGeometry(.075,12,10)),k,0,1.27)}
    if(t===6){pose(garder('cx',()=>new T.BoxGeometry(.075,.26,.075)),k,0,1.42);pose(garder('cy',()=>new T.BoxGeometry(.2,.075,.075)),k,0,1.45)}
    return g}
  const palet=(T,m,f,k,r=.39,h=.17)=>{const g=new T.Group();g.add(maille(T,tour(T,'p'+r+h,[[0,0],[r-.03,0],[r,.03],[r,h-.03],[r-.03,h],[r*.78,h],[r*.74,h-.025],[r*.6,h-.025],[r*.56,h],[0,h]]),m.mat(f)));
    if(k){const o=maille(T,garder('an'+r,()=>new T.TorusGeometry(r*.67,.018,6,28)),m.mat(k));o.rotation.x=Math.PI/2;o.position.y=h-.012;g.add(o)}return g};
  /* le plateau de bois : un socle d'encre, un filet, et le dessin à plat posé dessus */
  function planche(T,s,mat,m,k,bord,filet){const D=DESSINS[k],l=D.l,h=D.h,b=(L,H,P,c,y)=>{const o=maille(T,new T.BoxGeometry(L,H,P),mat(c));o.position.y=y;s.add(o)};
    b(l+1.1,.34,h+1.1,bord,-.23);b(l+.24,.06,h+.24,filet,-.045);
    m.dessus=new T.Mesh(new T.PlaneGeometry(l,h),new T.MeshLambertMaterial({color:'#fff'}));m.dessus.rotation.x=-Math.PI/2;m.dessus.position.y=.001;m.dessus.receiveShadow=true;m.dessus.userData.transparent=1;s.add(m.dessus)}

  return{
    CR,PA,N,R,J,B,C,V,O,RAIE,tracer,maille,garder,
    echecs:{l:8,h:8,ciel:'#b5d6dc',piece:echec,forme:echec3,vue:{az:0,el:57,portrait:{az:0,el:66}},hauteur:1,socle:(T,s,mat,m)=>planche(T,s,mat,m,'echecs',N,J),
      fond:sens=>cases(8,8,'#f2e6cd','#5c93c4')+Array.from({length:8},(_,i)=>txt(6,i*100+24,sens?i+1:8-i,i%2?'#f2e6cd':'#2f6296')+txt(i*100+82,794,'abcdefgh'[sens?7-i:i],i%2?'#2f6296':'#f2e6cd')).join('')},
    dames:{l:10,h:10,ciel:'#f6d27e',vue:{az:0,el:54,portrait:{az:0,el:66}},hauteur:.4,socle:(T,s,mat,m)=>planche(T,s,mat,m,'dames',N,PA),
      fond:()=>cases(10,10,'#f2e6cd','#e4603f'),
      piece:(t,j)=>{const f=j?N:PA,o=j?'#4b4a57':'#c9b88f',k=j?J:R,r=`<circle cx="50" cy="49" r="27" fill="none" stroke="${k}" stroke-width="4"/>`;return t===2?`<g transform="translate(0 6)">${disque(f,o,j?PA:N)}</g><g transform="translate(0 -8)">${disque(f,o,j?PA:N,couronne(k,2))}</g>`:disque(f,o,j?PA:N,r)},
      forme(T,m,t,j){const f=j?'#2a2932':PA,k=j?J:R,g=palet(T,m,f,k);if(t===2){const h=palet(T,m,f,null);h.position.y=.17;g.add(h);const c=echecCouronne(T,m,k);c.position.y=.34;g.add(c)}return g}},
    reversi:{l:8,h:8,ciel:'#bcd9c0',vue:{az:0,el:56,portrait:{az:0,el:68}},hauteur:.3,socle:(T,s,mat,m)=>planche(T,s,mat,m,'reversi',N,R),
      fond:()=>{let d='';for(let i=1;i<8;i++)d+=`M${i*100} 0V800M0 ${i*100}H800`;return `<path fill="${V}" d="M0 0H800V800H0Z"/><path d="${d}" stroke="#0f5a41" stroke-width="6"/><g fill="#0f5a41"><circle cx="200" cy="200" r="11"/><circle cx="600" cy="200" r="11"/><circle cx="200" cy="600" r="11"/><circle cx="600" cy="600" r="11"/></g>`},
      piece:(t,j)=>j?disque(PA,N,N,`<circle cx="50" cy="49" r="24" fill="none" stroke="${R}" stroke-width="4"/>`):disque(N,PA,PA,`<circle cx="50" cy="49" r="24" fill="none" stroke="${J}" stroke-width="4"/>`),
      /* une face de chaque couleur : le pion se retourne vraiment */
      forme(T,m,t,j){const g=new T.Group(),c=new T.Group();c.position.y=.09;g.add(c);g.userData.tourne=c;const cy=garder('rv',()=>new T.CylinderGeometry(.4,.4,.085,window.TELE?24:40)),an=garder('rva',()=>new T.TorusGeometry(.24,.016,6,28));
        [['#2a2932',1,J],[PA,-1,R]].forEach(([f,y,k])=>{const o=maille(T,cy,m.mat(f));o.position.y=y*.0425;c.add(o);const a=maille(T,an,m.mat(k));a.rotation.x=Math.PI/2;a.position.y=y*.085;c.add(a)});c.rotation.x=j?Math.PI:0;return g}},
    quatre:{l:7,h:6,ciel:'#b5d6dc',vue:{az:-12,el:16,portrait:{az:-8,el:12}},hauteur:6.4,debout:true,
      fond:()=>`<path fill="#93bfc8" d="M0 0H700V600H0Z"/>`,devant:()=>`<path fill="${R}" fill-rule="evenodd" d="${trous()}"/><path fill="none" stroke="#a83019" stroke-width="5" d="${trous().slice(15)}"/>`,
      piece:(t,j)=>j?`<circle cx="50" cy="50" r="46" fill="#8fbcd3"/><path d="M62 6A46 46 0 1 1 18 82 52 52 0 0 0 62 6Z" fill="#5c93c4"/>${VIS('N',.38)}`:`<circle cx="50" cy="50" r="46" fill="${J}"/><circle cx="50" cy="50" r="38" fill="#f6c654"/>${VIS('M',.38)}`,
      socle(T,s,mat,m){const p=(L,H,P,c,x,y,z)=>{const o=maille(T,new T.BoxGeometry(L,H,P),mat(c));o.position.set(x,y,z);s.add(o)};
        const f=new T.Shape();f.moveTo(-3.65,-.1);f.lineTo(3.65,-.1);f.lineTo(3.65,6.12);f.lineTo(-3.65,6.12);f.lineTo(-3.65,-.1);for(let y=0;y<6;y++)for(let x=0;x<7;x++){const t=new T.Path();t.absarc(x-3,y+.5,.4,0,Math.PI*2,true);f.holes.push(t)}
        const geo=new T.ExtrudeGeometry(f,{depth:.09,bevelEnabled:false,curveSegments:window.TELE?10:18});for(const z of [.13,-.22]){const o=maille(T,geo,mat(R));o.position.z=z;s.add(o)}
        for(let x=0;x<=7;x++)p(.05,6,.26,'#a83019',x-3.5,3,0);
        p(.3,6.7,.62,N,-3.78,3.05,0);p(.3,6.7,.62,N,3.78,3.05,0);p(9,.26,2.6,N,0,-.24,0);p(8.7,.05,2.3,J,0,-.09,0)},
      forme(T,m,t,j){const g=new T.Group(),c=new T.Group();c.rotation.x=Math.PI/2;g.add(c);const a=(r,h,k,y=0)=>{const o=maille(T,garder('q'+r+h,()=>new T.CylinderGeometry(r,r,h,window.TELE?24:36)),m.mat(k));o.position.y=y;c.add(o)};a(.455,.17,j?'#8fbcd3':J);a(.32,.2,j?'#5c93c4':'#f6d27e');a(.15,.215,j?'#8fbcd3':R);return g}},
    moulin:{l:7,h:7,ciel:'#f2b49c',vue:{az:0,el:56,portrait:{az:0,el:68}},hauteur:.3,socle:(T,s,mat,m)=>planche(T,s,mat,m,'moulin',N,J),
      fond:()=>`<path fill="${CR}" d="M0 0H700V700H0Z"/><path d="M150 150H550V550H150Z" fill="${O}" opacity=".55"/><path d="M250 250H450V450H250Z" fill="${CR}"/><path d="${LIG.map(l=>`M${l[0]%7*100+50} ${(l[0]/7|0)*100+50}L${l[2]%7*100+50} ${(l[2]/7|0)*100+50}`).join('')}" stroke="${N}" stroke-width="9" stroke-linecap="square"/><g fill="${N}">${PTS.map(s=>`<circle cx="${s%7*100+50}" cy="${(s/7|0)*100+50}" r="17"/>`).join('')}</g><circle cx="350" cy="350" r="38" fill="${J}"/><path d="M362 316A38 38 0 1 1 326 380 44 44 0 0 0 362 316Z" fill="${N}"/>`,
      piece:(t,j)=>j?disque('#2f6db0','#163c69',N,`<path d="M58 26A24 24 0 1 1 34 68 28 28 0 0 0 58 26Z" fill="${C}"/>`):disque(R,'#a83019',N,`<path d="M50 26L56 42 72 36 63 50 74 62 57 60 50 75 43 60 26 62 37 50 28 36 44 42Z" fill="${J}"/>`),
      forme:(T,m,t,j)=>palet(T,m,j?'#2f6db0':R,j?C:J,.38,.2)},
    navale:{l:10,h:10,ciel:'#1d4e89',vue:{az:0,el:66,portrait:{az:0,el:68}},hauteur:.4,bateau,
      fond:()=>{let d='',o='';for(let i=1;i<10;i++)d+=`M${i*100} 0V1000M0 ${i*100}H1000`;for(let y=0;y<10;y++)for(let x=y%2;x<10;x+=2)o+=`M${x*100+22} ${y*100+58}q14-14 28 0t28 0`;
        return `<path fill="#5c93c4" d="M0 0H1000V1000H0Z"/><path d="${o}" fill="none" stroke="#78a9d3" stroke-width="7" stroke-linecap="round"/><path d="${d}" stroke="#3f78b0" stroke-width="5"/>`+Array.from({length:10},(_,i)=>txt(i*100+7,24,'ABCDEFGHIJ'[i],B)+(i?txt(7,i*100+24,i+1,B):'')).join('')},
      piece:t=>t==='eau'?`<circle cx="50" cy="50" r="17" fill="${PA}"/><circle cx="50" cy="50" r="30" fill="none" stroke="${PA}" stroke-width="6" opacity=".7"/>`:`<path d="M50 8L62 32 88 24 76 48 94 66 68 68 58 92 46 70 20 82 28 56 8 42 34 38Z" fill="${N}"/><path d="M50 24L58 42 74 38 66 52 78 64 60 62 54 78 46 62 30 68 38 54 24 44 42 44Z" fill="${J}"/><circle cx="51" cy="53" r="9" fill="${R}"/>`,
      forme(T,m,t){const g=new T.Group(),a=(geo,c,y)=>{const o=maille(T,geo,m.mat(c));o.position.y=y;g.add(o);return o};
        if(t==='eau'){a(garder('eau',()=>new T.TorusGeometry(.26,.05,8,24)),PA,.04).rotation.x=Math.PI/2;a(garder('eau2',()=>new T.SphereGeometry(.13,14,10)),PA,.1)}
        else{a(garder('feu',()=>new T.ConeGeometry(.3,.62,9)),R,.62);a(garder('feu2',()=>new T.ConeGeometry(.19,.5,9)),J,.86);a(garder('feu0',()=>new T.CylinderGeometry(.34,.38,.1,16)),N,.33)}return g}},
    /* un bateau modelé, couché le long de +x, l'avant à -x, la case 0 à l'origine */
    bateau3(T,m,n,k,j){const g=new T.Group(),c=j?J:R,s=j?'#c4861a':'#a83019',a=(geo,mt,x,y,z=0)=>{const o=maille(T,geo,m.mat(mt));o.position.set(x,y,z);g.add(o);return o},bo=(L,H,P)=>new T.BoxGeometry(L,H,P),cy=(r,h)=>new T.CylinderGeometry(r,r,h,18);
      const coque=(d,h,kx)=>{const f=tracer(T,`M8 50Q38 ${50-34*kx} 82 ${50-34*kx}H${n*100-10}V${50+34*kx}H82Q38 ${50+34*kx} 8 50Z`,.01,50,50),x=new T.ExtrudeGeometry(f,{depth:h,bevelEnabled:false,curveSegments:8});x.rotateX(-Math.PI/2);return x};
      a(coque('',.12,1),N,0,0);a(coque('',.16,.86),c,0,.12);const M=(n-1)/2;
      if(n===5){a(bo(3.7,.05,.46),PA,2.05,.3);a(bo(3.4,.02,.05),c,2.05,.335);a(bo(.6,.3,.16),s,2.6,.45,-.2);a(cy(.03,.4),N,2.6,.75,-.2)}
      else if(n===4){a(bo(1.2,.24,.4),PA,M,.4);a(bo(.6,.2,.3),s,M,.62);a(cy(.1,.3),N,M,.86);for(const x of [.55,2.7]){a(cy(.15,.16),N,x,.36);const t=a(cy(.04,.5),N,x-.25,.4);t.rotation.z=Math.PI/2}}
      else if(n===3&&k===2){a(bo(.7,.26,.28),s,M,.4);a(cy(.035,.5),PA,M+.12,.7)}
      else if(n===3){a(bo(.9,.24,.4),PA,M,.4);a(cy(.12,.34),s,M+.1,.68);a(cy(.13,.14),N,2.1,.35)}
      else{a(bo(.56,.26,.36),PA,.7,.4);a(cy(.03,.5),N,.7,.75)}
      return g}
  };
  function echecCouronne(T,m,k){const g=new T.Group();g.add(maille(T,garder('co',()=>new T.CylinderGeometry(.2,.17,.07,8)),m.mat(k)));for(let i=0;i<5;i++){const a=i/5*Math.PI*2,p=maille(T,garder('cop',()=>new T.ConeGeometry(.06,.14,6)),m.mat(k));p.position.set(Math.cos(a)*.17,.09,Math.sin(a)*.17);g.add(p)}g.children[0].position.y=.035;return g}
})();
