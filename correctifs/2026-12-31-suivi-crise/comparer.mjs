// Compare l'ancien et le nouveau suivi sur tous les textes des jeux du 16/12. Usage : node comparer.mjs <keo.js>
import fs from 'node:fs';import {pathToFileURL} from 'node:url';import {resolve} from 'node:path';
import {suiviCrise as N} from './suivi-crise.js';import {suiviCrise as A} from '../2026-12-29-suivi-crise/suivi-crise.js';
const {crisisReply:c}=await import(pathToFileURL(resolve(process.argv[2])));
const T=new Set(),lis=o=>{typeof o==='string'?o.length<600&&T.add(o):o&&typeof o==='object'&&Object.values(o).forEach(lis)};
const J=new URL('../2026-12-16-crise-v3/jeux/',import.meta.url);for(const f of fs.readdirSync(J,{recursive:true}))if(f.endsWith('.json'))lis(JSON.parse(fs.readFileSync(new URL(f,J))));
const n=r=>r?.urgent?'alerte':r?.doubt?'question':r?'calme':'rien',D={},baisse=[];
for(const p of ['','doute::fr','doute:re:fr:danger','danger::fr','danger:fr:fr','danger:nc:fr','proche::fr','violence::fr','lieu-danger:fr:fr','danger::fr::q-intake'])for(const q of T){
 const a=A(c,q,p,false),b=N(c,q,p,false);if(JSON.stringify(a)===JSON.stringify(b))continue;
 const k=[p||'(début)',n(a)+'→'+n(b),a?.answer===b?.answer?'même texte':'texte différent'].join(' | ');(D[k]??=[]).push(q);if(a?.urgent&&!b?.urgent)baisse.push([p,q]);}
console.log(T.size,'textes, 10 états');for(const [k,v] of Object.entries(D))console.log(k,v.length,JSON.stringify(v.slice(0,5)));console.log('alertes baissées',baisse.length,JSON.stringify(baisse));
