/* ====== Les têtes ====== chaque joueur est un profil imprimé en quelques encres : une allure (m) et un jeu de couleurs (q) */
const TEN=['Coupe courte','Chignon','Melon','Barbe et lunettes','Boucles','Carré','Casquette','Afro','Béret','Natte','Crâne lisse','Ta photo'];
/* p : peau et buste, c : cheveux, a : accessoire, t : ce qui s'imprime par-dessus */
const TEC=[{p:'#e4472b',c:'#1c1b22',a:'#f3b32a',t:'#f2e6cd'},{p:'#f3b32a',c:'#1d4e89',a:'#e4472b',t:'#1c1b22'},{p:'#1f7a5c',c:'#1c1b22',a:'#e4472b',t:'#f2e6cd'},{p:'#1d4e89',c:'#1c1b22',a:'#f3b32a',t:'#f2e6cd'},
  {p:'#f08a6b',c:'#f3b32a',a:'#1d4e89',t:'#1c1b22'},{p:'#1c1b22',c:'#e4472b',a:'#f3b32a',t:'#f2e6cd'},{p:'#c4834f',c:'#1c1b22',a:'#1f7a5c',t:'#1c1b22'},{p:'#7a3558',c:'#f3b32a',a:'#e4472b',t:'#f2e6cd'}];
const encre=p=>TEC[cleanAv(p.av).q];
const TE=(()=>{
  const nez=['L228 144 ','L220 150 ','L234 148 ','Q236 122 222 150L'];
  const tronc=f=>`<path fill="${f}" d="M12 760V292Q18 242 84 236H154Q212 242 218 292V760Z"/>`,face=(k,f)=>`<path fill="${f}" d="M84 262V204Q22 182 22 104 22 16 112 16T202 104${nez[k]}203 153Q204 214 154 217V262Z"/>`;
  const oeil=(k,x,y,t)=>[`<circle cx="${x}" cy="${y}" r="9.500" fill="${t}"/>`,`<path d="M${x-14} ${y+3}q14-15 28 0" stroke="${t}" stroke-width="7" fill="none"/>`,`<path d="M${x-14} ${y}h28" stroke="${t}" stroke-width="7"/>`][k];
  const bouche=(k,t)=>`<path d="${['M160 174q18 14 38 1','M166 178h34','M160 180q20-3 36-14'][k]}" stroke="${t}" stroke-width="7" fill="none"/>`;
  const oreille=o=>`<path d="M76 122a19 19 0 1 1 6 34z" fill="${o.t}" opacity=".28"/>`;
  /* [nez, œil, bouche, derrière, devant] */
  const A=[
    o=>[0,0,1,'',`<path d="M20 124Q4-2 112-2 200-2 208 76 126 80 106 130 86 102 68 130 78 160 42 180 20 154 20 124Z" fill="${o.c}"/>`],
    o=>[1,1,0,`<circle cx="50" cy="8" r="47" fill="${o.c}"/>`,`<path d="M12 142Q0 6 112 6 192 6 206 78 134 68 98 100 94 192 42 204 16 184 12 142Z" fill="${o.c}"/><circle cx="82" cy="184" r="15" fill="${o.a}"/>`],
    o=>[2,0,0,'',`<path d="M24 96Q30 140 58 158 66 120 62 76H24Z" fill="${o.c}"/><path d="M-8 78H240L198 58Q192-36 112-36T30 58Z" fill="${o.a}"/><path d="M31 40H195V60H29Z" fill="${o.a==='#1c1b22'?o.t:'#1c1b22'}"/>`],
    o=>[1,-1,-1,'',`<path d="M62 126Q58 250 146 264 216 254 208 162 172 150 150 172 102 172 98 120Z" fill="${o.c}"/><path d="M22 96Q26 0 112 0T202 80Q110 58 22 96Z" fill="${o.c}"/><g fill="none" stroke="${o.t}" stroke-width="7"><circle cx="166" cy="112" r="21"/><path d="M145 110H86"/></g><circle class="oeil" cx="168" cy="112" r="7" fill="${o.t}"/>`],
    o=>[2,0,2,'',`<path d="M24 122Q-16 72 26 34 34-14 86-10 126-38 164 0 212 8 202 68 174 82 150 60 114 82 98 62 92 104 62 106 62 156 36 152 24 142 24 122Z" fill="${o.c}"/>`],
    o=>[3,1,0,`<path d="M6 226Q-24 2 112-2 212-4 210 90L150 120 104 226Z" fill="${o.c}"/>`,`<path d="M6 226Q-24 2 112-2 212-4 210 90 150 60 122 88 128 160 104 226Z" fill="${o.c}"/>`],
    o=>[0,0,2,'',`<path d="M24 92Q26 140 54 162 70 126 66 88Z" fill="${o.c}"/><path d="M18 92Q18-6 112-6T206 66L268 78Q270 96 244 96Z" fill="${o.a}"/><circle cx="112" cy="-6" r="10" fill="${o.a}"/>`],
    o=>[3,0,0,`<circle cx="92" cy="62" r="116" fill="${o.c}"/>`,`<path d="M20 130Q8 4 112 0 208 2 206 74 156 66 124 88 104 104 100 146 62 176 28 168Z" fill="${o.c}"/><path d="M84 164v26" stroke="${o.a}" stroke-width="13"/>`],
    o=>[2,2,-1,'',`<path d="M24 92Q26 144 56 164 70 126 64 76Z" fill="${o.c}"/><path d="M0 66Q0-32 116-32 220-30 222 38 190 58 108 56 42 60 20 96 0 90 0 66Z" fill="${o.a}"/><path d="M106-32l6-20" stroke="${o.a}" stroke-width="11"/><path d="M152 172Q176 146 222 162 204 188 152 184Z" fill="${o.c}"/>`],
    o=>[1,1,0,'',`<path d="M18 112Q12-2 112-2 200 0 206 78 124 70 94 122 74 148 52 152L46 232 58 330Q30 372 4 330L10 232Z" fill="${o.c}"/><path d="M8 306H56V326H6Z" fill="${o.a}"/>`],
    o=>[2,0,2,'',`${oreille(o)}<path d="M76 206H160V252Q120 272 70 252Z" fill="${o.a}"/><path d="M78 178a11 11 0 1 0 .1 0z" fill="${o.a}"/>`]];
  return(m,q)=>{const o=TEC[q],[n,e,b,ar,av]=A[m](o);return `${tronc(o.p)}<g class="tt">${ar}${face(n,o.p)}${av}${e<0?'':`<g class="oeil">${oeil(e,162,112,o.t)}</g>`}${b<0?'':bouche(b,o.t)}</g>`};
})();
/* la photo devient une tête ronde sur le même buste */
const tephoto=(p,o)=>{const ph=p.photo||(p.ph&&S.photos[p.id]);
  return `<path fill="${o.p}" d="M12 760V292Q18 242 84 236V190H154V236Q212 242 218 292V760Z"/><circle cx="116" cy="104" r="116" fill="${o.a}"/>${okPhoto(ph)?`<image href="${ph}" x="12" y="0" width="208" height="208" style="clip-path:circle(50%)" preserveAspectRatio="xMidYMid slice"/>`:avatar(p.av,100).replace(/^<svg class="av" width="100" height="100"/,'<svg x="12" y="0" width="208" height="208"')}`};
