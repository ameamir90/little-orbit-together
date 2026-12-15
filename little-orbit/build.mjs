import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
const base=new URL('./',import.meta.url);const read=p=>readFileSync(new URL(p,base),'utf8');
mkdirSync(new URL('public/',base),{recursive:true});
writeFileSync(new URL('public/index.html',base),read('lib/page.html').replace('/* MODEL */',()=>read('lib/model.cjs')).replace('/* APP */',()=>read('lib/app.js')).replace('/* STYLE */',()=>read('lib/style.css')));
