/* ====== Bruitages du plateau, fabriqués en direct (aucun fichier) ====== */
const SFX=(()=>{
  let c=null,out,on=ld('sfx')!==false;
  const init=()=>{if(!c){c=new (window.AudioContext||window.webkitAudioContext)();out=c.createGain();out.gain.value=.5;const k=c.createDynamicsCompressor();out.connect(k);k.connect(c.destination)}if(c.state==='suspended')c.resume()};
  document.addEventListener('pointerdown',()=>{if(on)try{init()}catch(e){}},{capture:true});
  const n=(f,t,d,v=.2,type='triangle',f2)=>{const o=c.createOscillator(),g=c.createGain(),a=c.currentTime+t;o.type=type;o.frequency.setValueAtTime(f,a);if(f2)o.frequency.exponentialRampToValueAtTime(f2,a+d);g.gain.setValueAtTime(0,a);g.gain.linearRampToValueAtTime(v,a+.012);g.gain.exponentialRampToValueAtTime(.0001,a+d);o.connect(g);g.connect(out);o.start(a);o.stop(a+d+.05)};
  const souffle=(t,d,v,f,f2)=>{const b=c.createBuffer(1,c.sampleRate*d,c.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1;const s=c.createBufferSource(),q=c.createBiquadFilter(),g=c.createGain(),a=c.currentTime+t;s.buffer=b;q.type='bandpass';q.Q.value=.8;q.frequency.setValueAtTime(f,a);q.frequency.exponentialRampToValueAtTime(f2,a+d);g.gain.setValueAtTime(0,a);g.gain.linearRampToValueAtTime(v,a+d*.3);g.gain.linearRampToValueAtTime(0,a+d);s.connect(q);q.connect(g);g.connect(out);s.start(a)};
  const S={
    intro(){souffle(0,.7,.35,300,3200);[262,330,392,523].forEach((f,i)=>{n(f,.35+i*.11,.3,.16,'sawtooth');n(f/2,.35+i*.11,.3,.12,'square')});[523,659,784].forEach(f=>n(f,.86,.9,.13,'sawtooth'))},
    question(){n(392,0,.14,.16);n(587,.1,.3,.16)},
    valide(){n(660,0,.09,.14,'square');n(990,.06,.12,.1,'square')},
    tic(){n(1150,0,.05,.13,'square')},
    bon(){[523,659,784,1047].forEach((f,i)=>n(f,i*.07,.4,.17));souffle(.1,1.1,.12,1800,2600)},
    rate(){n(233,0,.28,.17,'sawtooth',208);n(185,.24,.5,.17,'sawtooth',155)},
    neutre(){n(494,0,.2,.14);n(494,.16,.3,.12)},
    fin(){[392,392,392,523].forEach((f,i)=>{n(f,i*.15,i===3?1.2:.16,.16,'sawtooth');n(f*1.26,i*.15,i===3?1.2:.16,.12,'sawtooth')});for(let i=0;i<5;i++)souffle(.5+i*.32,.6,.16,1400+i*200,2400)}
  };
  return{get on(){return on},
    /* la voix de Croc : de petites syllabes graves */
    parler(){if(!on||!c||c.state!=='running')return;try{const f=120+Math.random()*70;n(f,0,.06,.05,'sawtooth',f*.8);n(f*3.1,0,.045,.02,'square')}catch(e){}},jouer(k){if(!on||!c||c.state!=='running'||!S[k])return;try{S[k]()}catch(e){}},basculer(){on=!on;sv('sfx',on);if(on)try{init();S.valide()}catch(e){}}};
})();
