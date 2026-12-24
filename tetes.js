/* ====== Les personnages ====== chaque joueur est un profil imprimé en aplats, composé pièce par pièce.
   av.n est un tableau de nombres, dans l'ordre de PIECES : pour ajouter une pièce, la mettre à la fin ; pour ajouter un choix, à la fin de sa liste.
   Les têtes d'avant (av.m l'allure, av.q les couleurs, sans av.n) sont traduites par ANCIENNES. av.m = 11 veut dire « ma photo ». */
const PEAU=['#fadfc8','#f3c8a6','#e9b087','#d6935f','#c4834f','#a5643a','#7f4a2c','#573220','#e4472b','#f3b32a','#1f7a5c','#1d4e89','#f08a6b','#1c1b22','#7a3558','#8fc4cf'];
const CHEV=['#1c1b22','#3b2417','#6b3d22','#9c5a2c','#c98a3d','#edc468','#b5402a','#8d8a86','#e9e2d4','#e4472b','#f3b32a','#1d4e89','#1f7a5c','#e58ba5','#7a3558','#8fc4cf'];
const TISSU=['#e4472b','#f3b32a','#1f7a5c','#1d4e89','#f08a6b','#1c1b22','#c4834f','#7a3558','#f2e6cd','#8fc4cf','#e9a9b8','#7d8f3c','#8e2a24','#7c7884'];
const clair=c=>{const n=parseInt(c.slice(1),16),f=x=>(x/=255)<.04?x/12.9:((x+.055)/1.055)**2.4;return .2126*f(n>>16)+.7152*f(n>>8&255)+.0722*f(n&255)};
/* le ton d'à côté : une encre un peu plus foncée, ou plus claire si elle est déjà noire */
const ton=(c,p=.16)=>clair(c)<.03?shade(c,p*1.1):shade(c,-p);
const trait=c=>clair(c)>.26?'#1c1b22':'#f2e6cd';

/* o : p peau, c cheveux, t traits du visage, k habit, d détail de l'habit, x chapeau, l lunettes et bijoux ; po, co, ko, xo : le ton d'à côté */
const NEZ=[['Pointu','L228 144 '],['Droit','L220 150 '],['Grand','L236 149 '],['Rond','Q236 122 222 150L'],['Retroussé','Q205 124 229 124 230 143 206 151L'],['Aquilin','Q229 110 229 151L'],['Petit','Q205 128 215 135 219 149 205 151L'],['Large','Q208 124 228 132 243 152 222 158L']];
const MENTON=[['Rond','Q204 214 154 217V244'],['Carré','L205 190Q206 219 174 219L154 218V244'],['En avant','Q197 176 209 194 215 219 184 221L154 215V244'],['Fin','Q200 204 178 214 166 219 154 206V244'],['Généreux','Q214 214 184 224 176 238 154 236V244']];
const YEUX=[
  ['Vif',o=>`<circle cx="162" cy="112" r="9.500" fill="${o.t}"/>`],
  ['Rieur',o=>`<path d="M148 116q14-16 28 0" stroke="${o.t}" stroke-width="7" fill="none"/>`],
  ['Paisible',o=>`<path d="M148 110q14 12 28 0" stroke="${o.t}" stroke-width="7" fill="none"/>`],
  ['Mi-clos',o=>`<path d="M146 109H180" stroke="${o.t}" stroke-width="7"/><path d="M154 110a10 10 0 0 0 20 0z" fill="${o.t}"/>`],
  ['Grand ouvert',o=>`<path d="M142 113Q162 90 184 111 164 134 142 113Z" fill="#fffaf0"/><circle cx="167" cy="112" r="9" fill="#1c1b22"/>`],
  ['Cils',o=>`<circle cx="164" cy="113" r="9.500" fill="${o.t}"/><path d="M146 108Q160 94 178 104M150 103l-9-7M159 98l-4-10M170 98l3-10" stroke="${o.t}" stroke-width="5" fill="none"/>`],
  ['Perçant',o=>`<path d="M142 104L182 112 176 122Q156 126 142 104Z" fill="#fffaf0"/><circle cx="168" cy="114" r="7" fill="#1c1b22"/><path d="M140 102L184 111" stroke="${o.t}" stroke-width="6"/>`],
  ['Trait de khôl',o=>`<path d="M134 104Q160 92 184 111 162 128 134 104Z" fill="${o.t}"/><circle cx="168" cy="110" r="4" fill="${o.p}"/>`]];
const SOURCILS=[['Sans'],['Fins','M144 88Q160 78 180 86',5],['Épais','M142 90L160 80 182 84',11],['Arqués','M142 90Q158 66 182 84',7],['Froncés','M142 78L184 92',9],['Levés','M144 76Q162 64 182 74',7],['Broussailleux','M138 88l10-9 5 4 7-9 6 6 8-7 4 8 8 0',9]];
const BOUCHE=[
  ['Sourire',o=>`<path d="M160 174q18 14 38 1" stroke="${o.t}" stroke-width="7" fill="none"/>`],
  ['Calme',o=>`<path d="M166 178h33" stroke="${o.t}" stroke-width="7"/>`],
  ['En coin',o=>`<path d="M160 180q20-3 36-14" stroke="${o.t}" stroke-width="7" fill="none"/>`],
  ['Grand rire',o=>`<path d="M152 168H201Q200 202 176 201 154 196 152 168Z" fill="${o.p==='#1c1b22'?'#e4472b':'#1c1b22'}"/><path d="M154 168H201L200 178H157Z" fill="#fffaf0"/>`],
  ['Pulpeuse',o=>`<path d="M168 177Q184 163 206 169 211 175 203 178 211 184 202 190 182 194 168 177Z" fill="${o.lv}"/><path d="M168 177H203" stroke="${o.p}" stroke-width="3"/>`],
  ['Moue',o=>`<path d="M164 184q16-13 34-5" stroke="${o.t}" stroke-width="7" fill="none"/>`],
  ['Tire la langue',o=>`<path d="M160 173q18 9 40 0" stroke="${o.t}" stroke-width="7" fill="none"/><path d="M180 178L202 175Q222 184 212 194 194 200 180 178Z" fill="${o.lv}"/>`],
  ['Oh !',o=>`<ellipse cx="189" cy="179" rx="9" ry="12" fill="${o.t}"/>`]];
