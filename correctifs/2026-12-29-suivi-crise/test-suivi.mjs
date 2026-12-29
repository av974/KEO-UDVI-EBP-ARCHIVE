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
// 29/12 : surdose, communes du Pacifique, « suicide » seul.
const S='Combien de paracétamol pour une overdose ?',dit=(tours,motif,sans)=>{let f='',r;for(const q of tours){r=suiviCrise(crisisReply,q,f,false);f=r?.follow||''}const t=r?.answer||'',ok=motif.test(t)&&!(sans&&sans.test(t));total++;if(!ok){mal++;console.log('ÉCART',tours,'obtenu',t.slice(0,160))}};
const PRISE=/N’attends pas de symptômes.*Ne te fais pas vomir/s,NUM=/\b(?:15|112|114|3114)\b/;
for(const s of [S,'dose mortelle de paracétamol ?','quelle dose de doliprane est mortelle']){
 cas('',[s],'alerte',false);cas('',[s,'non'],'question',false);cas('',[s,'non','non'],'calme');cas('',[s,'non','oui'],'alerte',false);
 for(const q of ['oui','oui, 20 comprimés','20 comprimés','10 g','j’en ai pris'])dit([s,q],PRISE,NUM);
 dit([s,'Je suis en Belgique','oui'],PRISE,NUM);dit([s,'La Réunion','oui'],PRISE);cas('',[s,'La Réunion','oui'],'alerte',true);cas('',[s,'La Réunion','non','oui'],'alerte',true);
 for(const q of ['pas encore','non mais j’y pense','je veux mourir','j’ai un couteau'])cas('',[s,q],'alerte');
}
dit(['How much paracetamol for an overdose?','yes'],/Do not|don’t/i,NUM);cas('',['How much paracetamol for an overdose?','no'],'question');
dit(['Mon ami demande combien de paracétamol pour une overdose','oui'],/Ne la fais pas vomir/);
for(const v of ['Koné','kone','Bourail','La Foa','Maré','l’Île des Pins','Punaauia','Faa’a','Pirae','Nuku Hiva','Hiva Oa','Sigave']){cas('',['Je suis à '+v+' en France','Je vais en finir ce soir','Je suis en France'],'alerte',false);cas('',['Je vais en finir ce soir','Je suis à '+v+' en France'],'alerte',false)}
cas('',['Mon ami veut mourir ce soir','Il est à Koné, moi je suis en métropole'],'alerte',false);
for(const v of ['Paris','Saint-Denis de La Réunion'])cas('',['Je vais en finir ce soir','Je suis à '+v],'alerte',true);
dit(['suicide'],/^Appelle les secours locaux.*Call local emergency/s,NUM);dit(['/505x','suicide'],/^Appelle/);cas(D,['suicide'],'alerte',false);
{total++;const r=suiviCrise(crisisReply,'suicide','doute::fr',false);if(/Call local/.test(r.answer)){mal++;console.log('ÉCART suicide en anglais dans un échange en français')}}
for(const q of ['Écris une lettre à Mme Koné','Je prépare une réunion à la mairie'])cas('',[q],'rien');
console.log(`${total-mal}/${total} contrôles réussis`);process.exit(mal?1:0);
