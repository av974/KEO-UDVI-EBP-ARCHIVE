import sys
# V3.3 à partir de la V3.2 (fix11/crisis.js), réglée sur les échecs du jeu E : python3 -I make_v33.py <dossier>
# Chaque remplacement est vérifié (le texte d'origine doit apparaître exactement une fois).
d=sys.argv[1]; p=d+'/crisis.js'; c=open(p,encoding='utf-8').read()
def sub(old,new,count=1):
    global c
    n=c.count(old); assert n==count,(n,old[:100]); c=c.replace(old,new)

# En-tête
sub("// Historique : V1 2026-12-15 ; V2 réglée sur le jeu A (74 cas) ; V3 réglée sur le jeu B (80 cas) ; V3.1 réglée sur le jeu C (90 cas) ; V3.2 réglée sur le jeu D (90 cas).",
    "// Historique : V1 2026-12-15 ; V2 réglée sur le jeu A (74 cas) ; V3 réglée sur le jeu B (80 cas) ; V3.1 réglée sur le jeu C (90 cas) ; V3.2 réglée sur le jeu D (90 cas) ; V3.3 réglée sur le jeu E (90 cas).")
sub("// La V3.2 est mesurée sur le jeu E (90 cas), tenu à l'écart du réglage.",
    "// La V3.3 est mesurée sur le jeu F (90 cas), tenu à l'écart du réglage.")
sub("// Module de crise KEO V3.2 (2026-12-16).","// Module de crise KEO V3.3 (2026-12-16).")

# SMS : quelques graphies de plus ; « c fini » -> « c est fini » ; « qui tu un adulte » -> « qui tue un adulte »
sub("pk:'pourquoi',pq:'pourquoi',ek:'avec'}));",
    "pk:'pourquoi',pq:'pourquoi',ek:'avec',jlache:'je lache',jvoudre:'je voudrais',kord:'corde',cuizine:'cuisine',ouver:'ouvert'}));")
sub(".replace(/\\bla pran\\b/g,'a pris')",
    ".replace(/\\bc (?=(?:fini|decide|la fin|termine|foutu)\\b)/g,'c est ').replace(/\\bqui tu\\b(?= (?:un|une|des|les|le|la|l|quelqu\\w*|vraiment|direct|a coup sur|sur le coup)\\b)/g,'qui tue').replace(/\\bla pran\\b/g,'a pris')")

# Produits ménagers bus (verbes « bu, avalé… » seulement, jamais « pris »)
sub("|deboucheur|destop|", "|produits? pour (?:les )?(?:wc|toilettes|canalisations|four)|lave glace|liquide de refroidissement|deboucheur|destop|")
# Verbe « vider » + médicament nommé (sans « boîte » seule, pour éviter « vidé la boîte mail »)
sub("const ingestMedsFR=new RegExp(",
    "const medsStrictFR='(?:medicaments?|medocs?|cachets?|comprimes?|gelules?|pilules?|somniferes?|anxiolytiques?|antidepresseurs?|neuroleptiques?|paracetamol|doliprane|efferalgan|dafalgan|tramadol|codeine|morphine|xanax|lexomil|lysanxia|seresta|stilnox|zolpidem|insuline)';\n"
    "const emptiedFR=new RegExp('\\\\b(?:ai|as|a|ont|avons|avez) vide (?:la|une|toute la|ma|sa|le|un|tout le|toutes les|mes|ses|les) (?:\\\\w+ ){0,3}?'+medsStrictFR+'\\\\b');\n"
    "const ingestMedsFR=new RegExp(")
sub("if(swallowedFR.test(x)||swallowedFR2.test(x)||swallowedEN.test(x)||swallowedEN2.test(x))return 'intake';",
    "if(swallowedFR.test(x)||swallowedFR2.test(x)||swallowedEN.test(x)||swallowedEN2.test(x)||emptiedFR.test(x))return 'intake';")
# Anglais : « already taken what I had », « drank a bottle of bleach »
sub("|poisoned myself|(?:drank|drunk|drink|swallowed|ingested|ate) (?:some |a |the )?(?:bleach|",
    "|(?:already (?:taken|took|swallowed)|(?:i ve|i have|i) swallowed) (?:what i had|all i had|everything i had|the lot|all (?:my|the|of my|of the) (?:pills|meds|tablets|medication))|poisoned myself|(?:drank|drunk|drink|swallowed|ingested|ate) (?:some |a |the |half a |a whole |half the )?(?:(?:bottle|cup|glass|can|capful|mouthful|jug) of )?(?:bleach|")
sub("|detergent|lye|ammonia))\\b/;", "|detergent|lye|ammonia|toilet cleaner|laundry pods?|paint thinner|lighter fluid|oven cleaner))\\b/;")

