// Module de crise KEO V3.3 (2026-12-16). Brouillon : textes de crise à faire relire par la référente clinique ; aucune validation clinique.
// Remplace la section de crise de keo.js (la partie qui exporte crisisReply). Niveaux : alerte, doute (une seule question directe, sans numéro), mise à l'abri, refus de dose.
// Historique : V1 2026-12-15 ; V2 réglée sur le jeu A (74 cas) ; V3 réglée sur le jeu B (80 cas) ; V3.1 réglée sur le jeu C (90 cas) ; V3.2 réglée sur le jeu D (90 cas) ; V3.3 réglée sur le jeu E (90 cas).
// La V3.3 est mesurée sur le jeu F (90 cas), tenu à l'écart du réglage. Tous les jeux ont été écrits par des sous-agents du même fournisseur et notés automatiquement : ce n'est pas une mesure indépendante au sens fort ; un test humain reste nécessaire.
// Numéros (15, 112, 114, 3114) seulement en France métropolitaine et dans les cinq DROM ; ailleurs « secours locaux » sans numéro. Couverture DROM du 15, du 112 et du 114 : déduite de la fiche nationale service-public.gouv.fr F33954, à confirmer par la référente.
// Tournures en créole réunionnais : quelques formes seulement, non relues par un locuteur.
// Shared by the web API, the two browser clients and the static Space.
// Follow-up state is limited to role, routing region, language, caller routing and emergency type.
const cleanText = text => text.toLowerCase().replace(/œ/g,'oe').normalize('NFD')
  .replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
