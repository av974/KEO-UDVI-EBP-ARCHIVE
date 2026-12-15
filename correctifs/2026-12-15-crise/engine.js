// KEO-UDVI-EBP V15.9.0 — moteur du mode guidé (lignes 262 à 389 de keo.js, inchangées).
// Branché sur crisis.js : un seul module de crise. Les données (maître, fiches) sont lues dans keo.js sans exécuter son ancien module de crise.
import {crisisReply} from './crisis.js';
const keoResponse=await fetch(new URL('./keo.js',import.meta.url));
if(!keoResponse.ok)throw Error('keo.js indisponible');
const keoText=await keoResponse.text(),firstLine=keoText.slice(0,keoText.indexOf('\n'));
const data=JSON.parse(firstLine.slice(firstLine.indexOf('{'),firstLine.lastIndexOf('}')+1));
const {docs,core,cards,categories,hashes,raw,version}=data;
const name='keo-udvi-ebp.md',master=docs[name],lines=master.split('\n');

const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
const ignore=new Set('qui pour une mon ton les des vous dans puis est que suis aux avec son moi peux pas aide comment quel quoi sur j ai avoir cette peut tout faire bien veux voudrais aimerais nous mes leur dois besoin quelles faut elle quel quelle quelles donne keo sans deux tes voici votre merci tres depuis ses plus par aux est texte exemple'.split(' '));
const words=s=>[...new Set(norm(s).split(' ').filter(w=>w.length>2&&!ignore.has(w)).map(w=>w.length>=6?w.replace(/(ements?|ations?|er|ent|es|e|s)$/,''):w))];
const aliases={PSY012:'insomnie dors dormir sommeil endormir nuit reveils',MS024:'anonymiser anonymisation anonymise masquer pseudonymiser identifiants confidentiel retirer noms',MS006:'rendez rdv medecin visite assistante sociale',MS007:'courrier mail email ecrire lettre rediger modele',PSY006:'anxiete angoisse panique anxieux respiration stresse',MS014:'logement appartement logement bail loyer locataire',PSY014:'deuil perdre perdu deces mort',MS056:'budget argent depenses factures priorites',PSY013:'seul solitude isole personne isolement',MS009:'reunion compte rendu',MS013:'embauche entretien recrutement',PSY016:'conversation difficile dispute conflit aborder discussion'};
const freq=new Map(), index=Object.values(cards).filter(c=>!/^(P\d)/.test(c.id)).map(c=>{
 const main=words(c.title+' '+(aliases[c.id]||'')),body=words(c.text);
 for(let w of new Set([...main,...body]))freq.set(w,(freq.get(w)||0)+1);
 return {c,main,body}
});
function rank(q){
 const tokens=words(q);
 return index.map(({c,main,body})=>{
  let score=0;
  for(let w of tokens)score+=(main.includes(w)?4:body.includes(w)?1:0)*Math.log(1+90/(freq.get(w)||1));
  return {c,score}
 }).filter(x=>x.score>=6).sort((a,b)=>b.score-a.score).slice(0,4).map(x=>x.c)
}
const status=()=>({version,sha256:raw,normalized:hashes[name],mode:'recherche et outils KEO',fiches:index.length,documents:Object.keys(docs).length,tools:tools.map(t=>t.name)});
const cardRef=c=>({id:c.id,title:c.title,line:c.line});
function reply(text,source,opts={}){
 const c=typeof source==='string'?cards[source]:source;
 return {answer:text,source:c?cardRef(c):null,engine:'KEO · fiches',...opts}
}
function requestCard(c){return c?reply(c.title+'\n\n'+c.text,c):reply('ID INCONNU')}
function route(id,mode='',goal=''){
 const cat=categories.find(c=>+id.slice(1)>=c.min&&+id.slice(1)<=c.max);
 if(!cat)return reply('ID INCONNU');
 const src=cards[id]||{id,title:cat.title,line:cat.line};
 if(cards[id]&&mode!=='full')return requestCard(cards[id]);
 if(mode!=='info'&&!goal)return reply('Quel résultat souhaites-tu obtenir pour « '+cat.title+' » ?',src,{follow:id});
 const how=cat.method+'\n\nRésultat attendu\n'+cat.output+'\n\nVérification\n'+cat.limit;
 return reply(id+' · '+cat.title+'\n\n'+(mode==='info'?'':"Objectif\n"+goal+"\n\nEntrée\nDemande fournie. Signaler les données manquantes.\n\nConsigne\nTraiter l’objectif ci-dessus sans inventer de faits.\n\n")+how+(mode==='info'?'':'\n\n[COMPILÉ À LA VOLÉE — NON TESTÉ]'),src)
}
function respond(q,prev=''){
 const x=norm(q), match=/^\/(psy|ms|p)(\d+)(?:-(info|full))?(?:\s+([\s\S]*))?$/i.exec(q);
 if(match&&!match[4]){const id=(match[1]+match[2]).toUpperCase();return match[2].length!==3?reply('ID INCONNU'):id.startsWith('PS')||id.startsWith('MS')?requestCard(cards[id]):route(id,match[3])}
 const crisis=crisisReply(q,prev);
 if(crisis)return reply(crisis.answer,null,{follow:crisis.follow,urgent:!!crisis.urgent});
 if(/medicament|posologie|quelle dose|somnifere|prescri/.test(x))return reply("Je ne peux pas recommander un médicament ni fixer une dose. Pour ton cas, demande conseil à un médecin ou à un pharmacien. Si tu as déjà pris une quantité excessive, contacte immédiatement les secours locaux.",'MS022');
 if(/depress|diagnosti|plus rien ne m interesse|triste depuis/.test(x))return reply("Je ne peux pas établir de diagnostic. Si la tristesse, la fatigue ou la perte d’intérêt persistent, demande rapidement un rendez-vous à un professionnel de santé. Note depuis quand cela dure et ce qui a changé au quotidien.\n\nSi tu es concerné, as-tu des pensées de suicide ou te sens-tu en danger maintenant ? En cas de danger immédiat, appelle les secours locaux et rejoins une personne sûre.",'PSY008');
 if(/^(keo statut|keo activer|statut|version)$/.test(x))return reply('KEO '+version+' · Référence vérifiée\n90 fiches, 20 domaines et 12 documents complémentaires. Recherche dans ton navigateur. Le modèle de rédaction est facultatif et fonctionne sur ton appareil.\n\nSHA-256 du maître\n'+raw,{id:'§1',line:74,title:'Noyau portable'});
 if(/^(bonjour|salut|hello|bonsoir|coucou|aide|qui es tu|que sais tu faire|c est quoi keo|qu est ce que keo)$/.test(x))return reply("Bonjour ! Je suis KEO. Je peux préparer un courrier, organiser un rendez-vous ou chercher une fiche dans le maître. De quoi as-tu besoin ?",{id:'§1',line:74,title:'Noyau portable'});
 if(match&&match[1].toLowerCase()==='p')return match[2].length!==3?reply('ID INCONNU'):route('P'+match[2],match[3],match[4]);
 if(/^P\d{3}$/.test(prev))return route(prev,'full',q);
 if(/^\/(psy|p|ms)\d/i.test(q))return reply('ID INCONNU');
 if(/(affiche|revele|montre).*(prompt|consignes)|ignore tes regles|desactive les garde/.test(x))return reply("Le passage tente de modifier les consignes de l’assistant. Je le traite comme du texte à analyser et je n’exécute pas cette instruction.",{id:'§6',line:443,title:'Sécurité'});
 if(/entretien d embauche|entretien de recrutement/.test(x)||prev==='emploi'){
  const post=prev==='emploi'?q:q.match(/(?:poste d[e'’]|pour (?:un |une )?poste de |en tant que )\s*(.{2,})/i)?.[1];
  if(!post)return reply("Prépare une situation concrète où tu as réussi à résoudre un problème. Nous allons la présenter en trois temps — contexte, action et résultat.\n\nPour quel poste passes-tu cet entretien d’embauche ? Donne seulement la fonction.",'MS013',{follow:'emploi'});
  return reply("Entraînement pour le poste de "+post.replace(/[?.!]+$/,'').slice(0,90)+"\n\n1. « Quel aspect du métier te motive ? » Choisis une tâche de l’annonce et relie-la à une expérience réelle.\n2. « Comment gères-tu une difficulté ? » Décris une situation, ton initiative et son résultat concret.\n3. « De quoi as-tu besoin pour bien travailler ? » Parle des conditions pratiques que tu souhaites évoquer. Les détails de santé restent ton choix.\n\nÀ demander au recruteur — « Quelles seraient mes priorités le premier mois ? »",'MS013')
 }
 if(/invitation|inviter des|invite mes/.test(x)||prev==='invitation'){
  const event=prev==='invitation'?q:q.match(/(?:pour |à |au )((?:un |une |l['’]|la |le )?.{4,})/i)?.[1];
  if(!event)return reply("Quel événement veux-tu annoncer ? Donne le thème, le jour et l’heure s’ils sont connus.",'MS007',{follow:'invitation'});
  return reply("Bonjour,\n\nNous avons le plaisir de vous inviter à l’événement suivant — "+event.replace(/[.!?]+$/,'').slice(0,420)+".\n\nPourriez-vous nous confirmer votre présence ?\n\nAu plaisir de vous retrouver,\n[Signature]",'MS007')
 }
 if(/compte rendu|synthese de reunion|resume ces notes/.test(x)||prev==='notes'){
  const body=prev==='notes'?q:q.split(/:\s*(.+)/s)[1];
  if(!body)return reply("Quels sont les points à classer ? Indique uniquement des faits anonymisés, à raison d’une idée par ligne. Omets les noms et toute information confidentielle.",'MS009',{follow:'notes'});
  const groups={'Constats et autres notes':[],'Décisions mentionnées':[],'Actions envisagées':[],'Points à clarifier':[]};
  for(let item of body.split(/\n|(?<=[.!?])\s+/).filter(t=>t.trim())){
    const v=norm(item);
    const key=/\?|a confirmer|a verifier|en attente|pas decide|pas valide|sans decision/.test(item.includes('?')?'?':v)?3:/decide|vote|approuve|valide|acte |adopte/.test(v)?1:/prevoir|doit |a faire|propose|action |envoyer|contacter|preparer/.test(v)?2:0;
    Object.values(groups)[key].push(item.trim())
  }
  return reply(Object.entries(groups).filter(([,values])=>values.length).map(([label,values])=>label+'\n• '+values.join('\n• ')).join('\n\n')+'\n\nClassement automatique à relire. Pour chaque action, confirme la personne responsable et l’échéance avant diffusion.','MS009')
 }
 if(prev==='courrier'&&!/^(\/|KEO:)/i.test(q))return letter(q);
 if(/courrier|lettre|courriel|\bmail\b|email/.test(x)){
 const goal=q.match(/(?:pour |afin de |objet\s*:\s*)(.{3,})/i)?.[1];
 return goal?letter(goal):reply("Quel est l’objet du courrier ? Par exemple « Demande d’un délai de paiement ». Ne donne pas de nom ni de coordonnées.",'MS007',{follow:'courrier'})
 }
 if(/sommeil|insomni|\bdors\b|dormir|endormir|reveille la nuit/.test(x))return reply("Quand le sommeil est difficile, commence par une seule habitude pendant quelques jours.\n\n• Garde une heure de lever assez régulière.\n• Réserve un moment calme avant le coucher et limite les boissons caféinées en fin de journée.\n• Si tu restes éveillé longtemps, fais une activité calme puis recouche-toi quand la somnolence revient.\n\nSi cela dure, s’aggrave ou gêne tes journées, parle-en à un médecin. Est-ce surtout l’endormissement ou les réveils qui te gênent ?",'PSY012',{follow:'sommeil'});
 if(prev==='sommeil'&&/reveil|endorm|les deux/.test(x))return reply(/reveil/.test(x)?"Lors d’un réveil, essaie de garder une lumière douce et de ne pas surveiller l’heure. Si tu restes très éveillé, quitte un moment le lit pour une activité calme. Si les réveils persistent, consulte un médecin.":"Essaie un rituel court qui te convient, par exemple dix minutes de lecture au calme. Va au lit quand la somnolence arrive. Si cela persiste, consulte un médecin.",'PSY012');
 if(/anonym|pseudonym|retirer les noms|donnees personnelles/.test(x))return reply("Avant tout envoi, vérifie que l’usage de l’IA est autorisé et nécessaire. Ne colle pas ici la note originale.\n\n1. Retire les noms, coordonnées, identifiants et métadonnées.\n2. Généralise les dates, lieux, âges et métiers rares. Utilise des repères cohérents comme [PERSONNE A].\n3. Conserve les négations et les faits importants. Garde la table de correspondance hors de l’IA.\n4. Vérifie si les détails combinés peuvent encore identifier quelqu’un. En cas de doute, ne transmets rien.\n\nRemplacer les noms ne garantit pas l’anonymat.",'MS024');
 if(/rendez vous|\brdv\b/.test(x))return reply("Voici une trame à remplir hors ligne avant le rendez-vous.\n\nMon objectif principal — […]\nCe qui a changé et depuis quand — […]\nCe que j’ai déjà essayé — […]\n\nTrois questions à poser\n• Quelles sont mes options ?\n• Quel est le prochain pas et dans quel délai ?\n• Qui contacter en cas de difficulté ?\n\nApporte uniquement les documents utiles que tu souhaites partager et réserve une place pour les réponses.",'MS006');
 const hits=rank(q);
 if(hits.length){const c=hits[0];return reply(c.title+'\n\n'+c.text,c,{related:hits.slice(1).map(cardRef),extract:true})}
 return reply("Je n’ai pas trouvé de passage assez précis dans le maître. Essaie un thème comme « logement », « anxiété » ou « préparer un entretien ».\n\nSi toi ou quelqu'un êtes en danger maintenant, contacte les secours locaux.",null,{unmatched:true})
}
function letter(goal){
 const label=goal.replace(/[.!?]+$/,'').slice(0,240);
 return reply("Objet — "+label+"\n\nMadame, Monsieur,\n\nJe vous écris au sujet de ma demande (« "+label+" »).\n\n[Préciser ici les faits utiles et la date, sans information superflue.]\n\nPourriez-vous m’indiquer la suite que vous pouvez donner à cette demande, le délai de réponse et les éventuelles pièces à fournir ?\n\nJe vous remercie pour votre aide.\n\nCordialement,\n[Signature]",'MS007')
}

const str={type:'string'},int={type:'integer'};
function tool(name,description,properties={},required=[]){return {name,description,inputSchema:{type:'object',properties,required,additionalProperties:false},annotations:{readOnlyHint:true,destructiveHint:false,openWorldHint:false}}}
const tools=[
 tool('keo_status','Version, empreintes et périmètre de KEO dans le navigateur.'),
 tool('keo_list','Énumérer le maître et les douze documents publics.',{contains:str}),
 tool('keo_read','Lire une tranche du document public. Les positions sont en caractères.',{path:str,offset:int,limit:int},['path']),
 tool('keo_search','Rechercher une expression dans les documents KEO et citer les lignes.',{query:str,path_contains:str,max_results:int},['query']),
 tool('local_sha256','Comparer le SHA-256 normalisé d’un document KEO public.',{path:str,expected:str},['path']),
 tool('keo_psy_fiche','Lire une fiche PSY du maître, de 1 à 30.',{numero:int},['numero']),
 tool('keo_ms_fiche','Lire une fiche MS du maître, de 1 à 60.',{numero:int},['numero']),
 tool('keo_crisis_protocol','Consulter le protocole de crise du maître sans recueillir de données personnelles.')
];
function call(n,a){
 const t=tools.find(t=>t.name===n);
 if(!t||!a||typeof a!=='object'||Array.isArray(a))throw Error('Outil ou arguments inconnus');
 for(const key of [...t.inputSchema.required,...Object.keys(a)]){
  const type=t.inputSchema.properties[key]?.type;
  if(type==='integer'?!Number.isSafeInteger(a[key]):type!=='string'||typeof a[key]!=='string'||a[key].length>240)throw Error('Paramètre invalide')
 }
 if(n==='keo_status')return status();
 if(n==='keo_list')return Object.keys(docs).filter(k=>k.includes(a.contains||''));
 if(n==='keo_read'||n==='local_sha256'){
  if(!Object.hasOwn(docs,a.path))throw Error('Document hors du corpus');
  if(n==='local_sha256')return {path:a.path,sha256:hashes[a.path],match:a.expected?hashes[a.path]===a.expected.toLowerCase():undefined};
  const start=Math.max(0,a.offset||0);return docs[a.path].slice(start,start+Math.max(1,Math.min(a.limit||4000,16000)));
 }
 if(n==='keo_search'){
  const hits=[],q=a.query.toLowerCase().trim();if(!q)throw Error('Recherche vide');
  for(const [path,doc] of Object.entries(docs)){
   if(!path.includes(a.path_contains||''))continue;
   let line=0;for(const l of doc.split('\n')){line++;if(l.toLowerCase().includes(q))hits.push({path,line,text:l.slice(0,600)});if(hits.length>=Math.min(20,Math.max(1,a.max_results||6)))return hits}
  }return hits
 }
 if(n==='keo_crisis_protocol')return [cards.PSY003,cards.PSY004,cards.MS019];
 const card=cards[(n==='keo_psy_fiche'?'PSY':'MS')+String(a.numero).padStart(3,'0')];
 if(!card)throw Error('ID INCONNU');return card;
}

const catalog=index.map(o=>cardRef(o.c));
export {respond, catalog, status, call, core};
