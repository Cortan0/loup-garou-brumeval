/* ====== La frise ====== solo : replacer chaque événement au bon endroit dans l'histoire */
const FRISE=(()=>{
  let P=null;
  const neuf=()=>{const L=shuffle(DATER.slice());P={L,F:[L.pop()],c:null,v:3,s:0,msg:''};P.c=P.L.pop()};
  const best=()=>ld('frise-best')||0;
  function placer(i){if(!P||!P.c||!P.v)return;const F=P.F,a=P.c.a,ok=(!i||F[i-1].a<=a)&&(i===F.length||a<=F[i].a);
    let z=i;if(!ok){z=F.findIndex(x=>x.a>a);if(z<0)z=F.length;P.v--}else P.s++;
    F.splice(z,0,Object.assign({},P.c,{ok,neuf:true}));F.forEach((x,k)=>{if(k!==z)x.neuf=false});P.msg=ok?'Bien placé !':`Raté : c’était en ${enAnnee(a)}.`;SFX.jouer(ok?'bon':'rate');
    P.c=P.v?P.L.pop()||null:null;if(!P.c){P.rec=P.s>best();if(P.rec)sv('frise-best',P.s);setTimeout(()=>SFX.jouer('fin'),600)}
    render();CROC.dire(!P.c?(P.v?'Toute l’histoire est en place. Les profs d’histoire peuvent aller se rhabiller.':`Fin de partie, ${P.s} événement${P.s>1?'s':''} bien placé${P.s>1?'s':''}. ${P.rec?'Nouveau record !':'L’histoire se vengera.'}`):ok?rnd(['Pile au bon endroit.','Exact. Tu y étais, ou quoi ?','Bien vu, la suite !']):rnd([`Aïe, c’était en ${enAnnee(a)}. Une vie en moins.`,`Raté, ${enAnnee(a)}. Les livres d’histoire pleurent.`]),ok?'joie':'triste');if(ok&&window.DECOR)DECOR.pouls(.8);const n=$('.ev.neuf');if(n)n.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
  function vue(){const fin=!P.c;
    return `<div class="plateau friseg"><div class="avance"><b>La frise</b><span class="vies" aria-label="${P.v} vies">${[0,1,2].map(i=>`<i class="${i<P.v?'':'non'}">♥</i>`).join('')}</span><b>${P.s} placé${P.s>1?'s':''}</b></div>
     <div class="acaser">${fin?`<h1 class="q">${P.v?'Toute l’histoire est placée !':'La partie est finie'}</h1><p>${P.s} événement${P.s>1?'s':''} bien placé${P.s>1?'s':''}. ${P.rec?'Nouveau record !':`Ton record : ${best()}.`}</p><button class="btn" data-a="friseneuf">Rejouer</button>`:`<p role="status">${P.msg||'Où placer cet événement ?'}</p><h1 class="q">${esc(P.c.t)}</h1>`}</div>
     <div class="ligne"><small>Plus ancien</small>${P.F.map((e,i)=>`${fin?'':`<button class="fente" data-a="friser" data-v="${i}">Placer ici</button>`}<div class="ev ${e.neuf?'neuf':''} ${e.ok===false?'non':''}"><strong>${enAnnee(e.a)}</strong><span>${esc(e.t)}</span></div>`).join('')}${fin?'':`<button class="fente" data-a="friser" data-v="${P.F.length}">Placer ici</button>`}<small>Plus récent</small></div></div>`}
  Object.assign(ACTIONS,{friser:v=>placer(+v),friseneuf:()=>{neuf();render()}});
  return{vue,aller(){if(!P||!P.c)neuf();S.page='frise';render();CROC.dire('La frise. Place chaque événement au bon endroit, tu as trois vies.','question')},_p:()=>P};
})();