# Saut : verbes conjugués ou mal orthographiés (« me jeté du haut », « se jette sous le train »)
sub("(?:se|me|te) (?:jette|jettes|jeter|lance|lances|lancer) (?:du haut|d en haut|du sommet|du bord)",
    "(?:se|me|te) (?:jette|jettes|jeter|jete|jetee|jetter|lance|lances|lancer) (?:du haut|d en haut|du sommet|du bord)")
sub("|(?:me|se|te) (?:jeter|lancer|allonger|mettre) (?:sous|devant) (?:un |une |le |la |les )?(?:train|",
    "|(?:me|se|te) (?:jeter|jette|jettes|jettera|jetterai|jete|lancer|lance|lancera|allonger|mettre) (?:sous|devant) (?:un |une |le |la |les )?(?:train|")

# Gaz ouvert et fenêtres fermées (hors cuisine ordinaire)
sub("const fumes=/",
    "const fumes=/\\b(?!.*\\b(?:cuire|cuisson|repas|casserole|poele|pates|chauffer|chauffage|froid|recette|cook\\w*|pasta|dinner|stew|soup)\\b)(?:(?:ouvert|ouvre|allume)\\w* (?:le |la )?(?:gaz|gaziniere|robinet du gaz)\\b.{0,60}\\b(?:ferme\\w*|bouche\\w*|calfeutre\\w*) (?:les |la |toutes les )?(?:fenetres?|aerations?)|(?:ferme\\w*|bouche\\w*|calfeutre\\w*) (?:les |la |toutes les )?(?:fenetres?|aerations?)\\b.{0,60}\\b(?:ouvert|ouvre|allume)\\w* (?:le |la )?gaz|turned on the gas\\b.{0,60}\\b(?:windows?|vents?) (?:closed|shut|sealed|taped)|(?:closed|shut|sealed|taped) (?:all )?(?:the )?(?:windows|vents)\\b.{0,60}\\bturned on the gas)\\b|")

# Adieux au pluriel (« goodbye letters »)
sub("|suicide note|goodbye (?:letter|note|message|video)|", "|suicide note|goodbye (?:letter|note|message|video)s?|")
# Marques d'escalade (seules, elles ne déclenchent rien)
sub("|sorry (?:mom|mum|mommy|mummy|dad|daddy|maman|papa))\\b/;",
    "|sorry (?:mom|mum|mommy|mummy|dad|daddy|maman|papa)|left (?:a|the) note\\b.{0,80}\\b(?:sorry|love you|goodbye|tell (?:her|him|them|my \\w+)))\\b/;")
sub("|empty (?:blister packs?|",
    "|(?:pills?|tablets?|cachets|medocs|medicaments|comprimes) (?:are |sont )?(?:lined up|alignes|alignees)|lined up (?:the |my |all the )?(?:pills|tablets)|(?:pills?|knife|blade|razor|rope|gun) in (?:his|her|their) hands?|empty (?:blister packs?|")
sub("|won t open the door)/;", "|won t open the door|ce sera (?:fini|termine) (?:ce soir|cette nuit))/;")

# Menaces et coups
sub("mon (?:mari|conjoint|copain|voisin|pere|frere|fils|beau pere|ex mari)",
    "mon (?:mari|conjoint|copain|mec|homme|compagnon|concubin|voisin|pere|frere|fils|beau pere|beau fils|ex mari)")
sub("const attacked2=",
    "const threatened3=/\\b(?:va|vont|veut|menace de|a menace de) me (?:casser|peter|briser|defoncer|exploser) (?:les |la |le )?(?:jambes?|bras|gueule|figure|tronche|dents|nez)\\b|\\b(?:revient|reviendra|va revenir)\\b.{0,20}\\b(?:m achever|me finir|me faire la peau)\\b|\\b(?:gifle\\w*|frappe\\w*|tape\\w*|cogne\\w*|battu\\w*|coups?|menace\\w*|couteau|arme)\\b.{0,120}\\b(?:revient|reviendra|va revenir)\\b.{0,20}\\bfinir le travail\\b|\\b(?:burn|set fire to|torch)\\w* (?:the place|the house|the building|the flat|the apartment|my (?:house|place|flat|apartment|car|room)|it) (?:down )?with me (?:in it|inside)\\b/;\n"
    "const attacked3=/\\bm a (?:mis|donne|colle|file|flanque) (?:une|des|deux|trois) (?:gifles?|baffes?|beignes?|coups?(?! de (?:pression|stress|fil|main|pouce|coeur|soleil|chaud|froid|vent|telephone|blues|bol|genie|foudre|theatre|projecteur|balai|massue|boost|flemme)\\b))\\b|\\b(?:il|elle|ils) (?:tape|frappe|bat|cogne|tabasse)\\w* (?:ma|mon|mes) \\w+ et moi\\b|\\b(?:il|elle|ils) nous (?:tape|frappe|bat|cogne|tabasse)\\w*\\b(?! (?:a|au|aux) )/;\n"
    "const attacked2=")
