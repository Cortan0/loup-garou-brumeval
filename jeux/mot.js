/* ====== Le mot du soir ====== jeu solo : un mot secret par jour, le même pour tous, six essais */
const MOT=(()=>{
  const sans=w=>w.toLowerCase().replace(/œ/g,'oe').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  const J0=Date.UTC(2026,11,23),jour=()=>{const d=new Date();return Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-J0)/864e5)};
  let P=null,msg='',secoue=false,neuf=-1;
  const existe=w=>{const b=DICO[w.length];if(!b)return false;let lo=0,hi=b.length/w.length-1;while(lo<=hi){const m=lo+hi>>1,x=b.substr(m*w.length,w.length);if(x===w)return true;if(x<w)lo=m+1;else hi=m-1}return false};
  function juger(e,m){const r=Array(e.length).fill(0),reste={};for(let i=0;i<m.length;i++)if(e[i]===m[i])r[i]=2;else reste[m[i]]=(reste[m[i]]||0)+1;
    for(let i=0;i<e.length;i++)if(!r[i]&&reste[e[i]]){r[i]=1;reste[e[i]]--}return r}
  const stats=()=>ld('mot-stats')||{joues:0,gagnes:0,serie:0,max:0,dernier:null,rep:[0,0,0,0,0,0]};
  function ouvrir(libre){const j=jour(),n=MOTS.length;
    if(libre)P={libre:true,mot:rnd(MOTS),e:[],s:''};
    else{const s=ld('mot-jour');P=s&&s.j===j?s:{j,mot:MOTS[((j%n)+n)%n],e:[],s:''}}
    msg='';neuf=-1;render()}
  const but=()=>sans(P.mot),fini=()=>P.e.includes(but())?'gagne':P.e.length>=6?'perdu':'';
  function touche(k){if(!P||fini())return;const N=but().length;neuf=-1;secoue=false;msg='';
    if(k==='eff')P.s=P.s.slice(0,-1);
    else if(k==='ok'){
      if(P.s.length<N){msg=`Il faut ${N} lettres.`;secoue=true}
      else if(!existe(P.s)){msg='Ce mot n’est pas dans le dictionnaire.';secoue=true}
      else if(P.e.includes(P.s)){msg='Déjà essayé.';secoue=true}
      else{P.e.push(P.s);P.s='';neuf=P.e.length-1;const f=fini();
        if(f&&!P.libre){const s=stats();s.joues++;if(f==='gagne'){s.gagnes++;s.rep[P.e.length-1]++;s.serie=s.dernier===P.j-1?s.serie+1:1;s.max=Math.max(s.max,s.serie);s.dernier=P.j}else s.serie=0;sv('mot-stats',s)}
        if(f==='gagne')MUSIC.sting('village')}
    }else if(/^[a-z]$/.test(k)&&P.s.length<N)P.s+=k;
    if(!P.libre)sv('mot-jour',P);render();secoue=false;neuf=-1}
  function partage(){const f=fini(),t=`Le mot du soir n° ${P.j+1} : ${f==='gagne'?P.e.length:'X'}/6\n`+P.e.map(e=>juger(e,but()).map(x=>['⬛','🟨','🟩'][x]).join('')).join('\n');copier(t,'Résultat copié')}
  function vue(){
    if(!P)return tete('Le mot du soir','Jeu solo')+'<div class="wrap col"><p class="mut center">On ouvre le dictionnaire…</p></div>';
    const m=but(),N=m.length,f=fini(),et={};P.e.forEach(e=>juger(e,m).forEach((r,i)=>et[e[i]]=Math.max(et[e[i]]??-1,r)));
    const L=[];for(let i=0;i<6;i++){const e=P.e[i],r=e&&juger(e,m),w=e||(i===P.e.length?P.s:'');
      L.push(`<div class="lg ${i===P.e.length&&secoue?'non':''} ${i===neuf?'neuf':''}" style="--n:${N}">${Array.from({length:N},(_,k)=>`<i style="--k:${k}" class="${r?['c0','c1','c2'][r[k]]:w[k]?'c':''}" ${r?`aria-label="${w[k]} : ${['absente','mal placée','bien placée'][r[k]]}"`:''}>${w[k]||''}</i>`).join('')}</div>`)}
    const s=stats();
    const fin=f?`<section class="card center finmot"><p class="kick">${f==='gagne'?['Du premier coup !','En deux essais, brillant','Trouvé en trois essais','Trouvé en quatre essais','Trouvé en cinq essais','Au tout dernier essai'][P.e.length-1]:'Perdu cette fois'}</p><h2>${esc(P.mot)}</h2>
      ${P.libre?'':`<dl class="stats"><div><dt>Parties</dt><dd>${s.joues}</dd></div><div><dt>Trouvés</dt><dd>${s.joues?Math.round(100*s.gagnes/s.joues):0} %</dd></div><div><dt>Série</dt><dd>${s.serie}</dd></div><div><dt>Record</dt><dd>${s.max}</dd></div></dl><p class="note">Le prochain mot arrive à minuit.</p>`}
      <div class="row" style="justify-content:center">${P.libre?'':`<button class="btn" data-a="motpart">${S.copie||'Partager mon résultat'}</button>`}<button ${P.libre?'class="btn"':''} data-a="motlibre">${P.libre?'Un autre mot':'Continuer en jeu libre'}</button></div></section>`:'';
    return `<div class="manche mot"><p class="kick">${P.libre?'Jeu libre':'Le mot du '+new Date().toLocaleDateString('fr-FR',{day:'numeric',month:'long'})}</p><h2 class="question">Le mot du soir</h2>
      <p class="mut aide">${N} lettres, six essais. <span class="lgd c2"></span> bien placée <span class="lgd c1"></span> mal placée</p>
      <div class="grille" style="--n:${N}">${L.join('')}</div><p class="err" role="status">${msg}</p>
      ${fin||`<div class="clavier">${['azertyuiop','qsdfghjklm','wxcvbn'].map((l,i)=>`<div>${i===2?'<button class="large" data-a="motk" data-v="ok">Valider</button>':''}${[...l].map(c=>`<button data-a="motk" data-v="${c}" class="${c in et?'c'+et[c]:''}">${c}</button>`).join('')}${i===2?'<button class="large" data-a="motk" data-v="eff" aria-label="Effacer">⌫</button>':''}</div>`).join('')}</div>`}</div>`}
  document.addEventListener('keydown',e=>{if(S.page!=='mot'||S.role||e.ctrlKey||e.metaKey||e.altKey||e.target.matches('input,select'))return;
    if(e.key==='Enter'){if(e.target.closest('button')&&!e.target.closest('.clavier'))return;e.preventDefault();touche('ok')}else if(e.key==='Backspace')touche('eff');else{const k=sans(e.key);if(/^[a-z]$/.test(k))touche(k)}});
  return{vue,touche,partage,libre:()=>ouvrir(true),
    async aller(){S.page='mot';render();const ok=await loadLib('jeux/mots.js?v=12',()=>typeof MOTS!=='undefined');if(!ok){S.page='accueil';S.err='Impossible de charger le dictionnaire. Vérifie ta connexion.';return render()}if(!P||!P.libre&&P.j!==jour())ouvrir();else render()},
    etat(){const s=ld('mot-jour');return s&&s.j===jour()?(s.e.length>=6||s.fini?'fini':s.e.length?'encours':''):''},_t:{juger,existe:w=>existe(w),but:()=>P&&but()}};
})();
