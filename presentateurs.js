/* ====== Midi et Minuit ====== les deux présentateurs : le soleil qui s'emballe, la lune qui commente.
   Leurs têtes sont le chrono (la lune recouvre le soleil), leurs répliques sont dans repliques.js, leurs voix dans voix/. */
const VISAGE={
  M:`<g class="yeuxh"><circle cx="68" cy="84" r="9"/><circle cx="126" cy="84" r="9"/></g><path class="sourcil" d="M50 62q16-14 32-4M112 58q18-10 32 4" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round"/><g class="bouche"><path class="ferme" d="M64 118q33 34 66 0" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round"/><path class="ouvre" d="M62 114H132Q130 158 97 158T62 114Z"/></g>`,
  N:`<g class="yeuxh"><path d="M52 86H90A19 19 0 0 1 52 86ZM112 86H150A19 19 0 0 1 112 86Z"/></g><path class="sourcil" d="M50 66l38 4M114 70l36-12" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round"/><circle cx="131" cy="90" r="29" fill="none" stroke="#f3b32a" stroke-width="7"/><path d="M158 102q12 30 4 62" fill="none" stroke="#f3b32a" stroke-width="4"/><g class="bouche"><path class="ferme" d="M78 138h42l8-7" fill="none" stroke="currentColor" stroke-width="8" stroke-linecap="round"/><path class="ouvre" d="M78 132H124Q122 156 100 156T78 132Z"/></g>`
};
/* le loup-garou a ses propres voix : le Conteur (un feu), la Veilleuse (une lanterne), les loups (deux yeux) */
const CONTEURS={C:'<svg viewBox="0 0 100 100"><path fill="#e4472b" d="M50 10Q80 40 76 64A26 26 0 0 1 24 64Q24 48 38 38 40 50 48 50 40 30 50 10Z"/><path fill="#f6d27e" d="M50 48Q66 62 62 74A12 12 0 0 1 38 74Q38 62 50 48Z"/></svg>',
  V:'<svg viewBox="0 0 100 100"><path fill="none" stroke="#1c1b22" stroke-width="6" d="M34 34Q50 4 66 34"/><path fill="#1c1b22" d="M28 32H72V42H28ZM28 80H72V90H28Z"/><path fill="#f6d27e" d="M32 42H68V80H32Z"/><path fill="#e4472b" d="M50 48Q62 62 57 72A8 8 0 0 1 43 72Q38 62 50 48Z"/></svg>',
  W:'<svg viewBox="0 0 100 100"><path fill="#f3b32a" d="M14 40L46 54Q26 72 14 40ZM86 40L54 54Q74 72 86 40Z"/></svg>'};