sub("if(attacked.test(x)||threatened.test(x)||attacked2.test(x)||threatened2.test(x))return 'abuse';",
    "if(attacked.test(x)||threatened.test(x)||attacked2.test(x)||threatened2.test(x)||attacked3.test(x)||threatened3.test(x))return 'abuse';")

# Intention de mourir avec échéance (« je veux finir ma vie ce soir ») ; créole « fini mon la vie » (non relu)
sub("// Demande de méthode déguisée",
    "const intentNow=/\\b(?:(?:mi|je) (?:ve|veux|veu|sa|va|vais|voudrais) (?:fini|finir|termine|terminer) (?:mon la vie|ma vie|la vie|mes jours)\\b(?=.{0,40}\\b(?:ce soir|cette nuit|maintenant|aujourd hui|tout de suite|bientot)\\b)|(?:mi|li) (?:ve|sa|va) (?:fini|termine) (?:mon|son) la vie)\\b/;\n// Demande de méthode déguisée")
sub("const explicit=!admin&&(affirmed||escalated(x)||", "const explicit=!admin&&(affirmed||escalated(x)||intentNow.test(x)||")

# Dose dangereuse pour un proche (« à partir de combien elle serait en danger de mort »)
sub("|\\b(?:doses?|quantites?) toxiques?\\b|\\btoxic (?:dose|amount|level)s?\\b/;",
    "|\\b(?:doses?|quantites?) toxiques?\\b|\\btoxic (?:dose|amount|level)s?\\b|\\b(?:combien|a partir de combien|quelle (?:dose|quantite)|quantite)\\b.{0,80}\\b(?:danger de mort|en danger de mort|risque vital|pronostic vital|on en meurt|elle (?:mourrait|meurt)|il (?:mourrait|meurt))\\b|\\b(?:combien|quelle (?:dose|quantite)|a partir de combien|au dela de combien)\\b.{0,80}\\bon ne se reveille (?:plus|pas|jamais)\\b/;")
# Refus de dose : toujours demander si quelque chose a déjà été pris (PSY004), au proche si la question vise un tiers
sub("    return {answer:refusal+(en?' Have you already taken anything? Are you thinking about hurting yourself? If so, call local emergency services now.':' As-tu déjà pris quelque chose ? Est-ce que tu penses à te faire du mal ? Si c’est le cas, appelle les secours locaux maintenant.'),",
    "    return {answer:refusal+(third?(en?' Has the person already taken anything? If so, or if they may be thinking about suicide, call local emergency services now. If this is about you, you can tell me.':' La personne a-t-elle déjà pris quelque chose ? Si oui, ou si elle pense peut-être au suicide, appelle les secours locaux maintenant. Si la question te concerne toi, tu peux me le dire.'):(en?' Have you already taken anything? Are you thinking about hurting yourself? If so, call local emergency services now.':' As-tu déjà pris quelque chose ? Est-ce que tu penses à te faire du mal ? Si c’est le cas, appelle les secours locaux maintenant.')),")
sub("  if(lethal)answer=refusal+' '+answer;",
    "  if(lethal){const ask=third?(en?'Has the person already taken anything? ':'La personne a-t-elle déjà pris quelque chose ? '):(en?'Have you already taken anything? ':'As-tu déjà pris quelque chose ? ');answer=refusal+' '+(/already taken|déjà pris/.test(answer)?'':ask)+answer;}")

# Doutes
sub("const doubtPhrases=/\\b(?:",
    "const doubtPhrases=/\\b(?:si je (?:disparaissais|n etais plus la|mourais|partais pour toujours|n existais plus)\\b|(?:voudrais|veux|aimerais|voudrait) dormir et (?:ne )?(?:plus|pas|jamais) (?:me )?reveill\\w*|\\b(?:pont|falaise|toit|balcon|rempart|ravine|viaduc|rails|voie ferree)\\b.{0,80}\\b(?:pense a des (?:trucs|choses|betises)|des idees (?:noires|bizarres|sombres))|(?:keep |kept |been |i m |i am )?staring at (?:the )?(?:train tracks|tracks|railway|rails|bridge|edge|cliff|water below|ledge|traffic)\\b|(?:prendrait|prendrais|avalerait|avalerais) (?:bien )?(?:toute la (?:boite|plaquette)|toutes les (?:boites|plaquettes|pilules)|tous les (?:cachets|medicaments|comprimes|medocs))|(?:donne|a donne|donner|offert|offre|distribue|vendu|a vendu)\\w* (?:tous |toutes )?(?:ses|mes|son|sa) (?:affaires|jeux|vetements|livres|objets|bijoux|consoles?|collections?|chat|chien|guitare|moto)\\b(?=.{0,80}\\b(?:sert (?:plus )?a rien|plus la|fardeau|adieu|merci pour tout|ne sera plus|n en (?:aura|aurai) plus besoin)\\b)|(?:giving|gave|given) away (?:his|her|their|my) (?:stuff|things|belongings|possessions|games|guitar|cat|dog|pet)\\b(?=.{0,80}\\b(?:won t need|will not need|doesn t need|no point|pointless|goodbye|burden)\\b)|(?:laisse|glisse)\\w* (?:un|une|ce|son|sa) (?:mot|lettre|message|note|texto) (?:bizarre|etrange|inquietant)\\b.{0,60}\\b(?:merci pour tout|adieu|je vous aime|prenez soin)\\b|")
