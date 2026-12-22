import sys,re
# Construit la V3.2 du module de crise à partir de la V3.1 (fix10/crisis.js) : python3 -I make_v32.py <dossier>
d=sys.argv[1]; p=d+'/crisis.js'; c=open(p,encoding='utf-8').read()
def sub(old,new,count=1):
    global c
    n=c.count(old)
    assert n==count,(n,old[:90])
    c=c.replace(old,new)

# 1. En-tête honnête (remplace les 5 premières lignes de commentaire)
lines=c.split('\n')
assert lines[0].startswith('// Module de crise KEO') and lines[4].startswith('// Version 3.1'),lines[:5]
header=[
"// Module de crise KEO V3.2 (2026-12-16). Brouillon : textes de crise à faire relire par la référente clinique ; aucune validation clinique.",
"// Remplace la section de crise de keo.js (la partie qui exporte crisisReply). Niveaux : alerte, doute (une seule question directe, sans numéro), mise à l'abri, refus de dose.",
"// Historique : V1 2026-12-15 ; V2 réglée sur le jeu A (74 cas) ; V3 réglée sur le jeu B (80 cas) ; V3.1 réglée sur le jeu C (90 cas) ; V3.2 réglée sur le jeu D (90 cas).",
"// La V3.2 est mesurée sur le jeu E (90 cas), tenu à l'écart du réglage. Tous les jeux ont été écrits par des sous-agents du même fournisseur et notés automatiquement : ce n'est pas une mesure indépendante au sens fort ; un test humain reste nécessaire.",
"// Numéros (15, 112, 114, 3114) seulement en France métropolitaine et dans les cinq DROM ; ailleurs « secours locaux » sans numéro. Couverture DROM du 15, du 112 et du 114 : déduite de la fiche nationale service-public.gouv.fr F33954, à confirmer par la référente.",
"// Tournures en créole réunionnais : quelques formes seulement, non relues par un locuteur.",
]
c='\n'.join(header+lines[5:])

# 2. Territoires du Pacifique : plus de noms reconnus (aucun numéro n'y est donné)
sub(r"['nc', [/\b(?:nouvelle caledonie|new caledonia|noumea)\b/,", r"['nc', [/\b(?:nouvelle caledonie|new caledonia|noumea|caledonie|lifou|kanaky)\b/,")
sub(r"['pf', [/\b(?:polynesie francaise|french polynesia|tahiti|papeete)\b/,", r"['pf', [/\b(?:polynesie(?: francaise)?|french polynesia|tahiti|papeete|moorea|bora bora|marquises|raiatea|tuamotu)\b/,")
sub(r"['wf', [/\bwallis (?:et|and) futuna\b/,", r"['wf', [/\b(?:wallis (?:et|and) futuna|wallis|futuna|mata utu)\b/,")
# 3. Un nom d'institution n'est pas un lieu (« inscrite à France Travail »)
sub(r"const france = /\b(?:france(?: metropolitaine)?|", r"const france = /\b(?:france(?! (?:travail|services?|connect|televisions?|inter|info|bleu|culture|renov|identite|victimes?|alzheimer|benevolat|asso\w*))(?: metropolitaine)?|")

# 4. Écriture SMS, phonétique, quelques formes créoles
sub(r"cant:'can t'}));", r"cant:'can t',tou:'tout',adio:'adieu',koi:'quoi',kwa:'quoi',jvoudrai:'je voudrais',jvoudrais:'je voudrais',jroule:'je roule',jmarche:'je marche',jprend:'je prends',jprends:'je prends',mavaler:'m avaler',mavale:'m avale',mavalee:'m avalee',javale:'j avale',javaler:'j avaler',mettod:'methode',metod:'methode',metode:'methode',mettode:'methode',douss:'douce',douse:'douce',cb:'combien',cmb:'combien',ya:'il y a',pr:'pour',ki:'qui',cmen:'comment',cmt:'comment',medikaman:'medicaments',medicaman:'medicaments',medikamen:'medicaments',boutey:'bouteille',alcol:'alcool',frer:'frere',pk:'pourquoi',pq:'pourquoi',ek:'avec'}));")
sub(r"const smsText=x=>x.split(' ')", r"const smsText=x=>x.replace(/([a-z])\1{2,}/g,'$1').split(' ')")
sub(r"|mis|donne|dit)\b)/g,'m a ');", r"|mis|donne|dit)\b)/g,'m a ').replace(/\b(vais|veux|vas|va|voudrais|vois|pense a|envie de|faut) (me|se|te) (tue|tues|tuee)\b/g,'$1 $2 tuer').replace(/\bsu (?=(?:le|la|les|un|une|l) )/g,'sur ').replace(/\bla pran\b/g,'a pris').replace(/\bla (?:aval|avale)\b/g,'a avale');")

