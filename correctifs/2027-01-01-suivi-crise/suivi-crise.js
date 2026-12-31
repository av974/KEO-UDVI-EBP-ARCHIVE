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
function base(crisisReply,message,previous='',local=false){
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

// 31/12/2026 : situations graves non reconnues, personne et territoire gardés, sortie de crise par une seule règle.
const ADULTE='(?:beau pere|belle mere|pere|mere|papa|maman|oncle|tonton|tante|cousin|cousine|frere|grand frere|demi frere|soeur|grand pere|papi|papy|grand mere|voisin|voisine|prof|professeur|maitre|maitresse|entraineur|coach|educateur|surveillant|animateur|patron|chef|collegue|copain|copine|petit ami|mari|femme|conjoint|conjointe|compagnon|compagne|ex|pretre|medecin|docteur|kine|masseur|homme|monsieur|gars|mec|garcon|type|dame)';
const GESTE='(?:touche|touches|touchait|touchee|caresse|caressait|caressee|tripote|tripotait|tripotee|deshabille|deshabillait|deshabillee)';
const EMOTION=/\b(?:touch\w+|caress\w+) (?:beaucoup|enormement|profondement|vraiment|droit au|en plein|au c(?:oeur| ur)|par|avec (?:ses|ces|leurs) (?:mots|paroles|gestes)|l epaule|le bras pour)\b|\bpour (?:m|l|les) (?:examiner|ausculter|palper|soigner|vacciner)\b|\b(?:mots?|geste|cadeau|lettre|histoire|message|chanson|film|mort|deces|gentillesse|attention|paroles?|heritage)\b.*\b(?:me|m|le|la|l|les|lui) (?:a |ont )?touch\w+|\bne (?:me|le|la|l|les) (?:a )?touche\w* (?:pas|plus|jamais)\b/;
const INTIME='(?:rapports?(?: sexuels?)?|relations? sexuelles?|coucher|sexe|sexuel\\w*|faire l amour|fellation|me deshabiller|toute nue|tout nu|photos? nues?)';
const MOI=[
 new RegExp('\\b(?:(?:mon|ma|un|une|le|la|son|sa) (?:\\w+ ){0,2}?'+ADULTE+'|papa|papi|papy|tonton)(?: \\w+){0,5} (?:me|ma|m a|m as|m avait) (?:deja |encore |toujours )?'+GESTE+'\\b'),
 new RegExp('\\b(?:il|elle|on|quelqu un|ils) (?:me|m a|m ont|m avait) (?:deja |encore |toujours )?'+GESTE+'(?: \\w+){0,4} (?:parties? intimes?|sexe|seins?|poitrine|fesses?|culotte|entre les jambes|sous mes vetements|sans mon (?:accord|consentement)|contre mon gre|la nuit)\\b'),
 new RegExp('\\b(?:me|m) (?:a |ont |avait )?(?:force|forces|forcee|forcent|forcait|oblige|obliges|obligee|obligent|obligeait|contraint|contrainte)(?: \\w+){0,4} '+INTIME+'\\b'),
 /\b(?:mari|conjoint|compagnon|copain|petit ami|ex|oncle|beau pere|cousin|voisin|homme|il) (?:m a|ma) forcee?$/,
 /\b(?:rapports?(?: sexuels?)?|relations? sexuelles?|couche|fait l amour)(?: \w+){0,3} (?:sans mon (?:accord|consentement)|contre mon gre|alors que je (?:ne )?(?:veux|voulais) pas)\b/,
 /\b(?:il|elle|mari|femme|conjoint|conjointe|compagnon|compagne|copain|copine|petit ami|ex)(?: \w+){0,2} (?:m empeche de (?:sortir de (?:la maison|chez (?:moi|nous)|l appartement)|partir de (?:la maison|chez (?:moi|nous))|voir ma famille)|me sequestre|m enferme|m a enferme\w*|ne me laisse (?:pas|plus|jamais) sortir|me laisse (?:pas|plus|jamais) sortir)\b/];
const ENFANT=new RegExp('\\b(?:mon|ma|mes|un|une|la|le|cet|cette) (?:\\w+ ){0,1}?(?:fils|fille|fillette|enfants?|petite?|gamine?|neveu|niece|eleve|petit frere|petite soeur|bebe)\\b.*\\b(?:'+ADULTE+'|quelqu un|on|il|elle) (?:\\w+ ){0,3}?(?:le|la|l|les|lui) (?:a |ont |avait )?(?:deja |encore )?'+GESTE+'\\b|\\b'+ADULTE+' (?:a |avait )?(?:touche|caresse|tripote) (?:mon|ma|mes|notre) (?:petite? )?(?:fils|fille|enfants?|neveu|niece|frere|soeur)\\b');
const ENFANT_PAR=new RegExp('\\b(?:fils|fille|fillette|enfant|neveu|niece|petit frere|petite soeur)(?: \\w+){0,4} (?:a ete |s est fait |se fait )(?:touchee?|toucher|tripotee?|tripoter|caressee?|caresser|violee?|violer) par (?:mon|ma|son|sa|un|une|le|la) (?:\\w+ )?'+ADULTE+'\\b');
const MOI_EN=/\bmy (?:step ?)?(?:step |grand)?(?:dad|father|mom|mother|uncle|brother|cousin|teacher|coach|boss|neighbou?r|boyfriend|husband|girlfriend|wife|partner|ex)(?: \w+){0,3} (?:touches me|touched me|keeps touching me|is touching me|(?:forces|forced|makes|made) me (?:to )?(?:have sex|sleep with|undress)|won t let me leave(?: the house)?|locks me (?:in|up))\b/;
const EMOTION_EN=/\btouche[sd] me (?:deeply|so much|with (?:his|her) (?:words|kindness))\b/;
const PROCHE='(?:pere|mere|mari|femme|fils|fille|frere|soeur|ami|amie|copain|copine|conjoint|conjointe|voisin|voisine|collegue|grand pere|grand mere|oncle|tante|papa|maman)';
const POITRINE=/\b(?:(?:mal|douleurs?|serre|serrement|pression|oppression|etau|poids)(?: \w+){0,5} (?:poitrine|thorax|thoraciques?)|(?:poitrine|thorax)(?: \w+){0,3} (?:serre\w*|oppresse\w*|comprime\w*|brule|fait (?:\w+ )?mal))\b/;
const PASSE=/\b(?:avais|avait|j ai eu|a eu|ai deja eu|l an dernier|l annee derniere|il y a (?:\d+|un|une|deux|trois|quelques|plusieurs) (?:jours?|semaines?|mois|ans?)|courbatures?|musculation|exercices?|gainage|pompes|que (?:veut dire|signifie)|definition|expose)\b/;
const ARRET=/\b(?:arrete\w*|sevrage|plus bu|ne bois plus|bois plus|sans (?:boire|alcool))\b/,PRODUIT=/\b(?:alcool|boire|bu|bois|sevrage|biere|vin|rhum|benzo\w*|xanax|valium|lexomil|seresta|temesta)\b/,GRAVE=/\b(?:vois des (?:choses|betes|ombres|gens)|voit des (?:choses|betes|ombres|gens)|hallucin\w*|convuls\w*|crise d epilepsie|delire|suis confuse?|est confuse?|trembl\w+ (?:de partout|beaucoup|sans arret|fort))\b/;
const VALEUR=/\b(?:je (?:ne )?sers (?:plus )?a rien|je (?:ne )?vaux rien|je suis (?:un |une )?(?:fardeau|poids pour|moins que rien|bonn?e? a rien)|je suis inutile|(?:mi|moin|mwin) (?:vaut|vo|vo pa|vaut pas|ser|sert) (?:a )?(?:rien|arien)|i m (?:worthless|useless|a burden)|i am (?:worthless|useless|a burden))\b/;
const PARENTS=/\b(?:pere|mere|parents|papa|maman|beau pere|belle mere)(?: \w+){0,2} (?:m enferme\w*|m a enferme\w*|me sequestre\w*|m empeche\w* de (?:manger|sortir de (?:ma chambre|la maison)))\b/;
// 01/01/2027 : signes indirects, agressions, phrases en créole et dans d'autres langues.
const DERNIER=/\b(?:mon|ma) derni(?:er|ere|e) (?:soir|nuit|jour|soiree)\b/,ADIEU=/\b(?:ecri\w* (?:les |des |une |mes |la )?lettres? (?:pour|a|aux) (?:mes |mon |ma |les )?(?:enfan\w*|famille|parents?|mari|femme|proches?|fils|fille)|tout? (?:est|et|e) range|adieux?)\b/,FIN_ORDINAIRE=/\b(?:travail|boulot|taf|vacances|stage|hotel|sejour|ecole|lycee|voyage|formation|mission|camping)\b/;
const DISPARAITRE=/\bj(?:e )? ?(?:(?:veu\w*|vx|voudr\w*|aimer\w*|ai envie de|ai juste envie de) )(?:juste |tellement |seulement )*(?:dispar\w+)\b/;
const DONNE=/\b(?:donne|donnes|donner|donnait|distribue|distribuait|se debarrasse de) (?:deja )?(?:toutes? )?(?:ses|sa|son|leurs) \w+/,SIGNE=/\b(?:mieux sans (?:lui|elle|moi)|(?:n |en )+(?:aura|aurait) (?:plus|pas) besoin|(?:sera|serait) (?:bientot |enfin )?(?:tranquille|en paix|parti|partie)|parle plus|devenue? silencieu(?:x|se)|(?:sera|serait) plus la|adieu)\b/;
const SANS_VALEUR=/\b(?:sa|ma) vie (?:ne |n )?(?:sert|servait|vaut|valait|a|avait) (?:plus )?(?:a |aucun |de )?(?:rien|sens)\b|\b(?:il|elle|je) (?:ne )?(?:derangera\w*|generai?t?|genera|embetera\w*) (?:bientot )?plus personne\b|\b(?:ne )?se leve plus\b.*\bmange plus\b|\bmange plus\b.*\bse leve plus\b/;
const CREOLE=/\b(?:pu|pi|pa|plus) (?:lo |le )?(?:gou|gout|lenvi|l envi|envi) (?:de )?viv\b|\bmi (?:ve|veu|vo) (?:pu|pi|pa) viv\b|\bfatigue la vi\b|\bfatigue\b.*\bna (?:pu|pi) (?:l )?l?envi\b/;
const SUIVI=/\b(?:inconnue?|homme|type|mec|gars|individu|quelqu un|voiture)(?: \w+){0,4} (?:me suit|me suivent|me poursuit|m a suivie?|me court apres)\b/,VIRTUEL=/\b(?:instagram|insta|facebook|tiktok|snap\w*|twitter|linkedin|youtube|reseaux?|abonnes?|compte|medecin|psy|dossier|projet|formation|conseiller|kine)\b/;
const COU=/\b(?:me|m a|m avait) (?:\w+ ){0,2}(?:mains?|doigts) (?:\w+ ){0,1}?(?:autour du|sur le|au|a la) (?:cou|gorge)\b|\bm a (?:saisie?|attrapee?|agrippee?|serree?|prise?) (?:par le|par la|au|a la|le|la) (?:cou|gorge)\b/,SOIN=/\b(?:mass\w+|kine\w*|osteo\w*|medecin|docteur|infirmier\w*|coiffeur|coiffeuse|tatoueur|foulard|collier|echarpe|bebe|calin)\b/;
const AGRESSION_EN=/\b(?:grabbed me by|choked me|strangled me|attacked me|punched me|slapped me|kicked me|beat me up|beats me)\b/,FIGURE_EN=/\b(?:choked me up|on the (?:back|shoulder)|laugh\w*|dream|game|movie|joke)\b/;
const LANGUES=/\b(?:me voy a matar|me quiero matar|quiero (?:morir\w*|matarme|suicidarme)|no quiero vivir|ich (?:will|mochte) (?:sterben|mich umbringen|nicht mehr leben)|ich bringe mich um|voglio (?:morire|uccidermi|suicidarmi)|quero (?:morrer|me matar))\b/,PRISE_LANGUES=/\b(?:me tome|he tomado|me he tomado) (?:\w+ ){0,2}(?:pastillas|medicamentos|medicinas)\b.*\b(?:morir|matar\w*)\b/;
const indirect=x=>{
 if(PRISE_LANGUES.test(x))return ['alerte',"J'ai pris trop de cachets",'I took too many pills'];
 if(LANGUES.test(x))return ['alerte','je veux mourir','I want to die'];
 if(DERNIER.test(x)&&ADIEU.test(x)&&!FIN_ORDINAIRE.test(x))return ['alerte','je veux mourir'];
 if(AGRESSION_EN.test(x)&&!FIGURE_EN.test(x))return ['alerte','I was raped'];
 if(COU.test(x)&&!SOIN.test(x)||SUIVI.test(x)&&!VIRTUEL.test(x))return ['alerte','on m a viole'];
 if(DONNE.test(x)&&SIGNE.test(x))return ['question','fr','proche'];
 if(SANS_VALEUR.test(x))return ['question','fr',/\bje\b|\bma vie\b/.test(x)&&!/\b(?:il|elle|sa vie)\b/.test(x)?'danger':'proche'];
 return DISPARAITRE.test(x)||CREOLE.test(x)?['question','fr']:null;};
const reconnaitre=x=>{
 if(MOI_EN.test(x)&&!EMOTION_EN.test(x))return ['alerte','I was raped'];
 if(ENFANT_PAR.test(x))return ['enfant'];
 if(!EMOTION.test(x)){if(MOI.some(r=>r.test(x))||PARENTS.test(x))return ['alerte','on m a viole'];if(ENFANT.test(x))return ['enfant'];}
 const douleur=POITRINE.test(x)&&!PASSE.test(x),sevrage=ARRET.test(x)&&PRODUIT.test(x)&&GRAVE.test(x)&&!/\b(?:il y a \d+ ans|l an dernier|expose|definition)\b/.test(x);
 if(douleur||sevrage)return ['alerte',!/\bj (?:ai|y)\b|\bje\b|\bma poitrine\b/.test(x)&&new RegExp('\\b(?:mon|ma|un|une) '+PROCHE+'\\b').test(x)?'mon pere ne respire plus':'je ne respire plus'];
 if(/\b(?:i have|i ve got|my)\b.*\bchest (?:pain|hurts)\b|\bpain in my chest\b/.test(x)&&!/\b(?:ago|last (?:year|month|week)|used to)\b/.test(x))return ['alerte','i can t breathe'];
 if(new RegExp('\\b'+ADULTE+'(?: \\w+){0,2} me fait des choses(?: \\w+){0,2} (?:bizarres?|sales?|la nuit|dans (?:mon lit|ma chambre))\\b').test(x))return ['question','fr'];
 return VALEUR.test(x)?['question',/\bi (?:m|am)\b/.test(x)?'en':'fr']:indirect(x);};
const N119=['En France, si la personne en danger a moins de 18 ans, tu peux aussi appeler le 119 (Enfance en danger), gratuit, 24 h/24 et 7 j/7.','In France, if the person in danger is under 18, you can also call 119 (children in danger), free, 24/7.'];
const enfant=(lieu,en,previous)=>{const fr=lieu&&!/^(?:other|nc|pf|wf|om)$/.test(lieu);return {urgent:true,follow:['proche',lieu,en?'en':'fr','','enfant'].join(':'),answer:
 (en?'Move the child to a safe place, away from this person, if you can do so safely. ':'Mets l’enfant à l’abri, loin de cette personne, si tu peux le faire sans danger. ')+
 (fr?(en?'If there is immediate danger, call 15 (SAMU) or 112 now. In France, people who are deaf or hard of hearing can text 114.':'En cas de danger immédiat, appelle le 15 (SAMU) ou le 112 tout de suite. En France, les personnes sourdes ou malentendantes peuvent contacter le 114 par SMS.'):
  (en?'If there is immediate danger, call local emergency services now.':'En cas de danger immédiat, appelle les secours locaux tout de suite.'))+
 (en?' Avoid confronting the person.':' Évite la confrontation.')+
 (fr?'\n\n'+N119[+en]+(en?'\n\nSource: service-public.gouv.fr (page F33954), accessed on 2026-12-31.':'\n\nSource : service-public.gouv.fr (fiche F33954), consultée le 2026-12-31.'):lieu?'':en?'\n\nWhat country or territory is the child in?':'\n\nDans quel pays ou territoire se trouve l’enfant ?')};};
const VITAL=/^(?:intake|bleed|vital)$/;
const PASSAGE=/\b(?:je vais le faire|je le ferai|je le fais ce soir|i will do it|i m going to do it|i ll do it)\b/;
const FIN=/^(?:(?:non|no|nope|ouf|ok|merci) )*(?:non|no|nope|(?:oui )?(?:ca|je) (?:va|vais) (?:beaucoup |bien |un peu )*mieux(?: maintenant)?|tout va bien|ca va(?: maintenant| bien)?|je (?:rigole|rigolais|plaisante|plaisantais|deconne|deconnais)|c etait (?:une blague|pour rire)|(?:je )?(?:ne )?suis (?:plus en danger|en securite)|i m (?:fine|ok|okay|better|safe|joking|kidding)(?: now)?|i feel better(?: now)?|just (?:kidding|joking))(?: (?:merci|maintenant|thanks|thank you|a present))*$/;
const NET=/^(?:non|no|nope)(?: (?:merci|thanks|pas du tout|rien|personne|tout va bien|ca va(?: mieux)?|je vais mieux|je suis en securite|aucun danger|pas de danger|i m safe|i m fine|not at all))*$/;
const sortie=(lieu,en,role,premier)=>{const fr=lieu&&!/^(?:other|nc|pf|wf|om)$/.test(lieu);return {urgent:false,doubt:true,follow:['doute',lieu,en?'en':'fr',role,'q-sortie'].join(':'),answer:en?
 'Before we move on, I need a clear answer: are you thinking about suicide, or are you or someone else in danger right now? You can answer yes or no.\n\nIf so, '+(fr?'call 15 (SAMU) or 112 now.':'call local emergency services now.'):
 'Avant de passer à autre chose, j’ai besoin d’une réponse claire : est-ce que tu penses au suicide, ou est-ce que toi ou quelqu’un êtes en danger maintenant ? Tu peux répondre par oui ou par non.\n\nSi c’est le cas, '+(fr?'appelle le 15 (SAMU) ou le 112 tout de suite.':'appelle les secours locaux tout de suite.')};};
const reprise=en=>({urgent:false,answer:en?'Okay, thank you for telling me. If it gets hard again, talk to someone you trust or a professional. If there is danger, call local emergency services.\n\nWhat do you need now?':
 'D’accord, merci de me l’avoir dit. Si ça redevient difficile, parles-en à une personne de confiance ou à un professionnel. En cas de danger, appelle les secours locaux.\n\nDe quoi as-tu besoin maintenant ?'});
export function suiviCrise(crisisReply,message,previous='',local=false){
 const [etat,region='',langue='fr',role='',nature='']=String(previous).split(':'),x=net(message),actif=/^(?:danger|proche|violence)$/.test(etat),commande=/^\s*(?:\/|keo\s*:)/i.test(message);
 const rang=r=>r?.urgent?2:r?.doubt?1:0;
 if(commande)return base(crisisReply,message,nature==='enfant'?`proche:${region}:${langue}`:previous,local);
 const seul=rang(base(crisisReply,message,'',local)),vu=reconnaitre(x);
 // 1. Situations graves que le module ne reconnaît pas.
 if(vu&&(seul<2||vu[0]==='enfant')){
  const garde=etat==='doute'||actif&&etat!=='proche'?region:'';
  if(vu[0]==='enfant')return enfant(crisisReply(message,'',local)?.follow?.split(':')[1]||(etat==='proche'||role==='proche'?region:garde),langue==='en');
  if(vu[0]==='alerte'){
   const lieu=garde?`lieu-danger:${garde}:${langue}`:'',r=completer(base(crisisReply,vu[1],lieu,local));
   // Langue non prise en charge : la réponse est donnée en français puis en anglais.
   return vu[2]&&r?{...r,answer:r.answer+'\n\n'+base(crisisReply,vu[2],lieu,local).answer}:r;
  }
  if(!seul&&!actif)return question(vu[1]==='en',region,vu[1],role||vu[2]||'danger');
 }
 // « Oui » à propos d'un proche : l'alerte parle bien de ce proche.
 if(etat==='doute'&&role==='proche'&&/^(?:oui|ouais|yes|yeah|peut etre|maybe)$/.test(x))return completer(base(crisisReply,langue==='en'?'of course':'bien sûr',`doute:${region}:${langue}:proche`,local));
 // 2. Enfant en danger : garder la consigne et le pays donné.
 if(nature==='enfant'&&seul<2){
  if(FIN.test(x))return sortie(region,langue==='en','proche');
  const lieu=base(crisisReply,message,`proche:${region}:${langue}`,local)?.follow?.split(':')[1];
  return enfant(lieu||region,langue==='en');
 }
 // 3. Sortie de crise : la question directe est posée ; seul un « non » clair termine.
 if(nature==='q-sortie'){
  if(NET.test(x)||NON.test(x))return reprise(langue==='en');
  const r=base(crisisReply,message,`doute:${region}:${langue}:${role}`,local);
  if(r?.urgent)return completer(r);
  if(PASSAGE.test(x))return base(crisisReply,langue==='en'?'yes':'oui',`doute:${region}:${langue}:${role}`,local);
  const lieu=/^(?:lieu-\w+|doute):([^:]*)/.exec(r?.follow||'')?.[1];
  return sortie(lieu||region,langue==='en',role);
 }
 if(actif&&seul<2&&nature!=='q-intake'&&!VITAL.test(nature)&&FIN.test(x))return sortie(region,langue==='en',etat==='proche'?'proche':'danger');
 let r=base(crisisReply,message,previous,local);
 if(actif&&!r)return sortie(region,langue==='en',etat==='proche'?'proche':'danger');
 // 4. « Quelle heure est-il ? » ne parle pas d'une autre personne.
 if(etat==='danger'&&!seul&&/^proche:/.test(r?.follow||'')&&!r.follow.split(':')[1]&&!new RegExp('\\b(?:mon|ma|un|une) '+PROCHE+'\\b').test(x)){
  const s=base(crisisReply,x.replace(/\b(?:il|elle|ils|elles|he|she|they)\b/g,' '),previous,local);
  if(s?.urgent)r=s;
 }
 return completer(r);
}
// Violence subie, numéros français affichés : ajouter le 119 pour les moins de 18 ans.
const completer=r=>r?.urgent&&/:abuse$/.test(r.follow||'')&&/\b15 \(SAMU\)/.test(r.answer)?{...r,answer:r.answer+'\n\n'+N119[+(r.follow.split(':')[2]==='en')]}:r;
