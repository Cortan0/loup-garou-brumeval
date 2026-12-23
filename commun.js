/* Code partagé par l'accueil, le salon et le loup-garou : profil, portraits, musique, connexion entre joueurs, décor.
   Chaque page renseigne APP (son état, sa fonction de rendu) avant de s'en servir. */
const APP={S:{},render(){},status(t){APP.S.status=t;APP.render()},ns:'veillee-v1'};
const QS=new URLSearchParams(location.search);
/* adresse d'une autre page du site, en gardant le mode test ?local */
const lien=(page,q={})=>{const p=new URLSearchParams(q);if(LOCAL)p.set('local','1');const t=p.toString();return page+(t?'?'+t:'')};
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const fmt=t=>{t=Math.max(0,Math.ceil(t));return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')};
const LOCAL=/[?&]local/.test(location.search);
const ST=(()=>{try{return LOCAL?sessionStorage:localStorage}catch(e){return null}})();
const ld=k=>{try{return JSON.parse(ST.getItem(k)||'null')}catch(e){return null}};
const sv=(k,v)=>{try{v==null?ST.removeItem(k):ST.setItem(k,JSON.stringify(v))}catch(e){}};
const rid=n=>Array.from(crypto.getRandomValues(new Uint8Array(n)),b=>'abcdefghjkmnpqrstuvwxyz23456789'[b%31]).join('');
/* ====== Personnage : portrait illustré, composé de pièces dessinées ====== */
const AVN={s:6,e:5,f:4,h:9,c:8,o:6,k:8,a:9,g:8,m:12,q:8};
const SK=['#f9dcc4','#efc39f','#d9a278','#b67a52','#8a5636','#5e3a24'];
const HC=['#1f1712','#4a2c1a','#7a4a26','#b27a3e','#e3c27a','#c9c4bd','#a2342a','#3b4b7a'];
const OC=['#7a2e3a','#2e5a7a','#4f6e2e','#8a6a2e','#4a2e7a','#2e7a6a','#3a3a44','#c9b48a'];
const BGC=[['#4a3566','#1d1429'],['#6a3858','#2a1322'],['#2c5260','#0f2026'],['#5c4824','#22190b'],['#3a5c3a','#132213'],['#5c2434','#220b12'],['#34416a','#11172a'],['#6a5844','#2a2018']];
const AVOPT={e:['Doux','Rieur','Sévère','Mi-clos','Grands yeux'],f:['Rasé','Moustache','Barbe courte','Grande barbe'],h:['Courts','Longs','Chignon','Hérissés','Chauve','Frange','Tresses','Bouclés','Queue de cheval'],o:['Tunique','Cape','Tablier','Manteau','Armure','Robe lacée'],a:['Aucun','Chapeau','Capuche','Lunettes','Foulard','Fleur','Bonnet','Couronne de feuilles','Boucles d’oreilles']};
const TITLES=['le meunier','la forgeronne','le boulanger','la tisserande','le berger','la guérisseuse','le tavernier','la bûcheronne','le colporteur','la sonneuse de cloches','le pêcheur','la fermière'];
const ri=n=>Math.floor(Math.random()*n);
const randAv=()=>{const o={};for(const k in AVN)o[k]=ri(AVN[k]);if(Math.random()<.6)o.f=0;if(Math.random()<.4)o.a=0;o.m=ri(11);return o};
function cleanAv(a){a=a||{};const o={};for(const k in AVN){const n=Math.floor(+a[k]);o[k]=n>=0&&n<AVN[k]?n:0}
  if(a.g==null&&a.b!=null){o.g=(+a.b||0)%8;o.k=(+a.b||0)%8}return o}
function shade(hex,p){const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const f=x=>Math.max(0,Math.min(255,Math.round(x+(p>0?(255-x)*p:x*p))));return '#'+[f(r),f(g),f(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
let AVID=0;
function avatar(a,sz=28){
  a=cleanAv(a);const id='a'+(++AVID),sk=SK[a.s],skd=shade(sk,-.18),hc=HC[a.c],hcd=shade(hc,-.25),oc=OC[a.k],ocd=shade(oc,-.3),ocl=shade(oc,.25),[g1,g2]=BGC[a.g];
  // cheveux à l'arrière (derrière la tête)
  const back={1:`<path d="M27 46q0-26 23-26t23 26l3 36q-7 5-14 0l-3-32H41l-3 32q-7 5-14 0z" fill="${hc}"/>`,
    6:`<g fill="${hc}">${[0,1,2,3,4].map(i=>`<ellipse cx="29" cy="${56+i*8}" rx="4.6" ry="5"/><ellipse cx="71" cy="${56+i*8}" rx="4.6" ry="5"/>`).join('')}</g>`,
    7:`<g fill="${hc}">${[[28,52],[72,52],[26,62],[74,62],[30,70],[70,70]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7"/>`).join('')}</g>`,
    8:`<path d="M66 30q16 6 12 30q-2 14-8 22q-4-14-4-26q0-14-6-20z" fill="${hc}"/>`}[a.h]||'';
  // tenue
  const outfit=[
    `<path d="M41 72l9 13 9-13" fill="${sk}"/><path d="M41 72l9 13 9-13" fill="none" stroke="${ocd}" stroke-width="2"/><path d="M50 85v15" stroke="${ocd}" stroke-width="1.5"/>`,
    `<path d="M10 100c2-22 18-30 40-30s38 8 40 30H78c-2-14-12-20-28-20s-26 6-28 20z" fill="${ocd}"/><path d="M42 73l8 10 8-10" fill="${sk}"/><circle cx="50" cy="82" r="3.4" fill="#e3c27a" stroke="#8a6a2e"/>`,
    `<path d="M42 73l8 9 8-9" fill="${sk}"/><path d="M37 82h26l3 18H34z" fill="#efe6d4"/><path d="M40 82l-4-9M60 82l4-9" stroke="#efe6d4" stroke-width="2.5"/><path d="M42 90h16" stroke="#cfc3ab" stroke-width="1.2"/>`,
    `<path d="M35 71l15 16 15-16 3 7-18 16-18-16z" fill="${ocl}"/><g fill="#e3c27a">${[90,96].map(y=>`<circle cx="50" cy="${y}" r="1.6"/>`).join('')}</g>`,
    `<path d="M14 100c0-18 14-26 26-27h20c12 1 26 9 26 27z" fill="#8a8f99"/><path d="M22 86q28-12 56 0M18 96q32-12 64 0" stroke="#5b606b" stroke-width="2" fill="none"/><path d="M42 72l8 8 8-8" fill="${sk}"/><g fill="#d6d9df">${[[28,84],[72,84],[24,94],[76,94]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.4"/>`).join('')}</g>`,
    `<path d="M42 72l8 10 8-10" fill="${sk}"/><path d="M46 84l8 5m0-5l-8 5m0 1l8 5m0-5l-8 5" stroke="${ocl}" stroke-width="1.4"/>`][a.o];
  // yeux et sourcils
  const eyeN=(x,big)=>`<ellipse cx="${x}" cy="47" rx="${big?4.2:3.3}" ry="${big?3.4:2.5}" fill="#fff"/><circle cx="${x}" cy="47.3" r="${big?2.3:1.8}" fill="${big?'#3e6a8a':'#2a1d14'}"/><circle cx="${x+.7}" cy="46.4" r=".7" fill="#fff"/>`;
  const eyes=[eyeN(42)+eyeN(58),
    `<path d="M38.5 48q3.5-3.6 7 0M54.5 48q3.5-3.6 7 0" stroke="#2a1d14" stroke-width="1.8" fill="none" stroke-linecap="round"/>`,
    eyeN(42)+eyeN(58),
    `<path d="M38.5 47h7M54.5 47h7" stroke="#2a1d14" stroke-width="1.6" stroke-linecap="round"/><path d="M39.5 47.5q3 2.2 5 0M55.5 47.5q3 2.2 5 0" fill="#2a1d14"/>`,
    eyeN(42,1)+eyeN(58,1)][a.e];
  const brows=a.e===2?`<path d="M37 42l9 2.4M63 42l-9 2.4" stroke="${hcd}" stroke-width="2.4" stroke-linecap="round"/>`:`<path d="M37.5 41.5q4.5-2.4 9 0M53.5 41.5q4.5-2.4 9 0" stroke="${a.h===4?skd:hcd}" stroke-width="1.9" fill="none" stroke-linecap="round"/>`;
  const must=`<path d="M41.5 57.5q4.2-3.4 8.5-.6q4.3-2.8 8.5.6q-4 2.8-8.5 1q-4.5 1.8-8.5-1z" fill="${hc}"/>`;
  const beard=['',must,`<path d="M29.5 48q1 24 20.5 26q19.5-2 20.5-26q-2 13-8 17t-12.5 4q-6.5 0-12.5-4t-8-17z" fill="${hc}"/>`+must,
    `<path d="M29 47q0 26 10 34q5 5 11 6q6-1 11-6q10-8 10-34q-3 15-9 19t-12 4q-6 0-12-4t-9-19z" fill="${hc}"/>`+must][a.f];
  // cheveux devant
  const front=[`<path d="M29 45q0-22 21-22.5Q71 23 71 45q-4-10-10-12q-6 4-14 3q-8-1-12-3q-5 3-6 12z" fill="${hc}"/>`,
    `<path d="M29 47q0-24 21-24.5Q71 23 71 47q-6-12-16-14q-8 8-26 14z" fill="${hc}"/>`,
    `<circle cx="50" cy="19" r="8" fill="${hc}"/><path d="M29 45q0-22 21-22.5Q71 23 71 45q-3-9-9-12q-12 3-24 0q-6 3-9 12z" fill="${hc}"/>`,
    `<path d="M28 43l3-17 5 8 4-15 5 11 5-13 5 12 4-10 5 13 5-3-2 14q-10-8-21-8t-21 8z" fill="${hc}"/>`,
    `<ellipse cx="44" cy="30" rx="6" ry="3" fill="#fff" opacity=".18"/>`,
    `<path d="M29 46q0-23 21-23.5Q71 23 71 46h-3q-1-6-3-8l-2 7-3-8-3 8-3-8-3 8-3-8-3 8-3-8-2 7q-2 2-3 8z" fill="${hc}"/>`,
    `<path d="M29 45q0-22 21-22.5Q71 23 71 45q-4-12-19-14q-1 0-2 2q-1-2-2-2q-15 2-19 14z" fill="${hc}"/>`,
    `<g fill="${hc}">${[200,222,244,266,288,310,332].map(d=>{const r=d*Math.PI/180;return `<circle cx="${(50+21*Math.cos(r)).toFixed(1)}" cy="${(44+21*Math.sin(r)).toFixed(1)}" r="7.4"/>`}).join('')}</g>`,
    `<path d="M28 46q-1-24 22-25q20 0 22 18q-14-10-30-2q-6 3-8 12z" fill="${hc}"/><path d="M68 32q6 0 7 4" stroke="${hcd}" stroke-width="3" stroke-linecap="round"/>`][a.h];
  const acc=['',
    `<ellipse cx="50" cy="27" rx="31" ry="6.5" fill="#2a1a12"/><path d="M34 27q0-17 16-17t16 17z" fill="#3a2418"/><path d="M34.5 23.5h31v3h-31z" fill="${oc}"/>`,
    `<path d="M21 64q-5-46 29-48t29 48q-5 9-11 13l-3-22q-2-17-15-19q-13 2-15 19l-3 22q-6-4-11-13z" fill="${ocd}"/><path d="M33 56q-1-26 17-28q18 2 17 28" fill="none" stroke="${shade(ocd,-.3)}" stroke-width="1.5"/>`,
    `<g fill="none" stroke="#1d1420" stroke-width="1.7"><circle cx="42" cy="47" r="5.4"/><circle cx="58" cy="47" r="5.4"/><path d="M47.4 46.5h5.2M36.6 46l-6-2M63.4 46l6-2"/></g><circle cx="42" cy="47" r="5" fill="#fff" opacity=".12"/><circle cx="58" cy="47" r="5" fill="#fff" opacity=".12"/>`,
    `<path d="M33 69q17 9 34 0l2 7q-19 10-38 0z" fill="#c43b4a"/><path d="M58 74l6 14-6-2-2 6-3-16z" fill="#a82f3d"/>`,
    `<g transform="translate(67 29)">${[0,72,144,216,288].map(d=>`<ellipse rx="2.6" ry="4.2" transform="rotate(${d}) translate(0 -3.6)" fill="#f2b8c6"/>`).join('')}<circle r="2.2" fill="#f4c76b"/></g>`,
    `<path d="M28.5 40q0-24 21.5-24t21.5 24z" fill="#3a6a8a"/><path d="M27.5 37.5h45v5h-45z" fill="#e8e0d0" rx="2"/><circle cx="50" cy="14" r="3.4" fill="#e8e0d0"/>`,
    `<g>${[200,225,250,275,300,325,350].map((d,i)=>{const r=d*Math.PI/180,x=50+23*Math.cos(r),y=40+23*Math.sin(r);return `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="4.6" ry="2.4" transform="rotate(${d+90} ${x.toFixed(1)} ${y.toFixed(1)})" fill="${i%2?'#5a8a3a':'#7aa84a'}"/>`}).join('')}<circle cx="50" cy="17" r="2.4" fill="#d2453a"/></g>`,
    `<circle cx="29.5" cy="56" r="2.4" fill="#e3c27a" stroke="#8a6a2e" stroke-width=".8"/><circle cx="70.5" cy="56" r="2.4" fill="#e3c27a" stroke="#8a6a2e" stroke-width=".8"/>`][a.a];
  return `<svg class="av" width="${sz}" height="${sz}" viewBox="0 0 100 100" aria-hidden="true"><defs><radialGradient id="${id}b" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="${g1}"/><stop offset="1" stop-color="${g2}"/></radialGradient><radialGradient id="${id}f" cx=".4" cy=".35" r=".75"><stop offset=".6" stop-color="${sk}" stop-opacity="0"/><stop offset="1" stop-color="${skd}" stop-opacity=".55"/></radialGradient><clipPath id="${id}c"><circle cx="50" cy="50" r="50"/></clipPath></defs><g clip-path="url(#${id}c)"><rect width="100" height="100" fill="url(#${id}b)"/><circle cx="22" cy="20" r="9" fill="#f4e2b0" opacity=".14"/>${back}<path d="M14 100c0-20 16-28 36-28s36 8 36 28z" fill="${oc}"/>${outfit}<rect x="43" y="58" width="14" height="16" rx="5" fill="${sk}"/><ellipse cx="50" cy="69" rx="8" ry="3" fill="${skd}" opacity=".5"/><ellipse cx="30" cy="49" rx="4" ry="6" fill="${sk}"/><ellipse cx="70" cy="49" rx="4" ry="6" fill="${sk}"/><ellipse cx="50" cy="46" rx="20" ry="23" fill="${sk}"/><ellipse cx="50" cy="46" rx="20" ry="23" fill="url(#${id}f)"/><circle cx="39" cy="55" r="4" fill="#e8767a" opacity=".22"/><circle cx="61" cy="55" r="4" fill="#e8767a" opacity=".22"/>${eyes}${brows}<path d="M50 48q-2.4 6.5-.4 8.6q2 .6 3.6-.8" stroke="${skd}" stroke-width="1.5" fill="none" stroke-linecap="round"/>${a.f?'':''}<path d="M44.5 61q5.5 ${a.e===1?4.5:a.e===2?.6:2.8} 11 0" stroke="#8a3e3e" stroke-width="1.8" fill="none" stroke-linecap="round"/>${beard}${front}${acc}</g></svg>`;
}
const okPhoto=x=>typeof x==='string'&&x.length<32000&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(x);

const ME=ld('bv-me')||{id:rid(10),name:''};if(!ME.av)ME.av=randAv();if(ME.av.m==null){ME.av.m=ri(11);ME.av.q=ri(8)}if(ME.title==null)ME.title='';sv('bv-me',ME);
/* ====== Musique d'ambiance originale, générée en direct (Web Audio) ====== */
const MUSIC=(()=>{
  /* Vraies pistes orchestrales (Tanner Helland, CC BY 4.0), en fondu enchaîné, plus quelques effets courts synthétisés. */
  const TR={village:'musique/village.mp3',nuit:'musique/nuit.mp3',jour:'musique/jour.mp3',vote:'musique/vote.mp3',victoire:'musique/victoire.mp3',loups:'musique/loups.mp3'};
  const VOL={village:.85,nuit:.8,jour:.6,vote:.62,victoire:.55,loups:.7};
  let ctx=null,master,fx,on=false,mode='village',cur=null,duck=1,pref=false,held=false;
  try{pref=localStorage.getItem('bv-music')==='1'}catch(e){}
  function init(){
    ctx=new (window.AudioContext||window.webkitAudioContext)();
    master=ctx.createGain();master.gain.value=0;master.connect(ctx.destination);
    fx=ctx.createGain();fx.gain.value=.9;fx.connect(master);
  }
  const ramp=(g,v,s)=>{const t=ctx.currentTime;g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(g.gain.value,t);g.gain.linearRampToValueAtTime(v,t+s)};
  function voice(k,fadeIn){
    const a=new Audio(TR[k]);a.preload='auto';
    const src=ctx.createMediaElementSource(a),g=ctx.createGain();g.gain.value=0;src.connect(g);g.connect(master);
    const v={k,a,g,dead:false};
    a.addEventListener('timeupdate',()=>{if(!v.dead&&on&&cur===v&&!held&&a.duration&&a.currentTime>a.duration-5){const n=voice(k,4);stopV(v,5);cur=n}});
    a.addEventListener('ended',()=>{if(cur===v&&on&&!held){cur=voice(k,1.5);stopV(v,.1)}});
    a.play().then(()=>{if(!v.dead)ramp(g,VOL[k]*duck,fadeIn)}).catch(()=>{});
    return v;
  }
  function stopV(v,s){if(!v||v.dead)return;v.dead=true;ramp(v.g,0,s);setTimeout(()=>{try{v.a.pause();v.a.removeAttribute('src');v.a.load()}catch(e){}v.g.disconnect()},s*1000+200)}
  function play(){if(held)return;if(cur&&cur.k===mode&&!cur.dead)return;stopV(cur,2.5);cur=voice(mode,3)}
  function start(){if(!ctx)init();ctx.resume();on=true;ramp(master,1,1);play()}
  function stop(){on=false;if(ctx)ramp(master,0,.8);stopV(cur,.8);cur=null}
  function save(){try{localStorage.setItem('bv-music',pref?'1':'0')}catch(e){}}
  if(pref)document.addEventListener('pointerdown',function once(){document.removeEventListener('pointerdown',once,true);if(pref&&!on)try{start()}catch(e){}},true);
  function tone(m,t,dur,vol){const o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.value=440*Math.pow(2,(m-69)/12);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(fx);o.start(t);o.stop(t+dur+.1)}
  function bell(m,t,vol){[[1,1],[2.76,.4],[5.4,.18],[.5,.5]].forEach(([r,a])=>{const o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=440*Math.pow(2,(m-69)/12)*r;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol*a,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+4.5/r+.5);o.connect(g);g.connect(fx);o.start(t);o.stop(t+6)})}
  return{
    get on(){return on||pref&&!ctx},
    toggle(){try{if(on||(pref&&!ctx)){pref=false;stop()}else{pref=true;start()}save()}catch(e){}},
    hold(b){if(b===held)return;held=b;if(!on)return;if(b){stopV(cur,.6);cur=null}else play()},
    setMode(m){if(!TR[m]||m===mode)return;mode=m;if(on)play()},
    duck(d){duck=d?.3:1;if(on&&cur&&!cur.dead)ramp(cur.g,VOL[cur.k]*duck,d?.4:1.8)},
    sting(k){if(!on)return;const t=ctx.currentTime+.05;
      if(k==='death'){bell(45,t,.16);bell(45,t+2.4,.1)}
      else if(k==='wolves'){bell(41,t,.14)}
      else if(k==='join'){tone(76,t,.5,.05);tone(83,t+.1,.8,.05)}
      else if(k==='leave'){tone(76,t,.5,.04);tone(69,t+.1,.8,.04)}
      else if(k==='village'){bell(69,t,.07);bell(74,t+.2,.06)}}
  };
})();

/* ====== Réseau : PeerJS (internet) ou BroadcastChannel (onglets, ?local) ====== */
const PID=c=>APP.ns+'-'+c;
const TOP=c=>APP.ns+'/'+c;
function mkConn(send,close){const h={data:[],close:[]};return{send,close,on:(e,f)=>h[e].push(f),_fire:(e,x)=>h[e].forEach(f=>f(x))}}
const BROKERS=['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt'];
function loadLib(url,test){return new Promise(r=>{if(test())return r(true);const e=document.createElement('script');e.src=url;e.onload=()=>r(test());e.onerror=()=>r(false);document.head.appendChild(e)})}
const libMqtt=()=>loadLib('https://cdn.jsdelivr.net/npm/mqtt@5.10.1/dist/mqtt.min.js',()=>!!window.mqtt).then(ok=>ok||loadLib('https://unpkg.com/mqtt@5.10.1/dist/mqtt.min.js',()=>!!window.mqtt));
const libPeer=()=>loadLib('https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js',()=>!!window.Peer).then(ok=>ok||loadLib('https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js',()=>!!window.Peer));
const NETST={relay:0,direct:0};

/* ====== Chiffrement : les relais sont publics, seuls l'hôte et le joueur concerné peuvent lire leurs échanges. ======
   - Le code ne circule jamais. On en tire, par un calcul volontairement lent, le nom de la salle et un sel.
   - À chaque connexion, l'hôte et le joueur créent chacun une clé jetable (ECDH P-256). La clé commune mélange le sel :
     sans le code, on ne peut pas se glisser entre les deux.
   - Chaque message est chiffré en AES-256-GCM, avec une clé par sens et un numéro qui ne sert qu'une fois.
   Trame : numéro sur 4 octets, puis message chiffré. Vers l'hôte, elle est précédée des 12 caractères du joueur. */
const CHIF=(()=>{
  const te=new TextEncoder(),td=new TextDecoder(),P256={name:'ECDH',namedCurve:'P-256'},salles={};
  const b64=u=>btoa(String.fromCharCode(...u)),deb64=t=>Uint8Array.from(atob(t),c=>c.charCodeAt(0));
  const joint=(...l)=>{const o=new Uint8Array(l.reduce((n,x)=>n+x.length,0));let i=0;for(const x of l){o.set(x,i);i+=x.length}return o};
  async function calcul(code){
    const k=await crypto.subtle.importKey('raw',te.encode(code),'PBKDF2',false,['deriveBits']);
    const u=new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:te.encode(APP.ns+'/salle'),iterations:600000},k,512));
    return{nom:Array.from(u.slice(0,16),x=>x.toString(16).padStart(2,'0')).join(''),sel:u.slice(32)}}
  async function paire(){const k=await crypto.subtle.generateKey(P256,false,['deriveBits']);return{k,pub:new Uint8Array(await crypto.subtle.exportKey('raw',k.publicKey))}}
  /* le canal d'un côté : envoie() et recoit() gardent l'ordre des messages */
  async function canal(moi,autre,sel,hote,sortie){
    const bits=await crypto.subtle.deriveBits({name:'ECDH',public:await crypto.subtle.importKey('raw',autre,P256,false,[])},moi.k.privateKey,256);
    const base=await crypto.subtle.importKey('raw',bits,'HKDF',false,['deriveKey']),pubs=hote?[moi.pub,autre]:[autre,moi.pub];
    const cle=(sens,usage)=>crypto.subtle.deriveKey({name:'HKDF',hash:'SHA-256',salt:sel,info:joint(te.encode(sens),...pubs)},base,{name:'AES-GCM',length:256},false,[usage]);
    const kE=await cle(hote?'hote':'joueur','encrypt'),kR=await cle(hote?'joueur':'hote','decrypt');
    let nE=0,nR=0,file=Promise.resolve();
    const iv=n=>{const u=new Uint8Array(12);new DataView(u.buffer).setUint32(8,n);return u};
    const scelle=async t=>{const v=iv(++nE);return joint(v.slice(8),new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv:v},kE,t)))};
    return{scelle:o=>scelle(te.encode(JSON.stringify(o))),
      envoie(o){const t=te.encode(JSON.stringify(o));file=file.then(()=>scelle(t)).then(sortie).catch(e=>console.error(e))},
      apres(f){file=file.then(f).catch(()=>{})},
      /* rend le message, ou undefined s'il est faux, abîmé ou déjà vu */
      async ouvre(u){try{const n=new DataView(u.buffer,u.byteOffset).getUint32(0);if(n<=nR)return;
        const o=JSON.parse(td.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:iv(n)},kR,u.subarray(4))));nR=n;return o}catch(e){}}}}
  return{joint,te,td,b64,deb64,paire,canal,
    dispo:()=>!!(window.crypto&&crypto.subtle),
    salle:code=>salles[code]||(salles[code]=calcul(code)),
    /* l'hôte répond à la clé d'un joueur ; « c » prouve qu'il connaît le code */
    async accueille(pub,sel,sortie){const moi=await paire(),x=await canal(moi,deb64(pub),sel,true,sortie);return{x,ok:{k:'ok',p:b64(moi.pub),c:b64(await x.scelle('ok'))}}},
    /* le joueur vérifie la réponse ; rien si elle ne vient pas d'un hôte qui connaît le code */
    async verifie(moi,m,sel,sortie){try{const x=await canal(moi,deb64(m.p),sel,false,sortie);return await x.ouvre(deb64(m.c))==='ok'?x:null}catch(e){return null}},
    /* traite les messages reçus un par un, dans l'ordre */
    file(f){let q=Promise.resolve();return x=>{q=q.then(()=>f(x)).catch(e=>console.error(e))}}};
})();
const NET={
  /* L'hôte écoute sur deux chemins à la fois : le relais (MQTT, passe partout) et la connexion directe (PeerJS/WebRTC). */
  host(code,onConn,onReady,onErr){
    if(LOCAL){const bc=new BroadcastChannel(PID(code)),cs={};
      bc.onmessage=e=>{const m=e.data;if(m.to!=='host')return;
        if(m.k==='open'){const c=mkConn(d=>bc.postMessage({to:m.cid,k:'msg',d}),()=>bc.postMessage({to:m.cid,k:'close'}));cs[m.cid]=c;bc.postMessage({to:m.cid,k:'ok'});onConn(c)}
        else if(m.k==='msg'&&cs[m.cid])cs[m.cid]._fire('data',m.d);
        else if(m.k==='close'&&cs[m.cid]){cs[m.cid]._fire('close');delete cs[m.cid]}};
      NETST.relay=1;bc.postMessage({to:'tous',k:'close'});setTimeout(onReady,0);return}
    let ready=false;const ok=()=>{if(!ready){ready=true;onReady()}else APP.render()};
    if(!CHIF.dispo())return onErr('none');
    setTimeout(()=>{if(!ready)onErr('none')},12000);
    CHIF.salle(code).then(({nom,sel})=>{
    libMqtt().then(has=>{if(!has)return;BROKERS.forEach(url=>{
      const cs={};let cl;try{cl=mqtt.connect(url,{clientId:'bvh-'+rid(10),clean:true,connectTimeout:6000,reconnectPeriod:3000,keepalive:20})}catch(e){return}
      const pub=(cid,o)=>cl.publish(TOP(nom)+'/c/'+cid,o instanceof Uint8Array?o:JSON.stringify(o));
      cl.on('connect',()=>cl.subscribe(TOP(nom)+'/h',err=>{if(!err){NETST.relay++;cl.publish(TOP(nom)+'/tous',JSON.stringify({k:'close'}));ok()}}));
      cl.on('offline',()=>{NETST.relay=Math.max(0,NETST.relay-1);APP.render()});
      const recu=CHIF.file(async b=>{
        if(b[0]!==123){const s=cs[CHIF.td.decode(b.subarray(0,12))],d=s&&await s.x.ouvre(b.subarray(12));if(d!==undefined)s.c._fire('data',d);return}
        let m;try{m=JSON.parse(CHIF.td.decode(b))}catch(e){return}if(!m||!m.cid)return;const cid=String(m.cid),s=cs[cid];
        if(m.k==='open'){if(s)return pub(cid,s.ok);if(!/^[a-z0-9]{12}$/.test(cid))return;
          let r;try{r=await CHIF.accueille(m.p,sel,u=>pub(cid,u))}catch(e){return}
          const c=mkConn(r.x.envoie,()=>r.x.apres(()=>pub(cid,{k:'close'})));cs[cid]={c,x:r.x,ok:r.ok};pub(cid,r.ok);onConn(c)}
        else if(m.k==='close'&&s){delete cs[cid];s.c._fire('close')}});
      cl.on('message',(t,b)=>recu(b));
    })});
    libPeer().then(has=>{if(!has)return;
      /* L'identifiant peut rester pris quelques secondes après un rechargement : on réessaie sans gêner le relais. */
      const open=n=>{const p=new Peer(PID(nom));
        p.on('open',()=>{NETST.direct=1;ok()});
        p.on('error',e=>{if(e.type==='unavailable-id'){NETST.direct=0;p.destroy();if(n<10)setTimeout(()=>open(n+1),4000)}});
        p.on('connection',c=>{let w,x;const envoi=d=>{try{c.send(d)}catch(e){}};
          c.on('data',CHIF.file(async m=>{
            if(w){const d=await x.ouvre(new Uint8Array(m));if(d!==undefined)w._fire('data',d);return}
            if(!m||m.k!=='open')return;let r;try{r=await CHIF.accueille(m.p,sel,envoi)}catch(e){return}
            x=r.x;w=mkConn(x.envoie,()=>x.apres(()=>c.close()));envoi(r.ok);onConn(w)}));
          c.on('close',()=>w&&w._fire('close'));c.on('error',()=>w&&w._fire('close'))});
        p.on('disconnected',()=>{NETST.direct=0;if(!p.destroyed)try{p.reconnect()}catch(e){}});
      };open(0);
    });
    }).catch(()=>onErr('none'));
  },
  /* Le joueur essaie d'abord le relais (2 serveurs), puis la connexion directe. */
  join(code,onOpen,onData,onClose,onErr){
    if(LOCAL){const bc=new BroadcastChannel(PID(code)),cid=rid(8);let ok=false;
      bc.onmessage=e=>{const m=e.data;if(m.to!==cid&&!(m.to==='tous'&&ok))return;if(m.k==='ok'){ok=true;onOpen(d=>bc.postMessage({to:'host',k:'msg',cid,d}))}else if(m.k==='msg')onData(m.d);else if(m.k==='close'){bc.close();onClose()}};
      addEventListener('beforeunload',()=>bc.postMessage({to:'host',k:'close',cid}));
      bc.postMessage({to:'host',k:'open',cid});setTimeout(()=>{if(!ok){bc.close();onErr('peer-unavailable')}},2500);return}
    if(!CHIF.dispo())return onErr('lib');
    CHIF.salle(code).then(({nom,sel})=>{
    const direct=()=>{APP.status('Recherche de la partie '+code+' (connexion directe)…');
      libPeer().then(has=>{if(!has)return onErr('lib');
        const p=new Peer();let opened=false;
        const to=setTimeout(()=>{if(!opened){p.destroy();onErr('peer-unavailable')}},9000);
        p.on('error',e=>{clearTimeout(to);if(!opened)onErr(e.type)});
        p.on('open',async()=>{const moi=await CHIF.paire(),c=p.connect(PID(nom),{reliable:true}),envoi=d=>{try{c.send(d)}catch(e){}};let x;
          c.on('open',()=>envoi({k:'open',p:CHIF.b64(moi.pub)}));
          c.on('data',CHIF.file(async m=>{
            if(x){const d=await x.ouvre(new Uint8Array(m));if(d!==undefined)onData(d);return}
            if(!m||m.k!=='ok')return;x=await CHIF.verifie(moi,m,sel,envoi);if(x&&!p.destroyed){opened=true;clearTimeout(to);onOpen(x.envoie)}}));
          c.on('close',()=>{p.destroy();if(opened)onClose()})});
      })};
    libMqtt().then(has=>{if(!has)return direct();let i=0;
      const tryB=async()=>{if(i>=BROKERS.length)return direct();const moi=await CHIF.paire();const url=BROKERS[i++],cid=rid(12);let opened=false,dead=false,cl,x;
        APP.status('Recherche de la partie '+code+' (relais '+i+'/'+BROKERS.length+')…');
        try{cl=mqtt.connect(url,{clientId:'bvc-'+cid,clean:true,connectTimeout:5000,reconnectPeriod:0,keepalive:15,will:{topic:TOP(nom)+'/h',payload:JSON.stringify({cid,k:'close'}),qos:0,retain:false}})}catch(e){return tryB()}
        const fail=()=>{if(dead)return;dead=true;clearTimeout(to);try{cl.end(true)}catch(e){}if(opened)onClose();else tryB()};
        const to=setTimeout(()=>{if(!opened)fail()},9000);
        const send=o=>cl.publish(TOP(nom)+'/h',JSON.stringify(Object.assign({cid},o)));
        const envoi=u=>cl.publish(TOP(nom)+'/h',CHIF.joint(CHIF.te.encode(cid),u));
        cl.on('connect',()=>cl.subscribe([TOP(nom)+'/c/'+cid,TOP(nom)+'/tous'],()=>{const ask=()=>{if(opened||dead)return;send({k:'open',p:CHIF.b64(moi.pub)});setTimeout(ask,1500)};ask()}));
        const recu=CHIF.file(async([t,b])=>{if(dead)return;
          if(b[0]!==123){const d=x&&await x.ouvre(b);if(d!==undefined&&!dead)onData(d);return}
          let m;try{m=JSON.parse(CHIF.td.decode(b))}catch(e){return}
          if(m.k==='ok'&&!opened){const y=await CHIF.verifie(moi,m,sel,envoi);if(y&&!dead){x=y;opened=true;clearTimeout(to);onOpen(x.envoie)}}
          else if(m.k==='close'&&(opened||!t.endsWith('/tous')))fail()});
        cl.on('message',(t,b)=>recu([t,b]));
        cl.on('error',fail);cl.on('close',()=>{if(opened||dead)fail()});
        addEventListener('beforeunload',()=>{try{send({k:'close'})}catch(e){}});
      };tryB()});
    }).catch(()=>onErr('lib'));
  }
};