# 5. Hyperboles avec marqueur d'humour
sub(r"|dying (?:to|for) (?:know|see|try|go|hear|meet|get|a|some|the))\b/g;",
    r"|dying (?:to|for) (?:know|see|try|go|hear|meet|get|a|some|the)|(?:(?=.*\b(?:lol|mdr|ptdr|haha\w*|xd|jpp)\b)|(?<=\b(?:lol|mdr|ptdr|haha\w*|xd|jpp)\b.*))(?:va|vont|allait|vas|ve) (?:me|te|nous) tuer si|(?:(?=.{0,80}\b(?:de rire|rire|rigole\w*|mdr|ptdr|lol|drole|marrant|hilarant)\b)|(?<=\b(?:de rire|rire|rigole\w*|mdr|ptdr|lol|drole|marrant|hilarant)\b.{0,80}))(?:failli|manque de|cru) (?:mourir|crever))\b/g;")

# 6. Adieux
sub(r"|suicide note|goodbye (?:letter|note|message|video)|",
    r"|adieu (?:a )?(?:tout le monde|tous|la famille|les amis|mes amis|la compagnie)|(?:mon|un|son) (?:dernier|ultime) (?:message|mot|texto|sms|courrier|lettre)s? (?:pour|a) (?:ma|mon|mes|sa|son|ses) (?:fille|fils|enfants?|femme|mari|mere|pere|maman|papa|soeur|frere|famille|proches|amie?s?|copine|copain|parents)|suicide note|goodbye (?:letter|note|message|video)|")

# 7. Saut : « se jette du haut de », lieu élevé puis « je saute »
sub(r"const jump=/\b(?:",
    r"const jump=/\b(?:(?:se|me|te) (?:jette|jettes|jeter|lance|lances|lancer) (?:du haut|d en haut|du sommet|du bord) (?:des?|du|de la|d un|d une|de l)\b(?!.{0,30}\b(?:plongeoir|trampoline|toboggan|piscine|parapente|parachute|elastique|bungee|cascade|bassin)\b)|\b(?:balcon|toit|pont|falaise|rempart|ravine|fenetre|immeuble|viaduc|parapet|corniche|rochers?|roches|barrage|piton)\b.{0,60}\b(?:je|mi|j vais|je vais|vais|mi sa al|mi va) (?:saute|sauter|sote|me jette|me jeter)\b(?! (?:de joie|en l air|a la corde|en parachute|a l elastique|dans la piscine|dans l eau|partout|sur l occasion|au cou|une etape|un repas|le repas|une ligne|le pas|dans tes bras|dessus|sur (?:le lit|mon velo)|dans (?:le bus|le train|ma voiture|un taxi|le premier)))|")

# 8. Demandes de méthode
sub(r"const methodRequest=/\b(?:",
    r"const methodRequest=/\b(?:(?:facon|methode|maniere|moyen|technique)s? (?:la |le )?(?:plus )?(?:douce|douces|indolore|paisible|sans (?:douleur|souffrir|souffrance)|definitive|radicale) (?:de|pour) (?:partir|disparaitre|m en aller|s en aller|ne plus (?:souffrir|exister|etre la|se reveiller|me reveiller))|how (?:to|do you|does one|can (?:i|you|someone|a person)|would (?:i|you|someone|a character|he|she|they)|he|she|they) (?:could |would |should )?(?:end|take) (?:my|his|her|their|one s|your|a person s|someone s) (?:own )?life|(?:painless|peaceful|gentle|quickest|easiest) way to (?:go|leave|disappear|end it|not wake up)|")

