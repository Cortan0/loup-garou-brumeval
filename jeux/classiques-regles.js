/* ====== Les grands classiques : les règles et l'ordinateur ====== échecs, dames (règles françaises, 100 cases), reversi, quatre à la suite, moulin, bataille navale.
   Tout est écrit ici, sans rien prendre à un moteur existant. MOTEUR ne dépend de rien : il tourne dans la page, et dans un Worker quand l'ordinateur réfléchit.

   Une partie E est un objet simple : b le plateau, t le camp qui joue (0 commence, 1 répond), g le gagnant (-1 : nulle, absent : la partie continue), r la raison.
   Un coup c : ch les cases par où il passe, pris les cases vidées, et selon le jeu pr (promotion), ro (la tour du roque).
   debut() ; coups(E) les coups permis ; cle(c) le nom d'un coup, tel qu'il voyage ; jouer(E,c) rend la partie d'après, sans toucher à E ;
   penser(jeu,E,niveau) rend le coup de l'ordinateur (0 facile, 1 moyen, 2 difficile). */
const MOTEUR=function(){
  const MAT=100000,cle=c=>c.ch.join('-')+(c.pris&&c.pris.length?'x'+c.pris.join('.'):'')+(c.pr?'='+c.pr:'');
  /* la même position pour la troisième fois : partie nulle. h compte les positions depuis le dernier coup qu'on ne peut pas défaire */
  const repete=(E,avant,neuf,k)=>{const h=neuf?{}:Object.assign({},avant.h);h[k]=(h[k]||0)+1;E.h=h;if(h[k]>=3&&E.g==null){E.g=-1;E.r='repetition'}return E};
  const melange=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};

  /* ---------- échecs ---------- cases 0 à 63, a8 en 0 ; 1 pion, 2 cavalier, 3 fou, 4 tour, 5 dame, 6 roi ; en négatif pour les noirs */
  const echecs=(()=>{
    const D=[[0,-1],[0,1],[-1,0],[1,0],[-1,-1],[1,-1],[-1,1],[1,1]],dans=(x,y)=>x>=0&&x<8&&y>=0&&y<8,
      R=[],N=[],V=[];
    for(let s=0;s<64;s++){const x=s%8,y=s>>3;R.push(D.map(([a,b])=>{const l=[];for(let i=1;dans(x+a*i,y+b*i);i++)l.push(s+a*i+b*i*8);return l}));
      N.push([[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]].filter(([a,b])=>dans(x+a,y+b)).map(([a,b])=>s+a+b*8));V.push(D.filter(([a,b])=>dans(x+a,y+b)).map(([a,b])=>s+a+b*8))}
    /* la case s est-elle attaquée par le camp t ? */
    function attaque(b,s,t){const m=t?-1:1,x=s%8,p=s+(t?-8:8);
      if(p>=0&&p<64){if(x>0&&b[p-1]===m)return true;if(x<7&&b[p+1]===m)return true}
      for(const q of N[s])if(b[q]===2*m)return true;for(const q of V[s])if(b[q]===6*m)return true;
      for(let d=0;d<8;d++)for(const q of R[s][d]){const v=b[q]*m;if(!b[q])continue;if(v===5||v===(d<4?4:3))return true;break}
      return false}
    const roi=(b,t)=>b.indexOf(t?-6:6),echec=E=>attaque(E.b,roi(E.b,E.t),1-E.t);
    function pseudo(E,prises){const b=E.b,m=E.t?-1:1,L=[],
        met=(a,z)=>{const v=b[z]*m;if(v>0)return false;if(v<0)L.push({ch:[a,z],pris:[z]});else if(!prises)L.push({ch:[a,z],pris:[]});return !v};
      for(let s=0;s<64;s++){const p=b[s]*m;if(p<=0)continue;
        if(p===1){const y=s>>3,x=s%8,av=s-8*m,bout=m>0?1:6,dep=m>0?6:1,
            pion=(z,pris)=>{if(y===bout)for(const pr of prises?[5]:[5,4,3,2])L.push({ch:[s,z],pris,pr});else L.push({ch:[s,z],pris})};
          if(!b[av]){if(!prises||y===bout)pion(av,[]);if(!prises&&y===dep&&!b[av-8*m])L.push({ch:[s,av-8*m],pris:[]})}
          for(const d of [-1,1]){if(x+d<0||x+d>7)continue;const z=av+d;if(b[z]*m<0)pion(z,[z]);else if(z===E.ep)L.push({ch:[s,z],pris:[z+8*m]})}}
        else if(p===2)for(const z of N[s])met(s,z);
        else if(p===6){for(const z of V[s])met(s,z);
          if(!prises){const o=E.t?0:56,q=E.t?E.ro>>2:E.ro&3;
            if(q&1&&!b[o+5]&&!b[o+6]&&b[o+7]===4*m&&!attaque(b,o+4,1-E.t)&&!attaque(b,o+5,1-E.t))L.push({ch:[s,o+6],pris:[],ro:[o+7,o+5]});
            if(q&2&&!b[o+1]&&!b[o+2]&&!b[o+3]&&b[o]===4*m&&!attaque(b,o+4,1-E.t)&&!attaque(b,o+3,1-E.t))L.push({ch:[s,o+2],pris:[],ro:[o,o+3]})}}
        else for(let d=p===3?4:0;d<(p===4?4:8);d++)for(const z of R[s][d])if(!met(s,z))break}
      return L}
    /* les droits de roque tombent dès que le roi ou la tour bouge, ou que la tour est prise */
    const DROIT={56:2,63:1,60:3,0:8,7:4,4:12};
    function avance(E,c){const b=E.b.slice(),[a,z]=c.ch,p=b[a],m=E.t?-1:1,pion=p===m;
      b[a]=0;for(const q of c.pris)b[q]=0;b[z]=c.pr?c.pr*m:p;if(c.ro){b[c.ro[1]]=b[c.ro[0]];b[c.ro[0]]=0}
      return{b,t:1-E.t,ro:E.ro&~((DROIT[a]||0)|(DROIT[z]||0)),ep:pion&&Math.abs(a-z)===16?(a+z)/2:-1,d:pion||c.pris.length?0:E.d+1,n:E.n+E.t}}
    const illegal=F=>{const k=roi(F.b,1-F.t);return k<0||attaque(F.b,k,F.t)};
    const coups=E=>E.g!=null?[]:pseudo(E).filter(c=>!illegal(avance(E,c)));
    /* plus personne n'a de quoi mater */
    const maigre=b=>{const F=[];let c=0;for(let s=0;s<64;s++){const p=Math.abs(b[s]);if(!p||p===6)continue;if(p===2)c++;else if(p===3)F.push((s+(s>>3))%2);else return false}return c+F.length<2||!c&&F.every(x=>x===F[0])};
    function jouer(E,c){const F=avance(E,c),L=coups(F);
      if(!L.length){if(echec(F)){F.g=E.t;F.r='mat'}else{F.g=-1;F.r='pat'}}
      else if(maigre(F.b)){F.g=-1;F.r='materiel'}else if(F.d>=100){F.g=-1;F.r='cinquante'}
      /* la prise en passant ne compte que si elle est vraiment possible */
      return repete(F,E,!F.d,F.b.join('')+F.t+F.ro+(L.some(x=>x.ch[1]===F.ep&&Math.abs(F.b[x.ch[0]])===1)?F.ep:''))}
    const VAL=[0,100,320,335,500,950,0],C=[];for(let s=0;s<64;s++)C.push(7-Math.abs(s%8-3.5)-Math.abs((s>>3)-3.5));
    function note(E){const b=E.b;let n=0,gros=0,P=[[0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0]],F=[0,0];
      for(let s=0;s<64;s++){const p=b[s];if(!p)continue;const a=p<0?-p:p;if(a>1&&a<6)gros+=VAL[a];if(a===1)P[p<0?1:0][s%8]++;if(a===3)F[p<0?1:0]++}
      const tard=gros<2700;
      for(let s=0;s<64;s++){const p=b[s];if(!p)continue;const a=p<0?-p:p,y=p>0?7-(s>>3):s>>3,x=s%8,j=p<0?1:0;let v=VAL[a];
        if(a===1){v+=(tard?y*y*2:y*3)+(x>2&&x<5?y*4:0);if(P[j][x]>1)v-=9;if(!(P[j][x-1]||P[j][x+1]))v-=11;
          let libre=true;for(let q=s+(p>0?-8:8);q>=0&&q<64;q+=p>0?-8:8)if(b[q]===-p||x>0&&b[q-1]===-p||x<7&&b[q+1]===-p){libre=false;break}if(libre)v+=y*y*(tard?4:2)}
        else if(a===2)v+=C[s]*7-22-(y?0:12);else if(a===3)v+=C[s]*3-(y?0:12);
        else if(a===4)v+=(y===6?18:0)+(P[j][x]?0:P[1-j][x]?10:18);else if(a===5)v+=tard?C[s]*3:-(y>2?6:0);
        else if(tard)v+=C[s]*7;else{v-=y*22;v+=x>5||x<3?22:-14;for(let d=-1;d<2;d++)if(x+d>=0&&x+d<8&&!P[j][x+d])v-=13}
        n+=p>0?v:-v}
      n+=(F[0]>1?32:0)-(F[1]>1?32:0);return(E.t?-n:n)+9}
    const L8='abcdefgh',nom=s=>L8[s%8]+(8-(s>>3)),LET=['','','C','F','T','D','R'];
    return{l:8,h:8,note,echec,cle,coups,jouer,avance,illegal,nom,
      debut:()=>({b:[-4,-2,-3,-5,-6,-3,-2,-4,...Array(8).fill(-1),...Array(32).fill(0),...Array(8).fill(1),4,2,3,5,6,3,2,4],t:0,ro:15,ep:-1,d:0,n:1}),
      cherche:E=>pseudo(E),prises:E=>pseudo(E,true),chaud:echec,sans:(E,p)=>echec(E)?p-MAT:0,
      force:(E,c)=>(c.pris.length?10*VAL[Math.abs(E.b[c.pris[0]])]-VAL[Math.abs(E.b[c.ch[0]])]/10:0)+(c.pr?c.pr*900:0),
      /* la notation française : R roi, D dame, T tour, F fou, C cavalier */
      ecrire(E,c,F){const p=Math.abs(E.b[c.ch[0]]),fin=F.r==='mat'?'#':echec(F)?'+':'';if(c.ro)return(c.ch[1]%8===6?'O-O':'O-O-O')+fin;
        const freres=p===1?[]:coups(E).filter(x=>x.ch[1]===c.ch[1]&&x.ch[0]!==c.ch[0]&&E.b[x.ch[0]]===E.b[c.ch[0]]).map(x=>x.ch[0]),a=c.ch[0],
          dou=!freres.length?'':!freres.some(s=>s%8===a%8)?nom(a)[0]:!freres.some(s=>s>>3===a>>3)?nom(a)[1]:nom(a);
        return LET[p]+(p===1&&c.pris.length?nom(a)[0]:dou)+(c.pris.length?'x':'')+nom(c.ch[1])+(c.pr?'='+LET[c.pr]:'')+fin}}
  })();

  /* ---------- dames, règles françaises ---------- 100 cases, 1 pion, 2 dame. Prise obligatoire et majoritaire, en avant comme en arrière ; la dame vole */
  const dames=(()=>{
    const DI=[[-1,-1],[1,-1],[-1,1],[1,1]],R=[];
    for(let s=0;s<100;s++){const x=s%10,y=s/10|0;R.push(DI.map(([a,b])=>{const l=[];for(let i=1;x+a*i>=0&&x+a*i<10&&y+b*i>=0&&y+b*i<10;i++)l.push(s+a*i+b*i*10);return l}))}
    /* les rafles d'une pièce : les pions pris restent en place jusqu'au bout, et on ne saute jamais deux fois le même */
    function rafles(b,s,m,S){const dame=b[s]*m===2,p=b[s];b[s]=0;
      const va=(ou,ch,pris)=>{let suite=false;
        for(let d=0;d<4;d++){const r=R[ou][d];let i=0;if(dame)while(i<r.length&&!b[r[i]])i++;
          if(i>=r.length||b[r[i]]*m>=0||pris.includes(r[i]))continue;
          for(let j=i+1;j<r.length&&!b[r[j]];j++){suite=true;ch.push(r[j]);pris.push(r[i]);va(r[j],ch,pris);ch.pop();pris.pop();if(!dame)break}}
        if(!suite&&pris.length&&pris.length>=S.n){if(pris.length>S.n){S.n=pris.length;S.L=[]}S.L.push({ch:ch.slice(),pris:pris.slice()})}};
      va(s,[s],[]);b[s]=p}
    function prendre(E){const m=E.t?-1:1,S={n:1,L:[]},b=E.b;for(let s=0;s<100;s++)if(b[s]*m>0)rafles(b,s,m,S);
      if(S.L.length<2)return S.L;const vu={};return S.L.filter(c=>{const k=c.ch[0]+'-'+c.ch[c.ch.length-1]+'x'+c.pris.slice().sort().join();return vu[k]?false:vu[k]=true})}
    function pseudo(E){const P=prendre(E);if(P.length)return P;const m=E.t?-1:1,b=E.b,L=[];
      for(let s=0;s<100;s++){const p=b[s]*m;if(p<=0)continue;
        if(p===1){for(const d of E.t?[2,3]:[0,1]){const z=R[s][d][0];if(z!=null&&!b[z])L.push({ch:[s,z],pris:[]})}}
        else for(const r of R[s])for(const z of r){if(b[z])break;L.push({ch:[s,z],pris:[]})}}
      return L}
    const coups=E=>E.g!=null?[]:pseudo(E);
    /* une dame seule contre trois pièces au plus : 16 coups chacun, ou 5 contre deux pièces */
    const finale=b=>{const n=[0,0],d=[0,0];for(const p of b)if(p){n[p<0?1:0]++;if(p===2||p===-2)d[p<0?1:0]++}
      for(const j of [0,1])if(n[j]===1&&d[j]===1&&d[1-j]>0){if(n[1-j]===3)return 32;if(n[1-j]<3)return 10}return 0};
    function avance(E,c){const b=E.b.slice(),a=c.ch[0],z=c.ch[c.ch.length-1],p=b[a],pion=p===1||p===-1;b[a]=0;for(const q of c.pris)b[q]=0;
      b[z]=p===1&&z<10?2:p===-1&&z>89?-2:p;return{b,t:1-E.t,d:pion||c.pris.length?0:E.d+1,n:E.n+E.t}}
    function jouer(E,c){const F=avance(E,c),k=finale(F.b);if(k){F.fc=k;F.fn=E.fc===k?E.fn+1:0}
      if(!pseudo(F).length){F.g=E.t;F.r=F.b.some(p=>F.t?p<0:p>0)?'bloque':'tout'}
      else if(F.d>=50){F.g=-1;F.r='vingtcinq'}else if(k&&F.fn>=k){F.g=-1;F.r='finale'}
      return repete(F,E,!F.d,F.b.join('')+F.t)}
    function note(E){const b=E.b;let n=0,tot=0;for(let s=0;s<100;s++){const p=b[s];if(!p)continue;tot++;const y=p>0?9-(s/10|0):s/10|0,x=s%10;let v;
        if(p===2||p===-2)v=330;else{v=100+y*2+(x>2&&x<7&&y>2&&y<7?5:0)-(x===0||x===9?3:0)+(y===0?7:0)+(y>6?(y-6)*7:0)}n+=p>0?v:-v}
      /* devant, on simplifie */
      n+=n>60?(40-tot):n<-60?(tot-40):0;return(E.t?-n:n)+3}
    const num=s=>(s/10|0)*5+(s%10>>1)+1;
    return{l:10,h:10,note,cle,coups,jouer,avance,nom:s=>'case '+num(s),
      debut:()=>({b:Array.from({length:100},(_,s)=>{const y=s/10|0;return(s+y)%2===0?0:y<4?-1:y>5?1:0}),t:0,d:0,n:1}),
      cherche:pseudo,prises:prendre,chaud:E=>prendre(E).length>0,sans:(E,p)=>p-MAT,
      force:(E,c)=>c.pris.length*50+(c.ch[c.ch.length-1]%90<10?20:0),
      ecrire:(E,c)=>num(c.ch[0])+(c.pris.length?'×':'-')+num(c.ch[c.ch.length-1])}
  })();

  /* ---------- reversi ---------- 64 cases ; 1 pour le camp 0, -1 pour l'autre. Sans coup possible, on passe */
  const reversi=(()=>{
    const DI=[[-1,-1],[0,-1],[1,-1],[-1,0],[1,0],[-1,1],[0,1],[1,1]],R=[];
    for(let s=0;s<64;s++){const x=s%8,y=s>>3;R.push(DI.map(([a,b])=>{const l=[];for(let i=1;x+a*i>=0&&x+a*i<8&&y+b*i>=0&&y+b*i<8;i++)l.push(s+a*i+b*i*8);return l}))}
    const tourne=(b,s,m)=>{const T=[];for(const r of R[s]){let i=0;while(i<r.length&&b[r[i]]===-m)i++;if(i&&i<r.length&&b[r[i]]===m)for(let j=0;j<i;j++)T.push(r[j])}return T};
    const pour=(b,t)=>{const m=t?-1:1,L=[];for(let s=0;s<64;s++)if(!b[s]){const T=tourne(b,s,m);if(T.length)L.push({ch:[s],pris:[],to:T})}return L};
    const cherche=E=>pour(E.b,E.t),compte=b=>[b.filter(x=>x>0).length,b.filter(x=>x<0).length];
    function jouer(E,c){const b=E.b.slice(),m=E.t?-1:1;b[c.ch[0]]=m;for(const s of c.to)b[s]=m;const F={b,t:1-E.t,n:E.n+1};
      if(!pour(b,F.t).length){if(pour(b,E.t).length){F.t=E.t;F.passe=1-E.t}else{const[x,y]=compte(b);F.g=x>y?0:y>x?1:-1;F.r='compte'}}return F}
    const POIDS=[100,-22,12,6,6,12,-22,100,-22,-45,-3,-3,-3,-3,-45,-22,12,-3,3,1,1,3,-3,12,6,-3,1,1,1,1,-3,6];for(let y=3;y>=0;y--)POIDS.push(...POIDS.slice(y*8,y*8+8));
    const COIN={1:0,8:0,9:0,6:7,14:7,15:7,48:56,49:56,57:56,54:63,55:63,62:63};
    function note(E){const b=E.b;let n=0,k=0,vide=0;for(let s=0;s<64;s++){const p=b[s];if(!p){vide++;continue}k+=p;let w=POIDS[s];if(w<0&&COIN[s]!=null&&b[COIN[s]])w=8;n+=p*w}
      n+=(pour(b,0).length-pour(b,1).length)*9;if(vide<14)n+=k*6;return E.t?-n:n}
    return{l:8,h:8,note,cle,jouer,avance:jouer,compte,coups:E=>E.g!=null?[]:cherche(E),cherche,nom:echecs.nom,sans:()=>0,gagne:E=>{const[x,y]=compte(E.b);return Math.abs(x-y)*50},
      debut:()=>{const b=Array(64).fill(0);b[27]=b[36]=-1;b[28]=b[35]=1;return{b,t:0,n:0}},force:(E,c)=>POIDS[c.ch[0]]}
  })();

  /* ---------- quatre à la suite ---------- 7 colonnes de 6, la case 0 en haut à gauche */
  const quatre=(()=>{
    const Q=[],P=Array.from({length:42},()=>[]);
    for(let y=0;y<6;y++)for(let x=0;x<7;x++)for(const[a,b]of[[1,0],[0,1],[1,1],[1,-1]])if(x+a*3<7&&y+b*3<6&&y+b*3>=0){const l=[0,1,2,3].map(i=>x+a*i+(y+b*i)*7);Q.push(l);l.forEach(s=>P[s].push(l))}
    const cherche=E=>{const L=[];for(const x of [3,2,4,1,5,0,6]){let s=x+35;while(s>=0&&E.b[s])s-=7;if(s>=0)L.push({ch:[s],pris:[]})}return L};
    function jouer(E,c){const s=c.ch[0],m=E.t?-1:1,b=E.b.slice();b[s]=m;const F={b,t:1-E.t,n:E.n+1};
      for(const l of P[s])if(b[l[0]]===m&&b[l[1]]===m&&b[l[2]]===m&&b[l[3]]===m){F.g=E.t;F.r='quatre';F.li=[...new Set([...(F.li||[]),...l])]}
      if(F.g==null&&F.n===42){F.g=-1;F.r='plein'}return F}
    function note(E){const b=E.b;let n=0;for(const l of Q){let a=0,z=0;for(const s of l)if(b[s]>0)a++;else if(b[s]<0)z++;
        /* une menace ne compte vraiment que sur la bonne rangée : impaire pour le premier, paire pour le second */
        if(a&&!z){n+=a===3?28:a===2?6:1;if(a===3){const v=l.find(s=>!b[s]);if((6-(v/7|0))%2)n+=16}}else if(z&&!a){n-=z===3?28:z===2?6:1;if(z===3){const v=l.find(s=>!b[s]);if((6-(v/7|0))%2===0)n-=16}}}
      return E.t?-n:n}
    return{l:7,h:6,note,cle,jouer,avance:jouer,cherche,coups:E=>E.g!=null?[]:cherche(E),sans:()=>0,nom:s=>'colonne '+(s%7+1),debut:()=>({b:Array(42).fill(0),t:0,n:0}),force:()=>0}
  })();

  /* ---------- le moulin ---------- 24 points posés sur une grille de 7 sur 7, neuf pions chacun */
  const moulin=(()=>{
    const p=(x,y)=>y*7+x,LI=[];
    for(const d of [0,1,2]){const a=d,z=6-d;LI.push([p(a,a),p(3,a),p(z,a)],[p(a,z),p(3,z),p(z,z)],[p(a,a),p(a,3),p(a,z)],[p(z,a),p(z,3),p(z,z)])}
    LI.push([p(0,3),p(1,3),p(2,3)],[p(4,3),p(5,3),p(6,3)],[p(3,0),p(3,1),p(3,2)],[p(3,4),p(3,5),p(3,6)]);
    const PTS=[...new Set(LI.flatMap(l=>l))].sort((a,b)=>a-b),VOI={},DE={};PTS.forEach(s=>{VOI[s]=[];DE[s]=LI.filter(l=>l.includes(s))});
    for(const[a,b,c]of LI){VOI[a].push(b);VOI[b].push(a,c);VOI[c].push(b)}
    const ferme=(b,s)=>DE[s].some(l=>b[l[0]]===b[s]&&b[l[1]]===b[s]&&b[l[2]]===b[s]),reste=(b,m)=>{let n=0;for(const s of PTS)if(b[s]===m)n++;return n};
    function cherche(E){const m=E.t?-1:1,b=E.b,L=[],prenables=()=>{const T=PTS.filter(s=>b[s]===-m),l=T.filter(s=>!ferme(b,s));return l.length?l:T},
        met=(ch)=>{const z=ch[ch.length-1];b[z]=m;if(ferme(b,z))for(const q of prenables())L.push({ch,pris:[q]});else L.push({ch,pris:[]});b[z]=0};
      if(E.m[E.t]){for(const s of PTS)if(!b[s])met([s]);return L}
      const vole=reste(b,m)===3;for(const s of PTS)if(b[s]===m){b[s]=0;for(const z of vole?PTS:VOI[s])if(!b[z]&&z!==s)met([s,z]);b[s]=m}
      return L}
    function avance(E,c){const m=E.t?-1:1,b=E.b.slice(),M=E.m.slice();if(c.ch.length>1)b[c.ch[0]]=0;else M[E.t]--;b[c.ch[c.ch.length-1]]=m;for(const q of c.pris)b[q]=0;
      const F={b,m:M,t:1-E.t,d:c.pris.length||c.ch.length<2?0:E.d+1,n:E.n+E.t};if(M[F.t]+reste(b,-m)<3){F.g=E.t;F.r='deux'}return F}
    function jouer(E,c){const F=avance(E,c);if(F.g==null&&!cherche(F).length){F.g=E.t;F.r='bloque'}if(F.g==null&&F.d>=100){F.g=-1;F.r='cinquante'}return repete(F,E,!F.d,F.b.join('')+F.t)}
    function note(E){const b=E.b;let n=(E.m[0]-E.m[1])*100;for(const s of PTS){const p=b[s];if(!p)continue;let v=100+VOI[s].length*3;for(const z of VOI[s])if(!b[z])v+=5;n+=p*v}
      for(const l of LI){const t=b[l[0]]+b[l[1]]+b[l[2]];if(t===3||t===-3)n+=t*9;else if((t===2||t===-2))n+=t*8}return E.t?-n:n}
    return{l:7,h:7,PTS,LI,ferme,note,cle,jouer,avance,cherche,coups:E=>E.g!=null?[]:cherche(E),chaud:()=>false,sans:(E,k)=>k-MAT,nom:s=>'abcdefg'[s%7]+(7-(s/7|0)),
      vole:(E,t)=>!E.m[t]&&reste(E.b,t?-1:1)===3,
      debut:()=>({b:Array(49).fill(0),m:[9,9],t:0,d:0,n:1}),force:(E,c)=>c.pris.length*50+VOI[c.ch[c.ch.length-1]].length}
  })();

  /* ---------- la bataille navale ---------- f : les flottes [[case, sens, longueur]…], sens 1 à l'horizontale, 10 à la verticale ; tirs[t] : les tirs reçus par la flotte t, 1 à l'eau, 2 touché */
  const navale=(()=>{
    const TAILLES=[5,4,3,3,2],cases=([c,d,n])=>Array.from({length:n},(_,i)=>c+i*d),
      tient=([c,d,n])=>Number.isInteger(c)&&c>=0&&(d===1?c%10+n<=10:d===10&&c+10*(n-1)<100)&&c<100,
      valide=F=>Array.isArray(F)&&F.length===5&&F.every((x,i)=>Array.isArray(x)&&x.length===3&&x[2]===TAILLES[i]&&(x[1]===1||x[1]===10)&&tient(x))&&new Set(F.flatMap(cases)).size===17,
      coule=(x,T)=>cases(x).every(s=>T[s]===2);
    /* une flotte au hasard, dont les bateaux ne se touchent pas */
    function hasard(){for(;;){const F=[],pris=new Set();for(const n of TAILLES)for(let k=0;k<200;k++){const d=Math.random()<.5?1:10,x=[Math.floor(Math.random()*100),d,n];if(!tient(x)||cases(x).some(s=>pris.has(s)))continue;
        F.push(x);cases(x).forEach(s=>{for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)if(s%10+a>=0&&s%10+a<10)pris.add(s+a+b*10)});break}if(F.length===5)return F}}
    function jouer(E,c){const s=c.ch[0],a=1-E.t,F=Object.assign({},E,{tirs:E.tirs.map(x=>x.slice()),n:E.n+1});const x=E.f[a].find(b=>cases(b).includes(s));F.tirs[a][s]=x?2:1;
      if(!x)F.t=a;else if(E.f[a].every(b=>coule(b,F.tirs[a]))){F.g=E.t;F.r='flotte'}
      return F}
    const coups=E=>E.g!=null?[]:E.tirs[1-E.t].reduce((L,x,s)=>{if(!x)L.push({ch:[s],pris:[]});return L},[]);
    /* l'ordinateur ne regarde que ce qu'un joueur verrait : ses tirs, et les bateaux déjà coulés */
    function viser(E,niv){const a=1-E.t,T=E.tirs[a],coules=E.f[a].filter(b=>coule(b,T)),fini=new Set(coules.flatMap(cases)),libre=[];for(let s=0;s<100;s++)if(!T[s])libre.push(s);
      const touche=[];for(let s=0;s<100;s++)if(T[s]===2&&!fini.has(s))touche.push(s);
      const tirer=L=>L[Math.floor(Math.random()*L.length)];
      if(niv<2){const V=[...new Set(touche.flatMap(s=>[s%10?s-1:-1,s%10<9?s+1:-1,s-10,s+10]))].filter(s=>s>=0&&s<100&&!T[s]);
        if(V.length&&(niv||Math.random()<.55)){if(niv&&touche.length>1){const d=Math.abs(touche[1]-touche[0])===1?1:10,W=V.filter(s=>touche.some(q=>Math.abs(q-s)===d));if(W.length)return tirer(W)}return tirer(V)}
        const pair=libre.filter(s=>(s+(s/10|0))%2);return tirer(niv&&pair.length?pair:libre)}
      const reste=TAILLES.slice();coules.forEach(b=>reste.splice(reste.indexOf(b[2]),1));
      const P=Array(100).fill(0);for(const n of reste)for(const d of [1,10])for(let c=0;c<100;c++){const x=[c,d,n];if(!tient(x))continue;const L=cases(x);if(L.some(s=>T[s]===1||fini.has(s)))continue;
        const k=L.filter(s=>T[s]===2).length;if(touche.length&&!k)continue;const w=k?Math.pow(12,k):1;for(const s of L)if(!T[s])P[s]+=w}
      const m=Math.max(...P);return m>0?tirer(libre.filter(s=>P[s]===m)):tirer(libre)}
    return{l:10,h:10,TAILLES,cases,valide,tient,coule,hasard,cle,jouer,coups,viser,nom:s=>'ABCDEFGHIJ'[s%10]+((s/10|0)+1),debut:()=>({f:[null,null],tirs:[Array(100).fill(0),Array(100).fill(0)],t:0,n:0})}
  })();

  const JEU={echecs,dames,reversi,quatre,moulin,navale};

  /* ---------- l'ordinateur ---------- alpha-bêta, une profondeur après l'autre tant qu'il reste du temps */
  function penser(jeu,E,niv,ms=1300){
    const G=JEU[jeu];if(jeu==='navale')return{ch:[G.viser(E,niv)],pris:[]};
    const L=G.coups(E);if(L.length<2)return L[0];
    const stop=Date.now()+ms;let noeuds=0;const histo={},tueurs=[];
    const trier=(L,F,p,mieux)=>{const T=tueurs[p];for(const c of L){const k=cle(c);c.o=k===mieux?1e9:G.force(F,c)*100+(c.pris.length?1e6:T===k?9e5:0)+(histo[k]||0)}return L.sort((a,b)=>b.o-a.o)};
    const issue=(F,p)=>F.g<0?0:(F.g===F.t?1:-1)*(MAT-p+(G.gagne?G.gagne(F)-3200:0));
    function calme(F,a,b,p){if((++noeuds&511)===0&&Date.now()>stop)throw 0;const n=G.note(F);if(!G.prises||p>40)return n;if(jeu==='echecs'){if(n>=b)return n;if(n>a)a=n}
      const L=G.prises(F);if(!L.length)return n;if(jeu==='echecs')trier(L,F,p);let m=jeu==='echecs'?n:-1e9;
      for(const c of L){if(jeu==='echecs'&&!c.pr&&n+[0,100,320,335,500,950,9e5][Math.abs(F.b[c.pris[0]])]+140<a)continue;const X=G.avance(F,c);if(G.illegal&&G.illegal(X))continue;const s=-calme(X,-b,-a,p+1);if(s>m)m=s;if(s>a)a=s;if(a>=b)break}
      return m}
    function va(F,d,a,b,p){if(F.g!=null)return issue(F,p);if((++noeuds&511)===0&&Date.now()>stop)throw 0;
      if(d<=0&&G.chaud&&jeu==='echecs'&&p<24&&G.chaud(F))d=1;if(d<=0)return calme(F,a,b,p);if(F.d>=100)return 0;
      const L=trier(G.cherche(F),F,p);let m=-1e9,n=0;
      for(const c of L){const X=G.avance(F,c);if(G.illegal&&G.illegal(X))continue;let s;
        if(X.t===F.t)s=va(X,d-1,a,b,p+1);
        else if(n&&d>1){s=-va(X,d-1-(n>5&&d>2&&!c.pris.length&&!c.pr?1:0),-a-1,-a,p+1);if(s>a)s=-va(X,d-1,-b,-a,p+1)}
        else s=-va(X,d-1,-b,-a,p+1);
        n++;if(s>m)m=s;if(s>a)a=s;if(a>=b){if(!c.pris.length){const k=cle(c);tueurs[p]=k;histo[k]=Math.min(8e5,(histo[k]||0)+d*d)}break}}
      return n?m:G.sans(F,p)}
    melange(L);
    const suites=L.map(c=>({c,X:G.jouer(E,c),s:0})),valeur=(x,d,a,b)=>x.X.g!=null?-issue(x.X,1)*(x.X.t===E.t?-1:1):x.X.t===E.t?va(x.X,d-1,a,b,1):-va(x.X,d-1,-b,-a,1);
    const debut=(E.n||0)<4&&niv===2&&jeu!=='quatre'&&jeu!=='moulin',PROF={echecs:[1,2],dames:[1,4],reversi:[1,3],quatre:[2,5],moulin:[1,3]}[jeu],BRUIT={echecs:[170,45,16],dames:[70,18,6],reversi:[60,20,8],quatre:[20,6,3],moulin:[90,25,8]}[jeu];
    /* facile et moyen : peu de profondeur, et une part d'à-peu-près */
    if(niv<2||debut){const d=niv<2?PROF[niv]:3;try{for(const x of suites)x.s=valeur(x,d,-1e9,1e9)+(Math.random()-.5)*2*BRUIT[niv]}catch(e){}
      if(niv===0&&Math.random()<.12&&!suites.some(x=>x.s>MAT/2))return L[0];
      return suites.sort((a,b)=>b.s-a.s)[0].c}
    let bon=suites[0];
    try{for(let d=1;d<=60;d++){let a=-1e9;const R=[];
        for(const x of suites){let s;if(!R.length)s=valeur(x,d,-1e9,1e9);else{s=valeur(x,d,a,a+1);if(s>a)s=valeur(x,d,a,1e9)}
          x.s=s;R.push(x);if(s>a){a=s;bon=x}}
        suites.sort((x,y)=>(y===bon)-(x===bon)||y.s-x.s);if(a>MAT/2+3e3||a<-MAT/2)break}}catch(e){if(e)throw e}
    return bon.c}
  return Object.assign({penser,cle},JEU);
};
const REGLES=MOTEUR();
