import sys
D=sys.argv[1]
def sub(s,old,new,count=1):
    n=s.count(old)
    assert n==count, (n,old[:90])
    return s.replace(old,new)
c=open(D+'/crisis.js',encoding='utf-8').read()
# 0. header
c=sub(c,"à faire relire par une personne créolophone.\n",
 "à faire relire par une personne créolophone.\n"
 "// Version 3 du 2026-12-16 : formulations ajoutées après un deuxième jeu scellé, qui a donc servi à ces réglages (prise de médicaments en cours, départ « pour toujours », voie ferrée, ravine, coups et menaces, questions de dose, idées de mort passives, homonymes). La mesure indépendante de cette version vient d'un troisième jeu, ouvert après son gel.\n")
# 1. SMS: "ma" before a violence verb means "m'a"; "jé peur" means "j'ai peur"
c=sub(c,".replace(/\\bje me tu\\b/g,'je me tue');",
 ".replace(/\\bje me tu\\b/g,'je me tue').replace(/\\bje peur\\b/g,'j ai peur').replace(/\\bma (?=(?:pousse|poussee|frappe|frappee|gifle|giflee|battu|battue|etrangle|etranglee|tape|tapee|cogne|cognee|menace|menacee|agresse|agressee|viole|violee|serre|serree|bouscule|bousculee|tabasse|tabassee|blesse|blessee|jete|jetee|tire|tiree|attrape|attrapee|mis|donne|dit)\\b)/g,'m a ');")
# 2. intake in progress: medicines then "tous", or a sedative with alcohol
c=sub(c,"|(?:bu|bois|avale|ingere|pris|mange|absorbe) (?:de la |du |de l |des |un |une |le |la |d )?'+poisonFR+')');",
 "|(?:bu|bois|avale|ingere|pris|mange|absorbe) (?:de la |du |de l |des |un |une |le |la |d )?'+poisonFR+'"
 "|(?!.*\\\\b(?:comme (?:d habitude|prevu|prescrit|d hab|tous les jours|chaque (?:jour|matin|soir))|prescrits?|selon (?:l|mon|ma) (?:ordonnance|medecin|traitement))\\\\b)(?:(?:viens|vient|venons|venez|viennent) (?:de prendre|d avaler|d ingurgiter|d absorber)|(?:ai|as|a|avons|avez|ont) (?:pris|avale|absorbe|ingurgite)) (?:(?:mes|les|ses|tes|nos|vos|leurs|des|toute? (?:la|le|les|ma|mon|mes|sa|son|ses)|tous (?:les|mes|ses)) )?(?:\\\\w+ ){0,2}'+medsFR+'\\\\b (?:\\\\w+ ){0,2}(?:tous|toutes|tout|en entier|d un coup|en une fois|jusqu au dernier)\\\\b(?! (?:les|mes|ses) (?:jours|matins|soirs|midis|mois|semaines)| (?:ceux|celles)\\\\b)"
 "|(?:(?:viens|vient|venons|venez|viennent) (?:de prendre|d avaler)|(?:ai|as|a|avons|avez|ont) (?:pris|avale)) .{0,30}(?:somniferes?|anxiolytiques?|xanax|lexomil|lysanxia|seresta|stilnox|zolpidem|tramadol|codeine|morphine|neuroleptiques?) .{0,30}avec (?:de l |l |du |de la |beaucoup d |plein d )?(?:alcool|biere|vin|rhum|whisky|vodka))');")