const rnd=a=>a[Math.floor(Math.random()*a.length)];
const BOTS=['Albane','Basile','Céleste','Dorian','Elsa','Firmin','Gaspard','Hortense','Isidore','Jeanne','Léon','Margot','Noé','Octavie','Pia','Quentin','Rose'];
/* ---------- décor : Brumeval dans la brume ---------- */
const FOGT={};
function fogTile(seed,day){
  const k=seed+(day?'d':'n');if(FOGT[k])return FOGT[k];
  const c=day?'0 0 0 0 .93 0 0 0 0 .92 0 0 0 0 .88':'0 0 0 0 .78 0 0 0 0 .84 0 0 0 0 .88';
  const svg=`<svg xmlns='http://www.w3.org/2000/svg' width='1000' height='200'><defs><filter id='f' x='0' y='0' width='100%' height='100%'><feTurbulence type='fractalNoise' baseFrequency='0.0035 0.02' numOctaves='4' seed='${seed}' stitchTiles='stitch'/><feColorMatrix values='${c} 0 0 0 2.4 -1.05'/></filter><linearGradient id='g' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='%23fff' stop-opacity='0'/><stop offset='.4' stop-color='%23fff'/><stop offset='.75' stop-color='%23fff'/><stop offset='1' stop-color='%23fff' stop-opacity='0'/></linearGradient><mask id='m'><rect width='1000' height='200' fill='url(%23g)'/></mask></defs><rect width='1000' height='200' filter='url(%23f)' mask='url(%23m)'/></svg>`;
  return FOGT[k]='data:image/svg+xml,'+svg.replace(/</g,'%3C').replace(/>/g,'%3E').replace(/#/g,'%23');
}
/* les animations repartent à chaque rendu : on les recale sur l'horloge pour qu'elles restent continues */
const lag=d=>`animation-delay:-${((performance.now()/1000)%d).toFixed(2)}s`;
function fogBand(seed,day,y,h,op,cls,d){const t=fogTile(seed,day);return `<g class="${cls}" style="${lag(d)}" opacity="${op}"><image href="${t}" x="0" y="${y}" width="1000" height="${h}" preserveAspectRatio="none"/><image href="${t}" x="1000" y="${y}" width="1000" height="${h}" preserveAspectRatio="none"/></g>`}
function pine(x,b,h){const w=h*.42;let d='';for(let i=0;i<4;i++){const t=b-h+i*h*.2,bw=w*(.38+i*.2),by=t+h*.34;d+=`M${x} ${t.toFixed(1)}L${(x+bw*.5).toFixed(1)} ${by.toFixed(1)}L${(x+bw*.18).toFixed(1)} ${(by-1.5).toFixed(1)}L${(x+bw*.62).toFixed(1)} ${(by+h*.06).toFixed(1)}L${(x-bw*.62).toFixed(1)} ${(by+h*.06).toFixed(1)}L${(x-bw*.18).toFixed(1)} ${(by-1.5).toFixed(1)}L${(x-bw*.5).toFixed(1)} ${by.toFixed(1)}Z`}return d+`M${x-1.4} ${b-h*.12}h2.8V${b}h-2.8Z`}
function ridge(y0,amp,seed,step=18){let d=`M0 260V${y0}`;for(let x=0;x<=1000;x+=step){const y=y0-amp*(Math.sin(x*.006+seed)*.55+Math.sin(x*.017+seed*2.3)*.3+Math.sin(x*.041+seed*5.1)*.15);d+=`L${x} ${y.toFixed(1)}`}return d+'V260Z'}
function scene(day,sm,tall){
  const id=(tall?'t':sm?'s':'b')+(day?'d':'n'),B=236,Y0=tall?-150:0;
  let stars='';if(!day)for(let i=0;i<(tall?260:110);i++){const x=(i*389+i*i*13)%1000,y=Y0+(i*i*7+i*31)%(150-Y0),r=i%7?.6:1.2;stars+=`<circle cx="${x}" cy="${y}" r="${r}"${i%9===0?` class="tw" style="animation-delay:-${i%4}s"`:''}/>`}
  const mx=day?300:635,my=tall?-20:sm?(day?150:120):(day?118:78),mr=day?44:(sm?20:30);
  const P=day?{s0:'#2f5fb0',s1:'#f08a5d',s2:'#ffd98a',far:'#b0628a',mid:'#6b4a86',vil:'#33306b',fg:'#1b1f4a',win:'#ffe7a8',fog:.35}
             :{s0:'#07082a',s1:'#2a1f7a',s2:'#c22a86',far:'#4a2a92',mid:'#241a66',vil:'#120f3e',fg:'#080824',win:'#ffc63d',fog:.2};
  const trees=[];for(let x=-10;x<1010;x+=11){const h=16+((x*7919)%13);trees.push(pine(x+((x*31)%5),B-38+Math.sin(x*.012)*6,h))}
  const fg=[[18,150],[66,112],[112,138],[150,96],[862,104],[902,146],[948,118],[990,156]].map(([x,h])=>pine(x,B+18,h)).join('');
  const house=(x,w,h,r,o={})=>{const b=B-24;let s=`<path d="M${x} ${b}V${b-h}L${x+w/2} ${b-h-r}L${x+w} ${b-h}V${b}Z"/>`;
    if(o.ch)s+=`<rect x="${x+w*.68}" y="${b-h-r*.8}" width="5" height="${r*.7}"/>`;
    if(o.win)s+=`<rect class="win" style="${lag(5)}" x="${x+w*.3}" y="${b-h*.66}" width="${w*.18}" height="${h*.3}" fill="${P.win}"/>`+(o.win>1?`<rect x="${x+w*.58}" y="${b-h*.66}" width="${w*.18}" height="${h*.3}" fill="${P.win}" opacity=".8"/>`:'');
    if(o.ch&&!day)s+=`<circle class="smoke" filter="url(#bl${id})" style="${lag(7)}" cx="${x+w*.68+2.5}" cy="${b-h-r*.85}" r="5" fill="#9aa6ad"/><circle class="smoke" filter="url(#bl${id})" style="animation-delay:-${((performance.now()/1000+3.5)%7).toFixed(2)}s" cx="${x+w*.68+3}" cy="${b-h-r*.85}" r="4" fill="#9aa6ad"/>`;
    return s};
  const vb=B-24,church=`<path d="M470 ${vb}V${vb-40}h34V${vb}Z M478 ${vb-40}V${vb-62}l9-12 9 12V${vb-40}Z M486 ${vb-74}V${vb-96}h2V${vb-74}Z"/><rect x="${483}" y="${vb-90}" width="8" height="2"/><circle cx="487" cy="${vb-54}" r="3.4" fill="${P.win}" opacity=".9"/>`;
  return `<svg class="scene" viewBox="0 ${Y0} 1000 ${260-Y0}" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
  <defs><linearGradient id="sky${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P.s0}"/><stop offset=".6" stop-color="${P.s1}"/><stop offset="1" stop-color="${P.s2}"/></linearGradient>
  <radialGradient id="glow${id}"><stop offset="0" stop-color="${day?'#fff1c9':'#e9dbb2'}" stop-opacity="${day?.75:.42}"/><stop offset="1" stop-color="${day?'#fff1c9':'#e9dbb2'}" stop-opacity="0"/></radialGradient>
  <filter id="bl${id}" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="2.6"/></filter><linearGradient id="fade${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#05061c" stop-opacity="0"/><stop offset="1" stop-color="#05061c"/></linearGradient></defs>
  <rect y="${Y0}" width="1000" height="${260-Y0}" fill="url(#sky${id})"/>
  ${day?'':`<g fill="#ece4d3" opacity=".75">${stars}</g>`}
  <circle cx="${mx}" cy="${my}" r="${mr*3.2}" fill="url(#glow${id})"/>
  <circle cx="${mx}" cy="${my}" r="${mr}" fill="${day?'#fff0cc':'#ece0bb'}" opacity="${day?.85:1}"/>
  ${day?'':`<g fill="#d6c999" opacity=".7"><circle cx="${mx-mr*.3}" cy="${my-mr*.2}" r="${mr*.18}"/><circle cx="${mx+mr*.28}" cy="${my+mr*.3}" r="${mr*.12}"/><circle cx="${mx+mr*.18}" cy="${my-mr*.38}" r="${mr*.08}"/></g>`}
  <path d="${ridge(150,46,1.3,14)}" fill="${P.far}"/>
  ${fogBand(3,day,110,80,P.fog*.55,'fl',120)}
  <path d="${ridge(188,22,4.1)}" fill="${P.mid}"/>
  <path fill="${P.mid}" d="${trees.join('')}"/>
  ${fogBand(7,day,150,80,P.fog,'fl fl2',80)}
  <path d="M230 ${B}Q290 ${vb+4} 330 ${vb}Q420 ${vb-26} 520 ${vb-20}T715 ${vb}Q765 ${vb+6} 810 ${B}Z" fill="${P.vil}"/>
  <g fill="${P.vil}">${house(330,36,26,20,{win:1,ch:1})}${house(372,28,20,16)}${house(404,44,32,24,{win:2,ch:1})}${house(452,16,18,12)}${church}${house(512,30,24,18,{win:1})}${house(548,40,30,22,{ch:1,win:1})}${house(594,28,22,16,{win:1})}${house(628,34,24,18,{ch:1})}${house(668,24,18,14,{win:1})}</g>
  <path d="M0 ${B}Q250 ${B-14} 500 ${B-6}T1000 ${B-4}V260H0Z" fill="${P.fg}"/>
  <path fill="${P.fg}" d="${fg}"/>
  ${day?'':`<g class="eyes" style="${lag(7)}" fill="#e2563c"><ellipse cx="128" cy="${B-6}" rx="2.4" ry="1.4"/><ellipse cx="138" cy="${B-6}" rx="2.4" ry="1.4"/></g>`}
  ${fogBand(11,day,190,70,P.fog*.9,'fl fl3',55)}
  <rect y="200" width="1000" height="60" fill="url(#fade${id})"/></svg>`;
}
function mistLayer(){if(document.getElementById('mist'))return;const m=document.createElement('div');m.id='mist';m.setAttribute('aria-hidden','true');m.innerHTML=`<i style="background-image:url(&quot;${fogTile(5,0)}&quot;)"></i><i style="background-image:url(&quot;${fogTile(9,0)}&quot;)"></i>`;document.body.prepend(m)}
const ICO={music:'<svg viewBox="0 0 24 24"><path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg>',voice:'<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>',card:'<svg viewBox="0 0 24 24"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M12 8l2.5 4L12 16l-2.5-4z"/></svg>',book:'<svg viewBox="0 0 24 24"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 21V5M8 7h7"/></svg>'};
const TABS=[['visage','Visage'],['cheveux','Cheveux'],['tenue','Tenue'],['acc','Accessoire'],['fond','Fond'],['photo','Photo']];
function meFace(sz){return ME.usePhoto&&okPhoto(ME.photo)?`<img class="av" src="${ME.photo}" width="${sz}" height="${sz}" alt="Ta photo">`:avatar(ME.av,sz)}
function tiles(k){const a=cleanAv(ME.av);return `<div class="tiles">${AVOPT[k].map((l,i)=>`<button class="tile ${a[k]===i?'on':''}" data-a="avset" data-v="${k}:${i}" aria-pressed="${a[k]===i}">${avatar(Object.assign({},a,{[k]:i}),64)}<span>${l}</span></button>`).join('')}</div>`}
function sw(k,cols){const a=cleanAv(ME.av);return `<div class="swatches">${cols.map((c,i)=>`<button class="sw ${a[k]===i?'on':''}" data-a="avset" data-v="${k}:${i}" style="background:${Array.isArray(c)?`radial-gradient(circle at 35% 30%,${c[0]},${c[1]})`:c}" aria-label="Couleur ${i+1}" aria-pressed="${a[k]===i}"></button>`).join('')}</div>`}
function atelier(){
  const t=APP.S.atab||'visage';let body='';
  if(t==='visage')body=`<h4>Teint</h4>${sw('s',SK)}<h4>Regard</h4>${tiles('e')}<h4>Barbe</h4>${tiles('f')}`;
  else if(t==='cheveux')body=`<h4>Couleur</h4>${sw('c',HC)}<h4>Coiffure</h4>${tiles('h')}`;
  else if(t==='tenue')body=`<h4>Couleur</h4>${sw('k',OC)}<h4>Vêtement</h4>${tiles('o')}`;
  else if(t==='acc')body=`<h4>Accessoire</h4>${tiles('a')}`;
  else if(t==='fond')body=`<h4>Ciel derrière toi</h4>${sw('g',BGC)}`;
  else body=`<h4>Ta photo</h4><p class="note">Choisis une image sur ton ordinateur ou ton téléphone, puis cadre ton visage. Elle reste sur ton appareil et n’est envoyée qu’aux joueurs de ta partie, en petite taille.</p>
    <label class="btn filebtn"><input type="file" id="photoin" accept="image/*" hidden>Choisir une photo</label>
    ${APP.S.crop?`<div class="cropwrap"><canvas id="cropc" width="480" height="480" aria-label="Recadrage : fais glisser pour déplacer"></canvas><label class="row" style="margin-top:10px"><span>Zoom</span><input type="range" id="cropz" min="1" max="4" step="0.01" value="${APP.S.crop.z}" style="flex:1"></label><p class="note">Fais glisser l’image pour placer ton visage dans le cercle.</p><div class="row"><button class="btn" data-a="cropok">Utiliser cette photo</button><button class="ghost" data-a="cropno">Annuler</button></div></div>`:''}
    ${ME.photo&&!APP.S.crop?`<div class="row" style="margin-top:12px">${`<img class="av" src="${ME.photo}" width="64" height="64" alt="">`}<label class="tg"><input type="checkbox" id="usephoto" ${ME.usePhoto?'checked':''}> Utiliser ma photo comme portrait</label><button class="ghost small" data-a="photodel">Supprimer la photo</button></div>`:''}`;
  return `<section class="card atelier"><div class="atl"><div class="avstage">${meFace(176)}</div><div class="avname"><b>${esc(ME.name||'Ton prénom')}</b><span class="mut">${esc(ME.title||'')}</span></div>
   <label for="nm">Prénom</label><input id="nm" maxlength="18" value="${esc(ME.name)}" placeholder="Prénom" autocomplete="off">
   <label for="ttl">Titre (facultatif)</label><input id="ttl" maxlength="24" value="${esc(ME.title||'')}" placeholder="ex : la boulangère" autocomplete="off">
   <button class="ghost" data-a="avrnd" style="margin-top:10px">Portrait au hasard</button></div>
   <div class="atr"><h3>Ton personnage</h3><div class="tabs" role="tablist">${TABS.map(([k,l])=>`<button role="tab" class="tab ${t===k?'on':''}" aria-selected="${t===k}" data-a="atab" data-v="${k}">${l}</button>`).join('')}</div><div class="tabbody">${body}</div></div></section>`;
}
/* recadrage de photo */
function drawCrop(){const c=$('#cropc');if(!c||!APP.S.crop)return;const x=c.getContext('2d'),C=APP.S.crop,W=c.width,sc=Math.max(W/C.img.width,W/C.img.height)*C.z;
  x.fillStyle='#0c0f12';x.fillRect(0,0,W,W);x.drawImage(C.img,W/2-C.img.width*sc/2+C.ox,W/2-C.img.height*sc/2+C.oy,C.img.width*sc,C.img.height*sc);
  x.save();x.fillStyle='rgba(10,6,14,.62)';x.beginPath();x.rect(0,0,W,W);x.arc(W/2,W/2,W*.42,0,Math.PI*2,true);x.fill('evenodd');x.restore();
  x.strokeStyle='#c9a45e';x.lineWidth=3;x.beginPath();x.arc(W/2,W/2,W*.42,0,Math.PI*2);x.stroke()}
function exportCrop(){const C=APP.S.crop,W=480,R=W*.42,o=document.createElement('canvas');o.width=o.height=144;const x=o.getContext('2d'),f=144/(2*R),sc=Math.max(W/C.img.width,W/C.img.height)*C.z;
  x.fillStyle='#0c0f12';x.fillRect(0,0,144,144);x.setTransform(f,0,0,f,-(W/2-R)*f,-(W/2-R)*f);x.drawImage(C.img,W/2-C.img.width*sc/2+C.ox,W/2-C.img.height*sc/2+C.oy,C.img.width*sc,C.img.height*sc);
  let q=.85,d=o.toDataURL('image/jpeg',q);while(d.length>30000&&q>.3){q-=.15;d=o.toDataURL('image/jpeg',q)}return d}
document.addEventListener('change',e=>{if(e.target.id!=='photoin')return;const f=e.target.files&&e.target.files[0];if(!f)return;
  const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{APP.S.crop={img:im,z:1,ox:0,oy:0};APP.render()};im.onerror=()=>{APP.S.err='Cette image ne peut pas être lue. Essaie une photo JPEG ou PNG.';APP.render()};im.src=r.result};r.readAsDataURL(f)});
