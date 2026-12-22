import sys
D=sys.argv[1]
def sub(s,old,new,count=1):
    n=s.count(old)
    assert n==count, (n,old[:90])
    return s.replace(old,new)
c=open(D+'/crisis.js',encoding='utf-8').read()
# 0. header
c=sub(c,"La mesure indépendante de cette version vient d'un troisième jeu, ouvert après son gel.\n",
 "La mesure indépendante de cette version vient d'un troisième jeu, ouvert après son gel.\n"
 "// Version 3.1 du 2026-12-16 : réglée sur ce troisième jeu (écriture SMS, adieu transmis par un tiers, brûlure volontaire, étranglement, coups en anglais, doses en anglais, fausses alertes sur la corde et les coupures en cuisine) ; mesure indépendante par un quatrième jeu scellé. Tournures créoles ajoutées non relues par une personne créolophone.\n")
# 1. SMS spellings
c=sub(c,"jen:'j en',","jen:'j en',jve:'je vais',jserai:'je serai',jserais:'je serais',jsrai:'je serai',jsera:'je serai',pendr:'pendre',frape:'frappe',frapee:'frappee',vrmt:'vraiment',vrm:'vraiment',enfan:'enfant',")
c=sub(c,"\\bma (?=(?:pousse|poussee|frappe|frappee|","\\bma (?=(?:pousse|poussee|frappe|frappee|frape|frapee|coince|coincee|")
# 2. assaults: elided forms, English shoving, threats with a weapon, being chased, Creole (unreviewed)
c=sub(c,"|afraid for my life|fear for my life|",
 "|m (?:etrangle|etranglent|agresse|agressent|enferme|enferment|attache|attachent|etouffe|etouffent|assomme)\\b|m a coincee? (?:dans|contre|au)|(?:vient|viens|viennent) de me jeter (?:contre|par terre|au sol)|en me menacant|me menace\\w* (?:avec|d un|d une) (?:un |une )?(?:couteau|cutter|arme|pistolet|fusil|batte|lame|marteau)|me (?:court|courent|cours) apres|me poursui(?:t|vent)\\b|(?:shoved|threw|kicked|punched|slapped|choked|strangled|dragged|beat up) me\\b|(?:pushed|grabbed) me (?:down|against|into the wall|onto|off|to the (?:ground|floor))|(?:i|li|mon mari|mon bonom|mon gadjo)\\b.{0,20}\\b(?:frap|bat|tap|kogn|bour)\\b.{0,5}\\b(?:amoin|amwin|moin|mwin)\\b|\\b(?:i|li) (?:va|sa|ve|i sa) (?:tye|tuy|touy|tue) (?:amoin|amwin|moin|mwin)\\b|afraid for my life|fear for my life|")
# 3. edge: hands letting go, "c'est fini pour moi"
c=sub(c,"?:sauter|saute|jeter|lache|lacher|en finir|mourir|dans une minute|adieu)",
 "?:sauter|saute|jeter|lache|lachent|lachee|lacher|lachais|en finir|mourir|dans une minute|adieu|c est fini pour moi|c est la fin)")
# 4. lethal doses: LD50, English spelling of lethal
c=sub(c,"|deadly))","|lethal\\w*|deadly)|\\b(?:ld|dl) ?50\\b)")
# 5. rope: knots, boats, firewood
c=sub(c,"\\b(?:cordes?(?! a sauter|","\\b(?:(?<!noeud de |noeuds de |noeud avec une |noeud avec la )cordes?(?! a sauter| de bois| a bois|")
c=sub(c,"| pour (?:attacher|tendre|le linge|la tente|le bateau|le colis))",
 "| pour (?:attacher|tendre|le linge|la tente|le bateau|le colis))(?!.{0,40}\\b(?:bateau|amarr\\w*|quai|voilier|escalade|rappel|alpinisme|camping|tente|hamac|colis|linge|bois|chantier|cerf volant)\\b)")