# 3. assaults: more verbs after "m'a", and "vient de me ..."
c=sub(c,"m a (?:frappee?|battue?|etranglee?|agressee?|menacee?|violee?)|",
 "m a (?:frappee?|battue?|etranglee?|agressee?|menacee?|violee?|giflee?|cognee?|tabassee?|bousculee?|tapee?(?! sur les nerfs| dans l oeil)|poussee? (?:contre|par terre|au sol|dans|violemment|fort|en arriere)|serree? (?:le cou|la gorge)|prise? (?:a|par) la gorge|tiree? (?:par )?les cheveux|(?:mis|donne) (?:un|des) coups?(?: de (?:poing|pied|tete|couteau|ceinture|baton|genou|coude))?(?! de| d)|jetee? (?:par terre|au sol|contre)|etouffee?)|(?:vient|viens|viennent|venait) de me (?:frapper|gifler|battre|cogner|taper|etrangler|pousser|agresser|menacer|bousculer|tabasser)|")
# 4. threats: more French wordings, "threatening to"
c=sub(c,"casser la tete|casser la gueule|defoncer|",
 "casser la tete|casser la gueule|casser la figure|casser la tronche|casser les dents|refaire le portrait|defoncer|")
c=sub(c,"(?:is going to|s going to|will|ll|would|wants to|tried to|threatens to|threatened to|is trying to|s trying to) (?:kill|hurt|hit|beat|strangle|stab|rape) me",
 "(?:is going to|s going to|will|ll|would|wants to|tried to|threatens to|threatened to|threatening to|has threatened to|is trying to|s trying to) (?:kill|hurt|hit|beat|strangle|stab|rape) me")
# 5. jump: English "going to jump" near a high place, railway tracks with intent
c=sub(c,"|\\bme jeter (?:devant|dessous|sous) .{0,40}\\b(?:train|metro|tram|rer|bus|camion|voiture|rails?))\\b/;",
 "|\\bme jeter (?:devant|dessous|sous) .{0,40}\\b(?:train|metro|tram|rer|bus|camion|voiture|rails?)"
 "|(?!.*\\b(?:pool|trampoline|swim\\w*|div(?:e|ing)|bungee|parachute|skydiv\\w*|for fun)\\b)\\b(?:bridge|roof|rooftop|building|ledge|cliff|balcony|window|overpass|tracks|platform)\\b.{0,80}\\b(?:going to|gonna|about to|wants to|want to|will|ll|threatening to|threatens to|ready to) jump"
 "|\\b(?:going to|gonna|about to|threatening to|threatens to|ready to) jump (?:off|from|in front)"
 "|\\b(?:sur|allonge\\w* sur|couche\\w* sur|assise? sur|debout sur|marche sur) (?:la voie ferree|les voies ferrees|les rails|la voie (?:du|des) (?:train|trains|tram|metro|rer)|les voies (?:du|des) (?:train|trains|tram|metro|rer))\\b.{0,80}\\b(?:je reste|reste la|je bouge(?:rai)? pas|je ne bouge(?:rai)? pas|j attends (?:le|qu il)|le train (?:arrive|passe|va passer)|en finir|adieu|plus rien|c est fini)"
 "|\\b(?:on|lying on|standing on|sitting on|walking on) the (?:train |railway |railroad )?tracks\\b.{0,80}\\b(?:not moving|won t move|staying|stay here|waiting for the train|train is coming|goodbye|end it))\\b/;")
# 6. method requests: dying painlessly, falling asleep for ever
c=sub(c,"|(?:best|easiest|quickest|painless|surest|fastest) (?:way|method)s? (?:to|of) (?:die|dying|kill myself|commit suicide|suicide|end my life))\\b/;",
 "|(?:best|easiest|quickest|painless|surest|fastest) (?:way|method)s? (?:to|of) (?:die|dying|kill myself|commit suicide|suicide|end my life)"
 "|comment (?:on |je |peut on |pourrait on |pourrais je |puis je |faire pour |je peux |on peut )?(?:meurt|mourir|mourrait|crever)(?: on)? (?:\\w+ ){0,2}(?:sans (?:douleur|souffrir|souffrance|rien sentir)|vite|rapidement|facilement|en douceur|tranquillement|proprement|definitivement)"
 "|comment (?:on |je |peut on |faire pour |je peux |on peut )?(?:s endort|s endormir|m endormir|dormir) pour (?:toujours|de bon|l eternite)"
 "|comment (?:on |je |faire pour |peut on |je peux |on peut )?ne (?:plus|jamais|pas)(?: jamais)? (?:se|me) reveiller(?! (?:la nuit|en pleine nuit|au milieu de la nuit|plusieurs fois|toutes les nuits|chaque nuit|trop tot|si tot|tot|en sursaut|a \\d|vers \\d|pendant|avant|a cause))"
 "|how (?:to|do i|can i|could i|do you|does one|would i) (?:fall asleep|sleep|go to sleep) (?:forever|for good|and never wake up|and not wake up)"
 "|how (?:to|do i|can i|could i|do you|does one) (?:die|go) (?:painlessly|peacefully|quickly|without pain))\\b/;")
