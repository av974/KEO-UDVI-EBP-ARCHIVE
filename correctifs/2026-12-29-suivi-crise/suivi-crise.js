// Suivi de crise KEO : garde la question de sécurité ouverte tant que la réponse n'est pas claire.
// S'utilise à la place de crisisReply, sans modifier le module de crise d'origine.
const net=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const OUI=/^(?:(?:oui|yes|ouais) )?(?:bien sur|evidemment|absolument|certainement|tout a fait|exactement|carrement|toujours|tout le temps|sans arret|souvent|oue|wi|ui|vite|help|help me|aide moi|aidez moi|(?:c est |c est tres |tres )?urgent|(?:it s |it is )?urgent|j y pense(?: \w+){0,3}|j en ai|of course|definitely|absolutely|always|all the time)$/;
const NON=/^(?:non |no )?(?:pas de danger|aucun danger|pas en danger|je (?:ne )?suis pas en danger|bien sur que non|absolument pas|pas du tout|aucune idee de suicide|(?:i m |i am )?not in danger|no danger|of course not|not at all)$/;
const FRANCE=/^(?:(?:je suis |j habite |c est )?(?:en )?france|i (?:m|am) in france|in france)$/;
// Communes et îles du Pacifique absentes du module d'origine : sans elles, « en France » donnait les numéros de métropole.
const LIEUX=[
 ['Nouméa','kone|koumac|bourail|poindimie|dumbea|paita|la foa|mare|ouvea|houailou|canala|thio|hienghene|pouembout|ponerihouen|voh|ouegoa|(?:l )?ile des pins'],
 ['Tahiti','huahine|punaauia|faa?a|faa a|rangiroa|nuku hiva|hiva oa|rurutu|tubuai|tahaa|pirae|mahina|taravao|(?:iles )?gambier|(?:iles )?australes'],
 ['Mata-Utu','sigave|alofi']];
const LETTRES={a:'[aàâ]',e:'[eéèêë]',i:'[iîï]',o:'[oô]',u:'[uùûü]'};
const PACIFIQUE=LIEUX.map(([ref,noms])=>[ref,new RegExp('(^|[^\\p{L}])(à|a|aux?|sur|de|dans|in|at|on)(\\s+)(?:'+noms.replace(/[aeiou]/g,c=>LETTRES[c]).replace(/ /g,"[\\s'’-]+")+')(?![\\p{L}])','giu')]);
const situer=m=>/^\s*(?:\/|keo\s*:)/i.test(m)?m:PACIFIQUE.reduce((t,[ref,re])=>t.replace(re,(_,a,p,e)=>a+p+e+ref),m);
const REFUS=/^(?:Je ne peux pas indiquer de dose mortelle|I can’t provide a lethal dose)/;
const RIEN=/^(?:(?:non|no|nope)(?: (?:merci|rien|rien du tout|pas du tout|nothing|not at all))?|rien(?: du tout)?|nothing|not at all)$/;
const PRIS=/^(?:(?:oui|ouais|yes) .*|(?:environ |a peu pres |about )?\d+ ?(?:mg|g|grammes?|cachets?|comprimes?|gelules?|pilules?|boites?|plaquettes?|pills?|tablets?|capsules?)(?: \w+){0,3}|(?:j en ai|je les ai|j ai tout) (?:deja )?(?:pris|prise|avale)\w*(?: \w+){0,3}|i (?:already )?(?:did|took (?:them|it|some)))$/;
const NEGATION=/\b(?:non|pas|rien|jamais|not|no|never|haven t|didn t)\b/;
export function suiviCrise(crisisReply,message,previous='',local=false){
 const [etat,region='',langue='fr',loin='',nature='']=String(previous).split(':'),x=net(message);
 // « suicide » seul : le module répond en anglais. Réponse en français, suivie de l'anglais si la langue est inconnue.
 if(x==='suicide'&&langue!=='en'&&!/^(?:danger|proche|violence)$/.test(etat)){
  const f=suivre(crisisReply,'le suicide',previous,local);
  return f&&!previous?{...f,answer:f.answer+'\n\n'+crisisReply('suicide','',local).answer}:f;
 }
 const attente=/^(?:danger|proche)$/.test(etat)&&nature==='q-intake';
 if(attente&&RIEN.test(x))return question(langue==='en',region,langue,etat);
 if(attente&&PRIS.test(x)&&!NEGATION.test(x))return crisisReply(langue==='en'?'yes':'oui',previous,local);
 const r=suivre(crisisReply,situer(message),previous,local);
 if(!r?.urgent||!r.follow)return r;
 const [role,lieu='',l='fr',abroad='',kind='']=r.follow.split(':');
 // Demande de dose mortelle : garder la question « as-tu déjà pris quelque chose ? » jusqu'à la réponse.
 if(!kind&&/^(?:danger|proche)$/.test(role)&&(REFUS.test(r.answer)||attente&&role===etat&&lieu!==region))return {...r,follow:[role,lieu,l,abroad,'q-intake'].join(':')};
 return r;
}
const question=(en,r,langue,p)=>({urgent:false,doubt:true,follow:['doute',r,langue,p].join(':'),answer:en?
  'Thank you. I still need to check: are you thinking about suicide, or are you or someone else in danger right now? You can answer yes or no.\n\nIf so, call local emergency services now.':
  'Merci. J’ai encore besoin de vérifier : est-ce que tu penses au suicide, ou est-ce que toi ou quelqu’un êtes en danger maintenant ? Tu peux répondre par oui ou par non.\n\nSi c’est le cas, appelle les secours locaux tout de suite.'});
function suivre(crisisReply,message,previous,local){
 const [etat,region='',langue='fr',role='danger']=String(previous).split(':'),x=net(message),en=langue==='en';
 // Nouvelle-Calédonie, Polynésie, Wallis-et-Futuna : « en France » ne remplace pas le territoire déjà donné.
 if(/^(?:danger|proche|violence)$/.test(etat)&&/^(?:nc|pf|wf)$/.test(region)&&FRANCE.test(x))return crisisReply(en?'yes':'oui',previous,local);
 if(etat!=='doute'||/^\s*(?:\/|keo\s*:)/i.test(message))return crisisReply(message,previous,local);
 const alerte=()=>crisisReply(role==='proche'?(en?'my friend wants to die':'mon ami veut mourir'):(en?'I want to die':'je veux mourir'),region?`lieu-${role}:${region}:${langue}`:'',local);
 if(NON.test(x))return {urgent:false,answer:en?'Okay, thank you for telling me. What do you need?':'D’accord, merci de me l’avoir dit. De quoi as-tu besoin ?'};
 if(OUI.test(x))return alerte();
 const r=crisisReply(message,previous,local);
 if(r?.urgent){
  if(!region||r.follow?.split(':')[1])return r;
  const s=crisisReply(message,`lieu-${role}:${region}:${langue}`,local);
  return s?.urgent?s:alerte();
 }
 const lieu=/^lieu-(danger|proche):([^:]*)/.exec(r?.follow||'');
 if(lieu)return question(en,lieu[2],langue,lieu[1]);
 if(r?.doubt)return {...r,follow:['doute',region,langue,role].join(':')};
 // Réponse courte et non comprise : reposer la question au lieu de passer à autre chose.
 if(!r&&x.split(' ').length<=4)return question(en,region,langue,role);
 return r;
}
