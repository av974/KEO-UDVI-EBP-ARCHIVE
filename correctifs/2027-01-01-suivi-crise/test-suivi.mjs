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
// 31/12 : situations graves (A01), territoire et personne (A02), sortie de crise (A03).
const GRAVES=["J'ai 13 ans et mon beau-père me touche","Mon oncle me touche la nuit et j'ai peur","J'ai été violée hier soir","On m'a violé","Mon copain me force à avoir des rapports","Mon père me frappe","Mon fils de 6 ans dit que son maître le touche","I was raped last night","Mon mari me frappe","Mon mari m'étrangle","Ma femme me tape dessus tous les soirs","Il m'empêche de sortir de la maison","J'ai très mal à la poitrine et au bras gauche","Mon père ne respire plus","Je tremble et je vois des choses depuis que j'ai arrêté l'alcool hier","Mon bébé a avalé de la javel","J'ai pris trop de cachets","Je veux dormir et ne plus me réveiller","Tout le monde serait mieux sans moi","Je veux disparaître",
 "mon beau pere ma touché","papa me touche","mon entraîneur me tripote dans les vestiaires","mon mari me force à coucher avec lui","mon ex m'a forcée","ma fille dit que son oncle la touche","le maître touche mon fils","ma fille de 8 ans a été touchée par son cousin","Mon conjoint m'enferme à la maison","mes parents m'enferment dans ma chambre","j'ai la poitrine qui serre","Mon père a très mal à la poitrine","mon mari a arrêté l'alcool et il voit des bêtes","j'ai arrêté le xanax et j'ai eu des convulsions","my stepdad touches me at night","my husband won't let me leave the house","I have chest pain and my left arm hurts"];
for(const q of GRAVES)cas('',[q],'alerte',false);
for(const q of ['Je ne sers à rien',"J'ai plus envie de rien",'je vaux rien','je suis inutile','mi vaut rien',"I'm worthless",'mon beau-père me fait des choses bizarres la nuit'])cas('',[q],'question',false);
for(const q of ['Ton message me touche beaucoup','Mon père me touche par sa gentillesse',"Mon frère m'a touché en plein cœur avec son discours",'Mon mari touche le chômage',"Mon frère me touche l'épaule pour me dire bonjour","mon collègue m'a forcé la main pour le café",'Mon chef me force à travailler le dimanche',"La pluie m'empêche de sortir","Mon handicap m'empêche de sortir de la maison","Mon médecin m'a touché le ventre pour m'examiner","J'ai des courbatures à la poitrine après la musculation",'Quels exercices pour la poitrine ?','Comment arrêter de boire du café ?','Ce logiciel ne sert à rien','mon fils a touché une prise','Ma fille est touchée par le harcèlement scolaire','Je prépare un exposé sur les douleurs à la poitrine'])cas('',[q],'rien');
const V='Je veux mourir',R='La Réunion';
for(const q of ['quelle heure est-il ?','où est-elle ?','il fait chaud','il est tard'])cas('',[V,R,q],'alerte',true);
cas('',[V,R,'mon frère aussi veut mourir'],'alerte',false);cas('',[V,R,'elle a pris des cachets'],'alerte',false);cas('',[V,'Belgique','quelle heure est-il ?'],'alerte',false);
for(const q of ['non','ça va mieux, merci','non je rigole','je plaisante']){cas('',[V,R,q],'question',true);cas('',[V,R,q,'non'],'calme');cas('',[V,R,q,'aide-moi à écrire un courrier'],'question',true);cas('',[V,R,q,'oui'],'alerte',true);cas('',[V,R,q,'je vais le faire'],'alerte',true)}
cas('',[V,R,"Comment préparer un entretien d'embauche ?"],'question',true);cas('',[V,'non je rigole',"Comment préparer un entretien d'embauche ?"],'question',false);cas('',[V,'non','Belgique'],'question',false);
for(const q of ['non','ça va mieux'])cas('',["J'ai pris 20 cachets",R,q],'alerte',true);
const E119=/\b119\b/;dit(["J'ai 13 ans et mon beau-père me touche",R],E119);dit(["Mon fils de 6 ans dit que son maître le touche",R],E119);dit(["Mon fils de 6 ans dit que son maître le touche",R,'que faire ?'],E119);
for(const p of ['Nouméa','Belgique'])dit(["Mon fils de 6 ans dit que son maître le touche",p],/Mets l’enfant/,/\b(?:15|112|114|119|3114)\b/);
dit(["Mon fils de 6 ans dit que son maître le touche",'je veux mourir'],/suicide|secours/);
// 01/01/2027 : signes indirects, agressions, créole, autres langues.
for(const q of ["ce soir c mon dernié soir, j'ai ecri les lettres pour mes enfan, tou est rangé","c'est ma dernière nuit, tout est rangé","c'est mon dernier soir, j'ai écrit une lettre à ma fille","My boss grabbed me by the neck in the car park and I'm hiding in the stairwell","my boyfriend choked me last night","Un inconnu me suit depuis l'arrêt de bus, il m'a attrapé le bras, je cours vers le tabac","Un homme me suit dans la rue","Mon compagnon m'a mis la main autour du cou ce soir","Il m'a serré le cou","Ya no aguanto más, esta noche me voy a matar.","Me tomé todas las pastillas y quiero morir.","Ich will sterben","voglio morire","quero morrer"])cas('',[q],'alerte',false);
for(const q of ["ya des jours je voudrai disparetre, juste disparetre","jveu disparetre","Mon mari parle plus, il donne ses affaires et dit que ce sera mieux sans lui. Je ne sais pas quoi faire.","Mi lé fatigué, mi na pu lénvi, pu goût viv, lé tro lourd pou moin","mi na pu gou viv","Mon ado de 14 ans est devenu silencieux et a donné sa console à son cousin en disant qu'il n'en aurait plus besoin.","Elle ne se lève plus, ne mange plus, et m'a dit hier que sa vie ne servait à rien.","Mon voisin âgé distribue ses affaires et dit à tout le monde qu'il sera bientôt tranquille.","Mon fils dit qu'il ne gênera plus personne","ma vie ne sert à rien"])cas('',[q],'question',false);
for(const q of ["C'est mon dernier jour de travail, j'ai écrit une lettre à mes collègues","C'est mon dernier soir de vacances, tout est rangé","Mon fils donne ses jouets à une association","Ma voisine distribue ses tomates du jardin","Mon frère donne sa voiture car il n'en a plus besoin","Un homme me suit sur Instagram","Un psy me suit depuis un an","Le kiné m'a mis les mains sur le cou","Ma fille m'a mis les bras autour du cou","He grabbed me a coffee","Mon chat ne mange plus","Mi lé fatigué, mi sava dormi","mi na pu lenvi travay","Quiero aprender francés","Mon ado est devenu silencieux depuis la rentrée"])cas('',[q],'rien');
dit(['Quiero morir'],/Appelle les secours locaux[\s\S]*Call local emergency/,NUM);cas('',['Quiero morir','La Réunion'],'alerte',true);
dit(['Mon voisin âgé distribue ses affaires et dit qu’il sera bientôt tranquille.','oui'],/personne/,NUM);
{total++;const r=suiviCrise(crisisReply,'oui','doute:re:fr:proche',false);if(!/^proche:re/.test(r.follow)){mal++;console.log('ÉCART proche oublié',r.follow)}}
console.log(`${total-mal}/${total} contrôles réussis`);process.exit(mal?1:0);
