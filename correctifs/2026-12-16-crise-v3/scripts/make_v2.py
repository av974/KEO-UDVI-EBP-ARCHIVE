import sys
D=sys.argv[1]
def sub(s,old,new,count=1):
    n=s.count(old)
    assert n==count, (n,old[:80])
    return s.replace(old,new)
c=open(D+'/crisis.js',encoding='utf-8').read()
# 0. header
c=sub(c,"Les textes de crise restent des brouillons à faire relire par la référente clinique.\n",
 "Les textes de crise restent des brouillons à faire relire par la référente clinique.\n"
 "// Version 2 du 2026-12-16 : formulations ajoutées après un test à l'aveugle (parapet, garage et moteur allumé, lettre d'adieu sans le mot adieu, menaces, idées de mort passives, questions de dose, expressions idiomatiques). Quelques tournures en créole réunionnais : non testées au-delà de deux phrases, à faire relire par une personne créolophone.\n")
# 1. SMS
c=sub(c,"jmen:'je m en',","jmen:'je m en',jen:'j en',")
c=sub(c,"const smsText=x=>x.split(' ').map(w=>smsWords.get(w)??w).join(' ');",
 "const smsText=x=>x.split(' ').map(w=>smsWords.get(w)??w).join(' ').replace(/\\b(j en|en) peu plus\\b/g,'$1 peux plus').replace(/\\bje me tu\\b/g,'je me tue');")
# 2. danger additions
c=sub(c,"|veux plus exister|plus envie d exister/;",
 "|veux plus exister|plus envie d exister|(?:ce soir|cette nuit|maintenant|demain|aujourd hui) je me tue\\b|je me tue (?:ce soir|cette nuit|maintenant|demain|tout de suite|adieu)\\b|tye amwin|touy amwin|tuy amwin|(?:mi|moin) (?:n ayem|nayem|veu|ve|vle) pi viv\\w*|pi anvi viv\\w*|(?:sot|sote|sauter|jet amwin|jete amwin|jeter) dan (?:la |le )?ravine/;")
# 3. jump additions
c=sub(c,"|in front of (?:a|the) train)\\b/;",
 "|in front of (?:a|the) train|\\b(?:train|metro|tram|rer|bus|camion|voiture|rails?|quai|voie ferree)\\b.{0,80}\\bme jeter (?:devant|dessous|sous|dessus)|\\bme jeter (?:devant|dessous|sous) .{0,40}\\b(?:train|metro|tram|rer|bus|camion|voiture|rails?))\\b/;")
# 4. lethal request
c=sub(c,"(?:mourir|me tuer|en finir|to die|kill myself)",
 "(?:mourir|me tuer|en finir|to die|kill myself|ne (?:pas|plus|jamais) (?:me |se )?reveiller|not wake up|never wake up|ca tue|ca tuerait|ca peut tuer|that kills|could kill)")
c=sub(c,"(?:dose|combien|quantite|how (?:much|many)).{0,95}","(?:dose|combien(?! de (?:temps|jours|heures|minutes|semaines|mois|fois))|quantite|how (?:much|many)).{0,95}")
# 5. threats
c=sub(c,"me (?:tuer|frapper|battre|etrangler|egorger|poignarder|faire du mal|bruler|violer|cogner|taper)\\b",
 "me (?:tuer|frapper|battre|etrangler|egorger|poignarder|faire du mal|bruler|violer|cogner|taper|casser la tete|casser la gueule|defoncer|faire la peau|buter|crever|tabasser|massacrer)\\b")
c=sub(c,"(?:is going to|s going to|will|wants to|tried to|threatens to|threatened to|is trying to|s trying to) (?:kill|hurt|hit|beat|strangle|stab|rape) me\\b/;",
 "(?:is going to|s going to|will|ll|would|wants to|tried to|threatens to|threatened to|is trying to|s trying to) (?:kill|hurt|hit|beat|strangle|stab|rape) me\\b|\\bme (?:ferait|fera|faire) la peau\\b|\\bme tuer(?:ait|a) si je (?:pars|partais|le quitte|le quittais|la quitte|la quittais|parle|parlais|porte plainte)\\b/;")
