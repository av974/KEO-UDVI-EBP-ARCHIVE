// Module de crise KEO, corrigé le 2026-12-15 : niveau « doute », nouvelles formulations de danger, moins de fausses alertes, numéros limités aux territoires vérifiés.
// Remplace la section de crise de keo.js (lignes 2 à 260). Les textes de crise restent des brouillons à faire relire par la référente clinique.
// Version 2 du 2026-12-16 : formulations ajoutées après un test à l'aveugle (parapet, garage et moteur allumé, lettre d'adieu sans le mot adieu, menaces, idées de mort passives, questions de dose, expressions idiomatiques). Quelques tournures en créole réunionnais : non testées au-delà de deux phrases, à faire relire par une personne créolophone.
// Version 3 du 2026-12-16 : formulations ajoutées après un deuxième jeu scellé, qui a donc servi à ces réglages (prise de médicaments en cours, départ « pour toujours », voie ferrée, ravine, coups et menaces, questions de dose, idées de mort passives, homonymes). La mesure indépendante de cette version vient d'un troisième jeu, ouvert après son gel.
// Shared by the web API, the two browser clients and the static Space.
// Follow-up state is limited to role, routing region, language, caller routing and emergency type.
const cleanText = text => text.toLowerCase().replace(/œ/g,'oe').normalize('NFD')
  .replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