document.addEventListener('input',e=>{if(e.target.id==='cropz'&&APP.S.crop){APP.S.crop.z=+e.target.value;drawCrop()}});
document.addEventListener('pointerdown',e=>{if(e.target.id!=='cropc'||!APP.S.crop)return;const c=e.target,k=c.width/c.getBoundingClientRect().width;let lx=e.clientX,ly=e.clientY;c.setPointerCapture(e.pointerId);
  const mv=ev=>{APP.S.crop.ox+=(ev.clientX-lx)*k;APP.S.crop.oy+=(ev.clientY-ly)*k;lx=ev.clientX;ly=ev.clientY;drawCrop()};const up=()=>{c.removeEventListener('pointermove',mv);c.removeEventListener('pointerup',up)};
  c.addEventListener('pointermove',mv);c.addEventListener('pointerup',up)});
const CREDIT=`<p class="credit">Musique : <a href="https://tannerhelland.com/music.html" target="_blank" rel="noopener">Tanner Helland</a>, licence <a href="https://creativecommons.org/licenses/by/4.0/deed.fr" target="_blank" rel="noopener">CC BY 4.0</a> (« Surreptitious », « The Haunting », « Hidden Tears », « Halls of Despair », « Daybreak », « Nevermore »).</p>`;
function saveName(){const el=$('#nm');if(el){ME.name=el.value.trim().slice(0,18);sv('bv-me',ME)}return ME.name}
/* ====== Actions du personnage, communes aux pages ====== */
const ATUI={
  avrnd:()=>{const {m,q}=ME.av;ME.av={...randAv(),m,q};ME.usePhoto=false;sv('bv-me',ME);APP.render()},
  avset:v=>{const [k,i]=v.split(':');const a=cleanAv(ME.av);if(k in AVN){a[k]=+i;ME.av=cleanAv(a);ME.usePhoto=false;sv('bv-me',ME);APP.render()}},
  atab:v=>{APP.S.atab=v;APP.render()},
  cropok:()=>{ME.photo=exportCrop();ME.usePhoto=true;APP.S.crop=null;sv('bv-me',ME);APP.render()},
  cropno:()=>{APP.S.crop=null;APP.render()},
  photodel:()=>{ME.photo=null;ME.usePhoto=false;sv('bv-me',ME);APP.render()},
};
document.addEventListener('input',e=>{
  if(e.target.id==='ttl'){ME.title=e.target.value.slice(0,24);sv('bv-me',ME);const t=$('.avname span');if(t)t.textContent=ME.title}
  if(e.target.id==='nm'){const t=$('.avname b');if(t)t.textContent=e.target.value.trim()||'Ton prénom'}});
document.addEventListener('change',e=>{if(e.target.id==='nm')saveName();else if(e.target.id==='usephoto'){ME.usePhoto=e.target.checked&&okPhoto(ME.photo);sv('bv-me',ME);APP.render()}});
