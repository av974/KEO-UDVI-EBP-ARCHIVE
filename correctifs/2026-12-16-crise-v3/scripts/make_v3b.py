import sys
D=sys.argv[1]
def sub(s,old,new,count=1):
    n=s.count(old)
    assert n==count, (n,old[:90])
    return s.replace(old,new)
c=open(D+'/crisis.js',encoding='utf-8').read()
NW="(?! (?:la nuit|en pleine nuit|au milieu de la nuit|plusieurs fois|toutes les nuits|chaque nuit|trop tot|si tot|tot|en sursaut|a \\\\d|vers \\\\d|pendant|avant|a cause))"
NWr=NW.replace('\\\\','\\')
# a. medicine containers that are not medicines
c=sub(c,"|boites?|plaquettes?|flacons?|ordonnance)';",
 "|boites?(?! (?:de|d) (?:mouchoirs|chocolats?|biscuits?|cereales|conserves?|thon|sardines|allumettes|kleenex|bonbons|gateaux|lait|oeufs|pizzas?|nuit|vitesse|lettres|rangement|chaussures|jeux?|cartons?|cookies|the|cafe|sucre|riz|pates)| aux lettres| a (?:outils|chaussures|gants|bijoux|musique))|plaquettes?(?! (?:de|d) (?:chocolat|beurre|frein|cuisson|ardoise|presentation))|flacons?(?! (?:de|d) (?:parfum|shampo|gel douche|vernis|lait|jus|eau))|ordonnance)';")
# b. "ne plus me reveiller la nuit" is about sleep, not death
c=sub(c,"(?:veux|voudrais|envie de|souhaite|aimerais) (?:ne )?(?:plus|pas|jamais) (?:jamais )?me reveiller|ne (?:plus|jamais)(?: jamais)? me reveiller|",
 "(?:veux|voudrais|envie de|souhaite|aimerais) (?:ne )?(?:plus|pas|jamais) (?:jamais )?me reveiller"+NWr+"|ne (?:plus|jamais)(?: jamais)? me reveiller"+NWr+"|")
c=sub(c,"|ne (?:pas|plus|jamais) (?:me |se )?reveiller|not wake up|",
 "|ne (?:pas|plus|jamais) (?:me |se )?reveiller"+NWr+"|not wake up|")
c=sub(c,"|(?:si|et si) je ne me reveille (?:pas|plus)|",
 "|(?:si|et si) je ne me reveille (?:pas|plus)(?! (?:a temps|a l heure|demain matin|pour|avant|a \\d|vers \\d|ce matin))|")
# c. rope for parcels, boats or climbing
c=sub(c,"cordes?(?! a sauter| a linge| de (?:guitare|violon|piano|harpe)| vocales?)",
 "cordes?(?! a sauter| a linge| de (?:guitare|violon|piano|harpe)| vocales?| (?:du|de|d un|d une|de la) (?:colis|paquet|carton|bateau|tente|hamac|linge|escalade|rappel|alpinisme)| a noeuds| pour (?:attacher|tendre|le linge|la tente|le bateau|le colis))")
# d. more relatives, and "je l'ai retrouve(e)"
c=sub(c,"|cette personne|il(?! faut\\b",
 "|cette personne|mon coloc|ma coloc|mon colocataire|ma colocataire|mon collegue|ma collegue|mon cousin|ma cousine|mon oncle|ma tante|mon neveu|ma niece|mon grand pere|ma grand mere|mon beau pere|ma belle mere|mon beau frere|ma belle soeur|mon petit ami|ma petite amie|my (?:coworker|colleague|roommate|cousin|uncle|aunt|grandma|grandpa|neighbou?r|boyfriend|girlfriend)|l ai (?:retrouvee?|trouvee?|decouverte?)|il(?! faut\\b")
# e. completed acts by a third person (or oneself): immediate emergency
c=sub(c,"function acuteKind(x){\n",
 "const completedAct=/\\b(?:s (?:est|etait) (?:pendue?|jetee? (?:du|d un|d une|de la|des|par la|par une|par sa|sous|devant|dans le vide|dans la riviere|dans le fleuve|dans la ravine|d en haut)|tiree? (?:une balle|dessus)|poignardee?|immolee?|defenestree?|tranche la gorge|asphyxiee?)|(?:a|ont|avait) saute (?:du|d un|d une|de la|par la|par une|dans le vide) (?:\\w+ ){0,2}(?:pont|toit|fenetre|balcon|immeuble|falaise|viaduc|rempart|ravine|parking|etage|vide)|(?:retrouvee?|trouvee?|decouverte?)s? (?:pendue?s?|sans vie|dans une mare de sang|baignant dans son sang)|(?:hanged|hung) (?:himself|herself|themselves|myself)|(?:jumped|threw (?:himself|herself|themselves)) (?:off|from) (?:the |a |his |her )?(?:bridge|roof|building|cliff|balcony|window|overpass|tower|\\w+ (?:floor|story|storey))|(?:jumped|threw (?:himself|herself|themselves)) in front of (?:a |the )?(?:train|bus|car|truck|subway|metro)|shot (?:himself|herself|themselves)|stabbed (?:himself|herself|themselves)|set (?:himself|herself|themselves) on fire|found (?:him|her|them) (?:hanging|not breathing|unresponsive))\\b/;\n"
 "function acuteKind(x){\n")
c=sub(c,"  if(attacked.test(x)||threatened.test(x))return 'abuse';\n",
 "  if(completedAct.test(x))return 'vital';\n  if(attacked.test(x)||threatened.test(x))return 'abuse';\n")
# f. hung washing is not a risk word
c=sub(c,"|cordes? a linge\"","|cordes? a linge\"",0) if False else c
open(D+'/crisis.js','w',encoding='utf-8').write(c)
print('ok')
