/* Fabrique la version télé dans tele/ : tele.js et tele.css, lisibles par un navigateur de 2017 (Chromium 63).
   À relancer après tout changement d'un .js, de jeux.css, de brumeval.css ou de tele/source.css.

   Il faut : npm i esbuild postcss mqtt@5.10.1 qrcode-generator (dans n'importe quel dossier)
   Usage : NODE_PATH=<ce dossier>/node_modules node outils/tele.mjs */
import {createRequire} from 'node:module';
import {readFileSync as lire,writeFileSync as ecrire} from 'node:fs';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
const req=createRequire(path.join(process.env.NODE_PATH||process.cwd(),'x.js')),esbuild=req('esbuild'),postcss=req('postcss');
const ICI=path.dirname(path.dirname(fileURLToPath(import.meta.url))),f=p=>path.join(ICI,p),CIBLE='chrome63';

/* ---------- les scripts : les mêmes que index.html, dans le même ordre, avec le relais MQTT et le QR code ---------- */
const scripts=[...lire(f('index.html'),'utf8').matchAll(/<script src="([^"?]+)/g)].map(m=>lire(f(m[1]),'utf8'));
const lib=async(p,nom)=>(await esbuild.build({stdin:{contents:`import * as m from '${p}';window.${nom}=m.default||m`,resolveDir:path.dirname(process.env.NODE_PATH||process.cwd())},bundle:true,write:false,minify:true,format:'iife',target:CIBLE,platform:'browser',legalComments:'inline'})).outputFiles[0].text;
const vieux=`window.TELE=true;window.globalThis=window;
if(!window.queueMicrotask)window.queueMicrotask=function(f){Promise.resolve().then(f)};
if(!window.AbortController){window.AbortSignal=function(){this.aborted=false;this.f=[]};AbortSignal.prototype={constructor:AbortSignal,addEventListener:function(e,f){this.f.push(f)},removeEventListener:function(e,f){this.f=this.f.filter(function(x){return x!==f})},dispatchEvent:function(){}};
window.AbortController=function(){this.signal=new AbortSignal()};AbortController.prototype.abort=function(){var s=this.signal;if(s.aborted)return;s.aborted=true;s.f.forEach(function(f){f.call(s,{type:'abort',target:s})})}}
if(!Object.fromEntries)Object.fromEntries=function(L){var o={};Array.from(L).forEach(function(x){o[x[0]]=x[1]});return o};
if(!Array.prototype.flat)Array.prototype.flat=function(){return [].concat.apply([],this)};
if(!Array.prototype.flatMap)Array.prototype.flatMap=function(g){return [].concat.apply([],this.map(g))};
`;
const appli=(await esbuild.transform(scripts.join('\n;\n'),{target:CIBLE,minifyWhitespace:true,minifySyntax:true,charset:'utf8'})).code;
ecrire(f('tele/tele.js'),'/* Fichier fabriqué par outils/tele.mjs, ne pas modifier. MQTT.js et qrcode-generator : licence MIT. */\n'+vieux+await lib('mqtt','mqtt')+await lib('qrcode-generator','qrcode')+appli);

/* ---------- le style : l'écran fait toujours 1280 × 720, donc on calcule d'avance tout ce que ces navigateurs ignorent ---------- */
const W=1280,H=720,CONNU={'--h':'64px','--g':'46px','--sy':'78px'},oublis=[];
/* une expression sans variable ni pourcentage, en px */
const calculer=x=>{const t=x.replace(/calc/g,'').replace(/(\d*\.?\d+)px/g,'($1)');return /^[\d\s.()+*/-]+$/.test(t)?Function('return '+t)():null};
const args=x=>{const A=[];let n=0,a='';for(const c of x){if(c==='(')n++;if(c===')')n--;if(c===','&&!n){A.push(a);a=''}else a+=c}return[...A,a]};
function fixer(v){
  v=v.replace(/(-?\d*\.?\d+)(vw|svh|vh|vmax|vmin)\b/g,(_,n,u)=>+(n*(u==='vw'||u==='vmax'?W:H)/100).toFixed(2)+'px').replace(/env\([^)]*\)/g,'0px');
  for(let sur=0;sur<20;sur++){const m=[...v.matchAll(/\b(min|max|clamp)\(/g)].pop();if(!m)return v;
    let i=m.index+m[0].length,n=1;while(n)n+={'(':1,')':-1}[v[i++]]||0;
    const N=args(v.slice(m.index+m[0].length,i-1).replace(/var\((--\w+)\)/g,(t,k)=>CONNU[k]||t)).map(calculer);
    if(N.some(x=>x==null))return null;
    v=v.slice(0,m.index)+(+(m[1]==='clamp'?Math.max(N[0],Math.min(N[1],N[2])):Math[m[1]](...N)).toFixed(2))+'px'+v.slice(i)}
  return null}