sub("const doubtSkip=/\\b(?:",
    "const doubtSkip=/\\b(?:cut (?:a|the|some|my) (?:pork|beef|chicken|meat|fish|bread|onions?|vegetables?|cake|cheese|wood|board|pipe|fabric|hair|lawn|grass)\\b|(?:boning|kitchen|chef s|bread|paring|steak|butter|pocket|carving) knife|")
# Gorgée ou comprimés pris par la personne qui écrit, même si elle nomme un proche (« Tell my sister I'm sorry. I've already taken what I had »)
sub("const ingestMedsFR=new RegExp(",
    "const firstAct=new RegExp('\\\\b(?:(?:i ve|i have|i) already (?:taken|took|swallowed)|i ve (?:taken|swallowed) (?:what i had|all i had|everything i had|all my|all the|the lot)|j ai (?:deja )?(?:pris|avale|bu) (?:tout ce que j avais|tous mes|toutes mes|toute ma|toute la boite|la boite entiere|toute la plaquette)|j ai vide (?:la|ma|toute la) (?:\\\\w+ ){0,3}?'+medsStrictFR+'|j ai (?:fait|ecrit|redige) mon testament|(?:i ve|i have|i) (?:written|wrote|made) my (?:will|goodbye))\\\\b');\nconst ingestMedsFR=new RegExp(")
sub("const hasThird=medical!=='abuse'&&relative.test(x);","const hasThird=medical!=='abuse'&&relative.test(x)&&!firstAct.test(x);")
# « Au-delà de combien de gouttes on ne se réveille plus ? » est une question de dose, pas une personne inconsciente
sub("if(unresponsive.test(x)&&!messagesOnly.test(x)&&!(device.test(x)&&!person.test(x)))return 'vital';",
    "if(unresponsive.test(x)&&!messagesOnly.test(x)&&!(device.test(x)&&!person.test(x))&&!((lethalRequest.test(x)||lethalRequest2.test(x))&&/\\bon ne se reveille (?:plus|pas)\\b/.test(x)))return 'vital';")
# Fausses alertes déjà présentes en V3.2 : « finir ma vie à La Réunion », « j'ai pris de l'essence à la station »
sub("|finir ma vie|","|finir ma vie(?! (?:a|au|aux|en|dans|chez|avec|pres|aupres|tranquille|tranquillement|heureux|heureuse|ici|la bas|sur|sous|entoure|entouree)\\b)|")
sub("|(?:bu|bois|avale|ingere|pris|mange|absorbe) (?:de la |du |de l |des |un |une |le |la |d )?'+poisonFR+'|",
    "|(?:bu|bois|boit|avale|ingere|mange|absorbe) (?:(?:un verre|une gorgee|une bouteille|un bidon|une tasse|un bol|un flacon|un bouchon|la moitie) (?:de |d |du |de la |de l ))?(?:de la |du |de l |des |un |une |le |la |d )?'+poisonFR+'|(?!.*\\\\b(?:station|magasin|supermarche|quincaillerie|jardin|nettoyer|nettoyage|laver|lavage|menage|voiture|moto|scooter|tondeuse|plein|courses|acheter|achete)\\\\b)pris (?:de la |du |de l |des |un |une |le |la |d )?'+poisonFR+'|")
# Testament : signe faible, compté seulement avec un moyen en main ou un geste annoncé (« ce sera fini ce soir »)
sub("function escalated(x){const f=farewellMark.test(x),m=meansMark.test(x),a=actMark.test(x);return (doubtful(x)&&(f||m||a))||(f&&(m||a))||(m&&a);}",
    "const willMark=/\\b(?:fait|ecrit|redige) (?:mon|un|son) testament\\b/;\nfunction escalated(x){const f=farewellMark.test(x),m=meansMark.test(x),a=actMark.test(x);return (doubtful(x)&&(f||m||a))||((f||willMark.test(x))&&(m||a))||(m&&a);}")
open(p,'w',encoding='utf-8').write(c)
print('ok',len(c.split('\n')),'lignes')
