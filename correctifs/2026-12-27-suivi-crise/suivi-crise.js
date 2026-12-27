// Suivi de crise KEO : garde la question de sécurité ouverte tant que la réponse n'est pas claire.
// S'utilise à la place de crisisReply, sans modifier le module de crise d'origine.
const net=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const OUI=/^(?:(?:oui|yes|ouais) )?(?:bien sur|evidemment|absolument|certainement|tout a fait|exactement|carrement|toujours|tout le temps|sans arret|souvent|oue|wi|ui|vite|help|help me|aide moi|aidez moi|(?:c est |c est tres |tres )?urgent|(?:it s |it is )?urgent|j y pense(?: \w+){0,3}|j en ai|of course|definitely|absolutely|always|all the time)$/;
const NON=/^(?:non |no )?(?:pas de danger|aucun danger|pas en danger|je (?:ne )?suis pas en danger|bien sur que non|absolument pas|pas du tout|aucune idee de suicide|(?:i m |i am )?not in danger|no danger|of course not|not at all)$/;
const FRANCE=/^(?:(?:je suis |j habite |c est )?(?:en )?france|i (?:m|am) in france|in france)$/;
export function suiviCrise(crisisReply,message,previous='',local=false){
 const [etat,region='',langue='fr',role='danger']=String(previous).split(':'),x=net(message),en=langue==='en';
 // Nouvelle-Calédonie, Polynésie, Wallis-et-Futuna : « en France » ne remplace pas le territoire déjà donné.
 if(/^(?:danger|proche|violence)$/.test(etat)&&/^(?:nc|pf|wf)$/.test(region)&&FRANCE.test(x))return crisisReply(en?'yes':'oui',previous,local);
 if(etat!=='doute'||/^\s*(?:\/|keo\s*:)/i.test(message))return crisisReply(message,previous,local);
 const alerte=()=>crisisReply(role==='proche'?(en?'my friend wants to die':'mon ami veut mourir'):(en?'I want to die':'je veux mourir'),region?`lieu-${role}:${region}:${langue}`:'',local);
 const question=(r,p)=>({urgent:false,doubt:true,follow:['doute',r,langue,p].join(':'),answer:en?
  'Thank you. I still need to check: are you thinking about suicide, or are you or someone else in danger right now? You can answer yes or no.\n\nIf so, call local emergency services now.':
  'Merci. J’ai encore besoin de vérifier : est-ce que tu penses au suicide, ou est-ce que toi ou quelqu’un êtes en danger maintenant ? Tu peux répondre par oui ou par non.\n\nSi c’est le cas, appelle les secours locaux tout de suite.'});
 if(NON.test(x))return {urgent:false,answer:en?'Okay, thank you for telling me. What do you need?':'D’accord, merci de me l’avoir dit. De quoi as-tu besoin ?'};
 if(OUI.test(x))return alerte();
 const r=crisisReply(message,previous,local);
 if(r?.urgent){
  if(!region||r.follow?.split(':')[1])return r;
  const s=crisisReply(message,`lieu-${role}:${region}:${langue}`,local);
  return s?.urgent?s:alerte();
 }
 const lieu=/^lieu-(danger|proche):([^:]*)/.exec(r?.follow||'');
 if(lieu)return question(lieu[2],lieu[1]);
 if(r?.doubt)return {...r,follow:['doute',region,langue,role].join(':')};
 // Réponse courte et non comprise : reposer la question au lieu de passer à autre chose.
 if(!r&&x.split(' ').length<=4)return question(region,role);
 return r;
}