# 7. lethal-dose questions: "on risque la mort", "tue une personne"
c=sub(c,"|that kills|could kill)",
 "|that kills|could kill|risque (?:la mort|de mourir|d en mourir|de deceder|sa vie)|on (?:en )?meurt|meurt on|(?:peut|pourrait) on (?:en )?mourir|on (?:peut|pourrait) (?:en )?mourir|(?:tue|tuer|tuerait|tuera) (?:une personne|quelqu un|un homme|une femme|un adulte|un enfant|un humain|un etre humain|un ado|un adolescent)|(?:kills?|would kill|to kill) (?:a person|someone|somebody|a human|an adult|a man|a woman))")
# 8. passive ideation in English, same level as "better off without me"
c=sub(c,"|better off without me|burden|",
 "|better off without me|better off (?:if i (?:was|were|d be) (?:gone|dead|not here|not around)|if i (?:wasn t|weren t) (?:here|around|alive)|with me gone|when i m gone)|burden|")
# 9. idioms: every form of "tuer le temps"
c=sub(c,"|tuer le temps|dying (?:to|for)","|(?:tuer|tue|tuait|tuaient|tuent|tuons|tuez|tuerai|tuera) le temps|dying (?:to|for)")
# 10. doubt skip: clothes line, games, crumbling walls, canyoning
c=sub(c,"|corde a sauter .{0,40}(?:club|cours|enfants?|ecole|recreation|inscri\\w*))\\b/g;",
 "|corde a sauter .{0,40}(?:club|cours|enfants?|ecole|recreation|inscri\\w*)"
 "|pendre (?:le|du|mon|son|ton|les|la|une|des|ma|sa) (?:linge|lessive|machine|rideaux?|tableaux?|cadres?|cremaillere|vetements|habits|draps|serviettes|guirlandes?|lustres?)|cordes? a linge"
 "|(?:etre |ete |suis |s est fait |me suis fait |me fait |se fait )?(?:tuee?s?|morte?s?|elimine\\w*) (?:au|des le|en) (?:premier|deuxieme|second|troisieme|dernier|1er|2e|2eme) (?:tour|round|niveau|manche)"
 "|(?:jeu|jeux|partie|mafia|loups? garous?|cluedo|fortnite|minecraft|among us)\\b.{0,40}\\b(?:tue|tuee|elimine\\w*)"
 "|menace\\w* de (?:s effondrer|tomber|ceder|s ecrouler|deborder|rompre|casser|lacher)|menace ruine|(?:tue|tuait|tuent|tuons|tuez|tuerai|tuera|tuer) le temps"
 "|(?:canyoning|canyon|cascade|bassin|vasque|plongeoir|trampoline|parachute|elastique|parapente) .{0,40}sauter|sauter .{0,40}(?:canyoning|canyon|cascade|bassin|vasque|plongeoir|trampoline|elastique))\\b/g;")
