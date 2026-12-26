/* Fabrique lib/three.js : three.js en un seul fichier, lisible par un navigateur de télé de 2017 (Chromium 63), avec un objet global THREE.
   La version 0.160 est voulue : c'est l'une des dernières à fonctionner aussi en WebGL 1, que beaucoup de télés n'ont pas dépassé.

   Il faut : npm i esbuild three@0.160.1 (dans n'importe quel dossier)
   Usage : NODE_PATH=<ce dossier>/node_modules node outils/lib3d.mjs */
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {mkdirSync} from 'node:fs';
import path from 'node:path';
const ici=process.env.NODE_PATH||process.cwd(),esbuild=createRequire(path.join(ici,'x.js'))('esbuild');
const but=path.join(path.dirname(path.dirname(fileURLToPath(import.meta.url))),'lib');mkdirSync(but,{recursive:true});
await esbuild.build({entryPoints:[path.join(ici,'three/build/three.module.js')],bundle:true,minify:true,format:'iife',globalName:'THREE',target:'chrome63',legalComments:'inline',outfile:path.join(but,'three.js')});