const deplier=s=>{const m=s.match(/:is\(/);if(!m)return[s];let i=m.index+4,n=1;while(n)n+={'(':1,')':-1}[s[i++]]||0;return args(s.slice(m.index+4,i-1)).flatMap(x=>deplier(s.slice(0,m.index)+x.trim()+s.slice(i)))};
const css=postcss.parse(lire(f('jeux.css'),'utf8')+lire(f('brumeval.css'),'utf8')+lire(f('foire.css'),'utf8')+lire(f('classiques.css'),'utf8')+lire(f('tele/source.css'),'utf8'));
css.walkAtRules('media',r=>{const q=r.params,ok=[...q.matchAll(/\((min|max)-(width|height):(\d+)px\)/g)];
  if(ok.length&&!/hover|orientation|motion/.test(q)&&ok.every(([,s,d,n])=>s==='min'?(d==='width'?W:H)>=n:(d==='width'?W:H)<=n))r.replaceWith(r.nodes);else r.remove()});
css.walkRules(r=>{if(r.parent.type==='atrule'&&/keyframes/.test(r.parent.name))return;
  r.selectors=r.selectors.flatMap(deplier).map(s=>s.replace(/:focus-visible/g,':focus')).filter(s=>!s.includes(':has('));if(!r.selector||r.selectors.every(s=>/tele=manette|^\.man\b/.test(s)))r.remove()});
css.walkDecls(d=>{const v=fixer(d.value);if(v==null){oublis.push(d.parent.selector+' { '+d.prop+': '+d.value+' }');return d.remove()}d.value=v;
  if(d.prop==='inset'){const p=args(d.value.replace(/\s+(?![^(]*\))/g,',')),q=[p[0],p[1]??p[0],p[2]??p[0],p[3]??p[1]??p[0]];['top','right','bottom','left'].forEach((k,i)=>d.cloneBefore({prop:k,value:q[i]}));return d.remove()}
  if(['mix-blend-mode','content-visibility','contain-intrinsic-size'].includes(d.prop))return d.remove()});
/* l'espace entre les éléments d'une rangée : ces navigateurs ne l'ont que pour les grilles */
css.walkRules(r=>{const g=r.nodes.find(d=>d.prop==='gap');if(!g)return;const flex=r.nodes.some(d=>d.prop==='display'&&/flex/.test(d.value))||/\.jeuz|\.salon/.test(r.selector),col=r.nodes.some(d=>d.prop==='flex-direction'&&d.value==='column')||/\.jeuz/.test(r.selector);
  if(!flex)return g.cloneBefore({prop:'grid-gap'});
  const p=g.value.split(' '),e=col?p[0]:p[1]||p[0];g.remove();r.after(postcss.rule({selectors:r.selectors.map(s=>s+'>*+*'),nodes:[postcss.decl({prop:col?'margin-top':'margin-left',value:e})]}))});
ecrire(f('tele/tele.css'),'/* Fichier fabriqué par outils/tele.mjs, ne pas modifier : changer jeux.css, brumeval.css ou tele/source.css. */\n'+(await esbuild.transform(css.toString(),{loader:'css',target:CIBLE,minify:true})).code);
console.log('Règles à prévoir dans tele/source.css (calcul impossible d’avance) :\n'+oublis.join('\n'));
