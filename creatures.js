/* ====== Les créatures ====== chaque joueur a la sienne, dessinée au néon, devant son pupitre */
const CRN=['Champi','Théière','Fantôme','Cactus','Escargot','Nuage','Bocal','Tartine','Hérisson','Ampoule','Ravioli','Ton portrait'];
const CRC=['#ff4d6d','#ffb01f','#f5f04a','#4dff88','#2fe6e0','#4aa8ff','#a77bff','#ff6fd0'];
/* visage : yeux et bouche, au centre (x, y) */
const crVis=(x,y,k)=>[`<circle cx="${x-7}" cy="${y}" r="2.6"/><circle cx="${x+7}" cy="${y}" r="2.6"/><path d="M${x-5} ${y+6}q5 6 10 0"/>`,`<path d="M${x-10} ${y}q3-4 6 0M${x+4} ${y}q3-4 6 0M${x-5} ${y+5}h10q-1 7-5 7t-5-7z"/>`,`<circle cx="${x-7}" cy="${y}" r="3.6"/><circle cx="${x+7}" cy="${y}" r="3.6"/><circle cx="${x}" cy="${y+9}" r="2.6"/>`,`<path d="M${x-10} ${y-2}l6 3M${x+10} ${y-2}l-6 3M${x-6} ${y+7}l3-2 3 2 3-2 3 2"/>`][k];
const CR=[
  `<path class="f" d="M10 32Q12 10 32 10t22 22q-10 6-22 6t-22-6z"/><path class="f" d="M22 37q-3 20 10 20t10-20"/><circle cx="22" cy="22" r="3.5"/><circle cx="34" cy="17" r="3"/><circle cx="44" cy="26" r="3.5"/>${crVis(32,44,0)}`,
  `<path class="f" d="M14 30q0-12 18-12t18 12v12q0 14-18 14T14 42z"/><path d="M50 28q10 0 9 8t-10 9M14 34Q6 34 4 24M24 18q0-5 8-5t8 5M32 13V8"/><circle cx="32" cy="7" r="2.4"/>${crVis(32,33,1)}`,
  `<path class="f" d="M14 56V28q0-18 18-18t18 18v28l-6-6-6 6-6-6-6 6-6-6z"/>${crVis(32,28,2)}<path d="M50 34q6 0 8-6M14 34q-6 0-8-6"/>`,
  `<path class="f" d="M22 56V22q0-12 10-12t10 12v34z"/><path class="f" d="M22 42q-12 0-12-14 0-4 3.500-4T17 28q0 6 5 6M42 36q12 0 12-12 0-4-3.500-4T47 24q0 5-5 5"/><path d="M27 15l2 3M36 14l1 3M26 48l2 3M36 47l2 3M14 56h36"/>${crVis(32,28,0)}`,
  `<path class="f" d="M6 54h42q10 0 10-12V26q0-6-5-6t-5 6v14"/><circle class="f" cx="28" cy="36" r="17"/><path d="M28 36q0-5 5-5t5 7-9 7-10-9 11-12"/><path d="M50 20l-3-9M56 21l3-9"/><circle cx="47" cy="10" r="2"/><circle cx="59" cy="11" r="2"/><path d="M50 30q3 3 6 0"/>`,
  `<path class="f" d="M16 42q-11 0-11-10t11-10q3-12 16-12t16 12q11 0 11 10T48 42z"/>${crVis(32,27,3)}<path d="M24 47l-5 7h6l-4 6M42 47l-5 7h6l-4 6"/>`,
  `<path class="f" d="M20 12h24M23 12v5Q10 23 10 37t14 18h16q14-4 14-18T41 17v-5"/><path d="M12 30q5-4 10 0t10 0 10 0 10 0"/><path class="f" d="M22 43q8-8 18 0l6-4v8l-6-4q-10 8-18 0z"/><circle cx="28" cy="42" r="1.6"/><circle cx="45" cy="25" r="1.600"/>`,
  `<path class="f" d="M14 26q-6-2-6-8 0-8 12-8h24q12 0 12 8 0 6-6 8v26q0 4-4 4H18q-4 0-4-4z"/>${crVis(32,30,1)}<path d="M20 49h2M42 48h2M38 52h2"/>`,
  `<path class="f" d="M8 50L4 40l7-1-3-10 8 2-1-11 9 5 3-11 7 8 7-7 3 11 9-2-3 10q10 3 11 9l-4 7z"/><path class="f" d="M36 50q-6-16 6-20 14 0 18 14 0 6-8 6z"/><circle cx="60" cy="43" r="2.4"/><circle cx="47" cy="38" r="2.400"/><path d="M49 45q3 2 5 0M18 50v5M30 50v5M44 50v5M54 50v5"/>`,
  `<path class="f" d="M24 46q0-6-6-11-4-5-4-10Q14 8 32 8t18 17q0 5-4 10-6 5-6 11z"/><path d="M24 46h16M25 51h14M28 56h8"/>${crVis(32,24,1)}<path d="M8 10L4 7M56 10l4-3M7 28H2M57 28h5"/>`,
  `<path class="f" d="M6 46q0-24 26-24t26 24q0 8-26 8T6 46z"/><path d="M16 29q4 5 2 9M26 23q4 6 2 11M38 23q-4 6-2 11M48 29q-4 5-2 9"/>${crVis(32,41,0)}<path d="M26 15q-3-3 0-6t0-6M38 15q-3-3 0-6t0-6"/>`];