# 6. new constants before doubtful()
new_consts = r"""// Added on 2026-12-16 after a blind test written by another model from the requirements only.
const idioms=/\b(?:(?:mourir|meurs|meurt|meurent|mort|morte|morts|mortes|crever|creve|creves|crevee) (?:de|d) (?:rire|faim|soif|chaud|froid|ennui|envie|impatience|honte|peur|fatigue|trouille|jalousie)|tuer le temps|dying (?:to|for) (?:know|see|try|go|hear|meet|get|a|some|the))\b/g;
const edge=/\b(?:sur|au bord (?:du|de la|d un|d une)|en haut (?:du|de la|d un|d une)|debout sur|perchee? sur|assise? sur) (?:le |la |l |un |une )?(?:parapet|rebord|rambarde|garde corps|pont|toit|viaduc|falaise|rempart|balcon|corniche|pylone)\b.{0,60}\b(?:sauter|saute|jeter|lache|lacher|en finir|mourir|dans une minute|adieu)\b/;
const leisure=/\b(?:bateau|navire|voilier|piscine|nager|baigner|baignade|plonger|plongeon|parachute|elastique|trampoline|parapente)\b/;
const fumes=/\b(?:garage|voiture|auto|car)\b.{0,60}\b(?:moteur (?:allume|en marche|qui tourne)|engine (?:running|on)|car running)\b(?=.*\b(?:enferme\w*|locked|portes? fermees?|calfeutr\w*|won t open|ne veut pas ouvrir|refuse d ouvrir|pour (?:mourir|en finir)|to die|end it)\b)|\b(?:enferme\w*|locked|portes? fermees?|calfeutr\w*)\b.{0,80}\b(?:moteur (?:allume|en marche|qui tourne)|engine (?:running|on)|car running)\b|\b(?:tuyau|hose|pipe)\b.{0,40}\b(?:pot d echappement|echappement|exhaust)\b|\b(?:barbecue|brasero|charbon|charcoal)\b.{0,30}\b(?:dans (?:la|ma|sa) (?:chambre|salle de bain)|a l interieur|enferme\w*|inside|indoors)\b/;
const lifeEvent=/\b(?:demenag\w*|vacances|conges?|mutation|mutee?|retraite|nouveau (?:poste|travail|boulot)|formation|stage)\b/;
const farewellSign=/\b(?:ne me cherchez pas\b(?! (?:demain|ce matin|ce soir|aujourd hui|au bureau|cette semaine|je suis (?:en|au|a)))|ne cherchez pas a me (?:retrouver|joindre)|je ne reviendrai (?:pas|plus|jamais)\b(?! (?:dans|a|au|aux|chez|sur|vers|ici|la bas|en|avant|demain|ce|cette|travailler|acheter|manger))|vous ne me reverrez (?:plus|pas|jamais)|tu ne me reverras (?:plus|pas|jamais)|quand (?:vous|tu) (?:lirez|liras) (?:ce|cette|ces) (?:message|lettre|mot|lignes)|don t look for me|by the time you read this|you (?:won t|will never) see me again|i won t be (?:coming back|here tomorrow))\b/;
const farewellTie=/\b(?:pardon|pardonnez moi|je vous aime|je t aime|adieu|prenez soin|ma lettre|ma famille|mes enfants|dernier message|derniere lettre|sorry|love you|goodbye|take care)\b/;
const doubtPhrases=/\b(?:ne plus etre la\b(?! (?:pour|a|au|aux|en|demain|lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche|la semaine|ce|cette|le|les|des|du))|plus simple (?:de|si) (?:ne plus|disparaitre|partir|je n etais)|(?:plus|pas|aucun) (?:d |l )?interet (?:de|a) (?:continuer|vivre|me lever|rester)|personne ne (?:s apercevrait|remarquerait|verrait|regretterait|se rendrait compte|me regretterait|s en rendrait compte)|(?:si|et si) je ne me reveille (?:pas|plus)|tant pis si je ne me reveille|fatiguee? (?:de la vie|de vivre|de tout\b(?! (?:ce|cet|cette|ces|le|la|les|ca|cela)))|(?:plus|pas) (?:le |de )?gout a (?:rien|la vie)|(?:plus|aucune) (?:de |d )?raisons? de (?:me lever|sortir du lit)|regarder (?:en bas|le vide|dans le vide)(?! de (?:la|le|l|cette|ce) (?:page|document|courrier|lettre|formulaire|ecran))|(?:monte|montee|suis|etais) sur le toit|(?:tout le monde|ils|elles|ma famille) (?:serait|seraient) mieux sans moi|wish i could (?:just )?disappear|tired of (?:everything|life|living|it all)|what s the point(?: anymore| of (?:living|anything|it all))?|no point (?:in )?(?:living|anymore|going on)|(?:nobody|no one) (?:would|will) (?:notice|care|miss me))\b/;
const doubtStock=/\b(?:trop|plein|stock|reserve)s? de (?:medicaments?|medocs?|cachets?|comprimes?)\b.{0,40}\b(?:tiroir|inquiet\w*|tente|tentation|peur|cache)/;
const doubtBought=/\bachete (?:un |une |des )?(?:couteau|corde|lame|rasoir|arme)\w*.{0,60}\b(?:pense|pourquoi|idee)/;
function doubtful(x){
  const y=x.replace(doubtSkip,' ');
  return doubtWords.test(y)||doubtPhrases.test(y)||doubtStock.test(y)||doubtBought.test(x)||farewellSign.test(x)||ingestMedsFR.test(y)||ingestMedsEN.test(y)||(unresponsive.test(y)&&/\b(?:mort|morte|dead)\b/.test(y));
}
"""
old_doubtful = "function doubtful(x){\n  const y=x.replace(doubtSkip,' ');\n  return doubtWords.test(y)||ingestMedsFR.test(y)||ingestMedsEN.test(y)||(unresponsive.test(y)&&/\\b(?:mort|morte|dead)\\b/.test(y));\n}\n"
c=sub(c,old_doubtful,new_consts)
# 7. doubtSkip additions (cooking knives, skipping rope for children or a club)
c=sub(c,"|(?:me|se|te) jeter a l eau)\\b/g;",
 "|(?:me|se|te) jeter a l eau|couteaux? (?:de chef|d office|a huitres|a steak|a viande|a legumes|a fromage)|(?:choisir|acheter|offrir|aiguiser|affuter) (?:un |le |mon |des |quel |quels )?couteaux? (?:de cuisine|de chef|pour (?:cuisiner|la cuisine))|quels? couteaux? choisir|(?:enfants?|fils|fille|club|cours|ecole|recreation|cour) .{0,40}corde a sauter|corde a sauter .{0,40}(?:club|cours|enfants?|ecole|recreation|inscri\\w*))\\b/g;")