const dessin=p=>{const a=cleanAv(p.av);return a.m===11?tephoto(p,TEC[a.q]):TE(a.m,a.q)};
/* la tête seule, pour les petites tailles */
const tete=(p,sz=64)=>`<svg class="te" width="${sz}" height="${sz}" viewBox="-22 -58 290 290" aria-hidden="true">${dessin(p)}</svg>`;
/* le buste : on imprime le nom et les points sur la poitrine. Chacun bouge à son rythme, et reprend son geste là où il en était quand l'écran se redessine (--t0). */
const buste=(p,t='',cl='')=>{const o=encre(p),a=cleanAv(p.av),d=[...String(p.id||a.m+'.'+a.q)].reduce((s,c)=>s*31+c.charCodeAt(0)&65535,7)%97/8;return `<div class="bu ${cl}" style="--p:${o.p};--t:${o.t};--t0:-${(performance.now()/1000+d).toFixed(2)}s"><svg viewBox="-24 -62 296 440" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${dessin(p)}</svg><div class="nom">${t}</div></div>`};
const maTete=sz=>tete({av:ME.av,photo:ME.usePhoto?ME.photo:null},sz);
/* choisir sa tête : les couleurs, puis l'allure */
const choixCouleurs=()=>{const q=cleanAv(ME.av).q;return `<div class="coult">${TEC.map((c,i)=>`<button data-a="teset" data-v="q:${i}" class="${q===i?'on':''}" style="background:linear-gradient(135deg,${c.c} 50%,${c.p} 0)" aria-label="Couleurs ${i+1}" aria-pressed="${q===i}"></button>`).join('')}</div>`};
const choixTete=()=>{const a=cleanAv(ME.av),ph=ME.usePhoto?ME.photo:null;return `<div class="tast">${TEN.map((n,i)=>`<button data-a="teset" data-v="m:${i}" class="${a.m===i?'on':''}" aria-pressed="${a.m===i}">${tete({av:{...a,m:i},photo:ph},72)}<span>${n}</span></button>`).join('')}</div>
  ${a.m===11?'<button class="lienb" data-a="portrait">Choisir ma photo ou dessiner mon portrait</button>':''}`};
function vTete(){return `<div class="choixt"><div class="scenet">${buste({av:ME.av,photo:ME.usePhoto?ME.photo:null},`<b>${esc(ME.name||'Toi')}</b>`)}</div><div><label for="nm">Ton prénom</label><input id="nm" maxlength="18" value="${esc(ME.name)}" placeholder="Prénom" autocomplete="off">
  <h3>Tes couleurs</h3>${choixCouleurs()}</div></div>
  <h3>Ta tête</h3>${choixTete()}`}
Object.assign(ATUI,{teset:v=>{const [k,i]=v.split(':');ME.av=cleanAv({...ME.av,[k]:+i});sv('bv-me',ME);if(typeof SFX!=='undefined')SFX.jouer('valide');APP.render()},portrait:()=>{APP.S.portrait=!APP.S.portrait;APP.render()}});
