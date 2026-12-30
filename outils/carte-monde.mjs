/* Fabrique jeux/carte-monde.js. Il faut : npm i world-atlas topojson-client topojson-simplify, puis lancer depuis la racine du dépôt. */
import fs from 'fs';import * as tc from 'topojson-client';import * as ts from 'topojson-simplify';
let w=JSON.parse(fs.readFileSync((process.env.NODE_PATH||'node_modules')+'/world-atlas/countries-50m.json'));
w=ts.presimplify(w);w=ts.simplify(w,.12);w=ts.filter(w,ts.filterWeight(w,.12));
const X=([a,b])=>[((a+180)/360*1000).toFixed(1).replace(/\.0$/,''),((78-b)/360*1000).toFixed(1).replace(/\.0$/,'')];
const ligne=L=>{let d='',p='';for(const q of L){const s=X(q).join(' ');if(s!==p)d+=(d?'L':'M')+s;p=s}return d};
const land=tc.merge(w,w.objects.countries.geometries.filter(g=>g.properties.name!=='Antarctica'));
const suite=r=>{let o=0,p=null;const R=r.map(([a,b])=>{if(p!=null){if(a-p>180)o-=360;if(a-p<-180)o+=360}p=a;return[a+o,b]}),x=R.map(q=>q[0]),c=[R];if(Math.max(...x)>180)c.push(R.map(([a,b])=>[a-360,b]));if(Math.min(...x)<-180)c.push(R.map(([a,b])=>[a+360,b]));return c};
const t=land.coordinates.flatMap(P=>P.flatMap(suite).map(r=>ligne(r)+'Z')).filter(d=>d.split('L').length>3).join('');
const f=tc.mesh(w,w.objects.countries,(a,b)=>a!==b).coordinates.map(ligne).join('');
console.log(t.length,f.length);
fs.writeFileSync('jeux/carte-monde.js',`/* La carte du monde, à plat : x = (longitude + 180) / 360 × 1000, y = (78 − latitude) / 360 × 1000. Données Natural Earth (domaine public). */\nconst CARTE_MONDE={terre:'${t}',bords:'${f}'};\n`);