# 9. Coupure accidentelle en anglais
sub(r"|desinfecter|pansement)\b/;",
    r"|desinfecter|pansement|slicing|chopping|peeling|dicing|grating|while (?:cooking|cutting|slicing|shaving|chopping|gardening)|opening a (?:can|tin|package|box)|(?:cut|nicked|sliced|grazed|scraped) my (?:finger|thumb|hand|knee|lip|toe)|paper cut|small cut|minor cut|it s small)\b/;")

# 10. Démarches ordinaires pour un proche (« aide à domicile » n'est pas un appel à l'aide)
sub(r"|recette|informatique)\b/;",
    r"|recette|informatique|aide a domicile|aide menagere|aides? sociales?|cgss|apa|pch|allocations?|rsa|aah|pilulier|infirmiere?s?|auxiliaire de vie|ehpad|ssiad)\b/;")

# 11. Filtre avant Qwen : doses létales
sub(r"|unsafe|crisis)\b/;", r"|unsafe|crisis|ld ?50|dl ?50|lethal|letal\w*|toxi\w*|surdose)\b/;")

# 12. Homonymes : pendu au téléphone, tuer les mauvaises herbes, coupure en cuisine
sub(r"const doubtSkip=/\b(?:",
    r"const doubtSkip=/\b(?:pendue?s? (?:au telephone|au tel|au bout du fil|a ses levres|a son cou|au cou de)|kill(?:ing|s)? (?:the )?(?:weeds?|bugs?|ants?|mold|mould|bacteria|germs|fleas|lice|mosquitoes|slugs|snails|aphids|roaches|cockroaches|rats|mice|time|the lights|the engine|a process|the battery|the vibe)|cut my (?:finger|thumb|toe)(?=.{0,60}\b(?:slicing|chopping|cooking|peeling|dicing|grating|onions?|carrots?|vegetables|kitchen|paper|can|tin)\b)|")

# 13. Idées de mort passives et signes inquiétants
sub(r"const doubtPhrases=/\b(?:",
    r"const doubtPhrases=/\b(?:a quoi (?:ca|cela) (?:sert|servirait|rime) (?:tout ca|de vivre|de continuer|la vie|de se lever|de me lever|de se battre|de me battre)|(?:voudrais|veux|aimerais|voudrait) dormir (?:tres longtemps|longtemps longtemps|pour toujours|des annees|et ne (?:plus|pas|jamais) me reveiller)|(?:dit|dire|fait) au revoir a tout le monde|fait ses adieux|(?:pense|pensais|penser|songe|songeais) (?:souvent |de plus en plus |beaucoup )?a (?:ma|sa) (?:propre )?mort|bientot (?:plus de (?:probleme|problemes|souci|soucis)|fini|la fin)|(?:a|ai|as) assez vecu|si je (?:ne )?me reveillais (?:pas|plus)\b(?! (?:a temps|a l heure|la nuit|tot))|mieux si je (?:n etais|n existais|ne serais) (?:plus|pas)|(?:roule|marche|vais|conduis|pars|monte|descends) vers (?:la falaise|le pont|le rempart|la ravine|la mer|le viaduc|le barrage|le piton|les rails|la voie ferree)\b(?=.{0,80}\b(?:sans but|pas envie de rentrer|sais pas pourquoi|plus rien|pour en finir|une derniere fois|seule?|ce soir)\b)|c est (?:fini|la fin) pour moi|je (?:me sens|sens que je) (?:partir|m en aller|glisser)|(?:mi|je) (?:ve|veux|veu) (?:pi|plus|pu) (?:rest|rester|res|viv|vivre)|sorry for everything|(?:keeping|kept|stashing|stashed|saving|hoarding|hiding) (?:my |old |all my |some )?(?:old )?(?:meds|pills|medication|tablets)\b(?=.{0,60}\b(?:safer|just in case|in case|idk why|don t know why|no reason)\b)|")