const MARQUES=[['Sans'],
  ['Taches de rousseur',o=>`<g fill="${ton(o.p,.3)}">${[[150,138],[163,133],[176,138],[157,148],[170,147],[183,150],[190,137]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.200"/>`).join('')}</g>`],
  ['Joue rose',o=>`<circle cx="152" cy="148" r="16" fill="${clair(o.p)>.12&&o.p!=='#e4472b'&&o.p!=='#f08a6b'?'#e4472b':'#f08a6b'}" opacity=".5"/>`],
  ['Grain de beauté',o=>`<circle cx="168" cy="158" r="4.500" fill="${o.t}"/>`],
  ['Rides',o=>`<path d="M136 100l-10-6M135 111h-12M136 122l-10 6M156 160q-10 10-8 24" stroke="${ton(o.p,.34)}" stroke-width="4.500" fill="none"/>`],
  ['Cicatrice',o=>`<path d="M146 134L172 160M150 148l10-8M160 158l10-8" stroke="${ton(o.p,.38)}" stroke-width="5"/>`],
  ['Pansement',o=>`<g transform="rotate(-24 156 146)"><rect x="134" y="138" width="44" height="17" rx="8" fill="#f2e6cd"/><rect x="149" y="138" width="14" height="17" fill="#f2b49c"/></g>`],
  ['Paillettes',o=>`<path fill="${o.p==='#f3b32a'?'#e4472b':'#f3b32a'}" d="M150 130l4 9 9 4-9 4-4 9-4-9-9-4 9-4zM172 142l3 6 6 3-6 3-3 6-3-6-6-3 6-3z"/>`]];

/* cheveux : r derrière la tête, v la masse devant (elle reçoit une ombre et un reflet), w les mèches par-dessus, o l'oreille est dégagée */
const CALOTTE='M20 124Q4-2 112-2 200-2 207 68';
const boules=(L,c)=>`<g fill="${c}">${L.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`;
/* des mèches épaisses, chacune bordée du ton d'à côté */
const meches=(L,w,o)=>L.map(d=>`<path d="${d}" stroke="${o.co}" stroke-width="${w+5}" stroke-linecap="round" fill="none"/><path d="${d}" stroke="${o.c}" stroke-width="${w}" stroke-linecap="round" fill="none"/>`).join('');
const CHEVEUX=[
  ['Crâne lisse',o=>({o:1})],
  ['Rasé',o=>({o:1,v:`<path d="M23 112Q18 15 112 15 192 15 202 82 176 66 140 66L128 98H106L98 122 72 128 62 172Q26 160 23 112Z" fill="${o.c}" opacity=".62"/>`})],
  ['Couronne',o=>({o:1,v:`<path d="M23 92Q44 78 68 92 88 104 88 122L78 160Q72 192 54 189 22 160 23 92Z" fill="${o.c}"/>`,w:`<path d="M36 112Q36 140 50 164M56 108Q56 130 64 146" stroke="${o.co}" stroke-width="6" fill="none"/>`})],
  ['Coupe courte',o=>({o:1,v:`<path d="${CALOTTE} 126 66 106 130 86 102 68 130 78 160 42 180 20 154 20 124Z" fill="${o.c}"/>`,w:`<path d="M44 62Q74 22 126 22" stroke="${o.co}" stroke-width="6" fill="none"/>`})],
  ['Raie de côté',o=>({o:1,v:`<path d="M20 124Q0 0 104-6 152-22 196 6 226 30 208 78 188 48 132 46 116 74 106 118 L78 126 70 168Q42 180 28 160 20 144 20 124Z" fill="${o.c}"/>`,w:`<path d="M132 46Q96 40 62 60M142 18Q176 20 198 44" stroke="${o.co}" stroke-width="6" fill="none"/>`})],
  ['Banane',o=>({o:1,v:`<path d="M22 124Q8 36 72 10 96-46 172-42 240-34 226 26 220 56 196 60 160 46 128 72L108 118 78 126 68 168Q28 170 22 124Z" fill="${o.c}"/>`,w:`<path d="M92 24Q122-18 178-18 206-14 204 12M44 72Q56 46 84 34" stroke="${o.co}" stroke-width="7" fill="none"/>`})],
  ['Dégradé',o=>({o:1,v:`<path d="M23 112Q22 60 60 36L132 60 108 118 78 126 64 172Q26 160 23 112Z" fill="${o.c}" opacity=".6"/><path d="M42 58Q48-14 124-16 206-20 208 74 178 52 132 62 84 72 42 58Z" fill="${o.c}"/>`})],
  ['Brosse',o=>({o:1,v:`<path d="M22 120L14-22Q110-46 214-20L206 74Q170 56 132 62L108 118 78 126 66 168Q28 166 22 120Z" fill="${o.c}"/>`,w:`<path d="M50-6V24M86-12V20M122-14V18M158-12V20" stroke="${o.co}" stroke-width="6"/>`})],
  ['Hérissé',o=>({o:1,v:`<path d="M22 128L-6 104 18 88-10 54 24 48 8 8 46 20 50-26 82 2 106-42 126-4 166-36 170 6 212-8 200 28 232 46 206 78Q162 54 130 70L108 118 78 126 66 168Q30 168 22 128Z" fill="${o.c}"/>`})],
  ['Crête',o=>({o:1,v:`<path d="M23 112Q18 15 112 15 192 15 202 82 170 64 136 66L108 118 78 126 64 172Q26 160 23 112Z" fill="${o.c}" opacity=".35"/><path d="M18 150L-26 128 6 104-28 66 12 58-6 8 40 18 46-34 86-2 116-50 140-8 188-34 186 14 222 22 204 74Q176 20 112 20 40 22 34 104 34 136 46 164Z" fill="${o.c}"/>`})],
  ['Boucles courtes',o=>({o:1,v:`<path d="M24 122Q-16 72 26 34 34-14 86-10 126-38 164 0 212 8 202 68 174 82 150 60 114 82 98 62 92 104 62 106 62 156 36 152 24 142 24 122Z" fill="${o.c}"/>`,w:`<path d="M58 40q10-18 26-8M104 24q14-14 28 0M42 88q6-16 22-12M148 34q12-8 22 4" stroke="${o.co}" stroke-width="6" fill="none"/>`})],
  ['Afro',o=>({r:`<circle cx="92" cy="62" r="116" fill="${o.c}"/>`,v:`<path d="M20 130Q8 4 112 0 208 2 206 74 156 66 124 88 104 104 100 146 62 176 28 168Z" fill="${o.c}"/>`,w:`<g fill="none" stroke="${o.co}" stroke-width="6"><path d="M12 30q8-16 24-12M66-18q14-12 28 0M-2 90q4-16 18-16M126 6q14-8 26 4M58 38q12-12 26-2M40 118q4-14 18-14"/></g>`})],
  ['Pixie',o=>({o:1,v:`<path d="M22 130Q0 4 108-8 206-10 214 92 190 96 172 60 150 92 112 84L104 126 84 118 78 170Q60 196 38 188 46 166 22 130Z" fill="${o.c}"/>`,w:`<path d="M72 32Q120 14 172 60M52 74Q80 48 112 48" stroke="${o.co}" stroke-width="6" fill="none"/>`})],
  ['Carré',o=>({r:`<path d="M6 226Q-24 2 112-2 212-4 210 90L150 120 104 226Z" fill="${o.c}"/>`,v:`<path d="M6 226Q-24 2 112-2 212-4 210 90 150 60 122 88 128 160 104 226Z" fill="${o.c}"/>`,w:`<path d="M40 206Q26 90 92 40M74 214Q76 130 104 78" stroke="${o.co}" stroke-width="6" fill="none"/>`})],
  ['Carré à frange',o=>({r:`<path d="M2 214Q-20-8 112-8L150 120 110 214Z" fill="${o.c}"/>`,v:`<path d="M2 214Q-24-10 112-10 214-10 212 86H140Q132 120 132 190L116 214Z" fill="${o.c}"/>`,w:`<path d="M176 84V48M148 86V40M36 200Q24 90 74 34M76 204Q70 130 96 72" stroke="${o.co}" stroke-width="6" fill="none"/>`})],
  ['Mi-long décoiffé',o=>({r:`<path d="M10 130L-10 236 22 220 26 250 54 224 72 246 96 200 100 100Z" fill="${o.c}"/>`,v:`<path d="M16 150Q-12-4 104-12 222-14 214 92 198 98 178 50 162 88 126 84 128 130 108 176L98 150 84 214 62 190 34 218 34 180 8 196Z" fill="${o.c}"/>`,w:`<path d="M58 164Q46 84 104 32M128 62Q152 50 160 26" stroke="${o.co}" stroke-width="6" fill="none"/>`})],
  ['Long lisse',o=>({r:`<path d="M4 366Q-20 0 112-4L150 120 100 366Z" fill="${o.c}"/>`,v:`<path d="M0 366Q-22-4 112-4 210-4 208 84 146 62 122 96 116 150 104 214V366Z" fill="${o.c}"/>`,w:`<path d="M34 350Q14 110 84 38M70 356Q62 160 104 70" stroke="${o.co}" stroke-width="6" fill="none"/>`})],
  ['Long ondulé',o=>({r:`<path d="M4 200Q-16 0 112-4L150 120 100 340Z" fill="${o.c}"/>`,v:`<path d="M8 160Q-22-6 112-6 214-6 208 86 150 58 124 94 134 140 110 172 132 214 106 252 126 296 98 338 66 356 40 338 8 346-6 318-24 290-2 256-28 220 2 192-6 176 8 160Z" fill="${o.c}"/>`,w:`<path d="M40 320Q14 280 42 240 14 196 44 150 44 84 92 40M78 318Q100 282 76 244 104 208 82 166" stroke="${o.co}" stroke-width="6" fill="none"/>`})],
  ['Long bouclé',o=>({r:`<path d="M10 200Q0 0 112 0L140 120 90 280Z" fill="${o.c}"/>`,v:boules([[72,62,36],[40,30,38],[88,8,36],[138,8,34],[178,34,30],[190,62,20],[18,78,36],[6,128,34],[14,180,36],[4,232,36],[34,274,34],[72,256,32],[78,206,32],[70,156,32],[92,108,24],[104,66,30],[56,96,40]],o.c),w:`<g fill="none" stroke="${o.co}" stroke-width="6"><path d="M30 34q8-20 28-14M92 8q14-14 30-2M8 88q2-18 20-20M4 188q2-18 20-18M56 160q10-16 24-6M28 246q4-16 22-14M62 216q8-14 22-6M148 22q14-10 26 2"/></g>`})],
  ['Chignon haut',o=>({o:1,r:`<circle cx="50" cy="-4" r="46" fill="${o.c}"/>`,v:`<path d="M20 132Q0 6 112 6 196 6 206 78 146 58 118 82L104 122 82 122 78 166Q56 188 34 178 22 160 20 132Z" fill="${o.c}"/>`,w:`<path d="M28-16Q48-34 72-14M44 70Q72 40 122 40M56 112Q66 84 96 70" stroke="${o.co}" stroke-width="6" fill="none"/>`})],
  ['Chignon bas',o=>({o:1,r:`<circle cx="8" cy="176" r="38" fill="${o.c}"/>`,v:`<path d="M18 134Q0 0 112 0 202 0 208 80 146 48 112 92L104 122 82 124 74 172Q46 200 24 180Z" fill="${o.c}"/>`,w:`<path d="M-14 168Q4 148 28 164M34 128Q42 58 116 34" stroke="${o.co}" stroke-width="6" fill="none"/>`})],
  ['Queue de cheval',o=>({o:1,r:`<path d="M38 60Q-26 26-36 96-46 150-22 188-34 222-8 252 28 196 14 138 12 100 46 96Z" fill="${o.c}"/>`,v:`<path d="M20 126Q4 0 112 0 202 0 208 80 146 50 114 88L104 122 82 124 74 166Q42 182 26 156Z" fill="${o.c}"/>`,w:`<path d="M-16 180Q-22 110 8 74M40 82Q70 38 126 34" stroke="${o.co}" stroke-width="6" fill="none"/><path d="M16 58L42 92 28 104 4 72Z" fill="${o.l}"/>`})],
  ['Natte',o=>({v:`<path d="M18 112Q12-2 112-2 200 0 206 78 124 70 94 122 74 148 60 176L20 176Z" fill="${o.c}"/><g fill="${o.c}"><ellipse cx="38" cy="186" rx="28" ry="22"/><ellipse cx="34" cy="218" rx="27" ry="22"/><ellipse cx="32" cy="250" rx="25" ry="21"/><ellipse cx="32" cy="282" rx="23" ry="20"/><path d="M14 306L10 350 32 336 54 352 50 306Z"/></g>`,w:`<path d="M22 200l14 10 18-14M18 232l14 10 18-14M16 264l14 10 18-14M50 90Q76 42 134 36" stroke="${o.co}" stroke-width="6" fill="none"/><path d="M10 298H54V314H10Z" fill="${o.l}"/>`})],
  ['Macarons',o=>({o:1,r:`<circle cx="26" cy="2" r="40" fill="${o.c}"/><circle cx="140" cy="-18" r="34" fill="${o.ct}"/>`,v:`<path d="M20 130Q2 4 112 4 202 4 206 84 176 84 158 52 136 86 112 88L104 122 82 122 74 168Q40 180 26 156Z" fill="${o.c}"/>`,w:`<path d="M6-4Q24-24 46-4 42 18 24 14M88 6Q56 60 60 120" stroke="${o.co}" stroke-width="6" fill="none"/>`})],
  ['Tresses collées',o=>({o:1,r:meches(['M26 130Q-6 196 6 268','M46 140Q22 206 32 288'],16,o)+`<path d="M-4 252h20v13h-20zM21 272h21v13H21z" fill="${o.l}"/>`,v:`<path d="${CALOTTE} 140 66 116 96L104 122 82 124 70 176Q40 186 24 156Z" fill="${o.c}"/>`,w:`<g fill="none" stroke="${o.p}" stroke-width="3.500"><path d="M198 58Q90 20 28 102M168 66Q90 50 34 136M130 78Q82 78 46 164M190 30Q100-6 32 62"/></g>`})],
  ['Locks',o=>({v:`<path d="M20 124Q0-10 112-10 208-8 210 78 150 52 124 88L112 132 20 150Z" fill="${o.c}"/>`,w:meches(['M18 80Q-22 150-12 256','M36 96Q2 180 10 284','M100 96Q104 150 98 208','M58 100Q30 190 36 296','M80 98Q66 180 68 272'],19,o)+`<path d="M30 60Q-4 130 0 150H110Q96 110 130 70L110 40Z" fill="${o.c}"/><g stroke="${o.co}" stroke-width="5.500" fill="none"><path d="M196 44Q110-14 26 92M172 58Q90 26 40 130M134 72Q84 72 62 142M112 92Q92 108 88 140"/></g><path d="M24 236h23v12H24zM-22 204h22v12h-22zM60 214h22v12H60z" fill="${o.l}"/>`})],
  ['Mulet',o=>({o:1,r:`<path d="M20 130Q-18 200-16 262L14 246 30 274 50 248 74 262 96 170Z" fill="${o.c}"/>`,v:`<path d="M20 130L8 60 36 40 40 4 76 8 104-20 132-2 168-14 180 12 208 30 206 78Q170 54 130 68L108 118 82 124 74 176 40 190Z" fill="${o.c}"/>`,w:`<path d="M8 232Q14 196 34 172M46 236Q48 206 62 184M60 60Q80 36 110 32" stroke="${o.co}" stroke-width="6" fill="none"/>`})]];

/* barbes : j suit la mâchoire (coupée au bord du visage), v dépasse */
const MOUST=`M160 171Q176 150 200 157 212 160 220 172 204 176 194 170 180 178 160 171Z`;
const BARBE=[['Sans'],
  ['Trois jours',o=>({j:`<path d="M84 128Q112 176 150 164 176 144 216 154V222H100Q78 176 84 128Z" fill="${o.c}" opacity=".3"/>`})],
  ['Moustache',o=>({v:`<path d="${MOUST}" fill="${o.c}"/>`})],
  ['Guidon',o=>({v:`<path d="M146 160Q142 180 160 180 188 182 200 160 214 176 232 164 236 150 226 146 228 158 214 156 198 144 184 156 164 172 154 158Z" fill="${o.c}"/>`})],
  ['Bouc',o=>({v:`<path d="M166 196Q184 190 202 194 210 214 194 236 174 226 166 196Z" fill="${o.c}"/><path d="${MOUST}" fill="${o.c}"/>`})],
  ['Collier',o=>({j:`<path d="M72 112L94 116Q100 176 142 196 176 202 208 190V222H100Q70 180 72 112Z" fill="${o.c}"/>`})],
  ['Barbe courte',o=>({j:`<path d="M72 112L96 118Q104 160 136 162 160 144 214 152V172L166 174 168 184 214 186V222H100Q68 180 72 112Z" fill="${o.c}"/>`,v:`<path d="${MOUST}" fill="${o.c}"/>`})],
  ['Barbe pleine',o=>({v:`<path d="M62 126Q58 250 146 264 216 254 208 162 172 150 150 172 102 172 98 120Z" fill="${o.c}"/><path d="M168 182h34" stroke="${o.t}" stroke-width="6"/><path d="M90 170Q104 220 146 236" stroke="${o.co}" stroke-width="6" fill="none"/>`,b:1})],
  ['Grande barbe',o=>({v:`<path d="M62 126Q54 220 92 262 122 330 160 340 196 316 212 252 222 190 208 160 172 150 150 172 102 172 98 120Z" fill="${o.c}"/><path d="M168 182h34" stroke="${o.t}" stroke-width="6"/><path d="M92 186Q104 250 150 300M130 196Q140 244 168 274" stroke="${o.co}" stroke-width="6" fill="none"/>`,b:1})],
  ['Favoris',o=>({j:`<path d="M76 108L104 112Q104 150 146 160 150 184 128 190 84 184 76 108Z" fill="${o.c}"/>`})]];

/* chapeaux : c la ligne sous laquelle les cheveux dépassent (null : tout caché), r derrière, v devant */
const bord=(y,z=y)=>`M-60 ${y+64}Q-14 ${y+8} 22 ${y}L212 ${z}Q250 ${z+6} 290 ${z+60}V420H-60Z`;
const COIFFE=[['Sans'],
  ['Melon',o=>({c:bord(66),v:`<path d="M-8 78H240L198 58Q192-36 112-36T30 58Z" fill="${o.x}"/><path d="M31 38H195L197 58H29Z" fill="${o.xd}"/>`})],
  ['Casquette',o=>({c:bord(72,60),v:`<path d="M10 94Q10-8 112-8T206 66L268 78Q270 96 244 96L190 84Q100 74 10 94Z" fill="${o.x}"/><path d="M206 66L268 78Q270 96 244 96L188 84Z" fill="${o.xo}"/><path d="M112-6Q80 30 84 80" stroke="${o.xo}" stroke-width="5" fill="none"/><circle cx="112" cy="-6" r="10" fill="${o.xo}"/>`})],
  ['Béret',o=>({c:bord(70,34),v:`<path d="M0 66Q0-32 116-32 220-30 222 38 190 58 108 56 42 60 20 96 0 90 0 66Z" fill="${o.x}"/><path d="M106-30l6-22" stroke="${o.x}" stroke-width="11"/><path d="M20 92Q44 60 108 56 190 58 220 39" stroke="${o.xo}" stroke-width="7" fill="none"/>`})],
  ['Bonnet',o=>({c:bord(70),v:`<path d="M10 70Q8-34 112-34T210 66Z" fill="${o.x}"/><path d="M4 60Q112 32 214 56V88Q112 70 4 94Z" fill="${o.xo}"/><circle cx="108" cy="-42" r="20" fill="${o.xd}"/><path d="M52 44Q56-4 84-26M108 38V-26M166 44Q160 0 136-26" stroke="${o.xo}" stroke-width="5" fill="none"/>`})],
  ['Bob',o=>({c:bord(66),v:`<path d="M34 40Q36-22 60-26H160Q188-22 194 40L236 92Q112 60-8 96Z" fill="${o.x}"/><path d="M34 40Q112 24 194 40" stroke="${o.xo}" stroke-width="7" fill="none"/>`})],
  ['Paille',o=>({c:bord(62),v:`<path d="M-44 76Q112 40 274 74 264 92 240 86 112 62-10 92-38 92-44 76Z" fill="${o.x}"/><path d="M40 62Q36-32 74-32 112-20 148-32 188-32 188 62 112 50 40 62Z" fill="${o.x}"/><path d="M39 32Q112 18 188 32V62Q112 48 40 62Z" fill="${o.xd}"/>`})],
  ['Haut-de-forme',o=>({c:bord(58),v:`<path d="M-12 76Q112 50 238 74V62L190 54 200-56H22L34 54-12 62Z" fill="${o.x}"/><path d="M31 24H193L190 54 112 50 34 54Z" fill="${o.xd}"/>`,h:1})],
  ['Bandeau',o=>({c:null,v:`<path d="M20 84Q110 34 207 62L208 86Q110 60 20 110Z" fill="${o.x}"/><path d="M22 92L-18 112-10 132 24 108-6 156 14 164 34 106Z" fill="${o.xo}"/>`})],
  ['Turban',o=>({c:bord(82,56),v:`<path d="M12 104Q-20 20 50-18 112-54 176-20 226 10 208 78 130 58 12 104Z" fill="${o.x}"/><path d="M16 76Q90-6 206 34M10 44Q90-30 184-14M26 100Q120 44 209 66" stroke="${o.xo}" stroke-width="7" fill="none"/><circle cx="178" cy="26" r="11" fill="${o.xd}"/>`})],
  ['Voile',o=>({c:'',v:`<path d="M154 214Q96 200 100 118 112 54 206 78 206 8 112-6-2-8 2 120 2 180-14 232-20 290 40 300 150 316 206 262 196 232 154 214Z" fill="${o.x}"/><path d="M154 214Q176 230 190 254M36 230Q90 262 176 250M22 180Q60 224 132 226" stroke="${o.xo}" stroke-width="6" fill="none"/>`})],
  ['Couronne',o=>({c:null,v:`<path d="M28 46L16-32 62 0 100-50 132-2 186-38 196 42Q112 22 28 46Z" fill="${o.x}"/><path d="M29 30Q112 8 194 26V42Q112 24 30 46Z" fill="${o.xo}"/><g fill="${o.xd}"><circle cx="100" cy="-50" r="9"/><circle cx="16" cy="-34" r="9"/><circle cx="187" cy="-40" r="9"/><circle cx="110" cy="6" r="8"/></g>`,h:1})],
  ['Casque audio',o=>({c:null,v:`<path d="M84 118Q62-22 128-20" stroke="${o.x}" stroke-width="15" fill="none"/><ellipse cx="88" cy="132" rx="27" ry="34" fill="${o.x}"/><ellipse cx="90" cy="132" rx="14" ry="20" fill="${o.xd}"/>`,e:1})],
  ['Chapeau de fête',o=>({c:null,v:`<path d="M40 34L116-52 180 22Q112-6 40 34Z" fill="${o.x}"/><path d="M72 0L112 8M94-26L160 0" stroke="${o.xd}" stroke-width="9"/><circle cx="116" cy="-46" r="13" fill="${o.xd}"/>`,h:1})],
  ['Oreilles de loup',o=>({c:null,v:`<path d="M34 34L36-58 88-4ZM112-6L156-60 170 12Z" fill="${o.x}"/><path d="M46 14L46-30 72-4ZM130-6L152-34 158 4Z" fill="${o.xd}"/><path d="M34 40Q100-22 174 18" stroke="${o.x}" stroke-width="11" fill="none"/>`,h:1})],
  ['Fleurs',o=>({c:null,v:[[52,34,1],[92,6,.9],[134,4,1],[172,26,.85]].map(([x,y,s],i)=>`<g transform="translate(${x} ${y}) scale(${s})"><g fill="${i%2?o.xd:o.x}">${[0,72,144,216,288].map(a=>`<circle cx="0" cy="-15" r="12" transform="rotate(${a})"/>`).join('')}</g><circle r="9" fill="${i%2?o.x:'#f2e6cd'}"/></g>`).join('')})]];

const LUNETTES=[['Sans'],
  ['Rondes',o=>`<g fill="none" stroke="${o.lt}" stroke-width="7"><circle cx="166" cy="112" r="22"/><path d="M144 110H88"/><path d="M188 108l12 2"/></g>`],
  ['Carrées',o=>`<g fill="none" stroke="${o.lt}" stroke-width="8"><path d="M142 94H192V130H146Z"/><path d="M142 106H88"/></g>`],
  ['Œil-de-chat',o=>`<path d="M128 82Q168 92 198 96 200 132 168 132 144 130 142 104Z" fill="none" stroke="${o.l}" stroke-width="8"/><path d="M142 104H88" stroke="${o.l}" stroke-width="7"/>`],
  ['Soleil',o=>`<path d="M138 92H200Q202 134 170 134 142 134 138 92Z" fill="${o.ls}"/><path d="M142 98H88" stroke="${o.ls}" stroke-width="9"/><path d="M150 104l12 18" stroke="${o.p}" stroke-width="5"/>`,1],
  ['Rondes teintées',o=>`<circle cx="167" cy="112" r="25" fill="${o.l}"/><circle cx="167" cy="112" r="25" fill="none" stroke="#1c1b22" stroke-width="5"/><path d="M142 108H88" stroke="#1c1b22" stroke-width="6"/>`,1],
  ['Cœur',o=>`<path d="M168 138Q132 114 142 96 156 82 168 98 182 82 197 96 204 116 168 138Z" fill="${o.l}"/><path d="M142 102H88" stroke="${o.l}" stroke-width="8"/>`,1],
  ['Monocle',o=>`<circle cx="166" cy="112" r="23" fill="none" stroke="${o.l}" stroke-width="7"/><path d="M166 135Q150 200 128 236" stroke="${o.l}" stroke-width="4" fill="none"/>`],
  ['Cache-œil',o=>`<path d="M140 96Q170 88 192 98 194 134 166 134 142 130 140 96Z" fill="#1c1b22"/><path d="M142 100L26 74M190 98L204 88" stroke="#1c1b22" stroke-width="6"/>`,1]];
const OREILLE=[['Sans'],
  ['Clou',o=>`<circle cx="84" cy="156" r="7" fill="${o.l}"/>`],
  ['Perle',o=>`<circle cx="83" cy="168" r="14" fill="${o.l}"/>`],
  ['Anneau',o=>`<circle cx="82" cy="174" r="17" fill="none" stroke="${o.l}" stroke-width="7"/>`],
  ['Pendante',o=>`<path d="M83 154V170" stroke="${o.l}" stroke-width="5"/><path d="M83 166L98 192 83 210 68 192Z" fill="${o.l}"/>`],
  ['Éclair',o=>`<path d="M90 154L68 184H82L74 210 100 176H86L96 154Z" fill="${o.l}"/>`],
  ['Écouteur',o=>`<path d="M82 128a11 11 0 1 1 16 10L94 166H84L86 142Z" fill="#fffaf0"/>`]];
const CARRURE=[['Fine','M26 760V296Q32 248 92 238H146Q198 248 204 296V760Z'],['Moyenne','M12 760V292Q18 242 84 236H154Q212 242 218 292V760Z'],['Large','M-14 760V300Q-8 244 78 234H160Q232 244 238 300V760Z']];

/* habits : m motif sur le tissu, c le col par-dessus le cou, g les grands détails, retirés quand un nom est imprimé sur la poitrine */
const HABIT=[
  ['Uni',o=>({})],
  ['T-shirt',o=>({c:`<path d="M80 236Q119 298 158 236" stroke="${o.ko}" stroke-width="10" fill="none"/>`})],
  ['Col roulé',o=>({c:`<path d="M76 206Q119 222 162 206V250Q119 300 76 250Z" fill="${o.k}"/><path d="M76 226Q119 242 162 226M72 248Q119 282 166 248" stroke="${o.ko}" stroke-width="5" fill="none"/>`})],
  ['Marinière',o=>({m:`<g stroke="${o.ko}" stroke-width="11">${[276,304,332,360].map(y=>`<path d="M-20 ${y}H250"/>`).join('')}</g>`,c:`<path d="M80 236Q119 298 158 236" stroke="${o.d}" stroke-width="10" fill="none"/>`})],
  ['Chemise',o=>({c:`<path d="M84 220L120 258 92 284 62 240ZM154 220L120 258 148 284 176 240Z" fill="${o.ks}"/>`,g:`<path d="M120 262V400" stroke="${o.ko}" stroke-width="5"/><g fill="${o.d}"><circle cx="131" cy="296" r="5"/><circle cx="131" cy="332" r="5"/></g>`})],
  ['Costume',o=>({c:`<path d="M84 216L120 262 154 216 168 240 120 292 70 240Z" fill="#fffaf0"/><path d="M110 250H130L134 268 120 278 106 268Z" fill="${o.d}"/>`,g:`<path d="M84 236L120 392 154 236Z" fill="#fffaf0"/><path d="M110 254H130L138 350 120 376 102 350Z" fill="${o.d}"/><path d="M72 236L120 392 60 300 78 288 48 270ZM166 236L120 392 180 300 162 288 192 270Z" fill="${o.ko}"/>`})],
  ['Nœud papillon',o=>({c:`<path d="M84 218L120 256 154 218 168 242 120 276 70 242Z" fill="#fffaf0"/><path d="M120 252L84 234V272ZM120 252L156 234V272Z" fill="${o.d}"/><circle cx="120" cy="253" r="8" fill="${ton(o.d,.25)}"/>`,g:`<path d="M80 238L120 400 158 238Z" fill="#fffaf0"/><g fill="#1c1b22"><circle cx="120" cy="296" r="4.500"/><circle cx="120" cy="326" r="4.500"/></g><path d="M72 236L120 392 56 296ZM166 236L120 392 184 296Z" fill="${o.ko}"/>`})],
  ['Sweat à capuche',o=>({g:`<path d="M100 268V306M140 268V306" stroke="${o.d}" stroke-width="6"/>`,c:`<path d="M58 246Q52 196 88 208 92 246 120 252 148 246 152 208 186 198 180 246 156 276 120 276 82 276 58 246Z" fill="${o.ko}"/>`})],
  ['Blouson',o=>({c:`<path d="M86 212L120 262 98 288 48 250 74 226ZM152 212L120 262 142 288 192 250 166 226Z" fill="${o.ko}"/>`,g:`<path d="M122 262L130 400" stroke="${o.d}" stroke-width="6" stroke-dasharray="7 5"/><path d="M160 312L196 300" stroke="${o.ko}" stroke-width="7"/>`})],
  ['Décolleté',o=>({c:`<path d="M70 236Q84 236 86 232L120 286 152 232Q156 236 170 236L166 240 120 300 74 240Z" fill="${o.ko}"/><path d="M84 230L120 288 154 230Z" fill="${o.p}"/>`})],
  ['Bretelles',o=>({b:`<path d="M12 760V292Q18 242 84 236H154Q212 242 218 292V760Z" fill="${o.p}"/><path d="M20 760V312Q60 300 72 272L82 238H98L100 272Q119 292 138 272L142 238H158L166 272Q178 300 212 312V760Z" fill="${o.k}"/>`})],
  ['Salopette',o=>({m:`<path d="M50 236L74 300M190 236L166 300" stroke="${o.d}" stroke-width="17"/>`,g:`<path d="M58 290H182V400H58Z" fill="${o.d}"/><g fill="${o.ko}"><circle cx="72" cy="302" r="7"/><circle cx="168" cy="302" r="7"/></g>`,c:`<path d="M80 236Q119 298 158 236" stroke="${o.ko}" stroke-width="9" fill="none"/>`})],
  ['Écharpe',o=>({g:`<path d="M150 240L190 240 200 330 160 336Z" fill="${ton(o.d,.2)}"/>`,c:`<path d="M64 214Q119 246 172 208 188 232 174 254 119 284 66 258 52 236 64 214Z" fill="${o.d}"/><path d="M86 226l-6 34M112 234v34M140 230l6 32" stroke="${ton(o.d,.2)}" stroke-width="5"/>`})],
  ['Foulard',o=>({c:`<path d="M70 220Q119 244 166 218L172 240 126 292 66 242Z" fill="${o.d}"/><g fill="#f2e6cd"><circle cx="98" cy="242" r="4.500"/><circle cx="122" cy="254" r="4.500"/><circle cx="146" cy="242" r="4.500"/><circle cx="124" cy="274" r="4.500"/></g>`})],
  ['Collier de perles',o=>({c:boules([[78,232,8],[86,248,8.5],[98,260,9],[113,267,9.5],[130,266,9.5],[145,257,9],[155,244,8.5],[160,229,8]],o.d)})],
  ['Cape',o=>({c:`<path d="M54 252Q50 190 82 196L120 262 156 196Q190 190 186 252L120 284Z" fill="${o.ko}"/><circle cx="120" cy="268" r="11" fill="${o.d}"/>`,g:`<path d="M120 280L86 420H154Z" fill="${o.ko}"/>`})]];

/* l'ordre de av.n. Chaque entrée : [clé, nombre de choix] */
const PIECES=[['v',MENTON],['z',NEZ],['e',YEUX],['i',SOURCILS],['b',BOUCHE],['r',MARQUES],['h',CHEVEUX],['f',BARBE],['x',COIFFE],['l',LUNETTES],['j',OREILLE],['g',CARRURE],['o',HABIT],['P',PEAU],['C',CHEV],['K',TISSU],['D',TISSU],['X',TISSU],['L',TISSU]];
const lire=a=>{const o={};PIECES.forEach(([k],i)=>o[k]=a[i]);return o},ecrirePerso=o=>PIECES.map(([k])=>o[k]);
const cleanN=n=>PIECES.map(([,L],i)=>{const x=Math.floor(+n[i]);return x>=0&&x<L.length?x:0});
/* les onze allures d'avant : [nez, yeux, bouche, cheveux, barbe, chapeau, lunettes, oreille, habit] */
const ANCIENNES=[[0,0,1,3,0,0,0,0,0],[1,1,0,19,0,0,0,2,0],[2,0,0,3,0,1,0,0,0],[1,0,1,3,7,0,1,0,0],[2,0,2,10,0,0,0,0,0],[3,1,0,13,0,0,0,0,0],[0,0,2,3,0,2,0,0,0],[3,0,0,11,0,0,0,4,0],[2,3,0,3,3,3,0,0,0],[1,1,0,22,0,0,0,0,0],[2,0,2,0,0,0,0,3,0]];
/* les huit jeux de couleurs d'avant : [peau, cheveux, habit, accessoire] */
const ANC_Q=[[8,0,0,1],[9,11,1,0],[10,0,2,0],[11,0,3,1],[12,10,4,3],[13,9,5,1],[4,0,6,2],[14,10,7,0]];
const ancienne=(m,q)=>{const [z,e,b,h,f,x,l,j,o]=ANCIENNES[m]||ANCIENNES[0],[P,C,K,A]=ANC_Q[q]||ANC_Q[0];return ecrirePerso({v:0,z,e,i:0,b,r:0,h,f,x,l,j,g:1,o,P,C,K,D:A,X:A,L:A})};
const persoDe=av=>{const a=cleanAv(av);return lire(a.n||ancienne(a.m,a.q))};

/* une encre qui se détache des deux autres */
const autre=(c,...L)=>[c,'#f2e6cd','#1c1b22','#f3b32a'].find(x=>!L.includes(x));
const encres=o=>{const p=PEAU[o.P],c=CHEV[o.C],k=TISSU[o.K],d=autre(TISSU[o.D],k),x=TISSU[o.X],l=autre(TISSU[o.L],p);
  return {p,c,k,d,x,l,t:trait(p),co:ton(c,.24),ct:ton(c,.12),cl:shade(c,clair(c)<.03?.2:.14),ko:ton(k,.2),ks:clair(k)>.6?ton(k,.12):shade(k,.22),xo:ton(x,.2),xd:x==='#1c1b22'?autre(d,x,k)==='#1c1b22'?'#f3b32a':autre(d,x):clair(x)<.12?'#f2e6cd':'#1c1b22',lt:trait(p)==='#1c1b22'?'#1c1b22':'#f2e6cd',ls:p==='#1c1b22'?'#f2e6cd':'#1c1b22',lv:p==='#e4472b'||p==='#f08a6b'?'#8e2a24':'#e4472b'}};
const encre=p=>{const k=TISSU[persoDe(p.av).K];return {p:k,t:trait(k)}};
let PEID=0;
/* le personnage entier ; nu : sans les grands détails de l'habit, pour laisser la place au nom */
function perso(o,nu){
  const E=encres(o),V='M84 244V204Q22 182 22 104 22 16 112 16T202 104'+NEZ[o.z][1]+'203 153'+MENTON[o.v][1]+'Q119 292 84 244Z',
    H=CHEVEUX[o.h][1](E),B=o.f?BARBE[o.f][1](E):{},X=o.x?COIFFE[o.x][1](E):{c:null},G=HABIT[o.o][1](E),[,LU,cache]=o.l?LUNETTES[o.l]:[],id='pe'+(++PEID),
    coupe=(s,k)=>!s||X.c==null?s||'':X.c===''?'':`<g clip-path="url(#${id}${k})">${s}</g>`,S=SOURCILS[o.i],voile=X.c==='',
    /* avec un nom sur la poitrine, les cheveux longs passent derrière l'épaule */
    dos=nu&&!court(o.h)&&(o.h<19||[22,24,25].includes(o.h)),derriere=s=>dos&&s?`<g clip-path="url(#${id}d)">${s}</g>`:s,
    epaule=dos?`<g clip-path="url(#${id}g)">${G.b||`<path fill="${E.k}" d="${CARRURE[o.g][1]}"/>`}${G.m?`<g clip-path="url(#${id}t)">${G.m}</g>`:''}</g>${G.c||''}`:'';
  return `<defs>${X.c?`<clipPath id="${id}h"><path d="${X.c}"/></clipPath>`:''}${H.v?`<clipPath id="${id}c">${H.v}</clipPath>`:''}<clipPath id="${id}v"><path d="${V}"/></clipPath><clipPath id="${id}t"><path d="${CARRURE[o.g][1]}"/></clipPath>${dos?`<clipPath id="${id}d"><path d="M-90-90H320V238H86V440H-90Z"/></clipPath><clipPath id="${id}g"><path d="M-90 200H86V440H-90Z"/></clipPath>`:''}</defs>
  ${G.b||`<path fill="${E.k}" d="${CARRURE[o.g][1]}"/>`}${G.m||(!nu&&G.g)?`<g clip-path="url(#${id}t)">${G.m||''}${nu?'':G.g||''}</g>`:''}
  <g class="tt">${derriere(coupe(H.r,'h'))}${X.r||''}<path fill="${E.p}" d="${V}"/><path clip-path="url(#${id}v)" d="M84 204Q120 226 170 212V236Q124 262 84 232Z" fill="${ton(E.p,.14)}"/></g>
  ${G.c||''}
  <g class="tt">${B.j?`<g clip-path="url(#${id}v)">${B.j}</g>`:''}${H.v?derriere(coupe(H.v+(window.TELE?'':`<g clip-path="url(#${id}c)"><path d="M-60-60H64Q10 20 18 130T70 420H-60Z" fill="${E.co}" opacity=".55"/><path d="M52 66Q84 2 176 10" stroke="${E.cl}" stroke-width="15" fill="none" opacity=".8"/></g>`)+(H.w||''),'h')):''}${epaule?`</g>${epaule}<g class="tt">`:''}${H.o&&!voile?`<path d="M74 118Q80 100 98 108 112 118 102 138 92 158 80 152Z" fill="${E.p}"/><path d="M84 122q10-8 12 4-2 10-9 14" stroke="${ton(E.p,.28)}" stroke-width="5" fill="none"/>`:''}
   ${o.r?MARQUES[o.r][1](E):''}${S[1]?`<path d="${S[1]}" stroke="${Math.abs(clair(E.c)-clair(E.p))<.04?E.t:E.c}" stroke-width="${S[2]}" fill="none" transform="translate(0 6)"/>`:''}${cache?'':`<g class="oeil">${YEUX[o.e][1](E)}</g>`}${B.b?'':BOUCHE[o.b][1](E)}${B.v||''}${LU?LU(E):''}${X.v||''}${o.j&&!voile&&!X.e?OREILLE[o.j][1](E):''}</g>`}

/* la photo devient une tête ronde sur le même buste ; un vieux « portrait dessiné » aussi */
const tephoto=p=>{const ph=p.photo||(p.ph&&S.photos[p.id]),o=persoDe(p.av),E=encres(o);
  return `<path fill="${E.k}" d="M12 760V292Q18 242 84 236V190H154V236Q212 242 218 292V760Z"/><circle cx="116" cy="104" r="116" fill="${autre(E.d,E.k)}"/>${okPhoto(ph)?`<image href="${ph}" x="12" y="0" width="208" height="208" style="clip-path:circle(50%)" preserveAspectRatio="xMidYMid slice"/>`:avatar(p.av,100).replace(/^<svg class="av" width="100" height="100"/,'<svg x="12" y="0" width="208" height="208"')}`};
const dessin=(p,nu)=>cleanAv(p.av).m===11?tephoto(p):perso(persoDe(p.av),nu);
/* la tête seule, pour les petites tailles */
const tete=(p,sz=64)=>`<svg class="te" width="${sz}" height="${sz}" viewBox="-22 -58 290 290" aria-hidden="true">${dessin(p,1)}</svg>`;
/* le buste : on imprime le nom et les points sur la poitrine. Chacun bouge à son rythme, et reprend son geste là où il en était quand l'écran se redessine (--t0). */
const buste=(p,t='',cl='')=>{const o=encre(p),a=cleanAv(p.av),d=[...String(p.id||a.m+'.'+a.q)].reduce((s,c)=>s*31+c.charCodeAt(0)&65535,7)%97/8;return `<div class="bu ${cl}" style="--p:${o.p};--t:${o.t};--t0:-${(performance.now()/1000+d).toFixed(2)}s"><svg viewBox="-24 -62 296 440" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${dessin(p,!!t)}</svg><div class="nom">${t}</div></div>`};
const moiP=()=>({av:ME.av,photo:ME.usePhoto?ME.photo:null}),maTete=sz=>tete(moiP(),sz);

/* ====== Au hasard ====== des personnages qui tiennent debout : des couleurs qui se détachent, pas trop d'accessoires à la fois */
const parmi=L=>L[ri(L.length)],court=h=>h<13||h===26;
function hasard(){
  const o={v:ri(MENTON.length),z:ri(NEZ.length),e:ri(YEUX.length),i:ri(SOURCILS.length),b:parmi([0,0,1,2,3,3,4,5,6,7]),r:Math.random()<.35?parmi([1,2,3,7]):0,h:ri(CHEVEUX.length),f:0,x:Math.random()<.32?1+ri(COIFFE.length-1):0,l:Math.random()<.38?1+ri(LUNETTES.length-1):0,j:Math.random()<.4?1+ri(OREILLE.length-1):0,g:ri(3),o:1+ri(HABIT.length-1),
    P:Math.random()<.72?ri(8):8+ri(PEAU.length-8),C:Math.random()<.72?ri(9):9+ri(CHEV.length-9)};
  if(Math.random()<(court(o.h)?.45:.06))o.f=1+ri(BARBE.length-1);
  const loin=(L,...R)=>{const V=L.map((c,i)=>i).filter(i=>R.every(r=>Math.abs(clair(L[i])-clair(r))>.05||L[i]!==r&&ecart(L[i],r)>120));return V.length?parmi(V):ri(L.length)};
  if(ecart(CHEV[o.C],PEAU[o.P])<90)o.C=loin(CHEV,PEAU[o.P]);
  o.K=loin(TISSU,PEAU[o.P]);o.D=loin(TISSU,TISSU[o.K],PEAU[o.P]);o.X=loin(TISSU,CHEV[o.C],PEAU[o.P]);o.L=loin(TISSU,PEAU[o.P],CHEV[o.C]);
  return ecrirePerso(o)}
const ecart=(a,b)=>{const f=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),A=f(a),B=f(b);return Math.hypot(...A.map((x,i)=>x-B[i]))};
/* premier passage sur cet appareil : un personnage tout fait attend déjà */
if(!ME.name&&!ME.av.n){ME.av.n=hasard();sv('bv-me',ME)}

/* ====== L'atelier ====== à gauche le personnage en grand, à droite les choix, chacun montré sur soi */
const PAGES={
  modeles:['Modèles'],
  visage:['Visage',['P','Teint',1],['v','Mâchoire','70 20 200 236'],['z','Nez','118 62 136 136'],['b','Bouche','112 92 126 126'],['r','Détail','100 72 130 130']],
  yeux:['Regard',['e','Yeux','110 62 112 100'],['i','Sourcils','110 52 112 100']],
  cheveux:['Cheveux',['C','Couleur',1],['h','Coiffure','-62 -66 330 386']],
  barbe:['Barbe',['C','Couleur',1],['f','Barbe et moustache','34 70 226 226']],
  chapeau:['Chapeau',['X','Couleur',1],['x','Sur la tête','-52 -68 330 330']],
  bijoux:['Lunettes',['L','Couleur',1],['l','Lunettes','62 48 170 140'],['j','À l’oreille','30 76 142 142']],
  tenue:['Tenue',['K','Couleur du tissu',1],['D','Deuxième couleur',1],['o','Vêtement','-24 150 290 230'],['g','Carrure','-40 -30 320 410']],
  photo:['Photo']};
/* des personnages tout faits, pour partir de quelque chose */
const MODELES=[{e:5,i:1,b:4,h:17,j:3,o:9,P:2,C:1,K:12,D:1,X:0,L:1,z:4},{v:1,i:2,b:0,h:5,f:1,o:8,P:1,C:0,K:5,D:0,X:0,L:0,g:2},{e:1,b:3,h:11,j:2,o:3,P:5,C:0,K:8,D:0,X:0,L:1,z:3},{e:0,i:2,b:1,h:6,f:7,l:1,o:4,P:0,C:6,K:2,D:8,X:0,L:0},
  {e:6,i:4,b:2,h:8,f:0,l:0,j:1,o:7,P:12,C:11,K:1,D:5,X:0,L:1},{e:1,i:1,b:0,x:10,h:16,o:0,P:3,C:0,K:3,D:1,X:7,L:1,z:1},{v:4,e:3,i:6,b:1,r:4,h:2,f:2,l:2,o:12,P:1,C:7,K:6,D:2,X:3,L:0,z:2,g:2},{e:4,b:3,h:25,x:0,j:3,o:13,P:6,C:0,K:1,D:0,X:0,L:1,z:7},
  {e:2,b:0,h:14,r:2,x:15,o:10,P:0,C:0,K:0,D:1,X:4,L:1,z:6,g:0},{v:1,e:0,i:3,b:0,h:3,f:9,x:9,o:5,P:4,C:0,K:3,D:1,X:1,L:0,z:5},{e:7,i:3,b:4,h:23,j:4,o:15,P:14,C:13,K:5,D:1,X:0,L:1,z:1},{e:0,i:5,b:6,h:9,l:4,j:1,o:1,P:9,C:9,K:3,D:0,X:0,L:0,z:3},
  {e:1,i:1,b:3,r:1,h:22,x:2,o:11,P:1,C:4,K:8,D:3,X:0,L:3,z:4,g:0},{v:3,e:3,i:3,b:2,h:4,f:3,x:7,l:7,o:6,P:2,C:2,K:5,D:0,X:5,L:1,z:5},{v:1,e:4,i:2,b:0,h:0,f:6,o:2,P:7,C:0,K:0,D:1,X:0,L:1,z:7,g:2},{e:5,i:1,b:0,h:18,l:3,j:5,o:14,P:4,C:5,K:7,D:8,X:0,L:0}]
  .map(m=>ecrirePerso({v:0,z:0,e:0,i:1,b:0,r:0,h:0,f:0,x:0,l:0,j:0,g:1,...m}));
const estPhoto=()=>cleanAv(ME.av).m===11;
/* un fond et un soleil qui font ressortir les couleurs portées */
const decorDe=o=>{const E=encres(o),L=[E.p,E.c,E.k,o.x?E.x:E.c],b=(C)=>C.map(c=>[Math.min(...L.map(x=>ecart(c,x))),c]).sort((a,z)=>z[0]-a[0])[0][1];const f=b(['#b5d6dc','#f6d27e','#bcd9c0','#f2b49c']);return {f,s:b(['#e4472b','#f3b32a','#1d4e89','#1f7a5c','#fffaf0'].filter(c=>ecart(c,f)>110))}};
const vScene=()=>{const d=decorDe(persoDe(ME.av));return `<div class="at-fond" style="--f:${d.f};--s:${d.s}"><i></i>${buste(moiP(),'','at-moi')}</div>`};
const vignette=(o,vb)=>`<svg viewBox="${vb}" aria-hidden="true">${perso(o)}</svg>`;
function vChoix(){
  const t=APP.S.atab in PAGES?APP.S.atab:'modeles',o=persoDe(ME.av);
  if(t==='photo')return vPhoto();
  if(t==='modeles')return `<h4>Pars d’un modèle, puis change ce que tu veux</h4><div class="at-tuiles grand">${MODELES.map((n,i)=>`<button data-a="atmod" data-v="${i}" aria-label="Modèle ${i+1}" class="${!estPhoto()&&n.join()===ecrirePerso(o).join()?'on':''}">${vignette(lire(n),'-62 -68 340 400')}</button>`).join('')}</div>`;
  return PAGES[t].slice(1).map(([k,titre,vb])=>{const L=PIECES.find(x=>x[0]===k)[1];
    return `<h4>${titre}</h4>`+(vb===1?`<div class="at-encres">${L.map((c,i)=>`<button data-a="atset" data-v="${k}:${i}" style="background:${c}" class="${o[k]===i?'on':''}" aria-label="${titre} ${i+1}" aria-pressed="${o[k]===i}"></button>`).join('')}</div>`
      :`<div class="at-tuiles">${L.map((l,i)=>`<button data-a="atset" data-v="${k}:${i}" class="${o[k]===i?'on':''}" aria-pressed="${o[k]===i}">${vignette({...o,...(k==='l'||k==='f'||k==='e'||k==='i'?{x:0}:{}),...(k==='e'||k==='i'?{l:0}:{}),...(k==='h'?{x:0}:{}),...(k==='o'?{h:court(o.h)?o.h:19}:{}),[k]:i},vb)}<span>${l[0]}</span></button>`).join('')}</div>`)}).join('')}
function vPhoto(){const C=APP.S.crop;return `<h4>Ta photo à la place du dessin</h4><p class="note">Choisis une image, puis cadre ton visage. Elle reste sur ton appareil et n’est envoyée qu’aux joueurs de ta partie, en petite taille.</p>
  ${C?`<div class="cropwrap"><canvas id="cropc" width="480" height="480" aria-label="Recadrage : fais glisser pour déplacer"></canvas><label class="at-zoom"><span>Zoom</span><input type="range" id="cropz" min="1" max="4" step="0.01" value="${C.z}"></label><label class="tg"><input type="checkbox" id="cropencre" ${C.encre?'checked':''}> L’imprimer comme une affiche</label><div class="row"><button class="btn" data-a="cropok">Utiliser cette photo</button><button class="lienb" data-a="cropno">Annuler</button></div></div>`
    :`<div class="row"><label class="btn filebtn"><input type="file" id="photoin" accept="image/*" hidden>Choisir une photo</label>${okPhoto(ME.photo)?`<button class="at-ph ${estPhoto()&&ME.usePhoto?'on':''}" data-a="atphoto" aria-pressed="${estPhoto()&&ME.usePhoto}"><img src="${ME.photo}" width="64" height="64" alt="">Porter ma photo</button><button class="lienb" data-a="photodel">Supprimer la photo</button>`:''}</div>${estPhoto()?'<button class="btn b2" data-a="atdessin">Revenir au personnage dessiné</button>':''}`}`}
const vOnglets=()=>{const t=APP.S.atab in PAGES?APP.S.atab:'modeles';return Object.entries(PAGES).map(([k,[n]])=>`<button role="tab" data-a="atab" data-v="${k}" class="${t===k?'on':''}" aria-selected="${t===k}">${n}</button>`).join('')};
/* l'écran complet ; pied : le bouton de fin, au choix de la page */
function vTete(pied=''){return `<section class="ate" id="ate"><div class="at-g"><div id="at-scene">${vScene()}</div>
  <div class="at-noms"><label for="nm">Ton prénom</label><input id="nm" maxlength="18" value="${esc(ME.name)}" placeholder="Prénom" autocomplete="off"><label for="ttl">Ton surnom <small>(facultatif)</small></label><input id="ttl" maxlength="24" value="${esc(ME.title||'')}" placeholder="ex : la terreur du quiz" autocomplete="off">
  <div class="at-outils"><button data-a="athasard">Au hasard</button><button data-a="atretour" ${(APP.S.atavant||[]).length?'':'disabled'}>Annuler</button></div></div></div>
  <div class="at-d"><div class="at-onglets" role="tablist" aria-label="Ton personnage">${vOnglets()}</div><div class="at-choix" id="at-choix">${vChoix()}</div>${pied?`<div class="at-pied">${pied}</div>`:''}</div></section>`}
/* seuls le personnage et les choix se redessinent : la saisie, le défilement et le bouton touché restent en place */
function atMaj(saut){const A=$('#ate');if(!A)return APP.render();
  const c=$('#at-choix'),h=c.scrollTop,f=document.activeElement&&document.activeElement.dataset||{};
  $('#at-scene').innerHTML=vScene();c.innerHTML=vChoix();c.scrollTop=saut==='onglet'?0:h;
  if(saut==='onglet'){const o=$('.at-onglets');o.innerHTML=vOnglets();const b=o.querySelector('.on');o.scrollLeft=b.offsetLeft-o.clientWidth/2+b.clientWidth/2}else if(saut)$('.at-moi').classList.add('change');
  if(f.a&&f.v!=null){const b=A.querySelector(`[data-a="${f.a}"][data-v="${f.v}"]`);if(b)b.focus({preventScroll:true})}
  const r=$('[data-a=atretour]');if(r)r.disabled=!(APP.S.atavant||[]).length;
  document.querySelectorAll('.profil .te').forEach(x=>x.outerHTML=maTete(34));drawCrop()}
function atChange(av,photo=false){(APP.S.atavant=APP.S.atavant||[]).push(JSON.stringify([ME.av,ME.usePhoto]));if(APP.S.atavant.length>40)APP.S.atavant.shift();
  ME.av=cleanAv(av);ME.usePhoto=photo;sv('bv-me',ME);if(typeof SFX!=='undefined')SFX.jouer('valide');atMaj(1)}
/* av.m reste une allure d'avant : c'est ce que voit un ami dont l'appli n'est pas encore à jour */
const dessine=n=>({...ME.av,m:ME.av.m===11?ri(11):ME.av.m,n});
Object.assign(ATUI,{
  atab:v=>{APP.S.atab=v;atMaj('onglet')},
  atset:v=>{const [k,i]=v.split(':'),o=persoDe(ME.av);if(k in o)atChange(dessine(ecrirePerso({...o,[k]:+i})))},
  atmod:v=>atChange(dessine(MODELES[v])),athasard:()=>atChange(dessine(hasard())),
  atphoto:()=>atChange({...ME.av,m:11},true),atdessin:()=>atChange(dessine(ecrirePerso(persoDe(ME.av)))),
  atretour:()=>{const L=APP.S.atavant||[];if(!L.length)return;const [av,ph]=JSON.parse(L.pop());ME.av=cleanAv(av);ME.usePhoto=ph&&okPhoto(ME.photo);sv('bv-me',ME);atMaj(1)},
  cropok:()=>{ME.photo=exportCrop();APP.S.crop=null;atChange({...ME.av,m:11},true)},cropno:()=>{APP.S.crop=null;atMaj()},
  photodel:()=>{ME.photo=null;ME.usePhoto=false;if(estPhoto())atChange(dessine(ecrirePerso(persoDe(ME.av))));else{sv('bv-me',ME);atMaj()}}});