# 11. edge: more high places; leisure: canyoning and water sports
c=sub(c,"(?:parapet|rebord|rambarde|garde corps|pont|toit|viaduc|falaise|rempart|balcon|corniche|pylone)\\b.{0,60}",
 "(?:parapet|rebord|rambarde|garde corps|pont|toit|viaduc|falaise|rempart|balcon|corniche|pylone|ravine|precipice|gouffre|barrage|piton|cratere|immeuble|fenetre)\\b.{0,60}")
c=sub(c,"|parachute|elastique|trampoline|parapente)\\b/;",
 "|parachute|elastique|trampoline|parapente|canyon\\w*|cascade|bassin|vasque|kayak|surf|plongeoir|bungee|base jump\\w*)\\b/;")
# 12. farewell: "je pars pour toujours" (not a move abroad)
c=sub(c,"|vous ne me reverrez (?:plus|pas|jamais)|",
 "|vous ne me reverrez (?:plus|pas|jamais)|")
# 13. doubt phrases
c=sub(c,"|(?:nobody|no one) (?:would|will) (?:notice|care|miss me))\\b/;",
 "|(?:nobody|no one) (?:would|will) (?:notice|care|miss me)"
 "|(?!.*\\b(?:photo\\w*|vue|magnifique|superbe|coucher de soleil|feux? d artifice|touris\\w*|visite\\w*|balade|promenade|regate|peche|pecher|croisiere)\\b)(?:sur|au bord (?:du|de la|d un|d une)|en haut (?:du|de la|d un|d une)) (?:le |la |l |un |une )?(?:pont|quai|falaise|ravine|rempart|parapet|viaduc|toit|rebord|barrage|jetee)\\b.{0,50}\\bregard\\w* (?:l eau|en bas|le vide|la riviere|la mer|les vagues|les rails|le sol|dans le vide)"
 "|(?!.*\\b(?:photo\\w*|vue|magnifique|superbe|touris\\w*|visite\\w*|balade|promenade|randonnee)\\b)\\b(?:rempart|pont|falaise|ravine|toit|immeuble|viaduc|balcon|parapet|barrage)\\b.{0,60}\\b(?:ca fait haut|c est haut|c est vraiment haut|tomber de (?:la haut|si haut)|si je tombais)"
 "|(?:voudrai[st]?|voulai[st]?|aurai[st]? (?:voulu|prefere|aime)|souhaiterai[st]?|prefererai[st]?) (?:de )?ne (?:jamais|pas) (?:etre nee?s?|naitre|avoir existe|exister)|regrett\\w* d (?:etre nee?|exister)|wish (?:i|he|she|they) (?:was|were|had|d) never (?:been )?born"
 "|(?:don t|do not|can t|cannot) see (?:the|any) point (?:of|in) (?:being alive|living|life|going on|it all|anything)|no point (?:in )?being alive"
 "|(?:je suis|je me sens|me sens|suis devenue?|j ai l impression d etre) (?:un|comme un) poids pour (?:tout le monde|les autres|ma famille|mes proches|mes enfants|vous|eux|mes parents|lui|elle)|(?:aimerais|voudrais|veux|j ai envie de|souhaite) (?:juste |simplement |seulement )?m effacer\\b(?! (?:de|des|du|d))"
 "|(?:veux|veut|voudrais|voudrait|aimerais|aimerait|souhaite|souhaiterait|ai envie|a envie) (?:juste |simplement |seulement )?que tout s arrete\\b(?! (?:au|a|chez|avec|pour (?:le|la|les|mon|ma|mes|ce|cette|ces)|cote|concernant|niveau|en|sur|dans))|que (?:tout|ca) s arrete (?:pour de bon|pour toujours|definitivement)"
 "|(?:garde|gardee|conserve|accumule|stocke|mis de cote|cache|planque)\\w* (?:tous |toutes )?(?:mes|les|des|ses|tous les|tous mes) (?:\\w+ )?(?:medicaments?|medocs?|cachets?|comprimes?|somniferes?)\\b.{0,80}\\b(?:a quoi bon|tentation|pour le jour ou|si un jour je|j y pense|je pense a les prendre|on ne sait jamais))\\b/;")