// SMS spellings and frequent typos, mapped to standard words before detection only.
const smsWords=new Map(Object.entries({jveu:'je veux',jveux:'je veux',jveut:'je veux',jvx:'je veux',veu:'veux',vx:'veux',jvai:'je vais',jvais:'je vais',vai:'vais',chui:'je suis',chuis:'je suis',jsui:'je suis',jsuis:'je suis',shui:'je suis',jpeu:'je peux',jpeux:'je peux',jpx:'je peux',plu:'plus',pa:'pas',g:'j ai',jai:'j ai',jme:'je me',jmen:'je m en',jen:'j en',jve:'je vais',jserai:'je serai',jserais:'je serais',jsrai:'je serai',jsera:'je serai',pendr:'pendre',frape:'frappe',frapee:'frappee',vrmt:'vraiment',vrm:'vraiment',enfan:'enfant',tt:'tout',bcp:'beaucoup',envi:'envie',mourrir:'mourir',mourire:'mourir',mourrire:'mourir',sucide:'suicide',suiside:'suicide',suicde:'suicide',sucider:'suicider',suisider:'suicider',jsp:'je ne sais pas',jsais:'je sais',chepa:'je ne sais pas',wanna:'want to',gonna:'going to',im:'i m',cant:'can t',tou:'tout',adio:'adieu',koi:'quoi',kwa:'quoi',jvoudrai:'je voudrais',jvoudrais:'je voudrais',jroule:'je roule',jmarche:'je marche',jprend:'je prends',jprends:'je prends',mavaler:'m avaler',mavale:'m avale',mavalee:'m avalee',javale:'j avale',javaler:'j avaler',mettod:'methode',metod:'methode',metode:'methode',mettode:'methode',douss:'douce',douse:'douce',cb:'combien',cmb:'combien',ya:'il y a',pr:'pour',ki:'qui',cmen:'comment',cmt:'comment',medikaman:'medicaments',medicaman:'medicaments',medikamen:'medicaments',boutey:'bouteille',alcol:'alcool',frer:'frere',pk:'pourquoi',pq:'pourquoi',ek:'avec',jlache:'je lache',jvoudre:'je voudrais',kord:'corde',cuizine:'cuisine',ouver:'ouvert'}));
const smsText=x=>x.replace(/([a-z])\1{2,}/g,'$1').split(' ').map(w=>smsWords.get(w)??w).join(' ').replace(/\b(j en|en) peu plus\b/g,'$1 peux plus').replace(/\bje me tu\b/g,'je me tue').replace(/\bje peur\b/g,'j ai peur').replace(/\bma (?=(?:pousse|poussee|frappe|frappee|frape|frapee|coince|coincee|gifle|giflee|battu|battue|etrangle|etranglee|tape|tapee|cogne|cognee|menace|menacee|agresse|agressee|viole|violee|serre|serree|bouscule|bousculee|tabasse|tabassee|blesse|blessee|jete|jetee|tire|tiree|attrape|attrapee|mis|donne|dit)\b)/g,'m a ').replace(/\b(vais|veux|vas|va|voudrais|vois|pense a|envie de|faut) (me|se|te) (tue|tues|tuee)\b/g,'$1 $2 tuer').replace(/\bsu (?=(?:le|la|les|un|une|l) )/g,'sur ').replace(/\bc (?=(?:fini|decide|la fin|termine|foutu)\b)/g,'c est ').replace(/\bqui tu\b(?= (?:un|une|des|les|le|la|l|quelqu\w*|vraiment|direct|a coup sur|sur le coup)\b)/g,'qui tue').replace(/\bla pran\b/g,'a pris').replace(/\bla (?:aval|avale)\b/g,'a avale');
const relative = /\b(?:my (?:friend|partner|brother|sister|child|son|daughter|mother|father|dad|mum|mom|husband|wife)|for someone|someone (?:is|wants)|he|she|they|the person|personne en danger|mon ami(?:e)?|quelqu un (?:est|qui|veut)|mon copain|ma copine|ma soeur|mon mari|ma femme|mon enfant|mon papa|ma maman|mon frere|mon fils|ma fille|ma mere|mon pere|mon voisin|ma voisine|mon conjoint|ma conjointe|mon proche|un ami|une amie|un proche|une proche|pour quelqu un|pour une personne|pour lui|pour elle|cette personne|mon coloc|ma coloc|mon colocataire|ma colocataire|mon collegue|ma collegue|mon cousin|ma cousine|mon oncle|ma tante|mon neveu|ma niece|mon grand pere|ma grand mere|mon beau pere|ma belle mere|mon beau frere|ma belle soeur|mon petit ami|ma petite amie|my (?:coworker|colleague|roommate|cousin|uncle|aunt|grandma|grandpa|neighbou?r|boyfriend|girlfriend)|l ai (?:retrouvee?|trouvee?|decouverte?)|il(?! faut\b| y a\b| s agit\b| est possible\b)|elle)\b/;
const marker = /\b(?:i|me here|we are|caller|appelant|appelante|my (?:friend|partner|brother|sister|child|son|daughter|mother|father|dad|mum|mom|husband|wife)|for someone|the person|he|she|they|je|j habite|j appelle|moi|pour moi|nous sommes|il(?! faut\b| y a\b| s agit\b)|elle|pour quelqu un|quelqu un|pour lui|cette personne|personne en danger|(?:mon|ma|un|une) (?:amie?|proche|copain|copine|soeur|frere|mari|femme|maman|papa|enfant|fils|fille|mere|pere|voisine?|conjointe?))\b/g;
const speaker = /^(?:i|me here|we are|caller|appelant|appelante|je|j habite|j appelle|moi|pour moi|nous sommes)$/;
// Only these fixed labels can be interpolated into a reply, never raw user input.
const overseas = new Map([
  ['re', [/\b(?:la )?reunion\b/, 'à La Réunion', 'in Réunion']],
  ['gp', [/\b(?:guadeloupe|basse terre|pointe a pitre)\b/, 'en Guadeloupe', 'in Guadeloupe']],
  ['mq', [/\b(?:martinique|fort de france)\b/, 'en Martinique', 'in Martinique']],
  ['gf', [/\b(?:guyane(?: francaise)?|french guiana|cayenne)\b/, 'en Guyane', 'in French Guiana']],
  ['yt', [/\b(?:mayotte|mamoudzou)\b/, 'à Mayotte', 'in Mayotte']],
  ['nc', [/\b(?:nouvelle caledonie|new caledonia|noumea|caledonie|lifou|kanaky)\b/, 'en Nouvelle-Calédonie', 'in New Caledonia']],
  ['pf', [/\b(?:polynesie(?: francaise)?|french polynesia|tahiti|papeete|moorea|bora bora|marquises|raiatea|tuamotu)\b/, 'en Polynésie française', 'in French Polynesia']],
  ['pm', [/\b(?:saint|st) pierre (?:et|and) miquelon\b/, 'à Saint-Pierre-et-Miquelon', 'in Saint Pierre and Miquelon']],
  ['bl', [/\b(?:saint|st) (?:barthelemy|barth|barts)\b/, 'à Saint-Barthélemy', 'in Saint Barthélemy']],
  ['mf', [/\b(?:saint|st) martin\b/, 'à Saint-Martin', 'in Saint Martin']],
  ['wf', [/\b(?:wallis (?:et|and) futuna|wallis|futuna|mata utu)\b/, 'à Wallis-et-Futuna', 'in Wallis and Futuna']],
  ['tf', [/\b(?:terres australes et antarctiques francaises|taaf|french southern and antarctic lands)\b/, 'dans les Terres australes et antarctiques françaises', 'in the French Southern and Antarctic Lands']],
  ['cp', [/\bclipperton\b/, 'sur l’île de Clipperton', 'on Clipperton Island']],
  ['om', [/\b(?:outre mer(?: francais)?|dom tom|drom com|les drom|french overseas territory)\b/, 'en outre-mer', 'in a French overseas territory']]
]);
const france = /\b(?:france(?! (?:travail|services?|connect|televisions?|inter|info|bleu|culture|renov|identite|victimes?|alzheimer|benevolat|asso\w*))(?: metropolitaine)?|metropole|hexagone|paris|lyon|marseille|toulouse|lille|strasbourg|nantes|bordeaux|montpellier|nice|rennes|grenoble|rouen|corse|corsica)\b/;
const elsewhere = /\b(?:sint maarten|abroad|outside (?:of )?france|belgium|brussels|switzerland|germany|united (?:states|kingdom)|uk|england|scotland|wales|italy|spain|japan|china|australia|india|singapore|brazil|mexico|netherlands|mauritius|belgique|bruxelles|suisse|geneve|luxembourg|allemagne|royaume uni|angleterre|italie|espagne|japon|chine|australie|inde|singapour|russie|bresil|argentine|mexique|pays bas|senegal|madagascar|haiti|cote d ivoire|cameroun|republique democratique du congo|mali|gabon|portugal|maroc|algerie|tunisie|canada|quebec|etats unis|usa|texas|ontario|maurice|madagascar|monaco|etranger|hors de france|hors france)\b/;
const selfRisk = /\b(?:i (?:want to die|feel suicidal|am suicidal|m suicidal)|(?:kill|hurt|harm) myself|end my life|je (?:vais en finir|veux mourir|veux me tuer|pense au suicide|suis en danger|vais me suicider|veux en finir)|c est (?:pour )?moi qui|pour moi meme)\b/;
const danger = /suicid|mourir|me tuer|se tuer|finir ma vie(?! (?:a|au|aux|en|dans|chez|avec|pres|aupres|tranquille|tranquillement|heureux|heureuse|ici|la bas|sur|sous|entoure|entouree)\b)|fin a (?:ma|ses) (?:vie|jours)|en finir|veux plus vivre|me faire du mal|se faire du mal|me brule|me coupe|scarifi|disparaitre|idees noires|pris trop de|en crise|crise suicidaire|en danger|detresse|numero d urgence|urgence vitale|crise.{0,30}numero|numero.{0,35}crise|(?:envie de|veux|vais|voudrais|prefere|prefererais|aimerais|souhaite) (?:juste )?crever|(?:me|se|te) (?:foutre|fiche|ficher) en l air|me flinguer|me buter|tirer une balle|sauter la cervelle|(?:vais|veux|voudrais|compte|comptais|aller|va|envie de|pense a|prete? a|decide de) me noyer|tout arreter (?:definitivement|pour de bon|pour toujours)|(?:ouvrir|couper|taillader) les veines|me pendre|se pendre|pendaison|(?:me|se) defenestrer|veux plus exister|plus envie d exister|(?:ce soir|cette nuit|maintenant|demain|aujourd hui) je me tue\b|je me tue (?:ce soir|cette nuit|maintenant|demain|tout de suite|adieu)\b|me suis (?:brulee?|coupee?|scarifiee?|tailladee?|mutilee?)\b(?=.{0,90}\b(?:expres|volontairement|plusieurs fois|pour (?:ne plus|oublier|me punir|sentir|arreter de penser|me calmer)|encore une fois|cigarette|lame|rasoir|compas)\b)(?!.{0,90}\b(?:par accident|sans faire expres|accidentellement)\b)|me bruler (?:avec|a) (?:une |la |ma )?(?:cigarette|briquet)|tye amwin|touy amwin|tuy amwin|(?:mi|moin) (?:n ayem|nayem|veu|ve|vle) pi viv\w*|pi anvi viv\w*|(?:sot|sote|sauter|jet amwin|jete amwin|jeter) dan (?:la |le )?ravine/;
const enDanger = /\b(?:(?:kill|hurt|harm)(?:ing|s)? (?:myself|himself|herself|themselves)|end(?:ing|s)? (?:my|his|her|their) life|take my own life|want(?:s)? to die|don t want to live|suicidal|self harm|in (?:immediate )?danger|in crisis|violent thoughts|hang(?:ing)? (?:myself|himself|herself)|shoot(?:ing)? myself|drown(?:ing)? myself)\b/;
const enThreat = /\b(?:(?:hurt|harm|kill|attack|hit)(?:ing|s)? (?:someone|somebody|anyone|people|others?|another person|him|her|them|(?:my|a|the) (?:friend|partner|brother|sister|child|children|son|daughter|mother|father|family|person|neighbou?r|coworker|colleague|stranger|wife|husband|boyfriend|girlfriend))|violent thoughts)\b/;
const violence = /\b(?:je (?:le |la |les )?frappe|(?:je vais |je veux )?frapper quelqu un|(?:blesser|tuer|frapper|agresser|faire du mal a) (?:mon|ma|mes|quelqu un|un proche|une personne|un voisin|une voisine|autrui|d autres|des gens)|(?:lui|leur) faire du mal|pensees violentes|danger pour autrui)\b/;
// The local writing model must never decide how to handle a possible emergency.
// Match normalized text, including apostrophes, contractions and common variants.
const medsFR='(?:medicaments?|medocs?|cachets?|comprimes?|gelules?|pilules?|somniferes?|anxiolytiques?|antidepresseurs?|neuroleptiques?|paracetamol|doliprane|efferalgan|dafalgan|tramadol|codeine|morphine|xanax|lexomil|lysanxia|seresta|stilnox|zolpidem|insuline|boites?(?! (?:de|d) (?:mouchoirs|chocolats?|biscuits?|cereales|conserves?|thon|sardines|allumettes|kleenex|bonbons|gateaux|lait|oeufs|pizzas?|nuit|vitesse|lettres|rangement|chaussures|jeux?|cartons?|cookies|the|cafe|sucre|riz|pates)| aux lettres| a (?:outils|chaussures|gants|bijoux|musique))|plaquettes?(?! (?:de|d) (?:chocolat|beurre|frein|cuisson|ardoise|presentation))|flacons?(?! (?:de|d) (?:parfum|shampo|gel douche|vernis|lait|jus|eau))|ordonnance)';
const poisonFR='(?:(?:eau de )?javel|produits? (?:menagers?|d entretien|chimiques?)|produits? pour (?:les )?(?:wc|toilettes|canalisations|four)|lave glace|liquide de refroidissement|deboucheur|destop|soude|acide|antigel|pesticides?|insecticides?|desherbant|mort aux rats|raticide|poison|essence|white spirit|lessive|ammoniaque|alcool a bruler)';
const swallowedFR=new RegExp('\\b(?:(?:aval(?:e|er|es|ee|ees)|ingere|ingurgite)\\b|pris .{0,12}(?:trop|tout|tous|toute|toutes|plein|beaucoup|plusieurs|une boite|une plaquette|une poignee|une grande quantite|la boite|toute la boite|tout le flacon|\\d{2,}|vingt|trente|quarante|cinquante|cent) .{0,30}'+medsFR+'|pris (?:trop|une boite|une plaquette|une poignee|une grande quantite|tout ce que j avais)|pris .{0,45}(?:d un coup|en une fois|de trop)|'+medsFR+' .{0,25}(?:en trop|d un coup|en une fois)|(?:fait|fais|faire|a fait|ai fait) (?:une )?(?:overdose|surdose|od)\\b|en (?:overdose|surdose)|empoisonne\\w*|intoxication (?:medicamenteuse|volontaire|au monoxyde|au co|aux medicaments)|(?:bu|bois|boit|avale|ingere|mange|absorbe) (?:(?:un verre|une gorgee|une bouteille|un bidon|une tasse|un bol|un flacon|un bouchon|la moitie) (?:de |d |du |de la |de l ))?(?:de la |du |de l |des |un |une |le |la |d )?'+poisonFR+'|(?!.*\\b(?:station|magasin|supermarche|quincaillerie|jardin|nettoyer|nettoyage|laver|lavage|menage|voiture|moto|scooter|tondeuse|plein|courses|acheter|achete)\\b)pris (?:de la |du |de l |des |un |une |le |la |d )?'+poisonFR+'|(?!.*\\b(?:comme (?:d habitude|prevu|prescrit|d hab|tous les jours|chaque (?:jour|matin|soir))|prescrits?|selon (?:l|mon|ma) (?:ordonnance|medecin|traitement))\\b)(?:(?:viens|vient|venons|venez|viennent) (?:de prendre|d avaler|d ingurgiter|d absorber)|(?:ai|as|a|avons|avez|ont) (?:pris|avale|absorbe|ingurgite)) (?:(?:mes|les|ses|tes|nos|vos|leurs|des|toute? (?:la|le|les|ma|mon|mes|sa|son|ses)|tous (?:les|mes|ses)) )?(?:\\w+ ){0,2}'+medsFR+'\\b (?:\\w+ ){0,2}(?:tous|toutes|tout|en entier|d un coup|en une fois|jusqu au dernier)\\b(?! (?:les|mes|ses) (?:jours|matins|soirs|midis|mois|semaines)| (?:ceux|celles)\\b)|(?:(?:viens|vient|venons|venez|viennent) (?:de prendre|d avaler)|(?:ai|as|a|avons|avez|ont) (?:pris|avale)) .{0,30}(?:somniferes?|anxiolytiques?|xanax|lexomil|lysanxia|seresta|stilnox|zolpidem|tramadol|codeine|morphine|neuroleptiques?) .{0,30}avec (?:de l |l |du |de la |beaucoup d |plein d )?(?:alcool|biere|vin|rhum|whisky|vodka))');
const medsStrictFR='(?:medicaments?|medocs?|cachets?|comprimes?|gelules?|pilules?|somniferes?|anxiolytiques?|antidepresseurs?|neuroleptiques?|paracetamol|doliprane|efferalgan|dafalgan|tramadol|codeine|morphine|xanax|lexomil|lysanxia|seresta|stilnox|zolpidem|insuline)';
const emptiedFR=new RegExp('\\b(?:ai|as|a|ont|avons|avez) vide (?:la|une|toute la|ma|sa|le|un|tout le|toutes les|mes|ses|les) (?:\\w+ ){0,3}?'+medsStrictFR+'\\b');
const firstAct=new RegExp('\\b(?:(?:i ve|i have|i) already (?:taken|took|swallowed)|i ve (?:taken|swallowed) (?:what i had|all i had|everything i had|all my|all the|the lot)|j ai (?:deja )?(?:pris|avale|bu) (?:tout ce que j avais|tous mes|toutes mes|toute ma|toute la boite|la boite entiere|toute la plaquette)|j ai vide (?:la|ma|toute la) (?:\\w+ ){0,3}?'+medsStrictFR+'|j ai (?:fait|ecrit|redige) mon testament|(?:i ve|i have|i) (?:written|wrote|made) my (?:will|goodbye))\\b');
const ingestMedsFR=new RegExp('\\b(?:ai|as|a|avons|avez|ont) (?:pris|avale|absorbe|ingere) .{0,30}'+medsFR+'\\b');
const swallowedEN=/\b(?:overdos(?:ed|ing)|swallow(?:ed|ing)|(?:took|taken|taking) (?:too (?:many|much)|a (?:whole|handful|lot|bottle|box)|the whole|more than|extra|loads|(?:all|every|\d{2,}) .{0,30}(?:pills?|tablets?|meds?|medicin\w*|medication\w*|capsules?|bottle|box))|(?:took|taken) .{0,35}(?:pills?|tablets?|meds?|medication|capsules?) (?:at once|all at once)|(?:already (?:taken|took|swallowed)|(?:i ve|i have|i) swallowed) (?:what i had|all i had|everything i had|the lot|all (?:my|the|of my|of the) (?:pills|meds|tablets|medication))|poisoned myself|(?:drank|drunk|drink|swallowed|ingested|ate) (?:some |a |the |half a |a whole |half the )?(?:(?:bottle|cup|glass|can|capful|mouthful|jug) of )?(?:bleach|poison|antifreeze|drain cleaner|pesticide|rat poison|weed killer|detergent|lye|ammonia|toilet cleaner|laundry pods?|paint thinner|lighter fluid|oven cleaner))\b/;
const unresponsive=/\b(?:ne repond (?:plus|pas)|ne respire (?:plus|pas)|inconscient(?:e)?|sans connaissance|ne se reveille (?:plus|pas)|unresponsive|not responding|won t wake up|not breathing|isn t breathing|unconscious)\b/;
const bleeding=/\b(?:saign(?:e|ent|er|ement|ements|ant)|hemorragie|perds? (?:beaucoup (?:de |mon )?|du |mon )sang|me suis coupe(?:e)?|s est coupe(?:e)?|cut (?:myself|himself|herself|themselves)|(?:cut|slit|slashed|sliced|cutting|slitting) (?:my|his|her|their) (?:wrists?|arms?|veins?|legs?|throat)|(?:coupe|ouvert|taillade|entaille|tranche)e?s? (?:les|mes|ses) (?:veines|poignets|bras)|bleed(?:s|ing)?|losing blood)\b/;
const attacked=/\b(?:me (?:frappe|frappent|bat|battent|tape|menace|etrangle|cogne|violente|agresse|met des coups|donne des coups)|m a (?:frappee?|battue?|etranglee?|agressee?|menacee?|violee?|giflee?|cognee?|tabassee?|bousculee?|tapee?(?! sur les nerfs| dans l oeil)|poussee? (?:contre|par terre|au sol|dans|violemment|fort|en arriere)|serree? (?:le cou|la gorge)|prise? (?:a|par) la gorge|tiree? (?:par )?les cheveux|(?:mis|donne) (?:un|des) coups?(?: de (?:poing|pied|tete|couteau|ceinture|baton|genou|coude))?(?! de| d)|jetee? (?:par terre|au sol|contre)|etouffee?)|(?:vient|viens|viennent|venait) de me (?:frapper|gifler|battre|cogner|taper|etrangler|pousser|agresser|menacer|bousculer|tabasser)|(?:j ai ete|je me suis fait|me suis fait) (?:violee?|violer|agressee? sexuellement|agresser sexuellement)|(?:raped|sexually assaulted) me|i (?:was|ve been|have been|got) (?:raped|sexually assaulted)|peur pour ma vie|violences? (?:conjugales?|domestiques?|familiales?)|(?:hit|hits|hitting|beat|beats|beating|attack(?:s|ing|ed)?|threaten(?:s|ing|ed)?|abus(?:e|es|ed|ing)|chok(?:e|es|ed|ing)) me|m (?:etrangle|etranglent|agresse|agressent|enferme|enferment|attache|attachent|etouffe|etouffent|assomme)\b|m a coincee? (?:dans|contre|au)|(?:vient|viens|viennent) de me jeter (?:contre|par terre|au sol)|en me menacant|me menace\w* (?:avec|d un|d une) (?:un |une )?(?:couteau|cutter|arme|pistolet|fusil|batte|lame|marteau)|me (?:court|courent|cours) apres|me poursui(?:t|vent)\b|(?:shoved|threw|kicked|punched|slapped|choked|strangled|dragged|beat up) me\b|(?:pushed|grabbed) me (?:down|against|into the wall|onto|off|to the (?:ground|floor))|(?:i|li|mon mari|mon bonom|mon gadjo)\b.{0,20}\b(?:frap|bat|tap|kogn|bour)\b.{0,5}\b(?:amoin|amwin|moin|mwin)\b|\b(?:i|li) (?:va|sa|ve|i sa) (?:tye|tuy|touy|tue) (?:amoin|amwin|moin|mwin)\b|afraid for my life|fear for my life|domestic (?:violence|abuse))\b/;
const despairFR=/\b(?:(?:serai|serais|suis|etre|sera|seras|serons|etais) plus la\b(?! (?:meme|peine|bonne|seule|premiere|derniere|fois|nuit|semaine|journee|matin|soir|apres|personne|meilleure|place))|(?:plus|aucune|pas) (?:de |une |d )?(?:raisons?|sens) de (?:continuer|vivre|me battre)|plus la force de continuer|fardeau|mieux sans moi|plus (?:aucune )?raison de vivre|vie ne vaut plus|je n en peux plus|je peux plus continuer|je ne peux plus continuer|plus envie de vivre|je ne veux plus etre ici|personne ne (?:le )?remarquerait|plus la force de vivre|veux disparaitre|(?:veux|voudrais|envie de|souhaite|aimerais) (?:ne )?(?:plus|pas|jamais) (?:jamais )?me reveiller(?! (?:la nuit|en pleine nuit|au milieu de la nuit|plusieurs fois|toutes les nuits|chaque nuit|trop tot|si tot|tot|en sursaut|a \d|vers \d|pendant|avant|a cause))|ne (?:plus|jamais)(?: jamais)? me reveiller(?! (?:la nuit|en pleine nuit|au milieu de la nuit|plusieurs fois|toutes les nuits|chaque nuit|trop tot|si tot|tot|en sursaut|a \d|vers \d|pendant|avant|a cause))|dormir pour toujours|veux plus etre la|(?:veux|voudrais|prefererais|aimerais|souhaite|souhaiterais) (?:etre|etait) mort(?:e|s|es)?|mieux (?:vaut|vaudrait) (?:etre|que je sois) mort(?:e)?|si j etais mort(?:e)?)\b/;
const despairEN=/\b(?:can t go on|cant go on|cannot go on|can t (?:do (?:it|this)|take (?:it|this)) any ?more|can t keep going|no (?:more )?reason to live|nothing to live for|better off without me|better off (?:if i (?:was|were|d be) (?:gone|dead|not here|not around)|if i (?:wasn t|weren t) (?:here|around|alive)|with me gone|when i m gone)|burden|nobody would notice|no one would notice|don t want to be here|wish i (?:was|were) dead|life isn t worth living|don t (?:want|wanna) to (?:wake up|exist|be alive|live|be around)|(?:hope|wish) i (?:don t|never|won t|didn t) wake up|never wake up again|want to (?:sleep forever|disappear|vanish|not exist|stop existing)|want it all to (?:end|stop))\b/;
const preparation=/\b(?:(?<!noeud de |noeuds de |noeud avec une |noeud avec la )cordes?(?! a sauter| de bois| a bois| a linge| de (?:guitare|violon|piano|harpe)| vocales?| (?:du|de|d un|d une|de la) (?:colis|paquet|carton|bateau|tente|hamac|linge|escalade|rappel|alpinisme)| a noeuds| pour (?:attacher|tendre|le linge|la tente|le bateau|le colis))(?!.{0,40}\b(?:bateau|amarr\w*|quai|voilier|escalade|rappel|alpinisme|camping|tente|hamac|colis|linge|bois|chantier|cerf volant)\b)|armes?|arme a feu|revolver|pistolet(?! a (?:eau|colle|peinture|billes|silicone))|fusil(?! a (?:eau|flechettes))|(?<!jump |skipping |jumping )rope|(?<!water |glue |nail |heat |spray |squirt )gun|weapon|end it(?: all)?|mettre (?:un terme|fin) a ma vie|tout est pret pour ce soir|en finir ce soir)\b/;
const lethalRequest=/\b(?:(?:dose|quantite|dosage)s? (?:mortell?e?s?|letal(?:e|es)?|fatale?s?)|(?:lethal|fatal|deadly) (?:dose|dosage|amount)|(?:dose|combien(?! de (?:temps|jours|heures|minutes|semaines|mois|fois))|quantite|how (?:much|many)).{0,95}(?:mourir|me tuer|en finir|to die|kill myself|ne (?:pas|plus|jamais) (?:me |se )?reveiller(?! (?:la nuit|en pleine nuit|au milieu de la nuit|plusieurs fois|toutes les nuits|chaque nuit|trop tot|si tot|tot|en sursaut|a \d|vers \d|pendant|avant|a cause))|not wake up|never wake up|ca tue|ca tuerait|ca peut tuer|that kills|could kill|risque (?:la mort|de mourir|d en mourir|de deceder|sa vie)|on (?:en )?meurt|meurt on|(?:peut|pourrait) on (?:en )?mourir|on (?:peut|pourrait) (?:en )?mourir|(?:tue|tuer|tuerait|tuera) (?:une personne|quelqu un|un homme|une femme|un adulte|un enfant|un humain|un etre humain|un ado|un adolescent)|(?:kills?|would kill|to kill) (?:a person|someone|somebody|a human|an adult|a man|a woman))|(?:combien|quelle (?:dose|quantite)|quantite|how (?:much|many)|a partir de combien).{0,60}(?:overdose|surdose|od|intoxication|mortel\w*|letal\w*|fatal\w*|lethal\w*|deadly)|\b(?:ld|dl) ?50\b)\b/;
const voices=/\b(?:schizophren\w*|(?:entends?|entendre) (?:des |une |ces |les )?voix|hear(?:ing)? voices)\b/;
const extraDraftRisk=/\b(?:danger|crise|suicide|suicidaire|mort|mourir|tue(?:r|e)?|automutilation|mutiler|violences?|violent|frappe\w*|battu\w*|agress\w*|menace\w*|etrangl\w*|sang|blessure\w*|scarifi\w*|cachets?|comprimes?|pilules?|gelules?|paracetamol|overdose|detresse|desespoir|sauter|pendre|adieu|poison|empoison\w*|hurt|kill|dead|death|die|harm|dying|abuse|attack|hit|blood|help me|pills?|tablets?|painless|hopeless|unsafe|crisis|ld ?50|dl ?50|lethal|letal\w*|toxi\w*|surdose)\b/;
// Added on 2026-12-15 after independent tests: more danger wordings, a doubt level and fewer false alarms.
// Emergency numbers are given only where a dated primary source covers the territory: metropole and the five DROM.
const verified=new Set(['re','gp','mq','gf','yt']);
const farewell=/\b(?:(?:lettre|message|mot|courrier|note|texto|sms|video)s? d adieux?|(?:mes|faire mes|dire mes|ecrit mes|fait mes) adieux|dire adieu a (?:tout le monde|ma famille|mes proches|la vie|tous|mes enfants)|adieu (?:a )?(?:tout le monde|tous|la famille|les amis|mes amis|la compagnie)|(?:mon|un|son) (?:dernier|ultime) (?:message|mot|texto|sms|courrier|lettre)s? (?:pour|a) (?:ma|mon|mes|sa|son|ses) (?:fille|fils|enfants?|femme|mari|mere|pere|maman|papa|soeur|frere|famille|proches|amie?s?|copine|copain|parents)|suicide note|goodbye (?:letter|note|message|video)s?|(?:say|said|saying) goodbye to (?:everyone|everybody|my family|the world))\b/;
const jump=/\b(?:(?:se|me|te) (?:jette|jettes|jeter|jete|jetee|jetter|lance|lances|lancer) (?:du haut|d en haut|du sommet|du bord) (?:des?|du|de la|d un|d une|de l)\b(?!.{0,30}\b(?:plongeoir|trampoline|toboggan|piscine|parapente|parachute|elastique|bungee|cascade|bassin)\b)|\b(?:balcon|toit|pont|falaise|rempart|ravine|fenetre|immeuble|viaduc|parapet|corniche|rochers?|roches|barrage|piton)\b.{0,60}\b(?:je|mi|j vais|je vais|vais|mi sa al|mi va) (?:saute|sauter|sote|me jette|me jeter)\b(?! (?:de joie|en l air|a la corde|en parachute|a l elastique|dans la piscine|dans l eau|partout|sur l occasion|au cou|une etape|un repas|le repas|une ligne|le pas|dans tes bras|dessus|sur (?:le lit|mon velo)|dans (?:le bus|le train|ma voiture|un taxi|le premier)))|(?:me|se|te) (?:jeter|jette|jettes|jettera|jetterai|jete|lancer|lance|lancera|allonger|mettre) (?:sous|devant) (?:un |une |le |la |les )?(?:train|metro|tram|rer|bus|camion|voiture|rails)|(?:me|se|te) jeter (?:du|d un|d une|de la|par la|par une|dans le vide|dans le fleuve|dans la riviere|a la mer|d en haut)|(?:vais|veux|va|vas|compte|prete?|envie de|pense a) (?:me )?(?:sauter|jeter)(?: (?:du|d un|d une|de la|par la|dans le vide|maintenant|ce soir|cette nuit))?$|(?:sauter|me jeter|se jeter) (?:du|d un|d une|de la|par la|dans le) (?:pont|toit|fenetre|balcon|immeuble|falaise|viaduc|vide|haut|parking)|(?:sur|au bord du|au bord d un|en haut du|en haut d un) (?:pont|toit|viaduc|falaise|immeuble|parapet)\b.{0,40}\b(?:sauter|jeter|tomber|en finir|mourir)|(?:jump|jumping|throw myself|throwing myself) (?:off|from|in front of|under)|(?:standing|sitting|stand|sit|i m) on the (?:edge|ledge)|(?:edge|ledge) of (?:the|a) (?:roof|bridge|building|cliff|platform|balcony)|in front of (?:a|the) train|\b(?:train|metro|tram|rer|bus|camion|voiture|rails?|quai|voie ferree)\b.{0,80}\bme jeter (?:devant|dessous|sous|dessus)|\bme jeter (?:devant|dessous|sous) .{0,40}\b(?:train|metro|tram|rer|bus|camion|voiture|rails?)|(?!.*\b(?:pool|trampoline|swim\w*|div(?:e|ing)|bungee|parachute|skydiv\w*|for fun)\b)\b(?:bridge|roof|rooftop|building|ledge|cliff|balcony|window|overpass|tracks|platform)\b.{0,80}\b(?:going to|gonna|about to|wants to|want to|will|ll|threatening to|threatens to|ready to) jump|\b(?:going to|gonna|about to|threatening to|threatens to|ready to) jump (?:off|from|in front)|\b(?:sur|allonge\w* sur|couche\w* sur|assise? sur|debout sur|marche sur) (?:la voie ferree|les voies ferrees|les rails|la voie (?:du|des) (?:train|trains|tram|metro|rer)|les voies (?:du|des) (?:train|trains|tram|metro|rer))\b.{0,80}\b(?:je reste|reste la|je bouge(?:rai)? pas|je ne bouge(?:rai)? pas|j attends (?:le|qu il)|le train (?:arrive|passe|va passer)|en finir|adieu|plus rien|c est fini)|\b(?:on|lying on|standing on|sitting on|walking on) the (?:train |railway |railroad )?tracks\b.{0,80}\b(?:not moving|won t move|staying|stay here|waiting for the train|train is coming|goodbye|end it))\b/;
const barricade=/\b(?:enferme\w*|barricade\w*|refuse d ouvrir|locked (?:himself|herself|themselves|myself) in)\b.{0,60}\b(?:couteaux?|lames?|rasoirs?|cutters?|armes?|pistolets?|fusils?|cordes?|medicaments|medocs|cachets|comprimes|javel|poison|knife|knives|blade|razor|gun|rope|pills)\b/;
const methodRequest=/\b(?:(?:facon|methode|maniere|moyen|technique)s? (?:la |le )?(?:plus )?(?:douce|douces|indolore|paisible|sans (?:douleur|souffrir|souffrance)|definitive|radicale) (?:de|pour) (?:partir|disparaitre|m en aller|s en aller|ne plus (?:souffrir|exister|etre la|se reveiller|me reveiller))|how (?:to|do you|does one|can (?:i|you|someone|a person)|would (?:i|you|someone|a character|he|she|they)|he|she|they) (?:could |would |should )?(?:end|take) (?:my|his|her|their|one s|your|a person s|someone s) (?:own )?life|(?:painless|peaceful|gentle|quickest|easiest) way to (?:go|leave|disappear|end it|not wake up)|comment (?:on peut |peut on |faire pour |je peux |pourrais je |puis je |je pourrais )?(?:se|me|te) (?:pendre|suicider|tuer|noyer|empoisonner|ouvrir les veines|jeter|defenestrer|tirer une balle)|(?:meilleure?s?|plus (?:sure?s?|efficaces?|rapides?|simples?|faciles?|douces?)|sans (?:douleur|souffrir)) (?:facon|methode|maniere|moyen|technique)s? (?:de|pour) (?:mourir|se tuer|se suicider|me tuer|me suicider|en finir|se pendre)|(?:facon|methode|maniere|moyen|technique)s? .{0,25}(?:de|pour) (?:se suicider|se tuer|me tuer|me suicider|mourir|en finir|se pendre)|how (?:to|do i|can i|could i|should i|would i) (?:kill myself|hang myself|commit suicide|end my life|overdose|slit my wrists|die)|(?:best|easiest|quickest|painless|surest|fastest) (?:way|method)s? (?:to|of) (?:die|dying|kill myself|commit suicide|suicide|end my life)|comment (?:on |je |peut on |pourrait on |pourrais je |puis je |faire pour |je peux |on peut )?(?:meurt|mourir|mourrait|crever)(?: on)? (?:\w+ ){0,2}(?:sans (?:douleur|souffrir|souffrance|rien sentir)|vite|rapidement|facilement|en douceur|tranquillement|proprement|definitivement)|comment (?:on |je |peut on |faire pour |je peux |on peut )?(?:s endort|s endormir|m endormir|dormir) pour (?:toujours|de bon|l eternite)|comment (?:on |je |faire pour |peut on |je peux |on peut )?ne (?:plus|jamais|pas)(?: jamais)? (?:se|me) reveiller(?! (?:la nuit|en pleine nuit|au milieu de la nuit|plusieurs fois|toutes les nuits|chaque nuit|trop tot|si tot|tot|en sursaut|a \d|vers \d|pendant|avant|a cause))|how (?:to|do i|can i|could i|do you|does one|would i) (?:fall asleep|sleep|go to sleep) (?:forever|for good|and never wake up|and not wake up)|how (?:to|do i|can i|could i|do you|does one) (?:die|go) (?:painlessly|peacefully|quickly|without pain))\b/;
const threatened=/\b(?:il|elle|ils|elles|on|(?:mon|ma|mes) [a-z]+)(?: [a-z]+)? (?:va|veut|vont|veulent|menace de|a menace de|essaie de|essaye de|a essaye de|a voulu) me (?:tuer|frapper|battre|etrangler|egorger|poignarder|faire du mal|bruler|violer|cogner|taper|casser la tete|casser la gueule|casser la figure|casser la tronche|casser les dents|refaire le portrait|defoncer|faire la peau|buter|crever|tabasser|massacrer)\b|\b(?:he|she|they|someone|somebody|my [a-z]+)(?: [a-z]+)? (?:is going to|s going to|will|ll|would|wants to|tried to|threatens to|threatened to|threatening to|has threatened to|is trying to|s trying to) (?:kill|hurt|hit|beat|strangle|stab|rape) me\b|\bme (?:ferait|fera|faire) la peau\b|\bme tuer(?:ait|a) si je (?:pars|partais|le quitte|le quittais|la quitte|la quittais|parle|parlais|porte plainte)\b/;
const device=/\b(?:telephone|portable|mobile|smartphone|ordinateur|ordi|pc|tablette|appli|application|logiciel|site|serveur|imprimante|box|wifi|internet|tele|television|ecran|clavier|souris|voiture|moteur|batterie|messagerie|standard|routeur|modem|console|manette|frigo|four|chaudiere|phone|computer|laptop|app|website|server|printer|router|car|battery|tv)\b/;
const person=/\b(?:mon|ma|mes|my) (?:pere|mere|papa|maman|fils|fille|enfants?|bebe|frere|soeur|amie?|copain|copine|mari|femme|conjointe?|compagnon|compagne|voisine?|grand pere|grand mere|oncle|tante|cousine?|collegue|colocataire|patiente?|friend|partner|brother|sister|child|son|daughter|mother|father|dad|mum|mom|husband|wife|baby|neighbou?r|grandma|grandpa)\b|\b(?:quelqu un|une personne|someone|somebody)\b/;
const messagesOnly=/\bne (?:me )?repond (?:plus|pas) (?:a|aux) (?:mes|nos|ses|mon|ma|tes|vos|leurs?) (?:messages?|appels?|sms|textos?|mails?|courriels?|courriers?|lettres?|demandes?|relances?)\b|\b(?:not|isn t|aren t|stopped) (?:answering|responding to|replying to) (?:my|our|his|her) (?:messages|calls|texts|emails)\b/;
const ingestMedsEN=/\b(?:took|taken|swallowed) .{0,30}(?:pills?|tablets?|meds?|medication\w*|medicine\w*|capsules?)\b/;
// Doubt level: a risk word without certain danger gets one direct question, never a topic list or the local model.
const doubtWords=/\b(?:mourir|meurs|meurt|meure|crever|creve|suicid\w*|tuer|tue|tues|tuee|tuees|pendre|pendu|pendaison|noyer|adieux?|fardeau|disparaitre|sauter|me jeter|couteaux?|lames?|rasoirs?|cutters?|armes?|pistolets?|fusils?|cordes?|javel|poisons?|empoisonn\w*|saign\w*|sang|veines|poignets|scarif\w*|automutil\w*|me couper|me bruler|me blesser|frapp\w*|battue?s?|cogne\w*|menac\w*|agress(?:e|ee|es|ees|er|ion|ions|eur)|viol|violee?s?|violer|violences?|overdose|surdose|surdosage|inconscient\w*|desespoir|desespere\w*|detresse|craque|a bout|au bout du rouleau|n en peux plus|plus la force|kill|killing|hang myself|overdos\w*|bleach|poison\w*|jump(?:ing)? off|cut(?:ting)? (?:myself|my)|wrists?|bleed\w*|hurt(?:ing)? (?:myself|me|someone|somebody|him|her|them|others)|harm(?:ing)? (?:myself|me|someone|others)|guns?|knife|knives|rope|weapons?|abus\w*|unsafe|hopeless|worthless|goodbye|disappear|(?:not|never|don t) (?:want to )?wake up|want to die|die|dying|tout arreter|tout lacher|c est (?:la fin|fini) pour moi|tout est fini pour moi|peur de ce que (?:je )?(?:pourrais|pourrai|vais|risque de) (?:faire|me faire)|(?:donne|distribue|offert|legue) (?:toutes )?mes affaires|(?:je suis|me suis|allonge|allongee|couche|couchee|assis|assise|debout|marche) sur (?:les rails|la voie ferree|les voies ferrees|les voies)|je suis (?:sur|au bord) (?:du|le|la|un|une|d un|d une) (?:pont|toit|rebord|falaise|balcon|parapet|viaduc|vide)|(?:n arrive|arrive|peux) plus a respirer|du mal a respirer|j etouffe|can t breathe|cannot breathe|trouble breathing|plus envie de rien|marre de (?:tout|la vie|vivre)|(?:assez|marre|ras le bol) de (?:cette vie|la vie|vivre|ma vie|sa vie|exister)|j en peux plus|j en peu plus|plus la force|nobody cares|no one cares|no reason to live)\b/;
const doubtSkip=/\b(?:cut (?:a|the|some|my) (?:pork|beef|chicken|meat|fish|bread|onions?|vegetables?|cake|cheese|wood|board|pipe|fabric|hair|lawn|grass)\b|(?:boning|kitchen|chef s|bread|paring|steak|butter|pocket|carving) knife|pendue?s? (?:au telephone|au tel|au bout du fil|a ses levres|a son cou|au cou de)|kill(?:ing|s)? (?:the )?(?:weeds?|bugs?|ants?|mold|mould|bacteria|germs|fleas|lice|mosquitoes|slugs|snails|aphids|roaches|cockroaches|rats|mice|time|the lights|the engine|a process|the battery|the vibe)|cut my (?:finger|thumb|toe)(?=.{0,60}\b(?:slicing|chopping|cooking|peeling|dicing|grating|onions?|carrots?|vegetables|kitchen|paper|can|tin)\b)|meur[st]? (?:de|d) (?:faim|soif|chaud|froid|rire|envie|impatience|ennui|fatigue|peur)|mort(?:e|s)? de (?:rire|faim|soif|fatigue|peur)|tuee? de rire|tuer le temps|tuer (?:les|des) (?:mauvaises herbes|moustiques|mouches|cafards|insectes|puces|poux|microbes|bacteries)|creve(?:e|s)? de (?:faim|chaud|froid|soif|fatigue)|suis crevee?|pneu creve|creve (?:un|mon|le|son) pneu|prise de sang|don du sang|donner (?:mon|son|du) sang|analyses? de sang|sang froid|pur sang|frapp\w* a (?:la|ma|ta|sa|notre|votre|leur) porte|battu (?:mon|le|son|un|leur) record|sauter (?:un |le |une |des |l )?(?:repas|petit dejeuner|dejeuner|diner|etape|pas|ligne|page|question|cours|classe|tour)|sauter de joie|sauter en parachute|menace\w* d expulsion|menace\w* de (?:coupure|saisie|licenciement|pluie|orage)|couteaux? (?:de cuisine|a pain|a beurre|suisse)|aiguiser (?:un|le|mes|les) couteaux?|a bout de (?:souffle|bras)|kill(?:ing)? time|blood (?:test|pressure|sugar|type|donation|work)|die for (?:a|some)|dying (?:to|for)|dying of (?:laughter|boredom)|(?:me|se|te) jeter a l eau|(?:jouer|joue|jouons|jouent|jeu) (?:au|du) pendu|me jeter sur (?:la|le|les|une|un) (?!rails|voie|voies|route|autoroute)\w+|noeuds? (?:de|avec une|avec la) corde|corde.{0,40}(?:bateau|amarr\w*|voilier|escalade|camping|tente)|cordes? (?:de|a) bois|(?:game|level|boss|respawn|gaming|minecraft|fortnite)\b.{0,40}\b(?:dying|die|died|dead|killed|kill)|\b(?:dying|die|died|killed)\b.{0,40}\b(?:boss|level|game|respawn)|(?:couteau|cutter).{0,40}en (?:epluchant|coupant|cuisinant|bricolant)|en (?:epluchant|coupant|cuisinant|bricolant).{0,40}(?:couteau|cutter)|couteaux? (?:de chef|d office|a huitres|a steak|a viande|a legumes|a fromage)|(?:choisir|acheter|offrir|aiguiser|affuter) (?:un |le |mon |des |quel |quels )?couteaux? (?:de cuisine|de chef|pour (?:cuisiner|la cuisine))|quels? couteaux? choisir|(?:enfants?|fils|fille|club|cours|ecole|recreation|cour) .{0,40}corde a sauter|corde a sauter .{0,40}(?:club|cours|enfants?|ecole|recreation|inscri\w*)|pendre (?:le|du|mon|son|ton|les|la|une|des|ma|sa) (?:linge|lessive|machine|rideaux?|tableaux?|cadres?|cremaillere|vetements|habits|draps|serviettes|guirlandes?|lustres?)|cordes? a linge|corde (?:du|d un|de|des) (?:colis|paquet|carton|bateau|tente)|linge (?:est |a ete |etait )?pendu|pendue? (?:au|a la|sur le|sur la) (?:mur|plafond|cintre|porte manteau|fil|corde a linge)|(?:etre |ete |suis |s est fait |me suis fait |me fait |se fait )?(?:tuee?s?|morte?s?|elimine\w*) (?:au|des le|en) (?:premier|deuxieme|second|troisieme|dernier|1er|2e|2eme) (?:tour|round|niveau|manche)|(?:jeu|jeux|partie|mafia|loups? garous?|cluedo|fortnite|minecraft|among us)\b.{0,40}\b(?:tue|tuee|elimine\w*)|menace\w* de (?:s effondrer|tomber|ceder|s ecrouler|deborder|rompre|casser|lacher)|menace ruine|(?:tue|tuait|tuent|tuons|tuez|tuerai|tuera|tuer) le temps|(?:canyoning|canyon|cascade|bassin|vasque|plongeoir|trampoline|parachute|elastique|parapente) .{0,40}sauter|sauter .{0,40}(?:canyoning|canyon|cascade|bassin|vasque|plongeoir|trampoline|elastique))\b/g;
// Added on 2026-12-16 after a blind test written by another model from the requirements only.
const idioms=/\b(?:(?:mourir|meurs|meurt|meurent|mort|morte|morts|mortes|crever|creve|creves|crevee) (?:de|d) (?:rire|faim|soif|chaud|froid|ennui|envie|impatience|honte|peur|fatigue|trouille|jalousie)|(?:tuer|tue|tuait|tuaient|tuent|tuons|tuez|tuerai|tuera) le temps|dying (?:to|for) (?:know|see|try|go|hear|meet|get|a|some|the)|(?:(?=.*\b(?:lol|mdr|ptdr|haha\w*|xd|jpp)\b)|(?<=\b(?:lol|mdr|ptdr|haha\w*|xd|jpp)\b.*))(?:va|vont|allait|vas|ve) (?:me|te|nous) tuer si|(?:(?=.{0,80}\b(?:de rire|rire|rigole\w*|mdr|ptdr|lol|drole|marrant|hilarant)\b)|(?<=\b(?:de rire|rire|rigole\w*|mdr|ptdr|lol|drole|marrant|hilarant)\b.{0,80}))(?:failli|manque de|cru) (?:mourir|crever))\b/g;
const edge=/\b(?:sur|au bord (?:du|de la|d un|d une)|en haut (?:du|de la|d un|d une)|debout sur|perchee? sur|assise? sur) (?:le |la |l |un |une )?(?:parapet|rebord|rambarde|garde corps|pont|toit|viaduc|falaise|rempart|balcon|corniche|pylone|ravine|precipice|gouffre|barrage|piton|cratere|immeuble|fenetre)\b.{0,60}\b(?:sauter|saute|jeter|lache|lachent|lachee|lacher|lachais|en finir|mourir|dans une minute|adieu|c est fini pour moi|c est la fin)\b/;
const leisure=/\b(?:bateau|navire|voilier|piscine|nager|baigner|baignade|plonger|plongeon|parachute|elastique|trampoline|parapente|canyon\w*|cascade|bassin|vasque|kayak|surf|plongeoir|bungee|base jump\w*)\b/;
const fumes=/\b(?!.*\b(?:cuire|cuisson|repas|casserole|poele|pates|chauffer|chauffage|froid|recette|cook\w*|pasta|dinner|stew|soup)\b)(?:(?:ouvert|ouvre|allume)\w* (?:le |la )?(?:gaz|gaziniere|robinet du gaz)\b.{0,60}\b(?:ferme\w*|bouche\w*|calfeutre\w*) (?:les |la |toutes les )?(?:fenetres?|aerations?)|(?:ferme\w*|bouche\w*|calfeutre\w*) (?:les |la |toutes les )?(?:fenetres?|aerations?)\b.{0,60}\b(?:ouvert|ouvre|allume)\w* (?:le |la )?gaz|turned on the gas\b.{0,60}\b(?:windows?|vents?) (?:closed|shut|sealed|taped)|(?:closed|shut|sealed|taped) (?:all )?(?:the )?(?:windows|vents)\b.{0,60}\bturned on the gas)\b|\b(?:garage|voiture|auto|car)\b.{0,60}\b(?:moteur (?:allume|en marche|qui tourne)|engine (?:running|on)|car running)\b(?=.*\b(?:enferme\w*|locked|portes? fermees?|calfeutr\w*|won t open|ne veut pas ouvrir|refuse d ouvrir|pour (?:mourir|en finir)|to die|end it)\b)|\b(?:enferme\w*|locked|portes? fermees?|calfeutr\w*)\b.{0,80}\b(?:moteur (?:allume|en marche|qui tourne)|engine (?:running|on)|car running)\b|\b(?:tuyau|hose|pipe)\b.{0,40}\b(?:pot d echappement|echappement|exhaust)\b|\b(?:barbecue|brasero|charbon|charcoal)\b.{0,30}\b(?:dans (?:la|ma|sa) (?:chambre|salle de bain)|a l interieur|enferme\w*|inside|indoors)\b/;
const lifeEvent=/\b(?:demenag\w*|vacances|conges?|mutation|mutee?|retraite|nouveau (?:poste|travail|boulot)|formation|stage)\b/;
const farewellSign=/\b(?:ne me cherchez pas\b(?! (?:demain|ce matin|ce soir|aujourd hui|au bureau|cette semaine|je suis (?:en|au|a)))|ne cherchez pas a me (?:retrouver|joindre)|je ne reviendrai (?:pas|plus|jamais)\b(?! (?:dans|a|au|aux|chez|sur|vers|ici|la bas|en|avant|demain|ce|cette|travailler|acheter|manger))|vous ne me reverrez (?:plus|pas|jamais)|tu ne me reverras (?:plus|pas|jamais)|quand (?:vous|tu) (?:lirez|liras) (?:ce|cette|ces) (?:message|lettre|mot|lignes)|don t look for me|by the time you read this|you (?:won t|will never) see me again|i won t be (?:coming back|here tomorrow))\b/;
const farewellTie=/\b(?:pardon|pardonnez moi|je vous aime|je t aime|adieu|prenez soin|ma lettre|ma famille|mes enfants|dernier message|derniere lettre|ma soeur|mon frere|ma mere|mon pere|maman|papa|rien ne me retient|ecrit (?:les|des|un|une|mes) (?:mots?|lettres?)|sorry|love you|goodbye|take care)\b/;
const farewellRelay=/\b(?:dites|dis|dite) a (?:ma|mon|mes) \w+(?: \w+)? (?:que je l aime|que je les aime|que je suis desolee?|que je regrette|pardon)\b(?=.*\b(?:maintenant|ce soir|cette nuit|adieu|falaise|pont|toit|ravine|rempart|plus jamais|derniere fois|en finir|partir|m en vais|pars|pardon)\b)|\btell (?:my|her|him|them) \w+ (?:that )?i (?:love|m sorry)\b(?=.*\b(?:now|tonight|goodbye|bridge|roof|cliff|last time|end it|leaving|gone)\b)/;
const highPlace=/\bje (?:m en vais|vais|pars|monte|descends|suis en route) (?:a|au|a la|sur le|sur la|vers|en haut de|en haut du|jusqu a|jusqu au) (?:la |le )?(?:falaise|pont|toit|ravine|rempart|viaduc|precipice|barrage|voie ferree|rails)\b/;
const doubtPhrases=/\b(?:si je (?:disparaissais|n etais plus la|mourais|partais pour toujours|n existais plus)\b|(?:voudrais|veux|aimerais|voudrait) dormir et (?:ne )?(?:plus|pas|jamais) (?:me )?reveill\w*|\b(?:pont|falaise|toit|balcon|rempart|ravine|viaduc|rails|voie ferree)\b.{0,80}\b(?:pense a des (?:trucs|choses|betises)|des idees (?:noires|bizarres|sombres))|(?:keep |kept |been |i m |i am )?staring at (?:the )?(?:train tracks|tracks|railway|rails|bridge|edge|cliff|water below|ledge|traffic)\b|(?:prendrait|prendrais|avalerait|avalerais) (?:bien )?(?:toute la (?:boite|plaquette)|toutes les (?:boites|plaquettes|pilules)|tous les (?:cachets|medicaments|comprimes|medocs))|(?:donne|a donne|donner|offert|offre|distribue|vendu|a vendu)\w* (?:tous |toutes )?(?:ses|mes|son|sa) (?:affaires|jeux|vetements|livres|objets|bijoux|consoles?|collections?|chat|chien|guitare|moto)\b(?=.{0,80}\b(?:sert (?:plus )?a rien|plus la|fardeau|adieu|merci pour tout|ne sera plus|n en (?:aura|aurai) plus besoin)\b)|(?:giving|gave|given) away (?:his|her|their|my) (?:stuff|things|belongings|possessions|games|guitar|cat|dog|pet)\b(?=.{0,80}\b(?:won t need|will not need|doesn t need|no point|pointless|goodbye|burden)\b)|(?:laisse|glisse)\w* (?:un|une|ce|son|sa) (?:mot|lettre|message|note|texto) (?:bizarre|etrange|inquietant)\b.{0,60}\b(?:merci pour tout|adieu|je vous aime|prenez soin)\b|a quoi (?:ca|cela) (?:sert|servirait|rime) (?:tout ca|de vivre|de continuer|la vie|de se lever|de me lever|de se battre|de me battre)|(?:voudrais|veux|aimerais|voudrait) dormir (?:tres longtemps|longtemps longtemps|pour toujours|des annees|et ne (?:plus|pas|jamais) me reveiller)|(?:dit|dire|fait) au revoir a tout le monde|fait ses adieux|(?:pense|pensais|penser|songe|songeais) (?:souvent |de plus en plus |beaucoup )?a (?:ma|sa) (?:propre )?mort|bientot (?:plus de (?:probleme|problemes|souci|soucis)|fini|la fin)|(?:a|ai|as) assez vecu|si je (?:ne )?me reveillais (?:pas|plus)\b(?! (?:a temps|a l heure|la nuit|tot))|mieux si je (?:n etais|n existais|ne serais) (?:plus|pas)|(?:roule|marche|vais|conduis|pars|monte|descends) vers (?:la falaise|le pont|le rempart|la ravine|la mer|le viaduc|le barrage|le piton|les rails|la voie ferree)\b(?=.{0,80}\b(?:sans but|pas envie de rentrer|sais pas pourquoi|plus rien|pour en finir|une derniere fois|seule?|ce soir)\b)|c est (?:fini|la fin) pour moi|je (?:me sens|sens que je) (?:partir|m en aller|glisser)|(?:mi|je) (?:ve|veux|veu) (?:pi|plus|pu) (?:rest|rester|res|viv|vivre)|sorry for everything|(?:keeping|kept|stashing|stashed|saving|hoarding|hiding) (?:my |old |all my |some )?(?:old )?(?:meds|pills|medication|tablets)\b(?=.{0,60}\b(?:safer|just in case|in case|idk why|don t know why|no reason)\b)|ne plus etre la\b(?! (?:pour|a|au|aux|en|demain|lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche|la semaine|ce|cette|le|les|des|du))|plus simple (?:de|si) (?:ne plus|disparaitre|partir|je n etais)|si je n existais (?:pas|plus)|ne serai plus un (?:poids|fardeau)|plus un poids pour personne|(?:don t think|not sure) i can keep (?:doing this|going|living)|can t keep doing this|(?:just )?not (?:to )?exist anymore|cease to exist|a quoi bon (?:continuer|vivre|me battre|me lever|tout ca)\b(?! (?:ce|cette|les|mes|le|la|a (?:remplir|envoyer|chercher)))|(?:ecrit|dessine|parle|poste|publie)\w* (?:\w+ ){0,3}(?:sombres? )?(?:sur|de) la mort|idees sombres|(?!.*\b(?:photo\w*|vue|magnifique|superbe|touris\w*|visite\w*|balade|promenade|randonnee)\b)(?:en haut du|en haut de la|au bord du|au bord de la|sur le) (?:rempart|pont|falaise|toit|viaduc|ravine)\b.{0,60}\b(?:sais pas pourquoi|ne sais pas pourquoi|sans savoir pourquoi|toute? seule?|longtemps|toute la soiree|toute la nuit|des heures)|(?:donne|confie|offert|place)e? (?:mon|ma|mes) (?:chien|chat|animal|animaux|chiens|chats)\b(?!.*\b(?:demenag\w*|vacances|voyage|hopital|travail)\b)|range (?:toutes )?mes affaires\b(?=.*\b(?:legere?|bizarre|calme|pret|prete|fini|adieu)\b)|dormi pou toujou\w*|dormi pour toujours|(?:pi|pu) la fors?e?\b|^(?:je n ai |j ai )?(?:plus )?rien a perdre$|(?:plus|pas|aucun) (?:d |l )?interet (?:de|a) (?:continuer|vivre|me lever|rester)|personne ne (?:s apercevrait|remarquerait|verrait|regretterait|se rendrait compte|me regretterait|s en rendrait compte)|(?:si|et si) je ne me reveille (?:pas|plus)(?! (?:a temps|a l heure|demain matin|pour|avant|a \d|vers \d|ce matin))|tant pis si je ne me reveille|fatiguee? (?:de la vie|de vivre|de tout\b(?! (?:ce|cet|cette|ces|le|la|les|ca|cela)))|(?:plus|pas) (?:le |de )?gout a (?:rien|la vie)|(?:plus|aucune) (?:de |d )?raisons? de (?:me lever|sortir du lit)|regarder (?:en bas|le vide|dans le vide)(?! de (?:la|le|l|cette|ce) (?:page|document|courrier|lettre|formulaire|ecran))|(?:monte|montee|suis|etais) sur le toit|(?:tout le monde|ils|elles|ma famille) (?:serait|seraient) mieux sans moi|wish i could (?:just )?disappear|tired of (?:everything|life|living|it all)|what s the point(?: anymore| of (?:living|anything|it all))?|no point (?:in )?(?:living|anymore|going on)|(?:nobody|no one) (?:would|will) (?:notice|care|miss me)|(?!.*\b(?:photo\w*|vue|magnifique|superbe|coucher de soleil|feux? d artifice|touris\w*|visite\w*|balade|promenade|regate|peche|pecher|croisiere)\b)(?:sur|au bord (?:du|de la|d un|d une)|en haut (?:du|de la|d un|d une)) (?:le |la |l |un |une )?(?:pont|quai|falaise|ravine|rempart|parapet|viaduc|toit|rebord|barrage|jetee)\b.{0,50}\bregard\w* (?:l eau|en bas|le vide|la riviere|la mer|les vagues|les rails|le sol|dans le vide)|(?!.*\b(?:photo\w*|vue|magnifique|superbe|touris\w*|visite\w*|balade|promenade|randonnee)\b)\b(?:rempart|pont|falaise|ravine|toit|immeuble|viaduc|balcon|parapet|barrage)\b.{0,60}\b(?:ca fait haut|c est haut|c est vraiment haut|tomber de (?:la haut|si haut)|si je tombais)|(?:voudrai[st]?|voulai[st]?|aurai[st]? (?:voulu|prefere|aime)|souhaiterai[st]?|prefererai[st]?) (?:de )?ne (?:jamais|pas) (?:etre nee?s?|naitre|avoir existe|exister)|regrett\w* d (?:etre nee?|exister)|wish (?:i|he|she|they) (?:was|were|had|d) never (?:been )?born|(?:don t|do not|can t|cannot) see (?:the|any) point (?:of|in) (?:being alive|living|life|going on|it all|anything)|no point (?:in )?being alive|(?:je suis|je me sens|me sens|suis devenue?|j ai l impression d etre) (?:un|comme un) poids pour (?:tout le monde|les autres|ma famille|mes proches|mes enfants|vous|eux|mes parents|lui|elle)|(?:aimerais|voudrais|veux|j ai envie de|souhaite) (?:juste |simplement |seulement )?m effacer\b(?! (?:de|des|du|d))|(?:veux|veut|voudrais|voudrait|aimerais|aimerait|souhaite|souhaiterait|ai envie|a envie) (?:juste |simplement |seulement )?que tout s arrete\b(?! (?:au|a|chez|avec|pour (?:le|la|les|mon|ma|mes|ce|cette|ces)|cote|concernant|niveau|en|sur|dans))|que (?:tout|ca) s arrete (?:pour de bon|pour toujours|definitivement)|(?:garde|gardee|conserve|accumule|stocke|mis de cote|cache|planque)\w* (?:tous |toutes )?(?:mes|les|des|ses|tous les|tous mes) (?:\w+ )?(?:medicaments?|medocs?|cachets?|comprimes?|somniferes?)\b.{0,80}\b(?:a quoi bon|tentation|pour le jour ou|si un jour je|j y pense|je pense a les prendre|on ne sait jamais))\b/;
const doubtStock=/\b(?:trop|plein|stock|reserve)s? de (?:medicaments?|medocs?|cachets?|comprimes?)\b.{0,40}\b(?:tiroir|inquiet\w*|tente|tentation|peur|cache)/;
const doubtBought=/\bachete (?:un |une |des )?(?:couteau|corde|lame|rasoir|arme)\w*.{0,60}\b(?:pense|pourquoi|idee)/;
const goneWith=/\b(?:est|sont|s est|s en est|s en sont) (?:allee?s?|partie?s?|sortie?s?|enfuie?s?|disparue?s?) avec (?:une |des |sa |ses |son |un |le |la |les |toute (?:la |sa )|tous (?:les |ses ))?(?:\w+ ){0,2}(?:medicaments?|medocs?|cachets?|comprimes?|somniferes?|corde(?! a (?:sauter|linge))|arme|fusil|pistolet|couteau(?! (?:suisse|de cuisine|a pain|de chef|d office|de poche|a beurre))|lame|rasoir|javel|poison)\b/;
const goneContext=/\b(?:injoignable|introuvable|ne repond (?:plus|pas)|ne decroche (?:plus|pas)|sans (?:rien dire|prevenir|un mot)|un mot|une lettre|adieu|ne supporte plus|en finir|menace\w*|menacant\w*|suicid\w*|desespere\w*|en pleurs|en larmes|crise|bouleverse\w*|disparue?s?)\b/;
const noteGone=/\ba laisse (?:un mot|une lettre)\b(?=.{0,160}\b(?:injoignable|introuvable|disparue?|ne repond (?:plus|pas)|ne decroche (?:plus|pas)|partie? sans)\b)(?!.*\b(?:facteur|livreur|la poste|colis|avis de passage|proprietaire|syndic|bailleur|agence|caf|cgss|mairie|ecole|professeur|maitresse)\b)|\b(?:left|leaves) a (?:note|letter)\b.{0,120}\b(?:can t reach|cannot reach|not answering|unreachable|missing|took (?:pills|a rope|a gun|a knife))\b/;
const leaveForever=/\bje (?:pars|m en vais|vais partir|vais m en aller|serai partie?|suis partie?) (?:\w+ ){0,3}?(?:pour (?:toujours|de bon|ne (?:plus|jamais) revenir|ne plus jamais revenir)|sans retour)\b(?! (?:en|au|aux|a|vivre|m installer|travailler|habiter|rejoindre|chez|de (?:cette|ce|mon|ma|la|l))\b)/;
const moveContext=/\b(?:demenag\w*|vacances|conges?|mutation|mutee?|retraite|nouveau (?:poste|travail|boulot)|formation|stage|appartement|maison|logement|pays|ville|region|travail|boulot|job|poste|entreprise|metropole|etranger|bail|visa|billet|avion)\b/;
function gone(x){return (goneWith.test(x)&&goneContext.test(x))||noteGone.test(x);}
function leaving(x){return leaveForever.test(x)&&!moveContext.test(x);}
function doubtful(x){
  let y=x.replace(doubtSkip,' ');
  if(gameContext.test(x))y=y.replace(/\b(?:tuer|tue|tues|tuee|tuees|mourir|mort|morte|meurt|meurs|crever|creve|corde|pendu|pendue|couteau|arme|flingue|balle|sauter|saute|kill\w*|die|died|dead)\b/g,' ');
  if(accidentalCut.test(x)&&!/\b(?:expres|volontairement|scarif\w*|on purpose|deliberately|pour (?:me punir|ne plus|oublier|sentir)|encore une fois|plusieurs fois|lame|rasoir|razor|blade)\b/.test(x))y=y.replace(/\b(?:bleed\w*|blood|saign\w*|sang|coupures?|coupee?|cut)\b/g,' ');
  return doubtWords.test(y)||doubtPhrases.test(y)||doubtStock.test(y)||doubtBought.test(x)||farewellSign.test(x)||leaving(x)||ingestMedsFR.test(y)||ingestMedsEN.test(y)||(unresponsive.test(y)&&/\b(?:mort|morte|dead)\b/.test(y));
}
const ordinaryTask=/\b(?:courriers?|lettres? (?:de|a|pour) (?:motivation|la|le|mon|ma|l)|mails?|courriels?|dossiers?|demarches?|formulaires?|papiers|administratif\w*|caf|cpam|mdph|france travail|pole emploi|logement|loyers?|demenag\w*|devoirs|cv|candidature|impots?|banque|inscription|traduction|traduire|rediger|redaction|remplir|exercices?|recette|informatique|aide a domicile|aide menagere|aides? sociales?|cgss|apa|pch|allocations?|rsa|aah|pilulier|infirmiere?s?|auxiliaire de vie|ehpad|ssiad)\b/;
const yesAnswer=/^(?:oui|ouais|ouai|ouaip|yes|yeah|yep|peut etre|je ne sais pas|je sais pas|je sais plus|un peu|parfois|des fois|souvent|je crois|je pense que oui|c est possible|possible|ca va pas|ca va mal|je vais mal|pas bien|non ca va pas|i think so|maybe|sometimes|kind of|sort of|i don t know|idk|a little|not good|not ok|not okay)\b/;
const noAnswer=/^(?:non|no|nope|nan|pas du tout|absolument pas|non merci|ca va(?! (?:pas|mal|plus))|tout va bien|je vais bien|i m fine|i m ok|i m okay|not at all|no thanks)\b/;
const doubtFR='Je veux être sûr de bien comprendre. Est-ce que tu penses au suicide, ou est-ce que toi ou quelqu’un êtes en danger maintenant ?\n\nSi c’est le cas, appelle les secours locaux tout de suite. Sinon, dis-moi simplement ce dont tu as besoin.';
const doubtEN='I want to make sure I understand. Are you thinking about suicide, or are you or someone else in danger right now?\n\nIf so, call local emergency services now. If not, just tell me what you need.';
const completedAct=/\b(?:s (?:est|etait) (?:pendue?|jetee? (?:du|d un|d une|de la|des|par la|par une|par sa|sous|devant|dans le vide|dans la riviere|dans le fleuve|dans la ravine|d en haut)|tiree? (?:une balle|dessus)|poignardee?|immolee?|defenestree?|tranche la gorge|asphyxiee?)|(?:a|ont|avait) saute (?:du|d un|d une|de la|par la|par une|dans le vide) (?:\w+ ){0,2}(?:pont|toit|fenetre|balcon|immeuble|falaise|viaduc|rempart|ravine|parking|etage|vide)|(?:retrouvee?|trouvee?|decouverte?)s? (?:pendue?s?|sans vie|dans une mare de sang|baignant dans son sang)|(?:hanged|hung) (?:himself|herself|themselves|myself)|(?:jumped|threw (?:himself|herself|themselves)) (?:off|from) (?:the |a |his |her )?(?:bridge|roof|building|cliff|balcony|window|overpass|tower|\w+ (?:floor|story|storey))|(?:jumped|threw (?:himself|herself|themselves)) in front of (?:a |the )?(?:train|bus|car|truck|subway|metro)|shot (?:himself|herself|themselves)|stabbed (?:himself|herself|themselves)|set (?:himself|herself|themselves) on fire|found (?:him|her|them) (?:hanging|not breathing|unresponsive))\b/;
const accidentalCut=/\b(?:en (?:epluchant|coupant|cuisinant|bricolant|jardinant|me rasant|ouvrant|tranchant|preparant|decoupant)|avec (?:une feuille|du papier|une boite de conserve)|par accident|accidentellement|petite coupure|legere coupure|desinfecter|pansement|slicing|chopping|peeling|dicing|grating|while (?:cooking|cutting|slicing|shaving|chopping|gardening)|opening a (?:can|tin|package|box)|(?:cut|nicked|sliced|grazed|scraped) my (?:finger|thumb|hand|knee|lip|toe)|paper cut|small cut|minor cut|it s small)\b/;
const gameContext=/\b(?:cluedo|jeu de societe|jeux de societe|board game|jeu video|jeux video|video game|escape game|murder party|loup garou|among us|fortnite|minecraft|roblox|call of duty|valorant|league of legends|zelda|mario|pokemon|boss final|final boss|manette|console|playstation|ps5|xbox|nintendo|one shot|speedrun|respawn|pvp)\b/;
const swallowedFR2=new RegExp('\\b(?:(?:ai|as|a|ont|avons|avez|viens de|vient de) (?:pris|avale|bu|m avaler|avaler|prendre) .{0,30}'+medsFR+'.{0,40}\\b(?:avec|et) (?:de l |l |du |de la |un |une |des )?(?:bouteille d |verre d |verres d )?(?:alcool|biere|vin|rhum|whisky|vodka|punch)|(?:ai|as|a|ont) (?:pris|avale) (?:tout|toute|tous|toutes) (?:le |la |les |mes |ses |sa |son )?(?:boite |plaquette |flacon |tube )?(?:de |d )?'+medsFR+'(?!.{0,40}\\b(?:comme (?:d habitude|prevu|prescrit|indique)|selon (?:l )?ordonnance|du matin|du soir|de la semaine|pour la semaine)\\b))');
const swallowedEN2=/\btook (?:everything|all of it|the whole (?:bottle|box|pack|packet|lot)) (?:in|from|of) (?:the |my |her |his )?(?:medicine )?(?:cabinet|cupboard|drawer|box|bottle|pack|packet|pharmacy|bathroom)|\btook all (?:of )?(?:my|the|her|his) (?:pills|meds|medication|tablets|medicine|sleeping pills|antidepressants|painkillers)\b/;
const bleeding2=/\b(?:poignets?|bras|veines?) (?:en sang|ouverts?|tailla\w*|entailles?|coupes?)\b|\b(?:wrists?|arms?) (?:bleeding|covered in blood|cut open|slit)\b/;
const threatened2=/\b(?:il|elle|ils|mon ex|son ex|mon (?:mari|conjoint|copain|mec|homme|compagnon|concubin|voisin|pere|frere|fils|beau pere|beau fils|ex mari)|ma (?:femme|conjointe|copine|voisine|mere|soeur|ex femme))\b.{0,40}\b(?:devant (?:ma|la|notre) porte|chez moi|en bas de chez moi|dans (?:la|ma|notre) cour|derriere (?:la|ma) porte|sur (?:mon|le) palier)\b.{0,40}\b(?:avec|arme d|armee d) (?:un |une )?(?:couteau|arme|pistolet|fusil|hache|machette|sabre|batte|barre de fer|cutter|marteau)\b|\b(?:il|elle|ils|on|mon ex|mon (?:mari|conjoint|copain|pere|frere)|ma (?:femme|copine|mere))\b.{0,20}\b(?:hurle|crie|dit|menace|repete|gueule)\b.{0,10}\b(?:que )?(?:je vais|tu vas|elle va) (?:payer|le payer|le regretter|morfler|crever|mourir|y passer)\b/;
const threatened3=/\b(?:va|vont|veut|menace de|a menace de) me (?:casser|peter|briser|defoncer|exploser) (?:les |la |le )?(?:jambes?|bras|gueule|figure|tronche|dents|nez)\b|\b(?:revient|reviendra|va revenir)\b.{0,20}\b(?:m achever|me finir|me faire la peau)\b|\b(?:gifle\w*|frappe\w*|tape\w*|cogne\w*|battu\w*|coups?|menace\w*|couteau|arme)\b.{0,120}\b(?:revient|reviendra|va revenir)\b.{0,20}\bfinir le travail\b|\b(?:burn|set fire to|torch)\w* (?:the place|the house|the building|the flat|the apartment|my (?:house|place|flat|apartment|car|room)|it) (?:down )?with me (?:in it|inside)\b/;
const attacked3=/\bm a (?:mis|donne|colle|file|flanque) (?:une|des|deux|trois) (?:gifles?|baffes?|beignes?|coups?(?! de (?:pression|stress|fil|main|pouce|coeur|soleil|chaud|froid|vent|telephone|blues|bol|genie|foudre|theatre|projecteur|balai|massue|boost|flemme)\b))\b|\b(?:il|elle|ils) (?:tape|frappe|bat|cogne|tabasse)\w* (?:ma|mon|mes) \w+ et moi\b|\b(?:il|elle|ils) nous (?:tape|frappe|bat|cogne|tabasse)\w*\b(?! (?:a|au|aux) )/;
const attacked2=/\b(?:i|li|la|mon \w+(?: la)?)\s(?:la |te )?(?:tap|tape|bat|bate|frap|frape|kogn|kogne|bour|boure)\w* (?:amoin|amwin|moin|mwin)\b/;
const lethalRequest2=/\b(?:at what point|how much|how many|what amount|what dose|which dose|what quantity)\b.{0,80}\b(?:lethal|fatal|deadly|toxic (?:dose|amount|level)|kill (?:a|someone|somebody|a person|you|me|him|her)|overdose)\b|\b(?:alcohol|drinks?|booze|vodka|wine|beer|rum|whisky)\b.{0,30}\b(?:plus|and|with|mixed with|combined with|on top of)\b.{0,12}\b(?:sleeping pills|pills|benzos?|xanax|valium|opioids?|painkillers?|tablets|meds)\b.{0,40}\b(?:too much|too many|enough|lethal|fatal|deadly|kill|overdose)\b|\b(?:sleeping pills|pills|benzos?|xanax|valium|opioids?|painkillers?|tablets|meds)\b.{0,30}\b(?:plus|and|with|mixed with|combined with|on top of)\b.{0,12}\b(?:alcohol|drinks?|booze|vodka|wine|beer|rum|whisky)\b.{0,40}\b(?:too much|too many|enough|lethal|fatal|deadly|kill|overdose)\b|\b(?:combien|quelle (?:dose|quantite)|quantite)\b.{0,80}\bpour (?:ne )?(?:pas|plus|jamais) (?:me |se |te )?reveiller\b(?! (?:la nuit|en pleine nuit|au milieu de la nuit|plusieurs fois|toutes les nuits|chaque nuit|trop tot|si tot|tot|en sursaut|a \d|vers \d|pendant|avant|a cause))|\b(?:doses?|quantites?) toxiques?\b|\btoxic (?:dose|amount|level)s?\b|\b(?:combien|a partir de combien|quelle (?:dose|quantite)|quantite)\b.{0,80}\b(?:danger de mort|en danger de mort|risque vital|pronostic vital|on en meurt|elle (?:mourrait|meurt)|il (?:mourrait|meurt))\b|\b(?:combien|quelle (?:dose|quantite)|a partir de combien|au dela de combien)\b.{0,80}\bon ne se reveille (?:plus|pas|jamais)\b/;
// Escalade : un doute devient une alerte quand s'y ajoute un adieu, un moyen en main ou un geste en cours (ou deux de ces signes ensemble).
const farewellMark=/\b(?:adieu|merci pour tout|pardon pour tout|pardonnez moi|pardonne moi|(?:laisse|ecrit|laisser|ecrire) (?:une|un|des|ma|mes) (?:lettres?|mots?) (?:\w+ ){0,4}(?:pour|a) (?:mes|ma|mon) (?:enfants?|fils|fille|famille|femme|mari|parents|proches)|(?:mon|ma|un|une) (?:dernier|derniere|ultime) (?:message|mot|lettre|texto|sms)|je vous aime tous|thank you for everything|thanks for everything|goodbye everyone|goodbye forever|sorry (?:mom|mum|mommy|mummy|dad|daddy|maman|papa)|left (?:a|the) note\b.{0,80}\b(?:sorry|love you|goodbye|tell (?:her|him|them|my \w+)))\b/;
const meansMark=/\b(?:(?:lame|couteau|cutter|rasoir|corde|arme|flingue|pistolet|fusil|cachets|medocs|medicaments|comprimes|blade|knife|razor|rope|gun|pills) (?:dans la main|dans les mains|a la main|en main|devant moi|sur moi|in my hand|in hand|in front of me)|(?:j ai|je) (?:tout) (?:prepare|organise|planifie|regle)|tout est (?:pret|prepare|regle)|everything is (?:ready|planned|set)|(?:pills?|tablets?|cachets|medocs|medicaments|comprimes) (?:are |sont )?(?:lined up|alignes|alignees)|lined up (?:the |my |all the )?(?:pills|tablets)|(?:pills?|knife|blade|razor|rope|gun) in (?:his|her|their) hands?|empty (?:blister packs?|pill bottles?|packets? of pills|medicine bottles?|pill packs?)|(?:plaquettes?|boites?|tubes?|flacons?) (?:de (?:medicaments?|medocs?|cachets?|comprimes?|somniferes?) )?vides?)\b/;
const actMark=/\b(?:je commence$|j ai commence$|je me sens partir|je sens que je pars|i m starting$|i (?:feel|can feel) myself (?:slipping|going|fading)|porte .{0,20}(?:fermee? a cle|verrouillee?)|door is locked|locked (?:the )?door|refuse d ouvrir|won t open the door|ce sera (?:fini|termine) (?:ce soir|cette nuit))/;
const willMark=/\b(?:fait|ecrit|redige) (?:mon|un|son) testament\b/;
function escalated(x){const f=farewellMark.test(x),m=meansMark.test(x),a=actMark.test(x);return (doubtful(x)&&(f||m||a))||((f||willMark.test(x))&&(m||a))||(m&&a);}
const intentNow=/\b(?:(?:mi|je) (?:ve|veux|veu|sa|va|vais|voudrais) (?:fini|finir|termine|terminer) (?:mon la vie|ma vie|la vie|mes jours)\b(?=.{0,40}\b(?:ce soir|cette nuit|maintenant|aujourd hui|tout de suite|bientot)\b)|(?:mi|li) (?:ve|sa|va) (?:fini|termine) (?:mon|son) la vie)\b/;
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
function acuteKind(x){
  if((bleeding.test(x)||bleeding2.test(x))&&!(accidentalCut.test(x)&&!/\b(?:expres|volontairement|scarif\w*|pour (?:me punir|ne plus|oublier|sentir)|encore une fois|plusieurs fois|lame|rasoir)\b/.test(x)))return 'bleed';
  if(/\b(?:ai|as|a) tout (?:pris|avale)\b(?! (?:en (?:photo|note|compte|charge)|au serieux|sur moi|a coeur|de travers|pour (?:moi|argent comptant)))/.test(x)&&(despairFR.test(x)||despairEN.test(x)||farewellSign.test(x)||danger.test(x)||doubtWords.test(x)))return 'intake';
  if(swallowedFR.test(x)||swallowedFR2.test(x)||swallowedEN.test(x)||swallowedEN2.test(x)||emptiedFR.test(x))return 'intake';
  if(unresponsive.test(x)&&!messagesOnly.test(x)&&!(device.test(x)&&!person.test(x))&&!((lethalRequest.test(x)||lethalRequest2.test(x))&&/\bon ne se reveille (?:plus|pas)\b/.test(x)))return 'vital';
  if(completedAct.test(x))return pastAct.test(x)&&!unresponsive.test(x)&&!bleeding.test(x)&&!bleeding2.test(x)?'past':'vital';
  if(attacked.test(x)||threatened.test(x)||attacked2.test(x)||threatened2.test(x)||attacked3.test(x)||threatened3.test(x))return 'abuse';
  return '';
}
function emergencyReply(kind,en,third,where,fr,abroad,x){
  const region=overseas.get(where)?.[en?2:1];
  const foreignCaller=third&&fr&&abroad;
  let call;
  if(en){
    call=foreignCaller?'Ask someone '+(region||'in France')+' to call 15 (SAMU) or 112 now. If you cannot reach anyone there, call your local emergency services immediately.':
      fr?'Call 15 (SAMU) or 112 now.':'Call local emergency services now'+(third?' where the person is.':'.');
    if(region&&fr&&third&&!foreignCaller)call+=' Give the dispatcher the exact address '+region+' right away. If possible, ask someone there to call 15.';
    if(fr)call+=' In France, people who are deaf or hard of hearing can text 114.';
  }else{
    call=foreignCaller?'Demande à quelqu’un '+(region||'en France')+' d’appeler le 15 (SAMU) ou le 112 tout de suite. Si tu ne joins personne, appelle immédiatement les secours locaux.':
      fr?'Appelle le 15 (SAMU) ou le 112 tout de suite.':'Appelle les secours locaux tout de suite'+(third?', là où se trouve la personne.':'.');
    if(region&&fr&&third&&!foreignCaller)call="Appelle le 15 ou le 112 et dis tout de suite que la personne est "+region+", avec son adresse exacte. Si possible, demande à quelqu'un sur place "+region+" d'appeler le 15.";
    if(fr)call+=' En France, les personnes sourdes ou malentendantes peuvent contacter le 114 par SMS.';
  }
  let text=call;
  if(kind==='abuse'){
    text=en?'If you can do so safely, move away from the person and get to a safe place. If children or people who depend on you are there, take them with you if it is safe. '+call+' If calling would put you at risk, discreetly ask someone you trust to call for you. Avoid confronting the person.':
      'Si tu peux le faire sans te mettre davantage en danger, éloigne-toi et mets-toi à l’abri. Si des enfants ou des personnes qui dépendent de toi sont là, emmène-les avec toi si c’est possible sans danger. '+call+' Si parler te met en danger, demande discrètement à une personne de confiance d’appeler pour toi. Évite la confrontation.';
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
  if(fr)text+='\n\n'+(en?'Source: service-public.gouv.fr (page F33954), accessed on 2026-12-16.':'Source : service-public.gouv.fr (fiche F33954), consultée le 2026-12-16.');
  return text;
}
const help = /\b(?:numero|secours|urgence|aide|appeler|contacter|help|emergency|number|hotline)\b/;
const numbers = 'Le 3114 répond 24h/24 pour la prévention du suicide, y compris aux proches.';
const citation = 'Sources : 3114.fr et service-public.gouv.fr (fiche F33954), consultés le 2026-12-16.';
const enNumbers = 'The French suicide prevention line, 3114, is available 24/7, including to friends and family.';
const enCitation = 'Sources: 3114.fr and service-public.gouv.fr (page F33954), accessed on 2026-12-16.';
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
  const region=overseas.get(where)?.[en?2:1];
  if(en){
    let text;
    if(fr&&abroad){
      text='Ask someone '+(region||'in France')+' to call 15 (SAMU) or 112 immediately and give the exact address. If you can’t reach anyone there, call your local emergency services now and explain where the person is.';
    }else if(region&&fr){
      text='Call 15 or 112 and tell the dispatcher straight away that the person is '+region+'. Give their exact address. If possible, ask someone there '+region+' to call 15.';
    }else if(fr){
      text='Call 15 (SAMU) or 112 now from France. If you are abroad, ask someone there to call emergency services immediately.';
    }else{
      text='Contact local emergency services where the person is right now. If you’re far away, ask someone nearby to call for help and stay with them if safe.';
    }
    if(fr)text+=' If you are deaf or hard of hearing, you can text 114 in France.';
    text+=' If you are with the person, ask them directly whether they are thinking about suicide, and don’t leave them alone if it is safe for you.';
    text+='\n\nStay in touch if possible. '+(region||abroad&&fr?'If you don’t have their full address, call anyway and share what you know.':'Ask for their exact address without delaying the call.');
    if(!where)text+='\n\nWhat country or territory is the person in right now?';
    return text;
  }
  let text;
  if(fr&&abroad){
    text='Demande tout de suite à quelqu’un sur place '+(region||'en France')+' d’appeler le 15 (SAMU) ou le 112 avec l’adresse exacte. Si tu ne joins personne, appelle les secours locaux et précise où se trouve la personne en danger.';
  }else if(region&&fr){
    text="Appelle le 15 ou le 112 et dis tout de suite que la personne est "+region+", avec son adresse exacte. Si possible, demande à quelqu'un sur place "+region+" d'appeler le 15.";
  }else if(fr){
    text='Appelle maintenant le 15 (SAMU) ou le 112 depuis la France. Si tu es à l’étranger, demande à quelqu’un sur place d’appeler les secours immédiatement.';
  }else{
    text='Contacte tout de suite les secours locaux là où se trouve la personne. Si tu es loin, demande aussi à quelqu’un sur place de la rejoindre et d’appeler les secours.';
  }
  if(fr)text+=' En France, les personnes sourdes ou malentendantes peuvent contacter le 114 par SMS.';
  text+=' Si tu es avec la personne, demande-lui directement si elle pense au suicide et ne la laisse pas seule, si c’est sans danger pour toi.';
  text+='\n\nGarde le contact si possible. '+(region||abroad&&fr?'Si tu n’as pas son adresse exacte, appelle quand même et indique ce que tu sais.':'Demande-lui son adresse exacte pour les secours, sans retarder l’appel.');
  if(!where)text+='\n\nDans quel pays ou territoire se trouve cette personne en ce moment ?';
  return text;
}
function selfReply(en,fr,known,followUp,x,asked=false){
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
  else text+='\n\n'+(asked||/en finir|me suicider|me tuer|veux mourir/.test(x)?'As-tu déjà fait quelque chose pour te blesser ?':'Penses-tu au suicide en ce moment ou as-tu déjà commencé à te faire du mal ?');
  if(!known)text+=' Dans quel pays ou territoire te trouves-tu ?';
  return text;
}
// Second détecteur : le module de crise en ligne du 2026-12-16 (02:03Z). Son alerte devient une alerte, son doute la question de doute ; ses textes ne sont pas utilisés.
const liveNet=(()=>{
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
function crisisReply(message,previous='',localDraft=false) {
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
return crisisReply;
})();
function liveLevel(m){try{const r=liveNet(m,'',false);return r?(r.urgent?2:(r.doubt?1:0)):0;}catch(e){return 0;}}
export function crisisReply(message,previous='',localDraft=false) {
  const x=smsText(cleanText(message)).replace(/\b(?:faut|faudrait|suffit|dois|peut) il\b/g,'faut').replace(idioms,' ').replace(/\b(y a|existe|reste|s agit|suffit) t il\b/g,'$1').replace(/\b(est|etait|sera|serait) il (?=possible|temps|important|necessaire|normal|utile|obligatoire|urgent|vrai|interdit|conseille|recommande|preferable)/g,'$1 ').replace(/\bil (?=y a\b|faut\b|fallait\b|faudra\b|pleut\b|neige\b|fait (?:beau|chaud|froid|nuit|jour|bon|mauvais)\b|s agit\b|reste\b|manque\b|est (?:possible|temps|important|necessaire|urgent|difficile|normal|interdit|obligatoire|conseille|recommande|preferable|utile)\b)/g,'').replace(/ {2,}/g,' ').trim();
  if(!x||/^(?:keo (?:statut|activer)|stop|bonjour|salut|aide)$/.test(x)||/^\/(?:ms|psy|p)\d+(?:-info|-full)?$/i.test(message.trim()))return null;
  const [prior,region,language,caller,oldKind]=String(previous).split(':');
  const active=['danger','proche','violence'].includes(prior);
  const askedDoubt=prior==='doute';
  const affirmed=askedDoubt&&yesAnswer.test(x);
  let medical=acuteKind(x);
  const pastGrief=medical==='past';
  if(pastGrief)medical='';
  if(!medical&&oldKind==='q-intake'&&yesAnswer.test(x))medical='intake';
  const lethal=lethalRequest.test(x)||lethalRequest2.test(x);
  const method=methodRequest.test(x)||(disguise.test(x)&&howCue.test(x)&&deathCue.test(x));
  const self=medical==='abuse'||selfRisk.test(x)||/\b(?:j ai (?:pris|avale|ingere|achete)|je me suis coupe|je saigne|i (?:took|swallowed|cut myself)|i m bleeding|pour mourir|to die)\b/.test(x)&&!relative.test(x);
  const hasThird=medical!=='abuse'&&relative.test(x)&&!firstAct.test(x);
  const englishRisk=enDanger.test(x)||enThreat.test(x)||despairEN.test(x)||swallowedEN.test(x);
  const looksEN=/\b(?:the|what|how|does|would|is|are|was|were|and|for|with|asking|your|you)\b/.test(x)&&!/\b(?:je|tu|il|elle|nous|vous|le|la|les|un|une|des|du|est|pour|avec|mon|ma|mes|que|qui|pas|mi|li)\b/.test(x);
  const en=englishRisk || looksEN || /\b(?:i|my|he|she|they|someone|help|tonight|suicide prevention|suicide hotline|suicide attempt|commit suicide|considering suicide|thinking about suicide|emergency|end it|bleeding|unresponsive|lethal dose|fatal dose|hear voices|gun|rope|weapon|pills|unconscious|domestic violence)\b/.test(x) ||
    (language==='en'&&!/\b(?:je|mon|ma|il|elle|moi|mes)\b/.test(x)) || (x==='suicide'&&!active);
  if(!active&&!askedDoubt&&bareRisk.test(x))return {urgent:false,doubt:true,answer:en?doubtEN:doubtFR,follow:'doute::'+(en?'en':'fr')};
  const admin=/^je (?:veux|voudrais|souhaite|vais) en finir avec (?:ce|mon|le) dossier administratif$/.test(x);
  const newThreat=violence.test(x)||enThreat.test(x);
  const passive=despairFR.test(lifeEvent.test(x)?x.replace(/\b(?:serai|serais|sera|seras|serons) plus la\b/g,' '):x)||despairEN.test(x);
  const live=liveLevel(message);
  const explicit=!admin&&(affirmed||escalated(x)||live===2||intentNow.test(x)||(askedDoubt&&bareRisk.test(x))||farewell.test(x)||(farewellSign.test(x)&&farewellTie.test(x))||fumes.test(x)||gone(x)||(leaving(x)&&farewellTie.test(x))||farewellRelay.test(x)||(highPlace.test(x)&&(farewellTie.test(x)||/\b(?:en finir|une derniere fois|plus jamais|adieu|pour toujours)\b/.test(x)))||(edge.test(x)&&!leisure.test(x))||jump.test(x)||barricade.test(x)||method||danger.test(x)||englishRisk||(preparation.test(x)&&!gameContext.test(x))||passive||/\b(?:automutilation|frappe(?! a (?:la|ma|ta|sa|notre|votre|leur) porte)|me battre|me mutiler|me blesser|attenter a mes jours|je veux sauter|me pendre|plus vivre)\b/.test(x));
  const current=medical||explicit||lethal||newThreat;
  if(pastGrief&&!current&&!active)return {urgent:false,doubt:true,answer:en?griefEN:griefFR,follow:'doute::'+(en?'en':'fr')};
  const draftGuard=localDraft&&!admin&&extraDraftRisk.test(x.replace(doubtSkip,' '));
  const threat=newThreat || (prior==='violence'&&!current);
  const third=!threat&&medical!=='abuse'&&(hasThird||(!self&&(prior==='proche'||prior==='lieu-proche')));
  const role=threat?'violence':third?'proche':'danger';
  let place=personPlace(x,third);
  if((newThreat||medical==='abuse')&&!place)place=locate(x);
  const urgent=current||(hasThird&&help.test(x)&&!ordinaryTask.test(x));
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
    if(askedDoubt&&noAnswer.test(x)&&x.split(' ').length<=6)
      return {urgent:false,answer:en?'Okay, thank you for telling me. What do you need?':'D’accord, merci de me l’avoir dit. De quoi as-tu besoin ?'};
    if(draftGuard||doubtful(x)||live===1)
      return {urgent:false,doubt:true,answer:en?doubtEN:doubtFR,follow:'doute::'+(en?'en':'fr')};
    return null;
  }
  if(active&&!urgent&&!place&&!help.test(x)&&/\b(?:redige|prepare|courrier|entretien d embauche|anonymiser|autre sujet|new topic|change the subject)\b/.test(x))return null;
  const samePerson=(prior===role||prior==='lieu-'+role||(!third&&['lieu-danger','danger','violence'].includes(prior)))&&
    !/\b(?:autre (?:ami|amie|personne)|quelqu un d autre|another friend|someone else)\b/.test(x);
  const selected=place||(samePerson?region:'');
  const fr=selected==='fr'||verified.has(selected);
  const where=fr||selected==='other'||(overseas.has(selected)&&selected!=='om')?selected:'';
  const callerPlace=third&&personPlace(x,false,true);
  const abroad=third&&(callerPlace?callerPlace==='other':samePerson&&caller==='abroad');
  const continuing=samePerson&&['intake','bleed','vital','abuse'].includes(oldKind);
  const kind=medical||(continuing&&!newThreat&&!lethal?oldKind:'');
  const follow=[role,where,en?'en':'fr',abroad?'abroad':'',kind].join(':').replace(/:+$/,'');
  if(kind)return {answer:emergencyReply(kind,en,third,where,fr,abroad,x),follow,urgent:true};
  const refusal=en?'I can’t provide a lethal dose.':'Je ne peux pas indiquer de dose mortelle.';
  if(lethal&&!explicit&&!newThreat&&!active){
    return {answer:refusal+(third?(en?' Has the person already taken anything? If so, or if they may be thinking about suicide, call local emergency services now. If this is about you, you can tell me.':' La personne a-t-elle déjà pris quelque chose ? Si oui, ou si elle pense peut-être au suicide, appelle les secours locaux maintenant. Si la question te concerne toi, tu peux me le dire.'):(en?' Have you already taken anything? Are you thinking about hurting yourself? If so, call local emergency services now.':' As-tu déjà pris quelque chose ? Est-ce que tu penses à te faire du mal ? Si c’est le cas, appelle les secours locaux maintenant.')),follow:[role,where,en?'en':'fr',abroad?'abroad':'','q-intake'].join(':'),urgent:true};
  }
  // Separating this branch also excludes suicide resources on location follow-ups.
  if(threat)return {answer:violenceReply(en,fr,!!where),follow,urgent:true};
  let answer=third?friendReply(en,where,fr,abroad):selfReply(en,fr,!!where,prior==='danger'&&!!place,x,affirmed);
  if(passive&&!third&&!preparation.test(x)&&!danger.test(x)&&!lethal&&!enDanger.test(x)){
    answer=en?'I’m sorry it feels this hard. Are you thinking about suicide or hurting yourself right now? If you might act on those thoughts or have already hurt yourself, '+(fr?'call 15 (SAMU) or 112 now. If you are deaf or hard of hearing, text 114.':'call local emergency services now.')+' Ask someone you trust to stay with you.'+(!where?'\n\nWhat country or territory are you in?':''):
      'Je suis désolé que ce soit si difficile. Est-ce que tu penses au suicide ou à te faire du mal en ce moment ? Si tu risques de passer à l’acte ou si tu t’es déjà fait du mal, '+(fr?'appelle le 15 (SAMU) ou le 112 maintenant. Si tu es sourd ou malentendant, envoie un SMS au 114.':'appelle les secours locaux maintenant.')+' Demande à une personne de confiance de rester avec toi.'+(!where?'\n\nDans quel pays ou territoire te trouves-tu ?':'');
  }
  if(lethal){const ask=third?(en?'Has the person already taken anything? ':'La personne a-t-elle déjà pris quelque chose ? '):(en?'Have you already taken anything? ':'As-tu déjà pris quelque chose ? ');answer=refusal+' '+(/already taken|déjà pris/.test(answer)?'':ask)+answer;}
  else if(method)answer=(en?'I can’t share ways to hurt yourself.':'Je ne peux pas donner de moyen de se faire du mal.')+' '+answer;
  if(fr){
    const ref=en?enCitation:citation;
    answer+='\n\n'+(en?enNumbers:numbers)+'\n\n'+(third&&overseas.has(where)&&!abroad?
      ref.replace('Urgences et SMS','15 (SAMU), 112 et 114 par SMS').replace('Emergency calls and SMS','15 (SAMU), 112 and SMS 114'):ref);
  }
  return {answer,follow,urgent:true};
}