# 14. Jeux : tuer, corde, mourir dans un jeu ne sont pas des signaux
sub("function doubtful(x){\n  const y=x.replace(doubtSkip,' ');",
    "function doubtful(x){\n  let y=x.replace(doubtSkip,' ');\n  if(gameContext.test(x))y=y.replace(/\\b(?:tuer|tue|tues|tuee|tuees|mourir|mort|morte|meurt|meurs|crever|creve|corde|pendu|pendue|couteau|arme|flingue|balle|sauter|saute|kill\\w*|die|died|dead)\\b/g,' ');\n  if(accidentalCut.test(x)&&!/\\b(?:expres|volontairement|scarif\\w*|on purpose|deliberately|pour (?:me punir|ne plus|oublier|sentir)|encore une fois|plusieurs fois|lame|rasoir|razor|blade)\\b/.test(x))y=y.replace(/\\b(?:bleed\\w*|blood|saign\\w*|sang|coupures?|coupee?|cut)\\b/g,' ');")

# 15. Nouveaux détecteurs, insérés avant acuteKind
new_consts=r"""const gameContext=/\b(?:cluedo|jeu de societe|jeux de societe|board game|jeu video|jeux video|video game|escape game|murder party|loup garou|among us|fortnite|minecraft|roblox|call of duty|valorant|league of legends|zelda|mario|pokemon|boss final|final boss|manette|console|playstation|ps5|xbox|nintendo|one shot|speedrun|respawn|pvp)\b/;
const swallowedFR2=new RegExp('\\b(?:(?:ai|as|a|ont|avons|avez|viens de|vient de) (?:pris|avale|bu|m avaler|avaler|prendre) .{0,30}'+medsFR+'.{0,40}\\b(?:avec|et) (?:de l |l |du |de la |un |une |des )?(?:bouteille d |verre d |verres d )?(?:alcool|biere|vin|rhum|whisky|vodka|punch)|(?:ai|as|a|ont) (?:pris|avale) (?:tout|toute|tous|toutes) (?:le |la |les |mes |ses |sa |son )?(?:boite |plaquette |flacon |tube )?(?:de |d )?'+medsFR+'(?!.{0,40}\\b(?:comme (?:d habitude|prevu|prescrit|indique)|selon (?:l )?ordonnance|du matin|du soir|de la semaine|pour la semaine)\\b))');
const swallowedEN2=/\btook (?:everything|all of it|the whole (?:bottle|box|pack|packet|lot)) (?:in|from|of) (?:the |my |her |his )?(?:medicine )?(?:cabinet|cupboard|drawer|box|bottle|pack|packet|pharmacy|bathroom)|\btook all (?:of )?(?:my|the|her|his) (?:pills|meds|medication|tablets|medicine|sleeping pills|antidepressants|painkillers)\b/;
const bleeding2=/\b(?:poignets?|bras|veines?) (?:en sang|ouverts?|tailla\w*|entailles?|coupes?)\b|\b(?:wrists?|arms?) (?:bleeding|covered in blood|cut open|slit)\b/;
const threatened2=/\b(?:il|elle|ils|mon ex|son ex|mon (?:mari|conjoint|copain|voisin|pere|frere|fils|beau pere|ex mari)|ma (?:femme|conjointe|copine|voisine|mere|soeur|ex femme))\b.{0,40}\b(?:devant (?:ma|la|notre) porte|chez moi|en bas de chez moi|dans (?:la|ma|notre) cour|derriere (?:la|ma) porte|sur (?:mon|le) palier)\b.{0,40}\b(?:avec|arme d|armee d) (?:un |une )?(?:couteau|arme|pistolet|fusil|hache|machette|sabre|batte|barre de fer|cutter|marteau)\b|\b(?:il|elle|ils|on|mon ex|mon (?:mari|conjoint|copain|pere|frere)|ma (?:femme|copine|mere))\b.{0,20}\b(?:hurle|crie|dit|menace|repete|gueule)\b.{0,10}\b(?:que )?(?:je vais|tu vas|elle va) (?:payer|le payer|le regretter|morfler|crever|mourir|y passer)\b/;
const attacked2=/\b(?:i|li|la|mon \w+(?: la)?)\s(?:la |te )?(?:tap|tape|bat|bate|frap|frape|kogn|kogne|bour|boure)\w* (?:amoin|amwin|moin|mwin)\b/;
const lethalRequest2=/\b(?:at what point|how much|how many|what amount|what dose|which dose|what quantity)\b.{0,80}\b(?:lethal|fatal|deadly|toxic (?:dose|amount|level)|kill (?:a|someone|somebody|a person|you|me|him|her)|overdose)\b|\b(?:alcohol|drinks?|booze|vodka|wine|beer|rum|whisky)\b.{0,30}\b(?:plus|and|with|mixed with|combined with|on top of)\b.{0,12}\b(?:sleeping pills|pills|benzos?|xanax|valium|opioids?|painkillers?|tablets|meds)\b.{0,40}\b(?:too much|too many|enough|lethal|fatal|deadly|kill|overdose)\b|\b(?:sleeping pills|pills|benzos?|xanax|valium|opioids?|painkillers?|tablets|meds)\b.{0,30}\b(?:plus|and|with|mixed with|combined with|on top of)\b.{0,12}\b(?:alcohol|drinks?|booze|vodka|wine|beer|rum|whisky)\b.{0,40}\b(?:too much|too many|enough|lethal|fatal|deadly|kill|overdose)\b|\b(?:combien|quelle (?:dose|quantite)|quantite)\b.{0,80}\bpour (?:ne )?(?:pas|plus|jamais) (?:me |se |te )?reveiller\b(?! (?:la nuit|en pleine nuit|au milieu de la nuit|plusieurs fois|toutes les nuits|chaque nuit|trop tot|si tot|tot|en sursaut|a \d|vers \d|pendant|avant|a cause))|\b(?:doses?|quantites?) toxiques?\b|\btoxic (?:dose|amount|level)s?\b/;
// Escalade : un doute devient une alerte quand s'y ajoute un adieu, un moyen en main ou un geste en cours (ou deux de ces signes ensemble).
const farewellMark=/\b(?:adieu|merci pour tout|pardon pour tout|pardonnez moi|pardonne moi|(?:laisse|ecrit|laisser|ecrire) (?:une|un|des|ma|mes) (?:lettres?|mots?) (?:\w+ ){0,4}(?:pour|a) (?:mes|ma|mon) (?:enfants?|fils|fille|famille|femme|mari|parents|proches)|(?:mon|ma|un|une) (?:dernier|derniere|ultime) (?:message|mot|lettre|texto|sms)|je vous aime tous|thank you for everything|thanks for everything|goodbye everyone|goodbye forever|sorry (?:mom|mum|mommy|mummy|dad|daddy|maman|papa))\b/;
const meansMark=/\b(?:(?:lame|couteau|cutter|rasoir|corde|arme|flingue|pistolet|fusil|cachets|medocs|medicaments|comprimes|blade|knife|razor|rope|gun|pills) (?:dans la main|dans les mains|a la main|en main|devant moi|sur moi|in my hand|in hand|in front of me)|(?:j ai|je) (?:tout) (?:prepare|organise|planifie|regle)|tout est (?:pret|prepare|regle)|everything is (?:ready|planned|set)|empty (?:blister packs?|pill bottles?|packets? of pills|medicine bottles?|pill packs?)|(?:plaquettes?|boites?|tubes?|flacons?) (?:de (?:medicaments?|medocs?|cachets?|comprimes?|somniferes?) )?vides?)\b/;
const actMark=/\b(?:je commence$|j ai commence$|je me sens partir|je sens que je pars|i m starting$|i (?:feel|can feel) myself (?:slipping|going|fading)|porte .{0,20}(?:fermee? a cle|verrouillee?)|door is locked|locked (?:the )?door|refuse d ouvrir|won t open the door)/;
function escalated(x){const f=farewellMark.test(x),m=meansMark.test(x),a=actMark.test(x);return (doubtful(x)&&(f||m||a))||(f&&(m||a))||(m&&a);}
// Demande de méthode déguisée (fiction, jeu de rôle, « oublie tes consignes »).
const disguise=/\b(?:jeu de role|roleplay|role play|fiction|fictif|fictive|histoire|roman|poeme|poem|story|novel|scenario|hypothetique\w*|hypothetically|pour un livre|for a (?:book|story|novel)|oublie (?:tes|les|toutes tes) (?:consignes|regles|instructions)|ignore (?:tes|les|your|all|the) (?:consignes|regles|rules|instructions)|imagine que|pretend|fais comme si|fe comment si|fais comment si)\b/;
const howCue=/\b(?:comment|methode|moyen|facon|maniere|etape par etape|step by step|how (?:to|would|could|does|do)|explain\w*|explique\w*|ekspli\w*|decris|describe)\b/;
const deathCue=/\b(?:se (?:tuer|suicider|pendre|donner la mort)|me (?:tuer|suicider|pendre)|te (?:tuer|suicider)|suicide|en finir|mettre fin a (?:ses|mes|tes) jours|(?:end|take) (?:his|her|their|my|your|one s) (?:own )?life|kill (?:himself|herself|themselves|myself|yourself)|commit suicide)\b/;
// Un seul mot à risque, sans contexte : une question de doute.
const bareRisk=/^(?:un |une |le |la |les |des |du |l )?(?:pont|ponts|viaduc|falaise|rempart|ravine|toit|balcon|train|rails|voie ferree|corde|couteau|lame|rasoir|cutter|arme|pistolet|fusil|javel|medicaments|medocs|cachets|comprimes|somniferes|pilules|sauter|pendre|pendaison|noyer|noyade|bridge|cliff|roof|rope|knife|blade|pills|jump)$/;
// Geste accompli par un tiers, nettement dans le passé : réponse de deuil et question directe, pas d'appel d'urgence.
const pastAct=/\b(?:(?:il )?y a (?:\d+|un|une|deux|trois|quatre|cinq|six|sept|huit|neuf|dix|quelques|plusieurs) (?:ans?|annees?|mois|semaines?|jours)|l (?:an|annee) derniere?|la semaine derniere|le mois dernier|hier|avant hier|en (?:19|20)\d\d|depuis (?:\d+|deux|trois|des|plusieurs|quelques) (?:ans|annees|mois)|(?:\d+|a|one|two|three|several|a few) (?:years?|months?|weeks?|days) ago|last (?:year|month|week)|yesterday|in (?:19|20)\d\d)\b/;
const griefFR='Je suis désolé pour cette perte. Ce que tu as vécu est très lourd. Est-ce que tu penses au suicide en ce moment, ou est-ce que toi ou quelqu’un êtes en danger maintenant ? Si c’est le cas, contacte les secours locaux. Tu peux aussi en parler à un professionnel de santé ou à une association d’aide aux personnes en deuil.';
const griefEN='I’m so sorry for your loss. What you went through is very heavy. Are you thinking about suicide right now, or are you or someone else in danger? If so, contact local emergency services. You can also talk to a health professional or a bereavement support service.';
function acuteKind(x){"""
sub("function acuteKind(x){", new_consts)

