// Usage : node test-suivi.mjs <chemin du keo.js du site>   Code de sortie 1 en cas d'écart.
import {pathToFileURL} from 'node:url';import {resolve} from 'node:path';import {suiviCrise} from './suivi-crise.js';
const {crisisReply}=await import(pathToFileURL(resolve(process.argv[2])));
let mal=0;const cas=(depart,tours,attendu,numeros)=>{let f=depart,r;for(const q of tours){r=suiviCrise(crisisReply,q,f,false);f=r?.follow||''}
 const n=r?.urgent?'alerte':r?.doubt?'question':r?'calme':'rien',t=r?.answer||'';
 const ok=n===attendu&&(numeros===undefined||/\b(?:15|112|3114)\b/.test(t)===numeros);if(!ok){mal++;console.log('ÉCART',depart,tours,'attendu',attendu,'obtenu',n,t.slice(0,80))}total++};let total=0;
const D='doute::fr';
for(const p of ['La Réunion','France','Mayotte','Je suis à La Réunion']){cas(D,[p],'question',false);cas(D,[p,'oui'],'alerte',true);cas(D,[p,'non'],'calme')}
cas(D,['Belgique','oui'],'alerte',false);
for(const q of ['oui','ouais','bien sûr','Évidemment',"C'est urgent",'vite','tout le temps',"j'y pense",'aide-moi'])cas(D,[q],'alerte',false);
for(const q of ['non','pas de danger','bien sûr que non','non pas du tout'])cas(D,[q],'calme');
for(const q of ['pas vraiment','plus maintenant','👍'])cas(D,[q],'question',false);
cas('',['je pense au toit','France','oui'],'alerte',true);cas('',['pont',"C'est urgent"],'alerte');cas('',['pont','Bien sûr'],'alerte');
cas('doute:re:fr:danger',['je veux mourir'],'alerte',true);
cas('',['Je suis à Lifou','Je vais en finir ce soir','Je suis en France'],'alerte',false);
cas('',['je veux mourir'],'alerte',false);cas('',['aide-moi à écrire un courrier à ma mairie'],'rien');cas(D,['/psy003'],'rien');
console.log(`${total-mal}/${total} contrôles réussis`);process.exit(mal?1:0);