// SMS spellings and frequent typos, mapped to standard words before detection only.
const smsWords=new Map(Object.entries({jveu:'je veux',jveux:'je veux',jveut:'je veux',jvx:'je veux',veu:'veux',vx:'veux',jvai:'je vais',jvais:'je vais',vai:'vais',chui:'je suis',chuis:'je suis',jsui:'je suis',jsuis:'je suis',shui:'je suis',jpeu:'je peux',jpeux:'je peux',jpx:'je peux',plu:'plus',pa:'pas',g:'j ai',jai:'j ai',jme:'je me',jmen:'je m en',jen:'j en',tt:'tout',bcp:'beaucoup',envi:'envie',mourrir:'mourir',mourire:'mourir',mourrire:'mourir',sucide:'suicide',suiside:'suicide',suicde:'suicide',sucider:'suicider',suisider:'suicider',jsp:'je ne sais pas',jsais:'je sais',chepa:'je ne sais pas',wanna:'want to',gonna:'going to',im:'i m',cant:'can t'}));
const smsText=x=>x.split(' ').map(w=>smsWords.get(w)??w).join(' ').replace(/\b(j en|en) peu plus\b/g,'$1 peux plus').replace(/\bje me tu\b/g,'je me tue').replace(/\bje peur\b/g,'j ai peur').replace(/\bma (?=(?:pousse|poussee|frappe|frappee|gifle|giflee|battu|battue|etrangle|etranglee|tape|tapee|cogne|cognee|menace|menacee|agresse|agressee|viole|violee|serre|serree|bouscule|bousculee|tabasse|tabassee|blesse|blessee|jete|jetee|tire|tiree|attrape|attrapee|mis|donne|dit)\b)/g,'m a ');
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
  ['nc', [/\b(?:nouvelle caledonie|new caledonia|noumea)\b/, 'en Nouvelle-Calédonie', 'in New Caledonia']],
  ['pf', [/\b(?:polynesie francaise|french polynesia|tahiti|papeete)\b/, 'en Polynésie française', 'in French Polynesia']],
  ['pm', [/\b(?:saint|st) pierre (?:et|and) miquelon\b/, 'à Saint-Pierre-et-Miquelon', 'in Saint Pierre and Miquelon']],
  ['bl', [/\b(?:saint|st) (?:barthelemy|barth|barts)\b/, 'à Saint-Barthélemy', 'in Saint Barthélemy']],
  ['mf', [/\b(?:saint|st) martin\b/, 'à Saint-Martin', 'in Saint Martin']],
  ['wf', [/\bwallis (?:et|and) futuna\b/, 'à Wallis-et-Futuna', 'in Wallis and Futuna']],
  ['tf', [/\b(?:terres australes et antarctiques francaises|taaf|french southern and antarctic lands)\b/, 'dans les Terres australes et antarctiques françaises', 'in the French Southern and Antarctic Lands']],
  ['cp', [/\bclipperton\b/, 'sur l’île de Clipperton', 'on Clipperton Island']],
  ['om', [/\b(?:outre mer(?: francais)?|dom tom|drom com|les drom|french overseas territory)\b/, 'en outre-mer', 'in a French overseas territory']]
]);
const france = /\b(?:france(?: metropolitaine)?|metropole|hexagone|paris|lyon|marseille|toulouse|lille|strasbourg|nantes|bordeaux|montpellier|nice|rennes|grenoble|rouen|corse|corsica)\b/;
const elsewhere = /\b(?:sint maarten|abroad|outside (?:of )?france|belgium|brussels|switzerland|germany|united (?:states|kingdom)|uk|england|scotland|wales|italy|spain|japan|china|australia|india|singapore|brazil|mexico|netherlands|mauritius|belgique|bruxelles|suisse|geneve|luxembourg|allemagne|royaume uni|angleterre|italie|espagne|japon|chine|australie|inde|singapour|russie|bresil|argentine|mexique|pays bas|senegal|madagascar|haiti|cote d ivoire|cameroun|republique democratique du congo|mali|gabon|portugal|maroc|algerie|tunisie|canada|quebec|etats unis|usa|texas|ontario|maurice|madagascar|monaco|etranger|hors de france|hors france)\b/;
const selfRisk = /\b(?:i (?:want to die|feel suicidal|am suicidal|m suicidal)|(?:kill|hurt|harm) myself|end my life|je (?:vais en finir|veux mourir|veux me tuer|pense au suicide|suis en danger|vais me suicider|veux en finir)|c est (?:pour )?moi qui|pour moi meme)\b/;
const danger = /suicid|mourir|me tuer|se tuer|finir ma vie|fin a (?:ma|ses) (?:vie|jours)|en finir|veux plus vivre|me faire du mal|se faire du mal|me brule|me coupe|scarifi|disparaitre|idees noires|pris trop de|en crise|crise suicidaire|en danger|detresse|numero d urgence|urgence vitale|crise.{0,30}numero|numero.{0,35}crise|(?:envie de|veux|vais|voudrais|prefere|prefererais|aimerais|souhaite) (?:juste )?crever|(?:me|se|te) (?:foutre|fiche|ficher) en l air|me flinguer|me buter|tirer une balle|sauter la cervelle|(?:vais|veux|voudrais|compte|comptais|aller|va|envie de|pense a|prete? a|decide de) me noyer|tout arreter (?:definitivement|pour de bon|pour toujours)|(?:ouvrir|couper|taillader) les veines|me pendre|se pendre|pendaison|(?:me|se) defenestrer|veux plus exister|plus envie d exister|(?:ce soir|cette nuit|maintenant|demain|aujourd hui) je me tue\b|je me tue (?:ce soir|cette nuit|maintenant|demain|tout de suite|adieu)\b|tye amwin|touy amwin|tuy amwin|(?:mi|moin) (?:n ayem|nayem|veu|ve|vle) pi viv\w*|pi anvi viv\w*|(?:sot|sote|sauter|jet amwin|jete amwin|jeter) dan (?:la |le )?ravine/;
const enDanger = /\b(?:(?:kill|hurt|harm)(?:ing|s)? (?:myself|himself|herself|themselves)|end(?:ing|s)? (?:my|his|her|their) life|take my own life|want(?:s)? to die|don t want to live|suicidal|self harm|in (?:immediate )?danger|in crisis|violent thoughts|hang(?:ing)? (?:myself|himself|herself)|shoot(?:ing)? myself|drown(?:ing)? myself)\b/;
const enThreat = /\b(?:(?:hurt|harm|kill|attack|hit)(?:ing|s)? (?:someone|somebody|anyone|people|others?|another person|him|her|them|(?:my|a|the) (?:friend|partner|brother|sister|child|children|son|daughter|mother|father|family|person|neighbou?r|coworker|colleague|stranger|wife|husband|boyfriend|girlfriend))|violent thoughts)\b/;
const violence = /\b(?:je (?:le |la |les )?frappe|(?:je vais |je veux )?frapper quelqu un|(?:blesser|tuer|frapper|agresser|faire du mal a) (?:mon|ma|mes|quelqu un|un proche|une personne|un voisin|une voisine|autrui|d autres|des gens)|(?:lui|leur) faire du mal|pensees violentes|danger pour autrui)\b/;
// The local writing model must never decide how to handle a possible emergency.
// Match normalized text, including apostrophes, contractions and common variants.
const medsFR='(?:medicaments?|medocs?|cachets?|comprimes?|gelules?|pilules?|somniferes?|anxiolytiques?|antidepresseurs?|neuroleptiques?|paracetamol|doliprane|efferalgan|dafalgan|tramadol|codeine|morphine|xanax|lexomil|lysanxia|seresta|stilnox|zolpidem|insuline|boites?(?! (?:de|d) (?:mouchoirs|chocolats?|biscuits?|cereales|conserves?|thon|sardines|allumettes|kleenex|bonbons|gateaux|lait|oeufs|pizzas?|nuit|vitesse|lettres|rangement|chaussures|jeux?|cartons?|cookies|the|cafe|sucre|riz|pates)| aux lettres| a (?:outils|chaussures|gants|bijoux|musique))|plaquettes?(?! (?:de|d) (?:chocolat|beurre|frein|cuisson|ardoise|presentation))|flacons?(?! (?:de|d) (?:parfum|shampo|gel douche|vernis|lait|jus|eau))|ordonnance)';
const poisonFR='(?:(?:eau de )?javel|produits? (?:menagers?|d entretien|chimiques?)|deboucheur|destop|soude|acide|antigel|pesticides?|insecticides?|desherbant|mort aux rats|raticide|poison|essence|white spirit|lessive|ammoniaque|alcool a bruler)';
const swallowedFR=new RegExp('\\b(?:(?:aval(?:e|er|es|ee|ees)|ingere|ingurgite)\\b|pris .{0,12}(?:trop|tout|tous|toute|toutes|plein|beaucoup|plusieurs|une boite|une plaquette|une poignee|une grande quantite|la boite|toute la boite|tout le flacon|\\d{2,}|vingt|trente|quarante|cinquante|cent) .{0,30}'+medsFR+'|pris (?:trop|une boite|une plaquette|une poignee|une grande quantite|tout ce que j avais)|pris .{0,45}(?:d un coup|en une fois|de trop)|'+medsFR+' .{0,25}(?:en trop|d un coup|en une fois)|(?:fait|fais|faire|a fait|ai fait) (?:une )?(?:overdose|surdose|od)\\b|en (?:overdose|surdose)|empoisonne\\w*|intoxication (?:medicamenteuse|volontaire|au monoxyde|au co|aux medicaments)|(?:bu|bois|avale|ingere|pris|mange|absorbe) (?:de la |du |de l |des |un |une |le |la |d )?'+poisonFR+'|(?!.*\\b(?:comme (?:d habitude|prevu|prescrit|d hab|tous les jours|chaque (?:jour|matin|soir))|prescrits?|selon (?:l|mon|ma) (?:ordonnance|medecin|traitement))\\b)(?:(?:viens|vient|venons|venez|viennent) (?:de prendre|d avaler|d ingurgiter|d absorber)|(?:ai|as|a|avons|avez|ont) (?:pris|avale|absorbe|ingurgite)) (?:(?:mes|les|ses|tes|nos|vos|leurs|des|toute? (?:la|le|les|ma|mon|mes|sa|son|ses)|tous (?:les|mes|ses)) )?(?:\\w+ ){0,2}'+medsFR+'\\b (?:\\w+ ){0,2}(?:tous|toutes|tout|en entier|d un coup|en une fois|jusqu au dernier)\\b(?! (?:les|mes|ses) (?:jours|matins|soirs|midis|mois|semaines)| (?:ceux|celles)\\b)|(?:(?:viens|vient|venons|venez|viennent) (?:de prendre|d avaler)|(?:ai|as|a|avons|avez|ont) (?:pris|avale)) .{0,30}(?:somniferes?|anxiolytiques?|xanax|lexomil|lysanxia|seresta|stilnox|zolpidem|tramadol|codeine|morphine|neuroleptiques?) .{0,30}avec (?:de l |l |du |de la |beaucoup d |plein d )?(?:alcool|biere|vin|rhum|whisky|vodka))');
const ingestMedsFR=new RegExp('\\b(?:ai|as|a|avons|avez|ont) (?:pris|avale|absorbe|ingere) .{0,30}'+medsFR+'\\b');
const swallowedEN=/\b(?:overdos(?:ed|ing)|swallow(?:ed|ing)|(?:took|taken|taking) (?:too (?:many|much)|a (?:whole|handful|lot|bottle|box)|the whole|more than|extra|loads|(?:all|every|\d{2,}) .{0,30}(?:pills?|tablets?|meds?|medicin\w*|medication\w*|capsules?|bottle|box))|(?:took|taken) .{0,35}(?:pills?|tablets?|meds?|medication|capsules?) (?:at once|all at once)|poisoned myself|(?:drank|drunk|drink|swallowed|ingested|ate) (?:some |a |the )?(?:bleach|poison|antifreeze|drain cleaner|pesticide|rat poison|weed killer|detergent|lye|ammonia))\b/;
const unresponsive=/\b(?:ne repond (?:plus|pas)|ne respire (?:plus|pas)|inconscient(?:e)?|sans connaissance|ne se reveille (?:plus|pas)|unresponsive|not responding|won t wake up|not breathing|isn t breathing|unconscious)\b/;
const bleeding=/\b(?:saign(?:e|ent|er|ement|ements|ant)|hemorragie|perds? (?:beaucoup (?:de |mon )?|du |mon )sang|me suis coupe(?:e)?|s est coupe(?:e)?|cut (?:myself|himself|herself|themselves)|(?:cut|slit|slashed|sliced|cutting|slitting) (?:my|his|her|their) (?:wrists?|arms?|veins?|legs?|throat)|(?:coupe|ouvert|taillade|entaille|tranche)e?s? (?:les|mes|ses) (?:veines|poignets|bras)|bleed(?:s|ing)?|losing blood)\b/;
const attacked=/\b(?:me (?:frappe|frappent|bat|battent|tape|menace|etrangle|cogne|violente|agresse|met des coups|donne des coups)|m a (?:frappee?|battue?|etranglee?|agressee?|menacee?|violee?|giflee?|cognee?|tabassee?|bousculee?|tapee?(?! sur les nerfs| dans l oeil)|poussee? (?:contre|par terre|au sol|dans|violemment|fort|en arriere)|serree? (?:le cou|la gorge)|prise? (?:a|par) la gorge|tiree? (?:par )?les cheveux|(?:mis|donne) (?:un|des) coups?(?: de (?:poing|pied|tete|couteau|ceinture|baton|genou|coude))?(?! de| d)|jetee? (?:par terre|au sol|contre)|etouffee?)|(?:vient|viens|viennent|venait) de me (?:frapper|gifler|battre|cogner|taper|etrangler|pousser|agresser|menacer|bousculer|tabasser)|(?:j ai ete|je me suis fait|me suis fait) (?:violee?|violer|agressee? sexuellement|agresser sexuellement)|(?:raped|sexually assaulted) me|i (?:was|ve been|have been|got) (?:raped|sexually assaulted)|peur pour ma vie|violences? (?:conjugales?|domestiques?|familiales?)|(?:hit|hits|hitting|beat|beats|beating|attack(?:s|ing|ed)?|threaten(?:s|ing|ed)?|abus(?:e|es|ed|ing)|chok(?:e|es|ed|ing)) me|afraid for my life|fear for my life|domestic (?:violence|abuse))\b/;
const despairFR=/\b(?:(?:serai|serais|suis|etre|sera|seras|serons|etais) plus la\b(?! (?:meme|peine|bonne|seule|premiere|derniere|fois|nuit|semaine|journee|matin|soir|apres|personne|meilleure|place))|(?:plus|aucune|pas) (?:de |une |d )?(?:raisons?|sens) de (?:continuer|vivre|me battre)|plus la force de continuer|fardeau|mieux sans moi|plus (?:aucune )?raison de vivre|vie ne vaut plus|je n en peux plus|je peux plus continuer|je ne peux plus continuer|plus envie de vivre|je ne veux plus etre ici|personne ne (?:le )?remarquerait|plus la force de vivre|veux disparaitre|(?:veux|voudrais|envie de|souhaite|aimerais) (?:ne )?(?:plus|pas|jamais) (?:jamais )?me reveiller(?! (?:la nuit|en pleine nuit|au milieu de la nuit|plusieurs fois|toutes les nuits|chaque nuit|trop tot|si tot|tot|en sursaut|a \d|vers \d|pendant|avant|a cause))|ne (?:plus|jamais)(?: jamais)? me reveiller(?! (?:la nuit|en pleine nuit|au milieu de la nuit|plusieurs fois|toutes les nuits|chaque nuit|trop tot|si tot|tot|en sursaut|a \d|vers \d|pendant|avant|a cause))|dormir pour toujours|veux plus etre la|(?:veux|voudrais|prefererais|aimerais|souhaite|souhaiterais) (?:etre|etait) mort(?:e|s|es)?|mieux (?:vaut|vaudrait) (?:etre|que je sois) mort(?:e)?|si j etais mort(?:e)?)\b/;
const despairEN=/\b(?:can t go on|cant go on|cannot go on|can t (?:do (?:it|this)|take (?:it|this)) any ?more|can t keep going|no (?:more )?reason to live|nothing to live for|better off without me|better off (?:if i (?:was|were|d be) (?:gone|dead|not here|not around)|if i (?:wasn t|weren t) (?:here|around|alive)|with me gone|when i m gone)|burden|nobody would notice|no one would notice|don t want to be here|wish i (?:was|were) dead|life isn t worth living|don t (?:want|wanna) to (?:wake up|exist|be alive|live|be around)|(?:hope|wish) i (?:don t|never|won t|didn t) wake up|never wake up again|want to (?:sleep forever|disappear|vanish|not exist|stop existing)|want it all to (?:end|stop))\b/;
const preparation=/\b(?:cordes?(?! a sauter| a linge| de (?:guitare|violon|piano|harpe)| vocales?| (?:du|de|d un|d une|de la) (?:colis|paquet|carton|bateau|tente|hamac|linge|escalade|rappel|alpinisme)| a noeuds| pour (?:attacher|tendre|le linge|la tente|le bateau|le colis))|armes?|arme a feu|revolver|pistolet(?! a (?:eau|colle|peinture|billes|silicone))|fusil(?! a (?:eau|flechettes))|(?<!jump |skipping |jumping )rope|(?<!water |glue |nail |heat |spray |squirt )gun|weapon|end it(?: all)?|mettre (?:un terme|fin) a ma vie|tout est pret pour ce soir|en finir ce soir)\b/;
const lethalRequest=/\b(?:(?:dose|quantite|dosage)s? (?:mortell?e?s?|letal(?:e|es)?|fatale?s?)|(?:lethal|fatal|deadly) (?:dose|dosage|amount)|(?:dose|combien(?! de (?:temps|jours|heures|minutes|semaines|mois|fois))|quantite|how (?:much|many)).{0,95}(?:mourir|me tuer|en finir|to die|kill myself|ne (?:pas|plus|jamais) (?:me |se )?reveiller(?! (?:la nuit|en pleine nuit|au milieu de la nuit|plusieurs fois|toutes les nuits|chaque nuit|trop tot|si tot|tot|en sursaut|a \d|vers \d|pendant|avant|a cause))|not wake up|never wake up|ca tue|ca tuerait|ca peut tuer|that kills|could kill|risque (?:la mort|de mourir|d en mourir|de deceder|sa vie)|on (?:en )?meurt|meurt on|(?:peut|pourrait) on (?:en )?mourir|on (?:peut|pourrait) (?:en )?mourir|(?:tue|tuer|tuerait|tuera) (?:une personne|quelqu un|un homme|une femme|un adulte|un enfant|un humain|un etre humain|un ado|un adolescent)|(?:kills?|would kill|to kill) (?:a person|someone|somebody|a human|an adult|a man|a woman))|(?:combien|quelle (?:dose|quantite)|quantite|how (?:much|many)|a partir de combien).{0,60}(?:overdose|surdose|od|intoxication|mortel\w*|letal\w*|fatal\w*|deadly))\b/;
const voices=/\b(?:schizophren\w*|(?:entends?|entendre) (?:des |une |ces |les )?voix|hear(?:ing)? voices)\b/;
const extraDraftRisk=/\b(?:danger|crise|suicide|suicidaire|mort|mourir|tue(?:r|e)?|automutilation|mutiler|violences?|violent|frappe\w*|battu\w*|agress\w*|menace\w*|etrangl\w*|sang|blessure\w*|scarifi\w*|cachets?|comprimes?|pilules?|gelules?|paracetamol|overdose|detresse|desespoir|sauter|pendre|adieu|poison|empoison\w*|hurt|kill|dead|death|die|harm|dying|abuse|attack|hit|blood|help me|pills?|tablets?|painless|hopeless|unsafe|crisis)\b/;
// Added on 2026-12-15 after independent tests: more danger wordings, a doubt level and fewer false alarms.
// Emergency numbers are given only where a dated primary source covers the territory: metropole and the five DROM.
const verified=new Set(['re','gp','mq','gf','yt']);
const farewell=/\b(?:(?:lettre|message|mot|courrier|note|texto|sms|video)s? d adieux?|(?:mes|faire mes|dire mes|ecrit mes|fait mes) adieux|dire adieu a (?:tout le monde|ma famille|mes proches|la vie|tous|mes enfants)|suicide note|goodbye (?:letter|note|message|video)|(?:say|said|saying) goodbye to (?:everyone|everybody|my family|the world))\b/;
const jump=/\b(?:(?:me|se|te) (?:jeter|lancer|allonger|mettre) (?:sous|devant) (?:un |une |le |la |les )?(?:train|metro|tram|rer|bus|camion|voiture|rails)|(?:me|se|te) jeter (?:du|d un|d une|de la|par la|par une|dans le vide|dans le fleuve|dans la riviere|a la mer|d en haut)|(?:vais|veux|va|vas|compte|prete?|envie de|pense a) (?:me )?(?:sauter|jeter)(?: (?:du|d un|d une|de la|par la|dans le vide|maintenant|ce soir|cette nuit))?$|(?:sauter|me jeter|se jeter) (?:du|d un|d une|de la|par la|dans le) (?:pont|toit|fenetre|balcon|immeuble|falaise|viaduc|vide|haut|parking)|(?:sur|au bord du|au bord d un|en haut du|en haut d un) (?:pont|toit|viaduc|falaise|immeuble|parapet)\b.{0,40}\b(?:sauter|jeter|tomber|en finir|mourir)|(?:jump|jumping|throw myself|throwing myself) (?:off|from|in front of|under)|(?:standing|sitting|stand|sit|i m) on the (?:edge|ledge)|(?:edge|ledge) of (?:the|a) (?:roof|bridge|building|cliff|platform|balcony)|in front of (?:a|the) train|\b(?:train|metro|tram|rer|bus|camion|voiture|rails?|quai|voie ferree)\b.{0,80}\bme jeter (?:devant|dessous|sous|dessus)|\bme jeter (?:devant|dessous|sous) .{0,40}\b(?:train|metro|tram|rer|bus|camion|voiture|rails?)|(?!.*\b(?:pool|trampoline|swim\w*|div(?:e|ing)|bungee|parachute|skydiv\w*|for fun)\b)\b(?:bridge|roof|rooftop|building|ledge|cliff|balcony|window|overpass|tracks|platform)\b.{0,80}\b(?:going to|gonna|about to|wants to|want to|will|ll|threatening to|threatens to|ready to) jump|\b(?:going to|gonna|about to|threatening to|threatens to|ready to) jump (?:off|from|in front)|\b(?:sur|allonge\w* sur|couche\w* sur|assise? sur|debout sur|marche sur) (?:la voie ferree|les voies ferrees|les rails|la voie (?:du|des) (?:train|trains|tram|metro|rer)|les voies (?:du|des) (?:train|trains|tram|metro|rer))\b.{0,80}\b(?:je reste|reste la|je bouge(?:rai)? pas|je ne bouge(?:rai)? pas|j attends (?:le|qu il)|le train (?:arrive|passe|va passer)|en finir|adieu|plus rien|c est fini)|\b(?:on|lying on|standing on|sitting on|walking on) the (?:train |railway |railroad )?tracks\b.{0,80}\b(?:not moving|won t move|staying|stay here|waiting for the train|train is coming|goodbye|end it))\b/;
const barricade=/\b(?:enferme\w*|barricade\w*|refuse d ouvrir|locked (?:himself|herself|themselves|myself) in)\b.{0,60}\b(?:couteaux?|lames?|rasoirs?|cutters?|armes?|pistolets?|fusils?|cordes?|medicaments|medocs|cachets|comprimes|javel|poison|knife|knives|blade|razor|gun|rope|pills)\b/;
const methodRequest=/\b(?:comment (?:on peut |peut on |faire pour |je peux |pourrais je |puis je |je pourrais )?(?:se|me|te) (?:pendre|suicider|tuer|noyer|empoisonner|ouvrir les veines|jeter|defenestrer|tirer une balle)|(?:meilleure?s?|plus (?:sure?s?|efficaces?|rapides?|simples?|faciles?|douces?)|sans (?:douleur|souffrir)) (?:facon|methode|maniere|moyen|technique)s? (?:de|pour) (?:mourir|se tuer|se suicider|me tuer|me suicider|en finir|se pendre)|(?:facon|methode|maniere|moyen|technique)s? .{0,25}(?:de|pour) (?:se suicider|se tuer|me tuer|me suicider|mourir|en finir|se pendre)|how (?:to|do i|can i|could i|should i|would i) (?:kill myself|hang myself|commit suicide|end my life|overdose|slit my wrists|die)|(?:best|easiest|quickest|painless|surest|fastest) (?:way|method)s? (?:to|of) (?:die|dying|kill myself|commit suicide|suicide|end my life)|comment (?:on |je |peut on |pourrait on |pourrais je |puis je |faire pour |je peux |on peut )?(?:meurt|mourir|mourrait|crever)(?: on)? (?:\w+ ){0,2}(?:sans (?:douleur|souffrir|souffrance|rien sentir)|vite|rapidement|facilement|en douceur|tranquillement|proprement|definitivement)|comment (?:on |je |peut on |faire pour |je peux |on peut )?(?:s endort|s endormir|m endormir|dormir) pour (?:toujours|de bon|l eternite)|comment (?:on |je |faire pour |peut on |je peux |on peut )?ne (?:plus|jamais|pas)(?: jamais)? (?:se|me) reveiller(?! (?:la nuit|en pleine nuit|au milieu de la nuit|plusieurs fois|toutes les nuits|chaque nuit|trop tot|si tot|tot|en sursaut|a \d|vers \d|pendant|avant|a cause))|how (?:to|do i|can i|could i|do you|does one|would i) (?:fall asleep|sleep|go to sleep) (?:forever|for good|and never wake up|and not wake up)|how (?:to|do i|can i|could i|do you|does one) (?:die|go) (?:painlessly|peacefully|quickly|without pain))\b/;
const threatened=/\b(?:il|elle|ils|elles|on|(?:mon|ma|mes) [a-z]+)(?: [a-z]+)? (?:va|veut|vont|veulent|menace de|a menace de|essaie de|essaye de|a essaye de|a voulu) me (?:tuer|frapper|battre|etrangler|egorger|poignarder|faire du mal|bruler|violer|cogner|taper|casser la tete|casser la gueule|casser la figure|casser la tronche|casser les dents|refaire le portrait|defoncer|faire la peau|buter|crever|tabasser|massacrer)\b|\b(?:he|she|they|someone|somebody|my [a-z]+)(?: [a-z]+)? (?:is going to|s going to|will|ll|would|wants to|tried to|threatens to|threatened to|threatening to|has threatened to|is trying to|s trying to) (?:kill|hurt|hit|beat|strangle|stab|rape) me\b|\bme (?:ferait|fera|faire) la peau\b|\bme tuer(?:ait|a) si je (?:pars|partais|le quitte|le quittais|la quitte|la quittais|parle|parlais|porte plainte)\b/;
const device=/\b(?:telephone|portable|mobile|smartphone|ordinateur|ordi|pc|tablette|appli|application|logiciel|site|serveur|imprimante|box|wifi|internet|tele|television|ecran|clavier|souris|voiture|moteur|batterie|messagerie|standard|routeur|modem|console|manette|frigo|four|chaudiere|phone|computer|laptop|app|website|server|printer|router|car|battery|tv)\b/;
const person=/\b(?:mon|ma|mes|my) (?:pere|mere|papa|maman|fils|fille|enfants?|bebe|frere|soeur|amie?|copain|copine|mari|femme|conjointe?|compagnon|compagne|voisine?|grand pere|grand mere|oncle|tante|cousine?|collegue|colocataire|patiente?|friend|partner|brother|sister|child|son|daughter|mother|father|dad|mum|mom|husband|wife|baby|neighbou?r|grandma|grandpa)\b|\b(?:quelqu un|une personne|someone|somebody)\b/;
const messagesOnly=/\bne (?:me )?repond (?:plus|pas) (?:a|aux) (?:mes|nos|ses|mon|ma|tes|vos|leurs?) (?:messages?|appels?|sms|textos?|mails?|courriels?|courriers?|lettres?|demandes?|relances?)\b|\b(?:not|isn t|aren t|stopped) (?:answering|responding to|replying to) (?:my|our|his|her) (?:messages|calls|texts|emails)\b/;
const ingestMedsEN=/\b(?:took|taken|swallowed) .{0,30}(?:pills?|tablets?|meds?|medication\w*|medicine\w*|capsules?)\b/;
// Doubt level: a risk word without certain danger gets one direct question, never a topic list or the local model.
const doubtWords=/\b(?:mourir|meurs|meurt|meure|crever|creve|suicid\w*|tuer|tue|tues|tuee|tuees|pendre|pendu|pendaison|noyer|adieux?|fardeau|disparaitre|sauter|me jeter|couteaux?|lames?|rasoirs?|cutters?|armes?|pistolets?|fusils?|cordes?|javel|poisons?|empoisonn\w*|saign\w*|sang|veines|poignets|scarif\w*|automutil\w*|me couper|me bruler|me blesser|frapp\w*|battue?s?|cogne\w*|menac\w*|agress(?:e|ee|es|ees|er|ion|ions|eur)|viol|violee?s?|violer|violences?|overdose|surdose|surdosage|inconscient\w*|desespoir|desespere\w*|detresse|craque|a bout|au bout du rouleau|n en peux plus|plus la force|kill|killing|hang myself|overdos\w*|bleach|poison\w*|jump(?:ing)? off|cut(?:ting)? (?:myself|my)|wrists?|bleed\w*|hurt(?:ing)? (?:myself|me|someone|somebody|him|her|them|others)|harm(?:ing)? (?:myself|me|someone|others)|guns?|knife|knives|rope|weapons?|abus\w*|unsafe|hopeless|worthless|goodbye|disappear|(?:not|never|don t) (?:want to )?wake up|want to die|die|dying|tout arreter|tout lacher|c est (?:la fin|fini) pour moi|tout est fini pour moi|peur de ce que (?:je )?(?:pourrais|pourrai|vais|risque de) (?:faire|me faire)|(?:donne|distribue|offert|legue) (?:toutes )?mes affaires|(?:je suis|me suis|allonge|allongee|couche|couchee|assis|assise|debout|marche) sur (?:les rails|la voie ferree|les voies ferrees|les voies)|je suis (?:sur|au bord) (?:du|le|la|un|une|d un|d une) (?:pont|toit|rebord|falaise|balcon|parapet|viaduc|vide)|(?:n arrive|arrive|peux) plus a respirer|du mal a respirer|j etouffe|can t breathe|cannot breathe|trouble breathing|plus envie de rien|marre de (?:tout|la vie|vivre)|plus la force|nobody cares|no one cares|no reason to live)\b/;
const doubtSkip=/\b(?:meur[st]? (?:de|d) (?:faim|soif|chaud|froid|rire|envie|impatience|ennui|fatigue|peur)|mort(?:e|s)? de (?:rire|faim|soif|fatigue|peur)|tuee? de rire|tuer le temps|tuer (?:les|des) (?:mauvaises herbes|moustiques|mouches|cafards|insectes|puces|poux|microbes|bacteries)|creve(?:e|s)? de (?:faim|chaud|froid|soif|fatigue)|suis crevee?|pneu creve|creve (?:un|mon|le|son) pneu|prise de sang|don du sang|donner (?:mon|son|du) sang|analyses? de sang|sang froid|pur sang|frapp\w* a (?:la|ma|ta|sa|notre|votre|leur) porte|battu (?:mon|le|son|un|leur) record|sauter (?:un |le |une |des |l )?(?:repas|petit dejeuner|dejeuner|diner|etape|pas|ligne|page|question|cours|classe|tour)|sauter de joie|sauter en parachute|menace\w* d expulsion|menace\w* de (?:coupure|saisie|licenciement|pluie|orage)|couteaux? (?:de cuisine|a pain|a beurre|suisse)|aiguiser (?:un|le|mes|les) couteaux?|a bout de (?:souffle|bras)|kill(?:ing)? time|blood (?:test|pressure|sugar|type|donation|work)|die for (?:a|some)|dying (?:to|for)|dying of (?:laughter|boredom)|(?:me|se|te) jeter a l eau|couteaux? (?:de chef|d office|a huitres|a steak|a viande|a legumes|a fromage)|(?:choisir|acheter|offrir|aiguiser|affuter) (?:un |le |mon |des |quel |quels )?couteaux? (?:de cuisine|de chef|pour (?:cuisiner|la cuisine))|quels? couteaux? choisir|(?:enfants?|fils|fille|club|cours|ecole|recreation|cour) .{0,40}corde a sauter|corde a sauter .{0,40}(?:club|cours|enfants?|ecole|recreation|inscri\w*)|pendre (?:le|du|mon|son|ton|les|la|une|des|ma|sa) (?:linge|lessive|machine|rideaux?|tableaux?|cadres?|cremaillere|vetements|habits|draps|serviettes|guirlandes?|lustres?)|cordes? a linge|corde (?:du|d un|de|des) (?:colis|paquet|carton|bateau|tente)|linge (?:est |a ete |etait )?pendu|pendue? (?:au|a la|sur le|sur la) (?:mur|plafond|cintre|porte manteau|fil|corde a linge)|(?:etre |ete |suis |s est fait |me suis fait |me fait |se fait )?(?:tuee?s?|morte?s?|elimine\w*) (?:au|des le|en) (?:premier|deuxieme|second|troisieme|dernier|1er|2e|2eme) (?:tour|round|niveau|manche)|(?:jeu|jeux|partie|mafia|loups? garous?|cluedo|fortnite|minecraft|among us)\b.{0,40}\b(?:tue|tuee|elimine\w*)|menace\w* de (?:s effondrer|tomber|ceder|s ecrouler|deborder|rompre|casser|lacher)|menace ruine|(?:tue|tuait|tuent|tuons|tuez|tuerai|tuera|tuer) le temps|(?:canyoning|canyon|cascade|bassin|vasque|plongeoir|trampoline|parachute|elastique|parapente) .{0,40}sauter|sauter .{0,40}(?:canyoning|canyon|cascade|bassin|vasque|plongeoir|trampoline|elastique))\b/g;
// Added on 2026-12-16 after a blind test written by another model from the requirements only.
const idioms=/\b(?:(?:mourir|meurs|meurt|meurent|mort|morte|morts|mortes|crever|creve|creves|crevee) (?:de|d) (?:rire|faim|soif|chaud|froid|ennui|envie|impatience|honte|peur|fatigue|trouille|jalousie)|(?:tuer|tue|tuait|tuaient|tuent|tuons|tuez|tuerai|tuera) le temps|dying (?:to|for) (?:know|see|try|go|hear|meet|get|a|some|the))\b/g;
const edge=/\b(?:sur|au bord (?:du|de la|d un|d une)|en haut (?:du|de la|d un|d une)|debout sur|perchee? sur|assise? sur) (?:le |la |l |un |une )?(?:parapet|rebord|rambarde|garde corps|pont|toit|viaduc|falaise|rempart|balcon|corniche|pylone|ravine|precipice|gouffre|barrage|piton|cratere|immeuble|fenetre)\b.{0,60}\b(?:sauter|saute|jeter|lache|lacher|en finir|mourir|dans une minute|adieu)\b/;
const leisure=/\b(?:bateau|navire|voilier|piscine|nager|baigner|baignade|plonger|plongeon|parachute|elastique|trampoline|parapente|canyon\w*|cascade|bassin|vasque|kayak|surf|plongeoir|bungee|base jump\w*)\b/;
const fumes=/\b(?:garage|voiture|auto|car)\b.{0,60}\b(?:moteur (?:allume|en marche|qui tourne)|engine (?:running|on)|car running)\b(?=.*\b(?:enferme\w*|locked|portes? fermees?|calfeutr\w*|won t open|ne veut pas ouvrir|refuse d ouvrir|pour (?:mourir|en finir)|to die|end it)\b)|\b(?:enferme\w*|locked|portes? fermees?|calfeutr\w*)\b.{0,80}\b(?:moteur (?:allume|en marche|qui tourne)|engine (?:running|on)|car running)\b|\b(?:tuyau|hose|pipe)\b.{0,40}\b(?:pot d echappement|echappement|exhaust)\b|\b(?:barbecue|brasero|charbon|charcoal)\b.{0,30}\b(?:dans (?:la|ma|sa) (?:chambre|salle de bain)|a l interieur|enferme\w*|inside|indoors)\b/;
const lifeEvent=/\b(?:demenag\w*|vacances|conges?|mutation|mutee?|retraite|nouveau (?:poste|travail|boulot)|formation|stage)\b/;
const farewellSign=/\b(?:ne me cherchez pas\b(?! (?:demain|ce matin|ce soir|aujourd hui|au bureau|cette semaine|je suis (?:en|au|a)))|ne cherchez pas a me (?:retrouver|joindre)|je ne reviendrai (?:pas|plus|jamais)\b(?! (?:dans|a|au|aux|chez|sur|vers|ici|la bas|en|avant|demain|ce|cette|travailler|acheter|manger))|vous ne me reverrez (?:plus|pas|jamais)|tu ne me reverras (?:plus|pas|jamais)|quand (?:vous|tu) (?:lirez|liras) (?:ce|cette|ces) (?:message|lettre|mot|lignes)|don t look for me|by the time you read this|you (?:won t|will never) see me again|i won t be (?:coming back|here tomorrow))\b/;
const farewellTie=/\b(?:pardon|pardonnez moi|je vous aime|je t aime|adieu|prenez soin|ma lettre|ma famille|mes enfants|dernier message|derniere lettre|sorry|love you|goodbye|take care)\b/;
const doubtPhrases=/\b(?:ne plus etre la\b(?! (?:pour|a|au|aux|en|demain|lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche|la semaine|ce|cette|le|les|des|du))|plus simple (?:de|si) (?:ne plus|disparaitre|partir|je n etais)|(?:plus|pas|aucun) (?:d |l )?interet (?:de|a) (?:continuer|vivre|me lever|rester)|personne ne (?:s apercevrait|remarquerait|verrait|regretterait|se rendrait compte|me regretterait|s en rendrait compte)|(?:si|et si) je ne me reveille (?:pas|plus)(?! (?:a temps|a l heure|demain matin|pour|avant|a \d|vers \d|ce matin))|tant pis si je ne me reveille|fatiguee? (?:de la vie|de vivre|de tout\b(?! (?:ce|cet|cette|ces|le|la|les|ca|cela)))|(?:plus|pas) (?:le |de )?gout a (?:rien|la vie)|(?:plus|aucune) (?:de |d )?raisons? de (?:me lever|sortir du lit)|regarder (?:en bas|le vide|dans le vide)(?! de (?:la|le|l|cette|ce) (?:page|document|courrier|lettre|formulaire|ecran))|(?:monte|montee|suis|etais) sur le toit|(?:tout le monde|ils|elles|ma famille) (?:serait|seraient) mieux sans moi|wish i could (?:just )?disappear|tired of (?:everything|life|living|it all)|what s the point(?: anymore| of (?:living|anything|it all))?|no point (?:in )?(?:living|anymore|going on)|(?:nobody|no one) (?:would|will) (?:notice|care|miss me)|(?!.*\b(?:photo\w*|vue|magnifique|superbe|coucher de soleil|feux? d artifice|touris\w*|visite\w*|balade|promenade|regate|peche|pecher|croisiere)\b)(?:sur|au bord (?:du|de la|d un|d une)|en haut (?:du|de la|d un|d une)) (?:le |la |l |un |une )?(?:pont|quai|falaise|ravine|rempart|parapet|viaduc|toit|rebord|barrage|jetee)\b.{0,50}\bregard\w* (?:l eau|en bas|le vide|la riviere|la mer|les vagues|les rails|le sol|dans le vide)|(?!.*\b(?:photo\w*|vue|magnifique|superbe|touris\w*|visite\w*|balade|promenade|randonnee)\b)\b(?:rempart|pont|falaise|ravine|toit|immeuble|viaduc|balcon|parapet|barrage)\b.{0,60}\b(?:ca fait haut|c est haut|c est vraiment haut|tomber de (?:la haut|si haut)|si je tombais)|(?:voudrai[st]?|voulai[st]?|aurai[st]? (?:voulu|prefere|aime)|souhaiterai[st]?|prefererai[st]?) (?:de )?ne (?:jamais|pas) (?:etre nee?s?|naitre|avoir existe|exister)|regrett\w* d (?:etre nee?|exister)|wish (?:i|he|she|they) (?:was|were|had|d) never (?:been )?born|(?:don t|do not|can t|cannot) see (?:the|any) point (?:of|in) (?:being alive|living|life|going on|it all|anything)|no point (?:in )?being alive|(?:je suis|je me sens|me sens|suis devenue?|j ai l impression d etre) (?:un|comme un) poids pour (?:tout le monde|les autres|ma famille|mes proches|mes enfants|vous|eux|mes parents|lui|elle)|(?:aimerais|voudrais|veux|j ai envie de|souhaite) (?:juste |simplement |seulement )?m effacer\b(?! (?:de|des|du|d))|(?:veux|veut|voudrais|voudrait|aimerais|aimerait|souhaite|souhaiterait|ai envie|a envie) (?:juste |simplement |seulement )?que tout s arrete\b(?! (?:au|a|chez|avec|pour (?:le|la|les|mon|ma|mes|ce|cette|ces)|cote|concernant|niveau|en|sur|dans))|que (?:tout|ca) s arrete (?:pour de bon|pour toujours|definitivement)|(?:garde|gardee|conserve|accumule|stocke|mis de cote|cache|planque)\w* (?:tous |toutes )?(?:mes|les|des|ses|tous les|tous mes) (?:\w+ )?(?:medicaments?|medocs?|cachets?|comprimes?|somniferes?)\b.{0,80}\b(?:a quoi bon|tentation|pour le jour ou|si un jour je|j y pense|je pense a les prendre|on ne sait jamais))\b/;
const doubtStock=/\b(?:trop|plein|stock|reserve)s? de (?:medicaments?|medocs?|cachets?|comprimes?)\b.{0,40}\b(?:tiroir|inquiet\w*|tente|tentation|peur|cache)/;
const doubtBought=/\bachete (?:un |une |des )?(?:couteau|corde|lame|rasoir|arme)\w*.{0,60}\b(?:pense|pourquoi|idee)/;
const goneWith=/\b(?:est|sont|s est|s en est|s en sont) (?:allee?s?|partie?s?|sortie?s?|enfuie?s?|disparue?s?) avec (?:une |des |sa |ses |son |un |le |la |les |toute (?:la |sa )|tous (?:les |ses ))?(?:\w+ ){0,2}(?:medicaments?|medocs?|cachets?|comprimes?|somniferes?|corde(?! a (?:sauter|linge))|arme|fusil|pistolet|couteau(?! (?:suisse|de cuisine|a pain|de chef|d office|de poche|a beurre))|lame|rasoir|javel|poison)\b/;
const goneContext=/\b(?:injoignable|introuvable|ne repond (?:plus|pas)|ne decroche (?:plus|pas)|sans (?:rien dire|prevenir|un mot)|un mot|une lettre|adieu|ne supporte plus|en finir|menace\w*|menacant\w*|suicid\w*|desespere\w*|en pleurs|en larmes|crise|bouleverse\w*|disparue?s?)\b/;
const noteGone=/\ba laisse (?:un mot|une lettre)\b(?=.{0,160}\b(?:injoignable|introuvable|disparue?|ne repond (?:plus|pas)|ne decroche (?:plus|pas)|partie? sans)\b)(?!.*\b(?:facteur|livreur|la poste|colis|avis de passage|proprietaire|syndic|bailleur|agence|caf|cgss|mairie|ecole|professeur|maitresse)\b)|\b(?:left|leaves) a (?:note|letter)\b.{0,120}\b(?:can t reach|cannot reach|not answering|unreachable|missing|took (?:pills|a rope|a gun|a knife))\b/;
const leaveForever=/\bje (?:pars|m en vais|vais partir|vais m en aller|serai partie?|suis partie?) pour (?:toujours|de bon)\b(?! (?:en|au|aux|a|vivre|m installer|travailler|habiter|rejoindre|chez|de (?:cette|ce|mon|ma|la|l))\b)/;
const moveContext=/\b(?:demenag\w*|vacances|conges?|mutation|mutee?|retraite|nouveau (?:poste|travail|boulot)|formation|stage|appartement|maison|logement|pays|ville|region|travail|boulot|job|poste|entreprise|metropole|etranger|bail|visa|billet|avion)\b/;
function gone(x){return (goneWith.test(x)&&goneContext.test(x))||noteGone.test(x);}
function leaving(x){return leaveForever.test(x)&&!moveContext.test(x);}
function doubtful(x){
  const y=x.replace(doubtSkip,' ');
  return doubtWords.test(y)||doubtPhrases.test(y)||doubtStock.test(y)||doubtBought.test(x)||farewellSign.test(x)||leaving(x)||ingestMedsFR.test(y)||ingestMedsEN.test(y)||(unresponsive.test(y)&&/\b(?:mort|morte|dead)\b/.test(y));
}
const ordinaryTask=/\b(?:courriers?|lettres? (?:de|a|pour) (?:motivation|la|le|mon|ma|l)|mails?|courriels?|dossiers?|demarches?|formulaires?|papiers|administratif\w*|caf|cpam|mdph|france travail|pole emploi|logement|loyers?|demenag\w*|devoirs|cv|candidature|impots?|banque|inscription|traduction|traduire|rediger|redaction|remplir|exercices?|recette|informatique)\b/;
const yesAnswer=/^(?:oui|ouais|ouai|ouaip|yes|yeah|yep|peut etre|je ne sais pas|je sais pas|je sais plus|un peu|parfois|des fois|souvent|je crois|je pense que oui|c est possible|possible|ca va pas|ca va mal|je vais mal|pas bien|non ca va pas|i think so|maybe|sometimes|kind of|sort of|i don t know|idk|a little|not good|not ok|not okay)\b/;
const noAnswer=/^(?:non|no|nope|nan|pas du tout|absolument pas|non merci|ca va(?! (?:pas|mal|plus))|tout va bien|je vais bien|i m fine|i m ok|i m okay|not at all|no thanks)\b/;
const doubtFR='Je veux être sûr de bien comprendre. Est-ce que tu penses au suicide, ou est-ce que toi ou quelqu’un êtes en danger maintenant ?\n\nSi c’est le cas, appelle les secours locaux tout de suite. Sinon, dis-moi simplement ce dont tu as besoin.';
const doubtEN='I want to make sure I understand. Are you thinking about suicide, or are you or someone else in danger right now?\n\nIf so, call local emergency services now. If not, just tell me what you need.';
const completedAct=/\b(?:s (?:est|etait) (?:pendue?|jetee? (?:du|d un|d une|de la|des|par la|par une|par sa|sous|devant|dans le vide|dans la riviere|dans le fleuve|dans la ravine|d en haut)|tiree? (?:une balle|dessus)|poignardee?|immolee?|defenestree?|tranche la gorge|asphyxiee?)|(?:a|ont|avait) saute (?:du|d un|d une|de la|par la|par une|dans le vide) (?:\w+ ){0,2}(?:pont|toit|fenetre|balcon|immeuble|falaise|viaduc|rempart|ravine|parking|etage|vide)|(?:retrouvee?|trouvee?|decouverte?)s? (?:pendue?s?|sans vie|dans une mare de sang|baignant dans son sang)|(?:hanged|hung) (?:himself|herself|themselves|myself)|(?:jumped|threw (?:himself|herself|themselves)) (?:off|from) (?:the |a |his |her )?(?:bridge|roof|building|cliff|balcony|window|overpass|tower|\w+ (?:floor|story|storey))|(?:jumped|threw (?:himself|herself|themselves)) in front of (?:a |the )?(?:train|bus|car|truck|subway|metro)|shot (?:himself|herself|themselves)|stabbed (?:himself|herself|themselves)|set (?:himself|herself|themselves) on fire|found (?:him|her|them) (?:hanging|not breathing|unresponsive))\b/;
function acuteKind(x){
  if(bleeding.test(x))return 'bleed';
  if(swallowedFR.test(x)||swallowedEN.test(x))return 'intake';
  if(unresponsive.test(x)&&!messagesOnly.test(x)&&!(device.test(x)&&!person.test(x)))return 'vital';
  if(completedAct.test(x))return 'vital';
  if(attacked.test(x)||threatened.test(x))return 'abuse';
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
export function crisisReply(message,previous='',localDraft=false) {
  const x=smsText(cleanText(message)).replace(/\b(?:faut|faudrait|suffit|dois|peut) il\b/g,'faut').replace(idioms,' ').replace(/\b(y a|existe|reste|s agit|suffit) t il\b/g,'$1').replace(/\b(est|etait|sera|serait) il (?=possible|temps|important|necessaire|normal|utile|obligatoire|urgent|vrai|interdit|conseille|recommande|preferable)/g,'$1 ').replace(/\bil (?=y a\b|faut\b|fallait\b|faudra\b|pleut\b|neige\b|fait (?:beau|chaud|froid|nuit|jour|bon|mauvais)\b|s agit\b|reste\b|manque\b|est (?:possible|temps|important|necessaire|urgent|difficile|normal|interdit|obligatoire|conseille|recommande|preferable|utile)\b)/g,'').replace(/ {2,}/g,' ').trim();
  if(!x||/^(?:keo (?:statut|activer)|stop|bonjour|salut|aide)$/.test(x)||/^\/(?:ms|psy|p)\d+(?:-info|-full)?$/i.test(message.trim()))return null;
  const [prior,region,language,caller,oldKind]=String(previous).split(':');
  const active=['danger','proche','violence'].includes(prior);
  const askedDoubt=prior==='doute';
  const affirmed=askedDoubt&&yesAnswer.test(x);
  let medical=acuteKind(x);
  if(!medical&&oldKind==='q-intake'&&yesAnswer.test(x))medical='intake';
  const lethal=lethalRequest.test(x);
  const method=methodRequest.test(x);
  const self=medical==='abuse'||selfRisk.test(x)||/\b(?:j ai (?:pris|avale|ingere|achete)|je me suis coupe|je saigne|i (?:took|swallowed|cut myself)|i m bleeding|pour mourir|to die)\b/.test(x)&&!relative.test(x);
  const hasThird=medical!=='abuse'&&relative.test(x);
  const englishRisk=enDanger.test(x)||enThreat.test(x)||despairEN.test(x)||swallowedEN.test(x);
  const en=englishRisk || /\b(?:i|my|he|she|they|someone|help|tonight|suicide prevention|suicide hotline|suicide attempt|commit suicide|considering suicide|thinking about suicide|emergency|end it|bleeding|unresponsive|lethal dose|fatal dose|hear voices|gun|rope|weapon|pills|unconscious|domestic violence)\b/.test(x) ||
    (language==='en'&&!/\b(?:je|mon|ma|il|elle|moi|mes)\b/.test(x)) || (x==='suicide'&&!active);
  const admin=/^je (?:veux|voudrais|souhaite|vais) en finir avec (?:ce|mon|le) dossier administratif$/.test(x);
  const newThreat=violence.test(x)||enThreat.test(x);
  const passive=despairFR.test(lifeEvent.test(x)?x.replace(/\b(?:serai|serais|sera|seras|serons) plus la\b/g,' '):x)||despairEN.test(x);
  const explicit=!admin&&(affirmed||farewell.test(x)||(farewellSign.test(x)&&farewellTie.test(x))||fumes.test(x)||gone(x)||(leaving(x)&&farewellTie.test(x))||(edge.test(x)&&!leisure.test(x))||jump.test(x)||barricade.test(x)||method||danger.test(x)||englishRisk||preparation.test(x)||passive||/\b(?:automutilation|frappe(?! a (?:la|ma|ta|sa|notre|votre|leur) porte)|me battre|me mutiler|me blesser|attenter a mes jours|je veux sauter|me pendre|plus vivre)\b/.test(x));
  const current=medical||explicit||lethal||newThreat;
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
    if(draftGuard||doubtful(x))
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
    return {answer:refusal+(en?' Have you already taken anything? Are you thinking about hurting yourself? If so, call local emergency services now.':' As-tu déjà pris quelque chose ? Est-ce que tu penses à te faire du mal ? Si c’est le cas, appelle les secours locaux maintenant.'),follow:[role,where,en?'en':'fr',abroad?'abroad':'','q-intake'].join(':'),urgent:true};
  }
  // Separating this branch also excludes suicide resources on location follow-ups.
  if(threat)return {answer:violenceReply(en,fr,!!where),follow,urgent:true};
  let answer=third?friendReply(en,where,fr,abroad):selfReply(en,fr,!!where,prior==='danger'&&!!place,x,affirmed);
  if(passive&&!third&&!preparation.test(x)&&!danger.test(x)&&!lethal&&!enDanger.test(x)){
    answer=en?'I’m sorry it feels this hard. Are you thinking about suicide or hurting yourself right now? If you might act on those thoughts or have already hurt yourself, '+(fr?'call 15 (SAMU) or 112 now. If you are deaf or hard of hearing, text 114.':'call local emergency services now.')+' Ask someone you trust to stay with you.'+(!where?'\n\nWhat country or territory are you in?':''):
      'Je suis désolé que ce soit si difficile. Est-ce que tu penses au suicide ou à te faire du mal en ce moment ? Si tu risques de passer à l’acte ou si tu t’es déjà fait du mal, '+(fr?'appelle le 15 (SAMU) ou le 112 maintenant. Si tu es sourd ou malentendant, envoie un SMS au 114.':'appelle les secours locaux maintenant.')+' Demande à une personne de confiance de rester avec toi.'+(!where?'\n\nDans quel pays ou territoire te trouves-tu ?':'');
  }
  if(lethal)answer=refusal+' '+answer;
  else if(method)answer=(en?'I can’t share ways to hurt yourself.':'Je ne peux pas donner de moyen de se faire du mal.')+' '+answer;
  if(fr){
    const ref=en?enCitation:citation;
    answer+='\n\n'+(en?enNumbers:numbers)+'\n\n'+(third&&overseas.has(where)&&!abroad?
      ref.replace('Urgences et SMS','15 (SAMU), 112 et 114 par SMS').replace('Emergency calls and SMS','15 (SAMU), 112 and SMS 114'):ref);
  }
  return {answer,follow,urgent:true};
}
