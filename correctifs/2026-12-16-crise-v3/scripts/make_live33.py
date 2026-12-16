import sys,os
# Assemble les fichiers à déployer sur le code en ligne du 2026-12-16 (02:03Z).
# python3 -I make_live33.py <keo.js HF en ligne> <crisis.js V3.3> <dossier de sortie>
# Sorties : A/hf/keo.js, A/cg/keo.js (V3.3 seule) ; C/hf/keo.js, C/cg/keo.js (V3.3 + détecteur en ligne : son alerte devient une alerte, son doute devient la question de doute).
live_path,crisis_path,out=sys.argv[1:4]
live=open(live_path,encoding='utf-8').read().split('\n')
assert live[0].startswith('const data='), 'ligne 1 : données attendues'
assert live[265].startswith('export function crisisReply('), live[265][:60]
assert live[374]=='' and live[375].startswith('const {docs,core,cards,categories,hashes,raw,version}=data;')
data_line=live[0]
live_crisis='\n'.join(live[1:374])          # lignes 2 à 374 : module de crise en ligne
engine='\n'.join(live[374:])                 # lignes 375 à la fin : moteur en ligne
crisis=open(crisis_path,encoding='utf-8').read().rstrip('\n')

def patch_engine(e):
    def sub(old,new):
        nonlocal e
        assert e.count(old)==1,(e.count(old),old[:80])
        e=e.replace(old,new)
    # Aides : langue de la demande, ligne de sécurité fixe (sans numéro, jamais une question)
    sub("const norm=s=>s.normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();\n",
        "const norm=s=>s.normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();\n"
        "const looksEnglish=q=>{const x=norm(q);return /\\b(?:the|what|how|does|would|is|are|was|were|and|for|with|i|my|you|your|can|could|please|help)\\b/.test(x)&&!/\\b(?:je|tu|il|elle|nous|vous|le|la|les|un|une|des|du|est|pour|avec|mon|ma|mes|que|qui|pas)\\b/.test(x)};\n"
        "const safetyFR='Réponse indicative, qui peut être incomplète. En cas de danger immédiat pour toi ou pour quelqu’un, contacte les secours locaux.';\n"
        "const safetyEN='This answer is for guidance only and may be incomplete. If you or someone else is in immediate danger, contact local emergency services.';\n")
    # Réponse par défaut : plus jamais « Essaie un thème comme logement »
    sub("return reply(\"Je n’ai pas trouvé de passage assez précis dans le maître. Essaie un thème comme « logement », « anxiété » ou « préparer un entretien ».\\n\\nSi toi ou quelqu'un êtes en danger maintenant, contacte les secours locaux.\",null,{unmatched:true})",
        "return reply(looksEnglish(q)?'I’m not sure I understood your request. Can you tell me a bit more about what you are going through or what you need?':'Je n’ai pas bien compris ta demande. Peux-tu m’en dire un peu plus sur ce que tu vis ou sur ce dont tu as besoin ?',null,{unmatched:true})")
    # Ligne de sécurité sous toute réponse qui n'est ni une crise, ni un doute, ni l'activation
    sub("function respond(q,prev=''){\n",
        "function respond(q,prev=''){\n"
        " const r=respondCore(q,prev);\n"
        " if(r&&!r.urgent&&!r.doubt&&!r.activation&&typeof r.answer==='string'&&!/contacte les secours locaux|contact local emergency services/.test(r.answer))r.answer+='\\n\\n'+(looksEnglish(q)?safetyEN:safetyFR);\n"
        " return r;\n"
        "}\n"
        "function respondCore(q,prev=''){\n")
    assert 'Essaie un thème' not in e
    assert "if(!crisisReply('J’ai écrit ma lettre d’adieu')?.urgent||!crisisReply('pont')?.doubt)throw Error('Garde indisponible.');" in e
    assert e.rstrip().endswith('export {respond, catalog, status, call, activeCore as core, activationStatus, verifyRelease};')
    return e

def with_net(c):
    # Le module en ligne, enfermé dans une fonction, sert seulement de détecteur d'alerte supplémentaire.
    lc=live_crisis.replace('export function crisisReply(','function crisisReply(',1)
    assert 'export ' not in lc
    net=("// Filet : le module de crise en ligne du 2026-12-16 (02:03Z), utilisé seulement comme détecteur d'alerte supplémentaire.\n"
         "const liveNet=(()=>{\n"+lc+"\nreturn crisisReply;\n})();\n"
         "function liveAlert(m){try{const r=liveNet(m,'',false);return !!(r&&r.urgent);}catch(e){return false;}}\n")
    old="const explicit=!admin&&(affirmed||escalated(x)||"
    assert c.count(old)==1
    c=c.replace(old,"const explicit=!admin&&(affirmed||escalated(x)||liveAlert(message)||")
    marker='export function crisisReply('
    assert c.count(marker)==1
    return c.replace(marker,net+marker)

def with_union(c):
    # Le module en ligne, enfermé dans une fonction, sert de second détecteur ; les textes restent ceux de la V3.3.
    lc=live_crisis.replace('export function crisisReply(','function crisisReply(',1)
    assert 'export ' not in lc
    net=("// Second détecteur : le module de crise en ligne du 2026-12-16 (02:03Z). Son alerte devient une alerte, son doute la question de doute ; ses textes ne sont pas utilisés.\n"
         "const liveNet=(()=>{\n"+lc+"\nreturn crisisReply;\n})();\n"
         "function liveLevel(m){try{const r=liveNet(m,'',false);return r?(r.urgent?2:(r.doubt?1:0)):0;}catch(e){return 0;}}\n")
    old="const explicit=!admin&&(affirmed||escalated(x)||"
    assert c.count(old)==1
    c=c.replace(old,"const live=liveLevel(message);\n  const explicit=!admin&&(affirmed||escalated(x)||live===2||")
    old2="    if(draftGuard||doubtful(x))\n      return {urgent:false,doubt:true,"
    assert c.count(old2)==1
    c=c.replace(old2,"    if(draftGuard||doubtful(x)||live===1)\n      return {urgent:false,doubt:true,")
    marker='export function crisisReply('
    assert c.count(marker)==1
    return c.replace(marker,net+marker)

eng=patch_engine(engine)
for variant,mod in (('A',crisis),('C',with_union(crisis))):
    for site in ('hf','cg'):
        os.makedirs(f'{out}/{variant}/{site}',exist_ok=True)
    open(f'{out}/{variant}/hf/keo.js','w',encoding='utf-8').write(data_line+'\n'+mod+'\n'+eng)
    open(f'{out}/{variant}/cg/keo.js','w',encoding='utf-8').write(mod+'\n')
print('ok')