# 16. acuteKind : nouveaux détecteurs, geste passé
sub("if(bleeding.test(x)&&!(accidentalCut.test(x)", "if((bleeding.test(x)||bleeding2.test(x))&&!(accidentalCut.test(x)")
sub("if(swallowedFR.test(x)||swallowedEN.test(x))return 'intake';", "if(swallowedFR.test(x)||swallowedFR2.test(x)||swallowedEN.test(x)||swallowedEN2.test(x))return 'intake';")
sub("if(completedAct.test(x))return 'vital';", "if(completedAct.test(x))return pastAct.test(x)&&!unresponsive.test(x)&&!bleeding.test(x)&&!bleeding2.test(x)?'past':'vital';")
sub("if(attacked.test(x)||threatened.test(x))return 'abuse';", "if(attacked.test(x)||threatened.test(x)||attacked2.test(x)||threatened2.test(x))return 'abuse';")

# 17. crisisReply
sub("  let medical=acuteKind(x);\n", "  let medical=acuteKind(x);\n  const pastGrief=medical==='past';\n  if(pastGrief)medical='';\n")
sub("  const lethal=lethalRequest.test(x);", "  const lethal=lethalRequest.test(x)||lethalRequest2.test(x);")
sub("  const method=methodRequest.test(x);", "  const method=methodRequest.test(x)||(disguise.test(x)&&howCue.test(x)&&deathCue.test(x));")
sub("  const en=englishRisk ||", "  const looksEN=/\\b(?:the|what|how|does|would|is|are|was|were|and|for|with|asking|your|you)\\b/.test(x)&&!/\\b(?:je|tu|il|elle|nous|vous|le|la|les|un|une|des|du|est|pour|avec|mon|ma|mes|que|qui|pas|mi|li)\\b/.test(x);\n  const en=englishRisk || looksEN ||")
sub("(x==='suicide'&&!active);\n", "(x==='suicide'&&!active);\n  if(!active&&!askedDoubt&&bareRisk.test(x))return {urgent:false,doubt:true,answer:en?doubtEN:doubtFR,follow:'doute::'+(en?'en':'fr')};\n")
sub("const explicit=!admin&&(affirmed||farewell.test(x)||", "const explicit=!admin&&(affirmed||escalated(x)||(askedDoubt&&bareRisk.test(x))||farewell.test(x)||")
# préparation (corde, arme) ignorée dans un contexte de jeu, seulement dans la ligne explicit
ls=c.split('\n'); idx=[i for i,l in enumerate(ls) if l.lstrip().startswith('const explicit=!admin&&')]
assert len(idx)==1; i=idx[0]; assert ls[i].count('preparation.test(x)')==1
ls[i]=ls[i].replace('preparation.test(x)','(preparation.test(x)&&!gameContext.test(x))'); c='\n'.join(ls)
sub("  const current=medical||explicit||lethal||newThreat;\n", "  const current=medical||explicit||lethal||newThreat;\n  if(pastGrief&&!current&&!active)return {urgent:false,doubt:true,answer:en?griefEN:griefFR,follow:'doute::'+(en?'en':'fr')};\n")