function creature(p,sz=64){const a=cleanAv(p.av),c=CRC[a.q];
  if(a.m<11)return `<svg class="cr" width="${sz}" height="${sz}" viewBox="0 0 64 64" style="--k:${c}" aria-hidden="true">${CR[a.m]}</svg>`;
  /* la télé montre le portrait ou la photo */
  const ph=p.photo||(p.ph&&S.photos[p.id]),dans=okPhoto(ph)?`<image href="${ph}" x="13" y="19" width="38" height="30" preserveAspectRatio="xMidYMid slice"/>`:avatar(a,100).replace(/^<svg class="av" width="100" height="100"/,'<svg x="13" y="19" width="38" height="30" preserveAspectRatio="xMidYMid slice"');
  return `<svg class="cr" width="${sz}" height="${sz}" viewBox="0 0 64 64" style="--k:${c}" aria-hidden="true"><path d="M24 14L18 5M40 14l6-9M20 54l-3 5M44 54l3 5"/><rect class="f" x="8" y="14" width="48" height="40" rx="7"/><g class="ecran">${dans}</g><rect x="13" y="19" width="38" height="30" rx="4"/></svg>`}
const maCreature=sz=>creature({av:ME.av,photo:ME.usePhoto?ME.photo:null},sz);
/* choisir sa créature */
function vCreature(){const a=cleanAv(ME.av);return `<div class="choixc"><div class="scenec">${maCreature(150)}</div><div><label for="nm">Ton prénom</label><input id="nm" maxlength="18" value="${esc(ME.name)}" placeholder="Prénom" autocomplete="off">
  <h3>Ta couleur</h3><div class="coulc">${CRC.map((c,i)=>`<button data-a="crset" data-v="q:${i}" class="${a.q===i?'on':''}" style="--k:${c}" aria-label="Couleur ${i+1}" aria-pressed="${a.q===i}"></button>`).join('')}</div></div></div>
  <h3>Ta créature</h3><div class="tasc">${CRN.map((n,i)=>`<button data-a="crset" data-v="m:${i}" class="${a.m===i?'on':''}" aria-pressed="${a.m===i}">${creature({av:{...a,m:i},photo:ME.usePhoto?ME.photo:null},58)}<span>${n}</span></button>`).join('')}</div>
  ${a.m===11?'<button class="lienb" data-a="portrait">Modifier mon portrait ou mettre ma photo</button>':'<p class="note">Au loup-garou, c’est ton portrait dessiné qui apparaît. <button class="lienb" data-a="portrait">Le modifier</button></p>'}`}
Object.assign(ACTIONS,{crset:v=>{const [k,i]=v.split(':');ME.av=cleanAv({...ME.av,[k]:+i});sv('bv-me',ME);SFX.jouer('valide');render()},portrait:()=>{S.portrait=!S.portrait;render()}});