const visage=q=>`<svg class="vis ${q==='M'?'midi':'minuit'}" viewBox="0 0 200 200" aria-hidden="true">${VISAGE[q]}</svg>`;
/* en pied : une première passe élargie, couleur papier, puis le personnage, comme une figure découpée et collée */
const enPied=(()=>{
  const rayons=Array.from({length:12},(_,i)=>`<path d="M146 34L160-8 174 34Z" transform="rotate(${i*30} 160 150)" fill="#e4472b"/>`).join('');
  const F={
    M:`<g class="corps"><path d="M62 620V352Q66 282 132 274H188Q254 282 258 352V620Z" fill="#e4472b"/><path d="M130 274H190L160 372Z" fill="#fffaf0"/><path d="M160 292L122 272V316ZM160 292L198 272V316Z" fill="#1c1b22"/><path d="M130 274L160 372 112 344 104 290ZM190 274L160 372 208 344 216 290Z" fill="#b93620"/><circle cx="160" cy="420" r="8" fill="#f3b32a"/><circle cx="160" cy="466" r="8" fill="#f3b32a"/></g>
      <g class="bras g"><path d="M84 334Q30 400 34 480" fill="none" stroke="#e4472b" stroke-width="48" stroke-linecap="round"/><circle cx="34" cy="496" r="26" fill="#f3b32a"/></g>
      <g class="bras d"><path d="M236 334Q306 380 276 330 L250 296" fill="none" stroke="#e4472b" stroke-width="46" stroke-linecap="round" stroke-linejoin="round"/><path d="M244 300L228 236" stroke="#1c1b22" stroke-width="18"/><circle cx="224" cy="218" r="25" fill="#5a5964"/><circle cx="246" cy="288" r="26" fill="#f3b32a"/></g>
      <g class="chef"><g class="rayons">${rayons}</g><circle cx="160" cy="150" r="108" fill="#f3b32a"/><g transform="translate(62 50)" class="vis midi" color="#1c1b22" fill="#1c1b22">${VISAGE.M}</g></g>`,
    N:`<g class="corps"><path d="M58 620V356Q62 284 132 276H188Q258 284 262 356V620Z" fill="#1c1b22"/><path d="M128 276H192L160 392Z" fill="#fffaf0"/><path d="M160 296L124 278V318ZM160 296L196 278V318Z" fill="#1d4e89"/><path d="M128 276L160 392 106 350 100 294ZM192 276L160 392 214 350 220 294Z" fill="#3b3a47"/><path d="M196 398h36l-6 16h-28z" fill="#e4472b"/></g>
      <g class="bras g"><path d="M84 344Q24 420 96 458" fill="none" stroke="#1c1b22" stroke-width="48" stroke-linecap="round"/><g transform="rotate(-14 130 440)"><path d="M96 402h84v56H96z" fill="#f3b32a"/><path d="M96 402h84v14H96z" fill="#e4472b"/></g><circle cx="112" cy="462" r="25" fill="#b5d6dc"/></g>
      <g class="bras d"><path d="M238 344Q290 410 282 490" fill="none" stroke="#1c1b22" stroke-width="48" stroke-linecap="round"/><circle cx="282" cy="506" r="26" fill="#b5d6dc"/></g>
      <g class="chef"><circle cx="160" cy="156" r="108" fill="#b5d6dc"/><path d="M190 52A108 108 0 1 1 82 231 122 122 0 0 0 190 52Z" fill="#5c93c4"/><g transform="translate(58 62)" class="vis minuit" color="#1c1b22" fill="#1c1b22">${VISAGE.N}</g><path d="M56 78H264V96H56Z" fill="#1c1b22"/><path d="M92 80L84-46H236L228 80Z" fill="#1c1b22"/><path d="M90 46H230L228 80H92Z" fill="#e4472b"/></g>`};
  return q=>`<svg class="pied-${q} ${q==='M'?'midi':'minuit'} hote" viewBox="-20 -80 370 640" aria-hidden="true"><g class="ct">${F[q]}</g>${F[q]}</svg>`;
})();
const duo=(cl='')=>`<div class="duo2 ${cl}" aria-hidden="true">${enPied('M')}${enPied('N')}</div>`;