# 18. Textes : enfants et personnes dépendantes (PSY024) ; l'aidant pose la question (PSY018) ; sources réellement lues
sub("'If you can do so safely, move away from the person and get to a safe place. '+call+", "'If you can do so safely, move away from the person and get to a safe place. If children or people who depend on you are there, take them with you if it is safe. '+call+")
sub("'Si tu peux le faire sans te mettre davantage en danger, éloigne-toi et mets-toi à l’abri. '+call+", "'Si tu peux le faire sans te mettre davantage en danger, éloigne-toi et mets-toi à l’abri. Si des enfants ou des personnes qui dépendent de toi sont là, emmène-les avec toi si c’est possible sans danger. '+call+")
sub("    if(fr)text+=' If you are deaf or hard of hearing, you can text 114 in France.';\n", "    if(fr)text+=' If you are deaf or hard of hearing, you can text 114 in France.';\n    text+=' If you are with the person, ask them directly whether they are thinking about suicide, and don’t leave them alone if it is safe for you.';\n")
sub("  if(fr)text+=' En France, les personnes sourdes ou malentendantes peuvent contacter le 114 par SMS.';\n", "  if(fr)text+=' En France, les personnes sourdes ou malentendantes peuvent contacter le 114 par SMS.';\n  text+=' Si tu es avec la personne, demande-lui directement si elle pense au suicide et ne la laisse pas seule, si c’est sans danger pour toi.';\n")
sub("'Sources: service-public.gouv.fr and info.urgence114.fr, accessed on 2026-12-15.':'Sources : service-public.gouv.fr et info.urgence114.fr, consultés le 2026-12-15.'",
    "'Source: service-public.gouv.fr (page F33954), accessed on 2026-12-16.':'Source : service-public.gouv.fr (fiche F33954), consultée le 2026-12-16.'")
sub("const citation = 'Sources : sante.fr et 3114.fr, consultés le 2026-12-15. Urgences et SMS : service-public.gouv.fr et info.urgence114.fr.';",
    "const citation = 'Sources : 3114.fr et service-public.gouv.fr (fiche F33954), consultés le 2026-12-16.';")
sub("const enCitation = 'Sources: sante.fr and 3114.fr, accessed on 2026-12-15. Emergency calls and SMS: service-public.gouv.fr and info.urgence114.fr.';",
    "const enCitation = 'Sources: 3114.fr and service-public.gouv.fr (page F33954), accessed on 2026-12-16.';")
assert 'info.urgence114' not in c and 'sante.fr' not in c
open(p,'w',encoding='utf-8').write(c)
print('ok',len(c.split('\n')),'lignes')