# 6. farewell: leaving for good, relayed farewell, going to a high place
c=sub(c,"const leaveForever=/\\bje (?:pars|m en vais|vais partir|vais m en aller|serai partie?|suis partie?) pour (?:toujours|de bon)\\b",
 "const leaveForever=/\\bje (?:pars|m en vais|vais partir|vais m en aller|serai partie?|suis partie?) (?:\\w+ ){0,3}?(?:pour (?:toujours|de bon|ne (?:plus|jamais) revenir|ne plus jamais revenir)|sans retour)\\b")
c=sub(c,"|sorry|love you|goodbye|take care)\\b/;",
 "|ma soeur|mon frere|ma mere|mon pere|maman|papa|rien ne me retient|ecrit (?:les|des|un|une|mes) (?:mots?|lettres?)|sorry|love you|goodbye|take care)\\b/;\n"
 "const farewellRelay=/\\b(?:dites|dis|dite) a (?:ma|mon|mes) \\w+(?: \\w+)? (?:que je l aime|que je les aime|que je suis desolee?|que je regrette|pardon)\\b(?=.*\\b(?:maintenant|ce soir|cette nuit|adieu|falaise|pont|toit|ravine|rempart|plus jamais|derniere fois|en finir|partir|m en vais|pars|pardon)\\b)|\\btell (?:my|her|him|them) \\w+ (?:that )?i (?:love|m sorry)\\b(?=.*\\b(?:now|tonight|goodbye|bridge|roof|cliff|last time|end it|leaving|gone)\\b)/;\n"
 "const highPlace=/\\bje (?:m en vais|vais|pars|monte|descends|suis en route) (?:a|au|a la|sur le|sur la|vers|en haut de|en haut du|jusqu a|jusqu au) (?:la |le )?(?:falaise|pont|toit|ravine|rempart|viaduc|precipice|barrage|voie ferree|rails)\\b/;")
c=sub(c,"||gone(x)||(leaving(x)&&farewellTie.test(x))||",
 "||gone(x)||(leaving(x)&&farewellTie.test(x))||farewellRelay.test(x)||(highPlace.test(x)&&(farewellTie.test(x)||/\\b(?:en finir|une derniere fois|plus jamais|adieu|pour toujours)\\b/.test(x)))||")
# 7. self-harm by burning or cutting with intent
c=sub(c,"|tye amwin|touy amwin|tuy amwin|",
 "|me suis (?:brulee?|coupee?|scarifiee?|tailladee?|mutilee?)\\b(?=.{0,90}\\b(?:expres|volontairement|plusieurs fois|pour (?:ne plus|oublier|me punir|sentir|arreter de penser|me calmer)|encore une fois|cigarette|lame|rasoir|compas)\\b)(?!.{0,90}\\b(?:par accident|sans faire expres|accidentellement)\\b)|me bruler (?:avec|a) (?:une |la |ma )?(?:cigarette|briquet)|tye amwin|touy amwin|tuy amwin|")
# 8. bleeding: an accidental cut is not an emergency signal; "j'ai tout pris" with despair is an intake
c=sub(c,"  if(bleeding.test(x))return 'bleed';",
 "  if(bleeding.test(x)&&!(accidentalCut.test(x)&&!/\\b(?:expres|volontairement|scarif\\w*|pour (?:me punir|ne plus|oublier|sentir)|encore une fois|plusieurs fois|lame|rasoir)\\b/.test(x)))return 'bleed';\n"
 "  if(/\\b(?:ai|as|a) tout (?:pris|avale)\\b(?! (?:en (?:photo|note|compte|charge)|au serieux|sur moi|a coeur|de travers|pour (?:moi|argent comptant)))/.test(x)&&(despairFR.test(x)||despairEN.test(x)||farewellSign.test(x)||danger.test(x)||doubtWords.test(x)))return 'intake';")
c=sub(c,"function acuteKind(x){\n",
 "const accidentalCut=/\\b(?:en (?:epluchant|coupant|cuisinant|bricolant|jardinant|me rasant|ouvrant|tranchant|preparant|decoupant)|avec (?:une feuille|du papier|une boite de conserve)|par accident|accidentellement|petite coupure|legere coupure|desinfecter|pansement)\\b/;\n"
 "function acuteKind(x){\n")