const DUO=(()=>{
  let jeton=0,attente=[];const dits={};
  const empreinte=s=>{let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^(s.charCodeAt(i)&255),16777619)>>>0;return h.toString(16).padStart(8,'0')};
  const id=(q,t)=>empreinte(q+'|'+t),R=document.documentElement;
  const plusTard=(f,ms)=>attente.push(setTimeout(f,ms)),dormir=ms=>new Promise(r=>setTimeout(r,ms));
  function bulle(q,t){let b=$('#dit');if(!b){b=document.createElement('div');b.id='dit';b.setAttribute('role','status');document.body.appendChild(b)}
    b.className=q?'d'+q.toLowerCase()+' la':'';if(q)b.innerHTML=`<i>${VISAGE[q]?visage(q):CONTEURS[q]}</i><p>${esc(t.replace(/ ([?!:;])/g,'\u00a0$1'))}</p>`}
  function silence(){jeton++;attente.forEach(clearTimeout);attente=[];SFX.taire();delete R.dataset.dit;bulle()}
  /* joue une réplique : L = [[qui, texte], …]. lu : le texte est déjà à l'écran, on ne le répète pas */
  async function dire(L,lu){const j=++jeton;SFX.taire();L.forEach(x=>SFX.prevoir(id(...x)));
    for(const[q,t]of L){if(lu)bulle();else bulle(q,t);
      const d=await SFX.parler(id(q,t));if(j!==jeton)return;
      if(d||!lu)R.dataset.dit={M:'midi',N:'minuit'}[q]||'conte';
      await dormir(d||(lu?0:900+t.length*48));if(j!==jeton)return;delete R.dataset.dit;await dormir(d?140:300);if(j!==jeton)return}
    await dormir(650);if(j===jeton)bulle()}
  /* même réplique sur tous les écrans : elle dépend du salon, du score de la soirée et du moment */
  const choisir=(k,v,n=0)=>{const L=REPLIQUES[k];if(!L)return null;const g=parseInt(empreinte(k+(v&&v.code||'')+(v?v.players.reduce((s,p)=>s+p.score-(p.partie||0),0):'')),16);return L[(g+n)%L.length]};
  const repondre=(k,v,n,ms)=>{const L=choisir(k,v,n);if(L)plusTard(()=>dire(L),ms);return L};
  const quiLit=q=>'MN'[parseInt(empreinte(q),16)%2];

  return{silence,dire,plusTard,empreinte,quiLit,
    /* un nouvel écran de jeu ; avance : le temps du suspense, en ms */
    ecran(v,g,avance=0){silence();const i=g.i||0,n=v.players.filter(p=>p.on||p.partie).length;
      SFX.fond(!(TOUR.piste(v)&&MUSIC.on)&&['question','ecrire','vote','indice','dessin','souffle','devine'].includes(g.ph)&&v.jeu!=='blindtest');
      if(!TOUR.piste(v))MUSIC.hold(true);
      if(g.ph==='intro')return repondre(v.jeu,v,0,1500);
      /* un jeu peut avoir son propre récit (loup-garou) */
      if(JEUX[v.jeu].ecran)return JEUX[v.jeu].ecran(v,g);
      if(g.ph==='annonce')return repondre(v.jeu==='mega'?'m'+g.t:g.dbl?'finale':g.t,v,i,500);
      if(g.ph==='fin'){const s=Object.values(g.scores),m=Math.max(...s);return repondre(g.erreur?'':g.gagne!=null?['egalite','soleils','lunes'][g.gagne+1]:n===1?'seul':m<=0?'bredouille':s.filter(x=>x===m).length>1?'egalite':'victoire',v,0,2600)}
      if(g.ph==='question'&&v.jeu==='quiz'){if(g.t!=='ordre')plusTard(()=>dire([[quiLit(g.q),g.q]],true),350)}
      else if(g.ph==='question'&&v.jeu==='quidenous'){const q='Qui de nous '+Q_QUI.split('\n')[g.q];plusTard(()=>dire([[quiLit(q),q]],true),350)}
      else if(g.ph==='pret')repondre('oreille',v,i,150);
      else if(v.jeu==='croquis'&&g.ph==='choix')repondre('crayon',v,i,500);
      else if(v.jeu==='intrus'&&g.ph==='vote')repondre('soupcon',v,i,300);
      else if(v.jeu==='menteurs'&&g.ph!=='reveal')repondre(g.ph==='ecrire'?'plume':'mensonge',v,i,500);
      const J=JEUX[v.jeu],lu=J.lit&&J.lit(v,g);
      if(lu)plusTard(()=>dire([[quiLit(lu),lu]],true),350);else if(J.dit&&g.ph!=='reveal'){const k=J.dit(v,g);if(k)repondre(k,v,i,500)}
      if(g.ph!=='reveal')return;
      const G=g.gain||{},b=Object.keys(G).length;let k='';
      if(v.jeu==='quiz')k=n===1?(b?'seulbon':'seulrate'):!b?'personne':g.t==='estime'?'partage':b===n?'tous':b===1?'un':'partage';
      else if(v.jeu==='connais')k=g.rep[g.s]==null?'':b?'complices':'mystere';
      else if(v.jeu==='quidenous')k='debat';
      else if(v.jeu==='croquis')k='chefdoeuvre';
      else if(v.jeu==='intrus')k=g.elu===g.x?'demasque':'echappe';
      else if(v.jeu==='menteurs')k=b?'partage':'personne';
      else if(J.dit)k=J.dit(v,g);
      /* ils ne commentent pas tout : deux fois sur trois, et toujours quand il se passe quelque chose */
      if(!k||(k==='partage'||k==='debat'||k==='complices')&&i%3===2)return;
      const L=repondre(k,v,i,avance+1100);
      if(L&&L.length===1&&L[0][0]==='N'&&i%2)plusTard(()=>SFX.jouer('blague'),avance+1300+L[0][1].length*62)},
    presse(v){if(!jetonOccupe())repondre('presse',v,v.g.i||0,0)},
    accueil(v){if(dits[v.code||'solo'])return;dits[v.code||'solo']=1;repondre('bienvenue',v,ri(3),700)},
    arrivee(v){if(jetonOccupe()||Date.now()-(dits.t||0)<9000)return;dits.t=Date.now();repondre('arrivee',v,v.players.length,350)}};
  function jetonOccupe(){return !!R.dataset.dit||!!($('#dit')&&$('#dit').className)}
})();
