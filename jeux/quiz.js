/* ====== Le grand quiz ====== des manches variées, comme sur un plateau télé */
const DATER=DATES.split('\n').map(l=>{const[t,a]=l.split('|');return{t,a:+a}});
const enAnnee=a=>a<0?`${-a} av. J.-C.`:String(a);
JEUX.quiz={n:'Le grand quiz',qui:'Dès 1 joueur · 5 à 15 min',min:1,solo:true,inconnus:true,tous:'question',
  d:'Quatre types de manches, un final qui compte double.',
  regles:'Culture générale en rafale : quatre réponses, vrai ou faux éclair, estimation au plus près et événements à remettre dans l’ordre. Les rapides marquent plus, et la dernière question compte double.',
  opts:{n:12,niveau:'mix'},
  champs:(o,h)=>champ('n','Questions',o.n,[[8,'8, format court'],[12,'12'],[20,'20, grande soirée']],h)+champ('niveau','Manches',o.niveau,[['mix','Toutes les manches'],['choix','Seulement quatre réponses'],['eclair','Seulement vrai ou faux']],h),
  start(h,o){
    const tirer=(k,B,n)=>VUS.trier(k,Array.isArray(B)?B:B.split('\n').map(l=>l.split('|')),l=>l[0]).slice(0,n);
    /* quatre réponses : le plus de thèmes différents possible */
    const themes=n=>{const T=o.banque?o.banque.choix:Object.entries(QZ_THEMES).flatMap(([k,l])=>l.split('\n').map(x=>[k,x.split('|')])),L=VUS.trier('choix',T,x=>x[1][0]),c={},R=[];
      while(R.length<n){const P=L.slice(0,60),m=Math.min(...P.map(x=>c[x[0]]||0)),x=P.find(y=>(c[y[0]]||0)===m);c[x[0]]=m+1;L.splice(L.indexOf(x),1);R.push(x[1])}return R};
    /* trois événements jamais trop proches dans le temps */
    const D=VUS.trier('dates',DATER,x=>x.t),trois=()=>{const E=[];for(let i=0;i<D.length&&E.length<3;)if(E.every(y=>Math.abs(D[i].a-y.a)>=12))E.push(D.splice(i,1)[0]);else i++;return shuffle(E)};
    const T=[];for(let i=0;i<o.n;i++)T.push(o.niveau!=='mix'?o.niveau:i===o.n-1?'choix':['choix','choix','eclair','estime','choix','ordre','eclair'][i%7]);
    const nb=t=>T.filter(x=>x===t).length,P={choix:themes(nb('choix')),eclair:tirer('eclair',o.banque?o.banque.eclair:QZ_ECLAIR,nb('eclair')),estime:tirer('estime',QZ_ESTIME,nb('estime'))};
    const Q=T.map(t=>{if(t==='ordre'){const E=trois();return{t,q:'Du plus ancien au plus récent',r:E.map(x=>x.t),a:E.map(x=>x.a)}}
      const l=P[t].pop();if(t==='choix'){const r=shuffle(l.slice(1,5));return{t,q:l[0],r,bon:r.indexOf(l[1]),e:l[5]}}
      if(t==='eclair')return{t,q:l[0],bon:l[1]==='v'?0:1,e:l[2]};return{t,q:l[0],bon:+l[1],min:+l[2],max:+l[3],u:l[4],e:l[5]}});
    h.g={Q,i:0,manche:o.manche};this.tour(h)},
  vu:g=>g.q?[g.t==='ordre'?['dates',...g.r]:[g.t,g.q]]:[],
  /* la dernière question compte double, sauf quand le quiz n'est qu'une manche du méga quiz */
  der:g=>!g.manche&&g.i===g.Q.length&&g.i>1,
  tour(h){const g=h.g;if(g.i>=g.Q.length)return finJeu(h);g.q=g.Q[g.i++];g.rep={};const t=g.q.t,der=this.der(g);g.vuT=g.vuT||{};
    /* un carton annonce chaque nouvelle manche, et la dernière question */
    if(der||!g.vuT[t]&&new Set(g.Q.map(q=>q.t)).size>1){g.vuT[t]=1;return phase('annonce',der?5600:3400)}this.poser(h)},
  poser(h){phase('question',{choix:22000,eclair:11000,estime:30000,ordre:30000}[h.g.q.t])},
  next(h){const g=h.g;if(g.ph==='reveal')return this.tour(h);if(g.ph==='annonce')return this.poser(h);if(g.ph!=='question')return;
    const q=g.q,k=this.der(g)?2:1,vite=r=>Math.round(r.r*10)*10;g.gain={};
    const R=Object.entries(g.rep);
    if(q.t==='estime'){const pr=R.map(([id,r])=>[id,Math.abs(r.v-q.bon)]).sort((a,b)=>a[1]-b[1]);
      pr.forEach(([id,d])=>{let n=Math.round(Math.max(0,1-d/(q.max-q.min)*4)*15)*10;if(d===pr[0][1]&&pr.length>1)n+=50;if(!d)n+=50;if(n)g.gain[id]=n*k})}
    else if(q.t==='ordre')R.forEach(([id,r])=>{const A=r.v.map(i=>q.a[i]);if(A[0]<=A[1]&&A[1]<=A[2])g.gain[id]=(150+vite(r))*k});
    else R.forEach(([id,r])=>{if(r.v===q.bon)g.gain[id]=((q.t==='eclair'?60:100)+vite(r))*k});
    for(const id in g.gain)points(hj(id),g.gain[id]);/* le temps de lire l’explication */phase('reveal',q.t==='ordre'?10500:14000)},
  pret:(h,id)=>h.g.ph!=='question'||!!h.g.rep[id],
  act(h,p,a){const g=h.g,q=g.q;if(a.t!=='rep'||g.ph!=='question'||g.rep[p.id])return false;let v=a.v;
    if(q.t==='ordre'){if(!Array.isArray(v)||v.length!==3||[0,1,2].some(i=>!v.includes(i)))return false}
    else{v=Number(v);if(!Number.isFinite(v))return false;if(q.t==='estime')v=Math.max(q.min,Math.min(q.max,Math.round(v)))}
    g.rep[p.id]={v,r:Math.max(0,(g.end-Date.now())/g.dur)}},
  bot(h){const q=h.g.q,b=Math.random()<.5;return{t:'rep',v:q.t==='choix'?(b?q.bon:ri(4)):q.t==='eclair'?(b?q.bon:ri(2)):q.t==='estime'?Math.round(q.bon+(Math.random()-.5)*(q.max-q.min)*.5):shuffle([0,1,2])}},
  view(h,pid){const g=h.g,o={i:g.i,n:g.Q.length};
    if(g.ph==='fin'){o.scores=Object.fromEntries(h.players.map(p=>[p.id,p.partie||0]));return o}
    if(g.ph==='annonce')return Object.assign(o,{t:g.q.t,dbl:this.der(g)});
    const q=g.q,m=g.rep[pid];Object.assign(o,{t:q.t,q:q.q,r:q.r,min:q.min,max:q.max,u:q.u,ma:m?m.v:null,ok:Object.keys(g.rep),dbl:this.der(g)});
    if(g.ph==='reveal'){o.gain=g.gain;o.bon=q.bon;o.a=q.a;o.e=q.e;o.ok=[];o.rep=Object.fromEntries(Object.entries(g.rep).map(([k,r])=>[k,r.v]))}return o},
  render(v){const g=v.g,rv=g.ph==='reveal';if(g.ph==='fin'){let rec='';if(v.players.length===1){const s=g.scores[v.moi],k=[v.opts.n,v.opts.niveau].join('-'),b=ld('qz-best')||{};if(!(b[k]>=s)){b[k]=s;sv('qz-best',b)}rec=`<section class="pan"><h3>Ton record</h3><p class="gros">${b[k]}</p></section>`}return finPartie(v,rec)}
    if(g.ph==='annonce')return `<div class="annonce ${g.dbl?'der':''}"><div><p>${g.dbl?'Les points sont doublés':`Question ${g.i} sur ${g.n}`}</p><h1>${g.dbl?'Dernière question':{choix:'Quatre réponses',eclair:'Vrai ou faux',estime:'Au plus près',ordre:'Dans l’ordre'}[g.t]}</h1>${hote('next','On y va')}</div>${duo('large')}</div>`;
    const nom=g.dbl?'Dernière question, points doublés':{choix:'Quatre réponses',eclair:'Vrai ou faux, vite !',estime:'Au plus près',ordre:'Dans l’ordre'}[g.t],qui=i=>rv?v.players.filter(p=>g.rep[p.id]===i):null;
    let c=`<h1 class="q ${g.q.length>70?'long':''}">${esc(insec(g.q))}</h1>`,n=rv&&g.gain[v.moi];
    /* la bonne réponse d’abord, car l’explication dit souvent « il » ou « elle » */
    const ex=rv&&g.e?`<p class="explique">${g.t==='estime'?'':`<b>${esc(insec(((g.t==='choix'?g.r[g.bon]:g.bon?'Faux':'Vrai')+'.').replace(/([.!?])\.$/,'$1')))}</b> `}${esc(insec(g.e))}</p>`:'';
    if(g.t==='choix')c+=reponses(g.r.map((t,i)=>({t,qui:qui(i)})),{ma:g.ma,bon:rv?g.bon:null,fige:g.ma!=null});
    else if(g.t==='eclair')c+=`<div class="vf ${rv?'fini':''}">${['Vrai','Faux'].map((t,i)=>`<button data-a="rep" data-v="${i}" ${rv||g.ma!=null?'disabled':''} class="${rv&&g.bon===i?'bon':''} ${g.ma===i?'on':''}">${t}${rv?`<span class="qui">${qui(i).map(p=>pav(p,30)).join('')}</span>`:''}</button>`).join('')}</div>`;
    else if(g.t==='estime'){const f=x=>g.min>=1000&&g.max<=2100&&!g.u?String(x):x.toLocaleString('fr-FR'),pc=x=>(x-g.min)/(g.max-g.min)*100;
      if(rv)c+=`<p class="gros reponse revele">${f(g.bon)} ${g.u}</p>${ex}<div class="regle"><i class="juste" style="left:${pc(g.bon)}%"></i>${v.players.filter(p=>g.rep[p.id]!=null).map((p,i)=>`<span style="left:${pc(g.rep[p.id])}%;--h:${i%3}">${pav(p,38)}<small>${f(g.rep[p.id])}</small></span>`).join('')}</div>`;
      else if(v.ecran)c+=TV.echelle(g,f);
      else{const x=g.ma??Math.round((g.min+g.max)/2);c+=`<p class="gros reponse"><output id="esto">${f(x)}</output> ${g.u}</p><input type="range" class="curseur" id="estim" min="${g.min}" max="${g.max}" step="1" value="${x}" ${g.ma!=null?'disabled':''} aria-label="Ton estimation"><div class="bornes"><button class="rond" data-a="estpm" data-v="-1" aria-label="Moins">−</button><button class="btn" data-a="estok" ${g.ma!=null?'disabled':''}>${g.ma!=null?'C’est noté':'Je valide'}</button><button class="rond" data-a="estpm" data-v="1" aria-label="Plus">+</button></div>`}}
    else{const O=g.ma||U.ordre||[],tri=[0,1,2].sort((a,b)=>rv?g.a[a]-g.a[b]:a-b);
      c+=`<div class="ordre ${rv?'fini':''}">${tri.map((i,z)=>{const pos=O.indexOf(i);return `<button data-a="ordre" data-v="${i}" ${rv||g.ma?'disabled':''} class="${pos>=0?'on':''} ${rv&&pos===z?'bon':''}"><i>${rv?z+1:pos>=0?pos+1:'?'}</i><span>${esc(g.r[i])}</span>${rv?`<strong>${enAnnee(g.a[i])}</strong>`:''}</button>`}).join('')}</div>`}
    c+=rv?(g.t==='estime'?'':ex)+verdict(n?(g.t==='estime'?'Joli flair !':'Bonne réponse !'):g.ma==null?'Trop tard !':'Eh non…',n,hote('next',suivantT(g,'Question suivante'))):`<p class="aide">${g.t==='ordre'&&g.ma==null?'Touche les événements dans l’ordre.':g.ma!=null&&v.players.length>1?'Réponse verrouillée. On attend les autres.':'&nbsp;'}</p>`;
    return plateau(nom,c,{ok:g.ok,gain:g.gain,cl:g.dbl?'double':''})}
};
Object.assign(ACTIONS,{
  ordre:x=>{const O=U.ordre=U.ordre||[],i=+x;if(O.includes(i))O.splice(O.indexOf(i),1);else O.push(i);SFX.jouer('valide');if(O.length===3)envoyer({t:'rep',v:O.slice()});else render()},
  estok:()=>{const e=$('#estim');if(e)envoyer({t:'rep',v:+e.value})},
  estpm:x=>{const e=$('#estim');if(!e||e.disabled)return;e.value=+e.value+ +x*Math.max(1,Math.round((e.max-e.min)/200));e.dispatchEvent(new Event('input',{bubbles:true}))}
});
document.addEventListener('input',e=>{if(e.target.id==='estim')estAff()});
function estAff(){const e=$('#estim'),o=$('#esto'),g=S.view&&S.view.g;if(!e||!o||!g)return;o.textContent=g.min>=1000&&g.max<=2100&&!g.u?e.value:(+e.value).toLocaleString('fr-FR');e.style.setProperty('--p',(e.value-e.min)/(e.max-e.min)*100+'%')}