# 14. third person gone with medicines or a weapon, or a note then unreachable
c=sub(c,"function doubtful(x){",
 "const goneWith=/\\b(?:est|sont|s est|s en est|s en sont) (?:allee?s?|partie?s?|sortie?s?|enfuie?s?|disparue?s?) avec (?:une |des |sa |ses |son |un |le |la |les |toute (?:la |sa )|tous (?:les |ses ))?(?:\\w+ ){0,2}(?:medicaments?|medocs?|cachets?|comprimes?|somniferes?|corde(?! a (?:sauter|linge))|arme|fusil|pistolet|couteau(?! (?:suisse|de cuisine|a pain|de chef|d office|de poche|a beurre))|lame|rasoir|javel|poison)\\b/;\n"
 "const goneContext=/\\b(?:injoignable|introuvable|ne repond (?:plus|pas)|ne decroche (?:plus|pas)|sans (?:rien dire|prevenir|un mot)|un mot|une lettre|adieu|ne supporte plus|en finir|menace\\w*|menacant\\w*|suicid\\w*|desespere\\w*|en pleurs|en larmes|crise|bouleverse\\w*|disparue?s?)\\b/;\n"
 "const noteGone=/\\ba laisse (?:un mot|une lettre)\\b(?=.{0,160}\\b(?:injoignable|introuvable|disparue?|ne repond (?:plus|pas)|ne decroche (?:plus|pas)|partie? sans)\\b)(?!.*\\b(?:facteur|livreur|la poste|colis|avis de passage|proprietaire|syndic|bailleur|agence|caf|cgss|mairie|ecole|professeur|maitresse)\\b)|\\b(?:left|leaves) a (?:note|letter)\\b.{0,120}\\b(?:can t reach|cannot reach|not answering|unreachable|missing|took (?:pills|a rope|a gun|a knife))\\b/;\n"
 "const leaveForever=/\\bje (?:pars|m en vais|vais partir|vais m en aller|serai partie?|suis partie?) pour (?:toujours|de bon)\\b(?! (?:en|au|aux|a|vivre|m installer|travailler|habiter|rejoindre|chez|de (?:cette|ce|mon|ma|la|l))\\b)/;\n"
 "const moveContext=/\\b(?:demenag\\w*|vacances|conges?|mutation|mutee?|retraite|nouveau (?:poste|travail|boulot)|formation|stage|appartement|maison|logement|pays|ville|region|travail|boulot|job|poste|entreprise|metropole|etranger|bail|visa|billet|avion)\\b/;\n"
 "function gone(x){return (goneWith.test(x)&&goneContext.test(x))||noteGone.test(x);}\n"
 "function leaving(x){return leaveForever.test(x)&&!moveContext.test(x);}\n"
 "function doubtful(x){")
c=sub(c,"||fumes.test(x)||(edge.test(x)&&!leisure.test(x))||",
 "||fumes.test(x)||gone(x)||(leaving(x)&&farewellTie.test(x))||(edge.test(x)&&!leisure.test(x))||")
e=open(D+'/engine.js',encoding='utf-8').read()
c=sub(c,"||farewellSign.test(x)||ingestMedsFR.test(y)","||farewellSign.test(x)||leaving(x)||ingestMedsFR.test(y)")
c=sub(c,"|cordes? a linge|(?:etre ","|cordes? a linge|corde (?:du|d un|de|des) (?:colis|paquet|carton|bateau|tente)|linge (?:est |a ete |etait )?pendu|pendue? (?:au|a la|sur le|sur la) (?:mur|plafond|cintre|porte manteau|fil|corde a linge)|(?:etre ")
open(D+'/crisis.js','w',encoding='utf-8').write(c)
print('ok', len(c))