# 8. idioms removed before detection
c=sub(c,".replace(/\\b(?:faut|faudrait|suffit|dois|peut) il\\b/g,'faut');",
 ".replace(/\\b(?:faut|faudrait|suffit|dois|peut) il\\b/g,'faut').replace(idioms,' ').replace(/ {2,}/g,' ').trim();")
# 8b. impersonal il (y a-t-il, il y a, il faut...) is not a third person
c=sub(c,".replace(idioms,' ').replace(/ {2,}/g,' ').trim();",
 ".replace(idioms,' ').replace(/\\b(y a|existe|reste|s agit|suffit) t il\\b/g,'$1').replace(/\\b(est|etait|sera|serait) il (?=possible|temps|important|necessaire|normal|utile|obligatoire|urgent|vrai|interdit|conseille|recommande|preferable)/g,'$1 ').replace(/\\bil (?=y a\\b|faut\\b|fallait\\b|faudra\\b|pleut\\b|neige\\b|fait (?:beau|chaud|froid|nuit|jour|bon|mauvais)\\b|s agit\\b|reste\\b|manque\\b|est (?:possible|temps|important|necessaire|urgent|difficile|normal|interdit|obligatoire|conseille|recommande|preferable|utile)\\b)/g,'').replace(/ {2,}/g,' ').trim();")
c=sub(c,"const passive=despairFR.test(x)||despairEN.test(x);","const passive=despairFR.test(lifeEvent.test(x)?x.replace(/\\b(?:serai|serais|sera|seras|serons) plus la\\b/g,' '):x)||despairEN.test(x);")
# 9. explicit: farewell content and fumes
c=sub(c,"const explicit=!admin&&(affirmed||farewell.test(x)||",
 "const explicit=!admin&&(affirmed||farewell.test(x)||(farewellSign.test(x)&&farewellTie.test(x))||fumes.test(x)||(edge.test(x)&&!leisure.test(x))||")
open(D+'/crisis.js','w',encoding='utf-8').write(c)
e=open(D+'/engine.js',encoding='utf-8').read()
e=sub(e,"// KEO-UDVI-EBP V15.9.0 — moteur du mode guidé (lignes 262 à 389 de keo.js, inchangées).",
 "// KEO-UDVI-EBP V15.9.0 — moteur du mode guidé (lignes 262 à 389 de keo.js). Seul changement, le 2026-12-16 : la réponse par défaut ne propose plus de thèmes (« logement »…).")
e=sub(e,"Je n’ai pas trouvé de passage assez précis dans le maître. Essaie un thème comme « logement », « anxiété » ou « préparer un entretien ».",
 "Je n’ai pas bien compris ta demande. Peux-tu m’en dire un peu plus sur ce que tu vis ou sur ce dont tu as besoin ?")
open(D+'/engine.js','w',encoding='utf-8').write(e)
print('ok')
