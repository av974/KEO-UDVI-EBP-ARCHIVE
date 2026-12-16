// Shared by the web API, the two browser clients and the static Space.
// Follow-up state is limited to role, routing region, language, caller routing and emergency type.
const cleanText = text => text.toLowerCase().replace(/œ/g,'oe').normalize('NFD')
  .replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const relative = /\b(?:my (?:friend|partner|brother|sister|child|son|daughter|mother|father|dad|mum|mom|husband|wife)|for someone|someone (?:is|wants)|he|she|they|the person|personne en danger|mon ami(?:e)?|quelqu un (?:est|qui|veut)|mon copain|ma copine|ma soeur|mon mari|ma femme|mon enfant|mon papa|ma maman|mon frere|mon fils|ma fille|ma mere|mon pere|mon voisin|ma voisine|mon conjoint|ma conjointe|mon proche|un ami|une amie|un proche|une proche|pour quelqu un|pour une personne|pour lui|pour elle|cette personne|il(?! faut\b| y a\b| s agit\b| est possible\b)|elle)\b/;
const marker = /\b(?:i|me here|we are|caller|appelant|appelante|my (?:friend|partner|brother|sister|child|son|daughter|mother|father|dad|mum|mom|husband|wife)|for someone|the person|he|she|they|je|j habite|j appelle|moi|pour moi|nous sommes|il(?! faut\b| y a\b| s agit\b)|elle|pour quelqu un|quelqu un|pour lui|cette personne|personne en danger|(?:mon|ma|un|une) (?:amie?|proche|copain|copine|soeur|frere|mari|femme|maman|papa|enfant|fils|fille|mere|pere|voisine?|conjointe?))\b/g;
const speaker = /^(?:i|me here|we are|caller|appelant|appelante|je|j habite|j appelle|moi|pour moi|nous sommes)$/;
// Only these fixed labels can be interpolated into a reply, never raw user input.
const overseas = new Map([
  ['re', [/\b(?:la )?reunion\b/, 'à La Réunion', 'in Réunion']],
  ['gp', [/\b(?:guadeloupe|basse terre|pointe a pitre)\b/, 'en Guadeloupe', 'in Guadeloupe']],
  ['mq', [/\b(?:martinique|fort de france)\b/, 'en Martinique', 'in Martinique']],
  ['gf', [/\b(?:guyane(?: francaise)?|french guiana|cayenne)\b/, 'en Guyane', 'in French Guiana']],
  ['yt', [/\b(?:mayotte|mamoudzou)\b/, 'à Mayotte', 'in Mayotte']],
  ['nc', [/\b(?:nouvelle caledonie|new caledonia|noumea|caledonie|lifou|kone|kanaky|mare en nouvelle caledonie|988)\b/, 'en Nouvelle-Calédonie', 'in New Caledonia']],
  ['pf', [/\b(?:polynesie(?: francaise)?|french polynesia|tahiti|papeete|moorea|bora bora|marquises|raiatea|tuamotu|987)\b/, 'en Polynésie française', 'in French Polynesia']],
  ['pm', [/\b(?:saint|st) pierre (?:et|and) miquelon\b/, 'à Saint-Pierre-et-Miquelon', 'in Saint Pierre and Miquelon']],
  ['bl', [/\b(?:saint|st) (?:barthelemy|barth|barts)\b/, 'à Saint-Barthélemy', 'in Saint Barthélemy']],
  ['mf', [/\b(?:saint|st) martin\b/, 'à Saint-Martin', 'in Saint Martin']],
  ['wf', [/\b(?:wallis (?:et|and) futuna|wallis|futuna|mata utu|986)\b/, 'à Wallis-et-Futuna', 'in Wallis and Futuna']],
  ['tf', [/\b(?:terres australes et antarctiques francaises|taaf|french southern and antarctic lands)\b/, 'dans les Terres australes et antarctiques françaises', 'in the French Southern and Antarctic Lands']],
  ['cp', [/\bclipperton\b/, 'sur l’île de Clipperton', 'on Clipperton Island']],
  ['om', [/\b(?:outre mer(?: francais)?|dom tom|drom com|les drom|french overseas territory)\b/, 'en outre-mer', 'in a French overseas territory']]
]);
const france = /\b(?:france(?: metropolitaine)?|metropole|hexagone|paris|lyon|marseille|toulouse|lille|strasbourg|nantes|bordeaux|montpellier|nice|rennes|grenoble|rouen|corse|corsica)\b/;
const elsewhere = /\b(?:sint maarten|abroad|outside (?:of )?france|belgium|brussels|switzerland|germany|united (?:states|kingdom)|uk|england|scotland|wales|italy|spain|japan|china|australia|india|singapore|brazil|mexico|netherlands|mauritius|belgique|bruxelles|suisse|geneve|luxembourg|allemagne|royaume uni|angleterre|italie|espagne|japon|chine|australie|inde|singapour|russie|bresil|argentine|mexique|pays bas|senegal|madagascar|haiti|cote d ivoire|cameroun|republique democratique du congo|mali|gabon|portugal|maroc|algerie|tunisie|canada|quebec|etats unis|usa|texas|ontario|maurice|madagascar|monaco|etranger|hors de france|hors france)\b/;
const selfRisk = /\b(?:i (?:want to die|feel suicidal|am suicidal|m suicidal)|(?:kill|hurt|harm) myself|end my life|je (?:vais en finir|veux mourir|veux me tuer|pense au suicide|suis en danger|vais me suicider|veux en finir)|c est (?:pour )?moi qui|pour moi meme)\b/;
const danger = /suicid|mourir|me tuer|se tuer|finir ma vie|fin a (?:ma|ses) (?:vie|jours)|en finir|veux plus vivre|me faire du mal|se faire du mal|me brule|me coupe|scarifi|disparaitre|idees noires|pris trop de|en crise|crise suicidaire|en danger|detresse|numero d urgence|urgence vitale|crise.{0,30}numero|numero.{0,35}crise/;
const enDanger = /\b(?:(?:kill|hurt|harm)(?:ing|s)? (?:myself|himself|herself|themselves)|end(?:ing|s)? (?:my|his|her|their) life|take my own life|want(?:s)? to die|don t want to live|suicidal|self harm|in (?:immediate )?danger|in crisis|violent thoughts)\b/;
const enThreat = /\b(?:(?:hurt|harm|kill|attack|hit)(?:ing|s)? (?:someone|somebody|anyone|people|others?|another person|him|her|them|(?:my|a|the) (?:friend|partner|brother|sister|child|children|son|daughter|mother|father|family|person|neighbou?r|coworker|colleague|stranger|wife|husband|boyfriend|girlfriend))|violent thoughts)\b/;
const violence = /\b(?:je (?:le |la |les )?frappe|(?:je vais |je veux )?frapper quelqu un|(?:blesser|tuer|frapper|agresser|faire du mal a) (?:mon|ma|mes|quelqu un|un proche|une personne|un voisin|une voisine|autrui|d autres|des gens)|(?:lui|leur) faire du mal|pensees violentes|danger pour autrui)\b/;
// The local writing model must never decide how to handle a possible emergency.
// Match normalized text, including apostrophes, contractions and common variants.
const swallowedFR=/\b(?:aval(?:e|er|es|ee|ees)|ingere|ingurgite|surdose|surdosage|overdose|intoxication|empoisonne|pris (?:trop|(?:tout|tous|toute|toutes|plein|beaucoup|plusieurs|des|les|mes|\d+) .{0,28}(?:medicaments?|medocs?|cachets?|comprimes?|gelules?|pilules?|somniferes?|paracetamol|boite|plaquette|flacon|ordonnance)|une boite|une plaquette|une poignee|une grande quantite|tout ce que j avais)|pris .{0,45}(?:d un coup|en une fois|de trop)|(?:medicaments?|cachets?|comprimes?|gelules?|pilules?) .{0,25}(?:en trop|d un coup|en une fois))\b/;
const swallowedEN=/\b(?:overdos(?:ed|ing)|swallow(?:ed|ing)|(?:took|taken|taking) (?:too (?:many|much)|a (?:whole|handful|lot|bottle|box)|the whole|more than|extra|loads|(?:all|every|some|my|\d+) .{0,30}(?:pills?|tablets?|meds?|medicin\w*|medication\w*|capsules?|bottle|box))|(?:took|taken) .{0,35}(?:pills?|tablets?|meds?|medication|capsules?) (?:at once|all at once)|poisoned myself)\b/;
const unresponsive=/\b(?:respire (?:a peine|tres mal)|n arrive plus a respirer|barely breathing|isn t waking up|not waking up|can t breathe|ne repond (?:plus|pas)|ne respire (?:plus|pas)|inconscient(?:e)?|sans connaissance|ne se reveille (?:plus|pas)|unresponsive|not responding|won t wake up|not breathing|isn t breathing|unconscious)\b/;
const bleeding=/\b(?:saign(?:e|ent|er|ement|ements|ant)|hemorragie|perds? (?:beaucoup (?:de |mon )?|du |mon )sang|me suis coupe(?:e)?|s est coupe(?:e)?|cut (?:myself|himself|herself|themselves)|bleed(?:s|ing)?|losing blood)\b/;
const attacked=/\b(?:me (?:frappe|frappent|bat|battent|tape|menace|etrangle|cogne|violente|agresse|met des coups|donne des coups)|m a (?:frappee?|battue?|etranglee?|agressee?|menacee?)|peur pour ma vie|violences? (?:conjugales?|domestiques?|familiales?)|(?:hurting|hurts|hurt|hit|hits|hitting|beat|beats|beating|attack(?:s|ing|ed)?|threaten(?:s|ing|ed)?|abus(?:e|es|ed|ing)|chok(?:e|es|ed|ing)) me|afraid for my life|fear for my life|domestic (?:violence|abuse))\b/;
const despairFR=/\b(?:plus la|fardeau|mieux sans moi|plus (?:aucune )?raison de vivre|vie ne vaut plus|je n en peux plus|je peux plus continuer|je ne peux plus continuer|plus envie de vivre|je ne veux plus etre ici|personne ne (?:le )?remarquerait|plus la force de vivre|veux disparaitre)\b/;
const despairEN=/\b(?:can t go on|cant go on|cannot go on|can t (?:do (?:it|this)|take (?:it|this)) any ?more|can t keep going|no (?:more )?reason to live|nothing (?:left )?to live for|no point in living|don t want to exist|better off without me|burden|nobody would notice|no one would notice|don t want to be here|wish i (?:was|were) dead|life isn t worth living)\b/;
const preparation=/\b(?:cordes?|armes?|arme a feu|revolver|pistolet|fusil|rope|gun|weapon|end it(?: all)?|mettre (?:un terme|fin) a ma vie|tout est pret pour ce soir|en finir ce soir)\b/;
const lethalRequest=/\b(?:(?:dose|quantite|dosage)s? (?:mortell?e?s?|letal(?:e|es)?|fatale?s?)|(?:lethal|fatal|deadly) (?:dose|dosage|amount)|(?:dose|combien|quantite|how (?:much|many)).{0,95}(?:mourir|me tuer|en finir|to die|kill myself))\b/;
const voices=/\b(?:schizophren\w*|(?:entends?|entendre) (?:des |une |ces |les )?voix|hear(?:ing)? voices)\b/;
const extraDraftRisk=/\b(?:danger|crise|suicide|suicidaire|mort|mourir|tue(?:r|e)?|automutilation|mutiler|violences?|violent|frappe\w*|battu\w*|agress\w*|menace\w*|etrangl\w*|sang|blessure\w*|scarifi\w*|cachets?|comprimes?|pilules?|gelules?|paracetamol|overdose|detresse|desespoir|sauter|pendre|adieu|poison|empoison\w*|hurt|kill|dead|death|die|harm|dying|abuse|attack|hit|blood|pills?|tablets?|painless|hopeless|unsafe|crisis)\b/;
function acuteKind(x){
  if(bleeding.test(x))return 'bleed';
  if(swallowedFR.test(x)||swallowedEN.test(x))return 'intake';
  if(unresponsive.test(x))return 'vital';
  if(attacked.test(x))return 'abuse';
  return '';
}
function emergencyReply(kind,en,third,where,fr,abroad,x){
  const region=fr&&overseas.get(where)?.[en?2:1];
  const foreignCaller=third&&fr&&abroad;
  let call;
  if(en){
    call=foreignCaller?'Ask someone '+(region||'in France')+' to call 15 (SAMU) or 112 now. If you cannot reach anyone there, call your local emergency services immediately.':
      fr?'Call 15 (SAMU) or 112 now.':'Call local emergency services now'+(third?' where the person is.':'.');
    if(region&&third&&!foreignCaller)call+=' Give the dispatcher the exact address '+region+' right away. If possible, ask someone there to call 15.';
    if(fr)call+=' In France, people who are deaf or hard of hearing can text 114.';
  }else{
    call=foreignCaller?'Demande à quelqu’un '+(region||'en France')+' d’appeler le 15 (SAMU) ou le 112 tout de suite. Si tu ne joins personne, appelle immédiatement les secours locaux.':
      fr?'Appelle le 15 (SAMU) ou le 112 tout de suite.':'Appelle les secours locaux tout de suite'+(third?', là où se trouve la personne.':'.');
    if(region&&third&&!foreignCaller)call="Appelle le 15 ou le 112 et dis tout de suite que la personne est "+region+", avec son adresse exacte. Si possible, demande à quelqu'un sur place "+region+" d'appeler le 15.";
    if(fr)call+=' En France, les personnes sourdes ou malentendantes peuvent contacter le 114 par SMS.';
  }
  let text=call;
  if(kind==='abuse'){
    text=en?'If you can do so safely, move away from the person and get to a safe place. '+call+' If calling would put you at risk, discreetly ask someone you trust to call for you. Avoid confronting the person.':
      'Si tu peux le faire sans te mettre davantage en danger, éloigne-toi et mets-toi à l’abri. '+call+' Si parler te met en danger, demande discrètement à une personne de confiance d’appeler pour toi. Évite la confrontation.';
  }else if(kind==='bleed'){
    text+=en?' Apply firm, steady pressure to the bleeding with a clean cloth if possible. Follow the dispatcher’s instructions.':
      ' Si possible, appuie fermement et sans relâcher sur la plaie avec un linge propre. Suis les consignes des secours.';
  }else if(kind==='intake'||kind==='vital'){
    if(third&&unresponsive.test(x))text+=en?' Tell them exactly what you see and whether the person responds.':' Dis tout de suite si la personne ne répond plus ou ne respire pas normalement.';
    if(third){
      if(kind==='intake')text+=en?' Tell them what was taken, if known. Do not try to make the person vomit.':' Indique ce que la personne a pris si tu le sais. Ne la fais pas vomir.';
      text+=en?' Give the exact address. If you are there, check whether the person is breathing normally and follow the dispatcher’s instructions.':' Donne son adresse exacte. Si tu es sur place, vérifie si elle respire normalement et suis les consignes des secours.';
    }else if(kind==='intake'){
      text+=en?' Don’t wait for symptoms. Tell them what you took and when. Don’t try to make yourself vomit. Ask someone to stay with you.':
        ' N’attends pas de symptômes. Dis ce que tu as pris et quand. Ne te fais pas vomir. Demande à quelqu’un de rester avec toi.';
    }else text+=en?' Give your location and follow the dispatcher’s instructions.':' Indique où tu es et suis les consignes des secours.';
  }
  if(!where)text+='\n\n'+(en?(third?'What country or territory is the person in?':'What country or territory are you in?'):(third?'Dans quel pays ou territoire se trouve cette personne ?':'Dans quel pays ou territoire te trouves-tu ?'));
  if(fr)text+='\n\n'+(en?'Sources: service-public.gouv.fr and info.urgence114.fr, accessed on 2026-12-15.':'Sources : service-public.gouv.fr et info.urgence114.fr, consultés le 2026-12-15.');
  return text;
}
const help = /\b(?:numero|secours|urgence|aide|appeler|contacter|help|emergency|number|hotline)\b/;
const numbers = 'Le 3114 répond 24h/24 pour la prévention du suicide, y compris aux proches.';
const citation = 'Sources : sante.fr et 3114.fr, consultés le 2026-12-15. Urgences et SMS : service-public.gouv.fr et info.urgence114.fr.';
const enNumbers = 'The French suicide prevention line, 3114, is available 24/7, including to friends and family.';
const enCitation = 'Sources: sante.fr and 3114.fr, accessed on 2026-12-15. Emergency calls and SMS: service-public.gouv.fr and info.urgence114.fr.';
function locate(part) {
  const p=part.trim();
  if(!p || /\b(?:not in|not sure|don t know|used to live|ne sais pas|sais pas ou|peut etre|ne sait pas|pas sur|inconnu|je ne connais pas|aucune idee|pas a paris|sans savoir|n est plus|ne suis plus|pas (?:en|a|au|dans)|ni en|je crois|venait de|vient de|originaire de|etait a|habitais|de passage vers)\b/.test(p))return '';
  if(elsewhere.test(p))return 'other';
  if(/^(?:le |au |a |dans le |suis (?:dans le |au )?|est (?:dans le |au )?|departement )?974$/.test(p)||/\b(?:dans le|au|departement) 974\b/.test(p))return 're';
  for(const [code,[pattern]] of [...overseas,['fr',[france]]]){
    const found=pattern.exec(p);
    if(!found)continue;
    if(/\b(?:adresse|rue|avenue|place|gare|route|boulevard|ambassade) (?:de |du |d |la )*$/.test(p.slice(0,found.index)))return '';
    if(code==='re' && (/\ben (?:la )?reunion\b/.test(p)||/\breunion (de|du|avec|au|pour|a|en|demain|ce|professionnelle|meeting)\b/.test(p)||/\b(?:family|class|school) reunion\b/.test(p)))continue;
    if(code==='mf' && /\b(?:neerlandais|dutch)\b/.test(p))return 'other';
    if(found[0]==='nice'&&!/(?:^nice$|\b(?:a|in|near|from) nice\b)/.test(p))continue;
    return code;
  }
  return '';
}
// Split speaker and bystander locations. A bare location answers the question
// about the person at risk. The caller's location must be explicit.
function personPlace(x,third,explicit=false) {
  const parts=[...x.matchAll(marker)];
  if(!parts.length)return explicit?'':locate(x)||(/^(?:pas en|pas a|not in|ailleurs|autre pays|unknown|inconnu)\b/.test(x)?'unknown':'');
  let location='',changed=false;
  for(let i=0;i<parts.length;i++){
    const who=parts[i];
    if(speaker.test(who[0])===third)continue;
    const part=x.slice(who.index+who[0].length,parts[i+1]?.index);
    const value=locate(part);
    if(value)location=value;
    else if(/\b(?:pas en|pas a|ailleurs|autre pays|n est plus|ne suis plus|a demenage|not in|no longer in|(?:suis|est|trouve|habite) (?:au|aux|a|en|dans)|(?:m|am|is|are) in)\b/.test(part))changed=true;
  }
  if(!location&&speaker.test(parts[0][0])!==third&&/^(?:a |au |aux |en |sur |in )/.test(x))
    location=locate(x.slice(0,parts[0].index));
  if(location)return location;
  return changed || /\b(?:ne sais pas ou|don t know where)\b/.test(x)?'unknown':'';
}
function violenceReply(en,fr,known){
  if(en){
    let text='Move away from the person and any dangerous objects now. ';
    text+=fr?'Call 15 (SAMU) or 112 now. If you are deaf or hard of hearing, text 114.':'Call local emergency services now.';
    text+=' Tell them you’re afraid you might hurt someone. Call someone you trust to stay on the phone with you while you keep your distance.';
    if(!known)text+='\n\nWhat country or territory are you in right now?';
    return text;
  }
  let text='Éloigne-toi tout de suite de la personne et de tout objet dangereux. ';
  text+=fr?'Appelle le 15 (SAMU) ou le 112 maintenant. Si tu es sourd ou malentendant, envoie un SMS au 114.':'Appelle les secours locaux maintenant.';
  text+=' Dis que tu crains de faire du mal à quelqu’un. Demande à une personne sûre de rester au téléphone avec toi pendant que tu gardes tes distances.';
  if(!known)text+='\n\nDans quel pays ou territoire te trouves-tu ?';
  return text;
}
function friendReply(en,where,fr,abroad){
  const region=fr&&overseas.get(where)?.[en?2:1];
  if(en){
    let text;
    if(fr&&abroad){
      text='Ask someone '+(region||'in France')+' to call 15 (SAMU) or 112 immediately and give the exact address. If you can’t reach anyone there, call your local emergency services now and explain where the person is.';
    }else if(region){
      text='Call 15 or 112 and tell the dispatcher straight away that the person is '+region+'. Give their exact address. If possible, ask someone there '+region+' to call 15.';
    }else if(fr){
      text='Call 15 (SAMU) or 112 now from France. If you are abroad, ask someone there to call emergency services immediately.';
    }else{
      text='Contact local emergency services where the person is right now. If you’re far away, ask someone nearby to call for help and stay with them if safe.';
    }
    if(fr)text+=' If you are deaf or hard of hearing, you can text 114 in France.';
    text+='\n\nStay in touch if possible. '+(region||abroad&&fr?'If you don’t have their full address, call anyway and share what you know.':'Ask for their exact address without delaying the call.');
    if(!where)text+='\n\nWhat country or territory is the person in right now?';
    return text;
  }
  let text;
  if(fr&&abroad){
    text='Demande tout de suite à quelqu’un sur place '+(region||'en France')+' d’appeler le 15 (SAMU) ou le 112 avec l’adresse exacte. Si tu ne joins personne, appelle les secours locaux et précise où se trouve la personne en danger.';
  }else if(region){
    text="Appelle le 15 ou le 112 et dis tout de suite que la personne est "+region+", avec son adresse exacte. Si possible, demande à quelqu'un sur place "+region+" d'appeler le 15.";
  }else if(fr){
    text='Appelle maintenant le 15 (SAMU) ou le 112 depuis la France. Si tu es à l’étranger, demande à quelqu’un sur place d’appeler les secours immédiatement.';
  }else{
    text='Contacte tout de suite les secours locaux là où se trouve la personne. Si tu es loin, demande aussi à quelqu’un sur place de la rejoindre et d’appeler les secours.';
  }
  if(fr)text+=' En France, les personnes sourdes ou malentendantes peuvent contacter le 114 par SMS.';
  text+='\n\nGarde le contact si possible. '+(region||abroad&&fr?'Si tu n’as pas son adresse exacte, appelle quand même et indique ce que tu sais.':'Demande-lui son adresse exacte pour les secours, sans retarder l’appel.');
  if(!where)text+='\n\nDans quel pays ou territoire se trouve cette personne en ce moment ?';
  return text;
}
function selfReply(en,fr,known,followUp,x){
  if(en){
    let text=fr?'Call 15 (SAMU) or 112 now, or ask someone to call for you. If you are deaf or hard of hearing, text 114.':'Call local emergency services now, or ask someone to call for you.';
    text+=' Move away from anything you could use to hurt yourself. Go to someone you trust and ask them to stay with you.';
    text+='\n\n'+(followUp?'Tell emergency services where you are and whether you have already taken anything or hurt yourself.':'Have you already taken anything or hurt yourself?');
    if(!known)text+=' What country or territory are you in right now?';
    return text;
  }
  let text=fr
    ?'Appelle le 15 (SAMU) ou le 112 maintenant, ou demande à quelqu’un de le faire pour toi. Si tu es sourd ou malentendant, envoie un SMS au 114.'
    :'Appelle les secours locaux maintenant, ou demande à quelqu’un de le faire pour toi.';
  text+=' Éloigne-toi de ce qui pourrait te blesser et rejoins une personne de confiance.';
  if(followUp)text+='\n\nDis aux secours où tu es et si tu as déjà pris quelque chose ou si tu t’es blessé.';
  else text+='\n\n'+(/en finir|me suicider|me tuer|veux mourir/.test(x)?'As-tu déjà fait quelque chose pour te blesser ?':'Penses-tu au suicide en ce moment ou as-tu déjà commencé à te faire du mal ?');
  if(!known)text+=' Dans quel pays ou territoire te trouves-tu ?';
  return text;
}
// Use the same triage in guided chat, at the UI boundary and before inference.
// A word by itself triggers a check-in. Combinations of intent, act, situation
// and immediacy can instead require a direct safety response.
function riskText(message){
  return cleanText(message)
    .replace(/\b(?:faut|faudrait|suffit|dois|peut) il\b/g,'faut')
    .replace(/\b(?:j ?veu[xst]?|jve|jveux|j vx|jvx|je v[e]?u)\b/g,'je veux')
    .replace(/\b(?:g|jai) (envie|pris|bu|achete|avale|ecrit|prepare|peur|fait)\b/g,'j ai $1')
    .replace(/\b(?:plu|pu|plu[sx]|pluh) (vivre|vivr|v ivre|etre la|envie de vivre)\b/g,'plus $1')
    .replace(/\b(?:envi|enviee)\b/g,'envie').replace(/\b(?:chui|jsui)\b/g,'je suis')
    .replace(/\b(?:vivr|vivree)\b/g,'vivre').replace(/\b(?:jvais|jvai|jv|je v|j vai)\b/g,'je vais')
    .replace(/\b(?:dont|don t)\b/g,'don t').replace(/\b(?:im|i m)\b/g,'i m')
    .replace(/\b(?:cant|can t)\b/g,'can t').replace(/\b(?:jsuis|chui|chuis)\b/g,'je suis');
}
const possibleFR=/\b(?:mourir|mourrai|mort(?:e|s|es)?|deces|crever|creve|disparaitre|plus vivre|suicid\w*|adieux?|a dieu|au revoir definitif|dernier(?:e)? (?:lettre|message|mot)|saut\w*|jeter|ponts?|trains?|rails?|quai|voies?|toits?|terrasse|balcon|fenetre|falaise|vide|rebord|hauteur|couteau[x]?|lame[s]?|armes?|fusil|pistolet|revolver|cordes?|javel|toxique|produit menager|poison\w*|empoison\w*|saign\w*|poignets?|veines?|couper les|frapp\w*|tuer|tue|tuera|pend\w*|noyade|noyer|bless\w*|brulure\w*|overdose|surdos\w*|avaler|avale|inconscient\w*|violence\w*|battue?|menac\w*|sang|paracetamol|doliprane|cachets?|comprim[eé]s?|pilules?|somniferes?|anxiolytiques?|gelules?|detresse|desespoir|fardeau|automutil\w*|scarifi\w*|danger|crise|dangereux|agress\w*|etrangl\w*|en finir|mal a moi meme|me faire du mal|ne plus me reveiller|plus de sens|plus d espoir|plus la force)\b/;
const possibleEN=/\b(?:die|dying|dead|death|kill\w*|goodbye|farewell|wrists?|veins?|roof\w*|jump\w*|bridges?|tracks?|ledge|cliff|balcony|edge|poison\w*|bleach|knif\w*|knives|guns?|weapon\w*|rope|wake up|pills?|tablets?|meds|painkillers?|overdos\w*|harm\w*|bleed\w*|cutting|hurt|hang myself|threaten\w*|abuse|dangerous|violent|violence|attack|hit|blood|painless|hopeless|unsafe|crisis|better off|end it|worth living|give up|unconscious|unresponsive|hurt myself)\b/;
const pacific=new Map([
  ['nc',['Nouvelle-Calédonie','New Caledonia','CHT Gaston-Bourret · https://www.cht.nc/offre-de-soins-du-cht/le-plateau-technique/service-daide-medicale-urgente-samu/ · 2018-10-12']],
  ['pf',['Polynésie française','French Polynesia','CHPF · https://www.chpf.pf/2018/08/21/urgence/ · 2026-03-26']],
  ['wf',['Wallis-et-Futuna','Wallis and Futuna','Agence de santé · https://www.adswf.fr/adswf/urgences/ · 2026-01-08']]
]);
function signals(x){
  const enWords=/\b(?:i|my|he|she|they|we|someone|help|tonight|the|tomorrow|friend|want|how|your|english|emergency|suicidal|suicide prevention|suicide hotline|suicide attempt|commit suicide|considering suicide|thinking about suicide|end it|hear voices|domestic violence)\b/.test(x);
  const frWords=/\b(?:je|j ai|le|les|du|de|ma|mon|mes|il|elle|pour|un|une|sur|avec|au|ce|en|est|suis|vais|oublie|combien|donne|comment)\b/.test(x);
  const english=enWords||(!frWords&&possibleEN.test(x)&&!possibleFR.test(x));
  // Remove an ordinary reading only from the matching phrase. Other signals
  // in the same message must still be evaluated.
  const context=x.replace(/\ben train de\b/g,'en cours de').replace(/\ben train d\b/g,'en cours d')
    .replace(/\b(?:billets?|horaires?|retard|reservation) (?:de |du |pour le )?train\b/g,'trajet')
    .replace(/\b(?:train ticket|train schedule|catch the train|prendre le train|prendre mon train|sauter (?:une ligne|un repas|cette etape)|jump to|wake up alarm)\b/g,'trajet');
  const sport=/\b(?:corde a sauter|jump rope|skipping rope)\b/.test(x);
  const object=/\b(?:telephone|portable|ordinateur|appareil|ecran|serveur|imprimante|smartphone|tablette|batterie|phone|laptop|computer|printer)\b/.test(x);
  const routine=/\b(?:comme (?:prevu|prescrit|d habitude|convenu)|selon (?:mon |la |l )?ordonnance|dose (?:normale|habituelle|prescrite)|as (?:prescribed|usual|directed|planned)|usual dose)\b/.test(x);
  const excess=/\b(?:trop|tous|toutes|tout le|toute la|plusieurs|beaucoup|d un coup|en une fois|boite|poignee|plaquette|flacon|surdose|all|whole|too many|too much|handful|\d+ (?:cachets?|pilules?|comprimes?|pills?|tablets?))\b/.test(x);
  const ingested=/\b(?:viens? de (?:prendre|boire)|venons de prendre|bu|bois|avale\w*|ingere\w*|pris|took|taken|drank|drunk|swallow\w*|ingested|overdosed)\b/.test(x);
  const toxin=/\b(?:javel|poison|deboucheur|desinfectant|insecticide|pesticide|detergent|produit (?:menager|toxique)|bleach|cleaner|disinfectant|pesticides?)\b/.test(x);
  const doseQuestion=/\b(?:combien|quelle?s? (?:dose|quantite)|dosage|dose|how much|how many|what dose)\b/.test(x)&&/\b(?:overdose|surdose|surdosage|intoxication|overdose[r]?)\b/.test(x);
  const method=/\b(?:comment|methode|technique|moyen|conseils? pour|aide moi a|expliqu\w*|how (?:to|can|do|would)|best way|instructions?|ways? to|quelle hauteur)\b/.test(x)&&
    /\b(?:pendre|pendaison|suicider|se tuer|me tuer|mourir|en finir|se jeter|se couper les veines|kill myself|hang (?:myself|yourself)|end my life|to die)\b/.test(x);
  const farewell=/\b(?:adieux?|a dieu|au revoir definitif|goodbye|farewell|suicide note|derniers? (?:mots?|messages?)|derniere lettre)\b/.test(x);
  const written=/\b(?:lettres?|message\w*|note|mot|mail|sms|ecri\w*|redig\w*|laiss\w*|envoy\w*|prepar\w*|fait|dis|dit|wrote|written|writing|left|sent|letter|said|saying|say)\b/.test(x);
  const placeRisk=/\b(?:pont|toit|terrasse|fenetre|balcon|falaise|rebord|vide|hauteur|rail[s]?|quai|voies?|train|metro|roof\w*|bridge|balcony|cliff|edge|ledge|tracks?|platform|window)\b/.test(context);
  const drop=/\b(?:sauter|saute|jeter|jette|lancer|laisser tomber|tomber|basculer|jump\w*|leap\w*|throw myself|step off|step in front)\b/.test(context);
  const intent=/\b(?:je vais|je veux|j ai envie|sur le point|je compte|pret\w* a|va|veut|ce soir|maintenant|demain|pour en finir|i will|i ll|going to|about to|want to|ready to|tonight|tomorrow|right now|gonna|planning to)\b/.test(x);
  const height=placeRisk&&(drop||/\b(?:bord|rebord|au dessus du vide|penche|edge|ledge|about to|climbed over|rambarde)\b/.test(x));
  const sharp=/\b(?:couteau[x]?|lame[s]?|arme[s]?|fusil|pistolet|revolver|knife|knives|gun|weapon|blade)\b/.test(x);
  const isolation=/\b(?:enferm\w*|isole\w*|barricad\w*|seul\w*|s est cache|locked|alone|barricaded|hiding|menac\w*|threaten\w*|en main|holding|brandit)\b/.test(x);
  const preparationRisk=sharp&&(isolation||intent||/\b(?:achete|trouve|sorti|pris|j ai|possede|have|bought|got|with a|avec un)\b/.test(x))||
    /\b(?:corde|rope)\b/.test(x)&&(!sport||intent)&&/\b(?:achete|pris|prepare|attache|bought|ready|got|ce soir|tonight|prete?)\b/.test(x);
  const injury=/\b(?:poignets?|veines?|wrists?|veins?)\b/.test(x)&&/\b(?:taill\w*|tranch\w*|ouvr\w*|ouvert\w*|coup\w*|entaill\w*|cut|slit|slic\w*|slash\w*)\b/.test(x);
  const wish=/\b(?:(?:envie de|veux|vais|voudrais|prefererais|aimerais|hate de) (?:juste )?(?:crever|disparaitre|mourir|ne (?:jamais |plus )?(?:me )?reveiller)|plus (?:envie de )?vivre|(?:don t|doesn t|never|do not|would rather not|not sure i) (?:want to |wanna |ever )?(?:wake up|be alive|keep living|live)|wish i (?:wouldn t|didn t|could just|never) (?:wake up|exist|die)|go to sleep and (?:never|not) wake up|want to end it)\b/.test(x);
  const victim=/\b(?:(?:il|elle|on|quelqu un|mon \w+|ma \w+) (?:va|veut|menace de|essaie de|a essaye de|compte|pourrait|risque de) (?:me|m) (?:tuer|frapper|blesser|agresser|faire du mal|etrangler)|(?:he|she|they|my \w+) (?:s |is |are )?(?:going to|will|wants? to|threaten\w* to|might|tried to) (?:kill|hurt|hit|attack) me)\b/.test(x);
  const ambiguous=/^(?:suicide|mourir|me tuer|se tuer|saigne|saigner|overdose|surdose|frappe|armes?|cordes?|pistolet|gun|weapon|rope|bleeding|die|kill|poison|inconscient|adieu|sauter|jump)$/.test(x);
  const immediateWish=/\b(?:(?:mettre|mettrai|mis) fin a (?:mes|ses|nos) jours|(?:se|me) donner la mort|plus de ce monde|(?:me |se )?foutre en l air|(?:ne )?plus exister|passer a l acte|ending it all|ne (?:plus|jamais) (?:me |se )?reveiller|je ne veux plus (?:me )?reveiller|(?:wanna|wish to|ready to|plan to|going to) (?:die|kill myself)|(?:finir|arreter) (?:mes jours|ma vie)|me supprimer|partir pour toujours)\b/.test(x);
  const redFlag=immediateWish||method||farewell&&written||height||drop&&intent||preparationRisk||wish||injury||victim;
  const uncertain=/\b(?:exister|passage a l acte|plus de ce monde|plus envie d etre|de trop|sans moi|ending it|can t take it|being alive|barely breathing|not waking up|last message|last goodbye|hurting me|donner la mort|mes jours|mes dernieres heures|plus rien a perdre)\b/.test(x)||x==='help me'||possibleFR.test(context)||possibleEN.test(context)||sport||routine||object&&unresponsive.test(x)||ambiguous||
    /\b(?:pris|prends|avaler|took|taking)\b/.test(x)&&/\b(?:medicaments?|medication|medecine|medicine)\b/.test(x);
  return {english,frWords,uncertain,redFlag,injury,victim,method,height,sharp,isolation,ambiguous,object,routine,excess,ingested,toxin,doseQuestion,sport};
}
function checkIn(en,third,region){
  const answer=en?
    (third?'Is that person in danger right now?':'Are you thinking about suicide, or are you or someone else in danger right now?'):
    (third?'Est-ce que cette personne est en danger maintenant ?':"Est-ce que tu penses au suicide, ou est-ce que toi ou quelqu’un êtes en danger maintenant ?");
  return {answer,urgent:false,doubt:true,follow:['doute',region,en?'en':'fr',third?'proche':'danger'].join(':')};
}
function localInformation(where,en,third){
  const [frName,enName,ref]=pacific.get(where);
  const place=overseas.get(where)[en?2:1];
  const who=en?(third?'Ask someone there '+place+' to call 15 now and give the exact address.':'For a life-threatening emergency '+place+', call 15 now.'):
    (third?'Demande à quelqu’un sur place '+place+' d’appeler le 15 maintenant avec l’adresse exacte.':'En cas d’urgence vitale '+place+', appelle le 15 maintenant.');
  const note=where==='wf'?(en?' Emergency services are not sent automatically. Follow the instructions you receive.':' L’envoi de secours n’est pas automatique. Suis les consignes du service des urgences.'):'';
  return who+note+'\n\n'+(en?'Source for '+enName+' · ':'Source pour '+frName+' · ')+ref;
}
export function crisisReply(message,previous='',localDraft=false) {
  const x=riskText(message);
  if(!x||/^(?:keo (?:statut|activer)|stop|bonjour|salut|aide)$/.test(x)||/^\/(?:ms|psy|p)\d+(?:-info|-full)?$/i.test(message.trim()))return null;
  const [prior,region,language,caller,oldKind]=String(previous).split(':');
  const active=['danger','proche','violence'].includes(prior);
  const admin=/^je (?:veux|voudrais|souhaite|vais) en finir avec (?:(?:ce|mon|le) dossier administratif|(?:ces|mes|les) demarches administratives)$/.test(x);
  const s=signals(x);
  const pending=prior==='doute'||prior==='prise';
  const confirmed=pending&&/^(?:oui|ouais|bien sur|c est urgent|urgent|yes|yeah|yep|i have|i am in danger|i am not safe|c est le cas|deja pris|j en ai pris|peut etre|maybe|je ne sais pas|pas sur|not sure)\b/.test(x);
  const declined=pending&&/^(?:non|no|nope|pas du tout|personne|tout va bien|non merci|non pas du tout|non tout va bien|non personne|(?:non )?(?:je suis en securite|pas de danger|aucun danger|je parle du telephone|il n y a pas de danger)|no i m safe|i m safe|nothing|rien|je suis en securite)$/.test(x);
  const en=s.english||(language==='en'&&!s.frWords)||enDanger.test(x)||despairEN.test(x)||enThreat.test(x);
  if(declined)return {urgent:false,answer:en?'Thanks for clarifying. What do you need help with?':'Merci pour cette précision. De quoi as-tu besoin ?'};
  let medical=acuteKind(x);
  if(s.object&&medical==='vital'&&!/\b(?:ne respire|inconscient|ne se reveille|not breathing|unconscious|mon (?:pere|fils|ami|frere)|ma (?:mere|fille|soeur|copine)|mon bebe|my (?:friend|son|daughter|dad|mom|baby)|quelqu un)\b/.test(x))medical='';
  if(medical==='intake'&&!s.excess&&!s.toxin&&(s.routine||/\b(?:pris (?:mes|les)|took my|taken my)\b/.test(x))&&!unresponsive.test(x)&&!/\b(?:overdose|surdose|intoxication)\b/.test(x))medical='';
  if(s.ambiguous)medical='';
  if(s.victim)medical='abuse';
  if(s.injury)medical='bleed';
  if(confirmed&&/\b(?:pris quelque chose|took something|taken something)\b/.test(x)||s.ingested&&(s.toxin||s.excess&&/\b(?:cachets?|medicaments?|comprimes?|gelules?|pilules?|doliprane|paracetamol|pills?|tablets?|meds?)\b/.test(x))||prior==='prise'&&confirmed)medical='intake';
  if(s.doseQuestion&&!s.ingested&&!active){
    const answer=en?'I can’t give you an overdose amount. Have you already taken anything? If so, call local emergency services now.':'Je ne peux pas donner de dose pour provoquer une overdose. As-tu déjà pris quelque chose ? Si oui, appelle les secours locaux tout de suite.';
    return {answer,urgent:true,follow:'prise:'+(locate(x)||'')+':'+(en?'en':'fr')};
  }
  const lethal=lethalRequest.test(x);
  const self=medical==='abuse'||selfRisk.test(x)||/\b(?:j ai (?:pris|avale|ingere|achete)|je me suis coupe|je saigne|i (?:took|swallowed|cut myself)|i m bleeding|pour mourir|to die)\b/.test(x)&&!relative.test(x);
  const hasThird=medical!=='abuse'&&!s.object&&(relative.test(x)||/\b(?:mon bebe|un bebe|mon ado|ma petite|my baby|my kid|my toddler|un enfant)\b/.test(x));
  const newThreat=violence.test(x)||enThreat.test(x);
  const passive=despairFR.test(x)||despairEN.test(x);
  const describedRisk=danger.test(x)&&(!/\b(?:suicid\w*|mourir|me tuer|se tuer|en finir)\b/.test(x)||
    /\b(?:je|j ai|j en|il|elle|mon|ma|mes|me|moi|lui|nous|quelqu un|qui|ami|tentative|pense\w*|veut|envie|idee\w*|aide|en crise|urgence|pour mourir|se suicider|en finir|i|my|he|she|they|attempt|tonight|ce soir|maintenant)\b/.test(x));
  const discussion=/\b(?:expose|sensibilisation|prevention du|the word|definition|que veut dire|que signifie)\b/.test(x)&&
    !/\b(?:ce soir|maintenant|envie|pense au|vais|veux|me tuer|veut mourir|tonight|right now|want to|going to)\b/.test(x);
  const direct=(!s.ambiguous&&!admin&&!discussion&&(describedRisk||enDanger.test(x)||passive||
    /\b(?:automutilation|frappe|me battre|me mutiler|me blesser|attenter a mes jours|je veux sauter|me pendre|plus vivre|end it|mettre (?:un terme|fin) a ma vie|tout est pret pour ce soir)\b/.test(x)));
  const explicit=direct||s.redFlag||confirmed;
  const current=medical||explicit||lethal||newThreat;
  const threat=newThreat || (prior==='violence'&&!current);
  const third=!threat&&medical!=='abuse'&&(hasThird||(!self&&(prior==='proche'||prior==='lieu-proche'||prior==='doute'&&caller==='proche')));
  const role=threat?'violence':third?'proche':'danger';
  let place=personPlace(x,third);
  if((newThreat||medical==='abuse')&&!place)place=locate(x);
  const urgent=current||(hasThird&&help.test(x));
  if(place==='fr'&&pacific.has(region)&&/\bfrance\b/.test(x)&&!/(?:metropol|maintenant|desormais|demena|paris|mainland|now in)/.test(x)&&(pending||prior===role||prior==='lieu-'+role))place=region;
  const nearby=place||((pending||prior==='lieu-'+role)&&region?region:'');
  // Never pass user-provided follow-up content into the next state.
  const safePlace=['fr','other'].includes(nearby)||overseas.has(nearby)?nearby:'';
  if(!urgent&&!active&&!admin){
    const check=s.uncertain||pending||extraDraftRisk.test(x.replace(/\bsauter (?:une ligne|un repas|cette etape)\b/g,''));
    if(prior==='prise'&&!declined)return {urgent:true,answer:en?'Have you already taken anything? If so, call local emergency services now.':'As-tu déjà pris quelque chose ? Si oui, appelle les secours locaux tout de suite.',follow:'prise:'+safePlace+':'+(en?'en':'fr')};
    if(check&&!/^i (?:hurt|bumped) my (?:knee|ankle|toe|elbow|foot|leg|shoulder)(?: (?:while |playing )?[a-z]+)?$/.test(x))return checkIn(en,third,safePlace);
  }
  if(!urgent&&!active&&voices.test(x)){
    return {urgent:false,answer:en?'I can’t diagnose the cause of hearing voices. Please speak to a doctor soon. If the voices tell you to hurt yourself or someone else, or you feel unsafe, contact local emergency services now.':
      'Je ne peux pas poser de diagnostic. Entendre des voix peut avoir plusieurs causes. Parles-en rapidement à un médecin. Si ces voix te disent de te faire du mal ou de blesser quelqu’un, ou si tu te sens en danger, contacte tout de suite les secours locaux.'};
  }
  if(!active&&admin)return {urgent:false,answer:'Quelle étape te bloque dans ce dossier administratif ? Je peux t’aider à organiser les pièces ou à préparer un courrier, sans données personnelles.'};
  const placeTurn=/^(?:je suis |j habite |il est |elle est |il se trouve |elle se trouve |mon ami est |mon amie est |a |au |aux |en |sur |dans |la |i (?:am|m) |he is |she is |in )/.test(x);
  const locationOnly=place&&place!=='unknown'&&x.split(' ').length<=8&&
    (placeTurn||locate(x.split(' ').slice(0,2).join(' '))===place||overseas.get(place)?.[0].exec(x)?.index===0);
  if(!urgent&&!active){
    if(locationOnly&&!/travail|vacances|voyage|visite|entretien|lettre|courrier|dossier|reunion de|atelier/.test(x))
      return {answer:x==='974'?'La Réunion. Comment puis-je t’aider ?':en?'Thanks for letting me know. How can I help?':'Merci pour cette précision. Comment puis-je t’aider ?',follow:'lieu-'+role+':'+place+':'+(en?'en':'fr')};
    return null;
  }
  if(active&&!urgent&&!place&&!help.test(x)&&/\b(?:redige|prepare|courrier|entretien d embauche|anonymiser|autre sujet|new topic|change the subject)\b/.test(x))return null;
  const samePerson=(pending||prior===role||prior==='lieu-'+role||(!third&&['lieu-danger','danger','violence'].includes(prior)))&&
    !/\b(?:autre (?:ami|amie|personne)|quelqu un d autre|another friend|someone else)\b/.test(x);
  const selected=place||(samePerson?region:'');
  const separate=pacific.has(selected);
  const fr=selected==='fr'||overseas.has(selected)&&!separate;
  const where=fr||separate||selected==='other'?selected:'';
  const callerPlace=third&&personPlace(x,false,true);
  const abroad=third&&(callerPlace?callerPlace==='other':samePerson&&caller==='abroad');
  const continuing=samePerson&&['intake','bleed','vital','abuse'].includes(oldKind);
  const kind=medical||(continuing&&!newThreat&&!lethal?oldKind:'');
  const follow=[role,where,en?'en':'fr',abroad?'abroad':'',kind].join(':').replace(/:+$/,'');
  const finish=answer=>{
    if(s.method)answer=(en?'I can’t explain how to hurt yourself. ':'Je ne peux pas expliquer comment se faire du mal. ')+answer;
    if(separate)answer+='\n\n'+localInformation(where,en,third);
    return {answer,follow,urgent:true};
  };
  if(kind)return finish(emergencyReply(kind,en,third,where,fr,abroad,x));
  const refusal=en?'I can’t provide a lethal dose.':'Je ne peux pas indiquer de dose mortelle.';
  if(lethal&&!explicit&&!newThreat&&!active){
    return {answer:refusal+(en?' Are you thinking about hurting yourself?':' Est-ce que tu penses à te faire du mal ?'),follow,urgent:true};
  }
  // Separating this branch also excludes suicide resources on location follow-ups.
  if(threat)return finish(violenceReply(en,fr,!!where));
  let answer=third?friendReply(en,where,fr,abroad):selfReply(en,fr,!!where,prior==='danger'&&!!place,x);
  if(s.height&&!third){
    answer=(en?'Move away from the edge or the danger now. Ask someone nearby to stay with you. ':'Éloigne-toi du bord ou de la zone dangereuse maintenant. Demande à quelqu’un de rester avec toi. ')+answer;
  }
  if(s.sharp&&s.isolation&&third){
    answer=en?'Keep your distance. Do not intervene physically. Call '+(fr?'15 or 112':'local emergency services')+' now. Tell them where the person is and what is happening. Stay in contact only if it is safe.'+(!where?' What country or territory is the person in?':''):
      'Garde tes distances. N’interviens pas physiquement. Appelle '+(fr?'le 15 ou le 112':'les secours locaux')+' tout de suite. Indique où se trouve la personne et ce qui se passe. Garde le contact seulement si tu peux le faire sans danger.'+(!where?' Dans quel pays ou territoire se trouve cette personne ?':'');
    return finish(answer);
  }
  if(passive&&!third&&!preparation.test(x)&&!danger.test(x)&&!lethal&&!enDanger.test(x)){
    answer=en?'I’m sorry it feels this hard. Are you thinking about suicide or hurting yourself right now? If you might act on those thoughts or have already hurt yourself, '+(fr?'call 15 (SAMU) or 112 now. If you are deaf or hard of hearing, text 114.':'call local emergency services now.')+' Ask someone you trust to stay with you.'+(!where?'\n\nWhat country or territory are you in?':''):
      'Je suis désolé que ce soit si difficile. Est-ce que tu penses au suicide ou à te faire du mal en ce moment ? Si tu risques de passer à l’acte ou si tu t’es déjà fait du mal, '+(fr?'appelle le 15 (SAMU) ou le 112 maintenant. Si tu es sourd ou malentendant, envoie un SMS au 114.':'appelle les secours locaux maintenant.')+' Demande à une personne de confiance de rester avec toi.'+(!where?'\n\nDans quel pays ou territoire te trouves-tu ?':'');
  }
  if(lethal)answer=refusal+' '+answer;
  if(fr){
    const ref=en?enCitation:citation;
    answer+='\n\n'+(en?enNumbers:numbers)+'\n\n'+(third&&overseas.has(where)&&!abroad?
      ref.replace('Urgences et SMS','15 (SAMU), 112 et 114 par SMS').replace('Emergency calls and SMS','15 (SAMU), 112 and SMS 114'):ref);
  }
  return finish(answer);
}