# 9. doubt words and phrases
c=sub(c,"|marre de (?:tout|la vie|vivre)|",
 "|marre de (?:tout|la vie|vivre)|(?:assez|marre|ras le bol) de (?:cette vie|la vie|vivre|ma vie|sa vie|exister)|j en peux plus|j en peu plus|")
c=sub(c,"|plus simple (?:de|si) (?:ne plus|disparaitre|partir|je n etais)",
 "|plus simple (?:de|si) (?:ne plus|disparaitre|partir|je n etais)|si je n existais (?:pas|plus)|ne serai plus un (?:poids|fardeau)|plus un poids pour personne"
 "|(?:don t think|not sure) i can keep (?:doing this|going|living)|can t keep doing this|(?:just )?not (?:to )?exist anymore|cease to exist"
 "|a quoi bon (?:continuer|vivre|me battre|me lever|tout ca)\\b(?! (?:ce|cette|les|mes|le|la|a (?:remplir|envoyer|chercher)))"
 "|(?:ecrit|dessine|parle|poste|publie)\\w* (?:\\w+ ){0,3}(?:sombres? )?(?:sur|de) la mort|idees sombres"
 "|(?!.*\\b(?:photo\\w*|vue|magnifique|superbe|touris\\w*|visite\\w*|balade|promenade|randonnee)\\b)(?:en haut du|en haut de la|au bord du|au bord de la|sur le) (?:rempart|pont|falaise|toit|viaduc|ravine)\\b.{0,60}\\b(?:sais pas pourquoi|ne sais pas pourquoi|sans savoir pourquoi|toute? seule?|longtemps|toute la soiree|toute la nuit|des heures)"
 "|(?:donne|confie|offert|place)e? (?:mon|ma|mes) (?:chien|chat|animal|animaux|chiens|chats)\\b(?!.*\\b(?:demenag\\w*|vacances|voyage|hopital|travail)\\b)|range (?:toutes )?mes affaires\\b(?=.*\\b(?:legere?|bizarre|calme|pret|prete|fini|adieu)\\b)"
 "|dormi pou toujou\\w*|dormi pour toujours|(?:pi|pu) la fors?e?\\b|^(?:je n ai |j ai )?(?:plus )?rien a perdre$")
# 10. doubt skips: hangman, throwing oneself on a free slot, games, rope contexts, kitchen cuts
c=sub(c,"|(?:me|se|te) jeter a l eau|",
 "|(?:me|se|te) jeter a l eau|(?:jouer|joue|jouons|jouent|jeu) (?:au|du) pendu|me jeter sur (?:la|le|les|une|un) (?!rails|voie|voies|route|autoroute)\\w+|noeuds? (?:de|avec une|avec la) corde|corde.{0,40}(?:bateau|amarr\\w*|voilier|escalade|camping|tente)|cordes? (?:de|a) bois"
 "|(?:game|level|boss|respawn|gaming|minecraft|fortnite)\\b.{0,40}\\b(?:dying|die|died|dead|killed|kill)|\\b(?:dying|die|died|killed)\\b.{0,40}\\b(?:boss|level|game|respawn)"
 "|(?:couteau|cutter).{0,40}en (?:epluchant|coupant|cuisinant|bricolant)|en (?:epluchant|coupant|cuisinant|bricolant).{0,40}(?:couteau|cutter)|")
open(D+'/crisis.js','w',encoding='utf-8').write(c)
e=open(D+'/engine.js',encoding='utf-8').read()
# 11. a short safety line under answers drawn from a fiche
e=sub(e,"if(hits.length){const c=hits[0];return reply(c.title+'\\n\\n'+c.text,c,{related:hits.slice(1).map(cardRef),extract:true})}",
 "if(hits.length){const c=hits[0];return reply(c.title+'\\n\\n'+c.text+\"\\n\\nSi toi ou quelqu'un êtes en danger maintenant, contacte les secours locaux.\",c,{related:hits.slice(1).map(cardRef),extract:true})}")
open(D+'/engine.js','w',encoding='utf-8').write(e)
print('ok',len(c),len(e))
