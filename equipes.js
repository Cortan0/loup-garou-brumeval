/* ====== Les équipes ====== la base commune des jeux en deux camps : les Soleils (camp 0) et les Lunes (camp 1).
   Dans la partie, g.eq = [[ids], [ids]]. Les équipes sont gardées d'un jeu à l'autre dans H.eq. Un jeu en équipes :
   - appelle EQ.former(h) au début, puis phase('equipes', 60000) ; son act() commence par EQ.act, son render() par EQ.ecran ;
   - met dans sa vue Object.assign(o, EQ.vue(h, pid, [score0, score1])), et à la fin EQ.fin(…) pour le titre ;
   - appelle EQ.rejoindre(h) au début de chaque passage, pour les retardataires. */
const EQUIPES=[['Les Soleils','M'],['Les Lunes','N']];
const EQ={
  /* reprend les équipes de la soirée, place les nouveaux, et rééquilibre si quelqu'un est parti */
  former(h,neuf){const J=shuffle(joueurs(h).map(p=>p.id)),E=[[],[]],V=neuf?[[],[]]:h.eq||[[],[]];
    J.filter(id=>V[0].includes(id)).forEach(id=>E[0].push(id));J.filter(id=>V[1].includes(id)).forEach(id=>E[1].push(id));
    J.filter(id=>!E[0].includes(id)&&!E[1].includes(id)).forEach(id=>E[E[0].length<=E[1].length?0:1].push(id));
    while(Math.abs(E[0].length-E[1].length)>1){const g=E[0].length>E[1].length?0:1;E[1-g].push(E[g].pop())}
    h.g.eq=h.eq=E},
  de:(g,id)=>g.eq[0].includes(id)?0:g.eq[1].includes(id)?1:-1,
  /* ceux d'un camp qui sont là */
  la:(h,t)=>h.g.eq[t].filter(id=>hj(id)&&online(id)),
  /* un retardataire rejoint l'équipe la moins nombreuse, avec les points de cette équipe */
  rejoindre(h,scores){joueurs(h).forEach(p=>{if(this.de(h.g,p.id)>=0)return;const t=this.la(h,0).length<=this.la(h,1).length?0:1;h.g.eq[t].push(p.id);p.partie=scores?scores[t]:0})},
  /* n points à chaque membre d'une équipe : le score d'une personne est toujours celui de son camp */
  points:(h,t,n)=>h.g.eq[t].forEach(id=>AMB.plus(h.g,id,n)),
  vue:(h,pid,tot)=>({eq:h.g.eq.map(L=>L.filter(id=>hj(id))),tot,moi:EQ.de(h.g,pid)}),
  fin:([x,y])=>({gagne:x===y?-1:x>y?0:1,titre:x===y?'Égalité entre le jour et la nuit':EQUIPES[x>y?0:1][0]+' gagnent la partie !'}),
  /* la phase « equipes » : l'hôte change quelqu'un de camp, mélange, ou lance. Rend 'go' quand on peut commencer, false si rien ne change. */
  act(h,p,a){const g=h.g;if(p.id!==chef())return false;if(a.t==='go')return g.eq[0].length&&g.eq[1].length?'go':false;if(a.t==='melange'){this.former(h,true);return}
    if(a.t==='camp'&&hj(a.v)){const t=this.de(g,a.v);if(t<0||g.eq[t].length<2)return false;g.eq[t].splice(g.eq[t].indexOf(a.v),1);g.eq[1-t].push(a.v);return}return false},
  remplace(h,de,a){const f=x=>x&&JSON.parse(JSON.stringify(x).split(JSON.stringify(de)).join(JSON.stringify(a)));h.g=f(h.g);h.eq=h.g&&h.g.eq||f(h.eq)},
  /* les deux équipes face à face. o.sans : sans le score ; o.fixe : personne ne joue ; o.change : on peut toucher les têtes */
  camps(v,o={}){const g=v.g;return `<div class="camps">${EQUIPES.map(([n,q],t)=>`<section data-camp="${t}" class="${g.t===t&&!o.fixe?'joue':''}"><h3><i>${visage(q)}</i><span>${n}</span>${o.sans?'':`<b>${g.tot[t]}</b>`}</h3><div>${g.eq[t].map(id=>o.change?`<button data-a="camp" data-v="${esc(id)}" aria-label="Changer ${esc(jp(id).name)} d’équipe">${pav(jp(id),64)}<span>${esc(jp(id).name)}</span></button>`:`<span class="mb ${id===g.s&&!o.fixe?'la':''}">${pav(jp(id),64)}<span>${esc(jp(id).name)}</span></span>`).join('')}</div></section>`).join('')}</div>`},
  ecran(v,cl=''){return plateau('Les équipes',`<h1 class="q">Les Soleils contre les Lunes</h1>${this.camps(v,{sans:1,fixe:1,change:v.host&&!v.ecran})}${v.host?`<p class="aide">Touche quelqu’un pour changer son équipe.</p><div class="row"><button class="btn grand" data-a="go">C’est parti</button><button class="btn b2" data-a="melange">Mélanger</button></div>`:'<p class="consigne">Mettez-vous côte à côte, ça va commencer.</p>'}`,{cl})},
  /* l'écran d'attente d'une manette pendant cette phase */
  attente:(v,T)=>v.host?'':T.attente(v,v.g.moi<0?'Regarde la télé':`Tu joues avec ${EQUIPES[v.g.moi][0].replace('Les','les')}`,'Mettez-vous côte à côte, ça va commencer.')
};
['melange','camp'].forEach(t=>ACTIONS[t]=v=>{SFX.jouer('valide');envoyer({t,v})});
