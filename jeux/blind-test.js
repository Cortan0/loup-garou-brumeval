/* ====== Blind test ====== extraits de 30 secondes servis par Deezer ; l'hôte cherche les morceaux, chacun les écoute chez lui */
const SON=(()=>{
  const a=new Audio();a.preload='auto';a.volume=ld('bt-vol')??.8;let url='',veut=false,bloque=false;
  const MUET='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';
  // les téléphones n'autorisent le son qu'après un premier appui : on réveille le lecteur à cette occasion
  document.addEventListener('pointerdown',function f(){document.removeEventListener('pointerdown',f,true);if(!url){a.src=MUET;a.play().catch(()=>{})}},true);
  const jouer=()=>a.play().then(()=>{if(bloque){bloque=false;APP.render()}}).catch(e=>{if(e.name==='NotAllowedError'&&veut){bloque=true;APP.render()}});
  return{get bloque(){return bloque},get volume(){return a.volume},
    regler(u,on){if(u&&u!==url){url=u;a.src=u;a.load();veut=false}if(on!==veut){veut=on;if(on)jouer();else a.pause()}},
    stop(){if(url){a.pause();url='';veut=false;bloque=false}},
    debloquer(){bloque=false;jouer()},vol(x){a.volume=x;sv('bt-vol',x)}};
})();
const DZ=(()=>{
  let n=0;
  const appel=q=>new Promise(res=>{const cb='dz'+(++n)+rid(4),e=document.createElement('script');const fin=r=>{clearTimeout(t);window[cb]=()=>{};e.remove();res(r)};
    const t=setTimeout(()=>fin(null),8000);window[cb]=r=>fin(r&&!r.error&&Array.isArray(r.data)?r.data:null);e.onerror=()=>fin(null);
    e.src='https://api.deezer.com/search?limit=10&output=jsonp&callback='+cb+'&q='+encodeURIComponent(q);document.head.appendChild(e)});
  const ok=u=>typeof u==='string'&&/^https:\/\/[a-z0-9.-]+\.(dzcdn\.net|deezer\.com)\//.test(u)?u:'';
  const choisir=(L,t,ar)=>{const T=BT.norm(t),A=BT.norm(ar).split(' ')[0];
    const c=(L||[]).filter(x=>ok(x.preview)&&!/karaok|tribute|made famous|cover|8.?bit|lullab/i.test(x.title+' '+x.artist.name+' '+(x.album&&x.album.title)));
    const s=x=>{const xt=BT.norm(x.title_short||x.title),xa=BT.norm(x.artist.name);return(xt===T?4:xt.includes(T)||T.includes(xt)&&xt.length>3?2:-9)+(xa===BT.norm(ar)?3:xa.includes(A)||BT.norm(x.title).includes(A)?1:-9)-(/live|remix|acoustic|instrumental/i.test(x.title)?1:0)};
    const b=c.map(x=>[s(x),x]).sort((p,q)=>q[0]-p[0])[0];return b&&b[0]>0?b[1]:null};
  return{ok,async chercher(t,ar){
    let L=await appel(`artist:"${ar}" track:"${t}"`),x=choisir(L,t,ar);if(!x){const M=await appel(ar+' '+t);if(!L&&!M)return{panne:true};x=choisir(M,t,ar)}
    return x?{url:x.preview,img:ok(x.album&&x.album.cover_medium),lien:/^https:\/\/www\.deezer\.com\//.test(x.link)?x.link:'https://www.deezer.com/'}:null}};
})();
const BT={
  norm:s=>String(s).toLowerCase().replace(/œ/g,'oe').replace(/\([^)]*\)/g,' ').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/&/g,' et ').replace(/[^a-z0-9]+/g,' ').trim(),
  /* une saisie libre est acceptée malgré quelques fautes de frappe et l'article oublié */
  pareil(a,b){const f=s=>BT.norm(s).replace(/^(le|la|les|l|the|un|une|a) /,'').replace(/ /g,''),x=f(a),y=f(b);if(!x||!y)return false;if(x===y)return true;
    if(x.length>=5&&x.length>=y.length*.6&&y.includes(x))return true;if(y.length>=4&&x.includes(y)&&x.length<=y.length*1.6)return true;
    if(Math.abs(x.length-y.length)>2)return false;let d=Array.from({length:y.length+1},(_,i)=>i);
    for(let i=1;i<=x.length;i++){let p=d[0];d[0]=i;for(let j=1;j<=y.length;j++){const t=d[j];d[j]=Math.min(d[j]+1,d[j-1]+1,p+(x[i-1]!==y[j-1]));p=t}}
    return d[y.length]<=(y.length<5?0:y.length<9?1:2)},
  liste(k){const T=TITRES[k];return T.l.split('\n').map(l=>{const[a,b,c]=l.split('|');return T.film?{t:a,ar:'',qt:c,qa:b}:{t:a,ar:b,qt:c||a,qa:b}})}
};
JEUX.blindtest={n:'Blind test',qui:'Dès 1 joueur · 5 à 15 min',min:1,solo:true,teinte:'#d3a24f',tous:'ecoute',
  d:'Trente secondes de musique, quatre réponses, et le plus rapide rafle la mise. Chanson française, rock, rap, années 80, films…',
  regles:'Un extrait démarre sur tous les écrans. Trouve le titre avant les autres : 100 points pour la bonne réponse, et jusqu’à 100 de plus pour la vitesse.',
  opts:{theme:'tout',n:10,mode:'choix',son:'tous'},
  champs:(o,h)=>champ('theme','Thème',o.theme,[['tout','Tout mélangé'],...Object.entries(TITRES).map(([k,t])=>[k,t.n])],h)+champ('n','Morceaux',o.n,[[5,'5'],[10,'10'],[15,'15'],[20,'20']],h)+champ('mode','Réponses',o.mode,[['choix','Quatre propositions'],['libre','À taper au clavier']],h)+champ('son','Le son sort',o.son,[['tous','Sur tous les écrans'],['hote','Seulement chez l’hôte']],h),
  start(h,o){const themes=o.theme==='tout'?Object.keys(TITRES):[o.theme],vus=h.vuB||[];
    let L=themes.flatMap(k=>BT.liste(k).map(x=>Object.assign(x,{k})));const neufs=L.filter(x=>!vus.includes(x.k+x.t));if(neufs.length>=o.n+5)L=neufs;else h.vuB=[];
    h.g={L:shuffle(L),n:Math.min(o.n,L.length),i:0,mode:o.mode,son:o.son,panne:0,id:rid(6)};phase('prepa');this.charger(h);},
  /* cherche le prochain morceau pendant que le précédent se joue */
  async charger(h){const g=h.g;if(g.cherche||g.suite)return;g.cherche=true;
    while(H===h&&h.g===g&&g.L.length){const x=g.L.shift(),r=await DZ.chercher(x.qt,x.qa);
      if(r&&r.panne){if(++g.panne>=3)break;continue}
      if(r){g.panne=0;const F=BT.liste(x.k).filter(y=>y.t!==x.t&&(x.ar?y.ar!==x.ar:true));const noms=new Set([x.ar]),faux=[];
        for(const y of shuffle(F)){if(faux.length>2)break;if(x.ar&&noms.has(y.ar))continue;noms.add(y.ar);faux.push(y)}
        g.suite=Object.assign(r,{t:x.t,ar:x.ar,k:x.k,choix:shuffle([x,...faux]).map(y=>[y.t,y.ar])});break}}
    g.cherche=false;if(H!==h||h.g!==g)return;if(!g.suite)g.vide=true;if(g.ph==='prepa')this.tour(h),push()},
  tour(h){const g=h.g;if(g.i>=g.n)return phase('fin');
    if(!g.suite){if(g.vide){g.erreur=g.i===0;return phase('fin')}phase('prepa');this.charger(h);return}
    g.m=g.suite;g.suite=null;g.i++;(h.vuB=h.vuB||[]).push(g.m.k+g.m.t);g.rep={};phase('pret',3000);if(g.i<g.n)this.charger(h)},
  next(h){const g=h.g;if(g.ph==='pret')phase('ecoute',g.mode==='libre'?28000:20000);
    else if(g.ph==='ecoute'){for(const id in g.rep)points(hj(id),g.rep[id].pts);phase('reveal',8000)}
    else if(g.ph==='reveal')this.tour(h)},
  pret(h,id){const g=h.g,r=g.rep&&g.rep[id];return g.ph!=='ecoute'||!!r&&(g.mode==='choix'||r.t&&(r.a||!g.m.ar))},
  act(h,p,a){const g=h.g;if(a.t!=='rep'||g.ph!=='ecoute')return false;const vite=Math.round(Math.max(0,(g.end-Date.now())/g.dur)*10)*10;
    if(g.mode==='choix'){if(g.rep[p.id]||!g.m.choix[+a.v])return false;const bon=g.m.choix[+a.v][0]===g.m.t;g.rep[p.id]={v:+a.v,t:bon,pts:bon?100+vite:0};return}
    const r=g.rep[p.id]=g.rep[p.id]||{t:false,a:false,pts:0,n:0},x=String(a.v||'').slice(0,80);r.n++;r.dit=x;
    const ta=!r.t&&BT.pareil(x,g.m.t),aa=!r.a&&g.m.ar&&g.m.ar.split(/ & | et | and /).concat(g.m.ar).some(y=>BT.pareil(x,y)),deux=!ta&&!aa&&g.m.ar&&(BT.norm(x).includes(BT.norm(g.m.t))||BT.norm(x).includes(BT.norm(g.m.ar)));
    const nt=ta||deux&&!r.t&&BT.norm(x).includes(BT.norm(g.m.t)),na=aa||deux&&!r.a&&BT.norm(x).includes(BT.norm(g.m.ar));
    if(nt){r.t=true;r.pts+=100+vite}if(na){r.a=true;r.pts+=50}r.rate=!nt&&!na},
  bot(h){const g=h.g;if(g.ph!=='ecoute')return null;return g.mode==='choix'?{t:'rep',v:Math.random()<.45?g.m.choix.findIndex(c=>c[0]===g.m.t):ri(4)}:Math.random()<.2?{t:'rep',v:g.m.t}:null},
  view(h,pid){const g=h.g,m=g.m,o={i:g.i,n:g.n,mode:g.mode};
    if(g.ph==='fin'){o.scores=Object.fromEntries(h.players.map(p=>[p.id,p.partie||0]));o.erreur=!!g.erreur;return o}
    if(g.ph==='prepa')return o;
    o.son=g.son==='tous'||pid===h.hostId;if(o.son)o.url=m.url;
    if(g.ph==='pret')return o;
    o.film=!m.ar;if(g.mode==='choix')o.choix=m.choix;const r=g.rep[pid];if(r)o.ma={v:r.v,t:g.mode==='libre'||g.ph==='reveal'?r.t:undefined,a:r.a,rate:r.rate,dit:r.dit,pts:g.ph==='reveal'?r.pts:undefined};
    o.ok=Object.keys(g.rep).filter(id=>this.pret(h,id));
    if(g.ph==='reveal')Object.assign(o,{t:m.t,ar:m.ar,img:m.img,lien:m.lien,ok:[],top:h.players.filter(p=>g.rep[p.id]&&g.rep[p.id].pts).map(p=>[p.id,g.rep[p.id].pts]).sort((a,b)=>b[1]-a[1])});
    return o},
  son(v){const g=v&&v.phase==='jeu'&&v.jeu==='blindtest'?v.g:null;MUSIC.hold(!!g&&g.ph!=='fin');if(g&&g.url&&DZ.ok(g.url))SON.regler(g.url,g.ph==='ecoute'||g.ph==='reveal');else SON.stop()},
  render(v){const g=v.g,rv=g.ph==='reveal';
    if(g.ph==='fin'&&g.erreur)return tete('La musique ne répond pas','Blind test')+`<div class="wrap col"><div class="card center"><p>Impossible de charger les extraits depuis Deezer. Vérifie la connexion de l’hôte, ou un bloqueur de publicité qui arrêterait deezer.com, puis réessaie.</p>${hote('again','Réessayer')} ${hote('lobby','Choisir un autre jeu','')}</div></div>`;
    if(g.ph==='fin'){const seul=v.players.length===1;let rec='';if(seul){const b=ld('bt-best')||{},k=g.n+g.mode,s=g.scores[v.moi];if(!b[k]||s>b[k]){b[k]=s;sv('bt-best',b)}rec=`<section class="card center"><p class="gros">Ton record : ${b[k]}</p><p class="mut">sur ${g.n} morceaux, ${2*g.n*100} points possibles au mieux</p></section>`}return finPartie(v,rec)}
    if(g.ph==='prepa')return manche('Blind test','<h2 class="question">On cherche le bon disque…</h2>'+disque(false));
    const son=SON.bloque&&g.son?'<button class="btn" data-a="son">Activer le son</button>':'',vol=g.son?`<label class="volume"><span>Volume</span><input type="range" id="btvol" min="0" max="1" step="0.05" value="${SON.volume}"></label>`:'<p class="mut">Le son sort chez l’hôte.</p>';
    if(g.ph==='pret')return manche(`Morceau ${g.i} sur ${g.n}`,`<h2 class="question">Tends l’oreille…</h2>${disque(false)}${barre()}${son}${vol}`);
    let c='';
    if(rv)c=`<div class="pochette">${DZ.ok(g.img)?`<img src="${esc(g.img)}" alt="" width="132" height="132">`:''}<div><h2>${esc(g.t)}</h2>${g.ar?`<p>${esc(g.ar)}</p>`:''}${/^https:\/\/www\.deezer\.com\//.test(g.lien)?`<a href="${esc(g.lien)}" target="_blank" rel="noopener">Écouter sur Deezer</a>`:''}</div></div>`;
    else c=`<h2 class="question">${g.film?'De quel film vient cette musique ?':g.mode==='libre'?'Quel est ce titre, et par qui ?':'Quel est ce titre ?'}</h2>${disque(true)}`;
    if(g.mode==='choix')c+=barre()+`<div class="reps">${g.choix.map(([t,a],i)=>{const bon=rv&&t===g.t;return `<button data-a="rep" data-v="${i}" ${rv||g.ma?'disabled':''} class="${bon?'bon':g.ma&&g.ma.v===i?(rv?'faux':'on'):''}"><span>${esc(t)}${a?`<small>${esc(a)}</small>`:''}</span></button>`}).join('')}</div>`;
    else if(!rv)c+=barre()+`<form id="btf" class="row"><input id="btin" maxlength="80" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${g.film?'Le film':'Titre ou artiste'}" aria-label="Ta réponse"><button class="btn">Valider</button></form><p class="trouve" role="status"><span class="${g.ma&&g.ma.t?'ok':''}">${g.film?'Film':'Titre'}</span>${g.film?'':`<span class="${g.ma&&g.ma.a?'ok':''}">Artiste</span>`}${g.ma&&g.ma.rate?`<em>« ${esc(g.ma.dit)} » ? Non.</em>`:''}</p>`;
    c+=rv?`<p class="verdict">${g.ma&&g.ma.pts?`+${g.ma.pts} pour toi`:'Rien pour toi cette fois'}</p>${v.players.length>1&&g.top.length?`<p class="tops">${g.top.slice(0,6).map(([id,n])=>`<span>${pav(jp(id),28)} ${esc(jp(id).name)} <b>+${n}</b></span>`).join('')}</p>`:''}${hote('next',g.i<g.n?'Morceau suivant':'Voir les résultats')}`:v.players.length>1?attente(g.ok):'';
    return manche(`Morceau ${g.i} sur ${g.n}`,c+son+vol+'<p class="credit">Extraits fournis par Deezer.</p>')}
};
const disque=on=>`<div class="disque ${on?'on':''}" aria-hidden="true"><svg viewBox="0 0 200 200"><g ${on?`style="${lag(4)}"`:''} class="tourne"><circle cx="100" cy="100" r="96" fill="#0a0c0e" stroke="#2b3239"/>${[84,74,64,54,46].map(r=>`<circle cx="100" cy="100" r="${r}" fill="none" stroke="#ffffff12"/>`).join('')}<path d="M100 8a92 92 0 0 1 65 27L122 78a31 31 0 0 0-22-9z" fill="#ffffff0d"/><path d="M100 192a92 92 0 0 1-65-27l43-43a31 31 0 0 0 22 9z" fill="#ffffff0d"/><circle cx="100" cy="100" r="34" fill="#b7442d"/><path d="M100 74l6 20 20 6-20 6-6 20-6-20-20-6 20-6z" fill="#e9dbb2"/><circle cx="100" cy="100" r="3" fill="#0a0c0e"/></g></svg></div>`;
