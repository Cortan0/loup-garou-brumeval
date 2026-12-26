/* ====== Le son ====== vrais instruments et vrai public (sons/, voir sons/CREDITS.txt), et les voix de Midi et Minuit (voix/) */
const SFX=(()=>{
  let c=null,bus=null,lit=null,parole=null,on=ld('sfx')!==false,voix=ld('voix')!==false,fondS=null,fondG=null,enVoix=null;
  const NOMS=['intro','fin','annonce','question','valide','tic','tac','roulement','elimine','bon1','bon2','bon3','rate1','rate2','rate3','neutre','arrive','rideau','rires','bravos','blague','reflexion'],
    VAR={bon:3,rate:3},FORCE={intro:.6,fin:.62,annonce:.62,question:.3,valide:.6,tic:.3,tac:.3,roulement:.6,elimine:.45,bon:.55,rate:.42,neutre:.4,arrive:.32,rideau:.35,rires:.5,bravos:.5,blague:.45},
    B={},tour={};
  const charger=u=>B[u]=B[u]||fetch(u).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((ok,non)=>c.decodeAudioData(b,ok,non))).catch(()=>{delete B[u];return null});
  const piste=n=>charger('sons/'+n+'.mp3?v=32');
  const init=()=>{if(!c){c=new (window.AudioContext||window.webkitAudioContext)();const k=c.createDynamicsCompressor();k.threshold.value=-14;k.connect(c.destination);
      bus=c.createGain();bus.connect(k);lit=c.createGain();lit.connect(k);parole=c.createGain();parole.gain.value=1.15;parole.connect(k);if(on)NOMS.forEach(piste)}
    if(c.state==='suspended')c.resume()};
  document.addEventListener('pointerdown',()=>{if(on||voix)try{init()}catch(e){}},{capture:true});
  document.addEventListener('keydown',()=>{if(window.TELE&&(on||voix)||c&&c.state==='suspended')try{init()}catch(e){}},{capture:true});
  const pret=()=>c&&c.state==='running';
  /* la musique et les bruitages s'effacent quand on parle */
  const sourdine=x=>{if(document.documentElement.dataset.mega)MUSIC.duck(x);if(!c)return;for(const g of [bus,lit])g.gain.setTargetAtTime(x?.38:1,c.currentTime,x?.05:.25)};
  return{muet:false,get on(){return on},get voix(){return voix},
    jouer(k,dans=0){if(!on||this.muet||!pret()||!FORCE[k])return;const n=VAR[k]?k+(1+(tour[k]=((tour[k]??-1)+1)%VAR[k])):k,t0=c.currentTime;
      piste(n).then(b=>{const t=t0+dans;if(!b||c.currentTime-t>.6)return;const s=c.createBufferSource(),g=c.createGain();s.buffer=b;if(k==='valide'||k==='elimine')s.playbackRate.value=.94+Math.random()*.12;g.gain.value=FORCE[k];s.connect(g);g.connect(bus);s.start(Math.max(t,c.currentTime))})},
    /* un son du village de Brumeval (sons/brumeval/), « dans » secondes plus tard */
    village(n,f=.7,dans=0){if(!on||this.muet||!pret())return;const t0=c.currentTime;charger('sons/brumeval/'+n+'.mp3?v=32').then(b=>{if(!b||c.currentTime-t0>1.5+dans)return;const s=c.createBufferSource(),g=c.createGain();s.buffer=b;g.gain.value=f;s.connect(g);g.connect(bus);s.start(Math.max(c.currentTime,t0+dans))})},
    /* la musique de réflexion, le temps d'une question */
    fond(x){if(x&&(!on||this.muet||!pret()))x=false;if(!!x===!!fondG)return;
      if(!x){const s=fondS,g=fondG;fondS=fondG=null;g.gain.cancelScheduledValues(c.currentTime);g.gain.setTargetAtTime(0,c.currentTime,.12);if(s)s.stop(c.currentTime+.8);return}
      const g=fondG=c.createGain();g.gain.value=0;g.gain.setTargetAtTime(.26,c.currentTime+.2,.5);g.connect(lit);
      piste('reflexion').then(b=>{if(!b||fondG!==g)return;const s=fondS=c.createBufferSource();s.buffer=b;s.loop=true;s.loopEnd=Math.min(b.duration,64*60/116);s.connect(g);s.start()})},
    /* dit une réplique enregistrée ; rend sa durée en ms, ou 0 si on ne peut pas l'entendre */
    async parler(id){this.taire();if(!voix||this.muet||!pret())return 0;const jeton=enVoix={};const b=await charger('voix/'+id+'.mp3');if(!b||enVoix!==jeton)return 0;
      const s=c.createBufferSource();s.buffer=b;s.connect(parole);jeton.s=s;sourdine(true);s.onended=()=>{if(enVoix===jeton){enVoix=null;sourdine(false)}};s.start();return b.duration*1000},
    taire(){const j=enVoix;enVoix=null;if(j&&j.s){try{j.s.stop()}catch(e){}}sourdine(false)},
    prevoir(id){if(voix&&c)charger('voix/'+id+'.mp3')},
    basculer(){on=!on;sv('sfx',on);if(on)try{init();NOMS.forEach(piste);this.jouer('valide')}catch(e){}else this.fond(false)},
    basculerVoix(){voix=!voix;sv('voix',voix);if(voix)try{init()}catch(e){}else this.taire()}};
})();
